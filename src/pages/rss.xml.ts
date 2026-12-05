import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@data/site';

const ROUTE_MAP: Record<string, string> = {
  'airport-recommend': '/airport/recommend/',
  'ladder-recommend': '/ladder/recommend/',
  'airport-value': '/airport/value/',
  'airport-cheap': '/airport/cheap/',
  'airport-stable': '/airport/stable/',
  'airport-how-to-choose': '/airport/how-to-choose/',
  'route-relay': '/routes/relay/',
  'route-bgp': '/routes/bgp/',
  'route-direct': '/routes/direct/',
  'route-iplc': '/routes/iplc/',
  'route-iepl': '/routes/iepl/',
  'route-three-network': '/routes/three-network/',
  'route-peak-hours': '/routes/peak-hours/',
  'ip-native': '/ip/native/',
  'ip-home': '/ip/home/',
  'ip-residential': '/ip/residential/',
  'ip-static': '/ip/static/',
  'protocol-ss': '/protocol/ss/',
  'protocol-ssr': '/protocol/ssr/',
  'protocol-v2ray': '/protocol/v2ray/',
  'protocol-trojan': '/protocol/trojan/',
  'protocol-sing-box': '/protocol/sing-box/',
  'lab-speed-test': '/lab/speed-test/',
  'lab-latency': '/lab/latency/',
  'lab-packet-loss': '/lab/packet-loss/',
  'lab-methodology': '/lab/methodology/',
  'network-fundamentals': '/knowledge/',
  'client-clash': '/clients/clash/',
  'client-clash-verge': '/clients/clash-verge/',
  'client-clash-meta': '/clients/clash-meta/',
  'client-clash-for-windows': '/clients/clash-for-windows/',
  'client-shadowrocket': '/clients/shadowrocket/',
  'client-quantumult-x': '/clients/quantumult-x/',
  'client-stash': '/clients/stash/',
  'client-v2rayn': '/clients/v2rayn/',
  'client-v2rayng': '/clients/v2rayng/',
  'client-sing-box': '/clients/sing-box/',
  'platform-windows': '/platform/windows/',
  'platform-mac': '/platform/mac/',
  'platform-android': '/platform/android/',
  'platform-ios': '/platform/ios/',
  'platform-linux': '/platform/linux/',
  'subscription-guide': '/guides/subscription-guide/',
  'traffic-and-multiplier': '/guides/traffic-and-multiplier/',
  'ai-streaming': '/guides/ai-streaming/',
  'troubleshooting-playbook': '/troubleshooting/',
  'benchmark-framework': '/reviews/benchmark-framework/',
  'guangnianti-review': '/reviews/guangnianti-review/',
  'jilianyun-review': '/reviews/jilianyun-review/',
  'kuaili-review': '/reviews/kuaili-review/',
  'sujie-review': '/reviews/sujie-review/',
  'bianyuan-review': '/reviews/bianyuan-review/',
  'kexinyun-review': '/reviews/kexinyun-review/',
};

export async function GET(context: APIContext) {
  const [articles, knowledge, guides, reviews] = await Promise.all([
    getCollection('articles'),
    getCollection('knowledge'),
    getCollection('guides'),
    getCollection('reviews'),
  ]);

  const all = [...articles, ...knowledge, ...guides, ...reviews];

  return rss({
    title: `${SITE.name} ${SITE.enName}`,
    description: SITE.description,
    site: context.site ?? SITE.domain,
    items: all.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: new Date(entry.data.updatedAt),
      link: ROUTE_MAP[entry.slug] ?? `/guides/${entry.slug}/`,
    })),
    customData: `<language>${SITE.lang}</language>`,
  });
}
