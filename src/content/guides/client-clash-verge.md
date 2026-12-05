---
title: "Clash Verge Rev 完整百科与配置教程：Tauri 桌面端、Service Mode 与 TUN 实战"
seoTitle: "Clash Verge Rev 教程与百科：下载安装、订阅导入与 TUN 模式设置 | 梯子宝典"
description: "全面介绍 Clash Verge Rev（基于 Mihomo 内核）的安装部署、机场订阅导入、Windows/macOS 服务模式（Service Mode）与 TUN 虚拟网卡配置及常见排障。"
code: "CL-02"
category: "客户端百科"
templateVariant: "client-manual"
directAnswer: "Clash Verge Rev 是目前 Windows、macOS 与 Linux 桌面端最推荐的开源 Clash 客户端。它基于 Rust + Tauri 2 构建，内存占用远低于旧版 Electron 客户端，内置活跃维护的 Mihomo (Clash.Meta) 内核，原生支持 SS2022、VLESS-REALITY、Trojan、Hysteria2 与 TUIC，并提供一键服务模式（Service Mode）与图形化 TUN 开关。"
keywords: ["Clash Verge机场", "Clash Verge Rev", "Clash Verge教程", "Clash Verge Windows", "Clash配置教程"]
updatedAt: "2026-12-05"
clientMeta:
  officialRepo: "https://github.com/clash-verge-rev/clash-verge-rev"
  maintenanceStatus: "活跃维护"
  platforms: ["Windows", "macOS", "Linux"]
  core: "Mihomo (Clash.Meta)"
  license: "GPL-3.0 开源免费"
faqs:
  - q: "Clash Verge 和 Clash Verge Rev 是什么关系？"
    a: "原 Clash Verge 仓库停更后，由社区核心维护者接手并在 `clash-verge-rev/clash-verge-rev` 仓库持续迭代，升级了 Tauri 2 架构并持续跟进最新 Mihomo 内核与安全修复。新用户请务必认准 Clash Verge Rev。"
  - q: "为什么开启 TUN 模式按钮是灰色的或提示权限不足？"
    a: "TUN 模式需要创建系统级虚拟网卡，因此必须先在【设置 → Clash 内核 / 服务模式】中点击安装并启用 Service Mode（系统服务模式），重启客户端后即可一键开关 TUN。"
  - q: "Windows 打开 Clash Verge Rev 出现白屏或者闪退怎么解决？"
    a: "Clash Verge Rev 基于 Tauri 框架，依赖系统自带的 Microsoft Edge WebView2 运行时。老旧精简版 Win10/Win11 若删掉了 WebView2，去微软官网重新装一个 Evergreen WebView2 Runtime 即可恢复正常。"
  - q: "每次更新机场订阅，我手动加的分流规则都会消失怎么办？"
    a: "不要直接编辑机场的原始订阅文件。请把自定义规则写进【订阅】页面的全局扩展覆写配置（Merge）或扩展脚本（Script）中，之后无论机场怎么自动更新节点，你的自定义规则都会永久叠加生效。"
sources:
  - label: "GitHub: clash-verge-rev/clash-verge-rev 官方文档与 Release"
relatedLinks:
  - title: "Clash Meta (Mihomo) 内核百科"
    href: "/clients/clash-meta/"
    tag: "内核"
  - title: "机场订阅链接安全使用指南"
    href: "/guides/subscription-guide/"
    tag: "订阅"
  - title: "Windows 平台完整配置专题"
    href: "/platform/windows/"
    tag: "Windows"
  - title: "macOS 平台完整配置专题"
    href: "/platform/mac/"
    tag: "macOS"
---

如果说 2023 年之前电脑端代理的绝对霸主是 Clash for Windows，那么到了今天，接过这面大旗、在桌面端装机量与口碑断层领先的开源客户端，毫无疑问是 **Clash Verge Rev**。

很多从老版 CFW 迁移过来的老玩家，第一次打开 Clash Verge Rev 最直观的感受只有两个字：**轻快**。以前基于 Electron 的旧客户端，后台什么都不干光界面就要吃掉三四百兆内存，老笔记本风扇偶尔还会跟着呼呼转；而 Clash Verge Rev 改用 **Rust + Tauri 2** 架构，直接复用操作系统自带的 WebView 渲染界面，安装包瘦身到十几二十兆，后台常驻内存轻盈得多。更关键的是，它原生内置活跃维护的 **Mihomo（原 Clash.Meta）内核**，把曾经让新手望而却步的服务模式、TUN 虚拟网卡、全局覆写脚本全部做成了点几下鼠标就能调通的图形化开关。

这篇文章不讲空洞的宣传语，直接按真实装机、日常使用、高阶覆写和排障救火的顺序，带你把 Clash Verge Rev 从头到尾吃透。

---

## 一、先认准正版身份：Clash Verge 与 Clash Verge Rev 的渊源及各平台下载指南

在动手装软件之前，有两个最容易踩坑的前置问题必须先交代清楚。

### 1. 为什么一定要认准 “Rev” 后缀？
早期的原版 `zzzgydi/clash-verge` 在 2023 年底伴随 Clash 生态风波归档停更。随后社区核心开发者接棒，创建了 **`clash-verge-rev/clash-verge-rev`** 仓库（Rev 即 Continuation/Revised 之意），不仅全面迁移到了更现代的 Tauri 2 框架，还持续同步最新版 Mihomo 内核、修复 Windows/macOS 系统代理与权限漏洞，并陆续加入了可视化 DNS 设置、系统代理守卫、多语言原生简体中文支持等实用功能。如果你在某个老博客里翻到不带 Rev 的旧版下载链接，千万别装，直接去 GitHub 官方仓库找 Clash Verge Rev。

### 2. 各操作系统安装包精确对应表
请务必仅从官方 GitHub Release 页面（`https://github.com/clash-verge-rev/clash-verge-rev/releases`）获取安装包，拒绝一切搜索引擎前排的“高速下载站”与来路不明的第三方打包版：

| 操作系统与芯片架构 | 推荐下载的文件后缀关键词 | 安装避坑提醒 |
| :--- | :--- | :--- |
| **Windows 10 / 11（64位主流电脑）** | `x64-setup.exe`（推荐）或 `x64_zh-CN.msi` | 普通台式机与绝大多数 Intel/AMD 笔记本全选 `x64`；优先选 `setup.exe`，安装时若杀软弹窗拦截服务组件，确认官方来源后放行 |
| **Windows ARM 设备（骁龙本）** | `arm64-setup.exe` | 仅限 Surface Pro ARM 版等高通芯片设备，普通电脑误下会无法运行 |
| **macOS（M1 / M2 / M3 / M4 芯片）** | `aarch64.dmg` | 苹果自研芯片务必选 `aarch64`；首次启动若提示“已损坏”，需执行终端移除隔离属性命令 |
| **macOS（老款 Intel 芯片）** | `x64.dmg` | 点击左上角苹果图标 → “关于本机”查看处理器型号确认 |
| **Linux（Ubuntu / Debian 系）** | `amd64.deb`（或 `arm64.deb`） | 终端执行 `sudo apt install ./Clash.Verge_*.deb` 可自动补全依赖 |
| **Linux（Fedora / RHEL / 通用）** | `x86_64.rpm` 或 `.AppImage` | AppImage 需先赋予可执行权限 `chmod +x`，部分发行版需装 `libfuse2` |

### 3. 两个安装期最容易卡住的细节
- **macOS 提示“应用已损坏，无法打开”**：这不是你下到了坏包，而是开源免费项目没有购买每年昂贵的 Apple Developer 签名证书，被 macOS 的 Gatekeeper 拦在了门外。把应用图标拖进 `Applications（应用程序）` 文件夹之后，打开系统自带的“终端（Terminal）”，完整粘贴下面这行命令并回车，输入开机密码（输入时屏幕不显示字符，盲打完回车即可）：
  `sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"`
  再次双击图标，就能正常弹出主界面。
- **Windows 便携模式（绿色免安装玩法）**：如果你想把 Clash Verge Rev 放进 U 盘随身带着走，或者习惯把所有配置数据留在软件同级目录方便重装系统备份，可以下载官方压缩包或解压后，在主程序同级目录下手动新建一个名为 **`.config`** 文件夹（具体以当前版本便携模式说明文档为准），程序便会把配置与日志全部写进当前目录，不再往 `C:\Users\你的用户名\AppData\Roaming` 里塞文件。不过日常家用电脑，依然更推荐标准安装版，配合 Service Mode 更省心。

---

## 二、5 分钟完成首次配置：从导入订阅到稳稳跑起来

软件装好打开后，界面左侧是一排非常清晰的导航栏：**代理（Proxies）、订阅（Profiles）、连接（Connections）、规则（Rules）、日志（Logs）、测试（Test）、设置（Settings）**。哪怕你是纯新手，顺着下面六个动作走一遍，五分钟内一定能顺畅上网。

### 第一步：复制正规机场的 Clash / Mihomo 订阅链接
登录你购买的机场后台，找到“一键导入 Clash”或者“复制订阅链接”。这里有个很关键的细节：**如果机场后台同时提供了“普通 Clash 订阅”和“Clash Meta / Mihomo 订阅”，请优先选后者！** 因为 Clash Verge Rev 内置的是 Mihomo 内核，选 Mihomo 格式才能把机场里的 VLESS-REALITY、Hysteria2、TUIC、SS2022 等新协议节点完整拉下来。另外，千万不要把带有你个人 Token 的订阅链接随手贴到陌生网页的“在线订阅转换工具”里，防止订阅凭证泄露被他人白嫖流量。

### 第二步：在【订阅】页面导入并设好自动更新
点开左侧 **【订阅（Profiles）】**，把刚才复制好的 URL 粘贴进顶部输入框，点击右侧的 **【导入】**。导入成功后，下方会出现一张带机场名称、已用/剩余流量进度条以及到期时间的卡片。
- **务必单击一下这张卡片**，看到边框亮起或出现激活标识，才算真正启用了这份配置；
- 右键点击卡片 → **【编辑信息】**，建议把“更新间隔（分钟）”设成 `720`（每 12 小时）或 `1440`（每天自动同步一次），这样机场增减节点或更换中转入口时，你不用每次手动点刷新。

### 第三步：核对【代理】模式与主力节点选择
点开左侧 **【代理（Proxies）】**，注意看页面顶部三个模式标签：**规则（Rule）**、**全局（Global）**、**直连（Direct）**。
- 日常使用 **99% 的时间都应该锁定在【规则（Rule）】模式**。这个模式下，微信、淘宝、B 站、网易云、网银、国服游戏全部走本地宽带直连，完全不经过机场服务器，既不掉速也不浪费一兆流量；只有访问海外网站、拉取 GitHub 代码、使用海外 AI 或看 Netflix/YouTube 时才走代理节点。
- 展开下方的“节点选择”或主力策略组，点一下右上角的闪电/测速小图标。这里提醒一句：**默认测速显示的数字是 HTTP 握手延迟（单位 ms），不是下载带宽**。如果某个节点显示 `Timeout`，说明当前不可用；优先挑绿色或黄色、且节点名称里倍率为 `x1`（或更低）的香港、台湾、日本、新加坡节点作为日常主力。如果需要用 ChatGPT、Claude 或看美区流媒体，记得往下翻，看看订阅里有没有单独拆出来的“AI 专用”或“流媒体”策略组，把那个组单独指向美国、新加坡或日本等非受限地区节点。

### 第四步：开启系统代理与“系统代理守卫”
点开左侧 **【设置（Settings）】**，在“系统设置”区域打开 **【系统代理（System Proxy）】** 开关。此时打开浏览器访问 Google 或 YouTube，应该已经能秒开了。

顺手强烈建议你把下面两个实用小开关一并调好：
- **系统代理守卫（System Proxy Guard）**：点开系统代理右侧的小齿轮，开启守卫功能。很多国内软件（比如部分网银助手、公司内网客户端、或者某些下载器）会在后台偷偷清空 Windows 的系统代理注册表，导致你突然上不了外网却查不出原因。开了守卫之后，Clash Verge Rev 会每隔几秒巡检一次，发现被篡改立刻自动拉回来。
- **开机自启 + 静默启动**：如果你每天开机都要用，把这两项打开，电脑重启后它会自动缩在右下角系统托盘（或 Mac 顶部菜单栏）默默工作，不会每次开机都弹一个大窗口糊你脸上。

### 第五步：微调默认端口，避免和老软件打架
Clash Verge Rev 默认的混合代理端口（同时支持 HTTP 和 SOCKS5）通常是 `7897`（老版 CFW 常用 `7890`）。如果你电脑里还装着其他代理工具、或者写自动化脚本习惯了旧端口，可以在 **【设置 → Clash 设置 → 端口设置】** 里改成自己顺手的数字，改完无需重启电脑立即生效。

### 第六步：核验国内直连是否真的生效
很多新手开完代理就不管了，结果月底一看流量刷刷见底。教大家一个 10 秒验证法：打开左侧 **【连接（Connections）】**，然后用浏览器随便打开一个国内视频站（比如 B 站）和一个海外网站（比如 YouTube），回到连接面板在搜索框里分别搜 `bilibili` 和 `youtube`。只要看到 `bilibili` 右侧链路显示 `DIRECT`，而 `youtube` 显示你选的海外节点名字，就说明分流完美跑通了。

---

## 三、重头戏：Service Mode（服务模式）与 TUN 虚拟网卡深度实战

只开系统代理，对只看网页的人来说已经够用了。但只要你开始干下面这些事，系统代理立刻就会露出短板：
- 在 Windows Terminal / PowerShell / macOS 终端里执行 `git clone`、`pip install`、`npm install`、`go get`、`docker pull` 全部卡死超时；
- 用 Cursor、VS Code 插件、Telegram 桌面端、Discord 语音或者 Steam/Epic 更新海外游戏时连不上服务器；
- 某些国产或海外桌面客户端压根不读取操作系统的 HTTP 代理设置。

这时候，就必须祭出 Clash Verge Rev 的王牌组合：**Service Mode（服务模式）+ TUN 模式（虚拟网卡）**。

### 1. 为什么必须先装 Service Mode？
在 Windows 和 macOS 上，创建一块虚拟网卡并改写操作系统底层路由表，属于极高危的系统特权操作，普通权限运行的软件根本没资格动。以前老版软件的做法是每次都要“以管理员身份右键启动主程序”，不仅每次开机都弹 UAC 确认框烦死人，还可能带来图形界面提权隐患。

Clash Verge Rev 采用的是更安全的**前后端权限分离架构**：你把界面程序以普通用户权限运行，同时在系统后台注册一个轻量级的常驻系统服务（Service Mode）。当你在界面上点开 TUN 开关时，前端只需通知后台服务去创建虚拟网卡并启动 Mihomo 内核。

### 2. 安装与验证 Service Mode 的正确步骤
1. 打开 **【设置（Settings）】**，找到 **【系统设置 → 服务模式（Service Mode）】** 旁边的齿轮或安装按钮；
2. 点击 **【安装（Install）】**，Windows 会弹出 UAC 权限确认框（macOS 会弹出输入管理员密码框），点击允许；
3. 安装完成后，旁边的小盾牌图标会变成绿色（显示已安装/激活状态），按提示重启一下 Clash Verge Rev；
4. 此时再回到【设置】页面，原本灰掉或者点不开的 **【虚拟网卡模式（TUN 模式）】** 开关就能丝滑打开了。

### 3. TUN 模式的四个进阶参数，调对了稳如磐石
点开 TUN 模式右侧的小齿轮，里面有几个参数非常值得花一分钟搞懂：
- **协议栈（Stack）**：常见有 `system`、`gvisor`、`mixed` 三种。
  - `system` 性能最好、吞吐最高，但在部分 Windows 11 网卡驱动下休眠唤醒后偶尔容易断流；
  - `gvisor` 兼容性极强，不过在高带宽满载下载时 CPU 占用稍高；
  - **`mixed`（混合栈）** 是目前的甜点推荐项：TCP 走系统栈保证速度，UDP 走 gvisor 保证游戏语音与 DNS 稳定，绝大多数电脑直接选 `mixed` 最省心。
- **自动配置路由（Auto Route）** 与 **严格路由（Strict Route）**：`Auto Route` 必须开启，否则流量根本不会往虚拟网卡里灌；`Strict Route` 开启后能有效防止 DNS 泄露和部分应用绕过 TUN，但如果你同时在用公司 VPN（如 Cisco AnyConnect、WireGuard 内网接入、Tailscale/ZeroTier 组网），开启严格路由可能会把公司内网顶掉，遇到内网不通时优先把 `Strict Route` 关掉测试。
- **DNS 劫持（DNS Hijack）**：保持默认的 `any:53`（部分版本已包含 `tcp://any:53`），确保所有不听话、硬编码了 `8.8.8.8` 或运营商 DNS 的软件查询请求都能被内核接管分流。
- **开启 TUN 后要不要关掉系统代理？** 建议**二选一**。开了 TUN 之后整机流量已经被底层虚拟网卡兜底接管，这时候关掉“系统代理”开关，既能避免浏览器走一遍本地代理再进内核的多余判断，也能消除部分软件弹出“检测到系统代理已开启”的兼容性警告。

---

## 四、把 Clash Verge Rev 玩成“定制神器”：全局扩展覆写（Merge）与脚本（Script）实战

前面反复强调过一个原则：**千万不要直接去改机场订阅的原始 YAML 文件**，因为只要机场更新一次节点，你的心血就会被一键覆盖。Clash Verge Rev 提供的 **覆写（Override）** 体系，就是为了彻底根治这个痛点。

在左侧 **【订阅（Profiles）】** 页面里，你会看到两类覆写入口：
- **全局扩展覆写配置（Global Merge）** 与 **全局扩展脚本（Global Script）**：对所有导入的机场订阅统一生效，最适合写你通用的个人规则（比如公司内网直连、AI 固定分流、通用 DNS 优化）。
- **单订阅覆写**：右键某张机场卡片 → 编辑规则/覆写，只针对那一家机场生效。

### 实战案例 1：用全局扩展覆写（Merge）追加个人规则（零代码门槛）
假设你在一家外企或互联网公司上班，每天要连公司内网域名 `*.mycorp.internal`（必须直连），同时又想强制把某个小众海外工具站 `example-ai.com` 走代理，还希望局域网 NAS（`192.168.50.10`）永远不绕路。

右键 **【订阅】** 页面里的 **全局扩展覆写配置（Merge）** → 编辑文件，写入类似下面这样干净的 YAML 片段（注意缩进用两个空格，不要用 Tab）：

```yaml
prepend-rules:
  # 公司内网与本地设备强制直连，优先级最高（插在机场规则最前面）
  - DOMAIN-SUFFIX,mycorp.internal,DIRECT
  - IP-CIDR,192.168.50.0/24,DIRECT,no-resolve
  # 强制指定某些容易漏掉的新域名走代理（策略组名称需与机场一致，或填你自己的组名）
  - DOMAIN-SUFFIX,example-ai.com,PROXY

prepend-dns:
  fake-ip-filter:
    - "+.mycorp.internal"
    - "+.lan"
    - "+.local"
```

注意看 `prepend-rules` 这个神奇字段！普通的 `rules` 写进去会把机场原规则整段替换掉，而 Clash Verge Rev 专属支持的 **`prepend-rules`** 会把你写的规则精准**插入到机场所有规则的最顶端**，享受最高匹配优先级；同理还有 `append-rules`（追加在末尾）。改完保存，点一下刷新，以后不管机场怎么更新节点，你的内网直连永远稳如泰山。

### 实战案例 2：用 JavaScript 扩展脚本（Script）自动过滤高倍率节点、聚合 AI 组并开启嗅探
如果你懂一点点基础的 JavaScript，**全局扩展脚本（Script）** 的威力更是无上限。它的本质是一个 `main(config, profileName)` 函数，在每次加载或更新机场订阅时，Clash Verge Rev 会把机场下发的整份配置解析成 JS 对象交给你加工一遍，再喂给 Mihomo 内核。

下面这段脚本是很多老玩家在用的经典模板，它一口气干了三件事：第一，自动在 `url-test` 自动测速组里踢掉节点名称中带有 `2x`、`3x`、`5x` 等高倍率标识的线路（保留在手动组里备用，防止挂着看视频流量莫名其妙蒸发）；第二，强制打开 Mihomo 的 `sniffer` 域名嗅探，解决 TUN 模式下部分软件直连 IP 导致规则失效的顽疾；第三，把你自定义的常用规则顶置到最前面。你可以直接右键【订阅】页面的 **全局扩展脚本** → 编辑，把类似逻辑贴进去按需微调：

```javascript
function main(config) {
  // 1. 强制开启域名嗅探，提升 TUN 模式下的分流准确度
  config.sniffer = {
    enable: true,
    "parse-pure-ip": true,
    sniff: {
      HTTP: { ports: [80, "8080-8880"], "override-destination": true },
      TLS: { ports: [443, 8443] },
      QUIC: { ports: [443, 8443] },
    },
    "skip-domain": ["Mijia Cloud", "+.push.apple.com"],
  };

  // 2. 自动测速组过滤高倍率节点（例如 2x / 3x / x2 / x3 / 倍率2）
  const highMultiplierReg = /(x[2-9]|[2-9]x|倍率\s*[2-9])/i;
  if (Array.isArray(config["proxy-groups"])) {
    config["proxy-groups"].forEach((group) => {
      if (group.type === "url-test" && Array.isArray(group.proxies)) {
        const filtered = group.proxies.filter((name) => !highMultiplierReg.test(name));
        // 避免过滤后数组为空导致内核报错，至少保留原列表
        if (filtered.length > 0) {
          group.proxies = filtered;
        }
      }
    });
  }

  // 3. 顶置自定义直连规则（优先于机场所有默认规则）
  const customRules = [
    "DOMAIN-SUFFIX,mycorp.internal,DIRECT",
    "IP-CIDR,192.168.50.0/24,DIRECT,no-resolve",
  ];
  config.rules = [...customRules, ...(config.rules || [])];

  return config;
}
```

写完保存之后，有个非常实用的排错习惯一定要养成：**改完 Merge 或 Script，立刻右键当前激活的机场订阅卡片，点击【运行时配置（Runtime Config）】查看最终生成的完整 YAML**。如果脚本语法有误（比如漏了个括号或者逗号），Clash Verge Rev 会在右下角弹出具体的 JS 报错行号，且会自动回退保底，不会把你的原始订阅搞坏。确认运行时配置里已经出现了你想要的结果，才算大功告成。

---

## 五、进阶实战：WebDAV 多设备配置同步、开发者终端优雅代理与流量控费技巧

把基础功能和覆写玩顺手之后，真正能让 Clash Verge Rev 成为“生产力外挂”的，还有下面这三套很多新手根本没点开过的进阶玩法。

### 1. 用内置 WebDAV 实现“家里电脑 + 公司电脑”配置无缝同步
不少上班族手里同时有公司 Windows 台式机和家里 MacBook，以前每次在公司电脑上新添了一条内网直连规则、或者换了一家新机场订阅、改了 JS 覆写脚本，晚上回家还得用微信文件传输助手把配置文件发一遍，烦不胜烦。

Clash Verge Rev 在 **【设置 → 备份与恢复（WebDAV）】** 里原生内置了云端同步功能。你不需要自己搭服务器，随便找一个支持 WebDAV 协议的网盘（比如国内的坚果云免费版，或者家里 NAS 自带的 WebDAV 服务），在坚果云后台生成一个专属应用密码，把 WebDAV 地址、账号和应用密码填进 Clash Verge Rev：
- 在公司电脑调好所有订阅卡片、全局 Merge 覆写、JS 扩展脚本和 TUN 参数后，点一下 **【立即备份】**，它会把整套配置打包成带时间戳的压缩包传到云端；
- 晚上回到家打开 MacBook 上的 Clash Verge Rev，同样填好 WebDAV 信息，点一下 **【恢复】**，两秒钟之内，所有订阅、规则覆写和偏好设置原封不动同步到位。以后哪怕重装系统或者换新电脑，再也不用从零重新折腾半小时了。

### 2. 开发者专属：不开 TUN 也能让 Git / SSH / npm / Docker 丝滑走代理
虽然 TUN 模式能一刀切接管所有命令行流量，但有些开发者在公司电脑上不允许装系统服务，或者同时开着公司内网 VPN 怕 TUN 路由打架。这时候，利用 Clash Verge Rev 的本地混合端口（默认 `7897`），给常用开发工具做精准定向代理反而更干净利落：
- **Git（仅代理 GitHub，不影响公司内网 GitLab）**：千万别配全局 `http.proxy` 把内网仓库也搞挂了，正确姿势是只针对 `github.com` 生效：
  `git config --global http.https://github.com.proxy http://127.0.0.1:7897`
  这样拉取公司内网代码依然飞快直连，拉 GitHub 开源仓库则瞬间走 Clash 加速。
- **Git SSH（走 22 端口被墙或极慢时）**：在 `~/.ssh/config` 中为 `github.com` 指定 `ProxyCommand` 通过本地 SOCKS5/HTTP 端口转发，或者直接切到 GitHub 官方支持的 443 端口 SSH（`ssh.github.com`）再配合 Clash 代理，推大仓库再也不会卡在 `Connecting to github.com` 半天没反应。
- **终端一键临时开关**：在 macOS/Linux 的 `~/.zshrc` 里加两行快捷别名——`alias proxy="export http_proxy=http://127.0.0.1:7897 https_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897"` 和 `alias unproxy="unset http_proxy https_proxy all_proxy"`。平时终端完全直连，需要 `curl`、`pip`、`brew`、`claude-code` 或 `go get` 拉海外包时，敲一个 `proxy` 回车，当前窗口立刻起飞，干完活敲 `unproxy` 恢复原样，干净得像没发生过一样。
- **Docker Desktop / WSL2**：Windows 下跑 WSL2（Ubuntu 子系统）的程序员经常抱怨“宿主机 Clash 开着，WSL 里却连不上外网”。其实新版 Windows 11 的 WSL2 已经支持 **镜像网络模式（`networkingMode=mirrored`）**，在用户目录的 `.wslconfig` 里加上 `networkingMode=mirrored` 和 `autoProxy=true`，WSL2 就能直接共享宿主机 Clash Verge Rev 的网络和代理端口，彻底告别当年查宿主机虚拟网卡 IP 和关防火墙的噩梦。

### 3. 流量控费与“测试（Test）”面板的正确打开方式
很多用户买完 100G 或 200G 套餐，总觉得月底流量莫名其妙蒸发得特别快。其实打开 Clash Verge Rev 的 **【连接（Connections）】** 面板，点击表头的“下载（Download）”按流量从大到小排个序，一眼就能抓出“流量内鬼”：
- **常见内鬼一：网盘与游戏下载器误走代理**。比如 Steam 下载区选了海外、OneDrive / iCloud 后台悄悄同步几十个 G 的高清照片和视频、或者 BT/PT 软件挂在后台做种，一旦开着全局模式或者规则没覆盖到 CDN 域名，一晚上就能烧干半个月套餐。发现大流量非必要进程，直接把对应域名或进程名写进覆写 `DIRECT` 直连。
- **常见内鬼二：没注意节点倍率**。前面提到的 `x2`、`x3` 专线节点，看两小时 4K HDR 电影可能直接扣掉 30G–40G 套餐额度。日常刷长视频和下载大文件，务必认准 `x1` 甚至 `x0.5` 倍率节点。
- **善用左侧【测试（Test）】面板**：Clash Verge Rev 专门提供了一个独立的快捷测试页，内置了 Google、YouTube、GitHub、ChatGPT、Netflix 等常用站点的连通性卡片，你还可以自己加卡片（比如 Claude、Cursor API、Twitter）。每次换了新节点，不用切回浏览器一个个开标签页刷新，直接在测试页点一下，两秒钟就能看清当前节点能不能直通目标服务、延迟大概在什么量级。

---

## 六、被很多人忽略的 4 个宝藏功能：让一台电脑造福全家设备

Clash Verge Rev 藏在角落里的几个小功能，用熟了能帮你省掉买软路由的钱。

### 1. 局域网共享（Allow LAN）：让 Switch、PS5、Apple TV 蹭电脑代理
家里没有软路由，但晚上想用任天堂 Switch 下个游戏补丁，或者想让客厅的电视盒子连上外网看个球赛怎么办？
1. 在 Clash Verge Rev 的 **【设置 → Clash 设置】** 中，打开 **【允许局域网连接（Allow LAN）】**；
2. 鼠标悬停或点击“端口设置”旁边查看电脑当前的局域网 IP（比如 `192.168.1.108`）以及混合端口（比如 `7897`）；
3. 确认 Windows 防火墙允许 Clash Verge / Mihomo 通过专用网络；
4. 在你的 Switch / PS5 / 手机 / iPad 的 Wi-Fi 设置里，把 HTTP 代理设为“手动”，服务器填 `192.168.1.108`，端口填 `7897`，保存即刻畅连！完全不用在游戏机上折腾任何插件。

### 2. UWP 回环豁免（Windows 专属救星）
用 Windows 10/11 的朋友大概率遇到过一种怪事：浏览器上外网飞快，但打开微软应用商店（Microsoft Store）、OneNote、Xbox 应用、或者微软自带的天气/邮件，全部提示“无法连接到网络”。这是因为 Windows 的 UWP 沙盒机制默认禁止应用访问本地回环地址（`127.0.0.1`），导致它们根本连不上 Clash 的本地代理端口。
- **一键解法**：在 Clash Verge Rev 左侧进入 **【设置 → 杂项 / Windows 设置】**，找到 **【UWP 工具（Open UWP Tool）】**，点开后勾选你需要的微软应用（或直接点全选），点击 `Save Changes`，微软商店和 Xbox 客户端立刻满血复活。

### 3. 内核自由切换：Mihomo Release vs Alpha
在 **【设置 → Clash 设置 → Clash 内核】** 中，你可以直观看到当前跑的是哪一版 Mihomo。
- 日常稳定办公请老老实实选 **Mihomo（正式版 Release）**，经过充分测试，极少出幺蛾子；
- 如果你用的机场刚上了极前沿的新协议特性（例如最新版 AnyTLS 或某些刚合入主线的传输参数），正式版还没发版时，可以一键切到 **Mihomo Alpha** 尝鲜，点一下即可无缝重启内核，比手动替换二进制文件舒服十倍。

### 4. 连接（Connections）与日志（Logs）面板：排障时的“透视镜”
遇到某个网页打不开、或者某项服务报错地区限制，别盲目重启电脑，直接点开左侧 **【连接（Connections）】**：
- 顶部搜索框输入目标域名关键词（比如 `claude`、`github`、`netflix`）；
- 看看该请求**到底有没有经过 Clash**（如果列表里完全搜不到，说明软件没走代理，去开 TUN）；
- 如果搜到了，看它命中的是哪一条 **规则（Rule）**、最终走的是哪个 **节点链路（Chain）**、上下行字节数是不是卡在 `0 B` 不动。配合 **【日志（Logs）】** 切换为 `Info` 或 `Warning` 级别，90% 的疑难杂症三分钟就能定位到病根。

---

## 七、搭配什么机场订阅最顺手？6 家核录品牌实战组合建议

Clash Verge Rev 本身是免费开源的“空壳 + 发动机”，日常体验好不好，最终还是看装进去的机场订阅稳不稳、单价合不合适。因为 Clash Verge Rev 支持在【订阅】页同时存放多张订阅卡片，一键点击就能秒切，我们非常建议大家根据自己的月流量消耗，从本站核录的 6 家排名品牌中挑选主力，必要时再配一张轻度备用源。

先核对一遍 6 家官方核录品牌的原价档位与优惠码（以下外链均含推广标识，决策前也可先点开站内品牌档案与测评页）：

| 排名 | 品牌 | 档案与测评 | 核录原价主力套餐 | 专属优惠码 | 直达官网（含推广标识） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **#1** | **光年梯** | [档案](/brands/guangnianti/) · [测评](/reviews/guangnianti-review/) | **限时年付 ¥89/年（每月 50G，首推）**；基础 ¥18/月 120G；晋级 ¥34/月 220G；专业 ¥68/月 450G；至尊 ¥130/月 | `GNT80` | [前往光年梯](https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY) |
| **#2** | **极连云** | [档案](/brands/jilianyun/) · [测评](/reviews/jilianyun-review/) | **限时年付 ¥96/年（每月 60G，首推）**；基础 ¥18/月 100G；进阶 ¥32/月 200G；旗舰 ¥60/月 500G；尊享 ¥122/月 1T；**不限时 ¥399/600G** | `JLY888` | [前往极连云](https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW) |
| **#3** | **快狸** | [档案](/brands/kuaili/) · [测评](/reviews/kuaili-review/) | 基础 ¥15/月 50G；小狸 ¥22/月 100G；**灵狸 ¥35/月 250G**；夜狸 ¥95/月 500G；天狸 ¥180/月 1T | `kl888` | [前往快狸](https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY) |
| **#4** | **速界** | [档案](/brands/sujie/) · [测评](/reviews/sujie-review/) | 基础 ¥15/月 50G；**极速版 ¥25/月 130G**；超速版 ¥50/月 260G；光速版 ¥99/月 550G；跃迁版 ¥200/月 1T | `sujie888` | [前往速界](https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w) |
| **#5** | **边缘节点** | [档案](/brands/bianyuan/) · [测评](/reviews/bianyuan-review/) | 基础套餐 ¥25/月 100G（其余高阶档位以官网实时页为准） | `xk808` | [前往边缘节点](https://wep.edgenovaaff.com/#/?code=4wmwcLDL) |
| **#6** | **可信云** | [档案](/brands/kexinyun/) · [测评](/reviews/kexinyun-review/) | 月付小包 ¥15/月 60G；基础版 ¥25/月 150G；标准版 ¥50/月 300G；专业版 ¥100/月 600G；**旗舰版 ¥200/月 1.2T** | `kxy80` | [前往可信云](https://everett7623.kosingaff.com//#/?code=4PQnpXx6) |

针对电脑端 Clash Verge Rev 用户的常见画像，给四套直接落地的搭配方案：

1. **写代码 + 查资料 + 用 AI 的极简省钱党**：电脑上开好规则模式（保证国内流量全直连），一个月真实消耗很难超过 50G。直接入排名第一的 **光年梯 ¥89/年（每月 50G）**（叠 `GNT80`），月均不到 7.5 元；或者选排名第二的 **极连云 ¥96/年（每月 60G）**（叠 `JLY888`），多 10G 缓冲余量。
2. **刚上手想按月灵活试水的新手**：不想一上来绑年付，优先看 **光年梯** 基础套餐（¥18/月 120G，同价位流量给得最足），或者用 **快狸**（¥15/月 50G，`kl888`）、**速界**（¥15/月 50G，`sujie888`）、**可信云**（¥15/月 60G，`kxy80`）的 15 元档先跑一个月看自家宽带契合度。
3. **每天刷 4K、跑云端开发的中重度月付党**：30–40 元区间里，**快狸灵狸套餐 ¥35/月 250G**（原价折合约 0.14 元/GB，叠 `kl888`）和 **极连云进阶 ¥32/月 200G**（叠 `JLY888`）都是极稳的主力；25 元档则推荐 **可信云基础版 ¥25/月 150G** 或 **速界极速版 ¥25/月 130G**；预算更宽裕、想体验中端定位的读者可配合 `xk808` 试水 **边缘节点（¥25/月 100G）**。
4. **电脑长期开 TUN 跑大流量 + 绝不断网容灾党**：主力选 **极连云旗舰 ¥60/月 500G / 尊享 ¥122/月 1T** 或 **可信云旗舰版 ¥200/月 1.2T**（6 家中最高月付流量上限），同时在 Clash Verge Rev 里再存一张备用卡片——比如 **极连云不限时套餐 ¥399/600G（用完为止）** 或 **光年梯 ¥89/年小包**。平时主力全速跑，遇到临时维护或晚高峰波动，点一下备用卡片两秒切换，完全不耽误手头工作。

---

## 八、Clash Verge Rev 8 个专属高频故障速查表

真遇到问题别慌，按下面这张清单逐项排查，绝大部分都能自己三分钟搞定：

1. **Windows 双击图标后出现纯白窗口或直接闪退**：
   Clash Verge Rev 依赖系统级的 **Microsoft Edge WebView2 Runtime**。很多精简版 Win10/Win11 或禁用过 Edge 的电脑把它删干净了。去微软官网搜“WebView2 Runtime”下载独立安装包（Evergreen Standalone Installer）装好再开，立刻恢复。
2. **安装 Service Mode 报错或装完小盾牌依然是灰色**：
   八成是被电脑里的 360、火绒、卡巴斯基或旧版 Clash for Windows 残留的服务拦住了。先检查任务管理器和“服务（`services.msc`）”里有没有残留的 `Clash Core Service`，把旧软件彻底卸载干净，把 Clash Verge Rev 安装目录加入杀软白名单，再以管理员权限重新点一次安装服务。
3. **开启 TUN 模式后，外网通了，但家里 NAS、局域网共享文件夹或公司内网连不上**：
   打开全局扩展覆写，把你家路由器网段（例如 `192.168.1.0/24`、`192.168.50.0/24`）和内网域名加进 `prepend-rules` 设为 `DIRECT`，并同时加进 `fake-ip-filter`；若仍不通，去 TUN 设置里把 `strict-route` 关掉测试。
4. **导入订阅提示 `tls: failed to verify certificate` 或 `connection reset`**：
   先核对电脑系统时间是否准确（误差超过一分钟必报错）；其次检查是否处于被劫持证书的公司内网或校园网认证状态；如果只是订阅域名在本地被污染，切手机热点导入，或勾选导入弹窗里的“使用系统代理（在已有其他代理时）”。
5. **macOS 下每次退出软件后，浏览器就彻底打不开任何网页（连百度都打不开）**：
   说明异常退出（比如强制杀进程或直接关机）导致系统网络偏好设置里的 HTTP/HTTPS 代理勾选没被清理干净。打开 macOS【系统设置 → 网络 → 当前 Wi-Fi 详细信息 → 代理】，把里面残留的 `127.0.0.1:7897` 网页代理与安全网页代理全部手动关掉保存即可恢复。
6. **在代理面板里看到节点全是红字 `Timeout`，但换到全局模式或者关掉规则就能通**：
   检查“测速地址（Test URL）”。部分地区对默认的 Google 测试链接有干扰，在【设置 → Clash 设置】里把默认测速 URL 换为 `http://www.gstatic.com/generate_204` 或 `http://cp.cloudflare.com/generate_204` 再重新测速。
7. **Windows 电脑从睡眠/合盖唤醒后，代理图标亮着却断网**：
   打开“系统代理守卫”，如果开着 TUN 模式，把协议栈切到 `mixed`，或者在唤醒后双击托盘图标重启一下内核（Verge Rev 在托盘右键菜单里提供了一键“重启内核”入口，一秒搞定，不用整个软件退出重开）。
8. **开启 TUN 后打游戏延迟变高或语音软件断断续续**：
   游戏客户端和语音通常走大量 UDP 小包。首先确认你的机场节点本身支持 UDP 转发（在节点配置里有 `udp: true`）；其次，如果是打国服游戏（LOL、瓦罗兰特国服、绝地求生亚服加速等），千万不要让游戏流量进海外代理，确保游戏进程或国内网段走直连，或者打国服游戏时顺手关掉 TUN 切回系统代理。

### 额外补充：Windows / macOS / Linux 三端差异化避坑备忘
虽然 Clash Verge Rev 在三大桌面平台长得几乎一模一样，但底层操作系统的脾气完全不同，实战里有三处细节经常让人卡壳：
- **Windows 11 笔记本多网卡切换**：不少用户白天在公司插着 Type-C 扩展坞走有线网，晚上拔线回家切 Wi-Fi，再偶尔连一下手机 USB 共享热点。网卡频繁增减时，如果 TUN 的路由表没跟着刷新，就会出现“Wi-Fi 图标显示已连接，网页却打不开”的假死。养成习惯，换完网络环境若发现卡死，直接右键右下角托盘图标点“重启内核”，一秒重建路由表，比反复插拔网线管用得多。
- **macOS 苹果芯片下的系统代理与 iCloud / 隔空投送（AirDrop）**：在 Mac 上开启 TUN 虚拟网卡后，部分老版本配置如果没有把苹果局域网多播与 `*.local`、`*.icloud.com` 放进直连与 `fake-ip-filter`，偶尔会出现 AirDrop 搜不到旁边 iPhone、或者通用剪贴板延迟变高的情况。把苹果本地服务和 `+.push.apple.com` 加入 `skip-domain` 和直连清单后，苹果全家桶联动立刻恢复丝滑。另外，Mac 盒盖休眠再打开后，若系统代理开关亮着但网页转圈，关闭再重开一次系统代理开关即可。
- **Linux 桌面发行版（Ubuntu / Arch / Fedora）**：Linux 下如果不安装 Service Mode 而直接以普通用户运行 AppImage 或 `.deb` 包，打开 TUN 开关往往会因为缺少 `CAP_NET_ADMIN` 权限而默默失败。除了直接点击界面内的服务安装外，熟悉终端的 Linux 玩家也可以给内置的 `mihomo` 二进制手动赋予网络管理能力，或者干脆通过系统 `systemd` 托管服务运行，既省去了每次输 `sudo` 密码的麻烦，也能避免桌面环境注销时断连。

---

## 九、桌面端同类替代软件怎么选？横向一表看清

Clash Verge Rev 虽然综合表现最稳，但桌面端开源圈选择很多，每个人胃口不同。把当前最活跃的几款桌面端拉出来横评一下：

| 客户端名称 | 底层架构与内核 | 核心强项 | 相对短板 | 更适合谁 |
| :--- | :--- | :--- | :--- | :--- |
| **Clash Verge Rev** | Rust + Tauri 2 · Mihomo | **内存极省、社区最大、覆写体系完善、更新极快** | 依赖系统 WebView2（老精简版 Win10 需补装） | **绝大多数 Windows/Mac/Linux 用户的首选** |
| **Clash Party（原 Mihomo Party）** | Electron · Mihomo | 图形化配置项极其丰富，内置 Sub-Store 与可视化 DNS/覆写面板 | Electron 内存占用高于 Tauri | 习惯 CFW 交互风格、喜欢全图形化调参的玩家 |
| **FlClash** | Flutter · Mihomo | 一套漂亮清爽的 UI 通吃 Win/Mac/Linux/Android | 极复杂覆写脚本与深度定制能力略精简 | 追求高颜值、电脑+安卓统一手感的轻量用户 |
| **v2rayN** | .NET / Avalonia · 多内核（Xray/sing-box/Mihomo） | 单节点精细管理、自建 VPS 调试、多内核一键切换 | 复杂 YAML 策略组可视化不如 Clash 系直观 | 自建节点玩家、习惯传统列表式管理的极客 |
| **Stash for macOS** | 原生 Swift · 自研引擎 | 苹果原生质感天花板，iCloud 与 iPhone 版 Stash 无缝同步配置 | 仅限 macOS，且为付费买断制 | 苹果全家桶用户、愿意为原生质感买单的果粉 |

如果你还在犹豫电脑上装哪一个，记住一句大实话：**闭眼先装 Clash Verge Rev**。它是目前中文社区排障教程最全、机场原生适配最丝滑、且对老旧电脑最友好的桌面端方案。把服务模式、规则分流和一套全局覆写配顺手之后，它就能安安静静躲在托盘里，稳稳陪你跑上好几年。

最后给刚从旧客户端转过来的朋友留三条省心习惯：第一，软件更新时优先在 GitHub Releases 页面看一眼更新日志，别在赶项目或开重要会议前五分钟顺手升级主版本，等社区跑过三五天没大坑再升更稳；第二，每逢机场大促换套餐或者新增备用机场时，善用内置的 WebDAV 备份随手存一版快照，哪怕哪天手抖改坏了覆写脚本也能一键回滚；第三，如果电脑装了多套代理软件做对比测试，切记同一时间只保留一个客户端开启系统代理或 TUN，避免本地端口和虚拟网卡路由互相抢权导致整机断网。把这三条守住，你在桌面端的代理体验基本就能告别折腾。
