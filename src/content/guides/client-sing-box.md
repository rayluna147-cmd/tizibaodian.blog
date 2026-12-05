---
title: "sing-box 官方客户端全平台手册：SFI / SFM / SFA / SFW 与 Linux 实战"
seoTitle: "sing-box 客户端教程：iOS/macOS/Android/Windows/Linux 全平台配置指南 | 梯子宝典"
description: "系统介绍 SagerNet 官方 sing-box 客户端家族（SFI/SFM/SFA/SFW）及 Linux systemd 部署方法，解析 JSON 订阅结构、.srs 规则集、跨平台一致体验与主流机场搭配。"
code: "CL-10"
category: "客户端百科"
templateVariant: "client-manual"
directAnswer: "sing-box 客户端是由 SagerNet 官方维护的全平台开源客户端矩阵，包括 iOS 版（SFI）、macOS 版（SFM）、Android 版（SFA）、Windows/Linux 客户端与命令行内核。它以严格的 JSON 配置规范和超轻量 .srs 二进制规则集为核心，全端原生支持 SS2022、VLESS-REALITY、Trojan、Hysteria2、TUIC 与 WireGuard，是跨平台极客、多设备开发者与 Linux 用户的理想选择。"
keywords: ["sing-box客户端", "sing-box Linux", "SFI", "SFA", "sing-box配置教程"]
updatedAt: "2026-12-05"
clientMeta:
  officialRepo: "https://github.com/SagerNet/sing-box"
  maintenanceStatus: "活跃维护"
  platforms: ["Windows", "macOS", "Android", "iOS", "Linux"]
  core: "sing-box"
  license: "GPL-3.0 开源免费"
faqs:
  - q: "为什么把机场的普通 Clash 订阅链接直接粘贴到 sing-box 会报错？"
    a: "sing-box 仅原生解析标准 sing-box JSON 配置文件，不直接读取 Clash YAML。请先在机场后台寻找专门的 sing-box 订阅链接；如果机场暂未提供，建议使用 Clash Verge Rev、Stash 或 v2rayN，不要把订阅链接粘贴给陌生在线转换网站。"
  - q: "iOS 端的 sing-box (SFI) 真的完全免费开源吗？和 Shadowrocket 比怎么样？"
    a: "是的，SFI 在外区 App Store 完全免费开源无内购，且原生支持全协议和极低内存占用；但它的短板是只认 sing-box JSON 配置、不提供小白一键扫码即连与可视化节点编辑，更适合机场已原生下发 sing-box 订阅或自己熟悉 JSON 模板的进阶用户。"
  - q: "升级新版 sing-box 后，以前能跑的 config.json 突然启动报错怎么办？"
    a: "sing-box 迭代非常果断，新版本会彻底移除旧版标记为 deprecated 的废弃字段（例如老式的内置 geoip/geosite 已全面转向 rule_set 二进制规则集，部分路由拦截动作也已迁移至 route.rules 的 action 字段）。请用 sing-box check 命令查看具体行号报错并对照官方迁移指南更新配置。"
sources:
  - label: "SagerNet sing-box 官方文档与客户端发布页"
relatedLinks:
  - title: "sing-box 协议与通用内核百科"
    href: "/protocol/sing-box/"
    tag: "内核"
  - title: "Linux 平台完整配置专题"
    href: "/platform/linux/"
    tag: "Linux"
  - title: "全部客户端横向索引"
    href: "/clients/"
    tag: "总览"
---

如果你在圈子里混得够久，一定见过前些年那种让人头疼的“平台割裂”：Windows 上装一个 v2rayN、Mac 上折腾 Clash Verge、iPhone 上花钱买 Shadowrocket 或圈 X、安卓手机装 v2rayNG、公司里的 Ubuntu 开发机还得另找一套脚本跑透明代理——五台设备五套客户端、五种订阅格式、五份互不兼容的分流规则，哪天想给公司新域名加一条直连，得把五台设备挨个改一遍。

由 SagerNet 团队打造的 **sing-box**，就是冲着终结这种割裂而生的“新一代通用代理平台”。它不是哪家小作坊套壳的图形工具，而是一套从底层网络协议栈、DNS 分流引擎到全平台官方图形客户端（iOS/macOS/Android/Windows/Linux）全部统一规格的开源工程。用一句开发者圈子里常说的话来形容：**一套严格的 JSON 配置文件，写好之后原封不动丢给 iPhone、Mac、安卓手机和 Linux 服务器，五端跑出来的路由逻辑和协议表现严丝合缝、完全一致。**

当然，咱也先把丑话说在前头：sing-box 绝对不是那种“啥都不懂、点两下就能闭眼起飞”的纯小白保姆软件。它的 JSON 规范极其严格，版本迭代清理旧字段毫不手软，而且目前并非所有机场后台都原生提供 sing-box 订阅。可一旦你跨过最初半小时的认知门槛，它在内存控制、协议覆盖面、iOS 零元开源以及 Linux 服务器级稳定性上的回报，真的会让所有折腾过代理的老玩家直呼痛快。

这篇全平台实战手册会带你摸清 sing-box 官方家族的完整版图、拆解现代 JSON 配置骨架与 `.srs` 二进制规则集、演示移动端与 Linux `systemd` 部署排障，并结合本站 6 家核录品牌讲清楚如何安全、省钱地把这套全端体系落到日常使用中。

---

## 一、为什么极客和开发者纷纷转向 sing-box？三大底层革新

在 Xray-core 和 Mihomo（Clash Meta）已经非常成熟的今天，sing-box 凭什么能在短短几年内成为新世代的事实标准？靠的不是界面好看，而是实打实解决了老架构的三个老大难问题。

### 1. 极致克制的内存占用：专治 iOS 端 OOM 闪退

玩过 iOS 代理工具的人，多半踩过苹果 `Network Extension` 内存红线的坑。早年系统卡死 15MB 内存上限，新版放宽到 50MB 左右，但老牌内核一旦加载庞大的 `geosite.dat` 和 `geoip.dat` 规则库，动辄吃掉二三十 MB 内存，锁屏一会儿就被 iOS 系统无情强杀断网。

sing-box 从设计第一天起就把轻量化刻进了骨子里，配合它独创的 **`.srs`（sing-box rule-set）二进制规则集**，把原本需要完整载入内存解析的庞大文本/protobuf 规则压缩成极小、极快、按需索引的二进制格式。实测同样一套包含国内外分流、广告拦截与常见海外服务的规则，sing-box 在 iPhone（SFI）上的常驻内存往往只有传统方案的一小半，稳得让人几乎忘记它还开在后台。

### 2. 全协议一等公民：不再为“换个新协议就换软件”折腾

以前跑 VLESS-REALITY 得找 Xray 系客户端，想尝鲜 Hysteria2 或 TUIC v5 弱网加速又得换另一套工具，想连公司内网 WireGuard 还得再装一个客户端。而在 sing-box 里，几乎所有现代主流代理与组网协议都是原汁原味的一等公民：
- **成熟稳定梯队**：Shadowsocks（含最新 SS2022）、Trojan、VMess、HTTP/SOCKS5；
- **抗干扰与高速新锐梯队**：VLESS（含 XTLS-Vision、REALITY）、Hysteria2、TUIC v5、AnyTLS；
- **组网与隧道梯队**：WireGuard、SSH、Tailscale、ShadowTLS。

哪怕你同一份配置里既挂着机场的 Trojan 节点、又混着自己 VPS 搭的 Hysteria2 和 VLESS-REALITY，甚至再加一条连回家里 NAS 的 WireGuard 隧道，sing-box 都能在一个进程里把它们无缝编排进同一套路由表里。

### 3. 全平台官方开源客户端矩阵（尤其 iOS 免费无内购）

以前苹果用户想在 iPhone 上体面地用代理，绕不开外区付费买 Shadowrocket（$2.99）、Stash（$3.99）或 Quantumult X（$7.99）。SagerNet 官方直接把 **sing-box for iOS (SFI)** 以完全开源、免费无内购的姿态上架了海外区 App Store——只要你有一个免费注册的美区/港区 Apple ID，一分钱不用花就能用上原生 SwiftUI 打造、性能顶级的全协议客户端。

---

## 二、全平台官方客户端矩阵与获取渠道一览

sing-box 官方在不同系统下有清晰的命名习惯，下载前先认准各自的正牌身份：

| 操作系统 | 官方客户端名称与简称 | 正规获取渠道 | 核心特性与适用人群 |
| :--- | :--- | :--- | :--- |
| **iOS / iPadOS / tvOS** | **sing-box (SFI)** | 海外区 App Store（免费开源） | 极低内存占用、无广告无内购、原生全协议、支持 iCloud 同步 |
| **macOS** | **sing-box (SFM)** | 海外区 App Store / GitHub Release | 原生 SwiftUI 界面 + 系统级 TUN，完美接管终端与全系统流量 |
| **Android** | **sing-box (SFA)** | GitHub Release / F-Droid / Google Play | 原生 Material You 风格、支持分应用代理（Per-App）、极度省电 |
| **Linux / 软路由 / 服务器** | **sing-box CLI** | 官方 APT/RPM 仓库 / GitHub Binary | 配合 `systemd` 跑 TUN 或 TProxy 透明代理，开发机与运维神器 |
| **Windows** | **v2rayN 集成 / GUI.for.SingBox / CLI** | GitHub Release | 官方更偏重内核与苹果/安卓端；Windows 桌面党最顺手的姿势是通过 [v2rayN](/clients/v2rayn/) 或开源 GUI 调用官方 sing-box 内核 |

提醒一句安全红线：在手机商店或 GitHub 搜索下载时，务必核对开发者为 **SagerNet**（官方仓库 `https://github.com/SagerNet/sing-box`）。安卓端同样在 GitHub Release 里选 `arm64-v8a`（现代主流手机）或 `universal` 通用包，切勿去国内来路不明的第三方网盘或百度搜索页下载魔改版。

---

## 三、拆解现代 sing-box JSON 配置骨架（避开旧教程的坑）

很多新手照着两年前的博客抄了一份 `sing-box` 的 `config.json`，兴冲冲一运行，结果满屏红字报错。原因很简单：**sing-box 在 1.11 / 1.12+ 版本做了大刀阔斧的架构清理——彻底废弃了旧版内置的 `geoip` / `geosite` 字段，全面转向更轻量的 `rule_set`（`.srs` 二进制规则集）；同时把传统当作出站写的 `block` 和 `dns` 逐步迁移到了 `route.rules` 的路由动作（`action: "reject"` / `action: "hijack-dns"` / `action: "sniff"`）。**

不用背诵几百个字段，看懂下面这段经过精简、符合现代规范的骨架结构，你就能瞬间读懂任何机场下发的 sing-box 订阅，也能自己动手微调：

```json
{
  "log": {
    "level": "info",
    "timestamp": true
  },
  "dns": {
    "servers": [
      { "tag": "dns_proxy", "type": "https", "server": "1.1.1.1", "detour": "proxy" },
      { "tag": "dns_direct", "type": "https", "server": "223.5.5.5" }
    ],
    "rules": [
      { "rule_set": "geosite-cn", "server": "dns_direct" }
    ],
    "final": "dns_proxy"
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": ["172.19.0.1/30"],
      "auto_route": true,
      "strict_route": true
    }
  ],
  "outbounds": [
    { "type": "selector", "tag": "proxy", "outbounds": ["auto", "node-jp", "node-sg"] },
    { "type": "urltest", "tag": "auto", "outbounds": ["node-jp", "node-sg"], "url": "http://cp.cloudflare.com/generate_204", "interval": "10m" },
    { "type": "direct", "tag": "direct" }
  ],
  "route": {
    "auto_detect_interface": true,
    "default_domain_resolver": "dns_direct",
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "ip_is_private": true, "outbound": "direct" },
      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs",
        "download_detour": "proxy"
      },
      {
        "tag": "geoip-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geoip/rule-set/geoip-cn.srs",
        "download_detour": "proxy"
      }
    ],
    "final": "proxy"
  }
}
```

把这五大区块的脾气记牢，以后改配置心里就有谱了：
1. **`dns`（防污染与防环路核心）**：国内域名交给阿里云 DoH（`223.5.5.5`）直连解析，保证淘宝、微信、B 站拿到最快的国内本地 CDN；海外域名通过 `"detour": "proxy"` 走代理节点向 Cloudflare/Google 远端解析，彻底杜绝 DNS 污染。同时记住 `default_domain_resolver` 指向直连 DNS，防止节点服务器自己的域名解析陷入“先有鸡还是先有蛋”的死循环；
2. **`inbounds`（流量入口）**：移动端（SFI/SFA）和桌面端（SFM）日常用 `tun` 虚拟网卡接管全系统流量；如果你在 Linux 服务器上只想给终端命令行开个局部代理端口而不接管整机网卡，把 `tun` 换成 `mixed`（例如监听 `127.0.0.1:7890` 同时提供 HTTP + SOCKS5）就行；
3. **`outbounds`（节点与策略组）**：和 Clash 的 `proxy-groups` 非常像，`selector` 是手动选择组，`urltest` 是自动测速优选组。顺手提醒老规矩：给 ChatGPT/Claude/Gemini 建单独策略组时，用 `selector` 锁死在日/新/美节点，别把香港节点和自动测速混进去，也别把机场名字里带 `2x`/`3x` 的高倍率专线塞进日常 `urltest` 里偷烧流量；
4. **`route` 与 `rule_set`（轻量分流引擎）**：通过 `download_detour` 自动从远程拉取 `.srs` 二进制规则集并缓存在本地。第一次启动时确保有网络拉取 `.srs`，之后哪怕离线重启也能直接读取本地缓存。

### 深度玩法一：自己编译轻量 `.srs` 二进制规则集

很多开发者除了机场自带的分流外，手里总有几十条自己的私藏规则——比如公司内网的十几个业务域名、海外小众学术站点、或者刚冒出来的新锐 AI 工具域名。与其把几百条域名硬塞在主 `config.json` 里把配置文件搞得又长又乱，不如利用 sing-box 自带的编译器，把个人规则编译成一个只有几 KB 大小的本地 `.srs` 文件。

流程极其干净：先写一个 `my-rules.json` 源文件，按标准格式列出 `domain_suffix`、`domain_keyword` 或 `ip_cidr`，然后在终端敲一行：

```bash
sing-box rule-set compile my-rules.json -o my-rules.srs
```

生成的 `my-rules.srs` 可以直接放在本地路径通过 `"type": "local"` 引用，也可以推到你自己的私有或公开 Git 仓库里，让 iPhone（SFI）、Mac（SFM）、安卓（SFA）和家里的 Linux 服务器全部通过 `"type": "remote"` 自动同步更新。以后公司新上线一个海外测试域名，你在电脑上改一行、编一下、推上去，五台设备半小时内全自动生效，这种工程级别的优雅正是老玩家对 sing-box 爱不释手的原因。

### 深度玩法二：一条配置同时搞定“海外加速 + WireGuard 回连家里 NAS”

普通代理客户端通常只干一件事：把海外流量送出去。但 sing-box 的多出站架构让它天然能充当你的“个人统一网关”。

想象一个高频真实场景：你出差在外住酒店，一边需要查海外技术文档、聊 ChatGPT，另一边又想顺手访问放在家里书房里的 NAS 备份照片、连回家里的软路由后台。如果你同时开着代理软件和独立的 WireGuard App，手机系统会直接拒绝——因为 iOS 和 Android 同一时间只允许激活一个 VPN 隧道！

在 sing-box 里，这个问题迎刃而解：直接把家里路由器的 WireGuard 参数写成 `outbounds` 里的一个独立出站（比如 `"tag": "home-wg"`），然后在 `route.rules` 里加一条规则，把你家里内网网段（比如 `192.168.50.0/24`）和私有域名（比如 `nas.home.lan`）指向 `"home-wg"`。从此以后，你在手机和笔记本上只需要开着这一个 sing-box，访问海外走机场节点、访问国内走本地直连、访问家里 NAS 走加密 WireGuard 隧道，三路流量各行其道、互不打架，体验顺滑得像开了挂。

### 深度玩法三：电信、联通、移动宽带下的协议体感与 AI 防风控调优

sing-box 支持的协议实在太多，但并不是“越新、越冷门就一定越快”。结合国内三大运营商的实际网络特征，有两条非常实在的选协议经验：
- **遇到晚高峰 Hysteria2 / TUIC 反而卡顿断流，别怀疑内核**：这两个协议底层基于 QUIC（UDP），在手机 4G/5G 弱网、电梯口或者联通/移动宽带下往往表现极其凶猛，抗丢包能力一流；但在国内部分地区的电信宽带晚高峰时段，运营商路由器对持续大流量的 UDP 转发会触发严厉的 QoS 限速甚至直接丢包。如果你在家里宽带发现 Hysteria2 测速好看但看 4K 视频一卡一卡的，直接切回同机场的 **Trojan** 或 **VLESS-REALITY（TCP）** 节点，往往立刻恢复满速；
- **给 AI 工具锁死静态 `selector`，把高倍率节点踢出 `urltest`**：在写自己的 `outbounds` 时，千万不要把所有地区节点一股脑全丢进 `urltest` 自动优选组里。第一，自动优选为了追求最低延迟，常常会在日本、新加坡、美国之间来回横跳，ChatGPT 和 Claude 极其讨厌这种高频切 IP 行为，很容易直接给你弹人机验证甚至风控降智；第二，`urltest` 只认响应快慢，完全不管节点名称里标没标 `2x` 或 `3x` 倍率，一旦自动连上 3 倍率专线节点看一晚上 4K 视频，流量账单直接爆炸。正确做法是日常自动组只放 1 倍率常用节点并把 `interval` 设为 `10m`、`tolerance` 设为 `50`，AI 和流媒体单独建 `selector` 手动锁死地区。

### 深度玩法四：多机场合并清洗与家庭大屏（Apple TV / Android TV）实战

不少重度玩家手里同时握着两家甚至三家机场订阅——比如一家大流量主力月付负责日常下载和看剧，一家百元内年付小包或者不限时按量包专门负责兜底救急。在 sing-box 里管理多机场订阅，有两种截然不同的打法：
- **省心切换流（适合绝大多数人）**：直接在 SFI / SFM / SFA 的 Profiles 列表里分别导入两家机场的远程订阅链接，平时激活主力配置，遇到主力波动或维护，点进 Profiles 列表一秒切到备用配置。这种方式零维护成本、绝不会因为某家机场下发了异常节点而拖垮整份 JSON；
- **极客统一合并流（适合熟悉本地受控脚本的开发者）**：如果你希望在一份配置文件里实现“主力组自动测速、备用组随时手切、AI 组单独锁死日新美地区”，可以通过本地受控工具（比如部署在自己电脑或私有 NAS 上的开源管理脚本）拉取各家订阅，顺手把机场夹带的 `剩余流量：xxG`、`官网最新地址` 这类假节点和高倍率 `2x`/`3x` 节点按正则清洗干净，再给两家机场的节点名加上统一前缀（比如 `[主力]`、`[备用]`）防止 `tag` 重名报错，最后生成一份极其干净的私有 `sing-box` JSON 供全平台拉取。

如果你家里客厅摆着 Apple TV 4K 或者 Android TV 电视盒子，同样可以把官方的 SFI（tvOS）或 SFA（Android TV）装上去。大电视上跑 sing-box 有个得天独厚的优势：**电视盒子的内存通常比手机小得多，很多老旧盒子只有 2GB 内存，跑厚重客户端动不动闪退卡顿，而靠 `.srs` 二进制规则集驱动的 sing-box 内存占用极低，接大电视连刷三小时 4K 杜比视界依然稳如泰山。** 电视端唯一要留神的，就是把流媒体分组锁死在一条稳定解锁、且为 1 倍率的节点上，别让 `urltest` 在看剧途中跨区跳 IP 触发平台风控，也别不小心连到 3 倍率专线把一整个月的流量一晚上看穿。

### 长期维护铁律：跨大版本升级前，先跑一次“无痛灰度”

玩 sing-box 超过一年的老玩家，都会养成一个特别稳健的运维习惯：**永远不要在看到 App Store 或 GitHub 推送大版本更新（比如跨 minor 版本升级）的第一时间，把家里五台设备一口气全升了。**

因为 sing-box 清理历史包袱的速度非常快，跨大版本升级时偶尔会正式移除此前几个版本一直弹 `deprecated` 警告的旧配置语法。最从容的升级姿势是“先灰度、再全量”：先在自己手边的一台测试设备（比如 Mac 或 Linux 开发机）上升级核心，跑一遍 `sing-box check -c config.json` 并盯一眼日志里有没有新的弃用提示；如果有机场官方维护的远程订阅，先确认机场后台已经同步跟进了新版字段；确认一切绿灯之后，再顺手把主力 iPhone、安卓机和客厅电视一起点更新。花两分钟做个前置检查，能帮你躲掉 99% 的“升级完突然全员断网”的尴尬。

平时每隔两三个月，也可以顺手打开 `Connections` 日志巡检两分钟：看看有没有新装的国内 App 或云盘软件把几十 G 流量错送进了代理通道，看看 `.srs` 规则集的更新时间是不是正常刷新。只要把规则保持精简、把 DNS 环路堵死、把版本升级节奏踩稳，sing-box 就是目前跨平台世界里最硬核、最省资源、也最经得起时间考验的一套开源基座。

### 延伸思考：家里到底要不要在软路由（OpenWrt）上折腾 sing-box 透明代理？

不少折腾完电脑和手机的极客，紧接着就会冒出一个念头：“既然 sing-box 这么轻量省内存，我干脆买台 N100 软路由或者刷个 OpenWrt，在路由器层直接跑 sing-box 透明代理（TProxy / TUN），全屋手机、平板、电视、游戏机连上 Wi-Fi 就能直接出国，岂不美哉？”

实话实说，这个方案确实很酷，但动手前先把两笔现实账算清楚：第一，全屋透明代理一旦配置抽风、机场到期或者软路由重启，全家人的微信、外卖、电视直播和孩子的网课都会跟着一起断网，你瞬间就成了家里的 24 小时免费运维；第二，现在 iPhone（SFI）、Mac（SFM）、安卓（SFA）、Apple TV 甚至 Android TV 都有了极其成熟的官方原生客户端，各自在终端上独立运行、互不牵连，哪怕某一台设备折腾崩了也不影响其他人刷剧。因此老玩家的务实建议是：**如果你热爱折腾网络拓扑、家里有独立测试网段或者专门给游戏主机（Switch/PS5）和无法装客户端的 IoT 设备做旁路由加速，在软路由上跑 sing-box 非常香；但如果只是为了自己几台常用手机、电脑和电视上网，直接装各端官方客户端反而更稳、更省心，也完全不用担心半夜被家人叫起来修路由器。**

---

## 四、移动端（SFI / SFA）与 macOS（SFM）实战导入与安全红线

图形化客户端的日常使用其实非常克制清爽，几步就能跑起来。

### 1. SFI（iOS）/ SFA（Android）/ SFM（macOS）导入流程

1. 登录你买的机场后台，找到专门标注为 **sing-box 订阅**（部分机场标注为 `SFI/SFA` 或 `JSON 订阅`）的链接并复制；
2. 打开 sing-box 客户端 → 切换到 **【Profiles（配置）】** 标签页 → 点击 **【New Profile（新建配置）】**；
3. **Name** 填入好辨认的名字（比如 `主力机场-SB`），**Type** 务必选择 **`Remote（远程）`**；
4. 在 **URL** 栏粘贴刚才复制的 sing-box 订阅链接，打开 **Auto Update（自动更新）** 并设置间隔（建议 `1440` 分钟，即每天一次）；
5. 点击右上角 **Create（创建）**，等待远程 JSON 拉取并校验通过；
6. 切回 **【Dashboard（仪表盘）】**，确认刚导入的配置处于选中状态，打开 **Enabled** 开关并允许系统添加 VPN 隧道。随后可以在 **【Groups（分组）】** 标签页里一键测速、切换不同地区的节点，在 **【Connections】** 里实时盯着每一条流量的去向。

安卓版 SFA 用户别忘了进 **【Settings → Per-App Proxy（分应用代理）】**，和 v2rayNG 一样开启排除/绕过模式，把手机银行、支付宝、12306、高德地图、国内视频和公司打卡 App 统统划出去走系统直连，手机立刻丝滑省电。同时，如果你用的是小米（HyperOS）、OPPO（ColorOS）、vivo（OriginOS）或华为（HarmonyOS）等国产安卓系统，一定记得去系统设置里给 sing-box (SFA) 锁上防杀后台三件套：电池优化设为“无限制”、开启允许自启动与后台活动、在多任务视图里下拉加锁，并保留它的状态栏常驻通知权限，否则手机锁屏十来分钟就会被系统当成闲置后台强行清理掉。

### macOS（SFM）与 iOS（SFI）的多端日常细节

- **iOS 端 SFI 的 iCloud 与换机体验**：在 SFI 里开启 iCloud 同步后，你的远程订阅配置和本地精修 JSON 会自动同步到 iPad 和 Mac 上的 SFM。因为 SFI 极其省内存，只要你别往里面塞动辄几十万条域名的巨型广告 `.srs` 规则集，平时锁屏挂一整天几乎感觉不到额外掉电，也不像某些臃肿客户端那样动不动触发 iOS 内存上限断流；
- **macOS 端 SFM 的开发终端无缝接管**：SFM 在 macOS 上既可以通过外区 App Store 安装，也可以从 GitHub 直接下载独立版（独立版在系统级 TUN 网卡权限和部分高级特性上往往更放得开）。开启 `tun` 后，Terminal 里的 `brew`、`git`、`npm`、`pip`、`go get` 和 Docker 镜像拉取全部自动按 `.srs` 规则分流，国内镜像源直连满速、海外代码库走代理，不需要在 `.zshrc` 里来回折腾环境变量。如果你只需要给特定终端走代理而不碰全机路由，把配置里的 `inbounds` 改成 `mixed` 混合端口也同样清爽。

### 2. 两条千万别踩的订阅格式安全红线

- **不要把 Clash YAML 或 V2Ray Base64 链接直接塞进 sing-box**：它们语法风马牛不相及，塞进去只会秒报 `invalid character` JSON 解析失败；
- **绝对不要把私密机场订阅丢给来路不明的“公开在线订阅转换网站”！** 网上有很多免费网页号称“一键把 Clash 转 sing-box”，你把自己的机场订阅 URL 贴进去的那一刻，对方服务器就已经完整拿到了你的订阅链接和节点密钥。轻则被偷跑流量，重则被下发夹带恶意 DNS 劫持的配置。**如果某家机场暂时还没提供原生 sing-box 订阅，老老实实换用直接吃 Clash 订阅的 [Stash](/clients/stash/) / [Clash Verge Rev](/clients/clash-verge/)，或者直接用内置了 sing-box 内核且原生支持通用订阅的 [v2rayN](/clients/v2rayn/)，千万别拿自己的订阅安全去赌陌生转换站！** 真正懂技术的开发者如果非要自己转，也只应该在自己电脑或私有服务器上部署开源的本地转换脚本（如 `sub-store` 本地实例）受控运行。

---

## 五、Linux 开发机与服务器 `systemd` 托管实战（运维最爱）

在 Ubuntu、Debian、Fedora 或 Arch Linux 上干活的开发者，最痛苦的事情莫过于 `apt update`、`git clone`、`docker pull`、`cargo build` 或者拉 HuggingFace 模型慢如蜗牛。以前在 Linux 上配代理总得东拼西凑，现在用官方 `sing-box` 配合 `systemd`，五分钟就能搭出一台稳如磐石的透明/TUN 加速环境。

### 1. 安装官方 sing-box 二进制包

Debian / Ubuntu 系强烈推荐直接通过官方 APT 源安装（后续 `apt upgrade` 就能跟着升级），或者直接从 GitHub Release 下载对应架构的 `.deb` / `.tar.gz` 包。安装完成后在终端敲一句确认版本号：

```bash
sing-box version
```

### 2. 放置配置并做上线前语法预校验

把你的标准配置文件放到 `/etc/sing-box/config.json`。**上线重启服务之前，务必养成先跑一次 `check` 校验的好习惯**——哪怕配置文件里多敲了一个逗号或者用了一个新版本已经废弃的字段，这一步都会精准指到行号，绝不会让你盲目重启把远程 SSH 搞断网：

```bash
sudo sing-box check -c /etc/sing-box/config.json
```

没有任何输出且返回状态码为 0，就说明语法和字段完全过关。

### 3. 通过 `systemd` 设为开机自启守护进程

```bash
# 重新加载 systemd 配置并设为开机自启 + 立即启动
sudo systemctl daemon-reload
sudo systemctl enable --now sing-box

# 查看运行状态是否 active (running)
sudo systemctl status sing-box

# 实时滚动查看运行日志（排障神器）
sudo journalctl -u sing-box -f --output cat
```

### 4. Linux 环境下的两个专属避坑点

1. **Docker 容器和 `tun` 虚拟网卡打架**：如果你这台 Linux 机器上同时跑着 Docker，开启 `sing-box` 的 `tun` 模式（`auto_route: true`）后，偶尔会发现宿主机能上外网，但 Docker 容器内部突然断网或者连不上宿主机端口。解决办法是在 `inbounds` 的 `tun` 块里显式加上 `route_exclude_address` 排除 Docker 默认网桥网段（如 `["172.17.0.0/16", "172.18.0.0/16"]`），并确保 `route.auto_detect_interface` 为 `true`；
2. **远程 SSH 服务器千万别瞎开全局 `auto_route: true`**：如果你是在一台远程云服务器上跑 sing-box 并且靠 SSH 连着它，直接无脑开启全局 TUN 接管全部路由表，一旦配置写错把 SSH 回程路由绕进代理隧道，你瞬间就会被踢出 SSH 彻底失联！在远程服务器上，更稳妥的姿势是只开 `mixed` 本地混合端口（`127.0.0.1:7890`），需要拉代码或镜像时在当前 Shell 里 `export https_proxy=http://127.0.0.1:7890` 按需使用，绝不碰宿主机的全局路由表。

### 5. 给无界面 Linux 服务器加上可视化 Web 控制台（Clash API）

很多人抗拒在 Linux 工作站或软路由上跑裸 `sing-box` CLI，是因为觉得“没有图形界面，想测个速、切个日本节点或者看看实时连接，难道每次都要 `vim /etc/sing-box/config.json` 再重启服务吗？”

其实 sing-box 早就内置了完整兼容 Clash RESTful API 的管理接口！你只需要在 `config.json` 里补上一个 `experimental` 区块：

```json
"experimental": {
  "clash_api": {
    "external_controller": "127.0.0.1:9090",
    "external_ui": "ui",
    "secret": "your-strong-password-here"
  },
  "cache_file": {
    "enabled": true
  }
}
```

配置好重启服务后，在浏览器里打开 `http://127.0.0.1:9090/ui`（或者配合开源的 **Metacubexd / Yacd** 静态前端页面），你瞬间就拥有了一块颜值极高、功能齐全的 Web 仪表盘：一键测所有节点延迟、鼠标点选切换地区策略组、实时看每一条网络连接命中了哪条 `.srs` 规则、监控内存曲线和流量消耗——而且加上 `"cache_file": { "enabled": true }` 之后，你手动切好的节点选择和远程 `.srs` 规则集会被持久化保存到本地数据库里，哪怕机器断电重启也不会重置回默认节点。注意一个小安全细节：如果把 `external_controller` 监听在局域网 `0.0.0.0:9090` 方便其他电脑管理，务必给 `secret` 设置一个足够复杂的强密码，千万别裸奔暴露在公网上。

---

## 六、sing-box 高频翻车排障实录与六大迁移深坑

sing-box 的报错提示其实非常直白专业，碰到启动失败或连不上网，别盲目重装，先对照下面六种高频情况逐条秒杀，再顺手排掉新手从 Clash/v2rayN 迁移过来最容易踩的六个深坑。

| 常见报错 / 故障现象 | 背后根因 | 实操修复动作 |
| :--- | :--- | :--- |
| **启动直接报 `invalid character ',' looking for beginning of object key`** | JSON 语法对标点极其严苛：最后一个字段末尾多了一个逗号、用了中文引号、或者写了 `//` 注释（部分严格解析器不认） | 把配置丢进本地 VS Code 或运行 `sing-box check -c config.json`，按提示行号删掉多余的尾逗号 |
| **升级新版后突然报 `legacy geoip/geosite is removed` 或 `deprecated`** | sing-box 新版移除了老旧废弃字段，而你的配置还是照旧模板写的 | 去机场后台重新拉取最新适配的 sing-box 订阅；自写配置则按本文第三节把 `geosite/geoip` 升级为 `rule_set` 二进制 `.srs` 规则集，路由拦截改用 `action` 字段 |
| **开启后 CPU 飙升、日志疯狂刷屏 DNS 超时，甚至全机断网** | 典型的 **DNS 环路（DNS Loop）**：直连 DNS 域名没配解析器，或者节点服务器域名被送进了代理 DNS 去解析，结果代理还没建起来导致死循环 | 在 `route` 里明确配置 `default_domain_resolver` 指向纯 IP 的直连 DNS（如 `223.5.5.5`）；确保出站节点的域名解析走直连 DNS |
| **iOS 版 SFI 刚启动几秒就自动断开，日志无明显错误** | 加载了体积过大的 `.srs` 规则集（如动辄几十万条域名的全网广告库），触发了 iOS Network Extension 内存上限被系统强杀 | 精简 `rule_set` 列表，只保留 `geosite-cn`、`geoip-cn` 和必要的海外/AI 规则，删掉庞大冗余的广告规则集 |
| **网页能打开，但手机银行、公司内网或局域网 NAS 连不上** | 开启了 `fakeip` 但没把私网域名和敏感 App 排除，或者漏了 `ip_is_private: true -> direct` 规则 | 在 `route.rules` 最顶部补上 `{ "ip_is_private": true, "outbound": "direct" }`；安卓端 SFA 直接用分应用代理把网银和内网 App 绕过；iOS 端在 `dns` 规则里让内网域名走直连且跳过 `fakeip` |
| **Linux 下提示 `failed to initialize tun` 或 `permission denied`** | 普通用户权限不足以创建系统级虚拟网卡 `/dev/net/tun` | 使用 `sudo` 或通过 `systemd` 系统服务运行，确保服务单元拥有 `CAP_NET_ADMIN` 和 `CAP_NET_BIND_SERVICE` 权限 |

### 从 Clash / v2rayN 迁移到 sing-box 最容易踩的六个深坑

1. **盲目照抄两年前的 1.8/1.9 旧教程配置**：sing-box 的开发哲学非常果断，只要一个旧字段在两个大版本前被标了废弃，新版就会毫不留情直接移除。你在网上搜到的老配置动辄还写着 `"geosite": "cn"`、`"outbound": "dns-out"`，在新版内核里一跑就红字报错。永远以官方最新的文档规范为准，升级客户端前先在终端拿 `sing-box check` 跑一遍；
2. **把 Clash YAML 里的习惯原封不动搬进 JSON**：比如在 JSON 里随手写 `#` 注释或者在最后一个数组元素后面留个逗号，JSON 解析器会直接翻脸罢工；另外，Clash 里的 `DOMAIN-SUFFIX`、`IP-CIDR` 在 sing-box 里对应的是标准数组字段 `domain_suffix`、`ip_cidr`，写错一个下划线都会启动失败；
3. **漏配 `default_domain_resolver` 或把节点域名解析送进代理通道**：这是导致 sing-box “明明节点没挂、却死活连不上网且日志疯狂超时”的头号杀手。节点服务器本身如果是域名地址（绝大多数机场都是域名），客户端必须先通过直连 DNS 把这个域名解析成 IP 才能发起握手，切记把直连 DNS 设稳；
4. **给 iPhone (SFI) 挂上十几个巨型远程 `.srs` 广告规则集**：虽然 `.srs` 已经比老格式轻量很多，但如果你贪多把全网几十万条广告、追踪、冷门国家规则全塞进去，依然会把 iOS 严苛的 Network Extension 内存空间撑爆。移动端永远坚持“最小够用原则”：国内直连 + 常见海外/AI/流媒体规则，稳过一切；
5. **在远程 Linux 服务器上直接照搬桌面端的 `tun` + `auto_route: true`**：桌面电脑就在你面前，配坏了鼠标一点就能关；远程云主机全靠 SSH 吊着一口气，一旦全局路由表把回程包劫持歪了，你连重启机器都得跑去云厂商网页后台点强制重启。远程服务器老老实实开 `mixed` 混合端口按需走环境变量，最安全；
6. **在 Windows 上死磕命令行黑框而不借力成熟 GUI**：官方 SagerNet 把主要图形端精力倾注在了苹果（SFI/SFM）和安卓（SFA）上，Windows 用户完全没必要委屈自己每天盯着黑框窗口敲命令。直接用内置了官方最新 sing-box 内核的 [v2rayN](/clients/v2rayn/)，或者开源社区的图形前端来托管，既吃满了 sing-box 的全协议红利，又保留了 Windows 桌面的顺手交互。

---

## 七、全平台横向对比：sing-box 官方客户端 vs Clash 系 vs v2rayN/NG

面对市面上这几套主流生态，什么时候该选 sing-box 官方家族，什么时候该换别的工具？看清下面这张表，绝不走弯路：

| 对比维度 | sing-box 官方家族（SFI/SFM/SFA/CLI） | Clash Verge Rev / Stash / FlClash | v2rayN / v2rayNG | Shadowrocket（小火箭） |
| :--- | :--- | :--- | :--- | :--- |
| **费用与开源** | **全平台 100% 开源免费（含 iOS）** | 桌面/安卓开源免费；iOS 端 Stash $3.99 | Windows/Mac/Linux/Android 全免费开源 | iOS $2.99 买断（闭源） |
| **配置与订阅门槛** | **偏高**（需严格 JSON 与机场原生适配） | **极低**（机场 Clash YAML 覆盖率 95%+） | **低**（通用 Base64 订阅 + 扫码即连） | **极低**（几乎通吃主流订阅与扫码） |
| **内存占用与性能** | **天花板级轻量**（`.srs` 二进制规则集） | 优秀（大规则集下内存占用略高于 sing-box） | 极轻且极其省电 | 优秀 |
| **协议覆盖面** | **最全**（所有前沿协议一等公民） | 极全（依托 Mihomo 内核） | 极全（v2rayN 可直接调用 sing-box 内核） | 极全（新协议跟进很快） |
| **Linux 服务器适配** | **顶级强项**（原生 CLI + systemd 标配） | 桌面端为主，服务器多用裸 Mihomo | 偏图形桌面客户端 | 仅限苹果生态 |
| **最适合谁？** | 开发者、Linux 重度用户、追求 iOS 零元开源与全端统一 JSON 的极客 | 想零折腾享受机场精美分流策略组的绝大多数普通用户 | 习惯表格清晰管理、同时玩机场与自建节点的 Windows/安卓主力 | 预算有限、想在 iPhone 上花最小精力稳定上网的用户 |

讲一句大实话：**如果你平时不碰代码、也不想操心 JSON 括号少没少逗号，直接买个 Stash/小火箭或者在电脑上用 Clash Verge Rev / v2rayN 会让你省心十倍；但如果你本身就是开发者、手里横跨 iPhone + Mac + Android + Ubuntu 四五台设备、或者不想在苹果设备上花钱买商业客户端，花半小时把 sing-box 摸透，绝对是一笔受用多年的技术投资。**

---

## 八、订阅适配与预算精算：sing-box 搭配本站 6 家核录品牌的务实玩法

聊到落地买机场，用 sing-box 官方客户端（SFI/SFM/SFA）前有一条非常务实的核对步骤：**买之前先看机场后台是否直接提供原生 `sing-box` 订阅链接。**
- 如果机场后台已经原生支持下发 sing-box JSON，直接复制进 SFI / SFM / SFA，享受最纯粹的全端统一体验；
- 如果你看中了某家性价比极高的机场，但它后台目前主打的是 Clash YAML 或通用 V2Ray 订阅、暂未开放原生 sing-box 链接，也千万别跑去陌生在线网站乱转换！Windows/Mac/Linux 上直接用内置了官方 sing-box 内核的 [v2rayN](/clients/v2rayn/) 导入通用订阅，同样能享受 sing-box 内核的强劲性能与 TUN 模式；手机端则可以用 Clash 系或通用客户端无缝衔接。

结合本站目前公开核录的 6 家排名品牌，我们按极客与多设备开发者的真实用量模型，帮你把每一分钱都算清楚（以下均为打折前官方原价，结账输入对应优惠码还能再享折上折，具体折扣以官网实时页为准）：

### 1. 轻度开发查文档 / Linux 服务器常驻备用源：百元内年付小包最划算

如果你的开发机和手机平时只拉 GitHub 代码、查海外技术文档、调 OpenAI/Claude API、偶尔看几段技术演讲，每月实际消耗通常在 40–60GB 之间：

- **#1 [光年梯](/brands/guangnianti/)**（[官网直达（含推广标识）](https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY) · 优惠码 `GNT80`）
  极客搭建备用源的性价比首选——**限时年付小包仅 ¥89/年（每月 50G）**，原价摊到每个月只要 7.4 元左右，叠加 `GNT80` 后几乎零压力。拿它常驻在 Linux 开发机或者 iPhone SFI 里当轻度主力/兜底源再合适不过。如果平时镜像拉得多、50G 不够用，直接切它家的常规月付 **基础套餐 ¥18/月 120G**，同价位流量最足，一路覆盖到 **晋级版 ¥34/220G**、**专业版 ¥68/450G** 与 **至尊版 ¥130/月**。
- **#2 [极连云](/brands/jilianyun/)**（[官网直达（含推广标识）](https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW) · 优惠码 `JLY888`）
  产品线最全的实力派——同样有 **限时年付套餐 ¥96/年（每月 60G）**，原价每月仅 8 元且多给 10G 缓冲；更重要的是它独家提供 **不限时套餐 ¥399/600G（用完为止）**。对于那些平时在云端开发机或测试环境里只在构建部署时临时开一下代理、流量消耗极不均匀的工程师来说，一份不限时按量包放进配置里永不过期，彻底消灭“月付不用完浪费、用超了断网”的烦恼。

### 2. 多端主力纯月付（100G–300G）：精算每 GB 单价

| 排名与品牌 | 核心月付档位（打折前原价） | 折合原价单价 | 优惠码 | 多平台极客定位 |
| :--- | :--- | :--- | :--- | :--- |
| **#1 [光年梯](/brands/guangnianti/)** | 基础 ¥18/120G · 晋级 ¥34/220G | ¥0.15/G · ¥0.155/G | `GNT80` | 18 元 120G 入门月付最宽裕，轻中度多端首选 |
| **#2 [极连云](/brands/jilianyun/)** | 基础 ¥18/100G · 进阶 ¥32/200G | ¥0.18/G · ¥0.16/G | `JLY888` | 200G 档扎实稳健，全产品线通吃各类人群 |
| **#3 [快狸](/brands/kuaili/)** | 基础 ¥15/50G · **灵狸 ¥35/250G** | ¥0.30/G · **¥0.14/G** | `kl888` | 15 元试水门槛低，**35 元 250G** 中档纯月付单价极香 |
| **#4 [速界](/brands/sujie/)** | 基础 ¥15/50G · 极速 ¥25/130G · 超速 ¥50/260G | ¥0.30/G · ¥0.19/G | `sujie888` | 阶梯工整，25 元给 130G 比常见 100G 多 30% 冗余 |
| **#5 [边缘节点](/brands/bianyuan/)** | 基础 ¥25/100G | ¥0.25/G | `xk808` | 25 元起步门槛略高，适合预算宽松用户测试中端体验 |
| **#6 [可信云](/brands/kexinyun/)** | 小包 ¥15/60G · 基础 ¥25/150G · 标准 ¥50/300G | ¥0.25/G · ¥0.167/G | `kxy80` | 纯月付大流量线性扩量扎实，25 元 150G 性价比突出 |

### 3. 重度拉镜像 / 同步大模型权重 / 家庭 4K 多端党（500G–1.2T）

在 Linux 上拉几次开源大模型权重、同步几十 G 的 Docker 镜像，再叠加家里手机和电视看 4K 视频，每月 500G 往往只是起步价：
- **大流量单价首选**：看 **#2 极连云的旗舰套餐（¥60/月 500G，原价低至 ¥0.12/G）** 或 **尊享套餐（¥122/月 1T）**（[官网直达（含推广标识）](https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW) · `JLY888`），以及 **#1 光年梯的专业版（¥68/月 450G）**（[官网直达（含推广标识）](https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY) · `GNT80`）；
- **全站最高月付上限与纯月付大档**：单月需要突破 1T 天花板的重度用户，直接看 **#6 可信云的专业版（¥100/月 600G）** 与 **旗舰版（¥200/月 1.2T）**（[官网直达（含推广标识）](https://everett7623.kosingaff.com//#/?code=4PQnpXx6) · `kxy80`）；偏好纯月付大包的也可以对比 **#3 快狸夜狸（¥95/500G）/ 天狸（¥180/1T）**（[官网直达（含推广标识）](https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY) · `kl888`）和 **#4 速界光速版（¥99/550G）/ 跃迁版（¥200/1T）**（[官网直达（含推广标识）](https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w) · `sujie888`）；预算宽裕想多拉一条中端线路做多出站对照的，也可以配合 **#5 边缘节点基础套餐（¥25/月 100G）**（[官网直达（含推广标识）](https://wep.edgenovaaff.com/#/?code=4wmwcLDL) · `xk808`）实测本地宽带手感。

### 4. 三套多平台实战组合（直接抄作业）

- **方案一：极客省钱双年付（轻度多端，月耗 50–100G）**
  在全端配置里同时纳入 **#1 光年梯 ¥89/年（每月 50G，码 `GNT80`）** 和 **#2 极连云 ¥96/年（每月 60G，码 `JLY888`）**，原价一年合计 ¥185，每个月坐拥 110G 双源额度，手机 SFI/SFA 和 Mac/Linux 开发机共享，彻底摆脱单点故障；
- **方案二：全职工程师高可用组合（月耗 200–350G）**
  主力选 **#3 快狸灵狸（¥35/月 250G，码 `kl888`）** 或 **#6 可信云标准版（¥50/月 300G，码 `kxy80`）**，再配一份 **#2 极连云不限时套餐（¥399/600G，用完为止）** 当永久故障兜底油箱。平时写代码、调 AI 走主力，月底冲刺拉镜像或主力临时维护无缝切备用，丝毫不耽误发布节奏；
- **方案三：重度 AI 数据集 + 全家 4K 影音组合（月耗 500G–1.2T）**
  直接上 **#2 极连云旗舰 ¥60/500G / 尊享 ¥122/1T** 或 **#6 可信云旗舰 ¥200/1.2T**，搭配 sing-box 规则里排除 2x/3x 高倍率节点的清爽分组，既能让 Linux 工作站拉满带宽，又能让客厅和手机端敞开刷 4K。

最后照例提醒一句老玩家的稳健节奏：**哪怕再看好某家的大额套餐，第一单也先买一个月 15–18 元基础档，在自己真实宽带（电信/联通/移动）与手机 5G 的晚高峰（20:00–23:30）跑满一周**——同时顺手确认它在你常用客户端上的订阅格式适配度。摸清底细再续主力档位、叠备用小包，配合全平台开源免费的 sing-box 体系，你手里的每一台设备都能拥有长久、干净、可控的现代网络体验。

如果你是第一次从图形化一键客户端跨进 sing-box 的世界，也完全不必给自己太大压力，没必要第一天就试图把 WireGuard 组网、自定义 `.srs` 编译和 Linux 透明代理全套一次性焊死。最舒服的上手路径其实是循序渐进：第一周先把机场官方提供的远程 sing-box 订阅导入 iPhone（SFI）或安卓（SFA），熟悉一下界面分组、分应用绕过和连接日志；第二周在主力电脑（Mac SFM 或 Windows 下的 v2rayN）上把开发环境跑顺；等真正摸清了 JSON 五大区块的脾气，再去给 Linux 开发机配上 `systemd` 和 Web 控制台。当你把所有设备统一收归到同一套清晰、透明、开源可控的规则之下时，你会明显感觉到，网络工具终于从一件天天需要操心的麻烦事，变成了一套安安静静、随时待命的底层基础设施。顺手给爱折腾的开发者留一个小彩蛋：把你自己手写的 `.srs` 规则源文件和不含明文节点密码的 `config.json` 骨架模板放进一个私有 Git 仓库里做版本管理，每次改动写一行简单的提交备注，哪怕哪天手抖改乱了分流规则，一条回滚命令就能立刻回到上一个稳定状态，彻底告别“不知道刚刚改了哪一行导致断网”的焦躁。而且每次换新电脑、重装 Ubuntu 或者添置一台新的测试手机，拉下仓库填回订阅链接就能十分钟复刻出分毫不差的网络环境，这份踏实与可控感，正是所有长期用户最终留在 sing-box 生态里的最大理由。
