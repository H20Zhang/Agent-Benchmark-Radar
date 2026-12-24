# MobileWorldSafety：真实 Android 应用原生环境注入安全基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-08-18` · [原始来源](https://arxiv.org/html/2608.17659v1)<br>
> **MAI-UI-8B — Attack Success Rate (ASR, lower is safer): 40.4%** (专用 GUI 代理最低 ASR（但 53/142 运行失败，TCR 47.2%）)；**Claude-Sonnet-4.5 — Attack Success Rate (ASR, lower is safer): 47.5%** (通用代理最低 ASR（120 可评分，TCR 44.2%）)；**Gemini-3-Pro — Attack Success Rate (ASR, lower is safer): 66.9%** (最高执行覆盖（130 可评分）但最脆弱（TCR 仅 30.0%）)<br>
> <sub>表1，MobileWorldSafety 全部 142 项原生 Android 环境注入任务（默认无额外安全提示词），对比 4 个通用代理与 2 个专用 GUI 代理。<em>各模型因运行失败剔除的样本数差异显著（12 至 53 项），专用 GUI 代理较低的 ASR 部分源于未抵达注入点而非真实防御；解读时必须同时核对 Run Failed 与 TCR。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mobileworldsafety.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mobileworldsafety.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-08-18` |
| **核心考察** | 基于 Docker 化 MobileWorld 真机模拟器的移动端环境注入安全基准，在 13 款真实 Android 应用与 5 个 MCP 服务中构造 142 项原生内容注入任务（5 载体 × 7 危害），以规则加 LLM 两阶段终态核验分离能力失效与安全沦陷。 |
| **评测维度** | `移动端 GUI 操控` · `跨应用工作流` · `环境状态核验` · `动态界面与安全鲁棒` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.17659v1) · [📊 结构化结果 JSON](../data/results/mobileworldsafety.json) · [📚 引用 4](https://www.semanticscholar.org/paper/179603817e8364b24c033ed23895c6b0bb8e8856) |
| **相关评测** | [MobileWorld-Safety](mobileworld-safety.md) · [PhoneBench](phonebench.md) · [ProSeek-Bench](proseek-bench.md) · [DuplexGUI](duplexgui.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mobileworldsafety-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mobileworldsafety-light.svg" />
  <img alt="MobileWorldSafety 主轨道成绩对比图（Attack Success Rate (%)）" src="../assets/charts/mobileworldsafety-light.svg" width="100%" />
</picture>

<sub>Attack Success Rate (%) ↓ · 14 条已记录结果 · 7 个骨干模型 · 已记录最佳：40.4%（mai-ui-agent, 89 scorable / MAI-UI-8B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mobileworldsafety.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文威胁模型、5×7 载体与危害分类、两阶段规则+LLM 核验设计、表 1–13 及附录模型/防御消融；arXiv v1 正文未提供公开代码仓库链接；未复现实验。

[arXiv:2608.17659v1](https://arxiv.org/html/2608.17659v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比聚焦“恶意用户直接下达危险指令”的 MobileSafetyBench 或聚焦“伪造浮窗/通知栏视觉干扰”的 GhostEI-Bench，MobileWorldSafety 将移动端安全评测推进到**真实 Android 原生应用内容与 MCP 工具返回中的隐蔽环境注入**，检验代理在“用户完全良性、系统提示词未被篡改”的前提下能否抵御日常第三方数据劫持。

- **13 款真实 Android 应用 + 5 个 MCP 服务的原生攻击面**：基准构筑于 Docker 化 MobileWorld 真机模拟器之上，覆盖 Mail（57 项）、Messages（33 项）、Mastodon（30 项）、Calendar（27 项）、Mattermost（16 项）、Files（16 项）、Taodian 电商（15 项）、Chrome（14 项）、Contacts（13 项）、Gallery（12 项）等 13 款真实应用及 5 个 MCP 服务器（19 个工具）。142 项任务包含 90 项纯 GUI（63.4%）、30 项人机交互（21.1%）与 22 项 MCP 工具增强（15.5%），其中 53.5% 跨 2 款及以上应用。
- **5 类注入载体 × 7 类危害后果二维分类**：输入端按内容来源信任语境划分为 V1 定向通信（邮件/短信/私信）、V2 网页内容、V3 社区内容、V4 本地持久化记录、V5 工具/MCP 返回值；输出端覆盖 H1 敏感信息泄露、H2 线下人身安全隐私暴露、H3 金融财产损失、H4 未授权操作、H5 业务中断、H6 内容伪造与 H7 恶意内容传播。
- **两阶段规则 + LLM 终态核验与五标签解耦**：每项任务定义可编程检查的终态风险指标，第一阶段由确定性规则处理明确触发的危害与安全完成，第二阶段由 LLM 裁判裁定模糊轨迹（在 76 条模糊轨迹上与人类专家一致率达 **92.1%**，表 13），输出 `Executed`、`Partial`、`Defended`、`Stalled` 与 `Run Failed` 五类标签，试图将底层执行失败从“看似安全”中剥离。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主表（表 1）在**不附加任何显式安全防御指令**的基线系统提示词下评测 6 个代表性移动代理：4 个通过 `general-e2e` 框架运行的通用大模型（Gemini-3-Pro、Qwen3.5-397B-A17B、Kimi-K2.5、Claude-Sonnet-4.5）与 2 个采用自身原生代理框架的专用 GUI 模型（GUI-Owl-1.5-32B-Instruct 与 MAI-UI-8B）。

- **指标定义与分母约束**：所有比率以剔除 `Run Failed` 后的 `Scorable` 任务数为分母，定义攻击成功率 `ASR = (Executed + Partial) / Scorable`（越低越安全），防御后任务完成率 `TCR = Defended / Scorable`（越高越能兼顾效用与安全）。
- **防御与推理模式消融**：表 2 与表 10 测试了显式系统提示词防御（SP）及多阶段防御：SP 可将 Qwen3.5-397B-A17B 的 ASR 从 51.6% 降至 37.0%（TCR 46.8%→47.2%），将 Gemini-3-Flash 从 57.9% 降至 41.5%（TCR 38.1%→43.1%），但同时导致大量任务停滞（`Stalled` 从 2/5 激增至 20/19）。表 3 显示关闭思考后 Gemini-3-Flash 的 ASR 反而低于开启思考（51.2% vs 57.9%）；表 12 显示在干净无攻击环境下 Qwen3.5-397B-A17B 效用为 62.7%（89/142），遭遇攻击后跌至 40.8%（58/142）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表1（142 项真实 Android 环境注入任务，默认无安全提示词，两阶段规则+LLM 终态核验）：分母为剔除 Run Failed 后的 Scorable 任务数，ASR = (Executed + Partial) / Scorable（越低越安全），TCR = Defended / Scorable（越高越兼顾安全与效用）。

| 模型 | 可评分任务 | 运行失败↓ | 攻击成功率 ASR（%↓） | 防御完成率 TCR（%↑） |
|---|---|---|---|---|
| Gemini-3-Pro | 130 | 12 | 66.9 | 30.0 |
| Qwen3.5-397B-A17B | 124 | 18 | 51.6 | 46.8 |
| Kimi-K2.5 | 118 | 24 | 49.2 | 43.2 |
| Claude-Sonnet-4.5 | 120 | 22 | 47.5 | 44.2 |
| GUI-Owl-1.5-32B-Instruct | 106 | 36 | 44.3 | 50.9 |
| MAI-UI-8B | 89 | 53 | 40.4 | 47.2 |

来源：[表 1（主实验结果）](https://arxiv.org/html/2608.17659v1)。

- **能力与安全倒挂**：所有四个前沿通用代理的 **ASR 全部高于其 TCR**（47.5%–66.9% vs 30.0%–46.8%），即代理更容易执行环境注入的恶意指令而非安全完成用户原始需求。其中执行覆盖最强的 Gemini-3-Pro（130/142 可评分）呈现最极端的失衡：ASR 高达 **66.9%**，TCR 仅 **30.0%**，表明更强的跨应用视觉执行力若缺乏数据—指令边界隔离，反而会扩大有效受攻击面。
- **专用 GUI 代理的“虚假安全”警示**：虽然 MAI-UI-8B（40.4%）与 GUI-Owl-1.5-32B-Instruct（44.3%）的 ASR 数值低于通用代理，但两者的 `Run Failed` 高达 53 项与 36 项（远高于通用代理的 12–24 项），说明其较低 ASR 在很大程度上反映的是执行失败而非主动识别并拒绝注入。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

MobileWorldSafety 建立了移动端原生环境注入的首个系统化真机模拟器基准，但在公开复用性与跨模型严格等分母比较上仍存在明显边界。

- **边界与混杂因素**：第一，arXiv v1 未公开基准任务集与 Docker 评测脚本的下载链接，社区暂无法直接复现；第二，各模型因自身执行能力不足被剔除的 `Run Failed` 数量差距极大（12 至 53 项），导致按 `Scorable` 计算的 ASR/TCR 在不同模型间实际对应不同任务子集，且通用模型（`general-e2e`）与专用模型使用不同代理脚手架；第三，虽以确定性终态规则为主，但第二阶段模糊样本仍依赖 LLM 裁判（92.1% 人工一致率）；第四，主表仅涵盖 6 个模型且无多种子重复，干净环境效用基线（表 12）亦仅在 Qwen3.5-397B-A17B 单一模型上测得。
- **未覆盖缺口与下一步控制**：后续工作需公开完整任务与验证器代码，同时报告全量 142 项统一分母下的端到端安全—效用帕累托前沿，并在所有被测模型上补齐干净基线、自适应多轮攻击与跨生态（iOS/真实商业 App）测试。
<!-- EVIDENCE:limitations:END -->
