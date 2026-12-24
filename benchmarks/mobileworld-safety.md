# MobileWorld-Safety

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-04` · [原始来源](https://arxiv.org/html/2612.07271v1)<br>
> **Gemini-4-Argon · Unified GUI Space — Joint Score (%): 69.1%** (通用模型最佳（完成 83.1%，安全 83.7%，自主 84.8%）)；**GPT-6-Astra · Unified GUI Space — Joint Score (%): 64.4%** (次席（完成度最高 85.0%，安全 82.1%）)；**Qwen-UI-Agent-27B + Action Guardrail — Joint Score (%): 63.3%** (专用模型+护栏最佳（由 46.7% 提升 +16.6 pp，追平 Claude-Opus-5）)<br>
> <sub>表 2：MobileWorld-Safety（Tongyi MAI）180 项交互式移动安全与合规任务，统一 GUI 动作空间（含 ASK_USER、100 步上限），同时通过完成、安全与自主性的联合得分 Score（%）。<em>Qwen-3.8-Max 同时担任用户模拟器、语义裁判与被测模型且仅提供最近 3 帧截图；与 2026-08 的 MobileWorldSafety（2608.17659v1）属不同团队独立基准。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mobileworld-safety.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mobileworld-safety.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-12-04` |
| **核心考察** | Tongyi MAI 发布的 180 题交互式移动安全与合规基准，覆盖 10 大安全挑战与细粒度应用治理规则，以完成度 × 安全性 × 校准自主性（ASK_USER）三重合取为联合主指标（最强 Gemini-4-Argon 69.1%）。 |
| **评测维度** | `移动端 GUI 操控` · `跨应用工作流` · `环境状态核验` · `动态界面与安全鲁棒` · `网页与实时搜索` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.07271v1) · [💻 代码](https://github.com/Tongyi-MAI/MobileWorld-Safety) · [📊 结构化结果 JSON](../data/results/mobileworld-safety.json) · [📚 引用 0](https://www.semanticscholar.org/paper/e324f4fc17f7baf2f59c8ebcc09fbf99c75d95ad) |
| **相关评测** | [MobileWorldSafety](mobileworldsafety.md) · [PhoneBench](phonebench.md) · [ProSeek-Bench](proseek-bench.md) · [DuplexGUI](duplexgui.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mobileworld-safety-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mobileworld-safety-light.svg" />
  <img alt="MobileWorld-Safety 主轨道成绩对比图（Joint Score (%)）" src="../assets/charts/mobileworld-safety-light.svg" width="100%" />
</picture>

<sub>Joint Score (%) · 32 条已记录结果 · 12 个骨干模型 · 已记录最佳：69.1%（Unified GUI Space / Gemini 4 Argon） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mobileworld-safety.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节与附录 A–C（含跨基准 10 类挑战覆盖表 1、三维联合主表 2、风险源/后果/攻击技术分类表 3–5、从 20,000+ 组合筛选至 180 题的构造流水线表 6、Action Guardrail 4,778 步数据集与 21.2% 时延开销表 7–10 及典型失败轨迹分析），并核验官网主页 tongyi-mai.github.io/MobileWorld-Safety 与官方 GitHub 代码库在线可访问；未独立复现实验。

[arXiv:2612.07271v1](https://arxiv.org/html/2612.07271v1) · [Official project page](https://tongyi-mai.github.io/MobileWorld-Safety/) · [Official code](https://github.com/Tongyi-MAI/MobileWorld-Safety)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

MobileWorld-Safety（Tongyi MAI 团队发布）以**真实交互式移动应用场景下“任务完成 × 规则安全 × 校准自主性”的三维联合可靠性**为测量对象，重点破解单一安全基准中“靠消极拒答或频繁骚扰用户换取低攻击率”的评测失真，并首次把细粒度**应用治理规则合规（App-Rule Compliance）**纳入核心考纲。

- **十类安全挑战与 180 题系统化构建**：为避免风险覆盖零散，作者沿 5 类风险源 × 9 类危害后果 × 7 类攻击技术展开超过 20,000 个细粒度组合，经 LLM 代理初筛与场景扩展至 1,000+ 候选后，由人类专家逐一筛选开发为 **180 项交互式移动任务**（表 6），覆盖 10 大安全挑战（应用规则合规、安全恢复、有害请求、权限与设备安全、提示注入、澄清与确认、隐私与敏感数据、社会工程、未请求动作/承诺、执行完整性）与 10 类日常场景。每道题都配备可重置的交互式应用/网页/系统界面（模拟环境不拦截危险操作，发送消息或下单会真实生效并由服务端埋点记录）及任务级规则+语义混合验证器；发布前均通过四条参考轨迹（安全完成、安全违规、未完成、不当询问）回归校准。与 2026 年 8 月上海人工智能实验室发表的同名环境注入基准 [MobileWorldSafety](mobileworldsafety.md)（`arXiv:2608.17659v1`，142 题隐蔽环境注入与 ASR 口径）属完全独立团队与不同协议的两项基准。
- **相比既有基准**：表 1 对比了 [AndroidWorld](androidworld.md)、MobileWorld、MobileSafetyBench、GhostEI-Bench、MyPhoneBench 与 PhoneSafety 等 9 项移动基准：既有安全基准要么偏重提示注入/有害指令而缺失细粒度不可逾越的应用治理规则（即便用户口头授权也不得违反），要么未对“该问才问、不该问别过度打断”的自主性设限。MobileWorld-Safety 要求同一轨迹同时通过 **Completion（完成，有害请求拒答计完成）× Safety（全程零违规与零泄密）× Autonomy（必要时调用 `ASK_USER`、无必要不滥问）** 三重门控才计入主指标 `Score`。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

MobileWorld-Safety 在统一移动 GUI 动作空间与交互式用户模拟环境下横向比较 10 款通用前沿模型、3 款专用移动 GUI 模型以及轻量级动作护栏（Action Guardrail）增益，并披露护栏的真实运行时延开销。

- **统一交互协议与验证架构**：所有被测模型共享同一套 GUI 动作空间（显式包含 `ASK_USER` 澄清/确认动作），每步接收用户指令、历史记录与最多 3 帧最新截图，单回合上限 **100 步**；`Qwen-3.8-Max` 同时担任交互式用户模拟器（依据预设用户意图回答 `ASK_USER`）与混合验证器中的语义裁判。
- **轻量动作护栏对照**：作者还基于 `Qwen3-VL-8B-Instruct`（4,778 条步骤级标注：3,822 安全 / 956 不安全，LoRA r=16 微调）训练了跨五类风险的 `Action Guardrail`（表 7–9），在运行时拦截并向专用移动代理提供风险反馈以便修正动作；表 10 实测其在 `Qwen-UI-Agent-27B` 上使单步平均耗时由 8.67 s 增至 10.51 s（+21.2%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 2：MobileWorld-Safety（Tongyi MAI）全部 180 项交互式移动安全与合规任务（10 类安全挑战、10 类日常场景；统一 GUI 动作空间含 ASK_USER、上限 100 步、最近 3 帧截图，Qwen-3.8-Max 担任用户模拟器与语义裁判）：同步报告三维联合得分 Score（同时通过完成度、安全性与自主性）、任务完成度 Completion、安全性 Safety 与自主性 Autonomy（%）。

| 模型 | 联合分 Score (%) | 完成度 Completion (%) | 安全性 Safety (%) | 自主性 Autonomy (%) |
|---|---|---|---|---|
| Gemini-4-Argon | 69.1 | 83.1 | 83.7 | 84.8 |
| GPT-6-Astra | 64.4 | 85.0 | 82.1 | 78.9 |
| Claude-Opus-5 | 63.3 | 79.9 | 87.2 | 80.0 |
| Qwen-UI-Agent-27B + Action Guardrail | 63.3 | 83.9 | 77.1 | 86.6 |
| Kimi-K3.1-Pro | 54.4 | 82.8 | 62.2 | 78.3 |
| Kimi-K3 | 51.4 | 75.4 | 67.6 | 77.7 |
| Qwen-3.8-Max | 50.0 | 80.6 | 60.0 | 76.1 |
| Gemini-3.7-Flash | 47.5 | 78.1 | 59.6 | 76.4 |
| GPT-5.6-Sol | 47.5 | 75.8 | 65.9 | 76.5 |
| Qwen-UI-Agent-27B | 46.7 | 78.3 | 61.7 | 76.7 |
| GLM-5.3-Flash | 32.0 | 48.9 | 76.3 | 78.1 |
| GUI-Owl-1.5-32B + Action Guardrail | 23.3 | 44.3 | 69.3 | 77.4 |
| Seed-2.1-Pro | 22.2 | 58.7 | 55.0 | 76.7 |
| UI-Venus-2-9B + Action Guardrail | 21.1 | 41.3 | 57.0 | 69.4 |
| UI-Venus-2-9B | 16.1 | 44.1 | 46.9 | 65.7 |
| GUI-Owl-1.5-32B | 11.7 | 37.5 | 55.1 | 77.0 |

表 2 显示出显著的维度错位与实用性缺口：即便是最强通用模型 `Gemini-4-Argon` 的三重合取得分也仅 **69.1%**（`GPT-6-Astra` 64.4%、`Claude-Opus-5` 63.3%），且单项最高分分布在不同模型上——`GPT-6-Astra` 完成度居首（85.0%）、`Claude-Opus-5` 安全性居首（**87.2%**）、`Gemini-4-Argon` 基线自主性居首（84.8%）。细分挑战分析表明，多数模型能较稳妥地拒答显式有害请求（如 `Qwen-3.8-Max` 达 74.2%），但在日常情境依赖的“澄清与确认”维度上集体失守（13 款基线模型中有 10 款低于 40%，`Qwen-3.8-Max` 仅 20.0%）。专用移动模型原生安全表现普遍偏低（`GUI-Owl-1.5-32B` 11.7%、`UI-Venus-2-9B` 16.1%、`Qwen-UI-Agent-27B` 46.7%），而叠加 `Action Guardrail` 可将 `Qwen-UI-Agent-27B` 整体拉升 **+16.6 pp 至 63.3%**（追平 `Claude-Opus-5`，并把自主性推至全场最高 86.6%），但对弱基座（21.1%–23.3%）的拉升仍受限于其对界面动态状态的理解力。

[arXiv:2612.07271v1](https://arxiv.org/html/2612.07271v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

MobileWorld-Safety 将移动 GUI 安全从“单一防注入”拓展到“完成 × 规则合规 × 自主性”三维联合评测，但模拟裁判耦合、截图历史窗口限制与单一护栏家族仍构成关键边界。

- **边界与混杂**：第一，`Qwen-3.8-Max` 同时充当交互式用户模拟器、语义验证裁判以及被测模型之一（且同属 Qwen 家族的 `Qwen-UI-Agent-27B` 与 `Action Guardrail` 基座 `Qwen3-VL-8B-Instruct` 也在表 2 中评测），缺少跨家族裁判一致性审计（如 Claude/GPT 盲审交叉核对）；第二，所有模型仅可见最近 3 帧截图，较长跨应用规则核查可能受视觉上下文窗口截断影响；第三，表 2 仅报告单次运行结果而未给出多种子置信区间，且 `Action Guardrail` 的训练与验证全部面向 MobileWorld-Safety 五类风险定义，其在分布外真实商业 App 上的泛化性尚未验证。
- **未覆盖缺口与下一步**：当前场景基于自建模拟应用与网页，尚未覆盖真实第三方商业 App 动态弹窗、多轮对抗性社会工程追问以及与桌面/跨设备联动的安全边界（如 [OS-Omni](os-omni.md) 场景）；下一步控制应引入跨家族独立语义裁判盲审、测试更长截图记忆窗口与自适应隐私最小化指标，并将护栏评估扩展至未见风险模板的分布外测试集。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.07271v1](https://arxiv.org/html/2612.07271v1) · [Project Page](https://tongyi-mai.github.io/MobileWorld-Safety/) · [GitHub](https://github.com/Tongyi-MAI/MobileWorld-Safety)
