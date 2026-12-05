# 梯子宝典 TIZI BAODIAN (`https://tizibaodian.blog`)

**THE NETWORK FIELD GUIDE** — 基于 **Astro + TypeScript + 静态生成（SSG）+ Pagefind** 构建的中文网络知识、线路技术、代理协议、多平台客户端手册与动态机场品牌档案博客。

视觉体系采用独立原创的 **Swiss Editorial × Printed Field Guide** 设计语言（纸张白 `#F2EFE7` / 印刷黑 `#171717` / 朱砂红 `#C83B2D` / 强调橙 `#E36C36` / 暖灰 `#D4CDBF` / 石墨灰 `#77756E`）。

---

## 1. 环境安装与本地开发

**前置要求**：Node.js `>= 20`（推荐 22/24 LTS）、npm `>= 10`。

```bash
# 安装依赖
npm install

# 启动本地开发服务器（默认 http://localhost:4321）
npm run dev

# 类型与 Astro 静态检查
npm run check

# 完整构建（Astro SSG + Pagefind 全文搜索索引）
npm run build

# 本地预览生产构建结果（含 Pagefind 搜索）
npm run preview
```

### 一键质量验收命令

```bash
npm run audit:all
```

依次执行：TypeScript/Astro 检查 → 品牌数据与关键词 CSV 校验 → 正文完整性校验 → 生产构建与 Pagefind 索引 → 产物 SEO（Title 唯一性、H1 唯一性、Canonical、Sitemap、Robots、IndexNow 验证文件）验收。

---

## 2. 无限扩展机场品牌数据库维护说明

所有品牌数据统一位于 `src/data/brands/records/*.json`（单一数据源），通过 `src/data/brands/index.ts` 动态加载，**不设品牌数量上限**。

- 当前首批预留 6 个待配置草稿槽位：`brand-01.json` 至 `brand-06.json`（`status: "draft"`）。
- 草稿状态品牌不会生成公开详情页、不会进入 `sitemap-0.xml`、不会虚构任何价格或推广链接。
- **上线真实品牌步骤**：
  1. 编辑对应 `brand-01.json`（或新增任意 `my-brand.json`）；
  2. 填入核实后的 `brandName`、`slug`、`plans`、`monthlyPrice`、`routes`、`protocols`、`affiliateUrl`、`sourceRecords` 与 `verificationStatus`；
  3. 将 `"status"` 改为 `"published"`，并运行 `npm run audit:all` 校验后推送部署。

---

## 3. GitHub 仓库上传与持续集成

项目已内置 `.github/workflows/ci.yml`，每次推送至 `main` 分支或提交 PR 时将自动运行全套构建与 SEO 验收。

```bash
# 一键全量校验 + 自动非交互推送至 GitHub（防卡住超时保护）
npm run ship

# 或仅提交并推送当前改动
npm run push -- "feat: update content"
```

远程仓库已固定绑定为：`https://github.com/rayluna147-cmd/tizibaodian.blog.git`（分支：`main`）。

---

## 4. Cloudflare Pages 部署与域名绑定

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择刚刚推送的 `tizibaodian.blog` 仓库，按如下参数配置：
   - **Framework preset**: `Astro`
   - **Production branch**: `main`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version（环境变量）**: `NODE_VERSION = 22`
3. **Preview 分支自动 `noindex`**：本站已在 `src/utils/seo.ts` 中检测 `CF_PAGES_BRANCH`，所有非 `main` 分支的 Cloudflare Preview 预览域名会自动输出 `noindex, nofollow`，防止测试站点被搜索引擎错误收录。
4. **绑定正式域名与 HTTPS**：
   - 进入 Pages 项目的 **Custom domains** → 添加 `tizibaodian.blog`（并可按需设置 `www.tizibaodian.blog` 301 重定向至根域名）；
   - Cloudflare 自动签发免费 SSL/TLS 证书，建议在 SSL/TLS 中启用 **Full (strict)** 与 **Always Use HTTPS**。
5. **自定义 301 规则与安全响应头**：`public/_redirects` 与 `public/_headers` 会在构建时自动复制到 `dist/` 并被 Cloudflare Pages 原生识别。

---

## 5. 搜索引擎站长验证、Sitemap 与 Bing IndexNow

### Google Search Console
1. 打开 [Google Search Console](https://search.google.com/search-console) 添加资源 `https://tizibaodian.blog`（推荐 DNS TXT 域验证，在 Cloudflare DNS 添加 TXT 记录即可）。
2. 验证通过后，在 **Sitemaps** 中提交：`https://tizibaodian.blog/sitemap-index.xml`。

### Microsoft Bing Webmaster Tools（核心搜索市场重点）
1. 打开 [Bing Webmaster Tools](https://www.bing.com/webmasters) 添加站点 `https://tizibaodian.blog`（支持直接从 GSC 导入或 DNS CNAME/TXT 验证）。
2. 在 **Sitemaps** 中提交：`https://tizibaodian.blog/sitemap-index.xml`。

### Bing IndexNow 主动推送
项目已按官方规范在根目录生成密钥验证文件：`public/tizibaodian-indexnow-2026-8f4a9c2e1b7d.txt`（部署后访问 `https://tizibaodian.blog/tizibaodian-indexnow-2026-8f4a9c2e1b7d.txt` 应返回纯文本密钥）。

网站上线且确认验证文件公网可访问后，可执行以下命令推送更新 URL：

```bash
# 仅预览待提交 payload（不发起真实网络请求）
node scripts/indexnow/submit.mjs --dry-run --from-sitemap

# 正式向 IndexNow 推送全站最新 Sitemap URL
node scripts/indexnow/submit.mjs --from-sitemap

# 或仅推送单个新增/更新页面
node scripts/indexnow/submit.mjs https://tizibaodian.blog/airport/recommend/
```

> **重要区分**：IndexNow 接口返回 HTTP `200`/`202` 仅代表**提交成功/搜索引擎已接收通知**，并不等同于已完成抓取或正式收录；实际抓取与收录请以 Bing Webmaster Tools 后台数据为准。
