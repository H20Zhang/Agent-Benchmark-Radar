# BEIR：跨域检索要同时看质量、成本与标注偏差

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2021-04` · [原始来源](https://arxiv.org/abs/2104.08663)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](beir.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/beir.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🏛️ 基石 (Foundation) · `2021-04†` |
| **核心考察** | 检索器在不同领域和任务上的零样本泛化。 |
| **评测维度** | `相关性与召回` · `可靠性与鲁棒性` · `文档与语料库` · `多源与异构数据` · `检索质量` · `鲁棒性与安全` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2104.08663) · [💻 代码](https://github.com/beir-cellar/beir) · [📊 结构化结果 JSON](../data/results/beir.json) · [📚 引用 2,390](https://www.semanticscholar.org/paper/807600ef43073cd9c59d4208ee710e90cf14efa8) |
| **相关评测** | [BRIGHT](bright.md) · [Bright-Pro](bright-pro.md) · [HotpotQA](hotpotqa.md) · [EnterpriseRAG-Bench](enterpriserag-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/beir-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/beir-light.svg" />
  <img alt="BEIR 主轨道成绩对比图（nDCG@10）" src="../assets/charts/beir-light.svg" width="100%" />
</picture>

<sub>nDCG@10 · 16 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.6265（NV-Embed-v2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/beir.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述主论文版本的方法、设置、关键结果与局限；未独立复现实验。

- **核对范围**：v4 主文第 1–7 节及附录中的数据集、模型、语料和实验设置；关键表 3、9、10 和图 3–4 经 PDF 检查。
- **主来源版本**：[arXiv:2104.08663v4](https://arxiv.org/pdf/2104.08663v4)
- **口径说明**：下列表格重新组织了有来源的选定事实；页首历史参考与正文采用的版本、切分和模型可能不同，不能跨表混合成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象、方法与比较

BEIR 将零样本跨域检索排序能力作为核心测量对象，同时把资源开销与标注偏差纳入分析框架。

- **测量对象与构造**：把语料、查询和相关性标签统一成标准检索输入，跨 18 个英语数据集测试训练分布外排序；MS MARCO 仅作为域内参照。
- **指标与分层**：主指标 nDCG@10 兼容二元和分级相关性；初排检索、后重排及域适配各自保留不同的资源设置，不应混为一谈。

[原文](https://arxiv.org/pdf/2104.08663v4)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与分母

复现或解释 BEIR 成绩时，必须同时固定评测协议、截断长度与硬件配置。

- **评测协议与评分**：主指标为 nDCG@10（0–1），采用 `pytrec_eval` 计算，无 LLM 评判器；MS MARCO 作为域内参照，其余跨域检索按各原数据集相关性标签评分。
- **代表基线配置**：BM25 使用 Anserini 的 `k=0.9`、`b=0.4`；TAS-B 为在 MS MARCO 训练的 DistilBERT；BM25+CE 用 MiniLM-L6 重排前 100 条。
- **长度截断与控制**：多数神经模型截取前 512 个 wordpiece，ColBERT 另有 300 长度设置；硬件、语料与截断必须随分数一并报告。

[设置来源](https://arxiv.org/pdf/2104.08663v4)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 域内优势不保证跨域优势

原论文表2的选定数据集，nDCG@10范围0—1；只在同一行内比较，不把不同数据集绝对分数当统一难度。 三个切分的查询数依次为6,980、500、49；nDCG@10按查询求平均。

| 数据集／切分 | BM25 nDCG@10 | TAS-B nDCG@10 | BM25+CE nDCG@10 |
|---|---|---|---|
| MS MARCO 开发集 | 0.228 | 0.408 | 0.413 |
| BioASQ 测试集 | 0.465 | 0.383 | 0.523 |
| Touché-2020 测试集 | 0.367 | 0.162 | 0.271 |

- **结果解读**：TAS-B 在域内 MS MARCO 优于 BM25，但在这两个跨域例子上反向；结论是跨域迁移必须实测，而非“稠密检索永远更差”。

事实来源：表 2，第 5 节 · [原文](https://arxiv.org/pdf/2104.08663v4)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 原论文实际测了延迟和索引体积

100万篇DBpedia文档，Xeon8168／8核CPU与V100 GPU；稠密检索使用精确搜索，横线为未报告。

| 系统 | CPU延迟（ms） | GPU延迟（ms） | 索引（GB） |
|---|---|---|---|
| BM25 | 20 | — | 0.4 |
| TAS-B | 125 | 14 | 3 |
| BM25+CE | 6100 | 450 | 0.4 |

- **结果解读**：原论文已实测延迟与索引体积，因此不能将其列为完全未测项；但仍需在现代硬件、索引实现和实际工作负载下重新验证。

事实来源：表 3，第 5.1 节 · [原文](https://arxiv.org/pdf/2104.08663v4)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 补标会改变关于检索器的判断

TREC-COVID，另加980条人工查询—文档标注；同一数据集下换标注集合，指标仍为nDCG@10。

| 系统 | 原标注nDCG@10 | 扩充标注nDCG@10 |
|---|---|---|
| BM25 | 0.656 | 0.668 |
| ANCE | 0.654 | 0.735 |

- **结果解读**：补标后 ANCE 从略低于 BM25 转为更高，说明原结果受词法检索池化标注偏差影响；同时补标本身也不是全部未标相关文档的穷尽真值。

事实来源：表 4，第 6 节 · [原文](https://arxiv.org/pdf/2104.08663v4)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界、缺口与下一步

- **局限与混杂**：BEIR 提供的是单轮检索排序证据，不能直接推导多轮搜索或 RAG 最终答案质量。
- **来源内部差异**：正文称 docT5query 在 11/18 项胜过 BM25，而图 3 显示 12/18，本文保留原文差异而不暗中调和。
- **相比既有基准与下一步**：相比仅优化单一数据集，BEIR 强调跨域迁移、资源开销和标注条件；下一步应固定语料、截断、硬件和判定集，开展成本匹配对比并扩充人工相关性标注。

[原始证据](https://arxiv.org/pdf/2104.08663v4)
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

上述方法、对照与局限一起决定何时适合使用这个基准；表格不构成跨协议排行榜，结构校验也不证明事实正确或完成复现。

相关测量与对照：[BRIGHT](bright.md) · [RAGBench](ragbench.md) · [KILT](kilt.md)

<!-- RESEARCH-DECISION:END -->
