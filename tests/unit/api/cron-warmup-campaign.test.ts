import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
// Discontinued-services gate is tested on its own; these fixtures predate it.
vi.mock('@/lib/services/discontinued', () => ({
  DISCONTINUED_SERVICE_SLUGS: new Set<string>(),
  isServiceDiscontinued: () => false,
  DISCONTINUED_SERVICE_MESSAGE: '',
  WARMUP_CAMPAIGN_PAUSED: false,
}));


// ── Supabase fake ────────────────────────────────────────────────────────────
// A fresh chain per `from()` call, exactly like postgrest-js. The route MUST
// create a new `from('contacts')` for every UPDATE — reusing the SELECT
// builder would stack `id=eq.A&id=eq.B` and mark only the first contact.
// This fake records which `from()` produced each update so the test can
// assert that discipline.

type Row = Record<string, unknown>;
type Update = { fromCall: number; table: string; values: Row; filters: string[] };

const state = {
  fromCalls: 0,
  updates: [] as Update[],
  selects: [] as { fromCall: number; table: string; filters: string[] }[],
  candidates: [] as Row[],
  settings: null as Row | null,
  sentToday: 0,
};

function chain(table: string, fromCall: number) {
  const local = { op: 'select', values: null as Row | null, filters: [] as string[] };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const c: any = {};
  c.select = () => c;
  c.update = (v: Row) => {
    local.op = 'update';
    local.values = v;
    return c;
  };
  for (const m of ['eq', 'is', 'not', 'order', 'limit', 'in', 'gte']) {
    c[m] = (...args: unknown[]) => {
      local.filters.push(`${m}:${args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(',')}`);
      return c;
    };
  }
  c.maybeSingle = () => Promise.resolve({ data: state.settings ? { value: state.settings } : null, error: null });
  c.then = (onOk: (v: unknown) => unknown, onErr?: (e: unknown) => unknown) => {
    if (local.op === 'update') {
      state.updates.push({ fromCall, table, values: local.values!, filters: local.filters });
      return Promise.resolve({ data: null, error: null }).then(onOk, onErr);
    }
    state.selects.push({ fromCall, table, filters: local.filters });
    // The "sent today" head-count query is the one filtered with gte.
    if (local.filters.some((f) => f.startsWith('gte:warmup_email_sent_at'))) {
      return Promise.resolve({ data: null, count: state.sentToday, error: null }).then(onOk, onErr);
    }
    return Promise.resolve({ data: state.candidates, error: null }).then(onOk, onErr);
  };
  return c;
}

const persistentFrom = vi.fn((table: string) => chain(table, ++state.fromCalls));
vi.mock('@/lib/supabase/admin', () => ({
  createAdminClient: vi.fn(() => ({ from: persistentFrom })),
}));

const { sendEmail } = vi.hoisted(() => ({ sendEmail: vi.fn() }));
vi.mock('@/lib/email/resend', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/email/resend')>()),
  sendEmail,
}));

// No real DNS in unit tests: every domain accepts mail unless a test says otherwise.
const { emailDomainAcceptsMail } = vi.hoisted(() => ({ emailDomainAcceptsMail: vi.fn() }));
vi.mock('@/lib/email-mx', () => ({ emailDomainAcceptsMail }));

const { ResendError } = await import('@/lib/email/resend');
const { POST } = await import('@/app/api/cron/warmup-campaign/route');

function makeReq(): NextRequest {
  return new NextRequest('http://localhost:3000/api/cron/warmup-campaign', {
    method: 'POST',
    headers: { authorization: 'Bearer secret123' },
  });
}

const contact = (id: string, email: string, extra: Row = {}): Row => ({
  id,
  email,
  first_name: 'Ana',
  services: ['cazier-judiciar'],
  unsubscribe_token: `tok-${id}`,
  ...extra,
});

beforeEach(() => {
  vi.stubEnv('CRON_SECRET', 'secret123');
  vi.spyOn(console, 'error').mockImplementation(() => {});
  // Rate-limit spacing (600 ms/send) would make the suite slow — collapse it.
  vi.spyOn(globalThis, 'setTimeout').mockImplementation(((fn: () => void) => {
    fn();
    return 0;
  }) as unknown as typeof setTimeout);
  state.fromCalls = 0;
  state.updates = [];
  state.selects = [];
  state.candidates = [];
  state.settings = null;
  state.sentToday = 0;
  persistentFrom.mockClear();
  sendEmail.mockReset();
  sendEmail.mockResolvedValue({ id: 're_1', skipped: false });
  emailDomainAcceptsMail.mockReset();
  emailDomainAcceptsMail.mockResolvedValue(true);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

describe('POST /api/cron/warmup-campaign — kill switch', () => {
  it('sends nothing when the setting row is missing (default disabled)', async () => {
    state.candidates = [contact('c1', 'a@gmail.com')];
    const res = await POST(makeReq());
    const body = await res.json();
    expect(body.data.reason).toBe('disabled');
    expect(sendEmail).not.toHaveBeenCalled();
    expect(state.selects.filter((s) => s.table === 'contacts')).toHaveLength(0);
  });

  it('sends nothing when enabled=false explicitly', async () => {
    state.settings = { enabled: false, dailyBatchSize: 500 };
    state.candidates = [contact('c1', 'a@gmail.com')];
    await POST(makeReq());
    expect(sendEmail).not.toHaveBeenCalled();
  });
});

describe('POST /api/cron/warmup-campaign — batch', () => {
  it('selects only unsent, unskipped, eligible contacts, limited to dailyBatchSize', async () => {
    state.settings = { enabled: true, dailyBatchSize: 7 };
    await POST(makeReq());
    const sel = state.selects.find((s) => s.table === 'contacts' && s.filters.some((f) => f.startsWith('limit:')))!;
    expect(sel.filters).toContain('is:warmup_email_sent_at,null');
    expect(sel.filters).toContain('is:warmup_skipped_at,null');
    expect(sel.filters).toContain('not:marketing_status,in,(unsubscribed,suppressed)');
    expect(sel.filters).toContain('limit:7');
  });

  it('caps one run at 250 and subtracts what already went out today', async () => {
    state.settings = { enabled: true, dailyBatchSize: 1000 };
    state.sentToday = 0;
    await POST(makeReq());
    let sel = state.selects.filter((s) => s.filters.some((f) => f.startsWith('limit:'))).at(-1)!;
    expect(sel.filters).toContain('limit:250');

    state.sentToday = 900;
    await POST(makeReq());
    sel = state.selects.filter((s) => s.filters.some((f) => f.startsWith('limit:'))).at(-1)!;
    expect(sel.filters).toContain('limit:100');
  });

  it('sends nothing once the daily cap is reached', async () => {
    state.settings = { enabled: true, dailyBatchSize: 300 };
    state.sentToday = 300;
    state.candidates = [contact('c1', 'a@gmail.com')];
    const body = await (await POST(makeReq())).json();
    expect(body.data.reason).toBe('daily limit reached');
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it('marks each sent contact with a FRESH from() (no builder reuse)', async () => {
    state.settings = { enabled: true, dailyBatchSize: 25 };
    state.candidates = [contact('c1', 'a@gmail.com'), contact('c2', 'b@yahoo.com'), contact('c3', 'c@gmail.com')];

    const res = await POST(makeReq());
    const body = await res.json();

    expect(body.data.sentCount).toBe(3);
    expect(sendEmail).toHaveBeenCalledTimes(3);

    const sent = state.updates.filter((u) => 'warmup_email_sent_at' in u.values);
    expect(sent.map((u) => u.filters)).toEqual([['eq:id,c1'], ['eq:id,c2'], ['eq:id,c3']]);
    const selectCall = state.selects.find((s) => s.table === 'contacts' && s.filters.some((f) => f.startsWith('limit:')))!.fromCall;
    for (const u of sent) expect(u.fromCall).not.toBe(selectCall);
    expect(new Set(sent.map((u) => u.fromCall)).size).toBe(3);
  });

  it('sends List-Unsubscribe headers + idempotency key', async () => {
    state.settings = { enabled: true, dailyBatchSize: 25 };
    state.candidates = [contact('c1', 'a@gmail.com')];
    await POST(makeReq());
    const arg = sendEmail.mock.calls[0][0];
    expect(arg.idempotencyKey).toBe('warmup-c1');
    expect(arg.headers['List-Unsubscribe']).toContain('/api/contacts/unsubscribe?token=tok-c1');
    expect(arg.headers['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
    expect(arg.html).toContain('tok-c1');
  });
});

describe('POST /api/cron/warmup-campaign — leaving the queue', () => {
  it('skips typo domains, made-up addresses and domains without MX before sending (06.10: 5,6% bounce)', async () => {
    state.settings = { enabled: true, dailyBatchSize: 25 };
    emailDomainAcceptsMail.mockImplementation(async (e: string) => (e.endsWith('@dead-domain.ro') ? false : true));
    state.candidates = [
      contact('c1', 'ion@gamil.com'),
      contact('c2', 'asdf@gmail.com'),
      contact('c3', 'ana@dead-domain.ro'),
      contact('c4', 'maria@dead-domain.ro'),
      contact('c5', 'ok@gmail.com'),
    ];

    const body = await (await POST(makeReq())).json();

    expect(sendEmail).toHaveBeenCalledTimes(1);
    expect(sendEmail.mock.calls[0][0].to).toBe('ok@gmail.com');
    const reasons = Object.fromEntries(
      state.updates.filter((u) => 'warmup_skip_reason' in u.values).map((u) => [u.filters[0], u.values.warmup_skip_reason]),
    );
    expect(reasons).toEqual({
      'eq:id,c1': 'domain typo',
      'eq:id,c2': 'suspicious address',
      'eq:id,c3': 'no mx',
      'eq:id,c4': 'no mx',
    });
    // MX looked up once per domain per run.
    expect(emailDomainAcceptsMail.mock.calls.filter(([e]) => String(e).endsWith('@dead-domain.ro'))).toHaveLength(1);
    expect(body.data.skippedCount).toBe(4);
  });

  it('sends when the MX lookup is inconclusive (fail-open)', async () => {
    state.settings = { enabled: true, dailyBatchSize: 25 };
    emailDomainAcceptsMail.mockResolvedValue(null);
    state.candidates = [contact('c1', 'ana@firma.ro')];
    await POST(makeReq());
    expect(sendEmail).toHaveBeenCalledTimes(1);
  });

  it('skips undeliverable / test / empty addresses AND marks them so they stop clogging the FIFO head', async () => {
    state.settings = { enabled: true, dailyBatchSize: 25 };
    state.candidates = [
      contact('c1', 'x@example.com'),
      contact('c2', 'serviciiseonethut@gmail.com'),
      contact('c3', ''),
      contact('c4', 'ok@gmail.com'),
    ];

    const res = await POST(makeReq());
    const body = await res.json();

    expect(body.data.skippedCount).toBe(3);
    expect(body.data.sentCount).toBe(1);
    expect(sendEmail).toHaveBeenCalledTimes(1);

    const skipped = state.updates.filter((u) => 'warmup_skipped_at' in u.values);
    expect(skipped.map((u) => [u.filters[0], u.values.warmup_skip_reason])).toEqual([
      ['eq:id,c1', 'undeliverable domain'],
      ['eq:id,c2', 'test email'],
      ['eq:id,c3', 'no email'],
    ]);
  });

  it('Resend 4xx (bad recipient) → skipped permanently; 429/5xx → left for retry', async () => {
    state.settings = { enabled: true, dailyBatchSize: 25 };
    state.candidates = [contact('c1', 'bad@gmail.com'), contact('c2', 'later@gmail.com'), contact('c3', 'ok@gmail.com')];
    sendEmail
      .mockRejectedValueOnce(new ResendError(422, 'Invalid `to` field'))
      .mockRejectedValueOnce(new ResendError(429, 'Too many requests'))
      .mockResolvedValueOnce({ id: 're_3', skipped: false });

    const res = await POST(makeReq());
    const body = await res.json();

    expect(body.data.sentCount).toBe(1);
    expect(body.data.skippedCount).toBe(1);
    expect(body.data.errorCount).toBe(1);

    const touched = state.updates.map((u) => u.filters[0]);
    expect(touched).toContain('eq:id,c1'); // skipped → marked
    expect(touched).not.toContain('eq:id,c2'); // transient → untouched, retry tomorrow
    expect(touched).toContain('eq:id,c3'); // sent → marked
    expect(state.updates.find((u) => u.filters[0] === 'eq:id,c1')!.values.warmup_skip_reason).toMatch(/^resend rejected/);
  });

  it('Resend not configured → nothing marked (retry when configured)', async () => {
    state.settings = { enabled: true, dailyBatchSize: 25 };
    state.candidates = [contact('c1', 'a@gmail.com')];
    sendEmail.mockResolvedValue({ id: null, skipped: true, reason: 'RESEND_API_KEY not set' });
    await POST(makeReq());
    expect(state.updates).toHaveLength(0);
  });
});

describe('POST /api/cron/warmup-campaign — queue order', () => {
  it('asks for recent Stripe buyers first, then loyalty priority', async () => {
    state.settings = { enabled: true, dailyBatchSize: 10 };
    state.candidates = [];
    await POST(makeReq());
    const queue = state.selects.find((s) => s.filters.some((f) => f.startsWith('order:')));
    const orders = queue?.filters.filter((f) => f.startsWith('order:')) ?? [];
    expect(orders[0]).toBe('order:stripe_last_paid_at,{"ascending":false,"nullsFirst":false}');
    expect(orders[1]).toContain('order:warmup_priority');
  });

  it('uses the buyer wording for a past Stripe payer who is not flagged as customer', async () => {
    state.settings = { enabled: true, dailyBatchSize: 10 };
    state.candidates = [contact('c1', 'a@gmail.com', { is_customer: false, stripe_last_paid_at: '2025-03-01T00:00:00Z' })];
    await POST(makeReq());
    expect(sendEmail.mock.calls[0][0].text).toContain('Ai obținut prin noi');
  });
});
