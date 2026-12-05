# RAGCap-Bench：单独诊断检索代理的中间能力

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-10` · [原始来源](https://arxiv.org/abs/2510.13910)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ragcap-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ragcap-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2025-10†` |
| **核心考察** | 分别评测 Agentic RAG 中的规划、检索和中间推理能力。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `迭代式搜索` · `回答质量` · `检索质量` · `轨迹质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2510.13910) · [📊 结构化结果 JSON](../data/results/ragcap-bench.json) · [📚 引用 6](https://www.semanticscholar.org/paper/b8aa4af01192f66c0757553dec657f457d455ab6) |
| **相关评测** | [MC-Search](mc-search.md) · [DeepResearch Bench II](deepresearch-bench-ii.md) · [MERRIN](merrin.md) · [AgenticRAGTracer](agenticragtracer.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ragcap-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ragcap-bench-light.svg" />
  <img alt="RAGCap-Bench 主轨道成绩对比图（Overall F1）" src="../assets/charts/ragcap-bench-light.svg" width="100%" />
</picture>

<sub>Overall F1 (%) · 42 条已记录结果 · 14 个骨干模型 · 已记录最佳：81.05%（直连 · DeepSeek-R1） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ragcap-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：23 页正文第 1–6 节及附录 A–H，涵盖全部已提供提示、选择题样例、错误案例与裸提示结果；不从图中估造精确下游成绩。
- **主来源版本**：[arXiv v1, 2025-10-15](https://arxiv.org/pdf/2510.13910v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：与 BrowseComp 等端到端搜索基准相比，RAGCap-Bench 抽取轨迹上下文快照，以选择题形式单独测试规划、证据筛选、推理与噪声判断。
- **测量坐标变化**：它更适合定位中间组件能力短板，不能直接替代动态长轨迹上的端到端任务完成率。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

RAGCap-Bench 将检索代理在固定中间状态下的规划、证据筛选、基于证据推理与噪声识别设为独立测量对象。

- **测量对象与构造**：基于既有深度搜索问题及 WebThinker、HiRA、WebSailor、WebDancer 的轨迹构造 255 道中英文选择题，覆盖规划（收敛与发散）、证据筛选、基于证据推理与噪声稳健性（弃答与来源可信度）。
- **干扰项与标注**：由 GPT-4o、Qwen-Plus 与 DeepSeek-V3 负责格式化并按常见错误生成干扰项，剔除多模型一致答对的简单题与格式不良题，再经专家多数票定标。
- **测试边界**：主测试要求在给定中间状态和选项中选出正确集合，而非让模型在这 255 题上自主执行多轮搜索。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 3、表 4 与附录表 6 时，需区分提示版本、等权汇总方式以及下游轨迹验证的范围。

- **评测协议与提示**：主表 3 采用含典型错误示例的 informative 提示，附录表 6 采用 bare 裸提示；EM 要求完整选项集合匹配，F1 先逐题再组内平均，总分按四类能力等权而非 255 题微平均。
- **子项覆盖不对称**：发散规划与噪声弃答仅报告 EM，因此 EM 与 F1 覆盖的子项并不完全一致。
- **下游与过程评分设置**：下游验证仅包含 Qwen3 的 8B/32B/235B 三规模 × WebThinker/HiRA 两框架（InfoDeepSeek 与 BrowseComp-Zh，最多 10 次 Google 调用）；过程评分实验另抽 500 条 WebThinker 轨迹，由同三规模模型逐步行打 1–10 分取均值后与最终成败算点二列相关，未引入人工过程金标。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 两类噪声能力不能互换

均为各噪声子组的百分数；255题整体基准中该子组的精确题数未在主表直接列出。弃答为单选判断，可信度可多选，不能作同难度对照。

| 模型 | 噪声弃答EM | 来源可靠性EM | 来源可靠性F1 |
|---|---|---|---|
| GPT-4o | 97.3 | 10.0 | 65.96 |
| DeepSeek-R1 | 70.27 | 35.0 | 80.92 |

事实来源：表 3，信息增强提示 · [论文](https://arxiv.org/pdf/2510.13910v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 错误示例提示有整体收益，也有局部退化

同一255题及模型，均为百分数；整体分按四能力等权，局部列只在相应题型求平均。

| Qwen3-235B 提示 | 整体EM | 证据筛选EM | 证据推理EM |
|---|---|---|---|
| 裸提示 | 46.56 | 42.03 | 52.83 |
| 含错误示例提示 | 51.57 | 39.13 | 56.6 |

事实来源：表 3 与附录 F 表 6 · [论文](https://arxiv.org/pdf/2510.13910v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 过程评分相关性不等于人工一致率

500条WebThinker轨迹；每步1–10分先在轨迹内平均，再与最终二元成功算点二列相关，r无单位；论文报p<0.05，无人工过程金标。

| 评分模型 | 证据评分对结果相关r | 推理评分对结果相关r |
|---|---|---|
| Qwen3-8B | 0.21 | 0.291 |
| Qwen3-235B | 0.528 | 0.338 |

事实来源：表 4；节 4.5 · [论文](https://arxiv.org/pdf/2510.13910v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **中间能力呈现明显不均衡**：GPT-4o 在噪声弃答 EM 上达 97.3%，但在来源可靠性完整选项识别上仅 10.0%，说明会拒答不等于能准确辨别可靠来源。
- **提示干预存在局部权衡**：Qwen3-235B 加入错误示例提示后，整体 EM 从 46.56 升至 51.57，但证据筛选 EM 反从 42.03 降至 39.13。
- **相关系数边界**：500 条轨迹上的 `r = 0.528` 度量的是过程评分与最终成败的相关性，既不等同于人工过程一致率，也不足以证明选择题分数可替代端到端评测。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：多选题测的是在既定候选中识别答案，而非自主生成计划或执行工具；各类别候选数量不同导致 EM 难度不一；模型一致筛选引入模型依赖，部分源题与下游基准家族存在重叠，且来源可靠性规则含规范性判断（将公司宣传页与用户上传站列为低可信，可能误伤一手材料）。
- **来源内部差异**：正文称证据筛选 F1 通常超 70%，但表 3 中 Qwen3-32B 为 62.97；下游替代性主张仅依托 3 规模 × 2 框架的图 4，缺少广泛模型的相关系数与区间；专家多数票未给出人数与标注一致性量化。
- **未覆盖缺口与下一步**：跨家族无重叠样本上的因果诊断价值尚未验证；下一步应在不重叠题集上固定底座与预算，直接干预中间模块并结合人工证据与答案评估。
<!-- EVIDENCE:limitations:END -->

相关基准：[agenticragtracer](agenticragtracer.md) · [browsecomp-plus](browsecomp-plus.md)
