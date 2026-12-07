/**
 * Services that no longer accept new orders on any brand (eghiseul.ro,
 * documentero.ro, cazierfiscal.com).
 *
 * The rows stay `is_active = true` in `services` on purpose: orders already
 * paid keep flowing through admin, documents, invoices and emails, and the
 * public pages keep rendering (as informational pages, without ordering).
 * What this list blocks is every NEW order: draft creation, submit, payment
 * and bank transfer on an unpaid order, the wizard route, listings and
 * marketing emails.
 */
export const DISCONTINUED_SERVICE_SLUGS: ReadonlySet<string> = new Set([
  'cazier-judiciar',
  'cazier-judiciar-persoana-fizica',
  'cazier-judiciar-persoana-juridica',
  'cazier-auto',
  'cazier-fiscal',
  'certificat-integritate',
  'certificat-nastere',
  'certificat-casatorie',
  'certificat-celibat',
  'extras-multilingv-certificat-nastere',
  'extras-multilingv-certificat-casatorie',
]);

export function isServiceDiscontinued(slug: string | null | undefined): boolean {
  return !!slug && DISCONTINUED_SERVICE_SLUGS.has(slug);
}

/** Romanian message returned by the order APIs for a discontinued service. */
export const DISCONTINUED_SERVICE_MESSAGE =
  'Acest serviciu nu este disponibil pentru comandă.';

/**
 * The warm-up re-engagement campaign promotes mostly discontinued services
 * to their past buyers, so it is paused in code. Set to false only after the
 * copy is rewritten for the live services.
 */
export const WARMUP_CAMPAIGN_PAUSED = true;
