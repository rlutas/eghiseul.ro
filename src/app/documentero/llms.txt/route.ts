import { BRANDS } from '@/lib/brand/brands';
import { DOCUMENTERO_SERVICES_MENU } from '@/config/documentero-nav';
import { publishedGuides } from '@/lib/documentero/content';

/**
 * llms.txt for documentero.ro (llmstxt.org). Ignored by Google; read by some
 * AI agents. One line per public page, nothing that is not on the site.
 */
export function GET(): Response {
  const base = BRANDS.documentero.baseUrl;
  const services = DOCUMENTERO_SERVICES_MENU.filter((s) => !s.href.includes('#')).map((s) => `- [${s.label}](${base}${s.href}): ${s.hint}`);
  const guides = publishedGuides().map((g) => `- [${g.title}](${base}/ghiduri/${g.slug}/): ${g.desc}`);
  const lines = [
    '# documentero.ro',
    '',
    '> Serviciu privat din România (eDigitalizare SRL, Satu Mare) care obține online acte de stare civilă: duplicat certificat de naștere, duplicat certificat de căsătorie, adeverință privind statutul civil (certificat de celibat) și extrase multilingve (Convenția CIEC nr. 16). Clientul completează formularul și semnează împuternicirea pe telefon; cererea se depune la starea civilă pe bază de împuternicire; originalul ajunge prin curier, în România sau în străinătate. Nu suntem instituție publică; actele le eliberează oficiile de stare civilă.',
    '',
    '## Servicii',
    ...services,
    '',
    '## Ghiduri',
    ...guides,
    '',
    '## Despre',
    `- [Despre noi](${base}/despre/): firma, cum lucrăm`,
    `- [Contact](${base}/contact/)`,
    `- [Termeni și condiții](${base}/termeni-si-conditii/)`,
    `- [Politica de anulare](${base}/politica-de-anulare/)`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
