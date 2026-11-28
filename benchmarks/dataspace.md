# DataSpace：混合工作区中的可验证分析

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2026-08 · 论文 v1` · [原始来源](https://arxiv.org/html/2608.03451v1)<br>
> **Grok 4.5 / DataSpace-Agent — Task accuracy (272/410): 66.34%**<br>
> <sub>表 3 固定 DataSpace-Agent 比较六个模型时最佳；410 题，不是不同模型与 harness 任意组合的上限。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dataspace.en.md) &nbsp;|&nbsp; [🏠 主页](../README.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dataspace.json)
<!-- NOTE-NAV:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读正文第 1–7 节与附录 A.1–A.8、B（24 页），涵盖数据构造、评审、评分算法、运行配置、子组与失败分析；核对表 3、11、12。

[arXiv 2608.03451v1 · 2026-08-04](https://arxiv.org/pdf/2608.03451v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DataSpace 从 BULL 和 EHRSQL 的可执行查询出发，联合翻译问题与数据库、按关系约束采样，再把表内容渲染成 CSV、JSON、SQLite、Markdown、PDF 或视频。每题由至少两名专家先独立求解、后核对答案和评分配置。最终 410 题中，265 题跨语言、134 题需要多种模态；文件中出现视频并不等于解题必须看视频。代理只收到问题和工作目录，需提交完整 CSV。

[来源](https://arxiv.org/pdf/2608.03451v1)

<!-- EDITORIAL-METHOD:START -->
编辑比较：Spider／BIRD 侧重关系查询，DataSpace 将输入扩展到多来源、跨语言和含多模态材料的工作区，同时保留结构化输出核对。它改变的是证据与数据异构性；并非每题都有全部模态，也不能据总分推断图像理解或跨语言能力的独立贡献。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

官方指标是完整结果表的二元正确率：列名和列顺序可变，但必须存在一一列映射；数值按固定精度和单位规范化，重复行数量保留，要求排序的题目还比较行顺序。多行、多列、类型或单位错误都可能让整题记零，不使用 LLM 作为最终答案裁判。DataSpace-Agent 固定框架对比使用 60 次模型调用、50 次工具动作、1,800 秒、4 CPU 和 16 GiB 内存，单个 shell 动作最多 180 秒，断网；每次模型输出最多 32,768 token、推理设置取提供方默认值。

[来源](https://arxiv.org/pdf/2608.03451v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 固定 DataSpace-Agent 的准确率与资源对照（选取结果）

2026 年 7 月端点、全部 410 题；完整表二元评分；token 和费用均为每题平均值，费用按当时定价；32,768 输出 token／调用；固定 60 模型轮次、50 工具动作和 1,800 秒，未报告种子方差。

| 模型 | 正确题数／410 | 任务正确率（%） | 每题 token（千） | 每题 API 费用（美元） |
| --- | --- | --- | --- | --- |
| Grok 4.5 | 272/410 | 66.34 | 301.9 | 0.169 |
| GPT-5.6 Sol | 265/410 | 64.63 | 77.8 | 0.200 |
| MiMo-V2.5 | 161/410 | 39.27 | 237.9 | 0.011 |

事实位置：表 3，第 7 页；表 11，第 23 页；附录 A.7，第 21–22 页 · [来源](https://arxiv.org/pdf/2608.03451v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

固定 MiMo-V2.5 时，Grok Build 与 Smolagents 分别为 190/410（46.34%）和 127/410（30.98%），但只共享 1,800 秒截止时间，内部动作上限与上下文策略保持原生，不能归因于单一组件。Grok 的 136 个失败由 GPT-5.6 Sol 初步分类并由人核验：71 个发生在输出物化，31 个在任务意图；这是一个系统的错误分布，不是全行业故障率。

全部 410 题输入公开，但仅 60 题公开参考答案与评分配置，另 350 题保留给官方完整评测。比赛 A/B 榜采用挑战专用规则；本文已定稿的评估协议不能直接等同比赛排名。未报告重复运行不确定性。

在固定模型和动作预算下，把错误拆为目标结果定义、证据抽取、关系计算和 CSV 物化；分别加入有类型的中间表及输出契约检查，报告完整表正确率与失败恢复成本，并用同一任务的模态替换控制难度。

[来源](https://arxiv.org/pdf/2608.03451v1)
<!-- EVIDENCE:limitations:END -->
