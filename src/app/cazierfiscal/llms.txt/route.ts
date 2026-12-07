import { BRANDS } from '@/lib/brand/brands';
import { CAZIERFISCAL_GUIDES } from '@/config/cazierfiscal-nav';

/** llms.txt for cazierfiscal.com (llmstxt.org). Only what is on the site. */
export function GET(): Response {
  const base = BRANDS.cazierfiscal.baseUrl;
  const lines = [
    '# cazierfiscal.com',
    '',
    '> Ghid informativ despre certificatul de cazier fiscal pentru persoane fizice din România: ce arată, cât e valabil și cum se obține. Certificatul îl eliberează ANAF, gratuit, din Spațiul Privat Virtual (SPV) sau de la ghișeul oricărei unități ANAF; cererea o poate depune și un împuternicit. cazierfiscal.com nu este instituție publică și nu are legătură cu ANAF.',
    '',
    '## Ghid',
    `- [Cazier fiscal online: cum îl obții](${base}/): SPV, ghișeu, împuternicit, conținut, valabilitate, întrebări frecvente`,
    ...(CAZIERFISCAL_GUIDES.length ? ['', '## Ghiduri', ...CAZIERFISCAL_GUIDES.map((g) => `- [${g.label}](${base}${g.href}): ${g.hint}`)] : []),
    '',
    '## Despre',
    `- [Despre site](${base}/despre/)`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
