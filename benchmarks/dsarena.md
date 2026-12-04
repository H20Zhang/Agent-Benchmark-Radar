# DSArena：基于真实人类偏好的端到端数据科学智能体盲测竞技场

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-27` · [原始来源](https://arxiv.org/html/2611.36888v1)<br>
> **LAMBDA / Claude Opus 5 — Bradley–Terry Rating: 1858.2** (366 场胜 324 场，原始胜率 88.5%，95% CI [1812.9, 1912.9])；**LAMBDA / GPT-5.6 Sol — Bradley–Terry Rating: 1725.1** (551 场胜 433 场，原始胜率 78.6%)<br>
> <sub>附录表 3，DSArena 4 个月累计 2,038 次盲测人类投票（779 名用户、12 款 LLM、LAMBDA 统一框架）的正则化 Bradley–Terry 评分（μ=1500, Δ=400, λ=0.5）。<em>模型推理强度与原生/工具视觉配置未统一（如 Gemini 3.1 Pro 设为 Low），且人类偏好不等价于统计推断正确性。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dsarena.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dsarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-27` |
| **核心考察** | 基于真实用户自带数据集与开放式分析任务的端到端数据科学智能体盲测人类偏好竞技场，并量化人类偏好与 LLM 裁判的系统性分歧。 |
| **评测维度** | `端到端分析` · `数据理解与探索` · `业务语义与交付` · `代码与研究仓库` · `多源与异构数据` · `回答质量` · `轨迹质量` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.36888v1) · [🌐 项目](https://lambda.com.ai/) · [🏆 榜单](https://lambda.com.ai/dsarena) · [📊 结构化结果 JSON](../data/results/dsarena.json) · [📚 引用 0](https://www.semanticscholar.org/paper/10415e44d89af8d4bdeb501f9482c3b648b90931) |
| **相关评测** | [Spider 2.0](spider-2.md) · [DAComp](dacomp.md) · [Data Exploration Benchmark](data-exploration-benchmark.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dsarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dsarena-light.svg" />
  <img alt="DSArena 主轨道成绩对比图（Bradley-Terry Rating (Elo)）" src="../assets/charts/dsarena-light.svg" width="100%" />
</picture>

<sub>Bradley-Terry Rating (Elo) · 24 条已记录结果 · 12 个骨干模型 · 已记录最佳：1858.2 Elo（LAMBDA / Claude Opus 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dsarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部主文与附录 A–C（包含在线盲测协议、正则化 Bradley–Terry 估计、协变量调整逻辑回归、人类 vs 三款 LLM 裁判 500 对对照实验及附录表 3–5 模型配置），并核验官方在线榜单页面可访问；未复现实验，也未独立检查图表像素。

[arXiv:2611.36888v1](https://arxiv.org/html/2611.36888v1) · [Official leaderboard](https://lambda.com.ai/dsarena)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

DSArena 将端到端数据科学智能体的测量对象从“固定静态题库 + 规则或 LLM 裁判打分”推进至**真实用户自带任务与数据集上的盲测人类偏好竞技场**，同时剖析用户到底奖励什么、以及人类偏好与自动裁判究竟在何处背离。

- **完整分析交付物的随机 A/B 盲测**：平台构建于香港理工大学 LAMBDA 统一智能体运行时之上，用户上传自有数据与开放式分析需求，选定一个模型后由系统自动配对第二个模型，两者在共享沙盒内完成清洗、建模、绘图与报告生成（PDF/PPTX 报告、源码、生成文件与完整执行日志；平均每场 24.8 轮 LLM 调用、28.5 次工具调用、12.0 分钟、10.2 张图、13.24 页与 3,189 词）。两份完整分析随机分配至位置 A/B 且投票前隐去模型名称，并收集 7 类可选主观投票理由（More complete、More accurate、Better charts、Better report、Better code、Faster、Other）。
- **四层统计剖析**：4 个月累计收集 779 名用户的 **2,038 次盲测投票**（覆盖 12 款通过稳定性筛查的 LLM、4,076 次出场、全部 66 对无序组合），采用 L2 正则化 Bradley–Terry 模型（`λ = 0.5, μ_S = 1500, Δ_S = 400`，500 次自助法 95% CI）估计对手校正评分，并构建含位置截距与模型基线效应的联合动态协变量逻辑回归（覆盖 9 项客观执行与报告特征），最终抽样 500 对由三款 LLM 裁判（`GPT-5.6 Luna`、`Claude Sonnet 5.5`、`MiMo V2.6 Pro`）盲审以量化人机评估偏差。
- **相比既有基准的演化**：相比封闭答案的 DABstep/DA-Code/DataSciBench 或采用固定题库与 LLM 裁判的同团队前作 DSAEval，DSArena 通过持续涌入的用户自带数据天然降低静态污染风险，并将“完整报告的实用性与可读性”转化为可统计建模的人类偏好信号。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

全部 12 款模型均在统一的 LAMBDA 智能体运行时（32,768 max tokens）内执行，并通过随机 A/B 展示顺序与匿名投票隔离品牌和位置偏置；但表 4 明确披露各模型的推理强度与多模态工具配置并不完全对齐。

- **评分与协变量控制**：主榜单报告正则化 Bradley–Terry 评分（400 分差对应 10:1 胜率赔率）与原始胜率；在 9 特征联合逻辑回归中同时控制位置 A 截距、模型身份基线与其余 8 项特征（2,000 次自助法 95% CI），以分离报告属性与模型实力的混杂。
- **模型配置非对称性（表 4）**：`GPT-5.6 Sol / Terra / Luna` 与 `Claude Opus 4.6-Thinking` 显式设为 `High` 推理强度，`Gemini 3.1 Pro` 却被设为 `Low` 推理强度，其余模型未显式指定；此外 `DeepSeek V4 Pro`、`DeepSeek V4 Flash` 与 `MiMo V2.5 Pro` 通过外部调用 `GPT-5.6 Luna` 工具获得视觉能力，其余 9 款使用原生视觉。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

附录表 3（DSArena 全量榜单，2,038 次盲测人类投票，779 名用户，12 款模型运行于 LAMBDA 统一框架，λ=0.5, μ_S=1500, Δ_S=400）：各模型的 Bradley–Terry 评分、95% 自助法置信区间、对战场次、胜场与原始胜率（%）。

| 模型 | BT 评分 | 95% CI 下界 | 95% CI 上界 | 场次 | 胜场 | 原始胜率（%） |
|---|---|---|---|---|---|---|
| Claude Opus 5 | 1858.2 | 1812.9 | 1912.9 | 366 | 324 | 88.5 |
| GPT-5.6 Sol | 1725.1 | 1683.3 | 1767.6 | 551 | 433 | 78.6 |
| DeepSeek V4.1 Flash | 1640.2 | 1571.1 | 1713.1 | 147 | 105 | 71.4 |
| Claude Sonnet 5 | 1604.1 | 1537.3 | 1683.3 | 102 | 69 | 67.6 |
| GPT-5.6 Terra | 1481.1 | 1447.8 | 1519.0 | 476 | 238 | 50.0 |
| Claude Opus 4.8 | 1465.0 | 1394.8 | 1527.7 | 106 | 48 | 45.3 |
| Claude Opus 4.6-Thinking | 1463.1 | 1401.4 | 1524.8 | 127 | 59 | 46.5 |
| DeepSeek V4 Pro | 1438.3 | 1404.0 | 1473.2 | 465 | 202 | 43.4 |
| MiMo V2.5 Pro | 1410.8 | 1372.7 | 1444.1 | 449 | 171 | 38.1 |
| GPT-5.6 Luna | 1399.7 | 1360.9 | 1433.6 | 463 | 180 | 38.9 |
| DeepSeek V4 Flash | 1350.3 | 1312.2 | 1385.8 | 527 | 166 | 31.5 |
| Gemini 3.1 Pro | 1164.2 | 1106.9 | 1213.4 | 297 | 43 | 14.5 |

来源：[附录表 3；表 1、表 4 与第 6.1–6.4 节](https://arxiv.org/html/2611.36888v1)。

- **结果支持的核心结论**：（1）**人类偏好与维度分化**：`Claude Opus 5` 以 1858.2 分显著领先第二名 `GPT-5.6 Sol`（1725.1，分差 133.1，95% CI [72.5, 195.6]，拟合胜率比约 2.15:1）及开源榜首 `DeepSeek V4.1 Flash`（1640.2）。但分理由排名显示各有所长：`Claude Opus 5` 领先“More complete”与“Better charts”，`GPT-5.6 Sol` 领先“More accurate”（1972.1）与“Better report”（1944.1）且中位耗时更短（10.7 min vs 14.1 min），`DeepSeek V4.1 Flash` 领先“Better code”；（2）**视觉与深度独立驱动人类选择**：在 1,751 条带理由投票中“More complete”占比最高（60.9%），联合逻辑回归（表 1）证实即使控制模型身份，图表数（`OR = 1.68`）、运行时长（`OR = 1.59`）、表格数（`OR = 1.58`）与生成文件数（`OR = 1.24`）仍具显著正向关联，而纯字数、页数与工具调用数无独立效应；（3）**人类与 LLM 裁判的系统性分歧**：在 500 对盲审中，三款 LLM 裁判与人类逐对一致率仅 66.2%–67.2%，榜单秩相关仅 `ρ = 0.455–0.643`；人类比裁判均值高出 `+13.0 pp` 选择更多图表、高出 `+11.3 pp` 选择更多页数，而当三款裁判一致认为“图表更佳”与“方法更正确”指向不同报告时（37 对），LLM 裁判有 67.6%–78.4% 选择更正确方，人类却仅 40.5% 选择更正确方。
- **最强替代解释**：`Gemini 3.1 Pro` 垫底（1164.2）深受其配置为 `Low` 推理强度拖累（对比 GPT-5.6 系列的 `High`），不能直接解释为同算力预算下的模型能力差距；此外用户主动挑选一个参赛模型的配对机制以及 80.6% 提前中止发生在 10 分钟内（仅完成双方运行的对局计入投票）也会引入幸存者与配对选择偏差。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

DSArena 首次在端到端数据科学场景下建立了大规模在线人类偏好基准，并揭露了视觉呈现偏好与统计严谨性之间的关键张力，但偏好分数不能替代可验证正确性。

- **边界与混杂因素**：第一，模型推理强度与视觉工具路径未对齐（`Gemini 3.1 Pro` 为 Low 推理、3 款开源模型外挂 `GPT-5.6 Luna` 识图），削弱跨家族公平比较；第二，所有模型均绑定于 LAMBDA 单一运行时，结论无法解耦模型能力与 LAMBDA 提示/技能适配度；第三，用户偏好明显偏向视觉更丰富的报告（在图质与正确性冲突的 37 对中仅 40.5% 选择更正确方），表明纯人类投票易受“精美图表但统计有误”的呈现光环误导；第四，论文虽提出偏好数据可用于奖励建模，但原始 2,038 对用户上传数据与投票日志因隐私未公开发布完整离线数据集。
- **未覆盖缺口与下一步控制**：下一步应在匹配推理预算与统一原生多模态条件下重建跨框架竞技场，向人类投票者前置展示自动统计一致性与代码复核摘要以检验能否弥合人机正确性鸿沟，并发布脱敏后的成对偏好与验证标签数据集供开源奖励模型评测。
<!-- EVIDENCE:limitations:END -->
