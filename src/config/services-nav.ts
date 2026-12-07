/**
 * Services navigation structure — single source of truth for the header
 * mega-menu and any grouped service listing. Grouped by DB category, in
 * display order. Hrefs are CANONICAL (via `serviceUrl`), so links never go
 * through a 301 redirect.
 */
import {
  Ticket,
  Home,
  UserRound,
  Building2,
  FileText,
  Map as MapIcon,
  type LucideIcon,
} from 'lucide-react';
import { serviceUrl } from '@/lib/seo/constants';

export interface ServiceNavItem {
  name: string;
  href: string;
  icon: LucideIcon;
  /** Optional sub-items (e.g. Cazier Judiciar → Persoană Fizică / Juridică). */
  children?: ServiceNavItem[];
}

export interface ServiceNavGroup {
  category: string;
  items: ServiceNavItem[];
}

// Discontinued services (src/lib/services/discontinued.ts) are not in the
// menu: cazier judiciar/auto/fiscal, certificat de integritate, naștere,
// căsătorie, celibat, extras multilingv. Their pages stay as informational
// guides, linked from the related articles, not from the order navigation.
export const SERVICES_NAV: ServiceNavGroup[] = [
  {
    category: 'Auto',
    items: [
      // Points to the verification tool (widget + the high-traffic /tools URL),
      // not the order page — that's what users searching "verificare rovinietă" want.
      { name: 'Verificare Rovinietă', href: '/tools/verificare-rovinieta-online/', icon: Ticket },
      { name: 'Rovinietă Online', href: '/servicii/rovinieta-online/', icon: Ticket },
    ],
  },
  {
    category: 'Imobiliare',
    items: [
      // Identificare Imobil is intentionally NOT a top-level menu item — it's
      // surfaced inside the CF / Cadastral pages + order form as a fallback.
      { name: 'Extras Carte Funciară', href: serviceUrl('extras-carte-funciara'), icon: Home },
      { name: 'Extras Plan Cadastral', href: serviceUrl('extras-plan-cadastral'), icon: MapIcon },
    ],
  },
  {
    category: 'Comerciale',
    items: [
      {
        name: 'Certificat Constatator',
        href: serviceUrl('certificat-constatator'),
        icon: Building2,
        children: [
          { name: 'Firmă', href: serviceUrl('certificat-constatator'), icon: Building2 },
          { name: 'Persoană Fizică', href: serviceUrl('certificat-constatator'), icon: UserRound },
          { name: 'Cu Istoric', href: serviceUrl('certificat-constatator'), icon: FileText },
        ],
      },
    ],
  },
];

/**
 * The same icon the header menu uses, looked up by service slug — so the
 * account catalogue reads like the site (feedback 18.09.2026, #2/#16).
 */
export function serviceIconBySlug(slug: string): LucideIcon | null {
  const href = serviceUrl(slug);
  for (const group of SERVICES_NAV) {
    for (const item of group.items) {
      if (item.href === href) return item.icon;
      for (const child of item.children ?? []) {
        if (child.href === href) return child.icon;
      }
    }
  }
  return null;
}
