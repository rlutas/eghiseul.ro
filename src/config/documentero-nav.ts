/**
 * documentero.ro public navigation and the switch that opens the site to
 * search engines. Public URLs on the documentero host (no `/documentero/`
 * prefix — that is the internal route-group path, rewritten in next.config.ts).
 */
export type DocumenteroServiceIcon = 'nastere' | 'casatorie' | 'celibat' | 'ue';

export interface DocumenteroServiceMenuItem {
  label: string;
  /** One line under the label in the mega menu. */
  hint: string;
  /** Public page for this service. */
  href: string;
  /**
   * DB service slug. Not linked from the site (documentero.ro is an
   * informational site and takes no orders); the lifecycle-emails cron maps
   * a past order's slug back to this page.
   */
  orderSlug: string;
  icon: DocumenteroServiceIcon;
}

export interface DocumenteroNavItem {
  label: string;
  href: string;
  /** When set, the item opens the services mega menu instead of being a plain link. */
  mega?: boolean;
}

/**
 * While false: every documentero page is `noindex`, the sitemap is empty.
 * Flipped to true on 21.09.2026 (launch checklist in docs/documentero/lansare.md
 * done; team photo replaced by a facts card until a real one exists).
 */
export const DOCUMENTERO_INDEXABLE = true;

/**
 * The five document pages, as listed in the "Acte" mega menu (header,
 * desktop and mobile). Informational pages only: no order links.
 */
export const DOCUMENTERO_SERVICES_MENU: DocumenteroServiceMenuItem[] = [
  { label: 'Certificat de naștere', hint: 'Duplicat: pierdut, deteriorat, model vechi', href: '/certificat-de-nastere/', orderSlug: 'certificat-nastere', icon: 'nastere' },
  { label: 'Certificat de căsătorie', hint: 'Duplicat, inclusiv cu mențiunea de divorț', href: '/certificat-de-casatorie/', orderSlug: 'certificat-casatorie', icon: 'casatorie' },
  { label: 'Certificat de celibat', hint: 'Anexa 18 (fosta Anexa 9), pentru căsătorie în străinătate', href: '/certificat-de-celibat/', orderSlug: 'certificat-celibat', icon: 'celibat' },
  { label: 'Extras multilingv de naștere', hint: 'Fără traducere și apostilă în 23 de state', href: '/extras-multilingv/', orderSlug: 'extras-multilingv-certificat-nastere', icon: 'ue' },
  { label: 'Extras multilingv de căsătorie', hint: 'Aceeași procedură, pentru actul de căsătorie', href: '/extras-multilingv/#casatorie', orderSlug: 'extras-multilingv-certificat-casatorie', icon: 'ue' },
];

/**
 * Header menu: the document pages live in ONE "Acte" mega menu; the rest are
 * plain links. documentero.ro is informational (12.2026): no order, tracking
 * or contact entries. `/contact/` redirects to the home page.
 */
export const DOCUMENTERO_NAV: DocumenteroNavItem[] = [
  { label: 'Acte', href: '/#acte', mega: true },
  { label: 'Ghiduri', href: '/ghiduri/' },
  { label: 'Despre', href: '/despre/' },
];

/** Footer columns. The legal links are rendered directly in footer.tsx. */
export const DOCUMENTERO_FOOTER = {
  certificate: [
    { label: 'Certificat de naștere', href: '/certificat-de-nastere/' },
    { label: 'Certificat de căsătorie', href: '/certificat-de-casatorie/' },
    { label: 'Certificat de celibat', href: '/certificat-de-celibat/' },
    { label: 'Extras multilingv naștere', href: '/extras-multilingv/' },
    { label: 'Extras multilingv căsătorie', href: '/extras-multilingv/#casatorie' },
  ],
  ghiduri: [
    { label: 'Certificat de naștere pierdut', href: '/ghiduri/certificat-de-nastere-pierdut/' },
    { label: 'Apostila pe acte de stare civilă', href: '/ghiduri/apostila-acte-stare-civila/' },
    { label: 'Toate ghidurile', href: '/ghiduri/' },
  ],
  site: [{ label: 'Despre site', href: '/despre/' }],
} as const;
