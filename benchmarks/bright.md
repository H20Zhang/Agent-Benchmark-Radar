# BRIGHT：需要推理才能识别的相关文档

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2024-07` · [原始来源](https://arxiv.org/abs/2407.12883)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](bright.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/bright.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · ↗ 过渡 (Transition) · `2024-07†` |
| **核心考察** | 相关性判断本身需要推理的真实查询。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `文档与语料库` · `多源与异构数据` · `检索质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2407.12883) · [📊 结构化结果 JSON](../data/results/bright.json) · [📚 引用 253](https://www.semanticscholar.org/paper/d79927715a88825737d2ff44f70b1d6698e0bae9) |
| **相关评测** | [Bright-Pro](bright-pro.md) · [BEIR](beir.md) · [BrowseComp-Plus](browsecomp-plus.md) · [EnterpriseRAG-Bench](enterpriserag-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bright-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bright-light.svg" />
  <img alt="BRIGHT 主轨道成绩对比图（nDCG@10）" src="../assets/charts/bright-light.svg" width="100%" />
</picture>

<sub>nDCG@10 · 5 条已记录结果 · 已记录最佳：66.9（Mira-Reasoning-Retrieval） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/bright.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：v4 正文及附录 A–I、表 1–49；镜像缺失的表 18 以后内容已由 51 页 PDF 补齐。
- **主来源版本**：[arXiv v4 (2025-03-26)，ICLR 2025；不是首版成绩](https://arxiv.org/pdf/2407.12883v4)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：与 BEIR 所代表的异质零样本检索相比，BRIGHT 专门要求相关性依赖问题求解过程，单纯主题或词面相近并不足够。
- **测量坐标变化**：它把检索评测重心推向“推理型相关性”；对话代理与端到端下游问答仍需各自的受控实验。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

BRIGHT 以“必须先推理才能识别相关文档”的推理型检索作为核心测量对象。

- **测量对象与构造**：1,384 条查询分布在 12 个任务中；7 个 StackExchange 领域依据答案引用并经人工核验建立正例，其余编程与数学任务按算法、语法或共同定理定义相关性。
- **难负例与去假负例**：难负例在主题上高度接近但对解题无帮助；部分数学与代码任务按查询排除潜在假负例候选。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

复现或解释表 2–4 时，必须区分 v4 版本口径、独立重排实验块以及下游内容覆盖评分。

- **评测协议与输入上限**：本文采用 v4（1,384 查询、12 任务），主指标为各数据集等权宏平均 `nDCG@10 × 100`；SFR 为 `SFR-Embedding-Mistral`（上限 4,096 token），Qwen 为 `gte-Qwen1.5-7B-instruct`（上限 8,192 token）。
- **重排对照设置**：重排实验对比 `MS-MARCO MiniLM-L12`（`k=100`）与 `gpt-4-0125-preview`（`k=10`），候选数与该独立实验块基线（14.3）必须一并保留。
- **下游问答边界**：下游问答仅覆盖 7 个 StackExchange 领域，由 Claude 3.5 Sonnet 同时生成与按参考内容覆盖量表打分，并非二元事实正确率。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 原查询排序

12 个数据集的宏平均 nDCG@10（0–100）；v4 共 1384 个查询，各数据集权重相同。

| 系统 | 分数 |
|---|---|
| BM25 | 14.5 |
| SFR | 18.3 |
| Qwen | 22.5 |

事实来源：表 2 · [论文](https://arxiv.org/pdf/2407.12883v4)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 独立重排实验块

12 个数据集宏平均 nDCG@10（0–100）；该独立实验块 BM25 基线为 14.3，不应与表 2 的 14.5 混用。

| BM25 重排器 | 候选文档数 k | 分数 |
|---|---|---|
| 无 | — | 14.3 |
| MiniLM-L12 | 100 | 8.3 |
| GPT-4 | 10 | 17.4 |

事实来源：表 3/表 41 · [论文](https://arxiv.org/pdf/2407.12883v4)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 初步下游评价

7 个 StackExchange 领域的平均参考内容覆盖评分（0–100）；Claude 3.5 Sonnet 同时生成与评分，逐领域查询数见数据表，不能解释为二元正确率。

| 检索条件 | 平均分 |
|---|---|
| 无 | 77.7 |
| Qwen | 79.6 |
| 标准证据 | 81.8 |

事实来源：表 4，表 46 · [论文](https://arxiv.org/pdf/2407.12883v4)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **原文已含初步下游检验**：不能将 BRIGHT 写成完全未测证据使用，但同模型生成与判分以及参考内容覆盖量表无法确立独立事实正确率或智能体策略的因果优势。
- **传统交叉编码器重排失效**：在表 3 独立实验块中，面向 MS MARCO 训练的 `MiniLM-L12` 将 BM25 从 14.3 拉低至 8.3，而推理型 GPT-4 重排前 10 篇可提至 17.4。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：推理相关性标注仍含主观性；GritLM 继续训练实验只检验了特定“无查询—文档映射”泄露条件，不足以证明普遍抗污染。
- **版本与来源冲突**：v1 为 1,398 题（SFR 18.0），v4 为 1,384 题（SFR 18.3）；v4 表 2 最高行为 22.5 而正文与表注写作 24.3；重排实验块 BM25 为 14.3（不可与表 2 的 14.5 混用）；表 46 提示将 `predicted_answer` 同时放入 PROBLEM 与 STUDENT ANSWER 需实现核验，且长上下文表 6 与表 39 的部分均值不同。
- **未覆盖缺口与下一步**：独立事实核验与等预算多轮推理检索尚未充分覆盖；下一步应固定候选集、论文版本与计算预算，分开评估检索质量与独立裁判下的答案正确率。
<!-- EVIDENCE:limitations:END -->

相关基准：[beir](beir.md) · [bright-pro](bright-pro.md)
