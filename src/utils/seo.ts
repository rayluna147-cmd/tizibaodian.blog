import { SITE } from '@data/site';

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function getCanonicalUrl(pathname: string): string {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return new URL(normalized, SITE.domain).toString();
}

export function isProductionIndexable(): boolean {
  // Cloudflare Pages sets CF_PAGES=1 and CF_PAGES_BRANCH; only index production main branch builds
  const cfBranch = process.env.CF_PAGES_BRANCH;
  if (cfBranch && cfBranch !== 'main') return false;
  if (process.env.NOINDEX === 'true') return false;
  return import.meta.env.PROD;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: `${SITE.name} ${SITE.enName}`,
    alternateName: [SITE.name, SITE.enName],
    url: SITE.domain,
    description: SITE.description,
    logo: `${SITE.domain}/icons/brand-mark.svg`,
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${SITE.name} ${SITE.enName}`,
    url: SITE.domain,
    inLanguage: SITE.lang,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.domain}/search/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: getCanonicalUrl(item.href),
    })),
  };
}

export function buildArticleSchema(opts: {
  title: string;
  description: string;
  url: string;
  updatedAt: string;
  isTech?: boolean;
  keywords?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': opts.isTech ? 'TechArticle' : 'Article',
    headline: opts.title,
    description: opts.description,
    inLanguage: SITE.lang,
    mainEntityOfPage: opts.url,
    datePublished: opts.updatedAt,
    dateModified: opts.updatedAt,
    keywords: opts.keywords?.join(', '),
    author: {
      '@type': 'Organization',
      name: `${SITE.name}编辑部`,
      url: `${SITE.domain}/about/`,
    },
    publisher: {
      '@type': 'Organization',
      name: `${SITE.name} ${SITE.enName}`,
      url: SITE.domain,
    },
  };
}

export function buildFaqSchema(faqs: { q: string; a: string }[]) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildCollectionSchema(opts: {
  name: string;
  description: string;
  url: string;
  items: { name: string; url: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: opts.items.map((it, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: it.name,
        url: getCanonicalUrl(it.url),
      })),
    },
  };
}
