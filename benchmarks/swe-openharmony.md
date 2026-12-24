# SWE-OpenHarmony

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-13` · [原始来源](https://arxiv.org/html/2612.20489v1)<br>
> **OpenCode 1.17.20 · GPT-5.6-Sol — Functional Points Pass (301 pts): 37.5%** (最高配置（113/301 功能点、11/70 完整 Spec，均耗时 317.5s）)；**Pi 0.80.6 · GLM-5.2 — Functional Points Pass (301 pts): 29.9%** (开源最高（90/301、9/70 Full；换用 OpenCode 骤降至 17.6%、3/70）)<br>
> <sub>表 3，4 模型 × 2 脚手架（OpenCode 1.17.20 / Pi 0.80.6）在全部 70 项 OpenHarmony ArkTS Spec 与 301 个设备可执行 Hypium 功能点上的通过率。<em>仅覆盖 7 款离线确定性应用与 4 款中等推理努力模型单次运行，未含跨 Spec 共享路由回归测试。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-openharmony.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-openharmony.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-13` |
| **核心考察** | 经 HomeTrans 跨生态协议将 7 款开源 Android 应用行为迁移为 OpenHarmony 原生 ArkTS 任务包（7 套 UI Base、70 项 Spec、301 个设备可执行 Hypium 功能点）；560 次跨模型-脚手架运行中 97.9% 可编译却仅 8.9% 完整解决，最强配置仅通过 37.5% 功能点且排名随脚手架反转。 |
| **评测维度** | `代码生成与算法` · `仓库级工程与特性` · `多语言代码工程` · `测试生成与验证` · `代码与研究仓库` · `多模态与 GUI` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.20489v1) · [💻 代码](https://github.com/SMAT-Lab/SWE-OpenHarmony) · [📊 结构化结果 JSON](../data/results/swe-openharmony.json) · [📚 引用 0](https://www.semanticscholar.org/paper/b1d0e90e721d95066e3ad9e771e12acc7c7388df) |
| **相关评测** | [Spec2Repo](spec2repo.md) · [SpaghettiCodeBench](spaghetticodebench.md) · [CyberPlayground](cyberplayground.md) · [MedSWE-Bench](medswe-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-openharmony-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-openharmony-light.svg" />
  <img alt="SWE-OpenHarmony 主轨道成绩对比图（Functional Points Pass (%)）" src="../assets/charts/swe-openharmony-light.svg" width="100%" />
</picture>

<sub>Functional Points Pass (%) · 16 条已记录结果 · 4 个骨干模型 · 已记录最佳：37.5%（OpenCode 1.17.20 / GPT-5.6 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-openharmony.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（arXiv:2612.20489v1 全部 6 节，含跨生态构造属性对比表 1、7 款目标应用规模与功能点统计表 2、70 项规格 × 8 组模型-脚手架配置共 560 次运行的完整评测结果表 3 及讨论与局限第 5 节），并核验官方 GitHub 代码仓库在线可访问；未独立复现实验。

[arXiv:2612.20489v1](https://arxiv.org/html/2612.20489v1) · [Official benchmark & Hypium suite](https://github.com/SMAT-Lab/SWE-OpenHarmony)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

SWE-OpenHarmony 以**编码代理在低资源新兴移动生态（OpenHarmony / ArkTS）中按行为规格端到端实现真实应用工作流的能力**为测量对象，重点区分“生成可编译 UI 代码”与“在真实模拟器上完整实现跨页面交互、持久化与状态传播行为”之间的鸿沟。

- **HomeTrans 四阶段跨生态构造协议**：针对 OpenHarmony 等新兴生态虽有海量商业应用却缺乏公开开源历史（仅约 1,577 个独特 ArkTS 仓）与成套回归测试的构造难题，作者提出 **HomeTrans** 协议：从 7 款高星开源 Android 应用（Amaze 文件管理、Feeder RSS、Markor Markdown、MyExpenses 记账、Notally 笔记、Quillpad 笔记、UHabits 习惯追踪；Android 源码 8.1–141.2 KLOC）的源码与运行期 GUI 轨迹出发，经**UI 对齐、功能点与行为需求抽取、Hypium 端到端设备测试生成、测试驱动金标构造**四阶段，生成完整目标原生任务包（可运行 ArkTS UI Base 脚手架、代理可见行为契约 Public Spec、设备可执行 Hypium 评测器与验证金标实现）。每项任务仅在“全部功能点测试均能触达目标控件、在金标上全过且在初始 UI Base 上行为失败”时方可准入。最终数据集包含 **7 套 UI Base**（1,743–4,997 行 ArkTS）、**70 项独立可完成 Spec**（每应用 10 项）与 **301 个细粒度功能点**，且全部 70 项 Spec 均经作者与一名独立开发者双人复核确认真实合理。
- **相比既有基准**：相比依赖成熟目标仓既有历史与测试的 [SWE-bench](swe-bench.md)、[FeatureBench](featurebench.md)、[SWE-rebench v2](swe-rebench-v2.md) 与依赖工业 iOS 代码库的 [SWE-Bench Mobile](swe-bench-mobile.md)，SWE-OpenHarmony 首次通过跨生态行为迁移在目标历史稀缺的新兴 ArkTS 生态中构建带真机 Hypium 行为断言的端到端编码基准，打破“只能测高资源成熟语言”的构造瓶颈。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

SWE-OpenHarmony 通过全因子“4 模型 × 2 互补编码脚手架”交叉矩阵与统一真机模拟器构建/测试管线，显式拆解候选生成、编译修复与行为实现三阶段失败，并隔离模型能力与脚手架交互的影响。

- **交叉评测矩阵与设备执行环境**：评测覆盖 4 款模型（`GPT-5.6-Sol`、`GLM-5.2`、`MiniMax-M3`、`Kimi-2.7`）与 2 套定位互补的开源编码代理脚手架：**OpenCode 1.17.20**（功能完备的集成编码环境）与 **Pi 0.80.6**（极简可扩展脚手架），全部采用中等推理努力（medium）、无额外词元或轮次硬上限，在 **OpenHarmony Command Line Tools 6.1.1 Release + API 21 模拟器**上自主交互并最多允许 3 次编译失败修复，总计 **8 配置 × 70 Spec = 560 次独立运行**。
- **四态失败链与双粒度评分**：每次运行严格归入互斥四态——`ND`（未产生代码修改）、`BF`（编译失败）、`TF`（编译通过但未全部满足功能点）与 `Full`（该 Spec 映射的全部 Hypium 功能点全部通过）；核心指标包括细粒度**功能点通过率（Points / 301, %）**与严格**全规格解决率（Full / 70, %）**。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3（arXiv:2612.20489v1，全部 70 项 OpenHarmony 应用 Spec 与 301 个 Hypium 设备可执行功能点，OpenHarmony CLT 6.1.1 + API 21 模拟器，4 模型 × 2 脚手架共 560 次中等推理努力单次运行）：各配置的互斥失败链计数（ND 未修改 / BF 编译失败 / TF 编译但功能不全）、全规格通过数 Full（/70）、功能点通过数及占比 Points（/301, %）、单次词元（非缓存/缓存/输出，百万）与平均耗时（秒）。

| 配置 | ND/BF/TF | Full (/70) | Points (/301, %) | Tokens/run (M) | Sec. |
|---|---|---|---|---|---|
| GPT-5.6-Sol / OpenCode | 0/2/57 | 11 | 113 (37.5) | 0.097/1.208/0.006 | 317.5 |
| GPT-5.6-Sol / Pi | 5/5/53 | 7 | 97 (32.2) | 0.045/0.280/0.005 | 259.3 |
| GLM-5.2 / Pi | 0/0/61 | 9 | 90 (29.9) | 0.450/1.602/0.016 | 788.6 |
| Kimi-2.7 / OpenCode | 0/0/67 | 3 | 67 (22.3) | 0.075/1.807/0.011 | 431.6 |
| MiniMax-M3 / OpenCode | 1/0/61 | 8 | 62 (20.6) | 0.273/3.110/0.014 | 683.0 |
| MiniMax-M3 / Pi | 3/3/59 | 5 | 55 (18.3) | 0.086/1.913/0.013 | 603.6 |
| GLM-5.2 / OpenCode | 0/0/67 | 3 | 53 (17.6) | 0.555/2.486/0.015 | 960.6 |
| Kimi-2.7 / Pi | 30/1/35 | 4 | 46 (15.3) | 0.108/1.058/0.010 | 343.2 |

560 次跨模型-脚手架运行揭示了低资源移动生态中突出的“可编译≠可用”鸿沟：全矩阵平均仅通过 **24.2%** 功能点（583/2,408）与 **8.9%** 完整规格（50/560），最强配置 `GPT-5.6-Sol / OpenCode` 也仅通过 **113/301 功能点（37.5%）**并完整解决 **11/70 项 Spec（15.7%）**。在全部 521 次产生代码改动的运行中，高达 **510 次（97.9%）成功编译通过**，但其中 **460 次（88.3%）在 Hypium 模拟器行为验证中功能不全**——代理往往保留了可编译 UI 壳却遗漏后续页面导航、应用重启持久化、文件落盘或关联状态更新。同时，**模型排名在不同脚手架间发生剧烈反转**：`GLM-5.2` 在极简 `Pi` 脚手架上取得 **29.9%** 功能点与 **9/70 Full**（全场第二），但在 `OpenCode` 上骤降至 **17.6%** 与 **3/70 Full**；相反，`Kimi-2.7` 在 `Pi` 上出现高达 **30/70 次未做任何修改即停止（ND）**，证实新兴生态编码评测必须将模型与脚手架作为联合配置报告。

[arXiv:2612.20489v1](https://arxiv.org/html/2612.20489v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

SWE-OpenHarmony 为低资源新兴平台构建可执行端到端编码基准提供了可复用的跨生态范式，但应用数量、单次运行方差与平台范围构成了明确边界。

- **边界与混杂**：全集仅覆盖 7 款离线确定性应用（每款 10 项 Spec 共享同一 UI Base，且单项 Spec 评测主要检查所映射功能点，未全面检验改动对同应用其他路由的回归破坏）；560 次主实验每配置每题仅运行 1 次且采用 `medium` 推理努力，缺乏多次重复以量化排名稳定性；受测模型仅 4 款（未纳入 `Claude Opus 5.5`、`GPT-6`、`Gemini 4` 或 `DeepSeek-V4.1`），且 7 套目标 UI Base 与测试均由 Android 行为迁移生成而非原生开源社区提交历史。
- **未覆盖缺口与下一步**：当前任务排除了需要外部账号登录、云端不稳定服务与真实设备硬件传感器路径的交互场景，也仅在 Android → OpenHarmony 单一跨生态方向上实例化；下一步控制应纳入更多前沿模型与多次重复采样、增加跨 Spec 全局回归检验，并将 HomeTrans 推广至更多新兴系统/嵌入式 GUI 生态。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.20489v1](https://arxiv.org/html/2612.20489v1) · [GitHub](https://github.com/SMAT-Lab/SWE-OpenHarmony)
