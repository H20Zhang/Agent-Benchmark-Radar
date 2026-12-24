# LoHoSearch：大候选空间与复杂约束下的长程搜索

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-06-11` · [原始来源](https://arxiv.org/abs/2606.12837)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](lohosearch.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/lohosearch.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-06-11†` |
| **核心考察** | 考察超大候选空间、复杂约束结构、长程搜索和上下文管理。 |
| **评测维度** | `推理密集检索` · `实时与变化语料` · `网页与实时搜索` · `代码与研究仓库` · `确定性指标` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.12837) · [📦 数据](https://huggingface.co/datasets/meituan-longcat/LoHoSearch) · [📊 结构化结果 JSON](../data/results/lohosearch.json) · [📚 引用 10](https://www.semanticscholar.org/paper/744f895e1aa9a6c1f919ac6d37beb03ca2424056) |
| **相关评测** | [LiveBrowseComp](livebrowsecomp.md) · [BrowseComp](browsecomp.md) · [WANDR](wandr.md) · [MERRIN](merrin.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lohosearch-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lohosearch-light.svg" />
  <img alt="LoHoSearch 主轨道成绩对比图（Mean two-judge accuracy (%)）" src="../assets/charts/lohosearch-light.svg" width="100%" />
</picture>

<sub>Mean two-judge accuracy (%) · 6 条已记录结果 · 3 个骨干模型 · 已记录最佳：34.74%（直连 · GPT-5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/lohosearch.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

- **核对范围**：v2 全部实质正文、局限和附录 A–D，包括图构造、过滤、置信度公式、完整提示与工具定义及两个案例；核对表 2–3。
- **主来源版本**：[arXiv 2606.12837v2 · 2026-06-17](https://arxiv.org/pdf/2606.12837v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

LoHoSearch 将大候选空间求交、复杂图约束推理以及超长搜索轨迹下的上下文管理设为核心测量对象。

- **测量对象与构造**：从英文 Wikipedia 页面与超链接构建约 762 万实体、2.65 亿有向边知识图，采样低流行度实体及大候选集合关系；树状题需多约束求交唯一确定答案，图状题进一步引入循环与交叉约束（最多 10 个实体），由 `DeepSeek-V3.2` 将隐去实体名的结构改写为自然语言问题并参与验证与筛难，最终形成 544 题（树状 282、图状 262，覆盖 11 类）。
- **求解特征**：代理需沿专辑、歌手、制作人等关系逐项排除候选并输出唯一实体及置信度，不能停留在只满足局部线索的对象。
- **相比既有基准**：编辑比较下，论文直接对照 BrowseComp，以图控候选空间与约束结构的合成题取代纯人工构题，新增结构难度与长上下文管理压力；它并非近期事实基准，与 LiveBrowseComp 的新鲜度诊断互补而不可互替。

[来源](https://arxiv.org/pdf/2606.12837v2)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

复现或解释表 2 与表 3 时，需固定双裁判平均口径、上下文超限管理触发条件以及未公开的总预算边界。

- **评测协议与工具**：各模型共享搜索与网页读取工具（单次最多 5 条搜索、3 页读取），`temperature = 1.0`，200K 上下文划分为 184K 输入与 16K 输出，推理模式沿用官方默认；总工具调用上限、墙钟上限与主表重复次数未明确披露。
- **双裁判与校准指标**：正确率由 `GPT-4.1`（BrowseComp 提示）与 `Qwen2.5-32B`（SimpleQA 提示）各自判分后取均值，并非要求双裁判一致；ECE 采用 5 个等宽置信度区间，缺失置信度输出会引入噪声。
- **上下文干预**：上下文使用超过 80% 时触发摘要压缩或丢弃历史，`Verify` 在提交前额外检查约束条件，但未配平额外计算成本。

[来源](https://arxiv.org/pdf/2606.12837v2)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取模型的分数与置信度误差

v2 全部 544 题；每位裁判以题数为分母，再平均正确率；ECE 越低越好，缺失置信度处理未充分说明。模型推理模式不同，不能称同等推理计算。

| 模型 | 双裁判平均正确率（%） | ECE（%） |
| --- | --- | --- |
| GPT-5.5 | 34.74 | 48 |
| Claude-Opus-4.6 | 15.62 | 31 |
| DeepSeek-V4-Flash | 10.02 | 48 |

事实位置：表 2，第 5 页；附录 A，第 10–11 页 · [来源](https://arxiv.org/pdf/2606.12837v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 固定 DeepSeek-V4-Flash 的上下文处理对照

544 题、相同主干与搜索工具；上下文使用超过 80% 时处理历史；Verify 另外做提交前条件检查，实际总计算预算未配平。选取三项，不把 6.80 个百分点写成 6.8% 相对提升。

| 策略 | LoHoSearch 正确率（%） |
| --- | --- |
| 原始框架 | 10.02 |
| 摘要压缩 | 11.31 |
| 丢弃历史并最终校验 | 16.82 |

事实位置：表 3，第 5 页；第 3.3 节，第 6 页 · [来源](https://arxiv.org/pdf/2606.12837v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

- **核心结论与边界**：固定 `DeepSeek-V4-Flash` 下的对照表明“丢弃历史 + 最终校验”组合可提升 6.80 个百分点（10.02% → 16.82%），但这并非单纯扩大窗口的干预；图状题更难受实体与边数共同影响；平均调用 35 → 61 仅统计答对轨迹而非全任务成本；16 次采样 `pass@16` 为 38.3%，按置信度选答仅 24.6%，说明覆盖率与可部署选择差距明显。
- **局限与来源冲突**：单一 DeepSeek 家族筛难、英文 Wikipedia 单一语料与不完整唯一性核验（29.2% 题目人工未能彻底排除其他候选，图内唯一不等于开放世界唯一）限制外推；本文据 6 月 17 日 v2 而非尚待核验的 6 月 11 日初版；原文“提升 6.8%”实为 6.80 个百分点；表 2 中 GPT-5.5 与 Claude 为非推理模式而多数他行开启推理，且个别行受服务波动与安全拒答影响。
- **未覆盖缺口与下一步**：独立解耦候选规模与约束密度、以及等总预算下的上下文策略比较仍属缺口；下一步应固定题集分别改变候选数与约束密度，在匹配总 token 与调用数下对比摘要、显式候选状态与最终校验，补齐人工确认备选答案与独立裁判，并报告全量运行成本、失败与校准曲线。

[来源](https://arxiv.org/pdf/2606.12837v2)
<!-- EVIDENCE:limitations:END -->
