/**
 * JSON-LD for documentero.ro, an informational site about civil-status
 * documents (birth, marriage, celibacy certificates, multilingual extracts).
 * The site sells nothing, so the graphs carry no company data (no legal name,
 * tax id, address or phone) and no Service/Offer nodes: `Organization` named
 * after the site, `WebSite`, `WebPage`/`Article`, breadcrumb and `FAQPage`
 * only where the questions are visible. No aggregateRating, no invented
 * authors (.claude/rules/content-and-seo.md §3).
 */
import { BRANDS } from '@/lib/brand/brands';
import { authorNode, authorSchemaId, SITE_AUTHOR } from './author';

const brand = BRANDS.documentero;
const BASE = brand.baseUrl;

export function documenteroOrganizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${BASE}/#organization`,
    name: brand.name,
    url: BASE,
    logo: `${BASE}${brand.ogDefault}`,
  };
}

export function documenteroWebsiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${BASE}/#website`,
    url: BASE,
    name: brand.name,
    inLanguage: 'ro-RO',
    publisher: { '@id': `${BASE}/#organization` },
  };
}

export function documenteroBreadcrumb(items: Array<{ name: string; path: string }>, pagePath: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${BASE}${pagePath}#breadcrumb`,
    itemListElement: items.map((it, idx) => ({ '@type': 'ListItem', position: idx + 1, name: it.name, item: `${BASE}${it.path}` })),
  };
}

export interface DocumenteroServiceInput {
  path: string;
  name: string;
  description: string;
  datePublished: string;
  dateModified: string;
  breadcrumb: Array<{ name: string; path: string }>;
  /** Questions that are visible on the page (FAQPage is emitted only then). */
  faq?: Array<{ q: string; a: string }>;
}

/** Graph of a document page (birth certificate, extract…): WebPage + breadcrumb + FAQ, no Service/Offer. */
export function documenteroServiceGraph(input: DocumenteroServiceInput) {
  const url = `${BASE}${input.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      documenteroOrganizationNode(),
      documenteroWebsiteNode(),
      documenteroBreadcrumb(input.breadcrumb, input.path),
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
        publisher: { '@id': `${BASE}/#organization` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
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

export function documenteroArticleGraph(input: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  breadcrumb: Array<{ name: string; path: string }>;
  /** Only when the same questions are rendered on the page (FaqList). */
  faq?: Array<{ q: string; a: string }>;
}) {
  const url = `${BASE}${input.path}`;
  const author = { name: SITE_AUTHOR.name, url: SITE_AUTHOR.url };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      documenteroOrganizationNode(),
      documenteroWebsiteNode(),
      documenteroBreadcrumb(input.breadcrumb, input.path),
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: input.headline,
        description: input.description,
        url,
        datePublished: input.datePublished,
        dateModified: input.dateModified,
        ...(input.image ? { image: `${BASE}${input.image}` } : {}),
        author: { '@id': authorSchemaId(author) },
        publisher: { '@id': `${BASE}/#organization` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        inLanguage: 'ro-RO',
      },
      authorNode(author),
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

export function documenteroHomeGraph(faq: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      documenteroOrganizationNode(),
      documenteroWebsiteNode(),
      {
        '@type': 'WebPage',
        '@id': `${BASE}/#webpage`,
        url: `${BASE}/`,
        name: 'documentero.ro — ghid despre actele de stare civilă',
        inLanguage: 'ro-RO',
        isPartOf: { '@id': `${BASE}/#website` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${BASE}/#faq`,
        mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
}
