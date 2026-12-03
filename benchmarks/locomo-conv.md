# LoCoMo-Conv：请求形式、证据召回与回答质量分开测

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-03` · [原始来源](https://arxiv.org/abs/2609.03467)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](locomo-conv.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/locomo-conv.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-09-03` |
| **核心考察** | 保留 LoCoMo 的历史和证据，将问题改为对话、隐式、反事实及组合查询，分别测检索与回答。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.03467) · [💻 代码](https://github.com/MiuLab/LoCoMo-Conv) · [📦 数据](https://github.com/MiuLab/LoCoMo-Conv/tree/main/data) · [📊 结构化结果 JSON](../data/results/locomo-conv.json) · [📚 引用 5](https://www.semanticscholar.org/paper/c8f255f5fc741dc8e619b32d45a370be073e600f) |
| **相关评测** | [LoCoMo](locomo.md) · [LongMemEval](longmemeval.md) · [MemoryAgentBench](memoryagentbench.md) · [MPBench](mpbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/locomo-conv-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/locomo-conv-light.svg" />
  <img alt="LoCoMo-Conv 主轨道成绩对比图（Dialog recall）" src="../assets/charts/locomo-conv-light.svg" width="100%" />
</picture>

<sub>Dialog recall · 15 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.659（AnchorMem / Gemma 4 31B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/locomo-conv.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 v2 正文第 1—8 节及附录 A—H，包括全部提示、人工问卷、案例与随机性表；检查 PDF 中的提示。完整阅读固定提交 `1925e924c36e632283ea91f2212157829f4e0e45` 的 README 及检索评分脚本。未逐项审计运行缓存或复现实验。

[arXiv 2609.03467v2 (2026-09-22)](https://arxiv.org/html/2609.03467v2)

[辅助材料（2026-09-30查阅）](https://github.com/MiuLab/LoCoMo-Conv/blob/1925e924c36e632283ea91f2212157829f4e0e45/README.md)

[辅助材料（2026-09-30查阅）](https://github.com/MiuLab/LoCoMo-Conv/blob/1925e924c36e632283ea91f2212157829f4e0e45/retrieval/compute_retrieval_metrics.py)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

LoCoMo-Conv 固定原始对话历史而改写当前请求形态，用以分离“请求表达方式”“源片段召回”与“回答事实使用”。

- **测量对象与请求改写**：直接继承 LoCoMo10 的对话、答案与证据编号，将请求改写为第一人称明确询问（1,986 题）、隐式场景（1,986 题）、错误前提（排除 446 道无答案对抗题后 1,540 题）与组合请求（1,069 对证据有交集但不全同的原题）；例如把直问爱好改成围绕该爱好求建议的情境，系统须在历史不变的前提下自行推断检索目标。
- **相比既有基准**：本基准直接复用 LoCoMo 数据而非仅作概念比较；与 LoCoMo-Plus 测潜在约束一致性不同，LoCoMo-Conv 保留具体答案与证据编号，分别计量取回源片段与回答使用事实，二者不可互换。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

五套记忆系统共享嵌入与回答骨干，但底层记忆单元粒度与检索阈值处理并不完全等价。

- **协议与预算差异**：五系统共用 `all-MiniLM-L6-v2` 嵌入与 `gemma-4-31B-it` 骨干，取前 10 个记忆单元，回答温度 0、上限 300 词元；AnchorMem 单元为平均 12.8 轮的块（非等文本预算），Memora 关闭默认 0.4 阈值（否则 42%—71% 对话查询无返回）。
- **检索与回答计分**：检索 Recall 按原文子串或元数据 `dia_ids` 覆盖计算（不保证摘要保留完整答案）；Dialog/Implicit 按事实使用 0/0.5/1 评分，错误前提按未察觉/犹疑/纠正评分，组合题按原子事实覆盖率评分；GPT-5.4-mini 为主裁判及改写模型，Claude-Opus-4.7 负责三维质量比较。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 召回源片段不等于正确使用内容

分数为0—1，按查询分别计算召回再平均，事实使用允许部分分。mem0隐式召回高于AnchorMem，回答事实使用却更低；不能把来源编号被取回等同于有效信息被保留和使用。

公开Dialog和Implicit各1986题；评分脚本按实际缓存条目聚合，本次未独立审计每行完成数。

| 系统 | Dialog召回 | Implicit召回 | Dialog事实使用 | Implicit事实使用 |
|---|---|---|---|---|
| AnchorMem | 0.659 | 0.368 | 0.598 | 0.364 |
| mem0 | 0.547 | 0.456 | 0.366 | 0.33 |
| Memora | 0.608 | 0.445 | 0.501 | 0.388 |

定位：表4：部分召回与回答差异 · [原文](https://arxiv.org/html/2609.03467v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 多角度检索增加额外调用，收益因表示而异

同一骨干和索引，额外GPT-5.4-mini生成3—5个检索角度并分别搜索，用RRF合并到前10；增加调用与候选量，没有等成本比较。组合覆盖与隐式事实使用的评分不同。

公开Implicit为1986题、组合库1069簇；不混入附录旧300簇方差结果。

| 配置 | Implicit召回 | Implicit事实使用 | Composed召回 | Composed覆盖 |
|---|---|---|---|---|
| AnchorMem 原始配置 | 0.368 | 0.364 | 0.279 | 0.31 |
| AnchorMem 加查询改写 | 0.524 | 0.47 | 0.432 | 0.413 |
| mem0 原始配置 | 0.456 | 0.33 | 0.374 | 0.29 |
| mem0 加查询改写 | 0.453 | 0.337 | 0.364 | 0.284 |

定位：表4：部分查询改写干预 · [原文](https://arxiv.org/html/2609.03467v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 同一记忆下，先复述错误前提可能有害

同一前10记忆，仅改变回答提示，0/0.5/1纠正分数。要求先复述用户情境降低成绩，加入引用选择只挽回一部分；这是特定提示的效果，不能概括所有推理策略。

公开错误前提池1540题，主结果一次贪心运行。

| 系统 | 普通回答 | 仅加推理 | 推理加记忆选择 |
|---|---|---|---|
| AnchorMem | 0.653 | 0.49 | 0.523 |
| mem0 | 0.548 | 0.381 | 0.387 |

定位：附录F表13：错误前提提示干预 · [原文](https://arxiv.org/html/2609.03467v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 人工诊断揭示改写与裁判边界

三名标注者，类别用多数票；首行为计数，其他为0—1比例。组合题一致率按事实标签计算，抽样50题。人工相关性偏好更常选oracle，不能只用总体方向声称CoT逐维等价。

各行显示抽样题数；验证只覆盖子集。

| 检查 | 计数或比例 | 抽样题数 |
|---|---|---|
| 隐式改写没有明确提问 | 36 | 40 |
| 事实使用裁判一致率 | 0.72 | 50 |
| 错误前提裁判一致率 | 0.76 | 50 |
| 组合题裁判一致率 | 0.79 | 50 |
| 人工相关性：CoT胜 | 0.12 | 50 |
| 人工相关性：oracle胜 | 0.3 | 50 |

定位：附录G表15与表18：人工诊断 · [原文](https://arxiv.org/html/2609.03467v2)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

局部诊断子集、非统一证据视图的质量评审，以及正文与附录的多处计数不一致，共同限定了当前结果的归因与外推边界。

- **边界与混杂**：“静默依据”分析仅选 oracle 仍未说出标准事实的 332 道隐式题（不估计全量发生率）；质量裁判按各回答实际可见记忆评分并奖励具体记忆使用，信息量与依据并不对齐；`supportive_memory` 源自成功 CoT 选择，非独立人工金证据；mem0 与 Memora 的差距混杂检索索引、提示与内容保存，不可单归因于压缩。
- **数字与实现口径冲突**：主表 AnchorMem 组合召回 0.279 → 0.432 差 15.3 个百分点，而正文写 14.7；附录 H 表 20 仍用旧 300 组合簇且分数明显低于主表（不可将“差 0.4 个百分点以内”或标准差套到 1,069 簇主表）；附录 F 的 1,112 次翻转与五系统各 175—195 次无法对账；评分脚本跳过缺失缓存、空金证据记 0，且人工抽样小、改写共享源对话。
- **未覆盖缺口与下一步**：在同源问题、同骨干与同词元预算上保留改写、无记忆、随机记忆与 oracle 对照，核验摘要是否真保留答案语义以区分 `dia_id` 覆盖与语义覆盖；用共同证据视图做人工质量比较，公开每行实测题数，并将旧 300 簇方差试验与 1,069 簇主结果严格分离。
<!-- EVIDENCE:limitations:END -->
