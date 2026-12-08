/**
 * The collaborator (topograph) removes a PDF he uploaded by mistake.
 *
 * Uploading delivers at once (document visible to the client, order
 * document_ready, email), so a wrong file reaches the client immediately.
 * Before 08.12.2026 only a developer could take it back (E-261208-Q23LE:
 * a plain CF uploaded instead of the inventory of coordinates).
 *
 * Rules:
 *  - only documents with `metadata.source = 'collaborator'` — never the
 *    contract, the convention or anything the client or the team attached;
 *  - the row and the S3 object both go; the order history keeps the file name
 *    and who removed it (`admin_action`, action `collaborator_document_deleted`);
 *  - if it was the last collaborator document and the order sits on
 *    `document_ready`, the order goes back to `processing` — otherwise the
 *    client would see "document ready" with nothing to download;
 *  - each removal starts a new delivery-email round (see `deliveryEmailKey`),
 *    so the correct file uploaded afterwards is emailed again instead of being
 *    swallowed by the 24h idempotency key of the first delivery.
 */
import { createAdminClient } from '@/lib/supabase/admin';
import { deleteFile } from '@/lib/aws/s3';

export const COLLABORATOR_DELETE_ACTION = 'collaborator_document_deleted';

export interface DeleteUploadResult {
  ok: boolean;
  status: number;
  error?: string;
  /** The order went back from document_ready to processing. */
  reverted?: boolean;
}

/**
 * Idempotency key of the "document ready" email. Round 0 keeps the historical
 * key, so a supplementary upload on a delivered order still sends no second email.
 */
export function deliveryEmailKey(orderId: string, deletions: number): string {
  return deletions > 0 ? `collaborator-deliver-${orderId}-r${deletions}` : `collaborator-deliver-${orderId}`;
}

/** How many collaborator documents were removed from the order so far. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function countCollaboratorDeletions(admin: any, orderId: string): Promise<number> {
  const { count } = await admin
    .from('order_history')
    .select('id', { count: 'exact', head: true })
    .eq('order_id', orderId)
    .eq('event_type', 'admin_action')
    .eq('new_value->>action', COLLABORATOR_DELETE_ACTION);
  return count ?? 0;
}

export async function deleteCollaboratorUpload(params: {
  orderId: string;
  docId: string;
  /** Who removes it, for the history (email or name). */
  actor: string;
  /** When set, the document must have been uploaded by this user. */
  uploaderId?: string;
}): Promise<DeleteUploadResult> {
  const { orderId, docId, actor, uploaderId } = params;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const admin = createAdminClient() as any;

  const { data: doc } = await admin
    .from('order_documents')
    .select('id, order_id, s3_key, file_name, visible_to_client, generated_by, metadata')
    .eq('id', docId)
    .eq('order_id', orderId)
    .maybeSingle();
  if (!doc) return { ok: false, status: 404, error: 'Document inexistent' };
  if (doc.metadata?.source !== 'collaborator' || (uploaderId && doc.generated_by !== uploaderId)) {
    return { ok: false, status: 403, error: 'Poți șterge doar documentele încărcate de tine' };
  }

  const { error: delErr } = await admin.from('order_documents').delete().eq('id', docId).eq('order_id', orderId);
  if (delErr) {
    console.error('[collaborator] delete doc row error:', delErr.message);
    return { ok: false, status: 500, error: 'Documentul nu s-a putut șterge' };
  }

  if (doc.s3_key) {
    // The row is gone, so the client can no longer reach the file; a failed S3
    // delete only leaves an orphan object behind.
    await deleteFile(doc.s3_key).catch((e: unknown) =>
      console.error('[collaborator] delete S3 object error:', e instanceof Error ? e.message : e)
    );
  }

  const { data: order } = await admin.from('orders').select('status').eq('id', orderId).single();
  const { count: remaining } = await admin
    .from('order_documents')
    .select('id', { count: 'exact', head: true })
    .eq('order_id', orderId)
    .eq('metadata->>source', 'collaborator');

  let reverted = false;
  if ((remaining ?? 0) === 0 && order?.status === 'document_ready') {
    const { error: stErr } = await admin
      .from('orders')
      .update({ status: 'processing', updated_at: new Date().toISOString() })
      .eq('id', orderId)
      .eq('status', 'document_ready');
    if (stErr) console.error('[collaborator] revert status error:', stErr.message);
    else reverted = true;
  }

  const { error: histErr } = await admin.from('order_history').insert({
    order_id: orderId,
    event_type: 'admin_action',
    changed_by: actor,
    notes:
      `Document încărcat de colaborator șters: ${doc.file_name}` +
      (doc.visible_to_client ? ' (fusese livrat clientului)' : '') +
      (reverted ? '. Comanda a revenit în „În procesare".' : '.'),
    new_value: {
      action: COLLABORATOR_DELETE_ACTION,
      document_id: doc.id,
      file_name: doc.file_name,
      was_visible_to_client: !!doc.visible_to_client,
      reverted_status: reverted,
    },
  });
  if (histErr) console.error('[collaborator] delete history insert error:', histErr.message);

  return { ok: true, status: 200, reverted };
}
