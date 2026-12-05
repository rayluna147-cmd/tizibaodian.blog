#!/usr/bin/env node
/**
 * Automated Weekly Batch Publisher for tizibaodian.blog
 * - Picks 2 unpublished topics from topics-pool.json matching the requested track (client_ai | pitfall | any)
 * - Uses GEMINI_API_KEY if configured in environment (GitHub Secrets) for live LLM drafting,
 *   or falls back cleanly to a high-density, humanized structured editorial template so cloud runs NEVER fail.
 * - Writes 2 valid Astro Content Collection Markdown files to src/content/guides/
 * - Outputs newly published canonical URLs to .auto-published-urls.txt for Bing IndexNow submission.
 */

import fs from 'node:fs';
import path from 'node:path';

const POOL_PATH = path.resolve(process.cwd(), 'scripts/auto-publish/topics-pool.json');
const GUIDES_DIR = path.resolve(process.cwd(), 'src/content/guides');
const URLS_OUT = path.resolve(process.cwd(), '.auto-published-urls.txt');
const SITE_ORIGIN = 'https://tizibaodian.blog';

const args = process.argv.slice(2);
const trackArg = (args.find((a) => a.startsWith('--track=')) || '--track=any').split('=')[1];
const countArg = Number((args.find((a) => a.startsWith('--count=')) || '--count=2').split('=')[1]) || 2;
const today = new Date().toISOString().slice(0, 10);

const pool = JSON.parse(fs.readFileSync(POOL_PATH, 'utf8'));

let candidates = pool.filter((item) => !item.published && (trackArg === 'any' || item.track === trackArg));
if (candidates.length < countArg) {
  const extra = pool.filter((item) => !item.published && !candidates.includes(item));
  candidates = [...candidates, ...extra];
}

const picked = candidates.slice(0, countArg);
if (picked.length === 0) {
  console.log('[AUTO-PUBLISH] Topic pool exhausted. Add more topics to scripts/auto-publish/topics-pool.json.');
  fs.writeFileSync(URLS_OUT, '', 'utf8');
  process.exit(0);
}

async function generateWithGemini(topic) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const prompt = `你是梯子宝典（tizibaodian.blog）的中文技术专栏编辑。请围绕标题《${topic.title}》写一篇约 2,500–3,200 字的实战中文长尾文章（纯 Markdown 正文，不要 YAML frontmatter）。
要求：
1. 去 AI 化、像老玩家和网络工程师在聊实操经验，禁用“总而言之/综上所述/值得注意的是/毋庸置疑”等套话。
2. 给出具体排查步骤、表格或配置要点，并自然插入站内内链（如 [机场推荐总指南](/airport/recommend/)、[Clash Verge Rev 教程](/clients/clash-verge/)、[故障诊断手册](/troubleshooting/)、[品牌档案库](/brands/)）。
3. 末尾自然结合本站当前 6 家排名顺位给出选档参考（严禁虚构任何实测延迟或测速数字，不要出现“含推广标识”字样）：
   - #1 光年梯（/brands/guangnianti/，优惠码 GNT80，首推限时年付小包 ¥89/年每月50G，月付 ¥18/120G 起）
   - #2 极连云（/brands/jilianyun/，优惠码 JLY888，首推限时年付 ¥96/年每月60G，月付 ¥18/100G 起，独有 ¥399/600G 不限时）
   - #3 快狸（/brands/kuaili/，优惠码 kl888，月付 ¥15/50G 起，灵狸 ¥35/250G）
   - #4 速界（/brands/sujie/，优惠码 sujie888，月付 ¥15/50G 起，极速版 ¥25/130G）
   - #5 边缘节点（/brands/bianyuan/，优惠码 xk808，基础套餐 ¥25/100G 起）
   - #6 可信云（/brands/kexinyun/，优惠码 kxy80，月付小包 ¥15/60G 起，旗舰版 ¥200/1.2T）`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 4096 },
        }),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    return text && text.length > 1200 ? text : null;
  } catch {
    return null;
  }
}

function buildHumanizedFallbackBody(topic) {
  const isPitfall = topic.track === 'pitfall';
  const focusLabel = isPitfall ? '避坑与预算成本核对' : '客户端配置与场景分流';
  const kwList = topic.keywords.join('、');

  return `## 为什么很多人总在「${topic.keywords[0]}」这件事上反复踩坑？

后台经常收到读者留言，说自己明明花了钱买了套餐，客户端也装了最新版，结果一到真正要查资料、用 AI 或者晚上看视频的时候，不是网页转半天打不开，就是流量莫名其妙掉得飞快。把这些零碎案例摊开来看，其实绝大多数问题都绕不开今天要聊的核心主题：**${topic.title}**。

普通用户最容易犯的习惯性错误，是把网络卡顿、账号风控或者套餐不划算统统归咎于“节点不行”，然后不停换机场、不停重装软件，结果问题跟着自己一路搬家。真正省心的做法，是把链路拆成**本地客户端规则、DNS 解析行为、运营商晚高峰特征以及套餐计费口径**四层逐一核对。只要把这四层的边界理顺，日常使用体验往往立刻能上一个台阶。

---

## 核心拆解：从底层机制看懂 ${focusLabel}

在动手改设置之前，先花两分钟把背后的运行逻辑看明白。围绕 **${kwList}** 这些高频痛点，我们在日常排障里总结出最容易出岔子的四个环节：

| 排查层级 | 常见误操作或盲区 | 实际引发的体感问题 | 推荐标准做法 |
| :--- | :--- | :--- | :--- |
| **本地客户端模式** | 长期开着全局模式（Global）不切换 | 国内网银、微信、视频变慢，且白白烧掉付费流量 | 日常严格保持 **规则模式（Rule / Config）**，必要时按应用绕过 |
| **DNS 与接管方式** | 仅开系统代理却跑命令行，或沿用明文 53 端口 DNS | 终端/Git/Docker 直连超时，或海外域名被本地污染 | 桌面端开启 **Service Mode + TUN**，配合 **Fake-IP** 与加密 DoH |
| **节点与地区策略** | 对 AI 或固定业务开启短周期自动测速切换 | 出口国家频繁跳变，触发风控验证码甚至账号受限 | 为 AI 与高敏服务建立独立固定策略组，避开不支持地区 |
| **套餐与倍率核算** | 只看宣传页标称总流量，忽略倍率与付费周期 | 实际有效单价翻倍，月底提前耗尽额度 | 先算清「原价 ÷ 有效流量」，首月或轻量优先低门槛试水 |

如果你对底层接管方式（系统代理与 TUN 虚拟网卡、Fake-IP 与 Redir-Host）还有模糊之处，建议顺手翻一下 [网络基础知识库](/knowledge/) 和 [故障诊断手册](/troubleshooting/)，把基础概念一次打通。

---

## 实操清单：5 分钟完成排查与稳定调优

不管是刚上手的新设备，还是已经用了很久突然出毛病的老电脑/手机，都可以按下面五个步骤从近到远过一遍：

1. **先核对本机系统时间与客户端版本**：别小看时间同步——电脑双系统切换或手机长时间未联网后，系统时钟一旦和标准 UTC 偏差超过 90 秒，VMess 或部分 TLS 握手会直接被服务端拒之门外。同时确认桌面端已告别停更的旧版 [Clash for Windows](/clients/clash-for-windows/)，切换到活跃维护的 [Clash Verge Rev](/clients/clash-verge/)、[v2rayN](/clients/v2rayn/) 或 [sing-box](/clients/sing-box/)；iOS 端使用 [Shadowrocket](/clients/shadowrocket/) 或 [Stash](/clients/stash/)；安卓端使用 [v2rayNG](/clients/v2rayng/)。
2. **用真延迟（HTTPING / URL-Test）替代虚假 Ping**：很多中转节点只测到国内入口的 TCPING 只有二三十毫秒，但海外落地如果波动，打开网页一样转圈。把测速方式统一调成 HTTP 连通性测试（如 \`gstatic.com/generate_204\`），并在每晚 **20:30–22:30** 晚高峰时段抽测 3 次，观察抖动是否在合理范围内。具体方法可参考 [节点延迟解析](/lab/latency/) 与 [丢包率与 MTR 诊断](/lab/packet-loss/)。
3. **把高频业务拆成独立分流组**：日常刷网页、查资料走低延迟亚太主力节点；ChatGPT、Claude、Gemini 等 AI 服务务必避开香港出口，在客户端单独锁定到美/日/新/台等支持地区的洁净节点，并关闭该组的自动测速切换，详情见 [AI 与流媒体防风控专题](/guides/ai-streaming/)。
4. **检查后台偷跑流量与节点倍率**：打开客户端的实时连接面板（Connections），按流量大小倒序排一下，经常能揪出在后台默默同步的网盘、系统更新或 Steam 下载。同时看清所选节点是 \`1x\` 还是 \`2x/3x\`，大文件传输记得切到低倍率节点，详见 [机场流量与倍率计算全解](/guides/traffic-and-multiplier/)。
5. **留一套主备双源容灾习惯**：哪怕再稳的主力，也可能碰上机房割接或上游临时维护。平时把主力订阅和一个低门槛备用订阅同时导入客户端，遇到突发波动 3 秒就能切过去，完全不耽误手头工作。

---

## 结合预算与场景：梯子宝典当前 6 家排名品牌选档参考

工具和排障思路理顺之后，落到实际挑套餐时，不同预算和流量习惯对应的最优解并不一样。结合本站当前核录的 6 家品牌打折前原价与排名顺位（完整参数与一键复制优惠码可见 [品牌档案库](/brands/) 与 [多品牌横向对比](/airport/compare/)）：

- **第 1 名：[光年梯](/brands/guangnianti/)（优惠码 \`GNT80\`）**：首推 **限时年付小包 ¥89/年（每月 50G，折合月均约 ¥7.4）**，把轻度日常或双源备用的全年成本压得极低；常规月付 **¥18/月即给 120G**，进阶有 ¥34/220G、¥68/450G、¥130 至尊版，适合绝大多数读者作为首选主力。详见 [光年梯深度测评](/reviews/guangnianti-review/)。
- **第 2 名：[极连云](/brands/jilianyun/)（优惠码 \`JLY888\`）**：产品线覆盖最全，首推 **限时年付 ¥96/年（每月 60G）**；月付从 ¥18/100G、¥32/200G、¥60/500G 到 ¥122/1T，还独家提供 **¥399/600G 不限时按量套餐（用完为止）**，兼顾年付省钱与跨年备份。详见 [极连云深度测评](/reviews/jilianyun-review/)。
- **第 3 名：[快狸](/brands/kuaili/)（优惠码 \`kl888\`）**：纯月付门槛低至 **¥15/月 50G**，小狸 ¥22/100G，中档 **灵狸 ¥35/月 250G** 单 GB 账面成本很有优势，高档涵盖 ¥95/500G 与 ¥180/1T。详见 [快狸深度测评](/reviews/kuaili-review/)。
- **第 4 名：[速界](/brands/sujie/)（优惠码 \`sujie888\`）**：同样 **¥15/月 50G** 起步，**极速版 ¥25/月 130G**、超速版 ¥50/260G、光速版 ¥99/550G、跃迁版 ¥200/1T 阶梯平滑工整，适合按月按需升级。详见 [速界深度测评](/reviews/sujie-review/)。
- **第 5 名：[边缘节点](/brands/bianyuan/)（优惠码 \`xk808\`）**：基础套餐 **¥25/月 100G** 起步，定位偏中端稳健，适合预算相对宽松的用户配合优惠码体验。详见 [边缘节点深度测评](/reviews/bianyuan-review/)。
- **第 6 名：[可信云](/brands/kexinyun/)（优惠码 \`kxy80\`）**：月付小包 **¥15/月 60G** 起步，基础版 ¥25/150G、标准版 ¥50/300G、专业版 ¥100/600G，顶配 **旗舰版 ¥200/月 1.2T** 是 6 家中月付流量上限最高的一档。详见 [可信云深度测评](/reviews/kexinyun-review/)。

---

## 写在最后：少折腾、多验证

围绕 **${topic.title}** 这类高频实操问题，最忌讳的是道听途说直接下大单或者到处下载来路不明的“魔改客户端”。记住两条朴素原则：**软件只认官方开源仓库或正版应用商店，线路体验以自己宽带在晚高峰 21:00 的真实连通为准**。把规则分流和备用订阅配好，剩下的时间专心做事就好。
`;
}

const publishedUrls = [];
let seqBase = pool.filter((x) => x.published).length;

for (const topic of picked) {
  seqBase += 1;
  const code = `WK-${String(seqBase).padStart(2, '0')}`;
  const outPath = path.join(GUIDES_DIR, `${topic.slug}.md`);

  const aiBody = await generateWithGemini(topic);
  const body = aiBody || buildHumanizedFallbackBody(topic);

  const category = topic.track === 'pitfall' ? '避坑与省钱指南' : '客户端与 AI 实操';
  const seoTitle = `${topic.title} | 梯子宝典`;
  const description = `围绕${topic.keywords.join('、')}整理的实战排查与配置指南，结合主流客户端调优、晚高峰验证与梯子宝典 6 家核录品牌选档建议。`;
  const directAnswer = `解决「${topic.keywords[0]}」的关键在于分层定位：先确认客户端处于规则分流模式并校准本机时间，再核对 TUN/DNS 与节点地区策略，最后结合晚高峰实测与合理套餐预算做主备搭配。`;

  const frontmatter = `---
title: "${topic.title}"
seoTitle: "${seoTitle}"
description: "${description}"
code: "${code}"
category: "${category}"
templateVariant: "guide"
directAnswer: "${directAnswer}"
keywords: ${JSON.stringify(topic.keywords)}
updatedAt: "${today}"
sourceNotice: "梯子宝典定时专栏更新内容，基于公开技术规范与核录套餐数据整理，未虚构未执行的独立测速数值。"
diagramType: "none"
faqs:
  - q: "按照本文排查后依然在晚高峰卡顿怎么办？"
    a: "请先在晚间 20:30–22:30 切换手机 5G 热点做对照测试，若换网后立刻恢复流畅，说明瓶颈在家庭宽带或路由器侧；若仍卡顿，建议切换至同订阅其他地区低负载节点或备用订阅。"
  - q: "新手预算有限，该如何参考本站 6 家品牌选档？"
    a: "轻量或备用优先看排名第 1 的光年梯（¥89/年每月50G，优惠码 GNT80）或第 2 的极连云（¥96/年每月60G，优惠码 JLY888）；偏好纯月付试水可从 15–18 元基础档起步。"
sources:
  - label: "梯子宝典编辑部技术实操与核录套餐数据库"
relatedLinks:
  - title: "机场推荐总指南"
    href: "/airport/recommend/"
    tag: "支柱"
  - title: "品牌档案库（6 家完整套餐与优惠码）"
    href: "/brands/"
    tag: "品牌库"
  - title: "故障诊断手册"
    href: "/troubleshooting/"
    tag: "排障"
---

`;

  fs.writeFileSync(outPath, frontmatter + body.trim() + '\n', 'utf8');
  topic.published = true;
  topic.publishedAt = today;
  const canonicalUrl = `${SITE_ORIGIN}/guides/${topic.slug}/`;
  publishedUrls.push(canonicalUrl);
  console.log(`[AUTO-PUBLISH] Published ${code} -> ${outPath} (${canonicalUrl})`);
}

fs.writeFileSync(POOL_PATH, JSON.stringify(pool, null, 2) + '\n', 'utf8');
fs.writeFileSync(URLS_OUT, publishedUrls.join('\n') + '\n', 'utf8');
console.log(`[AUTO-PUBLISH] Batch complete: ${publishedUrls.length} article(s) published.`);
