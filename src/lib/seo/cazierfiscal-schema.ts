/**
 * JSON-LD for cazierfiscal.com. The site is an informational guide (07.12.2026):
 * no company data (legalName, taxID, address, telephone, contactPoint,
 * parentOrganization, sameAs) and no Service/Offer nodes — only Organization
 * (brand name, url, logo), WebSite, WebPage, Article and BreadcrumbList.
 * No aggregateRating, no invented authors (content rules §3), and no new
 * FAQPage: Google retired FAQ rich results on 07.05.2026, so callers do not
 * pass `faq`.
 */
import { BRANDS } from '@/lib/brand/brands';

const brand = BRANDS.cazierfiscal;
const BASE = brand.baseUrl;

export function cazierFiscalOrganizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${BASE}/#organization`,
    name: brand.name,
    url: BASE,
    logo: `${BASE}${brand.ogDefault}`,
  };
}

export function cazierFiscalWebsiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${BASE}/#website`,
    url: BASE,
    name: brand.name,
    inLanguage: 'ro-RO',
    publisher: { '@id': `${BASE}/#organization` },
  };
}

export function cazierFiscalBreadcrumb(items: Array<{ name: string; path: string }>, pagePath: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${BASE}${pagePath}#breadcrumb`,
    itemListElement: items.map((it, idx) => ({ '@type': 'ListItem', position: idx + 1, name: it.name, item: `${BASE}${it.path}` })),
  };
}

export interface CazierFiscalPageInput {
  path: string;
  name: string;
  description: string;
  datePublished: string;
  dateModified: string;
  breadcrumb: Array<{ name: string; path: string }>;
}

/** A plain informational page: Organization + WebSite + Breadcrumb + WebPage. */
export function cazierFiscalPageGraph(input: CazierFiscalPageInput) {
  const url = `${BASE}${input.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      cazierFiscalOrganizationNode(),
      cazierFiscalWebsiteNode(),
      cazierFiscalBreadcrumb(input.breadcrumb, input.path),
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: input.name,
        description: input.description,
        inLanguage: 'ro-RO',
        datePublished: input.datePublished,
        dateModified: input.dateModified,
        isPartOf: { '@id': `${BASE}/#website` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
    ],
  };
}

export function cazierFiscalArticleGraph(input: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  breadcrumb: Array<{ name: string; path: string }>;
  /** Only when the same questions are rendered on the page (FaqList). */
  faq?: Array<{ q: string; a: string }>;
  /** The "Surse oficiale" list shown under the guide: [label, url]. */
  citations?: ReadonlyArray<readonly [string, string]>;
}) {
  const url = `${BASE}${input.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      cazierFiscalOrganizationNode(),
      cazierFiscalWebsiteNode(),
      cazierFiscalBreadcrumb(input.breadcrumb, input.path),
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: input.headline,
        description: input.description,
        url,
        datePublished: input.datePublished,
        dateModified: input.dateModified,
        ...(input.image ? { image: `${BASE}${input.image}` } : {}),
        // Author = the brand, not SITE_AUTHOR: that person's page lives on
        // eghiseul.ro, and this brand is kept separate (10.11.2026).
        author: { '@id': `${BASE}/#organization` },
        publisher: { '@id': `${BASE}/#organization` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        inLanguage: 'ro-RO',
        ...(input.citations && input.citations.length > 0
          ? { citation: input.citations.map(([name, href]) => ({ '@type': 'CreativeWork', name, url: href })) }
          : {}),
      },
      ...(input.faq && input.faq.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              mainEntity: input.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
            },
          ]
        : []),
    ],
  };
}
