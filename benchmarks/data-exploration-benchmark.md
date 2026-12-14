# Data Exploration Benchmark：初步数据发现对后续分析的影响

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-17` · [原始来源](https://arxiv.org/abs/2608.16045)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](data-exploration-benchmark.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-08-17†` |
| **核心考察** | 在下游分析前，构建包含逻辑表、列语义、键关系和质量信号的结构化数据理解产物。 |
| **评测维度** | `端到端分析` · `数据理解与探索` · `业务语义与交付` · `数据库与表格` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.16045) · [💻 代码](https://github.com/coconut0621/walk-before-you-run) · [📚 引用 1](https://www.semanticscholar.org/paper/31ee11d6693100b69dba5b38e1e9d2af00bdca6f) |
| **相关评测** | [AgenticDataBench](agenticdatabench.md) · [DataClawBench](dataclawbench.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) · [DAComp](dacomp.md) |
<!-- BENCHMARK-CARD:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

- **核对范围**：完整阅读第 1–8 节、评分公式与案例研究（共 9 页，含参考文献，无附录），并逐项核对图 3–6 结果热图。

[arXiv 2608.16045v1 · 2026-08-17](https://arxiv.org/pdf/2608.16045v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

Data Exploration Benchmark 将“分析前的数据理解”显式化为可评测的中间产物，并检验该产物对下游分析的影响。

- **测量对象与构造**：模型需将原始 Excel 工作簿转化为固定结构的 JSON，描述逻辑表、字段语义、主外键、表间关系、来源位置与轻量数据剖析。
- **任务与模型范围**：实验包含 1 个真实 Vitamin D 研究工作簿和定向挑选的 12 个 DSBench 任务（按简单／中等／困难分为 4 / 5 / 3 个）；主要模型为 Gemini 3.1 Pro、Claude Opus 4.6 与 GPT 5.4，GPT agent 仅在困难组和真实工作簿上测试。

[来源](https://arxiv.org/pdf/2608.16045v1)

<!-- EDITORIAL-METHOD:START -->
- **相比既有基准**：相比直接提供模式与字段含义的分析基准，本套件先评测初步发现如何影响后续分析；与 KramaBench 的完整数据旅程相比，它更偏向小范围的探索与提示干预。其演化坐标聚焦分析前的信息形成，不能从少量定向任务推导出通用探索策略或长期共享记忆收益。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与评测协议

- **结构评测协议**：先执行最大权重表匹配与列匹配，再计算表／列／关系 F1、类型、语义、来源与数值剖析得分；LLM 对摘要的评分最多可使总分下调 30%。
- **下游对照干预**：在保持问题与评分规则不变的前提下设置三组条件——Control 仅提供原文件，Middle 附加模型自生成的探索 JSON，Treatment 附加不含下游答案的正确元数据；实验有意不固定总 token 成本。

[来源](https://arxiv.org/pdf/2608.16045v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 两个下游案例的正确答案数

论文第 6.2 节案例；每格为同一案例下正确回答数／问题数，非全基准总分；问题和评分固定，token 与探索工作量未固定；未给出重复运行方差。

| 模型 | 任务 | Control（正确／总数） | Middle（正确／总数） | Treatment（正确／总数） |
| --- | --- | --- | --- | --- |
| GPT 5.4 | 财务模型 | 15/20 | 16/20 | 17/20 |
| Claude Opus 4.6 | 仓库分配 | 6/9 | 7/9 | 9/9 |
| Gemini 3.1 Pro | 仓库分配 | 6/9 | 9/9 | 7/9 |

事实位置：第 6.2 节，PDF 第 7–8 页；干预设置见表 1，第 6 页 · [来源](https://arxiv.org/pdf/2608.16045v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

- **边界与混杂**：上述两个下游案例同时呈现增益与反例——显式元数据有助于改善依赖识别，但 Gemini 3.1 Pro 在仓库分配任务中拿到正确元数据后反而少答对 2 题，说明提供表示不等于能够正确使用。由于样本量小、定向选取且未报告重复运行方差，这些结果仅支持机制假设与案例研究，不能外推为生产可靠性或长期共享状态收益。
- **覆盖与披露缺口**：GPT agent 未覆盖全部 12 题；图 6 中 DeepAnalyze 仅测 1 个简单任务、ai-analyst 仅测 2 个，不能与 4 题主模型组排成等分母榜单。此外，摘要裁判模型与重复运行次数均未披露。
- **未覆盖缺口与下一步**：下一步应在固定总预算下对比原始文件、自动生成 JSON、人工修订 JSON 与等长普通摘要，在多个后续问题及数据变更后联合测量正确率、重复剖析成本与失效检测，以检验可复用表示是否真正降低摊销成本。

[来源](https://arxiv.org/pdf/2608.16045v1)
<!-- EVIDENCE:limitations:END -->
