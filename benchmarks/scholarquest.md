# ScholarQuest：按研究意图检索论文集合

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-05-19` · [原始来源](https://arxiv.org/abs/2606.20235)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](scholarquest.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/scholarquest.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-05-19†` |
| **核心考察** | 考察智能体按研究意图迭代检索论文、扩展引文和控制结果范围。 |
| **评测维度** | `相关性与召回` · `迭代式搜索` · `文档与语料库` · `回答质量` · `检索质量` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.20235) · [💻 代码](https://github.com/pty12345/ScholarQuest) · [📊 结构化结果 JSON](../data/results/scholarquest.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d28ae019fc3e3d737353e14f322c658719d3789c) |
| **相关评测** | [MC-Search](mc-search.md) · [Agent Retrieval Bench](agent-retrieval-bench.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [Bright-Pro](bright-pro.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/scholarquest-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/scholarquest-light.svg" />
  <img alt="ScholarQuest 主轨道成绩对比图（Overall R@100 (0–1)）" src="../assets/charts/scholarquest-light.svg" width="100%" />
</picture>

<sub>Overall R@100 (0–1) · 5 条已记录结果 · 已记录最佳：0.314（PaperScout） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/scholarquest.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读正文第 1–6 节与附录 A–E，涵盖构造配置、人工混淆矩阵、完整调用案例和金标清单、四类示例及全部提示；核对表 2、图 4 和附录案例。

[arXiv 2606.20235v1 · 2026-06-18](https://arxiv.org/pdf/2606.20235v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

ScholarQuest 按 ACM 计算机主题与受控研究意图构造 1,111 条论文集合检索查询，检验代理的覆盖度与范围控制。

- **测量对象与构造**：Qwen3-Max 将 1,682 个 ACM 主题映射到 arXiv 类别，保留 1,638 个计算机主题种子，每个生成四种意图查询并过滤为 1,111 条。金标经十种改写在多来源检索并沿参考／被引关系扩展最多两跳，按 arXiv ID 去重后，由多个未具名 LLM 依据标题、摘要和元数据判相关性。
- **范围排除与标注边界**：示意题要求检索“远程复制但排除本地复制”的论文并输出排序列表；若错误把排除概念当正向关键词，搜索会滑向无关邻域。需注意金标并非逐条核验论文全文细节。
- **相比既有基准**：相比 PaSa 的 RealScholar／AutoScholar 与 SPARBench，ScholarQuest 新增由 ACM 分类体系驱动的研究主题、受控意图与统一代理后端；不同于 MAPLE 的“多问同一篇”，它是“一问返回多篇”，测量论文集合覆盖与范围保持，而非全文事实核验或综述质量。

[来源](https://arxiv.org/pdf/2606.20235v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

实验统一底层检索后端并按查询级召回计分，但各系统的内部策略与总预算并未完全配平。

- **评测协议与后端**：ScholarBase 基于带摘要的 S2/arXiv 记录，提供 BGE-M3 稠密检索、BM25 与 RRF 混合检索、元数据查找及引文扩展。PaSa、SPAR、PaperScout 沿用各自发布的代码与检查点、仅统一后端，且具体主干标识、最大调用／token／时间预算与重复次数未完整列出；外部搜索系统每题最多返回 300 篇，也未共享同一内部排序器。
- **指标定义与人工审计**：Recall@100 计算前 100 项找回的金标论文占该题全部金标的比例并按查询平均；Recall@All 用最终全部返回项按同样口径平均，不将所有题的金标池混为一谈。人工审计在三档自动标签各抽 150 对（共 450 对），由三位博士多数票定参考判断。

[来源](https://arxiv.org/pdf/2606.20235v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取系统的总体召回与范围控制

完整 1,111 条查询；各题金标数量不等，论文的答案规模分组覆盖 5–200 篇。前两项是全部查询的召回均值，范围控制只用对应子集；代理与单次检索预算不同，不能视为同计算量消融。

| 系统 | 总体 R@100（0–1） | 总体 R@All（0–1） | 范围控制 R@100（0–1） |
| --- | --- | --- | --- |
| Hybrid Retrieval | 0.214 | 0.244 | 0.091 |
| PaSa | 0.281 | 0.310 | 0.193 |
| PaperScout | 0.314 | 0.355 | 0.182 |

事实位置：表 2，第 5 页；第 4.1 节与附录 A.2 · [来源](https://arxiv.org/pdf/2606.20235v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 选取代理的搜索工作量

同一 1,111 条查询的过程统计；候选数与调用数不是 token、耗时或货币费用，也不能将它们代入均分直接重建原文的逐题效率指标。没有配平总计算预算。

| 系统 | 每题工具调用均值 | 每题观察候选均值 |
| --- | --- | --- |
| PaSa | 60.1 | 744 |
| PaperScout | 45.0 | 408 |

事实位置：图 4，第 5 页；第 4.3 节，第 6–7 页 · [来源](https://arxiv.org/pdf/2606.20235v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

总分领先并不代表全意图占优，且金标噪声、预算差异与版本记录冲突限制了归因强度。

- **边界与混杂**：PaperScout 总体召回更高，但在范围控制 R@100 上低于 PaSa，不能概括为每类均胜出。人工抽审中自动高分组仅 129/150 严格匹配（宽松匹配 148/150），高宽松一致率既无法消除目标集合误标，也无法估计未入池漏标。多轮策略、底层模型与实际调用预算同时变化，无法将收益独占归因于自主规划；未命中金标也不自动说明找出的其他论文无用。
- **记录与口径差异**：页首记录日期为 2026-05-19，所读 arXiv v1 标为 2026-06-18，不否定更早公开版本，保留历史块待核验。案例 BQ_002897 在表 10–11 列 12 篇金标，附录 D 写 11 篇且漏列 2002.03740，不能据案例反推统一分母。四种意图实为方法、设置、范围排除和主张比较，而非泛化的综述或方法比较；论文仅明确百万级后端，不沿用未经核验的约 300 万精确规模。
- **未覆盖缺口与下一步**：固定同一主干、后端与调用／候选预算，分别消融改写、引文扩展与排除约束验证；独立全文复核高分金标与金标外结果，报告精确率、去重召回与新增证据价值，并按意图和答案规模分层、统一案例清单版本。

[来源](https://arxiv.org/pdf/2606.20235v1)
<!-- EVIDENCE:limitations:END -->
