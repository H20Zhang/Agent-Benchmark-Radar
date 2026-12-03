# EnterpriseRAG-Bench：检验企业资料中的冲突、约束与无答案

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-04-14` · [原始来源](https://arxiv.org/abs/2605.05253)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](enterpriserag-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/enterpriserag-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-04-14†` |
| **核心考察** | 考察企业式知识库中的检索、多文档推理、冲突处理、完整性和无答案识别。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `可靠性与鲁棒性` · `文档与语料库` · `多源与异构数据` · `回答质量` · `检索质量` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.05253) · [💻 代码](https://github.com/onyx-dot-app/EnterpriseRAG-Bench) · [📦 数据](https://huggingface.co/datasets/onyx-dot-app/EnterpriseRAG-Bench) · [📊 结构化结果 JSON](../data/results/enterpriserag-bench.json) · [📚 引用 17](https://www.semanticscholar.org/paper/5d41c21f0cf12c5f0822b81cb8f77a6e3067ece6) |
| **相关评测** | [MERRIN](merrin.md) · [MC-Search](mc-search.md) · [T²-RAGBench](t2-ragbench.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/enterpriserag-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/enterpriserag-bench-light.svg" />
  <img alt="EnterpriseRAG-Bench 主轨道成绩对比图（Correctness percent）" src="../assets/charts/enterpriserag-bench-light.svg" width="100%" />
</picture>

<sub>Correctness percent (%) · 4 条已记录结果 · 已记录最佳：68.8%（BM25） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/enterpriserag-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：20 页正文第 1–8 节及附录 A–D，涵盖问题生成流程、评测、金标修订以及精确语料／金标统计；未运行系统或核验实时榜单。
- **主来源版本**：[arXiv v1, 2026-05-05](https://arxiv.org/pdf/2605.05253v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相较公开网页或单库问答，EnterpriseRAG-Bench 将多种企业资料来源、冲突版本、限定条件与无答案任务整合进同一家合成公司。
- **测量坐标变化**：它把企业工作资料的组织形态与噪声纳入测量，但资料检索仍不等同于企业权限管理或真实应用执行。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

EnterpriseRAG-Bench 将合成企业知识库中的跨源冲突消解、条件限定检索、多文档完整性汇总与无答案识别设为核心测量对象。

- **测量对象与构造**：构建合成公司 Redwood Inference，先定组织、战略、人员、目录与文档规范，再生成高一致性项目核心与按主题控制的背景文件，最终形成 511,962 篇文档（覆盖 9 类企业来源）与 10 类共 500 道问题。
- **噪声与标注机制**：完整性题将事实分散在 4–10 篇互相可见文档中；语料注入 5% 随机错放、3% 模型精选合理错放、事实冲突近重复及杂项文件；问题由单文档反推、工具探索或预设文档簇生成，并以 BM25、向量与 Bash 代理结果池补查金标。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 6 与表 7 时，需区分固定 top-10 检索与可变预算代理，以及三项指标各自的分母。

- **检索与代理设置**：BM25 采用 OpenSearch 标准分析器与拼接文本字段，向量检索采用 3,072 维 `text-embedding-3-large` 与 Qdrant 余弦相似度（二者固定 top-10）；Bash 代理使用 `GPT-5.4 low` 迭代执行 `grep`/`find`/`read`（上限 10 分钟、文档数可变）；各系统答案生成与评判统一采用 `GPT-5.4 medium`。
- **评测协议与分母**：正确性为二元语义对齐，完整性为去除引用格式后的原子事实覆盖比例，二者独立判定；文档召回与无效额外文档仅覆盖 470 道有金标 ID 的题（排除 10 道 High Level 与 20 道 Info Not Found）。
- **榜单聚合方式**：榜单按每题“正确时取完整性、否则记 0”求平均，不等同于两个总体均值相乘。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 正确性与完整性分开比较

答案指标覆盖500题；无效文档数只对470道有金标ID的题计分，单位为篇而非比例。BM25固定10篇，Bash最多10分钟、返回量可变；GPT-5.4 medium生成/评判。

| 系统 | 正确率（%） | 完整性（%） | 无效额外文档数 |
|---|---|---|---|
| BM25 | 68.8 | 56.0 | 9.0 |
| Bash Agent | 60.6 | 61.1 | 2.0 |

事实来源：表 6；节 6.1 · [论文](https://arxiv.org/pdf/2605.05253v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 完整性题：召回更多不保证答对

20道完整性问题，平均6.5个标准文档、范围2–10；百分数，召回按每题标准集合，正确率按最终回答；两系统预算不等。

| 系统 | 正确率（%） | 文档召回率（%） |
|---|---|---|
| BM25 | 40.0 | 46.5 |
| Bash Agent | 35.0 | 59.0 |

事实来源：表 7，完整性行 · [论文](https://arxiv.org/pdf/2605.05253v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **正确率与完整性呈现权衡**：总体上 BM25 正确率更高（68.8% 对 60.6%），而 Bash 代理完整性更高（61.1% 对 56.0%）且无效额外文档更少（2.0 对 9.0 篇），不能用单一指标概括全面领先。
- **高文档召回不自动转化为正确答案**：在 20 道完整性题上，Bash 文档召回率明显高于 BM25（59.0% 对 46.5%），正确率却更低（35.0% 对 40.0%）；且 Bash 拥有 10 分钟动态探索而非固定 top-10，属于系统级取舍而非等预算检索算法对比。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：仅模拟单一科技公司，扁平 JSON 省略真实线程树、富媒体与权限控制，大批量背景文件一致性弱于核心文档；局部嵌入密度接近作者公司 Onyx 内部样本不等于全面现实有效性；金标池化共享了被评基线系统，且 20 道无答案题全员 100% 不足以证明稳健拒答。
- **来源内部冲突**：Constrained 题在正文与生成流程中要求唯一金标文档，但表 11 与附录 D.3 报告均值 1.4（范围 1–2）；第 5 节的修正感知评分与版本内冻结金标榜单须区分；约 50 万与表 1 近似数为概算，精确发布总数为表 9 的 511,962 篇；High Level 流程明确不能保证每题皆可由发布文档完整回答，但其参考答案来自公司框架资料。
- **未覆盖缺口与下一步**：真实多步线索发现、多模态、时效、权限与等预算对照仍属缺口；下一步应冻结金标版本，扩展独立企业语料与盲审人工评估，并在相同延迟与 token 预算下评测系统。
<!-- EVIDENCE:limitations:END -->

相关基准：[gatemem](gatemem.md) · [mudabench](mudabench.md)
