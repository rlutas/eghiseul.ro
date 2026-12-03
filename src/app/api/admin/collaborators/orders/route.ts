import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { requirePermission, getCollaboratorServices } from '@/lib/admin/permissions';
import { formatPersonName } from '@/lib/format/person-name';
import { buildMonthlyStatement, bucharestMonth } from '@/lib/collaborator/statement';
import { computeSettlementBreakdown, sumAncpiCosts, hasAncpiFeeRow, platformCostForRange, estimatePendingOcpi, SETTLEMENT_PERIOD_START, withFixedMonthlyCosts } from '@/lib/collaborator/settlement';

/**
 * Orders handled by a collaborator (across all their assigned services), with a
 * monthly summary. Supports ?format=tsv for CSV/TSV download. Admin-only
 * (orders.view).
 *
 * For service collaborators (topograf) the summary carries the 50/50 profit
 * `breakdown` from `@/lib/collaborator/settlement` — the SAME single source of
 * truth as the collaborator's own /colaborator/decont page, so the two views
 * can never disagree. The per-order `fee` (lawyer_fee_ron) stays in the
 * response for the __avocat__ path, where 15 RON/order IS the deal.
 *
 * Query: collaboratorId (required), month=YYYY-MM (optional), format=tsv (optional).
 */
function tsvCell(v: unknown): string {
  return String(v ?? '').replace(/[\t\r\n]+/g, ' ').trim();
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });
    }
    try {
      await requirePermission(user.id, 'orders.view');
    } catch (e) {
      if (e instanceof Response) return e;
      throw e;
    }

    const { searchParams } = new URL(request.url);
    const collaboratorId = searchParams.get('collaboratorId') || '';
    const month = searchParams.get('month') || ''; // YYYY-MM
    const format = searchParams.get('format') || '';
    if (!collaboratorId) {
      return NextResponse.json({ success: false, error: 'collaboratorId lipsă' }, { status: 400 });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const adminEarly = createAdminClient() as any;
    let serviceIds: string[];
    if (collaboratorId === '__avocat__') {
      // Avocat: services with a lawyer fee, excluding cadastral (those are topograf).
      const { data: ls } = await adminEarly
        .from('services').select('id').gt('lawyer_fee_ron', 0).neq('category', 'imobiliare');
      serviceIds = (ls || []).map((s: { id: string }) => s.id);
    } else {
      serviceIds = await getCollaboratorServices(collaboratorId);
    }
    if (serviceIds.length === 0) {
      return NextResponse.json({ success: true, data: { orders: [], summary: { count: 0, revenue: 0, fees: 0, breakdown: null } } });
    }

    // Settlement rule (agreed 2026-07-10): a fee is owed per PAID order,
    // assigned to the month of paid_at, excluding cancelled/refunded orders.
    // (Previously counted ALL non-draft orders by created_at, which inflated
    // the totals with unpaid/abandoned/cancelled orders.)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = createAdminClient() as any;
    const query = admin
      .from('orders')
      .select('id, friendly_order_id, order_number, status, total_price, customer_data, created_at, paid_at, is_test, services:service_id(name, slug, lawyer_fee_ron)')
      .in('service_id', serviceIds)
      .eq('payment_status', 'paid')
      .neq('status', 'cancelled')
      .is('refunded_at', null)
      .order('paid_at', { ascending: false });

    let rangeStart = SETTLEMENT_PERIOD_START;
    let rangeEnd = new Date().toISOString();
    const isMonth = /^\d{4}-\d{2}$/.test(month);
    if (isMonth) {
      const [y, m] = month.split('-').map(Number);
      rangeStart = new Date(Date.UTC(y, m - 1, 1)).toISOString();
      rangeEnd = new Date(Date.UTC(y, m, 1)).toISOString();
    }

    // All orders are loaded: the monthly statement needs the earlier months
    // too (the settlement is cumulative). The list is filtered by month below.
    const { data, error } = await query;
    if (error) {
      console.error('[admin] collaborator orders error:', error.message);
      return NextResponse.json({ success: false, error: 'Eroare la încărcarea comenzilor' }, { status: 500 });
    }

    // Taxele OCPI plătite pe comenzile perioadei — partea de cost a modelului
    // 50/50 (doar la colaboratorii pe servicii; avocatul n-are taxe ANCPI).
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const orderIds = (data || []).map((o: any) => o.id);
    const costsByOrder = new Map<string, number>();
    const feeRecorded = new Set<string>();
    for (let i = 0; i < orderIds.length; i += 200) {
      const { data: costRows } = await admin
        .from('order_supplier_costs')
        .select('order_id, supplier, category, amount_ron')
        .in('order_id', orderIds.slice(i, i + 200));
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      for (const row of (costRows ?? []) as any[]) {
        if (hasAncpiFeeRow([row])) feeRecorded.add(row.order_id);
        const amount = sumAncpiCosts([row]);
        if (amount > 0) {
          costsByOrder.set(row.order_id, (costsByOrder.get(row.order_id) ?? 0) + amount);
        }
      }
    }

    // Comisioanele procesatorului (Stripe) — cost real al perioadei, la fel ca
    // taxele OCPI. Sincronizate de /admin/decontari.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const orderRefs = [...new Set((data || []).flatMap((o: any) => [o.friendly_order_id, o.order_number].filter(Boolean)))] as string[];
    const feeByRef = new Map<string, number>();
    for (let i = 0; i < orderRefs.length; i += 200) {
      const { data: txRows } = await admin
        .from('stripe_payout_transactions')
        .select('order_number, fee_bani')
        .in('order_number', orderRefs.slice(i, i + 200));
      for (const t of (txRows ?? []) as Array<{ order_number: string; fee_bani: number | null }>) {
        feeByRef.set(t.order_number, (feeByRef.get(t.order_number) ?? 0) + (Number(t.fee_bani) || 0) / 100);
      }
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const allOrders = (data || []).map((o: any) => {
      const c = o.customer_data?.contact || {};
      const fee = Number(o.services?.lawyer_fee_ron) || 0;
      return {
        id: o.id,
        friendlyOrderId: o.friendly_order_id || o.id.slice(0, 8),
        service: o.services?.name || '—',
        client: formatPersonName(c.lastName, c.firstName) || c.email || '—',
        email: c.email || '',
        status: o.status,
        total: Number(o.total_price) || 0,
        fee,
        ocpiCost: Math.round((costsByOrder.get(o.id) ?? 0) * 100) / 100,
        ocpiRecorded: feeRecorded.has(o.id),
        serviceSlug: o.services?.slug || '',
        stripeFee: Math.round((feeByRef.get(o.friendly_order_id) ?? feeByRef.get(o.order_number) ?? 0) * 100) / 100,
        isTest: !!o.is_test,
        createdAt: o.created_at,
        paidAt: o.paid_at,
      };
    });

    // The list (and the totals below) cover the selected month only.
    const orders = isMonth
      ? allOrders.filter((o: { paidAt: string | null }) => !!o.paidAt && bucharestMonth(o.paidAt) === month)
      : allOrders;

    // Test orders stay visible in the list (flagged) but owe no fee.
    const billable = orders.filter((o: { isTest: boolean }) => !o.isTest);
    const revenue = billable.reduce((s: number, o: { total: number }) => s + o.total, 0);
    const ocpiTotal = billable.reduce((s: number, o: { ocpiCost: number }) => s + o.ocpiCost, 0);
    // Cheltuielile de perioadă (reclamă etc.) pentru zona colaboratorului.
    let periodCosts = 0;
    let costRowsAll: Array<{ amount_ron: number; period_start: string }> = [];
    if (collaboratorId !== '__avocat__') {
      const { data: costRows } = await admin
        .from('collaborator_period_costs')
        .select('amount_ron, period_start')
        .eq('collaborator_id', collaboratorId);
      costRowsAll = withFixedMonthlyCosts(
        (costRows ?? []) as Array<{ amount_ron: number; period_start: string }>,
        bucharestMonth(new Date().toISOString())
      );
      for (const c of costRowsAll) {
        if (/^\d{4}-\d{2}$/.test(month) && !c.period_start.startsWith(month)) continue;
        periodCosts += Number(c.amount_ron) || 0;
      }
    }

    const stripeTotal = billable.reduce((s: number, o: { stripeFee: number }) => s + o.stripeFee, 0);
    const commissionTotal = billable.reduce((s: number, o: { fee: number }) => s + o.fee, 0);
    const summary = {
      count: billable.length,
      revenue: Math.round(revenue * 100) / 100,
      fees: Math.round(commissionTotal * 100) / 100,
      // The 50/50 profit model — irrelevant for __avocat__ (fee-based deal).
      breakdown: collaboratorId === '__avocat__' ? null : computeSettlementBreakdown(revenue, ocpiTotal, {
        stripeFees: stripeTotal,
        // Comisionul se scade din partea colaboratorului, nu din profit.
        commission: commissionTotal,
        platformCost: platformCostForRange(rangeStart, rangeEnd),
        otherCosts: periodCosts,
        pendingOcpi: estimatePendingOcpi(
          billable.map((o: { serviceSlug: string; status: string; ocpiCost: number; ocpiRecorded: boolean }) => ({
            serviceSlug: o.serviceSlug, status: o.status, ocpiCost: o.ocpiCost, ocpiRecorded: o.ocpiRecorded,
          }))
        ),
      }),
    };

    // Monthly statement (topograf only): the month's result, what is owed
    // for it, what was paid.
    const statement = collaboratorId !== '__avocat__' && isMonth
      ? buildMonthlyStatement(
          allOrders.map((o: { paidAt: string | null; total: number; ocpiCost: number; ocpiRecorded: boolean; stripeFee: number; fee: number; serviceSlug: string; service: string; status: string; isTest: boolean }) => ({
            paidAt: o.paidAt, total: o.total, ocpiCost: o.ocpiCost, ocpiRecorded: o.ocpiRecorded, stripeFee: o.stripeFee,
            commission: o.fee, serviceSlug: o.serviceSlug, serviceName: o.service, status: o.status, isTest: o.isTest,
          })),
          costRowsAll.map((c) => ({ amount: Number(c.amount_ron) || 0, periodStart: c.period_start })),
          month
        )
      : null;

    if (format === 'tsv') {
      const COLUMNS = ['Comandă', 'Serviciu', 'Client', 'Email', 'Status', 'Preț (RON)', 'Taxă OCPI (RON)', 'Onorariu (RON)', 'Test', 'Dată'];
      const lines = [COLUMNS.join('\t')];
      for (const o of orders) {
        lines.push([
          tsvCell(o.friendlyOrderId), tsvCell(o.service), tsvCell(o.client), tsvCell(o.email),
          tsvCell(o.status), tsvCell(o.total.toFixed(2)), tsvCell(o.ocpiCost.toFixed(2)), tsvCell(o.fee.toFixed(2)),
          o.isTest ? 'da' : 'nu', tsvCell(new Date(o.paidAt || o.createdAt).toLocaleDateString('ro-RO')),
        ].join('\t'));
      }
      lines.push('');
      lines.push(['TOTAL', '', '', '', String(summary.count), summary.revenue.toFixed(2), summary.breakdown ? summary.breakdown.ocpiCosts.toFixed(2) : '', summary.fees.toFixed(2), '', ''].join('\t'));
      if (summary.breakdown) {
        const b = summary.breakdown;
        lines.push('');
        lines.push(['Împărțeala 50/50:', '', '', '', '', '', '', '', '', ''].join('\t'));
        lines.push(['Net fără TVA', b.netOfVat.toFixed(2)].join('\t'));
        lines.push(['Taxe OCPI', b.ocpiCosts.toFixed(2)].join('\t'));
        lines.push(['Profit brut', b.grossProfit.toFixed(2)].join('\t'));
        lines.push(['Impozit profit 16%', b.profitTax.toFixed(2)].join('\t'));
        lines.push(['Impozit dividende 16%', b.dividendTax.toFixed(2)].join('\t'));
        lines.push(['Net de distribuit', b.distributable.toFixed(2)].join('\t'));
        lines.push(['Partea fiecăruia (50%)', b.sharePerSide.toFixed(2)].join('\t'));
      }
      const fname = `colaborator-${collaboratorId.slice(0, 8)}${month ? '-' + month : ''}.tsv`;
      return new Response('﻿' + lines.join('\n'), {
        headers: {
          'Content-Type': 'text/tab-separated-values; charset=utf-8',
          'Content-Disposition': `attachment; filename="${fname}"`,
        },
      });
    }

    return NextResponse.json({ success: true, data: { orders, summary, statement } });
  } catch (error) {
    console.error('[admin] collaborator orders error:', error);
    return NextResponse.json({ success: false, error: 'Eroare internă' }, { status: 500 });
  }
}
