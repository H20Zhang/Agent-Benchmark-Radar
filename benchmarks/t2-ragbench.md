# T²-RAGBench：检索文本表格后回答数值问题

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-05-14` · [原始来源](https://aclanthology.org/2026.eacl-long.8/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](t2-ragbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/t2-ragbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · ↗ 过渡 (Transition) · `2025-05-14†` |
| **核心考察** | 考察真实财务报告中的文本与表格检索，以及检索后的数值推理。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `可靠性与鲁棒性` · `文档与语料库` · `数据库与表格` · `回答质量` · `检索质量` · `鲁棒性与安全` · `可执行验证` |
| **原始资源** | [📄 论文](https://aclanthology.org/2026.eacl-long.8/) · [💻 代码](https://github.com/uhh-hcds/g4kmu-paper) · [📦 数据](https://huggingface.co/datasets/G4KMU/t2-ragbench) · [📊 结构化结果 JSON](../data/results/t2-ragbench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/ddaa0ae18f1c2ae8f1e6633848ab883cb200f43e) |
| **相关评测** | [EnterpriseRAG-Bench](enterpriserag-bench.md) · [SpreadRAG](spreadrag.md) · [LeakDojo](leakdojo.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/t2-ragbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/t2-ragbench-light.svg" />
  <img alt="T²-RAGBench 主轨道成绩对比图（Weighted average Number Match）" src="../assets/charts/t2-ragbench-light.svg" width="100%" />
</picture>

<sub>Weighted average Number Match (%) · 9 条已记录结果 · 4 个骨干模型 · 已记录最佳：76.8%（Structure-aware Hybrid RRF + Company/Year Boost (BM25 + modernbert-embed-base) / Claude Sonnet 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/t2-ragbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 EACL 正式论文 27 页，包括正文、局限及附录 A–K：全部六个数据示例、预处理、改写／检索／生成／摘要提示与错误分析；核对表 3–4 和数值评分公式。

[EACL 2026 · 2026.eacl-long.8 · 165–191](https://aclanthology.org/2026.eacl-long.8.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

T²-RAGBench 将金融文本与表格问答改写为上下文独立查询，检验检索定位证据后的数值推理能力。

- **测量对象与构造**：EACL 正式版包含 23,088 个问题—答案—上下文三元组（FinQA 8,281 题、ConvFinQA 首轮 3,458 题、TAT-DQA 11,349 题）。文本与表格合并为去重后的 7,318 个 Markdown 上下文单元（均值约 924 token），并非完整长报告；Llama 3.3-70B 在保留原答案前提下补充元数据改写问题。
- **任务形态与单证据假设**：示意流程将笼统的“2009 年自由现金流是多少”改写为指定公司、年份和计算口径的查询，再检索对应文本表格并计算数值。每题假定仅有一个所需金标上下文，未穷尽标注替代证据。
- **相比既有基准**：相比直接来源 FinQA、ConvFinQA 与 TAT-DQA 预先给定回答上下文，T²-RAGBench 通过公司、年份和指标限定让检索目标可辨认并引入检索阶段；它新增的是证据定位与数值回答之间落差的坐标，并非原始 PDF 版面理解、跨报告综合或持续金融分析代理评测。

[来源](https://aclanthology.org/2026.eacl-long.8.pdf)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

三个子集分别建库并采用统一检索—阅读管线，但主数值指标对符号与十进制尺度宽容。

- **评测协议与检索配置**：三个子集各自建库与评测，主检索采用 multilingual-e5-large-instruct 与 Chroma，取前 3 个单元送入量化 Llama 3.3-70B 或 QwQ-32B（两张 H100）。Hybrid BM25 结合词法与稠密检索；Summarization 用摘要检索并作答，SumContext 用摘要检索但向生成器提供原文。输出为固定 JSON，非数值即失败；完整解码、重试与费用预算未报告。
- **指标定义**：MRR@3 计首个金标排名的倒数，Recall@3 计是否命中。Number Match（NM）先取绝对值并消除最接近的十进制尺度差，归一化比值与 1 相差小于 0.01（或两者绝对值均小于 0.01）即判匹配；该定义可能放过符号与十的整数幂尺度错误，不是严格财务数值正确率。

[来源](https://aclanthology.org/2026.eacl-long.8.pdf)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 固定 Llama 3.3-70B 的检索与数值结果

三个子集共 23,088 题的问题数加权均值，各自独立语料；E5 检索，前三上下文，量化 Llama 3.3-70B。NM 对符号和十进制尺度不敏感，MRR 与 Recall 定义不同；给定正确上下文的 NM 为 72.7%，不属于真实检索系统。

| 方法 | NM（%） | MRR@3（%） | Recall@3（%） |
| --- | --- | --- | --- |
| Base-RAG | 35.8 | 32.6 | 39.8 |
| Hybrid BM25 | 40.9 | 35.2 | 49.4 |
| Summarization | 22.2 | 36.9 | 46.4 |
| SumContext | 39.5 | 37.0 | 46.3 |

事实位置：表 3，论文集第 171 页（PDF 第 7 页）；第 3、5 节 · [来源](https://aclanthology.org/2026.eacl-long.8.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 总体赢家不等于每个子集赢家

相同 Llama 3.3-70B 设置；三个分母分别 8,281、3,458、11,349 题，上下文数分别 2,789、1,806、2,723。此处只比较数值匹配，不将其解释为所有计算步骤正确。

| 方法 | FinQA NM（%） | ConvFinQA NM（%） | TAT-DQA NM（%） |
| --- | --- | --- | --- |
| Hybrid BM25 | 41.7 | 50.3 | 37.4 |
| SumContext | 47.2 | 55.5 | 29.1 |

事实位置：表 2–3，论文集第 168、171 页（PDF 第 4、7 页） · [来源](https://aclanthology.org/2026.eacl-long.8.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

检索定位提升并不自动转化为更准的数值答案，且子集表现分化、正文与表格存在多处数值不一致。

- **边界与混杂**：Hybrid BM25 总体 NM 更高，但 SumContext 在 FinQA／ConvFinQA 单独领先，不存在全子集通吃；摘要虽提升 MRR，却会删去计算所需数值。同一模型家族同时参与改写与作答且仅抽样检验问题，低闭卷成绩不能证明无训练污染；1,583 例人工错误分析针对的是给定金标上下文的 Llama 错误，而非检索失败分布；主表总体按题数加权而非三子集等权平均。
- **来源内部差异**：摘要称 91.3% 问题上下文独立而第 4.2 节／图 3 为 93%，二者不合并。SumContext 正文均分 37.4／36.7 异于表 3 的 39.5／38.3（本页以表 3 为准），表 4 的 E5 与 OpenAI 数字也与邻近文字存在出入。MRR@3 低于 50% 不等于仅一半查询前三命中（那是 Recall@3 的含义）；正式版仅含三来源 23,088 题，未核验更早 32,908 版本及移除过程。
- **未覆盖缺口与下一步**：固定本正式版题集与上下文单元，做原文／摘要索引 × 原文／摘要阅读的二维对照，并列报告原 NM、保留符号与单位的严格数值检查及证据定位；核查多有效上下文与改写改变指标的案例，再在独立公司／年份及真实 PDF 解析链上验证泛化。

[来源](https://aclanthology.org/2026.eacl-long.8.pdf)
<!-- EVIDENCE:limitations:END -->
