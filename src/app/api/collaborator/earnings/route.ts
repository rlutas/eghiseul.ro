import { NextRequest, NextResponse } from 'next/server';
import { COLLAB_HIDDEN_STATUSES } from '@/lib/collaborator/hidden-statuses';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { getCollaboratorServices } from '@/lib/admin/permissions';
import { resolveCollaboratorContext } from '@/lib/admin/collaborator-context';
import { requirePrivateUnlock } from '@/lib/collaborator/private-gate';
import {
  computeSettlementBreakdown,
  sumAncpiCosts,
  hasAncpiFeeRow,
  platformCostForRange,
  withFixedMonthlyCosts,
  pendingOcpiSummary,
  averageOcpiBySlug,
  estimateOrderOcpi,
  SETTLEMENT_PERIOD_START,
  LAST_SETTLEMENT,
  DISTRIBUTIONS,
  IDENTIFICATION_OCPI,
} from '@/lib/collaborator/settlement';
import { getAdvancesSummary } from '@/lib/collaborator/advances';
import { buildMonthlyStatement, bucharestMonth, previousMonth } from '@/lib/collaborator/statement';

/**
 * Settlement view for the authenticated collaborator (topograph).
 *
 * The money model is the 50/50 PROFIT SPLIT from
 * `@/lib/collaborator/settlement` (single source of truth — same math as the
 * signed 26.08 settlement): collected revenue net of VAT, minus OCPI fees,
 * minus company taxes, halved. NOT a per-order fee.
 *
 * Same scope rule as the orders list: payment_status=paid, not cancelled, not
 * refunded; test orders visible but not counted. NO client personal data.
 *
 * Query: month=YYYY-MM (default current month) or month=all (whole
 * collaboration, from SETTLEMENT_PERIOD_START).
 */
export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);

    let collaboratorId: string;
    try {
      let preview: boolean;
      ({ collaboratorId, preview } = await resolveCollaboratorContext(user.id, searchParams.get('as')));
      // Pagină privată: cere parola internă (cookie) dacă e setată pentru colaborator.
      if (!preview) await requirePrivateUnlock(collaboratorId);
    } catch (e) {
      if (e instanceof Response) return e;
      throw e;
    }

    const serviceIds = await getCollaboratorServices(collaboratorId);

    // Default: last month, the one being settled.
    const defaultMonth = previousMonth();
    const monthParam = searchParams.get('month') || '';
    const month = monthParam === 'all'
      ? 'all'
      : /^\d{4}-\d{2}$/.test(monthParam) ? monthParam : defaultMonth;

    // All orders are loaded: the monthly statement needs the earlier months
    // too (the settlement is cumulative). The list is filtered by month below.
    const start = SETTLEMENT_PERIOD_START;
    const end: string | null = null;

    // Same scope as the orders list: own services OR orders assigned directly.
    const scopeFilter = serviceIds.length > 0
      ? `service_id.in.(${serviceIds.join(',')}),assigned_collaborator_id.eq.${collaboratorId}`
      : `assigned_collaborator_id.eq.${collaboratorId}`;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const admin = createAdminClient() as any;
    let query = admin
      .from('orders')
      .select('id, friendly_order_id, order_number, status, paid_at, is_test, total_price, customer_data, services:service_id(name, slug, lawyer_fee_ron)')
      .or(scopeFilter)
      .eq('payment_status', 'paid')
      .not('status', 'in', `(${COLLAB_HIDDEN_STATUSES.join(',')})`)
      .is('refunded_at', null)
      .gte('paid_at', start)
      .order('paid_at', { ascending: false });
    if (end) query = query.lt('paid_at', end);

    const { data, error } = await query;
    if (error) {
      console.error('[collaborator] earnings error:', error.message);
      return NextResponse.json({ success: false, error: 'Eroare la încărcarea decontului' }, { status: 500 });
    }

    // Taxele OCPI plătite pe comenzile din perioadă — partea de cost a
    // profitului. Chunked: .in() cu mii de id-uri ar depăși limita de URL.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const orderIds = (data ?? []).map((o: any) => o.id);
    const costsByOrder = new Map<string, number>();
    const feeRecorded = new Set<string>();
    for (let i = 0; i < orderIds.length; i += 200) {
      const chunk = orderIds.slice(i, i + 200);
      const { data: costRows, error: costErr } = await admin
        .from('order_supplier_costs')
        .select('order_id, supplier, category, amount_ron')
        .in('order_id', chunk);
      if (costErr) {
        console.error('[collaborator] earnings costs error:', costErr.message);
        return NextResponse.json({ success: false, error: 'Eroare la încărcarea decontului' }, { status: 500 });
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      for (const row of (costRows ?? []) as any[]) {
        if (hasAncpiFeeRow([row])) feeRecorded.add(row.order_id);
        const amount = sumAncpiCosts([row]);
        if (amount > 0) {
          costsByOrder.set(row.order_id, (costsByOrder.get(row.order_id) ?? 0) + amount);
        }
      }
    }

    // Comisioanele procesatorului (Stripe) pe comenzile perioadei — cost real,
    // sincronizat de /admin/decontari în stripe_payout_transactions.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const orderRefs = [...new Set((data ?? []).flatMap((o: any) => [o.friendly_order_id, o.order_number].filter(Boolean)))] as string[];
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
    const allOrders = (data ?? []).map((o: any) => {
      const p = o.customer_data?.property ?? {};
      return {
        id: o.id,
        friendlyOrderId: o.friendly_order_id || o.id.slice(0, 8),
        service: o.services?.name || '—',
        locality: [p.locality, p.county].filter(Boolean).join(', ') || '—',
        status: o.status,
        paidAt: o.paid_at,
        // Prețul plătit de client (TVA inclus) — baza veniturilor.
        clientTotal: Number(o.total_price) || 0,
        // Taxa OCPI plătită pe comanda asta (0 = încă neînregistrată).
        ocpiCost: Math.round((costsByOrder.get(o.id) ?? 0) * 100) / 100,
        // Taxa e trecută pe comandă, chiar și cu 0 lei (CF colectiv).
        ocpiRecorded: feeRecorded.has(o.id),
        // Comisionul Stripe reținut pe încasarea comenzii.
        stripeFee: Math.round(((feeByRef.get(o.friendly_order_id) ?? feeByRef.get(o.order_number) ?? 0)) * 100) / 100,
        // Comisionul de 15 lei/comandă, unde serviciul îl are setat.
        commission: Number(o.services?.lawyer_fee_ron) || 0,
        serviceSlug: o.services?.slug || '',
        isTest: !!o.is_test,
      };
    });

    const orders = month === 'all'
      ? allOrders
      : allOrders.filter((o: { paidAt: string | null }) => !!o.paidAt && bucharestMonth(o.paidAt) === month);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const billable = orders.filter((o: any) => !o.isTest);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const collected = billable.reduce((s: number, o: any) => s + o.clientTotal, 0);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ocpiTotal = billable.reduce((s: number, o: any) => s + o.ocpiCost, 0);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const stripeTotal = billable.reduce((s: number, o: any) => s + o.stripeFee, 0);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const commissionTotal = billable.reduce((s: number, o: any) => s + o.commission, 0);
    const platformCost = platformCostForRange(start, end ?? new Date().toISOString());
    // Cheltuielile de perioadă (reclamă etc.) — transparente și pentru el.
    const { data: storedCostRows } = await admin
      .from('collaborator_period_costs')
      .select('amount_ron, period_start')
      .eq('collaborator_id', collaboratorId);
    const periodCostRows = withFixedMonthlyCosts(
      (storedCostRows ?? []) as Array<{ amount_ron: number; period_start: string }>,
      bucharestMonth(new Date().toISOString())
    );
    const statement = month === 'all'
      ? null
      : buildMonthlyStatement(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          allOrders.map((o: any) => ({
            paidAt: o.paidAt, total: o.clientTotal, ocpiCost: o.ocpiCost, ocpiRecorded: o.ocpiRecorded, stripeFee: o.stripeFee,
            commission: o.commission, serviceSlug: o.serviceSlug, serviceName: o.service, status: o.status, isTest: o.isTest,
          })),
          ((periodCostRows ?? []) as Array<{ amount_ron: number; period_start: string }>).map((c) => ({
            amount: Number(c.amount_ron) || 0, periodStart: c.period_start,
          })),
          month
        );
    const otherCosts = ((periodCostRows ?? []) as Array<{ amount_ron: number; period_start: string }>)
      .filter((c) => (month === 'all' ? true : c.period_start.startsWith(month)))
      .reduce((s, c) => s + (Number(c.amount_ron) || 0), 0);
    // Taxele care abia urmează: orice comandă încasată fără taxă înregistrată.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const taxInputs = billable.map((o: any) => ({ serviceSlug: o.serviceSlug, status: o.status, ocpiCost: o.ocpiCost, ocpiRecorded: o.ocpiRecorded }));
    const pending = pendingOcpiSummary(taxInputs);
    const pendingOcpi = pending.total;
    const avgBySlug = averageOcpiBySlug(taxInputs);
    for (const o of orders) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (o as any).ocpiEstimate = o.isTest ? 0 : estimateOrderOcpi(o, avgBySlug);
    }

    const breakdown = computeSettlementBreakdown(collected, ocpiTotal, {
      stripeFees: stripeTotal,
      commission: commissionTotal,
      platformCost,
      otherCosts,
      pendingOcpi,
    });

    // Money sent to him for OCPI fees vs fees recorded: same numbers as the admin panel.
    let advances: Awaited<ReturnType<typeof getAdvancesSummary>> | null = null;
    try {
      advances = await getAdvancesSummary(admin, collaboratorId, serviceIds);
    } catch (e) {
      console.error('[collaborator] earnings advances error:', e instanceof Error ? e.message : e);
    }

    return NextResponse.json({
      success: true,
      data: {
        month,
        advances: advances && {
          sent: advances.sent,
          spent: advances.spent,
          balance: advances.balance,
          list: advances.advances.map((a) => ({
            sentAt: a.sent_at, amount: Number(a.amount_ron) || 0, method: a.method, note: a.note,
          })),
        },
        orders,
        summary: {
          count: billable.length,
          totalCollected: breakdown.collectedWithVat,
        },
        breakdown,
        statement,
        pendingOcpi: pending,
        identificationOcpi: IDENTIFICATION_OCPI,
        distributions: DISTRIBUTIONS.map((d) => ({
          on: d.on,
          perSideRon: d.perSideRon,
          collaboratorCashRon: d.collaboratorCashRon,
          collaboratorInvoicedRon: d.collaboratorInvoicedRon,
        })),
        lastSettlement: LAST_SETTLEMENT,
      },
    });
  } catch (error) {
    console.error('[collaborator] earnings error:', error);
    return NextResponse.json({ success: false, error: 'Eroare internă' }, { status: 500 });
  }
}
