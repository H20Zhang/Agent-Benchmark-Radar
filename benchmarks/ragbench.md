# RAGBench：训练和检验检索增强回答的评分器

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2024-07` · [原始来源](https://arxiv.org/abs/2407.11005)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ragbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ragbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · ↗ 过渡 (Transition) · `2024-07†` |
| **核心考察** | 跨行业场景的检索与生成质量标签，以及 RAG 评判器。 |
| **评测维度** | `相关性与召回` · `回答质量` · `检索质量` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2407.11005) · [📦 数据](https://huggingface.co/datasets/rungalileo/ragbench) · [📊 结构化结果 JSON](../data/results/ragbench.json) · [📚 引用 172](https://www.semanticscholar.org/paper/1b0aba023d7aa5fb9853f9e942efb5c243dc1201) |
| **相关评测** | [BrowseComp-Plus](browsecomp-plus.md) · [DeepResearch Bench II](deepresearch-bench-ii.md) · [EnterpriseRAG-Bench](enterpriserag-bench.md) · [MC-Search](mc-search.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ragbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ragbench-light.svg" />
  <img alt="RAGBench 主轨道成绩对比图（Mean Hallucination AUROC）" src="../assets/charts/ragbench-light.svg" width="100%" />
</picture>

<sub>Mean Hallucination AUROC · 10 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.7917（Fine-tuned DeBERTa-v3-Large / DeBERTa-v3-Large） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ragbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：全文第 1–8 节及附录 9.1–9.7，涵盖提示、后处理、训练与域外评测。
- **主来源版本**：[arXiv v1；PDF 页眉为 2024-06-25，不据此推断首发时间](https://arxiv.org/pdf/2407.11005v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相较只看最终答案的问答基准，RAGBench 将文档—问题—回答三元组转化为评分器的训练与测试数据，并拆分相关性、证据使用与忠实性。
- **测量坐标变化**：它属于“如何评价 RAG 评分器”的评测支线；评分器拟合标签的成绩不能等同于生成系统自身能力的提升。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

RAGBench 以 RAG 自动评分器的细粒度判别与校准能力作为核心测量对象。

- **测量对象与构造**：将 12 个数据源统一整理为文档、问题与回答，并由 `GPT-4-0125-preview` 标注相关句、使用句与回答支持关系。
- **TRACe 指标与训练**：TRACe 分别度量上下文相关性、证据使用率、相关内容覆盖（Completeness）与全回答忠实性，再将句级标签广播至 token 级以训练多头 DeBERTa 评分器。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释 RAGBench 的评分器对比时，需固定数据切分、生成与标注模型以及各子指标的统计口径。

- **数据规模与来源**：训练、开发与测试集分别约 7.8 万、1.2 万与 1.1 万例，按问题在各数据源内部划分；回答主要由 `GPT-3.5-0125` 和 Claude 3 Haiku 在温度 1 下生成（部分来源沿用已有回答），监督标签由 `GPT-4-0125-preview` 产生。
- **评测协议与评分器设置**：实际评分器为 DeBERTa-v3-Large NLI 检查点加三个预测头，在 A100 上训练 3 轮，二元判定阈值为 0.5。
- **指标与覆盖缺口**：幻觉检测使用 AUROC，相关性及使用率使用 RMSE；Completeness 虽有定义，但主表并未提供独立预测成绩。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 优势与反例应同时保留

各来源测试集；幻觉 AUROC 越高越好，相关性 RMSE 越低越好，均为 0–1；标签来自 GPT-4，未逐行给出测试样本分母。

| 数据集／指标 | GPT3.5 | RAGAS | DeBERTa |
|---|---|---|---|
| HotpotQA/Hall_AUROC | 0.59 | 0.62 | 0.85 |
| DelucionQA/Hall_AUROC | 0.57 | 0.7 | 0.64 |
| PubMedQA/Rel_RMSE | 0.21 | 0.37 | 0.26 |

事实来源：表 3，节 5 · [论文](https://arxiv.org/pdf/2407.11005v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 跨域训练的退化

同一来源测试集的幻觉 AUROC（0–1）；比较全部领域与仅通用知识的训练数据，逐来源测试分母未明确列出。

| 数据集 | 全领域训练 | 仅通用知识训练 |
|---|---|---|
| FinQA | 0.81 | 0.67 |
| TechQA | 0.86 | 0.76 |

事实来源：表 4，附录 9.7 · [论文](https://arxiv.org/pdf/2407.11005v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **优势并非全面占优**：微调后的 DeBERTa-v3-Large 在多数幻觉检测任务（如 HotpotQA）提升明显，但在 DelucionQA 幻觉检测上落后于 RAGAS、在 PubMedQA 相关性 RMSE 上落后于 GPT-3.5，不能宣称在所有指标上全面胜出。
- **域外迁移与指标边界**：仅用通用知识训练时，FinQA 与 TechQA 的幻觉 AUROC 分别下降 0.14 与 0.10；且 Completeness 在主表中缺少独立预测结果。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：监督标签来自 GPT-4，可能把模型偏置传递给训练与测试两端；合成系统的质量排序验证也不能等同于逐例人工有效性。
- **来源内部冲突**：摘要称模型为 RoBERTa，但方法第 5.2 节与表 3 均为 DeBERTa-v3-Large（本文采用可定位的方法名称）；表 1 称 TechQA 为 5 篇文档而附录 9.2 称抽样 10 篇（未自行调和）；第 6 节的普遍优势措辞也与表 3 中的反例相冲突。
- **未覆盖缺口与下一步**：独立人工金标与未见生成器的外推尚未充分验证；下一步应引入独立人工标签、留出生成器家族以及等成本评分器对照。
<!-- EVIDENCE:limitations:END -->

相关基准：[ragtruth](ragtruth.md) · [claimprobe](claimprobe.md)
