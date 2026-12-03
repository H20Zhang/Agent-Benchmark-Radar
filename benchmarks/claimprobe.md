# ClaimProbe：忠实度改善，需要同时看整体质量与写作成本

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-12` · [原始来源](https://arxiv.org/abs/2608.28643)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](claimprobe.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/claimprobe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-12` |
| **核心考察** | 固定检索证据，逐项核对论断与来源，审计无依据论断、引用错配、漏引支持和必要事实覆盖。 |
| **评测维度** | `相关性与召回` · `轨迹诊断` · `文档与语料库` · `网页与实时搜索` · `代码与研究仓库` · `多模态与 GUI` · `检索质量` · `确定性指标` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.28643) · [💻 代码](https://github.com/SalesforceAIResearch/claimwriter-deep-research) · [📊 结构化结果 JSON](../data/results/claimprobe.json) · [📚 引用 0](https://www.semanticscholar.org/paper/8e5a72a020b385eafdf54a2d5806f660d2a3862c) |
| **相关评测** | [MC-Search](mc-search.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [BrowseComp-Plus](browsecomp-plus.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/claimprobe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/claimprobe-light.svg" />
  <img alt="ClaimProbe 主轨道成绩对比图（Hall (%, lower better)）" src="../assets/charts/claimprobe-light.svg" width="100%" />
</picture>

<sub>Hall (%, lower better) ↓ · 7 条已记录结果 · 已记录最佳：5.02%（ClaimWriter） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/claimprobe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述主论文版本的方法、设置、关键结果与局限；未独立复现实验。

v1 主文第 1–8 节、局限与附录 A–F，包括 PDF 中的评判／抽取提示；未独立执行系统或逐行核验发布代码的完整抽取器。

[arXiv:2608.28643v1](https://arxiv.org/html/2608.28643v1)

下列表格重新组织了有来源的选定事实。页首历史参考与正文采用的版本、切分和模型可能不同，不能跨表混合成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象、方法与比较

ClaimProbe 在固定检索证据的前提下单独评测写作模块的忠实度，并通过双向主张级审计对照整篇报告评分。

- **测量对象与构造**：保持检索证据不变、仅替换写作模块——先依问题生成提纲，再抽取并去重事实、分配章节，最后逐节写作并解析来源标记。
- **双向审计口径**：使用前 20 条候选双向核查报告主张与高相关源事实；默认指标接受部分支持，严格指标要求完全支持。
- **相比既有基准**：相比仅给出整篇报告宏观分数的评估，局部主张级审计能暴露幻觉与错引等细粒度错误，但并不自动消除裁判偏差。

[原文](https://arxiv.org/html/2608.28643v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与分母

主对照在三个宿主内固定检索证据，但三项忠实度指标使用各自独立分母，且 RACE 题量存在内部冲突。

- **评测协议与宿主**：三个宿主为 EDR（Enterprise Deep Research）、AI-Q（NVIDIA AI-Q）与 ODR（OpenDeepResearch），写作模型均为 GPT-5.5，宿主内固定检索证据。主 ClaimProbe 审计用 GPT-5.4-mini、100 题与 text-embedding-3-small（双向各取前 20 候选），合并分子／分母做微平均。
- **指标分母与题量冲突**：Hall 以全部报告主张为分母（无检索来源支持比例），Mis 以带引用主张为分母（所引来源不支持但其他已检索来源支持比例），Rec 以高相关源事实为分母（被报告覆盖比例），三者不可共用分母；默认接受部分支持，严格版要求完全支持。RACE 由 GPT-5.5 评判，但表 1 写 n=100、方法段写 50 道英文题，冲突尚未解消。

[设置来源](https://arxiv.org/html/2608.28643v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 固定证据后，主张级指标确实改善

EDR宿主、GPT-5.5写作、GPT-5.4-mini评判，100题微平均；默认指标接受部分支持，严格版另算。

| 写作配置 | Hall（%，越低越好） | Mis（%，越低越好） | Rec（%，越高越好） | 严格Hall（%，越低越好） | 严格Rec（%，越高越好） |
|---|---|---|---|---|---|
| 原写作模块 | 15.89 | 18.94 | 36.83 | 54.05 | 13.67 |
| ClaimWriter | 5.02 | 5.43 | 45.85 | 28.55 | 24.48 |

这支持固定来源条件下的写作侧忠实度收益，不表示检索覆盖变好，也不能直接推断现实部署中幻觉率。

事实来源：表 2，第 4–5.2 节 · [原文](https://arxiv.org/html/2608.28643v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 三个宿主的整体评分都小幅下降

RACE、GPT-5.5评判；原文题量50／100冲突未解决。每行只比较同一宿主的原写作模块和ClaimWriter。

| 宿主 | 原整体分（0–1） | ClaimWriter整体分（0–1） | 原可读性（0–1） | ClaimWriter可读性（0–1） |
|---|---|---|---|---|
| EDR | 0.544 | 0.536 | 0.510 | 0.470 |
| AI-Q | 0.553 | 0.535 | 0.528 | 0.473 |
| ODR | 0.540 | 0.530 | 0.523 | 0.485 |

应解释为忠实度提高，伴随小幅整体评分下降和可读性下降，不能再写成“RACE 有所改善”。

事实来源：表 1，第 5.1 节 · [原文](https://arxiv.org/html/2608.28643v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 首次写作并非等预算对照

EDR、GPT-5.5，每份报告的写作阶段平均；不含搜索、工具、查询或计划生成成本。

| 写作配置 | 输入词元／报告 | 输出词元／报告 |
|---|---|---|
| 原写作模块 | 1019276 | 92252 |
| ClaimWriter | 9697825 | 700626 |

复用事实结构可能降低后续更新成本，但首次写作成本显著增加。更新实验只有 5 题，不能从这里推定任意工作负载都能摊薄成本。

事实来源：表 7，附录 E · [原文](https://arxiv.org/html/2608.28643v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界、缺口与下一步

主张级忠实度提升伴随显著的首写开销与小幅整体分下滑，且自动裁判本身仍受抽取与候选截断制约。

- **边界与混杂**：评判依赖抽取器、相关性标签与前 20 条候选，漏检会直接影响指标；Hall 的 κ=0.484 基于人类一致标签，对多数票仅 0.299，不可省略该范围。
- **内部冲突**：附录声称更新后所有指标变动在 ±1 个百分点内，但表 6 的严格 Hall 从 43.7 升至 45.3，本页保留该冲突。
- **未覆盖缺口与下一步**：配平写作预算，独立审计前 20 候选漏检与人类标签一致性，并扩大更新任务规模以检验成本摊薄边界。

[原始证据](https://arxiv.org/html/2608.28643v1)
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

上述方法、对照与局限一起决定何时适合使用这个基准；表格不构成跨协议排行榜，结构校验也不证明事实正确或完成复现。

相关测量与对照：[DeepResearch Bench](deepresearch-bench.md) · [LiveDRBench](livedrbench.md) · [Mr.LHDR](mr-lhdr.md)

<!-- RESEARCH-DECISION:END -->
