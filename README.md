# App Privacy Rules & Lightweight Plugins

本仓库只由私有工作台单向发布编译产物，不包含原始 HAR、证据 bundle、Cookie 或账号标识。每个 App 的深度包自洽；默认 Declarative Only，不加载脚本。只有源中显式配置 `scripts[]`、通过静态白盒审查并标注 `Audited White-box JS` 的 App 才在同一份深度包中包含本地脚本。

## 发布边界

- **全局纯规则（`rules/`）**：仅独立、低风险的遥测域名，零 MitM、零 JavaScript。`loon.lsr`、`mihomo.list`、`surge.list` 只写 `DOMAIN,host` 匹配表达式，**不内嵌策略名**；客户端订阅/引用时绑定 `REJECT` 或 `REJECT-DROP` 策略。可与任何 DNS 拦截列表或代理插件自由叠加，不占用本地改写/脚本钩子，不冲突。`canary` 是 stable＋canary 去重排序后的超集，只订一个通道即可。
- **单 App 一体化插件（`plugins/<app>.lpx|.sgmodule`）**：`stable` 只含该 App 的 stable 域名规则、重写/脚本；`canary` 是该 App 的 stable＋canary 全部活跃规则、重写与脚本的超集，即便无 canary 专属条目也保留完整超集。**单个 App 请二选一：启用本站某 App 插件时，请停用其他第三方来源的同 App 去广告/增强插件，避免重复改写、脚本叠加与耗电；不同 App 的插件可任意混搭。**
- **双模式与白盒边界**：`Declarative Only` App 不加载任何脚本，仅用域名规则、`reject-dict`/原生 `[Map Local]` 和精确 MitM。`Audited White-box JS` 仅用于被引用的本地脚本：静态审查禁止网络 API、凭据与持久化、动态执行、超长混淆行；`mock_response` 只返回固定本地成功响应，`response_filter` 仅在响应阶段处理内容。Surge 的 MitM 使用 `%APPEND%`，不覆盖已有列表。
- **证据与质量**：每个条目在私有源记录脱敏抓包统计，不公开原值。脚本、规则和重写都带 `# id:` 便于误杀反馈定位。`reject-dict`、本地脚本 mock 或过滤均不保证 App 不重试，canary 必须真机观察，脚本仍须 `verified: true` 才可晋升 stable。
- **证据透明**：每个条目在私有源的 `evidence` 中记录脱敏抓包统计（Host、路径模板、次数、字段名、类型/长度、熵），不公开原值。未完成真机观察的条目只留在 canary；稳定性结论来自观察与回归，不是营销保证。

## 已覆盖 App 与通道计数

| App | 模式 | 已覆盖能力 | stable 规则 | canary 规则（超集） | stable 重写 | canary 重写（超集） | stable 脚本 | canary 脚本（超集） |
|---|---|---|---:|---:|---:|---:|---:|---:|
| `baidu_tieba` 百度贴吧 iOS | Declarative Only | 独立遥测、主域日志 | 1 | 2 | 0 | 1 | 0 | 0 |
| **合计** | — | — | **1** | **2** | **0** | **1** | **0** | **0** |

> `promote` 默认要求 active 的 canary 条目观察满 48 小时才转入 stable。上表 canary 列是实际可订阅的完整超集，已经包含 stable 项；**每端只选一个通道订阅，不需要同时订 stable 和 canary**。

## 总规则集订阅

订阅根地址已配置为 `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main`；下方链接为完整可复制地址。

| 用途 | Stable | Canary |
|---|---|---|
| Loon `.lsr` | `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main/rules/stable/loon.lsr` | `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main/rules/canary/loon.lsr` |
| Mihomo / Clash `.list` | `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main/rules/stable/mihomo.list` | `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main/rules/canary/mihomo.list` |
| Surge / Egern / Shadowrocket `.list` | `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main/rules/stable/surge.list` | `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main/rules/canary/surge.list` |
| AdGuard Home `.txt` | `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main/rules/stable/adguard.txt` | `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main/rules/canary/adguard.txt` |

**纯规则绑定策略：** Loon/Mihomo/Surge 等客户端引用上述规则集时，请显式绑定 `REJECT` 或 `REJECT-DROP`（例如 Mihomo `RULE-SET,<name>,REJECT-DROP`，其他客户端在订阅规则集时选择对应拒绝策略），不要把遥测规则绑到代理或 DIRECT。推荐：`gsp0` 之类高频异步信标用 `REJECT-DROP`；一般或可能有功能回执的域名先用 `REJECT`。AdGuard Home 的 `||host^` 使用其 DNS 拦截语义。

## 单 App 自洽深度插件订阅

| App | Stable Loon `.lpx` | Stable Surge `.sgmodule` | Canary（超集）Loon `.lpx` | Canary（超集）Surge `.sgmodule` |
|---|---|---|---|---|
| `baidu_tieba` | `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main/plugins/stable/baidu_tieba.lpx` | `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main/plugins/stable/baidu_tieba.sgmodule` | `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main/plugins/canary/baidu_tieba.lpx` | `https://raw.githubusercontent.com/AmPlace/app-privacy-rules/main/plugins/canary/baidu_tieba.sgmodule` |

## 白盒脚本安全审计

当前没有 App 配置并启用 `scripts[]`；所有深度包均为 **Declarative Only**，不含脚本段或外部脚本文本。

## 使用与误杀反馈

- 只选一个通道：canary 深度包已包含该 App 的 stable 全部规则与重写，是可直接使用的完整超集；试验新规则用 canary，稳定后切到 stable，不要同时导入同一 App 的两份深度包。
- Surge 的 `.sgmodule` 使用原生 `[Map Local]` 返回本地 JSON 空对象，`[MITM]` 采用 `%APPEND%` 追加主机；Loon `.lpx` 保持 `[Rewrite] reject-dict` 与普通 `hostname =` 不改。
- `Audited White-box JS` App 的脚本从本仓库 `scripts/<app_id>/` 加载到同一深度包；没有 `scripts[]` 的 App 不会产生脚本段或任何脚本文本。纯规则集始终不依赖脚本或 MitM。
- 最小权限原则：只需要域名阻断时订阅全局纯规则；需要 `reject-dict` 深度保护时再订阅对应 App 的 `.lpx` 或 `.sgmodule`。
- **误杀反馈**：请使用公开库的误杀反馈 Issue 表单，提供 **App 名称与版本、客户端类型、命中域名/路径或插件注释中的 `# id:`、发生时间及现象/复现步骤**（页面异常、请求失败、通知延迟、耗电或重试等）。不要上传 HAR、Cookie 或任何账号标识；维护者会依据这些公开可提供的信息在私有工作台定位并先禁用或回滚 canary，重新编译发布，再把复盘追加到 `docs/LESSONS.md`。
- 文本产物由私有源代码确定性生成；直接编辑本仓库会被下一次单向发布覆盖。
