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
    '> Site informativ despre actele de stare civilă din România: duplicatul certificatului de naștere, duplicatul certificatului de căsătorie, adeverința privind statutul civil (certificatul de celibat) și extrasele multilingve (Convenția CIEC nr. 16). Explică cine poate cere actul, ce acte sunt necesare, termenele legale și cum se folosește actul în străinătate. Nu este site al unei instituții publice; actele le eliberează serviciile de stare civilă (S.P.C.L.E.P., primării) și, în străinătate, consulatele României.',
    '',
    '## Acte de stare civilă',
    ...services,
    '',
    '## Ghiduri',
    ...guides,
    '',
    '## Despre',
    `- [Despre site](${base}/despre/): ce găsești pe documentero.ro și de unde vin informațiile`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
