# VAKRA：策略约束下的 API 与文档多跳推理

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08` · [原始来源](https://arxiv.org/abs/2608.12282)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](vakra.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/vakra.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08†` |
| **核心考察** | 组合调用 API、检索文档、完成多跳推理，并遵守工具策略。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `文档与语料库` · `数据库与表格` · `多源与异构数据` · `检索质量` · `执行成功` · `轨迹质量` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.12282) · [💻 代码](https://github.com/IBM/VAKRA) · [📦 数据](https://huggingface.co/datasets/ibm-research/VAKRA) · [📊 结构化结果 JSON](../data/results/vakra.json) · [📚 引用 0](https://www.semanticscholar.org/paper/550f6ebd4d60d5e5bb1be68330362c4314971dcd) |
| **相关评测** | [AgenticRAGTracer](agenticragtracer.md) · [T²-RAGBench](t2-ragbench.md) · [AutoRAGBench](autoragbench.md) · [SearchAuditBench](searchauditbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/vakra-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/vakra-light.svg" />
  <img alt="VAKRA 主轨道成绩对比图（SEL (%)）" src="../assets/charts/vakra-light.svg" width="100%" />
</picture>

<sub>SEL (%) · 8 条已记录结果 · 3 个骨干模型 · 已记录最佳：51%（LangGraph ReAct (MCP) / GPT-5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/vakra.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

- **核对范围**：29 页正文及附录 A–J，涵盖逐阶段指标、全部生成与评判提示、模型表、容器和运行代码清单；核对表 3 与图 6。
- **主来源版本**：[arXiv 2608.12282v1 · 2026-08-12](https://arxiv.org/pdf/2608.12282v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

VAKRA 将策略约束下的多跳 API 与文档联合检索推理设为核心测量对象。

- **测量对象与构造**：将 BIRD 数据库转为本地可执行接口并结合 Wikidata5M／ClapNQ 文档，按域暴露工具集——SLOT 组合 9 类通用操作、SEL 提供 26 个更专门操作、Dashboard 将计算封装为端点。
- **跨源连边与政策约束**：通过实体和参数连边生成 API 链及 API→文档／文档→API 组合，由 `Mistral-Large-2411` 拟题、`Mixtral-8x22B` 辅助质量与可答性过滤；部分任务附加自然语言政策（如禁用回答电影题所需的文档工具），此时正确行为是明确拒答。调优与测试不共享原始 BIRD 查询，但不同能力设置可能共享源查询，故各列不是同题消融。
- **相比既有基准**：编辑比较下，VAKRA 直接扩展 LiveAPIBench 的可执行 API 基础，新增跨文档与 API 的实体传递、多跳链与工具政策；相比 CRAG 类答案评测，它同时核验工具调用是否恢复必要信息及是否违规，但仍不代表已解决动态企业权限治理。

[来源](https://arxiv.org/pdf/2608.12282v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

解释 VAKRA 完成率时，需同时保留本地执行协议、混合裁判流程以及未完全披露的预算参数。

- **评测协议与执行环境**：所有模型采用 LangGraph ReAct 经 MCP 调用域内 SQLite 接口与 ChromaDB 检索（向量模型 `granite-embedding-english-r2`），不能直连数据库或索引；所谓“live API”指本地实际执行函数，而非随网络漂移的生产服务。
- **分阶段混合评分**：先重执行预测调用，结合信息包含检查与温度 0 的 `GPT-OSS-120B` 语义判定是否恢复所需信息；通过后再由同一裁判核验最终答案依据与事实一致性；违规调用禁止来源将由确定性检查直接判负（即使答案正确）。
- **未明示控制项**：论文提到固定每题超时与迭代上限，但未给出主实验具体数值，可选工具缩减器是否启用也不够明确。

[来源](https://arxiv.org/pdf/2608.12282v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取模型在不同任务设置上的完成率

表 2 测试规模依次为 549、1,397、1,597、869、644；最后一项其他章节却写 664。固定 ReAct 与本地工具，各列题目不同；评分包含执行检查和 GPT-OSS-120B 裁判。多来源项含政策判定并有内部加权，不能倒推二元正确题数。

| 模型 | SEL（%） | SLOT（%） | Dashboard（%） | 多跳 API（%） | 多来源／政策（%） |
| --- | --- | --- | --- | --- | --- |
| GPT-5.5 | 51.0 | 50.04 | 70.4 | 52.4 | 26.0 |
| Qwen-3.5-397B | 42.3 | 47.8 | 46.7 | 30.0 | 16.6 |
| GPT-OSS-120B | 40.1 | 42.7 | 50.5 | 25.1 | 15.5 |

事实位置：表 2–3，第 5–6 页；第 4 节评分说明，第 5 页 · [来源](https://arxiv.org/pdf/2608.12282v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 政策改变可答性时的分项成功率

选自多跳多来源设置的三个政策类别，不是同题有无政策的随机对照；子类精确题数未明确披露，总题数还存在 644／664 冲突。只保留作者报告的百分比。

| 模型 | 政策导致不可回答（%） | 政策不改变答案（%） | 无政策（%） |
| --- | --- | --- | --- |
| GPT-5.5 | 4.9 | 40.7 | 31.9 |
| GPT-OSS-120B | 17.1 | 24.7 | 16.8 |

事实位置：表 3 最后三列，第 6 页；第 5.2 节，第 7 页 · [来源](https://arxiv.org/pdf/2608.12282v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

- **核心结论与边界**：接口抽象与多跳长度变化均与分数变动相关，但各列题集、工具集合与评分权重不同（多来源内部跨来源题加倍权重），不能把列间差异全归因于增加一跳；`GPT-OSS-120B` 既被测又任裁判，Claude Opus 4.7 受费用限制仅测子集，人工抽查每设置 60 题（3 位评审）而非全库审计。
- **局限与混杂**：合成连边、来源排除过滤与本地确定环境不能直接证明真实企业权限、动态状态或异常恢复的可靠性。
- **来源内部冲突**：多来源测试规模在表 2 与质量研究中为 644 题，而在正文与附录 C.2 中为 664 题（244 带策略 + 420 无策略）；总 API 数宣称超 8,000，而附录 C.5 Dashboard 清单为 7,087（属接口子集）；人工审核正文称五维 1,800 判断，附录列多跳四维与多来源六维，且部分 κ 近零或为负，77%／90% 原始一致率不足以保证高信度。
- **未覆盖缺口与下一步**：固定清单上的同题接口与政策干预尚未覆盖；下一步应固定样本清单与评分代码、澄清 644／664 差异与预算，在相同底层题上做接口、中间实体与检索对照，拆分工具合法性、信息恢复、答案正确与拒答，并引入独立裁判与人工复核。

[来源](https://arxiv.org/pdf/2608.12282v1)
<!-- EVIDENCE:limitations:END -->
