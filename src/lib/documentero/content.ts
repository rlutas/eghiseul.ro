/**
 * Copy shared by more than one documentero page (FAQ on the home, the guide
 * list). Page-specific copy stays in the page. Written to the rules in
 * docs/documentero/continut-si-seo.md: short sentences, second person, what
 * happens at the counter. documentero.ro is informational (12.2026): no copy
 * here may sell, quote our prices or speak about our orders.
 */

export const HOME_FAQ = [
  {
    q: 'Cât durează eliberarea unui act de stare civilă?',
    a: 'Legal, până la 30 de zile de la depunerea cererii. Dacă actul e deja în registrul electronic, multe primării îl eliberează pe loc sau în câteva zile; actele vechi, nescanate, durează mai mult.',
  },
  {
    q: 'Unde se depune cererea pentru un duplicat?',
    a: 'Din 2024, la orice S.P.C.L.E.P. sau primărie din țară, indiferent unde a fost înregistrat actul (H.G. 255/2024). Din străinătate, la misiunile diplomatice și oficiile consulare ale României.',
  },
  {
    q: 'Poate cere altcineva actul în locul meu?',
    a: 'Părintele pentru copilul minor, da. Pentru un adult, cererea o poate depune o persoană cu procură notarială sau un avocat cu împuternicire avocațială.',
  },
  {
    q: 'Cât costă un duplicat la primărie?',
    a: 'Nimic sau o taxă locală de câțiva lei, stabilită de consiliul local.',
  },
  {
    q: 'documentero.ro este site al unei instituții?',
    a: 'Nu. documentero.ro este un site informativ. Actele de stare civilă le eliberează exclusiv serviciile de stare civilă (S.P.C.L.E.P., primării) și, în străinătate, consulatele României.',
  },
];

/** Legal basis, spelled the same way on every page. */
export const LEGAL_BASIS = {
  short: 'Legea 119/1996, Legea 51/1995 și H.G. 255/2024',
  /** Genitive, for "în temeiul …". */
  shortGen: 'Legii 119/1996, Legii 51/1995 și H.G. 255/2024',
  long: 'Legea 119/1996 privind actele de stare civilă (art. 10), Legea 51/1995 privind profesia de avocat și Normele metodologice aprobate prin H.G. 255/2024',
  longGen: 'Legii 119/1996 privind actele de stare civilă (art. 10), al Legii 51/1995 privind profesia de avocat și al Normelor metodologice aprobate prin H.G. 255/2024',
} as const;

/**
 * NOT rendered on the documentero pages since they became informational
 * (12.2026). Kept for the record. Delivery figures: paid civil-status orders on this platform,
 * 07.07.2026 → asOf, days from payment to completion (courier included).
 * Median and 80th percentile (percentile_cont, rounded); the sample is small
 * and says so on the page. Recompute by hand when the numbers move (query in
 * docs/documentero/analiza-competitori-seo.md §6.B). Recomputed 02.11.2026.
 */
export const PROCESSING_STATS = {
  asOf: '2026-11-02',
  since: '7 iulie 2026',
  byService: {
    'certificat-nastere': { done: 14, medianDays: 19, p80Days: 24 },
    'certificat-casatorie': { done: 6, medianDays: 18, p80Days: 24 },
    'certificat-celibat': { done: 7, medianDays: 15, p80Days: 22 },
    'extras-multilingv-certificat-nastere': { done: 17, medianDays: 18, p80Days: 22 },
    'extras-multilingv-certificat-casatorie': { done: 5, medianDays: 12, p80Days: 13 },
  },
  /**
   * Where the time goes, birth-certificate duplicates only (same 14 orders):
   * order_history status_changed events. Filing = paid → first
   * submitted_to_institution; institution = submitted → first shipped (the
   * primărie issues, the document is picked up, scanned and handed to the courier).
   */
  phasesNastere: { fileMaxDays: 1, institutionMinDays: 4, institutionMedianDays: 12.5, institutionMaxDays: 21 },
} as const;

const RO_MONTHS = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];

/** '2026-09-21' → '21 septembrie 2026'. */
export function fmtDateRo(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${RO_MONTHS[m - 1]} ${y}`;
}

export interface GuideMeta {
  slug: string;
  title: string;
  desc: string;
  category: 'Naștere' | 'Căsătorie' | 'Celibat' | 'Diaspora';
  minutes: number;
  /** Only published guides have a page; the rest are the writing queue. */
  published: boolean;
}

export const GUIDES: GuideMeta[] = [
  { slug: 'certificat-de-nastere-pierdut', title: 'Certificat de naștere pierdut: ce faci în 2026', desc: 'Fără declarație la poliție, fără drum la primăria natală. Pașii, actele, termenul real.', category: 'Naștere', minutes: 7, published: true },
  { slug: 'acte-necesare-duplicat-certificat-de-nastere', title: 'Acte necesare pentru duplicatul certificatului de naștere (2026)', desc: 'Lista scurtă, pe cazuri: pentru tine, pentru copil, prin împuternicit, din străinătate. Plus sectoarele din București.', category: 'Naștere', minutes: 6, published: true },
  { slug: 'cat-dureaza-duplicat-certificat-de-nastere', title: 'Cât durează duplicatul certificatului de naștere și se poate mai repede?', desc: 'Pe loc sau până la 30 de zile: de ce depinde, ce primării au urgență și pe ce etape se duc zilele.', category: 'Naștere', minutes: 7, published: true },
  { slug: 'certificat-de-nastere-vechi-tipizat', title: 'Certificat de naștere vechi (model tipizat): mai e valabil în 2026?', desc: 'Da, H.G. 255/2024 o spune expres. Când trebuie totuși schimbat și de unde ceri modelul nou.', category: 'Naștere', minutes: 7, published: true },
  { slug: 'procura-din-strainatate-notar-consulat-avocat', title: 'Procură din străinătate pentru acte de stare civilă: notar, consulat sau avocat', desc: 'Trei căi ca să ceară cineva în locul tău: ce costă, cât durează, ce poate merge prost.', category: 'Diaspora', minutes: 7, published: true },
  { slug: 'transcriere-certificat-de-nastere-strainatate', title: 'Transcrierea certificatului de naștere emis în străinătate', desc: 'Copil născut în Italia sau Spania: cum intră în registrele din România.', category: 'Diaspora', minutes: 8, published: false },
  { slug: 'apostila-acte-stare-civila', title: 'Apostila de la Haga pe acte de stare civilă: când e nevoie și când nu', desc: 'În UE nu mai e nevoie; în afara UE o pune Prefectura pe original și Camera Notarilor pe traducere. Ordinea pașilor, cât costă.', category: 'Diaspora', minutes: 9, published: true },
  { slug: 'valabilitate-certificat-de-celibat', title: 'Cât e valabil certificatul de celibat: 6 luni sau 90 de zile?', desc: 'Formularul nu are termen; îl pune statul care îl primește. Ce cer cinci țări și când să-l ceri.', category: 'Celibat', minutes: 7, published: true },
  { slug: 'acte-casatorie-in-strainatate', title: 'Acte pentru căsătoria în străinătate, pe țări', desc: 'Italia, Spania, Germania, Franța, UK: ce cer fiecare de la un cetățean român.', category: 'Celibat', minutes: 10, published: false },
  { slug: 'duplicat-certificat-de-casatorie-divort', title: 'Duplicat certificat de căsătorie cu mențiunea de divorț', desc: 'Când ai nevoie de el și de ce nu e același lucru cu sentința.', category: 'Căsătorie', minutes: 5, published: false },
];

/** Public path of a PUBLISHED guide; null for the queue (never link a card to the index). */
export function guideHref(g: GuideMeta): string | null {
  return g.published ? `/ghiduri/${g.slug}/` : null;
}

export function publishedGuides(): GuideMeta[] {
  return GUIDES.filter((g) => g.published);
}
