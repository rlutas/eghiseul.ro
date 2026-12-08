import { beforeEach, describe, expect, it, vi } from 'vitest';

// Minimal fake of the supabase query builder: every call chains, awaiting
// resolves to the next queued result for that table.
type Result = { data?: unknown; count?: number; error?: { message: string } | null };
const queues: Record<string, Result[]> = {};
const calls: { table: string; op: string; arg?: unknown }[] = [];

function builder(table: string) {
  const b: Record<string, unknown> = {};
  const chain = (op: string) => (arg?: unknown) => {
    if (op === 'delete' || op === 'update' || op === 'insert') calls.push({ table, op, arg });
    return b;
  };
  for (const op of ['select', 'eq', 'delete', 'update', 'insert', 'order']) b[op] = chain(op);
  const next = () => Promise.resolve(queues[table]?.shift() ?? { data: null, error: null });
  b.maybeSingle = next;
  b.single = next;
  b.then = (res: (v: Result) => unknown, rej: (e: unknown) => unknown) => next().then(res, rej);
  return b;
}

vi.mock('@/lib/supabase/admin', () => ({ createAdminClient: () => ({ from: (t: string) => builder(t) }) }));
const deleteFile = vi.fn().mockResolvedValue(undefined);
vi.mock('@/lib/aws/s3', () => ({ deleteFile: (k: string) => deleteFile(k) }));

import { deleteCollaboratorUpload, deliveryEmailKey } from '@/lib/collaborator/delete-upload';

const ORDER = 'order-1';
const doc = (over: Record<string, unknown> = {}) => ({
  id: 'doc-1',
  order_id: ORDER,
  s3_key: 'final/x/topograf-1.pdf',
  file_name: 'gresit.pdf',
  visible_to_client: true,
  generated_by: 'mircea',
  metadata: { source: 'collaborator' },
  ...over,
});

beforeEach(() => {
  for (const k of Object.keys(queues)) delete queues[k];
  calls.length = 0;
  deleteFile.mockClear();
});

describe('deliveryEmailKey', () => {
  it('keeps the historical key until something was deleted, then starts a new round', () => {
    expect(deliveryEmailKey('o', 0)).toBe('collaborator-deliver-o');
    expect(deliveryEmailKey('o', 1)).toBe('collaborator-deliver-o-r1');
    expect(deliveryEmailKey('o', 2)).not.toBe(deliveryEmailKey('o', 1));
  });
});

describe('deleteCollaboratorUpload', () => {
  it('refuses a document the collaborator did not upload (contract, convention)', async () => {
    queues.order_documents = [{ data: doc({ metadata: { template: 'conventie' } }) }];
    const r = await deleteCollaboratorUpload({ orderId: ORDER, docId: 'doc-1', actor: 'm' });
    expect(r).toMatchObject({ ok: false, status: 403 });
    expect(calls.find((c) => c.op === 'delete')).toBeUndefined();
    expect(deleteFile).not.toHaveBeenCalled();
  });

  it("refuses another collaborator's upload", async () => {
    queues.order_documents = [{ data: doc({ generated_by: 'altcineva' }) }];
    const r = await deleteCollaboratorUpload({ orderId: ORDER, docId: 'doc-1', actor: 'm', uploaderId: 'mircea' });
    expect(r.status).toBe(403);
  });

  it('deletes row + file, and sends a document_ready order back to processing when none is left', async () => {
    queues.order_documents = [{ data: doc() }, { error: null }, { count: 0 }];
    queues.orders = [{ data: { status: 'document_ready' } }, { error: null }];
    const r = await deleteCollaboratorUpload({ orderId: ORDER, docId: 'doc-1', actor: 'm', uploaderId: 'mircea' });
    expect(r).toEqual({ ok: true, status: 200, reverted: true });
    expect(deleteFile).toHaveBeenCalledWith('final/x/topograf-1.pdf');
    expect(calls).toContainEqual(expect.objectContaining({ table: 'orders', op: 'update', arg: expect.objectContaining({ status: 'processing' }) }));
    const hist = calls.find((c) => c.table === 'order_history');
    expect(hist?.arg).toMatchObject({ event_type: 'admin_action', new_value: { action: 'collaborator_document_deleted', file_name: 'gresit.pdf' } });
  });

  it('leaves the status alone when another collaborator document remains', async () => {
    queues.order_documents = [{ data: doc() }, { error: null }, { count: 1 }];
    queues.orders = [{ data: { status: 'document_ready' } }];
    const r = await deleteCollaboratorUpload({ orderId: ORDER, docId: 'doc-1', actor: 'm' });
    expect(r.reverted).toBe(false);
    expect(calls.find((c) => c.table === 'orders')).toBeUndefined();
  });
});
