'use client';

import { SettlementStatement } from '@/components/collaborator/settlement-statement';
import { previousMonth, type MonthlyStatement } from '@/lib/collaborator/statement';
import { useEffect, useMemo, useState } from 'react';
import { Download, Users, ClipboardList, Wallet, Receipt, ListChecks, Eye, FileSpreadsheet, Plus, X, Loader2, Lock } from 'lucide-react';
import { useAdminPermissions } from '@/hooks/use-admin-permissions';
import { findStatusLabel } from '@/lib/admin/status-options';
import { AVOCAT_SETTLEMENTS, settlementTotal, settlementOutstanding } from '@/lib/admin/avocat-settlements';

interface Collaborator {
  id: string;
  name: string;
  email: string;
  feeLabel: string;
  services: { service_id: string; name: string; slug: string }[];
  /** Parola internă a paginilor private (Decont, Serviciile mele) e setată. */
  privatePasswordSet: boolean;
}
interface CollabOrder {
  id: string;
  friendlyOrderId: string;
  service: string;
  client: string;
  status: string;
  total: number;
  fee: number;
  ocpiCost: number;
  ocpiRecorded?: boolean;
  isTest: boolean;
  createdAt: string;
}
interface Breakdown {
  collectedWithVat: number;
  netOfVat: number;
  vat: number;
  ocpiCosts: number;
  stripeFees: number;
  commission: number;
  platformCost: number;
  otherCosts: number;
  pendingOcpi: number;
  totalCosts: number;
  grossProfit: number;
  profitTax: number;
  netProfit: number;
  dividendTax: number;
  distributable: number;
  sharePerSide: number;
  collaboratorShare: number;
  alreadyDistributed: number;
  toSettle: number;
  projectedSharePerSide: number;
  collaboratorReceived: number;
  collaboratorToReceive: number;
  commissionToInvoice: number;
  collaboratorCashToReceive: number;
}
interface Summary { count: number; revenue: number; fees: number; breakdown: Breakdown | null }

function monthOptions(): { value: string; label: string }[] {
  const opts = [{ value: '', label: 'Toate lunile' }];
  const now = new Date();
  const months = ['ian', 'feb', 'mar', 'apr', 'mai', 'iun', 'iul', 'aug', 'sep', 'oct', 'noi', 'dec'];
  for (let i = 0; i < 12; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    opts.push({ value, label: `${months[d.getMonth()]} ${d.getFullYear()}` });
  }
  return opts;
}


/** Admin-manageable service assignments (decizie 2026-07-15): bife pe servicii
 *  în loc de migrări manuale. users.manage only — schimbă ce comenzi vede
 *  colaboratorul prin RLS. */
function ServiceAssignments({ collaboratorId, onChanged }: { collaboratorId: string; onChanged: () => void }) {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<{ id: string; slug: string; name: string; category: string; assigned: boolean }[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!open || !collaboratorId) return;
    (async () => {
      const res = await fetch(`/api/admin/collaborators/services?collaboratorId=${collaboratorId}`);
      const json = await res.json();
      if (json.success) setRows(json.data);
      else setErr(json.error || 'Eroare la încărcare');
    })();
  }, [open, collaboratorId]);

  const toggle = async (serviceId: string, assigned: boolean) => {
    setBusy(serviceId);
    setErr('');
    try {
      const res = await fetch('/api/admin/collaborators/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collaboratorId, serviceId, assigned }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Eroare');
      setRows((r) => r.map((x) => (x.id === serviceId ? { ...x, assigned } : x)));
      onChanged();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Eroare');
    } finally {
      setBusy(null);
    }
  };

  const byCategory = rows.reduce<Record<string, typeof rows>>((acc, r) => {
    (acc[r.category] ??= []).push(r);
    return acc;
  }, {});

  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-5 py-3 text-left"
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <ListChecks className="h-4 w-4 text-primary-600" />
          Servicii alocate ({rows.filter((r) => r.assigned).length || '…'})
        </span>
        <span className="text-xs text-slate-400">{open ? 'ascunde' : 'gestionează'}</span>
      </button>
      {open && (
        <div className="border-t border-slate-100 px-5 py-4">
          <p className="mb-3 text-xs text-slate-500">
            Bifat = colaboratorul vede și lucrează comenzile serviciului (și intră în decontul lui).
            Debifat = serviciul se lucrează intern.
          </p>
          {err && <p className="mb-2 text-xs font-semibold text-red-600">{err}</p>}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(byCategory).map(([cat, items]) => (
              <div key={cat}>
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400">{cat}</p>
                <ul className="space-y-1">
                  {items.map((svc) => (
                    <li key={svc.id}>
                      <label className="flex items-center gap-2 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={svc.assigned}
                          disabled={busy === svc.id}
                          onChange={(e) => toggle(svc.id, e.target.checked)}
                          className="h-4 w-4"
                        />
                        {svc.name}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** Avansurile trimise colaboratorului pentru taxele instituțiilor (OCPI).
 *  Banii pleacă din contul lui Raul (de regulă Revolut) ca el să poată plăti
 *  taxa la depunere; consumul e în order_supplier_costs, per comandă. Soldul
 *  arată cât mai are la el, neconsumat — se confruntă la decont. */
interface Advance {
  id: string; amount_ron: number; sent_at: string; method: string; note: string | null;
}

const ADVANCE_METHODS: [string, string][] = [
  ['revolut', 'Transfer Revolut'],
  ['card', 'Taxă plătită cu cardul'],
  ['transfer', 'Transfer bancar'],
  ['numerar', 'Numerar'],
  ['alt', 'Altfel'],
];

/**
 * Parola internă a paginilor private din portal (Decont lunar, Serviciile
 * mele). Colaboratorul își împarte contul cu un angajat: angajatul lucrează
 * comenzile, dar decontul și prețurile se deschid doar cu parola asta.
 * Se păstrează doar hash-ul — nu se poate afișa înapoi, doar înlocui.
 */
function PrivatePasswordPanel({ collaboratorId, isSet, onChanged }: { collaboratorId: string; isSet: boolean; onChanged: () => void }) {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const save = async () => {
    setBusy(true); setMsg(null);
    try {
      const res = await fetch('/api/admin/collaborators/private-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collaboratorId, password }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Eroare');
      setPassword(''); setOpen(false);
      setMsg({ ok: true, text: 'Parola a fost setată. Transmite-o doar titularului.' });
      onChanged();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : 'Eroare' });
    } finally { setBusy(false); }
  };

  const remove = async () => {
    setBusy(true); setMsg(null);
    try {
      const res = await fetch('/api/admin/collaborators/private-password', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collaboratorId }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Eroare');
      setMsg({ ok: true, text: 'Gardul a fost scos — paginile se deschid fără parolă.' });
      onChanged();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : 'Eroare' });
    } finally { setBusy(false); }
  };

  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-slate-700">
            <Lock className="h-4 w-4" />
            <span className="text-sm font-semibold">Parolă pagini private (Decont, Serviciile mele)</span>
            <span className={`rounded-full px-2 py-0.5 text-xs ${isSet ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
              {isSet ? 'setată' : 'nesetată'}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Când e setată, comenzile se lucrează normal din cont, dar decontul și prețurile
            cer parola asta. O știe doar titularul, nu angajații lui.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => { setOpen((v) => !v); setMsg(null); }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {isSet ? 'Schimbă parola' : 'Setează parola'}
          </button>
          {isSet && (
            <button
              type="button"
              disabled={busy}
              onClick={remove}
              className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
            >
              Scoate gardul
            </button>
          )}
        </div>
      </div>
      {open && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <input
            type="text"
            autoComplete="off"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Parolă nouă (min. 6 caractere)"
            className="w-64 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
          />
          <button
            type="button"
            disabled={busy || password.trim().length < 6}
            onClick={save}
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
          >
            {busy ? 'Se salvează...' : 'Salvează'}
          </button>
        </div>
      )}
      {msg && <p className={`mt-3 text-sm ${msg.ok ? 'text-emerald-700' : 'text-red-600'}`}>{msg.text}</p>}
    </div>
  );
}

function AdvancesPanel({ collaboratorId }: { collaboratorId: string }) {
  const [advances, setAdvances] = useState<Advance[]>([]);
  const [summary, setSummary] = useState({ sent: 0, spent: 0, balance: 0 });
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState('');
  const [sentAt, setSentAt] = useState(() => new Date().toISOString().slice(0, 10));
  const [method, setMethod] = useState('revolut');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const res = await fetch(`/api/admin/collaborators/advances?collaboratorId=${collaboratorId}`);
    const json = await res.json();
    if (json.success) { setAdvances(json.data.advances); setSummary(json.data.summary); }
    setLoading(false);
  };

  useEffect(() => {
    let alive = true;
    const t = setTimeout(() => {
      setLoading(true);
      void (async () => { if (alive) await load(); })();
    }, 0);
    return () => { alive = false; clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collaboratorId]);

  const add = async () => {
    const value = Number(amount.replace(',', '.'));
    if (!Number.isFinite(value) || value <= 0) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/collaborators/advances', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collaboratorId, amountRon: value, sentAt, method, note }),
      });
      if (!res.ok) { alert('Nu s-a putut salva avansul.'); return; }
      setAmount(''); setNote('');
      await load();
    } finally { setSaving(false); }
  };

  const remove = async (id: string) => {
    const res = await fetch(`/api/admin/collaborators/advances?id=${id}`, { method: 'DELETE' });
    if (res.ok) await load();
  };

  const fmt2 = (n: number) => n.toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Avansuri pentru taxe</h2>
          <p className="text-xs text-slate-500">Banii trimiși colaboratorului ca să plătească taxele la instituții. Consumul se ia din taxele înregistrate pe comenzi.</p>
        </div>
      </div>

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 p-3">
          <p className="text-[11px] uppercase tracking-wide text-slate-500">Trimis</p>
          <p className="text-lg font-bold text-slate-900">{fmt2(summary.sent)} <span className="text-xs font-semibold text-slate-400">RON</span></p>
        </div>
        <div className="rounded-lg border border-slate-200 p-3">
          <p className="text-[11px] uppercase tracking-wide text-slate-500">Consumat în taxe</p>
          <p className="text-lg font-bold text-slate-900">{fmt2(summary.spent)} <span className="text-xs font-semibold text-slate-400">RON</span></p>
        </div>
        <div className={`rounded-lg border p-3 ${summary.balance < 0 ? 'border-rose-300 bg-rose-50' : 'border-emerald-300 bg-emerald-50'}`}>
          <p className="text-[11px] uppercase tracking-wide text-slate-500">Sold la colaborator</p>
          <p className={`text-lg font-bold ${summary.balance < 0 ? 'text-rose-700' : 'text-emerald-700'}`}>{fmt2(summary.balance)} <span className="text-xs font-semibold text-slate-400">RON</span></p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-end gap-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Sumă (RON)</label>
          <input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" placeholder="500" className="w-28 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Data</label>
          <input type="date" value={sentAt} onChange={(e) => setSentAt(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Cum</label>
          <select value={method} onChange={(e) => setMethod(e.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
            {ADVANCE_METHODS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
        <div className="min-w-[180px] flex-1">
          <label className="mb-1 block text-xs font-medium text-slate-500">Mențiune (opțional)</label>
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="ex. taxe OCPI Ilfov" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <button type="button" onClick={() => void add()} disabled={saving || !amount} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50">
          {saving ? 'Se salvează...' : 'Adaugă'}
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr><th className="px-3 py-2">Data</th><th className="px-3 py-2">Cum</th><th className="px-3 py-2">Mențiune</th><th className="px-3 py-2 text-right">Sumă</th><th className="px-3 py-2"></th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr><td colSpan={5} className="px-3 py-6 text-center text-slate-500">Se încarcă...</td></tr>
            ) : advances.length === 0 ? (
              <tr><td colSpan={5} className="px-3 py-6 text-center text-slate-500">Niciun avans înregistrat.</td></tr>
            ) : advances.map((a) => (
              <tr key={a.id} className="hover:bg-slate-50">
                <td className="px-3 py-2 text-slate-600">{a.sent_at}</td>
                <td className="px-3 py-2 text-slate-700">{ADVANCE_METHODS.find(([v]) => v === a.method)?.[1] ?? a.method}</td>
                <td className="px-3 py-2 text-slate-500">{a.note || '—'}</td>
                <td className="px-3 py-2 text-right font-medium text-slate-900">{fmt2(Number(a.amount_ron))}</td>
                <td className="px-3 py-2 text-right">
                  <button type="button" onClick={() => void remove(a.id)} className="text-slate-400 hover:text-rose-600" title="Șterge">
                    <X className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Cheltuielile de perioadă pe zona colaboratorului — bugetul de reclamă în
 *  primul rând. Nu se leagă de o comandă, dar se scad din profit înainte de
 *  împărțeală, ca orice cost real (cerut de Raul, 07.09.2026). */
interface PeriodCost {
  id: string; label: string; amount_ron: number; period_start: string; period_end: string;
  category: string; note: string | null;
}

const COST_CATEGORIES: [string, string][] = [
  ['reclama', 'Reclamă'],
  ['abonament', 'Abonament'],
  ['instrumente', 'Instrumente'],
  ['alt', 'Altceva'],
];

function PeriodCostsPanel({ collaboratorId }: { collaboratorId: string }) {
  const [costs, setCosts] = useState<PeriodCost[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('reclama');
  const [periodStart, setPeriodStart] = useState(() => new Date().toISOString().slice(0, 8) + '01');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const res = await fetch(`/api/admin/collaborators/costs?collaboratorId=${collaboratorId}`);
    const json = await res.json();
    if (json.success) { setCosts(json.data.costs); setTotal(json.data.total); }
    setLoading(false);
  };

  useEffect(() => {
    let alive = true;
    const t = setTimeout(() => { setLoading(true); void (async () => { if (alive) await load(); })(); }, 0);
    return () => { alive = false; clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collaboratorId]);

  const add = async () => {
    const value = Number(amount.replace(',', '.'));
    if (!label.trim() || !Number.isFinite(value) || value <= 0) return;
    setSaving(true);
    try {
      const end = new Date(Date.UTC(Number(periodStart.slice(0, 4)), Number(periodStart.slice(5, 7)), 0))
        .toISOString().slice(0, 10);
      const res = await fetch('/api/admin/collaborators/costs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collaboratorId, label, amountRon: value, category, periodStart, periodEnd: end }),
      });
      if (!res.ok) { alert('Nu s-a putut salva cheltuiala.'); return; }
      setLabel(''); setAmount('');
      await load();
    } finally { setSaving(false); }
  };

  const remove = async (id: string) => {
    const res = await fetch(`/api/admin/collaborators/costs?id=${id}`, { method: 'DELETE' });
    if (res.ok) await load();
  };

  const fmt2 = (n: number) => n.toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-3">
        <h2 className="text-sm font-semibold text-slate-900">Cheltuieli de perioadă</h2>
        <p className="text-xs text-slate-500">Reclamă și alte cheltuieli care țin de serviciile lucrate împreună. Se scad din profit înainte de împărțeală. Total înregistrat: <strong>{fmt2(total)} RON</strong></p>
      </div>

      <div className="mb-4 flex flex-wrap items-end gap-2">
        <div className="min-w-[200px] flex-1">
          <label className="mb-1 block text-xs font-medium text-slate-500">Denumire</label>
          <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Google Ads — cadastru/PAD" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Sumă (RON)</label>
          <input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" placeholder="688,33" className="w-28 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Luna</label>
          <input type="month" value={periodStart.slice(0, 7)} onChange={(e) => setPeriodStart(`${e.target.value}-01`)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Categorie</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
            {COST_CATEGORIES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
        <button type="button" onClick={() => void add()} disabled={saving || !label || !amount} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50">
          {saving ? 'Se salvează...' : 'Adaugă'}
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr><th className="px-3 py-2">Luna</th><th className="px-3 py-2">Denumire</th><th className="px-3 py-2">Categorie</th><th className="px-3 py-2 text-right">Sumă</th><th className="px-3 py-2"></th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr><td colSpan={5} className="px-3 py-6 text-center text-slate-500">Se încarcă...</td></tr>
            ) : costs.length === 0 ? (
              <tr><td colSpan={5} className="px-3 py-6 text-center text-slate-500">Nicio cheltuială înregistrată.</td></tr>
            ) : costs.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50">
                <td className="px-3 py-2 text-slate-600">{c.period_start.slice(0, 7)}</td>
                <td className="px-3 py-2 text-slate-800">{c.label}</td>
                <td className="px-3 py-2 text-slate-500">{COST_CATEGORIES.find(([v]) => v === c.category)?.[1] ?? c.category}</td>
                <td className="px-3 py-2 text-right font-medium text-slate-900">{fmt2(Number(c.amount_ron))}</td>
                <td className="px-3 py-2 text-right">
                  <button type="button" onClick={() => void remove(c.id)} className="text-slate-400 hover:text-rose-600" title="Șterge">
                    <X className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Decontul avocatei colaboratoare (caziere + integritate + stare civilă) — cerut de
 *  Raul 05.08.2026. Componentele cabinetului (serviciu + urgență + apostilă
 *  Haga, cu reducerile aplicate), FĂRĂ livrare/traducere/legalizare/apostilă
 *  notarilor. Onorariul 15 RON/comandă e separat — se scade la decontare.
 *  Din 07.09.2026: eghiseul + cazierjudiciaronline în același raport (ecazier
 *  NU — e cabinetul ei propriu). */
type DecontPlatform = 'all' | 'eghiseul' | 'cjo';

interface DecontSummary {
  count: number; total: number; totalNet: number; totalCazier: number; totalUrgenta: number;
  totalApostila: number; totalAddon: number; apostilaCount: number; onorarii: number; onorariuPerComanda: number;
}

const EMPTY_DECONT_SUMMARY: DecontSummary = {
  count: 0, total: 0, totalNet: 0, totalCazier: 0, totalUrgenta: 0,
  totalApostila: 0, totalAddon: 0, apostilaCount: 0, onorarii: 0, onorariuPerComanda: 15,
};

const LUNI_RO = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const lunaRo = (m: string) => `${LUNI_RO[Number(m.slice(5, 7)) - 1] ?? m} ${m.slice(0, 4)}`;
const dataRo = (d: string) => `${d.slice(8, 10)}.${d.slice(5, 7)}.${d.slice(0, 4)}`;

/** Closed settlements: what was sent, checked and paid, month by month. */
function AvocatSettlementsHistory() {
  const lei = (n: number) => n.toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const rows = [...AVOCAT_SETTLEMENTS].reverse();
  const owed = rows.map((s) => ({ s, o: settlementOutstanding(s) })).filter((x) => x.o.amount > 0);
  const owedTotal = owed.reduce((sum, x) => sum + x.o.amount, 0);
  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-4 py-3">
        <h3 className="text-sm font-semibold text-slate-900">Deconturi închise</h3>
        <p className="text-xs text-slate-500">Ce s-a trimis cabinetului, verificat de Raul, și dacă s-a plătit.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm tabular-nums">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-2">Luna</th>
              <th className="px-3 py-2 text-right">Poziții</th>
              <th className="px-3 py-2 text-right">Servicii cabinet</th>
              <th className="px-3 py-2 text-right">Onorarii</th>
              <th className="px-3 py-2 text-right">Factura lunară</th>
              <th className="px-3 py-2 text-right">Transfer TM</th>
              <th className="px-3 py-2 text-right">Total către cabinet</th>
              <th className="px-3 py-2">Stare</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((s, i) => {
              const prev = rows[i + 1];
              const chg = prev ? s.servicesTotal / prev.servicesTotal - 1 : null;
              return (
                <tr key={s.month} title={s.note ?? ''}>
                  <td className="px-3 py-2 font-medium text-slate-900">{lunaRo(s.month)}</td>
                  <td className="px-3 py-2 text-right text-slate-700">{s.positions}</td>
                  <td className="px-3 py-2 text-right text-slate-700">
                    {lei(s.servicesTotal)}
                    {chg !== null && (
                      <span className={`ml-1 text-xs ${chg < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                        {chg > 0 ? '+' : ''}{Math.round(chg * 100)}%
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-right text-slate-700">{lei(s.onorarii)}</td>
                  <td className="px-3 py-2 text-right text-slate-700">{s.facturaLunara ? lei(s.facturaLunara) : '—'}</td>
                  <td className="px-3 py-2 text-right text-slate-700">{lei(s.transfer)}</td>
                  <td className="px-3 py-2 text-right font-semibold text-slate-900">{lei(settlementTotal(s))}</td>
                  <td className="px-3 py-2">
                    {s.unpaid && settlementOutstanding(s).amount > 0 ? (
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                        De plătit {lei(settlementOutstanding(s).amount)} ({settlementOutstanding(s).parts.join(', ')})
                      </span>
                    ) : s.paid ? (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">Plătit{s.paidOn ? ` ${dataRo(s.paidOn)}` : ''}</span>
                    ) : (
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                        Verificat{s.checkedOn ? ` ${dataRo(s.checkedOn)}` : ''} · de plătit
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
          {owed.length > 0 && (
            <tfoot className="border-t border-slate-200 bg-amber-50/50">
              <tr>
                <td colSpan={6} className="px-3 py-2 text-right text-xs text-slate-600">
                  Rămas de plătit cabinetului: {owed.map((x) => `${lunaRo(x.s.month)} ${lei(x.o.amount)}`).join(' + ')}
                </td>
                <td className="px-3 py-2 text-right font-semibold text-amber-800">{lei(owedTotal)}</td>
                <td />
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}

function AvocatDecont() {
  const [month, setMonth] = useState(() => {
    // Default: last month, the one being settled.
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  });
  const [platform, setPlatform] = useState<DecontPlatform>('all');
  const [rows, setRows] = useState<{
    id: string; platform: 'eghiseul' | 'documentero' | 'cjo' | 'ecazier'; orderNumber: string; paidAt: string; client: string;
    service: string; status: string; isTest: boolean; cazier: number; urgenta: number;
    apostila: number; addon: number; total: number; totalNet: number; refunded: number;
  }[]>([]);
  const [summary, setSummary] = useState<DecontSummary>(EMPTY_DECONT_SUMMARY);
  const [byPlatform, setByPlatform] = useState<Partial<Record<'eghiseul' | 'documentero' | 'cjo' | 'ecazier', DecontSummary>>>({});
  const [warnings, setWarnings] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [showExport, setShowExport] = useState(false);
  const [exporting, setExporting] = useState(false);
  // Cheltuielile lunii — se tastează la generare (nu sunt fixe în cod);
  // valorile de start sunt cele stabilite de Raul (06.10.2026); reclama
  // pornește de la 0 și se completează lunar.
  const [costs, setCosts] = useState<{ label: string; amount: string; note: string }[]>([
    {
      label: 'Taxe angajați',
      amount: '12000',
      // Informative only: the real monthly employee cost; the decont deducts 12.000.
      note: 'Informativ, cost real angajați 19.025: Carla 4.500 + Angela 4.325 + Maria 4.500 + Carla 1.500 + Maria 1.000 + Angela 500 + taxe angajat BMR 2.700',
    },
    { label: 'Programe / hosting / domenii', amount: '1000', note: '' },
    { label: 'Contabilitate', amount: '1500', note: 'EDIGITALIZARE SRL și BMR DIGITAL' },
    { label: 'Reclamă', amount: '0', note: '' },
  ]);
  const [splitRaul, setSplitRaul] = useState('55');
  const [profitTax, setProfitTax] = useState('16');
  const [dividendTax, setDividendTax] = useState('16');
  const [facturaCabinet, setFacturaCabinet] = useState('1250');
  const months = useMemo(() => monthOptions(), []);

  async function downloadXlsx() {
    setExporting(true);
    try {
      const res = await fetch('/api/admin/collaborators/avocat-decont/xlsx', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          month,
          platform,
          costs: costs
            .filter((c) => c.label.trim() && Number(c.amount))
            .map((c) => ({ label: c.label.trim(), amount: Number(c.amount), note: c.note.trim() })),
          splitRaulPercent: Number(splitRaul) || 55,
          profitTaxPercent: Number(profitTax) || 0,
          dividendTaxPercent: Number(dividendTax) || 0,
          facturaCabinet: Number(facturaCabinet) || 0,
        }),
      });
      if (!res.ok) { alert('Exportul a eșuat. Încearcă din nou.'); return; }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `decont-avocat-${month}.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  }

  useEffect(() => {
    let alive = true;
    // Deferred a tick — react-compiler flags sync setState in effects (același
    // pattern ca reloadCollaborators mai jos).
    const t = setTimeout(() => {
      setLoading(true);
      void (async () => {
        const res = await fetch(`/api/admin/collaborators/avocat-decont?month=${month}&platform=${platform}`);
        const json = await res.json();
        if (!alive) return;
        if (json.success) {
          setRows(json.data.rows);
          setSummary(json.data.summary);
          setByPlatform(json.data.byPlatform ?? {});
          setWarnings(json.data.warnings ?? []);
        }
        setLoading(false);
      })();
    }, 0);
    return () => { alive = false; clearTimeout(t); };
  }, [month, platform]);

  const fmt = (n: number) => n.toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <>
      <AvocatSettlementsHistory />
      <div className="mb-6 flex flex-wrap items-end gap-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Lună</label>
          <select value={month} onChange={(e) => setMonth(e.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
            {months.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Platformă</label>
          <select value={platform} onChange={(e) => setPlatform(e.target.value as DecontPlatform)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
            <option value="all">Toate (eghiseul, documentero, CJO, ecazier)</option>
            <option value="eghiseul">eghiseul.ro + documentero.ro</option>
            <option value="cjo">cazierjudiciaronline.com + ecazier.ro</option>
          </select>
        </div>
        <p className="max-w-sm text-xs text-slate-400">
          Doar <strong>serviciu + urgență + apostilă Haga + add-on-uri de cabinet</strong>, cu reducerile aplicate. Livrarea, traducerea, legalizarea, apostila notarilor și orice alt extra NU intră. ecazier NU intră (cabinetul ei).
        </p>
        <button
          type="button"
          onClick={() => setShowExport((v) => !v)}
          className="ml-auto inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          <FileSpreadsheet className="h-4 w-4" /> Decont Excel
        </button>
        <a
          href={`/api/admin/collaborators/avocat-decont?month=${month}&platform=${platform}&format=tsv`}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          <Download className="h-4 w-4" /> Export TSV
        </a>
      </div>

      {showExport && (
        <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">Decont Excel — {month}</p>
              <p className="text-xs text-slate-500">
                Fila „Comenzi” (cu numerele de contract și delegație din registru) + fila „Decont” (totaluri, cheltuieli, împărțire profit).
                Comisionul Stripe se ia automat, real, din tranzacțiile sincronizate.
              </p>
            </div>
            <button type="button" onClick={() => setShowExport(false)} className="rounded p-1 text-slate-400 hover:bg-white hover:text-slate-700"><X className="h-4 w-4" /></button>
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Cheltuielile lunii</p>
          <div className="space-y-2">
            {costs.map((c, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={c.label}
                  onChange={(e) => setCosts(costs.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
                  placeholder="Denumire cheltuială"
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  value={c.amount}
                  onChange={(e) => setCosts(costs.map((x, j) => (j === i ? { ...x, amount: e.target.value } : x)))}
                  placeholder="RON"
                  inputMode="decimal"
                  className="w-32 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  value={c.note}
                  onChange={(e) => setCosts(costs.map((x, j) => (j === i ? { ...x, note: e.target.value } : x)))}
                  placeholder="Comentariu (apare în Excel)"
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <button type="button" onClick={() => setCosts(costs.filter((_, j) => j !== i))} className="rounded-lg border border-slate-300 bg-white px-2 text-slate-400 hover:text-rose-600"><X className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setCosts([...costs, { label: '', amount: '', note: '' }])}
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:underline"
          >
            <Plus className="h-3 w-3" /> Adaugă cheltuială
          </button>

          <div className="mt-4 grid gap-3 sm:grid-cols-4">
            {([
              ['Partea Raul (%)', splitRaul, setSplitRaul],
              ['Impozit profit (%)', profitTax, setProfitTax],
              ['Impozit dividende (%)', dividendTax, setDividendTax],
              ['Factura lunară cabinet (RON)', facturaCabinet, setFacturaCabinet],
            ] as const).map(([label, value, setter]) => (
              <div key={label}>
                <label className="mb-1 block text-xs font-medium text-slate-500">{label}</label>
                <input value={value} onChange={(e) => setter(e.target.value)} inputMode="decimal" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => void downloadXlsx()}
            disabled={exporting}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
          >
            {exporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileSpreadsheet className="h-4 w-4" />}
            {exporting ? 'Se generează...' : 'Descarcă Excel'}
          </button>
        </div>
      )}

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-slate-500"><ClipboardList className="h-4 w-4" /><span className="text-xs uppercase tracking-wide">Comenzi</span></div>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">{summary.count}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-slate-500"><Wallet className="h-4 w-4" /><span className="text-xs uppercase tracking-wide">Servicii (cu TVA)</span></div>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">{fmt(summary.total)} <span className="text-sm font-bold text-slate-400">RON</span></p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-slate-500"><Wallet className="h-4 w-4" /><span className="text-xs uppercase tracking-wide">Servicii (fără TVA)</span></div>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">{fmt(summary.totalNet)} <span className="text-sm font-bold text-slate-400">RON</span></p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-slate-500"><Receipt className="h-4 w-4" /><span className="text-xs uppercase tracking-wide">Apostile Haga</span></div>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">{fmt(summary.totalApostila)} <span className="text-sm font-bold text-slate-400">RON</span></p>
          <p className="mt-1 text-[11px] text-slate-400">{summary.apostilaCount} apostile · incluse în total</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-slate-500"><Receipt className="h-4 w-4" /><span className="text-xs uppercase tracking-wide">Onorarii (15 × comandă)</span></div>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">{fmt(summary.onorarii)} <span className="text-sm font-bold text-slate-400">RON</span></p>
          <p className="mt-1 text-[11px] text-slate-400">Nu se adună la total — se scad la decontare.</p>
        </div>
      </div>

      {platform === 'all' && Object.values(byPlatform).some((s) => (s?.count ?? 0) > 0) && (
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          {([['eghiseul.ro', byPlatform.eghiseul], ['documentero.ro', byPlatform.documentero], ['cazierjudiciaronline.com', byPlatform.cjo], ['ecazier.ro (încasat la noi)', byPlatform.ecazier]] as Array<[string, DecontSummary | undefined]>)
            .filter((x): x is [string, DecontSummary] => (x[1]?.count ?? 0) > 0)
            .map(([label, s]) => (
            <div key={label} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
              <p className="mt-1 text-lg font-bold text-slate-900">{fmt(s.total)} <span className="text-xs font-semibold text-slate-400">RON cu TVA</span></p>
              <p className="text-xs text-slate-500">{s.count} comenzi · {fmt(s.totalNet)} fără TVA · serviciu {fmt(s.totalCazier)} · urgență {fmt(s.totalUrgenta)} · apostile {fmt(s.totalApostila)} ({s.apostilaCount}) · add-on {fmt(s.totalAddon)} · onorarii {fmt(s.onorarii)}</p>
            </div>
          ))}
        </div>
      )}

      {warnings.length > 0 && (
        <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
          <p className="mb-1 font-semibold">De verificat manual:</p>
          <ul className="list-disc pl-4">{warnings.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-3">Comandă</th>
              <th className="px-3 py-3">Platformă</th>
              <th className="px-3 py-3">Dată</th>
              <th className="px-3 py-3">Client</th>
              <th className="px-3 py-3">Serviciu</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3 text-right">Serviciu</th>
              <th className="px-3 py-3 text-right">Urgență</th>
              <th className="px-3 py-3 text-right">Apostilă</th>
              <th className="px-3 py-3 text-right">Add-on</th>
              <th className="px-3 py-3 text-right">Total cu TVA</th>
              <th className="px-3 py-3 text-right">fără TVA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr><td colSpan={12} className="px-4 py-10 text-center text-slate-500">Se încarcă...</td></tr>
            ) : rows.length === 0 ? (
              <tr><td colSpan={12} className="px-4 py-10 text-center text-slate-500">Nicio comandă în perioada selectată.</td></tr>
            ) : rows.map((r) => (
              <tr key={`${r.platform}-${r.id}`} className="hover:bg-slate-50">
                <td className="px-3 py-2 font-medium">
                  {r.platform === 'eghiseul' ? (
                    <a href={`/admin/orders/${r.id}`} className="text-primary-700 hover:underline">{r.orderNumber}</a>
                  ) : (
                    <span className="text-slate-700">{r.orderNumber}</span>
                  )}
                  {r.isTest && <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-700">TEST</span>}
                  {r.refunded > 0 && <span className="ml-2 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">RETUR {fmt(r.refunded)}</span>}
                </td>
                <td className="px-3 py-2">
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${r.platform === 'cjo' || r.platform === 'ecazier' ? 'bg-indigo-50 text-indigo-700' : 'bg-emerald-50 text-emerald-700'}`}>
                    {{ cjo: 'CJO', ecazier: 'ecazier', documentero: 'documentero', eghiseul: 'eghiseul' }[r.platform]}
                  </span>
                </td>
                <td className="px-3 py-2 text-slate-500">{(r.paidAt || '').slice(0, 10)}</td>
                <td className="px-3 py-2 text-slate-700">{r.client}</td>
                <td className="px-3 py-2 text-slate-700">{r.service}</td>
                <td className="px-3 py-2"><span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-700">{findStatusLabel(r.status)}</span></td>
                <td className="px-3 py-2 text-right text-slate-700">{fmt(r.cazier)}</td>
                <td className="px-3 py-2 text-right text-slate-700">{r.urgenta ? fmt(r.urgenta) : '—'}</td>
                <td className="px-3 py-2 text-right text-slate-700">{r.apostila ? fmt(r.apostila) : '—'}</td>
                <td className="px-3 py-2 text-right text-slate-700">{r.addon ? fmt(r.addon) : '—'}</td>
                <td className="px-3 py-2 text-right font-semibold text-slate-900">{fmt(r.total)}</td>
                <td className="px-3 py-2 text-right text-slate-500">{fmt(r.totalNet)}</td>
              </tr>
            ))}
          </tbody>
          {rows.length > 0 && (
            <tfoot className="border-t-2 border-slate-300 bg-slate-50 font-semibold text-slate-900">
              <tr>
                <td colSpan={6} className="px-3 py-2 text-right text-xs uppercase text-slate-500">Total componente:</td>
                <td className="px-3 py-2 text-right">{fmt(summary.totalCazier)}</td>
                <td className="px-3 py-2 text-right">{fmt(summary.totalUrgenta)}</td>
                <td className="px-3 py-2 text-right">{fmt(summary.totalApostila)}</td>
                <td className="px-3 py-2 text-right">{fmt(summary.totalAddon)}</td>
                <td className="px-3 py-2 text-right">{fmt(summary.total)}</td>
                <td className="px-3 py-2 text-right text-slate-500">{fmt(summary.totalNet)}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </>
  );
}

export default function CollaboratorsAdminPage() {
  const { hasPermission } = useAdminPermissions();
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [selectedId, setSelectedId] = useState('');
  // Implicit: luna trecută, cea care se decontează.
  const [month, setMonth] = useState(() => previousMonth());
  const [orders, setOrders] = useState<CollabOrder[]>([]);
  const [statement, setStatement] = useState<MonthlyStatement | null>(null);
  const [summary, setSummary] = useState<Summary>({ count: 0, revenue: 0, fees: 0, breakdown: null });
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'servicii' | 'avocat'>('servicii');
  const months = useMemo(() => monthOptions(), []);

  const reloadCollaborators = async (keepSelection = false) => {
    const res = await fetch('/api/admin/collaborators');
    const json = await res.json();
    if (json.success) {
      setCollaborators(json.data);
      if (!keepSelection && json.data.length) setSelectedId(json.data[0].id);
    }
    setLoading(false);
  };

  useEffect(() => {
    // Deferred a tick — react-compiler can't see the await gap inside
    // reloadCollaborators and flags it as sync setState in an effect.
    const t = setTimeout(() => {
      void reloadCollaborators();
    }, 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    (async () => {
      const res = await fetch(`/api/admin/collaborators/orders?collaboratorId=${selectedId}&month=${month}`);
      const json = await res.json();
      if (json.success) {
        setOrders(json.data.orders);
        setSummary(json.data.summary);
        setStatement(json.data.statement ?? null);
      }
    })();
  }, [selectedId, month]);

  if (!hasPermission('orders.view')) {
    return <p className="text-sm text-red-600">Nu ai acces la această secțiune.</p>;
  }

  const exportUrl = `/api/admin/collaborators/orders?collaboratorId=${selectedId}&month=${month}&format=tsv`;
  const fmt = (n: number) => n.toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const feeLabel = collaborators.find((c) => c.id === selectedId)?.feeLabel || 'Onorariu';

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex items-center gap-3">
        <Users className="h-6 w-6 text-primary-600" />
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Colaboratori</h1>
          <p className="text-sm text-slate-500">Comenzile și onorariile colaboratorilor (topograf, etc.).</p>
        </div>
      </div>

      {/* Tab: colaboratori pe servicii (topograf) vs decontul avocatei */}
      <div className="mb-6 flex gap-2">
        {([['servicii', 'Colaboratori servicii'], ['avocat', 'Avocat — decont cabinet']] as const).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${tab === key ? 'bg-slate-900 text-white' : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'avocat' ? (
        <AvocatDecont />
      ) : loading ? (
        <p className="text-sm text-slate-500">Se încarcă...</p>
      ) : collaborators.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          Niciun colaborator înregistrat.
        </div>
      ) : (
        <>
          {/* Controls */}
          <div className="mb-6 flex flex-wrap items-end gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Colaborator</label>
              <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
                {collaborators.map((c) => (
                  <option key={c.id} value={c.id}>{c.name} ({c.services.length} servicii)</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Lună</label>
              <select value={month} onChange={(e) => setMonth(e.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
                {months.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
              </select>
            </div>
            {/* Preview: portalul colaboratorului, exact cum îl vede el (read-only). */}
            {hasPermission('users.manage') && selectedId && (
              <a
                href={`/colaborator/orders?as=${selectedId}`}
                target="_blank"
                rel="noopener"
                className="ml-auto inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                title="Deschide portalul colaboratorului în modul previzualizare (doar citire)"
              >
                <Eye className="h-4 w-4" /> Vezi ce vede colaboratorul
              </a>
            )}
            <a
              href={exportUrl}
              className={`inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800${hasPermission('users.manage') ? '' : ' ml-auto'}`}
            >
              <Download className="h-4 w-4" /> Export CSV/TSV
            </a>
          </div>

          {/* Service assignments — users.manage only */}
          {hasPermission('users.manage') && selectedId && (
            <ServiceAssignments collaboratorId={selectedId} onChanged={() => reloadCollaborators(true)} />
          )}

          {hasPermission('users.manage') && selectedId && selectedId !== '__avocat__' && (
            <PrivatePasswordPanel
              collaboratorId={selectedId}
              isSet={collaborators.find((c) => c.id === selectedId)?.privatePasswordSet ?? false}
              onChanged={() => reloadCollaborators(true)}
            />
          )}

          {selectedId && selectedId !== '__avocat__' && <AdvancesPanel collaboratorId={selectedId} />}
          {selectedId && selectedId !== '__avocat__' && <PeriodCostsPanel collaboratorId={selectedId} />}

          {/* Extrasul lunii: rezultatul, plata, taxele care urmează (aceeași
              componentă ca în portalul colaboratorului). Avocatul: doar totaluri. */}
          {statement ? (
            <SettlementStatement statement={statement} audience="admin" />
          ) : (
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2 text-slate-500"><ClipboardList className="h-4 w-4" /><span className="text-xs uppercase tracking-wide">Comenzi</span></div>
                <p className="mt-1 text-2xl font-extrabold text-slate-900">{summary.count}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2 text-slate-500"><Wallet className="h-4 w-4" /><span className="text-xs uppercase tracking-wide">Încasări (cu TVA)</span></div>
                <p className="mt-1 text-2xl font-extrabold text-slate-900">{fmt(summary.revenue)} <span className="text-sm font-bold text-slate-400">RON</span></p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2 text-slate-500"><Receipt className="h-4 w-4" /><span className="text-xs uppercase tracking-wide">{summary.breakdown ? 'Taxe OCPI' : feeLabel}</span></div>
                <p className="mt-1 text-2xl font-extrabold text-slate-900">{fmt(summary.breakdown ? summary.breakdown.ocpiCosts : summary.fees)} <span className="text-sm font-bold text-slate-400">RON</span></p>
              </div>
            </div>
          )}

          {/* Orders table */}
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Comandă</th>
                  <th className="px-4 py-3">Serviciu</th>
                  <th className="px-4 py-3">Client</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Preț</th>
                  <th className="px-4 py-3 text-right">{summary.breakdown ? 'Taxă OCPI' : 'Onorariu'}</th>
                  <th className="px-4 py-3">Dată</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.length === 0 ? (
                  <tr><td colSpan={7} className="px-4 py-10 text-center text-slate-500">Nicio comandă în perioada selectată.</td></tr>
                ) : orders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-800">
                      <a href={`/admin/orders/${o.id}`} className="text-primary-700 hover:underline">{o.friendlyOrderId}</a>
                      {o.isTest && <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-700">TEST</span>}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{o.service}</td>
                    <td className="px-4 py-3 text-slate-700">{o.client}</td>
                    <td className="px-4 py-3"><span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-700">{findStatusLabel(o.status)}</span></td>
                    <td className="px-4 py-3 text-right text-slate-700">{fmt(o.total)}</td>
                    <td className="px-4 py-3 text-right text-slate-700">{summary.breakdown ? (o.ocpiCost > 0 || o.ocpiRecorded ? fmt(o.ocpiCost) : '—') : fmt(o.fee)}</td>
                    <td className="px-4 py-3 text-slate-500">{new Date(o.createdAt).toLocaleDateString('ro-RO')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
