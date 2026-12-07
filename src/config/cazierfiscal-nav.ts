/**
 * Navigation + indexing switch for cazierfiscal.com (third brand, 2026-11-10).
 * Informational guide since 07.12.2026: no order or tracking links.
 */

/** Launched 10.11.2026: pages indexable, sitemap served. */
export const CAZIERFISCAL_INDEXABLE = true;

export const CAZIERFISCAL_NAV = [
  { label: 'Cum îl obții', href: '/#variante' },
  { label: 'Întrebări', href: '/#intrebari' },
  { label: 'Ghiduri', href: '/ghiduri/' },
  { label: 'Despre', href: '/despre/' },
] as const;

export interface CazierFiscalGuideEntry {
  href: string;
  label: string;
  hint: string;
  updated: string;
  /**
   * false = written and reviewed, but not live yet: the page answers 404 in
   * production and the guide is left out of the menu, footer, hub, sitemap,
   * llms.txt and "Citește și". Content rule §2: at most one new guide per
   * week, so drafts wait here and go live by flipping this to true (and
   * setting `updated` to the publish date).
   */
  published: boolean;
  /** Planned publish date, for the weekly queue (docs/cazier-fiscal/README.md). */
  planned?: string;
}

/** Every guide, live or queued. Read the live ones through CAZIERFISCAL_GUIDES. */
export const CAZIERFISCAL_ALL_GUIDES: ReadonlyArray<CazierFiscalGuideEntry> = [
  {
    href: '/ghiduri/cazier-fiscal-din-spv/',
    label: 'Cazier fiscal din SPV',
    hint: 'Cum îl ceri singur, gratuit, din Spațiul Privat Virtual, și ce faci dacă nu ai cont.',
    updated: '2026-12-07',
    published: true,
  },
  {
    href: '/ghiduri/cazier-fiscal-din-strainatate/',
    label: 'Cazier fiscal din străinătate',
    hint: 'SPV, împuternicit sau avocat; valabilitatea de 30 de zile, traducerea și apostila.',
    updated: '2026-12-07',
    published: true,
  },
  {
    href: '/ghiduri/valabilitate-cazier-fiscal/',
    label: 'Valabilitate și conținut',
    hint: 'Cât e valabil certificatul, ce fapte se înscriu și după cât timp se șterg.',
    updated: '2026-12-07',
    published: true,
    planned: '2026-11-17',
  },
  {
    href: '/ghiduri/cazier-fiscal-administrator-pfa/',
    label: 'Pentru administrator, firmă sau PFA',
    hint: 'Când îl verifică singur Registrul Comerțului și cum te blochează o firmă inactivă.',
    updated: '2026-12-07',
    published: true,
    planned: '2026-11-24',
  },
  {
    href: '/ghiduri/cazier-fiscal-sau-certificat-fiscal/',
    label: 'Cazier fiscal sau certificat fiscal',
    hint: 'Cazier, atestare fiscală ANAF și certificatul de la primărie: ce arată fiecare.',
    updated: '2026-12-07',
    published: false,
    planned: '2026-12-01',
  },
];

/** Live guides only: the footer, /ghiduri/, the sitemap and "Citește și" read this list. */
export const CAZIERFISCAL_GUIDES = CAZIERFISCAL_ALL_GUIDES.filter((g) => g.published);

/**
 * Whether a guide page may render. Queued guides render in `next dev` so they
 * can be reviewed locally, and 404 everywhere else.
 */
export function cazierFiscalGuideVisible(href: string): boolean {
  const g = CAZIERFISCAL_ALL_GUIDES.find((x) => x.href === href);
  if (!g) return false;
  return g.published || process.env.NODE_ENV === 'development';
}
