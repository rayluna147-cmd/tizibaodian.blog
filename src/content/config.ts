import { defineCollection, z } from 'astro:content';

const faqSchema = z.object({
  q: z.string(),
  a: z.string(),
});

const relatedLinkSchema = z.object({
  title: z.string(),
  href: z.string(),
  tag: z.string().optional(),
});

const sourceSchema = z.object({
  label: z.string(),
  url: z.string().optional(),
  note: z.string().optional(),
});

const baseContentSchema = z.object({
  title: z.string(),
  seoTitle: z.string(),
  description: z.string(),
  code: z.string(),
  category: z.string(),
  templateVariant: z
    .enum([
      'pillar',
      'route-spec',
      'ip-spec',
      'protocol-entry',
      'client-manual',
      'platform-guide',
      'lab-report',
      'diagnostic',
      'guide',
      'review',
    ])
    .default('guide'),
  directAnswer: z.string(),
  keywords: z.array(z.string()).default([]),
  updatedAt: z.string(),
  sourceNotice: z.string().default('基于公开技术文档、协议规范与网络工程原理整理；未虚构独立商业测速。'),
  diagramType: z
    .enum(['none', 'route-compare', 'relay-flow', 'iplc-flow', 'protocol-stack', 'tun-vs-proxy', 'dns-flow'])
    .default('none'),
  clientMeta: z
    .object({
      officialRepo: z.string(),
      maintenanceStatus: z.string(),
      platforms: z.array(z.string()),
      core: z.string(),
      license: z.string(),
    })
    .optional(),
  faqs: z.array(faqSchema).default([]),
  sources: z.array(sourceSchema).default([]),
  relatedLinks: z.array(relatedLinkSchema).default([]),
  featured: z.boolean().default(false),
});

export const collections = {
  articles: defineCollection({ type: 'content', schema: baseContentSchema }),
  knowledge: defineCollection({ type: 'content', schema: baseContentSchema }),
  guides: defineCollection({ type: 'content', schema: baseContentSchema }),
  reviews: defineCollection({ type: 'content', schema: baseContentSchema }),
};
