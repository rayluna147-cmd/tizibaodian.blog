export const SITE = {
  domain: 'https://tizibaodian.blog',
  name: '梯子宝典',
  enName: 'TIZI BAODIAN',
  tagline: 'THE NETWORK FIELD GUIDE',
  description:
    '梯子宝典（TIZI BAODIAN）是一本面向中文用户的现代网络知识图鉴：涵盖机场推荐、机场排名对比、中转/BGP/IPLC/IEPL线路技术、原生与住宅IP科普、代理协议词典、Clash/Shadowrocket/sing-box 客户端手册与全平台配置教程。',
  lang: 'zh-CN',
  locale: 'zh_CN',
  lastMajorUpdate: '2026-12-05',
  indexNowKey: 'tizibaodian-indexnow-2026-8f4a9c2e1b7d',
  contactEmail: 'editorial@tizibaodian.blog',
} as const;

export interface NavItem {
  label: string;
  href: string;
  enLabel: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const PRIMARY_NAV: NavItem[] = [
  {
    label: '首页',
    enLabel: 'INDEX',
    href: '/',
  },
  {
    label: '机场指南',
    enLabel: 'AIRPORTS',
    href: '/airport/recommend/',
    children: [
      { label: '机场推荐总指南', href: '/airport/recommend/', desc: '结构化选型框架与场景分类' },
      { label: '梯子推荐专题', href: '/ladder/recommend/', desc: '跨平台科学上网工具与节点路线图' },
      { label: '机场排行榜', href: '/airport/ranking/', desc: '动态数据库驱动的维度排行' },
      { label: '机场横向对比', href: '/airport/compare/', desc: '多品牌套餐、线路、协议参数对比' },
      { label: '性价比机场', href: '/airport/value/', desc: '预算与晚高峰可用性的平衡模型' },
      { label: '便宜与低价机场', href: '/airport/cheap/', desc: '低价方案风险识别与避坑清单' },
      { label: '稳定与专线机场', href: '/airport/stable/', desc: 'SLA、冗余入口与高峰期抗波动' },
      { label: '机场怎么选（新手）', href: '/airport/how-to-choose/', desc: '零基础五步选型决策树' },
    ],
  },
  {
    label: '品牌档案',
    enLabel: 'BRANDS',
    href: '/brands/',
    children: [
      { label: '全部品牌档案库', href: '/brands/', desc: '动态筛选、状态标记与资料完整度' },
      { label: '深度评测归档', href: '/reviews/', desc: '独立评测记录与历史变更追踪' },
      { label: '网络实验室', href: '/lab/', desc: '测速、延迟、丢包与评测方法论' },
    ],
  },
  {
    label: '线路图鉴',
    enLabel: 'ROUTES & IP',
    href: '/routes/',
    children: [
      { label: '中转机场线路', href: '/routes/relay/', desc: '国内入口转发与过境优化原理' },
      { label: 'BGP 多线机场', href: '/routes/bgp/', desc: '三网动态路由与自动容灾架构' },
      { label: '直连机场线路', href: '/routes/direct/', desc: '直连骨干网特征与适用边界' },
      { label: 'IPLC 国际专线', href: '/routes/iplc/', desc: '点对点端到端私有电路解析' },
      { label: 'IEPL 以太网专线', href: '/routes/iepl/', desc: '二层以太网专线与 IPLC 差异' },
      { label: '三网优化线路', href: '/routes/three-network/', desc: 'CN2 GIA / 9929 / CMIN2 对照' },
      { label: '晚高峰稳定性', href: '/routes/peak-hours/', desc: '国际出口拥塞与 QoS 诊断' },
      { label: '原生 / 家宽 / 住宅 / 静态 IP', href: '/ip/', desc: 'IP 归属、风控与 AI/流媒体影响' },
    ],
  },
  {
    label: '协议词典',
    enLabel: 'PROTOCOLS',
    href: '/protocol/',
    children: [
      { label: '协议横向对比', href: '/protocol/compare/', desc: '加密、特征、性能与生态总表' },
      { label: 'Shadowsocks (SS)', href: '/protocol/ss/', desc: 'AEAD 加密与 SS2022 演进' },
      { label: 'ShadowsocksR (SSR)', href: '/protocol/ssr/', desc: '历史协议定位与淘汰现状' },
      { label: 'V2Ray (VMess/VLESS)', href: '/protocol/v2ray/', desc: '多传输层与 REALITY 架构' },
      { label: 'Trojan 协议', href: '/protocol/trojan/', desc: '标准 TLS 伪装与低开销设计' },
      { label: 'sing-box 通用平台', href: '/protocol/sing-box/', desc: '新一代多协议统一内核生态' },
    ],
  },
  {
    label: '客户端手册',
    enLabel: 'CLIENTS',
    href: '/clients/',
    children: [
      { label: '客户端总览与切换', href: '/clients/', desc: '按平台与内核筛选最佳客户端' },
      { label: 'Clash 生态总览', href: '/clients/clash/', desc: '规则引擎、内核演进与分支图谱' },
      { label: 'Clash Verge Rev', href: '/clients/clash-verge/', desc: '现代桌面端主力开源客户端' },
      { label: 'Clash Meta (Mihomo)', href: '/clients/clash-meta/', desc: '活跃内核特性与配置规范' },
      { label: 'Clash for Windows', href: '/clients/clash-for-windows/', desc: '历史归档与安全迁移指南' },
      { label: 'Shadowrocket (小火箭)', href: '/clients/shadowrocket/', desc: 'iOS 轻量规则代理全解' },
      { label: 'Quantumult X', href: '/clients/quantumult-x/', desc: 'iOS 进阶分流、重写与脚本' },
      { label: 'Stash (iOS/macOS)', href: '/clients/stash/', desc: '苹果生态 Clash 规则兼容客户端' },
      { label: 'v2rayN (Windows)', href: '/clients/v2rayn/', desc: 'Windows 多内核全能客户端' },
      { label: 'v2rayNG (Android)', href: '/clients/v2rayng/', desc: '安卓端轻量开源主力工具' },
      { label: 'sing-box 客户端', href: '/clients/sing-box/', desc: '全平台官方客户端与配置模板' },
    ],
  },
  {
    label: '系统教程',
    enLabel: 'PLATFORMS',
    href: '/platform/',
    children: [
      { label: 'Windows 专题', href: '/platform/windows/', desc: '系统代理、TUN 与客户端配置' },
      { label: 'macOS 专题', href: '/platform/mac/', desc: 'Apple Silicon 客户端与分流' },
      { label: 'Android 专题', href: '/platform/android/', desc: '分应用代理与后台保活' },
      { label: 'iOS / iPadOS 专题', href: '/platform/ios/', desc: '外区 ID 与苹果端客户端对比' },
      { label: 'Linux 专题', href: '/platform/linux/', desc: '桌面/无头服务器与 sing-box 部署' },
    ],
  },
  {
    label: '问题诊断',
    enLabel: 'DIAGNOSTICS',
    href: '/troubleshooting/',
    children: [
      { label: '故障诊断手册', href: '/troubleshooting/', desc: '订阅、连不上、DNS 与延迟排查' },
      { label: '使用教程索引', href: '/guides/', desc: '订阅、流量倍率、AI与流媒体指南' },
      { label: '常见问答 FAQ', href: '/faq/', desc: '高频问题速查字典' },
      { label: '网络基础知识库', href: '/knowledge/', desc: '路由、DNS、TUN 与代理基础' },
    ],
  },
];

export const HOT_KEYWORDS = [
  { label: '机场推荐', href: '/airport/recommend/' },
  { label: '梯子推荐', href: '/ladder/recommend/' },
  { label: '中转 vs IPLC', href: '/routes/iplc/' },
  { label: '原生 IP 与住宅 IP', href: '/ip/native/' },
  { label: 'Clash Verge', href: '/clients/clash-verge/' },
  { label: '小火箭 Shadowrocket', href: '/clients/shadowrocket/' },
  { label: 'sing-box 协议', href: '/protocol/sing-box/' },
  { label: '晚高峰断流排查', href: '/troubleshooting/' },
];
