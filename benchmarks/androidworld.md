# AndroidWorld：实时 Android 模拟器移动端操控基石（已归档饱和）

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-05-23` · [原始来源](https://arxiv.org/abs/2405.14573)<br>
> **M3A / GPT-4 Turbo (a11y tree) — AndroidWorld SR: 30.6%** (首版最佳；SoM 多模态 25.4%)；**Human — AndroidWorld SR: 80.0%** (人类参考上限)<br>
> <sub>表3，AndroidWorld 116 项实时任务与 MobileMiniWoB++ 92 项任务成功率（%），比较 M3A、M3A-Simple 与 SeeAct 在无障碍树及 SoM 观测下的表现；人类基线 80.0%。<em>官方排行榜已于 2026 年 11 月因 5 支代理系统达到 100.0% pass@1 正式宣布饱和归档并停止接收新提交。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](androidworld.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/androidworld.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🏛️ 基石 (Foundation) · `2024-05-23` |
| **核心考察** | Google Research 推出的实时 Android 模拟器基石基准，覆盖 20 款真实应用上的 116 类动态参数化任务与 SQLite/文件系统状态验证，已于 2026 年 11 月因多支系统达 100% 饱和正式归档。 |
| **评测维度** | `移动端 GUI 操控` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `多模态与 GUI` · `执行成功` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2405.14573) · [💻 代码](https://github.com/google-research/android_world) · [🌐 项目](https://google-research.github.io/android_world/) · [🏆 榜单](https://docs.google.com/spreadsheets/d/1cchzP9dlTZ3WXQTfYNhh3avxoLipqHN75v1Tb86uhHo/edit?gid=0#gid=0) · [📊 结构化结果 JSON](../data/results/androidworld.json) · [📚 引用 626](https://www.semanticscholar.org/paper/d1b2eaf7aaebbd3d847272da04be180e35c7b68b) |
| **相关评测** | [OS-Omni](os-omni.md) · [PhoneBench](phonebench.md) · [ProSeek-Bench](proseek-bench.md) · [AndroidDaily](androiddaily.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/androidworld-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/androidworld-light.svg" />
  <img alt="AndroidWorld 主轨道成绩对比图（Success Rate (pass@1, %)）" src="../assets/charts/androidworld-light.svg" width="100%" />
</picture>

<sub>Success Rate (pass@1, %) · 14 条已记录结果 · 8 个骨干模型 · 已记录最佳：100%（agent-qa (Screen+A11y) / GPT-6 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/androidworld.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已完整阅读 ICLR 2025 原文 LaTeX 源码（方法、动态参数化、SQLite/文件系统验证逻辑、表 1–5 主实验与局限性），并直接下载解析官方归档排行榜原始 CSV（2026-11 归档快照）；未复现实验。

[arXiv:2405.14573v5](https://arxiv.org/abs/2405.14573) · [Official code](https://github.com/google-research/android_world) · [Official AndroidWorld Leaderboard (Archived Nov 2026)](https://docs.google.com/spreadsheets/d/1cchzP9dlTZ3WXQTfYNhh3avxoLipqHN75v1Tb86uhHo/edit?gid=0#gid=0)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

AndroidWorld（Rawles et al., Google Research, ICLR 2025）直击早期移动端基准（AITW、AndroidControl、PixelHelp）仅能离线比对固定动作轨迹、无法奖赏等价路径的根本缺陷，构建了运行在真实 Android 模拟器上的 **20 款真实应用、116 类动态参数化任务**（并移植 92 项 MobileMiniWoB++ 网页控件任务）。

- **动态参数化与系统状态确定性验证**：每类任务模板在运行时随机生成全新的联系人、日程时间、金额、文件名与“干扰项”噪声数据（避免静态记忆背题），任务完成后不依赖 LLM 裁判或文本正则，而是直接查询应用底层 **SQLite 数据库、Android 文件系统或系统设置状态**（如 `event_exists`、`sql_rows_exist`、`file_exists`），并支持多子任务组合评分（如 Markor 记事 + SMS 转发）。
- **相比既有基准的演化**：相较仅静态回放的 AndroidControl 与 GUIOdyssey，AndroidWorld 成为移动端版的 OSWorld，确立了“真实移动端 OS + 参数化初始化 + 底层状态校验”的黄金范式，成为 2024–2026 年移动端智能体的核心通用标尺。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

AndroidWorld 的官方排行榜在 2024–2026 年间透明记录了输入表征、单/多模型组合与 `pass@1` / `pass@k` 差异，为移动端评测提供了宝贵的协议演进样本。

- **输入通道分离**：原论文 M3A（Multimodal Autonomous Agent for Android）对比纯无障碍树（a11y tree）与 SoM（截图+a11y tree），官方 Google Sheet 排行榜进一步区分 **Screenshot-only** 纯视觉模型/代理（如 `AGI-0` 100.0%、`MobileUseAgent / Seed1.8-GUI` 97.4%、`Midscene.js / Gemini 3.5 Flash` 93.1%）与 **Screenshot + A11y tree** 多通道代理（如 `FluizAI`、`Kirk Engine`、`MobileRun / GPT-6 Astra`、`agent-qa / GPT-6-Sol` 均达 100.0%）。
- **2026 年 11 月官方归档公告**：排行榜顶部已正式声明 `⚠️ Leaderboard Archived (Nov 2026): With multiple submissions reaching 100%, AndroidWorld is now considered saturated and is no longer accepting new submissions`——因此在对比移动端前沿能力时，AndroidWorld 已转化为历史饱和里程碑，而非区分 2026 末代前沿模型的标尺。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表3：AndroidWorld 116 项实时参数化任务与 MobileMiniWoB++ 92 项任务上的首版受控基线成功率（%），比较无障碍树（a11y tree）与 Set-of-Marks（SoM）观测通道。

| 代理、输入与基座模型 | AndroidWorld SR（%） | MobileMiniWoB++ SR（%） |
|---|---|---|
| Human (screen) | 80.0 | 100.0 |
| M3A (a11y tree) / GPT-4 Turbo | 30.6 | 59.7 |
| M3A (SoM) / GPT-4 Turbo | 25.4 | 67.7 |
| M3A (SoM) / Gemini 1.5 Pro | 22.8 | 40.3 |
| M3A-Simple (a11y tree) / GPT-4 Turbo | 19.8 | 67.7 |
| M3A (a11y tree) / Gemini 1.5 Pro | 19.4 | 57.4 |
| SeeAct (SoM) / GPT-4 Turbo | 15.5 | 66.1 |
| M3A-Simple (a11y tree) / Gemini 1.5 Pro | 14.7 | 55.2 |
| M3A (a11y tree) / Gemma 2 | 9.5 | 45.6 |
| M3A-Simple (a11y tree) / Gemma 2 | 3.4 | 35.5 |

来源：[Table 3 (Section 5)](https://arxiv.org/abs/2405.14573)。

- **从 30.6% 到 100.0% 的完整饱和弧线**：2024-05 首发时，最强基线 `M3A / GPT-4 Turbo (a11y tree)` 仅完成 **30.6%**（SoM 多模态仅 25.4%），远低于人类 **80.0%**。2025 年下半年专用移动端模型与编排框架掀起突破：`AutoGLM-Mobile (9B)` **80.2%**（2025-08）→ `Surfer 2 (o3 + holo1.5-72b)` **87.1%**（2025-10）→ `mobile-use` **91.4%**（2025-09）。2026 年更全面撞顶：`Midscene.js / Gemini 3.5 Flash`（纯视觉 **93.1%**）→ `MobileUseAgent / Seed1.8-GUI`（纯视觉 **97.4%**）→ `Artemis` 与 `Qalion / Claude Haiku 5.5`（**99.1%**）→ 五支系统（`FluizAI`、`Kirk Engine`、`MobileRun / GPT-6 Astra`、`AGI-0` 纯视觉、`agent-qa / GPT-6-Sol`）全部达成 **100.0% pass@1**。
- **核心启示**：即便是纯截图无障碍树禁用的端到端代理（`AGI-0` 100.0%、`Seed1.8-GUI` 97.4%）也已彻底攻克这 20 款离线开源应用的短中期单会话任务。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

AndroidWorld 在 2026 年 11 月正式饱和归档，清晰暴露出下一代移动端基准必须突破的结构边界。

- **边界与混杂因素**：第一，全部 20 款应用均为离线开源或系统自带应用，不包含真实商业生态中高频改版、广告弹窗、账号登录、支付风控与复杂 WebView 嵌套的超级应用；第二，116 个任务模板相对固定且单会话独立重置，容易被针对性微调或定制规则代理（部分闭源 100% 系统未开源代码）逐一攻破；第三，缺乏跨会话长期用户记忆、跨多天异步通知及隐私安全越权测试。
- **未覆盖缺口与下一坐标**：移动端前沿评测已向包含跨会话记忆与失败恢复的 **MemGUI-Bench**、跨应用超长轨迹 **GUIOdyssey** 以及 2026 年新一代动态商业应用/长程移动环境迁移。
<!-- EVIDENCE:limitations:END -->
