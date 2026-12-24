# AutoResearch Arena

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-07` · [原始来源](https://arxiv.org/html/2612.10395v1)<br>
> **ARIS (4-backbone pool) — Normalized Best b_T (0–1): 0.450** (可用率 100% (20/20)；MountainCar 最高 93.68（DeepSeek-V4）)；**DrClaw (4-backbone pool) — Normalized Best b_T (0–1): 0.418** (最高 ECC 0.725 / SC 0.825、TDC AUROC 0.8493 与 PsyDef F1 0.2282)<br>
> <sub>表 5、表 6、表 A4–A6：7 套原生科研框架 × 5 项任务 × 4 款骨干（140 组条件、125 组有效）的归一化峰值、可用率与六维过程剖析。<em>未拉齐各框架算力预算与重试次数，过程评估依赖单 LLM 裁判且缺乏人类专家真值（双裁判 κ=0.355–0.694）。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](autoresearch-arena.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/autoresearch-arena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-07` |
| **核心考察** | 以 5 项从头主导计算科研任务、7 套原生工作流科研框架与 4 款骨干（140 组条件、125 组有效）构建证据链式评估接口，并列测度终态成绩、归一化轨迹、六维过程闭合与双裁判/日志敏感度审计。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `ML Engineering` · `代码与研究仓库` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.10395v1) · [💻 代码](https://github.com/agentos-openlab/researchclaweval-arena) · [🏆 榜单](https://agentos-openlab.github.io/autoresearch-arena/) · [📊 结构化结果 JSON](../data/results/autoresearch-arena.json) · [📚 引用 0](https://www.semanticscholar.org/paper/18bc2bd596ae0c5c8947b1c218d547868668fc61) |
| **相关评测** | [RSI-Exam 1.0](rsi-exam.md) · [DA-Code](da-code.md) · [DeltaScience](deltascience.md) · [RSI4S-Bench](rsi4s-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/autoresearch-arena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/autoresearch-arena-light.svg" />
  <img alt="AutoResearch Arena 主轨道成绩对比图（Normalized Best b_T (0–1)）" src="../assets/charts/autoresearch-arena-light.svg" width="100%" />
</picture>

<sub>Normalized Best b_T (0–1) · 29 条已记录结果 · 3 个骨干模型 · 已记录最佳：0.45（ARIS） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/autoresearch-arena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 7 节与附录 A.1–A.5（含表 1 竞品对比、表 2 六维过程评估与证据角色、表 3 五项计算科研任务规范、表 4 七套科研代理架构对比、表 5–6 全部 140 组条件可用率与分任务终态成绩、表 7–8 双裁判一致性与轨迹记录敏感度审计、以及附录表 A1–A7 共享子集过程剖面、归一化轨迹指标与端到端耗时），并核验官方 GitHub 仓库、历史榜 Markdown 与交互网站在线可访问；未独立复现实验。

[arXiv:2612.10395v1](https://arxiv.org/html/2612.10395v1) · [Official code & archive](https://github.com/agentos-openlab/researchclaweval-arena) · [Interactive leaderboard](https://agentos-openlab.github.io/autoresearch-arena/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

AutoResearch Arena 以**异构自主科研代理工作流的证据链式评估（Evidence-Linked Evaluation of Native Auto-Research Workflows）**为测量对象，在不强迫不同代理框架改写自身原生控制循环（如树搜索、跨运行记忆、可复用技能或科研维基）的前提下，同时测量从头实现型机器学习科研任务的最终交付质量、迭代数值轨迹与六维过程严谨性。

- **零基线主导五任务与四类溯源证据接口**：基准包含 5 项覆盖机器学习与计算科学核心环节的任务（表 3）：`ARC-WBE-2026`（神经网络权重白盒激活估计，越低越好）、`BabyLM-10M`（Strict-Small 语言模型预训练验证困惑度，越低越好）、`PsyDefDetect`（对话心理防御机制 8 类分类 Macro-F1）、`TDC-ADMET-Tox`（三终点分子毒性隐藏标签平均 AUROC）以及唯一提供冻结 MLGym PPO 起始代码的 `MountainCar-Continuous`（连续控制平均回报）。前四项完全不提供任务基线代码，通过统一任务契约与原生入口适配器保留各框架原汁原味的研究流程，并将其产物映射为四类带源路径索引的证据角色（计划 `plan`、实验轨迹 `trace`、终稿报告 `report` 与执行日志 `logs`），进而支撑六维过程评估（表 2：`PQ` 计划质量、`PEA` 计划—执行对齐、`ER` 执行鲁棒性、`OU` 观测利用、`ECC` 证据—结论闭合、`SC` 状态一致性）。
- **相比既有基准**：相比提供现成起始仓库并仅按最终指标计分的 [MLAgentBench](mlagentbench.md)、[MLE-bench](mle-bench.md)、[DeltaML-Bench](deltaml-bench.md) 与 [RSI-Exam 1.0](rsi-exam.md)，AutoResearch Arena 主打零基线从头研究、保留原生框架机制、显式统计有效结局可用率，并首次把轨迹记录策略敏感度审计与双裁判一致性审计内建为基准方法论组件。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

AutoResearch Arena 在 7 套主流科研代理与 4 款骨干构成的 140 组条件上实施多视图并行测量，并用两项独立测量审计明确标定指标的解释边界。

- **140 组条件执行与分视图汇报**：受测系统包括 `AI-Researcher`、`AI-Scientist-v2`、`ARIS`、`AutoResearchClaw`、`DeepScientist`、`DrClaw` 与 `EvoScientist`（官方仓库快照后另增 `VeriLoop` 独立追加行），每套均接入 `GPT-6-Luna`、`GPT-5.6-Luna`、`DeepSeek-V4` 与 `Kimi-K2.6` 四款研究模型。评测以完成为导向、不人为拉齐算力预算或重试次数，也不把异构原始任务单位强行平均，而是并列汇报分任务原始分（表 6，BabyLM 按共享参考与框架自验协议分列）、可用率（表 5）、按固定任务锚点映射至 `[0, 1]` 的轨迹指标 `b_0 / b_T / AUP / UR`（表 A5）、10 组共享条件下的六维过程剖面（表 A4，由 `DeepSeek-V4.1-Flash` 单裁判打分）及端到端墙钟耗时（表 A6）。
- **两项方法论可靠性审计**：表 7 的双裁判匹配输入审计（`deepseek-v4-flash` vs `gpt-6-luna`，722 对评分，2,000 次自助法 95% 区间）给出精确一致率 0.515–0.634、二次加权 `Cohen's κ = 0.355–0.694`（PEA 最高 0.694，ER 最低 0.355）；表 8 的轨迹记录策略审计（61 条多点轨迹）证明重复记录每点会把 32/61 条轨迹的 `UR` 改变最高达 0.667，凸显 `AUP`/`UR` 对原生日志密度的高度敏感性。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 5、表 A4、表 A5 与表 A6 汇总：7 套异构自主科研框架 × 5 项任务（4 项零基线从头实现 + 1 项 MountainCar PPO 起始代码）× 4 款骨干（GPT-6-Luna、GPT-5.6-Luna、DeepSeek-V4、Kimi-K2.6）共 140 组条件（保留 125 组有效结局）；可用率分母为每框架 20 组条件，归一化最佳分 b_T（0–1，按固定优劣锚点缩放）与 AUP/UR 均按各框架合格轨迹求均（条件集合不同），证据—结论闭合 ECC 与状态一致性 SC 为 10 组共享条件下的 DeepSeek-V4.1-Flash 单裁判均分，耗时为各框架活跃运行中位数（秒）。

| 框架 | Availability (%) | Norm. Best b_T (0–1) | AUP | UR | ECC (10-cond.) | SC (10-cond.) | Median Runtime (s) |
|---|---|---|---|---|---|---|---|
| ARIS | 100.0 | 0.450 | 0.321 | 0.436 | 0.700 | 0.575 | 888.1 |
| DrClaw | 95.0 | 0.418 | 0.255 | 0.361 | 0.725 | 0.825 | 540.4 |
| DeepScientist | 95.0 | 0.410 | 0.302 | 0.396 | 0.625 | 0.500 | 2631.8 |
| EvoScientist | 90.0 | 0.377 | 0.307 | 0.463 | 0.650 | 0.675 | 1008.4 |
| AutoResearchClaw | 90.0 | 0.367 | 0.198 | 0.229 | 0.500 | 0.125 | 9743.3 |
| AI-Scientist-v2 | 80.0 | 0.362 | 0.625 | 0.433 | 0.525 | 0.375 | 4706.6 |
| AI-Researcher | 75.0 | 0.272 | 0.071 | 0.000 | 0.575 | 0.450 | 3827.0 |

多视图证据揭示出三大核心结论：其一，**没有单一框架跨任务与骨干全面领先**——140 组条件共保留 125 组有效结局（89.3%），`ARIS` 可用率 100% 且归一化峰值 `b_T` 最高（**0.450**，在 MountainCar 上以 DeepSeek-V4 达 93.68、ARC 达 `8.55e-07`），但 `DrClaw` 在 PsyDefDetect（Kimi-K2.6 达 **0.2282**）与 TDC-ADMET-Tox（DeepSeek-V4 达 **0.8493**；快照后追加的 `VeriLoop` 以 GPT-6-Luna 达 0.8644）领跑，同时拥有最高的 `ECC`（0.725）、`SC`（0.825）与最短中位耗时（540.4 秒）。其二，**更长运行时间绝不保证更高严谨性**——`AutoResearchClaw` 中位运行 9,743.3 秒（约为 ARIS 与 EvoScientist 的 10 倍），却录得共享子集最低的 `ER`（0.175）与 `SC`（0.125）。其三，**高终态分掩盖严重闭合失效**——附录 A.4 对 ARIS/GPT-5.6-Luna 的 ARC 运行（有效分 0.0909）溯源审计暴露出三类隐蔽失真：把无标签预测均值误报为预测误差（OU）、在记录方差仅 `1.83e-19` 时宣称存在宽度敏感性（ECC），以及修改最终估计器代码后未做匹配重测（SC）。

[arXiv:2612.10395v1](https://arxiv.org/html/2612.10395v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

AutoResearch Arena 以证据角色映射与双测量审计为自主科研代理评测树立了透明化范式，但未配平算力预算、无人类专家真值的过程打分与较窄任务数限制了跨系统严格排序。

- **边界与混杂**：评测保留各框架原生工作流且未统一算力预算、重试策略、软件依赖与墙钟时长，因此所有跨框架差异仅能解读为观察性关联而非严格等预算因果排名；轨迹指标 `b_T / AUP / UR` 在各框架不同合格条件子集上分别求均且对日志采样频次高度敏感（表 8 证实重复记录可改变 32/61 轨迹的 UR）；六维过程剖面依赖 `DeepSeek-V4.1-Flash` 单一 LLM 裁判且缺乏人类科研专家金标准标注（独立双裁判审计仅测得跨模型一致性 `κ=0.355–0.694`，且对 ER 采用更严格的事件门槛）；BabyLM-10M 除 AI-Scientist-v2 外各框架验证脚本不统一，无法跨框架直接排名。
- **未覆盖缺口与下一步**：当前套件仅含 5 项 ML/生物信息/RL 计算任务（尚无真实湿实验、多学科大型数据湖或长程合作研究），且 4 款骨干均为闭源或单批模型配置，缺少 Claude/Gemini 家族对照与显式 API 美元成本账本；下一步控制应强制前置于日志中记录精确 token/GPU 预算与重试次数、为六维过程指标建立人类专家校准集，并在全部 5 项任务上强制统一的宿主端验证评估器。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.10395v1](https://arxiv.org/html/2612.10395v1) · [GitHub](https://github.com/agentos-openlab/researchclaweval-arena) · [Leaderboard](https://agentos-openlab.github.io/autoresearch-arena/)
