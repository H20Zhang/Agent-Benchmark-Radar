# KILT：在统一维基快照上联合评估答案与来源

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2020-09` · [原始来源](https://arxiv.org/abs/2009.02252)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](kilt.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/kilt.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🏛️ 基石 (Foundation) · `2020-09†` |
| **核心考察** | 在同一份 Wikipedia 快照上评测多种知识密集任务，同时检查答案和证据来源。 |
| **评测维度** | `相关性与召回` · `实时与变化语料` · `回答质量` · `检索质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2009.02252) · [💻 代码](https://github.com/facebookresearch/KILT) · [📊 结构化结果 JSON](../data/results/kilt.json) · [📚 引用 971](https://www.semanticscholar.org/paper/3af229f3da1bd24378fd8d76c88fd393b4464058) |
| **相关评测** | [HotpotQA](hotpotqa.md) · [BEIR](beir.md) · [BrowseComp-Plus](browsecomp-plus.md) · [CRAG](crag.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/kilt-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/kilt-light.svg" />
  <img alt="KILT 主轨道成绩对比图（KILT-EM）" src="../assets/charts/kilt-light.svg" width="100%" />
</picture>

<sub>KILT-EM (%) · 28 条已记录结果 · 已记录最佳：43.56%（Re2G (Retrieve, Rerank, Generate) / BART-large + DPR/BM25） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/kilt.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：全文第 1–9 节及附录 11 的映射、标注、接口和实现；表 1–17 已阅读。
- **主来源版本**：[v1,2020-09-04](https://arxiv.org/pdf/2009.02252v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：KILT 把此前各自依赖不同知识源的知识密集型任务映射到同一份 Wikipedia 快照上。
- **测量坐标变化**：统一来源接口与证据门控计分提升了跨任务比较的可解释性，但它并未统一训练预算，也未消除来源标注缺口。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

KILT 将跨任务答案质量与页面级来源归因共同纳入单一知识库快照下的测量对象。

- **测量对象与构造**：将 11 个数据集、5 类任务的来源映射到 2019-08-01 维基快照（590 万页），经页面重定向后以最高 BLEU 定位原证据，并在开发集与测试集过滤低于 0.5 的映射。
- **分层指标设计**：分别评估任务输出、页面检索质量，以及仅当完整证据集排到前列才计分的 KILT 联合指标。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释 KILT 成绩时，必须同时保留语料切块、检索器训练差异与证据门控规则。

- **索引与评测协议**：DPR 索引包含 22,220,793 个不重叠的 100 词块；所选测试集 NQ 为 1,444 题、HotpotQA 为 5,569 题，全部按参考答案和来源判分，不使用 LLM 裁判。
- **基线设置差异**：BART+DPR 使用固定 DPR 检索的前 3 块，而 RAG 使用前 5 块并同步更新查询编码器，二者同时改变了证据数量与训练方式。
- **门控计分规则**：KILT 指标仅在至少一个完整标准来源集合达到 R-precision = 1 时保留答案分数。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 答案与完整来源之间的缺口

测试集 NQ 1444 题、HotpotQA 5569 题；指标为百分数，KILT-EM 要求答案正确且至少一个完整来源集合的 R-precision=1。

| 数据集／系统 | 答案 EM | R-precision | KILT-EM |
|---|---|---|---|
| NQ / BART+DPR | 41.27 | 54.29 | 30.06 |
| NQ / RAG | 44.39 | 59.49 | 32.69 |
| HotpotQA / BART+DPR | 25.18 | 25.04 | 1.96 |
| HotpotQA / RAG | 26.97 | 30.59 | 3.21 |

事实来源：表 2–4，附录表 13–14 · [论文](https://arxiv.org/pdf/2009.02252v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **答案正确与完整来源显著脱节**：统一快照并不等于统一能力；同一 RAG 在 HotpotQA 上答案 EM 达到 26.97，但在完整来源门控后 KILT-EM 仅剩 3.21。
- **不能单因素归因于检索器**：RAG 与固定 DPR 对照同时改变了查询编码器训练方式和检索段落数量（5 块对 3 块），因此不能将差值单纯归因于检索架构本身。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：全部题目均设计为库内可回答，未测试弃答行为；来源标注可能不完备，也可能受后续系统输出补标影响，人工来源标注一致性 κ 在 NQ 为 0.3、在 ELI5 为 0.1。
- **来源命名冲突**：正文一处写 BART+DPR 分类器，而附录讨论 BERT+DPR，属于命名不一致，不应据此推测未说明的模型变体。
- **未覆盖缺口与下一步**：当前协议未覆盖不可回答题与等预算来源对比；下一步应固定检索证据数量并扩充等价来源标注。
<!-- EVIDENCE:limitations:END -->

相关基准：[beir](beir.md) · [crag](crag.md)
