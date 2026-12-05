# HotpotQA：联合评估多跳问答与支持事实

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2018-10` · [原始来源](https://aclanthology.org/D18-1259/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](hotpotqa.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/hotpotqa.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🧩 先驱 (Precursor) · `2018-10†` |
| **核心考察** | 从多个 Wikipedia 文档中找证据、组合推理，并标出支撑事实。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `文档与语料库` · `代码与研究仓库` · `回答质量` · `检索质量` |
| **原始资源** | [📄 论文](https://aclanthology.org/D18-1259/) · [📊 结构化结果 JSON](../data/results/hotpotqa.json) · [📚 引用 6,312](https://www.semanticscholar.org/paper/22655979df781d222eaf812b0d325fa9adf11594) |
| **相关评测** | [MultiHop-RAG](multihop-rag.md) · [BEIR](beir.md) · [KILT](kilt.md) · [MC-Search](mc-search.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/hotpotqa-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/hotpotqa-light.svg" />
  <img alt="HotpotQA 主轨道成绩对比图（Joint F1）" src="../assets/charts/hotpotqa-light.svg" width="100%" />
</picture>

<sub>Joint F1 (%) · 8 条已记录结果 · 已记录最佳：72%（AISO (single model) / ELECTRA-large） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/hotpotqa.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：全文第 1–7 节及附录 A–C；关键表 4–7 经 PDF 图像核对。
- **主来源版本**：[EMNLP 2018 终稿](https://aclanthology.org/D18-1259.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相较较早的单段、单跳问答，HotpotQA 把跨段组合与支持句标注同时纳入任务。
- **测量坐标变化**：谱系上的关键变化是从只看答案，转向答案和证据链联合正确；它仍不等同于开放网页上的自主研究。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

HotpotQA 将多跳证据组合与可解释支持句设为显式测量对象，要求系统在给出答案的同时定位支撑句。

- **测量对象与构造**：从 Wikipedia 首段超链接采样桥接实体，另从同类实体列表采样比较题，由众包撰写问题、答案和支持句。
- **难度筛选与基线**：通过三折模型筛选区分中等与困难题，开发集与测试集只保留困难题；论文基线联合预测答案和支持句。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

复现或解释分数时，需固定语料切分、两种检索设置以及联合计分协议。

- **语料与规模**：语料为 2017-10-01 英文 Wikipedia 首段，训练 90,564 题、开发 7,405 题，两个测试设置各有独立的 7,405 题。
- **评测协议与控制**：Distractor 设置给定 2 个标准段落和 8 个 tf-idf 干扰段落；Fullwiki 设置在约 500 万页中先用倒排索引取最多 5,000 个候选，再以 bigram tf-idf 取前 10 段。
- **模型与联合指标**：基线为带字符表示、自注意力及双向注意力的 RNN 阅读器，联合训练支持句预测与 yes/no/span 答案头；联合指标先把答案和支持事实的 precision/recall 相乘，再计算 F1 并逐题平均。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一开发集两种信息条件

相同的 7405 题开发集，均为百分数；答案、支持事实与联合指标逐题计算后平均。Distractor 提供 2 个标准段落及 8 个干扰段落，Fullwiki 先从全库检索。

| 设置 | 答案 EM | 答案 F1 | 支持事实 F1 | 联合 F1 |
|---|---|---|---|---|
| 干扰段落开发集 | 44.44 | 58.28 | 66.66 | 40.86 |
| 全维基开发集 | 24.68 | 34.36 | 40.98 | 17.73 |

事实来源：表 4，节 5.2 · [论文](https://aclanthology.org/D18-1259.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 支持监督与给定证据

7405 题 distractor 开发集的平均答案 F1，单位百分数；区分去掉支持监督与直接提供标准证据。

| 条件 | 答案 F1 |
|---|---|
| 基线 | 58.28 |
| 无支持事实监督 | 56.19 |
| 仅标准段落 | 63.58 |
| 仅标准支持句 | 66.98 |

事实来源：表 7 · [论文](https://aclanthology.org/D18-1259.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **答案与证据链必须分开评估**：在开发集干扰条件下，答案 F1 为 58.28，但联合 F1 只有 40.86，说明答对不代表支持事实链同时正确。
- **配对比较的边界**：两个测试设置采用各自独立的 7,405 题样本，不能跨不同测试集把差值当作逐题干预效应；同一 7,405 题开发集上的对照更直接。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：模型筛选、仅取 Wikipedia 首段语料以及仅 100 例人工类型分析限制了结论外推；人工分析中约 6% 为单跳题、2% 为不可回答题。
- **附录指标边界**：附录 C 将未找到段落的排名截断为候选数加一，因此其平均排名属于乐观截断值，并非全语料真实排名。
- **未覆盖缺口与下一步**：当前协议未覆盖自主多轮检索；下一步应固定阅读器与候选预算，在同一配对题集上比较自主多跳检索策略。
<!-- EVIDENCE:limitations:END -->

相关基准：[multihop-rag](multihop-rag.md) · [browsecomp-plus](browsecomp-plus.md)
