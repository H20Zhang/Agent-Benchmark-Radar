# DataSpace：混合工作区中的可验证分析

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2026-08 · 论文 v1` · [原始来源](https://arxiv.org/html/2608.03451v1)<br>
> **Grok 4.5 / DataSpace-Agent — Task accuracy (272/410): 66.34%**<br>
> <sub>表 3 固定 DataSpace-Agent 比较六个模型时最佳；410 题，不是不同模型与 harness 任意组合的上限。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dataspace.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dataspace.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-08†` |
| **核心考察** | 在混合数据库、文件、文档和多媒体的工作区中完成可验证分析。 |
| **评测维度** | `Text-to-SQL` · `端到端分析` · `数据理解与探索` · `文档与语料库` · `数据库与表格` · `代码与研究仓库` · `多模态与 GUI` · `多源与异构数据` · `回答质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.03451) · [📊 结构化结果 JSON](../data/results/dataspace.json) · [📚 引用 5](https://www.semanticscholar.org/paper/9dc03f271a472e95ebd42d29e414e859a7235cb0) |
| **相关评测** | [DSAgentBench](dsagentbench.md) · [DataClawBench](dataclawbench.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [FDABench](fdabench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dataspace-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dataspace-light.svg" />
  <img alt="DataSpace 主轨道成绩对比图（Task accuracy (%)）" src="../assets/charts/dataspace-light.svg" width="100%" />
</picture>

<sub>Task accuracy (%) · 6 条已记录结果 · 3 个骨干模型 · 已记录最佳：66.34%（DataSpace-Agent / Grok 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dataspace.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读正文第 1–7 节与附录 A.1–A.8、B（24 页），涵盖数据构造、评审、评分算法、运行配置、子组与失败分析；核对表 3、11、12。

[arXiv 2608.03451v1 · 2026-08-04](https://arxiv.org/pdf/2608.03451v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DataSpace 从 BULL 和 EHRSQL 的可执行查询出发，将数据库内容渲染为多格式混合工作区，并要求代理仅凭问题与目录提交可程序核验的完整 CSV 结果表。

- **测量对象与构造**：联合翻译问题与数据库、按关系约束采样，再将表内容渲染为 CSV、JSON、SQLite、Markdown、PDF 或视频；每题由至少两名专家独立求解并复核参考答案与评分配置。全部 410 题中 265 题跨语言、134 题需要多种模态（工作区中出现视频并不等于解题必看视频）。
- **相比既有基准**：<!-- EDITORIAL-METHOD:START -->相比 Spider 与 BIRD 侧重关系数据库查询，DataSpace 将输入扩展到多来源、跨语言且可含多模态材料的工作区，同时保留结构化输出核对；并非每题都覆盖全部模态，不能据总分推断视觉理解或跨语言能力的独立贡献。<!-- EDITORIAL-METHOD:END -->

[来源](https://arxiv.org/pdf/2608.03451v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

官方评测不引入 LLM 最终答案裁判，而是以严格的完整结果表二元核对配合断网沙盒预算。

- **协议与控制**：列名和列顺序可变，但必须存在一一列映射；数值按固定精度与单位规范化，保留重复行数量，排序敏感题额外核对行顺序；多行、多列、类型或单位错误均可能导致整题记零。
- **固定框架与资源预算**：DataSpace-Agent 固定对比配置为 60 次模型调用、50 次工具动作、1,800 秒、4 CPU 与 16 GiB 内存，单条 shell 命令限时 180 秒且断网；每次模型输出上限 32,768 token，推理设置取提供方默认值。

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

跨框架对比与错误归因均受限于控制边界与数据公开范围，且原文未报告重复运行方差。

- **边界与混杂**：固定 MiMo-V2.5 时，Grok Build 为 190/410（46.34%）、Smolagents 为 127/410（30.98%），但二者仅共享 1,800 秒截止时间，内部动作上限与上下文策略保持原生，无法归因于单一组件；Grok 的 136 个失败经 GPT-5.6 Sol 初分并由人核验（71 个在输出物化、31 个在任务意图），仅代表单个系统的错误分布而非全行业故障率。
- **数据公开与榜单边界**：410 题输入全部公开，但仅 60 题公开参考答案与评分配置，另 350 题保留给官方完整评测；比赛 A/B 榜采用挑战专用规则，不能直接等同本文定稿的评估协议，且未报告重复运行不确定性。
- **未覆盖缺口与下一步**：在固定模型与动作预算下，将错误拆分为目标结果定义、证据抽取、关系计算与 CSV 物化，分别加入有类型的中间表及输出契约检查，报告完整表正确率与失败恢复成本，并用同题模态替换控制难度。

[来源](https://arxiv.org/pdf/2608.03451v1)
<!-- EVIDENCE:limitations:END -->
