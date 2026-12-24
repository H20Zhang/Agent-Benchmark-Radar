# RecurSciBench：面向数据驱动科研的递归自进化智能体冻结迁移评测基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-24` · [原始来源](https://arxiv.org/html/2611.32508v1)<br>
> **SIA-H (Initial) / GLM-5.3-Flash — G-test Mean Task Score S*: 0.5178** (±0.0046 SE；其 F-evolved 退化至 0.4995（Δ* = -3.34%，8/12 胜负）)；**EvoScientist (F-evolved) / GLM-5.3-Flash — G-test Mean Task Score S*: 0.5112** (Δ* = +1.42%（9/11 胜负）；其 Chem.-F 跨领域进化达 0.5159（+2.24%）)<br>
> <sub>表 2、表 3 与表 S1，在固定 GLM-5.3-Flash 骨干下，4 套递归自进化框架于 20 项独立建模测试任务（G-test，每领域 5 题）上的平均归一化任务分 S*（参考基线=0.5，最优=1.0）与进化增益 Δ*（%）。<em>仅开放线上平台榜单而暂未提供可下载代码与任务仓库；单一 GLM-5.3-Flash 骨干与任务生成模型同族，测试集规模仅 N=20 且四套系统在演化阶段可访问的验证分反馈不对称。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](recurscibench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/recurscibench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-24` |
| **核心考察** | 面向数据驱动科研递归自进化（RSI）智能体的冻结状态迁移评测基准，含物理、化学、地球与空间、生命科学 4 领域 58 个任务族（96 项可执行任务），检验同类、跨类与跨领域迁移泛化。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `ML Engineering` · `代码与研究仓库` · `回答质量` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.32508v1) · [🏆 榜单](https://www.scihorizon.cn/SelfEvolution) · [📊 结构化结果 JSON](../data/results/recurscibench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/0cf0991f255d50cfe1146e15563061d08a0955b8) |
| **相关评测** | [RSI-Exam 1.0](rsi-exam.md) · [DA-Code](da-code.md) · [AutoResearch Arena](autoresearch-arena.md) · [DeltaScience](deltascience.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/recurscibench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/recurscibench-light.svg" />
  <img alt="RecurSciBench 主轨道成绩对比图（Mean Task Score (0–1)）" src="../assets/charts/recurscibench-light.svg" width="100%" />
</picture>

<sub>Mean Task Score (0–1) · 20 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.5178（SIA-H (Initial) / GLM-5.3-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/recurscibench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 与 PDF（摘要、RecurSciPipe 四代理构建与 7 门控校验、58 个任务族/96 项可执行科学任务、冻结状态迁移形式化定义、表 1–3 及表 S1 全量数值与误差分析），并核验线上榜单平台 scihorizon.cn/SelfEvolution 可访问且确认 v1 尚未公开发布可下载 GitHub/HuggingFace 代码与任务归档；未复现实验。

[arXiv:2611.32508v1](https://arxiv.org/html/2611.32508v1) · [Official Leaderboard Platform](https://www.scihorizon.cn/SelfEvolution)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

RecurSciBench 将数据驱动科研智能体的测量对象从“单任务内反复试错刷分”转向**递归自进化（RSI）智能体在冻结演化状态后的跨任务、跨类型与跨学科泛化迁移**，直接检验自进化产出的是可迁移的通用科研能力还是针对源任务的局部过拟合。

- **RecurSciPipe 与 58 任务族 / 96 项可执行任务**：由 `GLM-5.3` 驱动的四代理流水线（`SciDataProfiler`、`SciTaskDesigner`、`SciTaskBuilder`、`SciTaskReviewer`，配 4 项执行门控 + 3 项科学有效性审查）基于真实科研数据集构建覆盖物理、化学、地球与空间、生命科学四大领域的 58 个任务族。其中 `G-evolve` 含 38 个成对任务族（每族含 1 项数据分析任务 `A` 与 1 项建模预测任务 `F`，共 76 项），`G-test` 含 20 项独立建模任务 `F`（每领域 5 题）。
- **冻结状态迁移协议与归一化指标**：将智能体状态形式化为 $(R_t, M_t, H_t, I_t, \theta_t)$（历史解、记忆、脚手架、改进器与固定权重）。系统先在 6 种 `G-evolve` 源集合（全 F、全 A、及四领域单域 F）上按各自原生流程演化，得到 24 个演化状态后彻底冻结，在无测试时演化的离线环境中盲测 `G-test`。每题原始误差相对参考基线归一化为 $q^* = e_{\text{ref}}/(e_{\text{ref}} + e^*)$（参考基线=0.5，理论最优=1.0），并计算平均任务分 $S^*$ 与逐题百分比进化增益 $\Delta^*$。
- **相比既有基准的演化**：相比 `MLE-Bench`、`AI4AI-Bench` 与 `DSArena` 评测静态智能体或单题内迭代，RecurSciBench 首次设立了演化集与独立测试集隔离的科研 RSI 迁移坐标系，区分记忆更新、脚手架演化与元改进器演化的真实泛化代价。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

全部 4 套代表性 RSI 系统（`EvoScientist` 更新记忆+脚手架、`SIA-H` 仅更新脚手架、`HyperAgents` 更新记忆+脚手架+改进器、`InternAgent-1.5` 仅更新记忆）均绑定固定权重的 `GLM-5.3-Flash`（开启思考与 high 推理强度），在离线容器（单张 A800 GPU、15 逻辑 CPU、96 GiB 内存、单题 6 小时时限）中对 `G-test` 20 题做最多 3 次有效重复运行。

- **主轨道与多情景分轨**：本雷达将 `within-type-f-evolved-score`（4 套系统的 Initial 与 F-evolved 在 20 题 `G-test` 上的 $S^*$）设为主轨道，并将进化增益 $\Delta^*$（%）、跨类型迁移（A-evolved）与跨领域迁移（如 Chemistry-F）拆分至独立轨道，不混合不同迁移情景。
- **关键协议不对称性**：四套 RSI 框架保留了各自原生演化机制，导致（1）演化阶段对 `G-evolve` 验证分数的访问权限并不一致（`EvoScientist` 为 0 项验证分、`SIA-H` 为 2 项、`HyperAgents` 与 `InternAgent-1.5` 为 5 项）；（2）单题测试 Token 开销相差逾十倍（`HyperAgents` 约 0.68–1.16M 输入 Token，`InternAgent-1.5` 高达 12.07–14.81M）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 2（RecurSciBench G-test 20 项独立建模测试任务，物理/生命/地球/化学每领域 5 题，固定 GLM-5.3-Flash 高推理强度离线单 A800 GPU 评测；S* 归一化至参考=0.5、最优=1.0；SIA-H A-evolved 排除 1 项无有效运行任务）：初始态、跨类型 A-evolved 与同类 F-evolved 的平均任务分 S* 与进化增益 Δ*（%）。

| 智能体与状态 | 总均分 S* | 物理 | 生命 | 地球 | 化学 | 进化增益 Δ*（%） |
|---|---|---|---|---|---|---|
| EvoScientist (Initial) | 0.5053 | 0.5050 | 0.5001 | 0.5151 | 0.5008 | — |
| EvoScientist (A-evolved) | 0.5090 | 0.5266 | 0.4912 | 0.5252 | 0.4928 | +1.13 |
| EvoScientist (F-evolved) | 0.5112 | 0.5261 | 0.4911 | 0.5159 | 0.5117 | +1.42 |
| SIA-H (Initial) | 0.5178 | 0.5200 | 0.4987 | 0.5347 | 0.5177 | — |
| SIA-H (A-evolved) | 0.5012 | 0.5135 | 0.4762 | 0.5257 | 0.4920 | -2.74 |
| SIA-H (F-evolved) | 0.4995 | 0.4890 | 0.4913 | 0.5249 | 0.4927 | -3.34 |
| HyperAgents (Initial) | 0.5021 | 0.5080 | 0.4993 | 0.5119 | 0.4892 | — |
| HyperAgents (A-evolved) | 0.5037 | 0.5204 | 0.4873 | 0.5262 | 0.4808 | +0.55 |
| HyperAgents (F-evolved) | 0.4931 | 0.5012 | 0.4841 | 0.5051 | 0.4822 | -1.64 |
| InternAgent-1.5 (Initial) | 0.4903 | 0.4847 | 0.4772 | 0.5047 | 0.4947 | — |
| InternAgent-1.5 (A-evolved) | 0.4888 | 0.4993 | 0.4805 | 0.4919 | 0.4834 | -0.13 |
| InternAgent-1.5 (F-evolved) | 0.4939 | 0.5026 | 0.4796 | 0.5060 | 0.4873 | +1.05 |

来源：[Table 2 (Within-Type & Cross-Type Transfer); Tables 3 & S1](https://arxiv.org/html/2611.32508v1)。

- **结果支持的核心结论**：（1）**冻结自进化迁移整体微弱且极不稳定**：跨表 2 与表 3 全部 24 个演化状态，$\Delta^*$ 分布在 `-3.34%` 至 `+2.62%`，整整一半状态呈负增益，且没有任何一个 F-evolved 状态超过未演化的 `SIA-H (Initial)`（0.5178）；（2）**逐题退化普遍存在**：全部 24 个演化状态均在 20 道测试题中的至少 8 道上退化（例如 `EvoScientist` 的 F-evolved 胜负比仅 9/11，表 3 的 Chem.-F 虽达最高演化分 0.5159 / `+2.24%` 却仍有 8 胜 12 负，靠物理域 `+7.28%` 少数大幅提升拉高均值）；（3）**演化对象决定迁移稳健性**：`EvoScientist` 6 个演化状态全部正增益（`+0.39%` 至 `+2.24%`），而仅改写脚手架的 `SIA-H` 6 个状态全部退化（`-3.34%` 至 `-0.46%`）且输入 Token 从 2.74M 暴涨至 6.98M–10.48M。
- **最强替代解释**：表 S1 显示多次重复运行的标准误在 0.004–0.008 量级，在 $N=20$（单领域仅 5 题）下，大部分正负 1%–2% 的整体差异逼近抽样噪声边界；且 `SIA-H` 较高的初始基线（0.5178）天然压缩了进一步上升空间并放大均值回归风险。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

RecurSciBench 为数据驱动科研的递归自进化提供了清晰的反过拟合基准，但数据开放度、单一骨干与小样本测试集限制了当前结论的外推力度。

- **边界与混杂因素**：第一，尽管官方提供了可访问的线上评测平台（`scihorizon.cn/SelfEvolution`），但 v1 尚未发布可下载的 GitHub 代码库、RecurSciPipe 提示词或 96 项任务数据归档，阻碍第三方本地复现与独立审计；第二，全部实验仅绑定单一 `GLM-5.3-Flash` 骨干，且与生成 96 项任务的 `GLM-5.3` 同源，无法排除同族模型分布偏好；第三，`G-test` 仅 20 题（每学科 5 题），单题极值即可扭转总增益符号；第四，四套系统在 `G-evolve` 上可读取的验证分数量与测试时 Token 开销存在显著不对称。
- **未覆盖缺口与下一步控制**：下一步应公开 96 项任务包、容器与评判脚本，将 `G-test` 扩展至更大样本量以缩小置信区间，在多个非 GLM 家族前沿骨干上重复验证，并控制统一的演化验证反馈次数与总 Token 预算。
<!-- EVIDENCE:limitations:END -->
