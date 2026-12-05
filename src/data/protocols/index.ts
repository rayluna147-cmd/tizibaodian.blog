export interface ProtocolItem {
  id: string;
  code: string;
  name: string;
  fullName: string;
  href: string;
  era: string;
  maintenance: '活跃主流' | '演进中' | '已停止维护 / 历史协议';
  transport: string;
  encryption: string;
  tlsCamouflage: string;
  performanceNote: string;
  clientEcosystem: string;
  summary: string;
  verdict: string;
}

export const PROTOCOLS_CATALOG: ProtocolItem[] = [
  {
    id: 'ss',
    code: 'PR-01',
    name: 'SS',
    fullName: 'Shadowsocks / Shadowsocks-2022',
    href: '/protocol/ss/',
    era: '2012 — 至今（2022 规范更新）',
    maintenance: '活跃主流',
    transport: 'TCP / UDP（轻量流式）',
    encryption: 'AEAD (AES-GCM, ChaCha20) / SS2022 (BLAKE3)',
    tlsCamouflage: '无原生 TLS（依赖外层专线或插件）',
    performanceNote: '极低 CPU 开销，路由器与移动端能效极佳',
    clientEcosystem: '全平台几乎 100% 原生支持',
    summary: '极简轻量代理协议，在专线与中转架构中仍是高吞吐与低延迟的主力选择，SS2022 修复了早期重放与特征缺陷。',
    verdict: '专线/中转环境的首选高效协议，直连公网需配合 SS2022 或其他带 TLS 伪装的协议。',
  },
  {
    id: 'ssr',
    code: 'PR-02',
    name: 'SSR',
    fullName: 'ShadowsocksR',
    href: '/protocol/ssr/',
    era: '2015 — 2017（上游停更）',
    maintenance: '已停止维护 / 历史协议',
    transport: 'TCP / UDP + 早期自定义混淆',
    encryption: '早期流加密为主（安全性弱于现代 AEAD）',
    tlsCamouflage: '伪造 HTTP/TLS 头（现代检测下已失效）',
    performanceNote: '中等，但缺乏现代安全与性能优化',
    clientEcosystem: '仅旧版客户端或兼容层支持，新内核逐步移除',
    summary: 'Shadowsocks 的历史分支，曾以协议与混淆插件闻名，但上游早已停止维护，不再建议新用户选择。',
    verdict: '历史遗留协议；若机场仅提供 SSR，应谨慎评估其技术维护能力。',
  },
  {
    id: 'v2ray',
    code: 'PR-03',
    name: 'V2Ray',
    fullName: 'V2Ray / Xray (VMess & VLESS)',
    href: '/protocol/v2ray/',
    era: '2015 — 至今（Xray/VLESS-REALITY 演进）',
    maintenance: '活跃主流',
    transport: 'TCP / WS / gRPC / HTTPUpgrade / SplitHTTP',
    encryption: 'VMess 内置加密；VLESS 依赖 TLS / REALITY',
    tlsCamouflage: '原生支持完整 TLS 与 XTLS-REALITY',
    performanceNote: 'VLESS + REALITY 消除双重加密，高吞吐低延迟',
    clientEcosystem: 'v2rayN、v2rayNG、Mihomo、sing-box、Shadowrocket 全面支持',
    summary: '模块化代理平台体系，从早期 VMess 演进到轻量 VLESS 与 REALITY，在直连抗封锁与 CDN 兼容方面能力突出。',
    verdict: '直连、复杂网络与抗干扰场景的通用主力；优先关注 VLESS / REALITY 或 VMess-WS-TLS。',
  },
  {
    id: 'trojan',
    code: 'PR-04',
    name: 'Trojan',
    fullName: 'Trojan / Trojan-Go',
    href: '/protocol/trojan/',
    era: '2018 — 至今',
    maintenance: '活跃主流',
    transport: '标准 TLS 1.3 over TCP（可选 WS/Mux）',
    encryption: '完全复用标准 TLS 加密，无额外冗余加密层',
    tlsCamouflage: '直接伪装为正常 HTTPS 网站并支持真实回落',
    performanceNote: '高吞吐、低开销，握手简洁',
    clientEcosystem: 'Clash Meta、sing-box、Shadowrocket、v2rayN 全面支持',
    summary: '以“模仿标准 HTTPS 流量”为核心哲学的协议，通过真实 Web 回落抵御主动探测，在中转与直连机场中广泛部署。',
    verdict: '兼顾简洁性、兼容性与隐蔽性的成熟方案，适合绝大多数机场订阅。',
  },
  {
    id: 'sing-box',
    code: 'PR-05',
    name: 'sing-box',
    fullName: 'sing-box Universal Proxy Platform',
    href: '/protocol/sing-box/',
    era: '2022 — 至今',
    maintenance: '活跃主流',
    transport: '统一支持 TCP / UDP / QUIC / Hysteria2 / TUIC / WireGuard',
    encryption: '按具体入站/出站协议独立配置',
    tlsCamouflage: '内置 uTLS、REALITY、ECH、ACME 与现代 QUIC 伪装',
    performanceNote: 'Go 编写，内存占用低、多核并发与 TUN 性能优秀',
    clientEcosystem: '官方提供 iOS/macOS/Android/Windows/Linux 全端，并被众多第三方采用',
    summary: '并非单一传输协议，而是新一代统一代理内核平台，原生整合 SS2022、VLESS、Trojan、Hysteria2、TUIC 与现代规则集。',
    verdict: '面向未来的统一内核标准，跨平台与 QUIC 新协议（Hysteria2/TUIC）的核心承载底座。',
  },
];
