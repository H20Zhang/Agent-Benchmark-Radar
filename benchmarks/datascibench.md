# DataSciBench：多步数据科学任务的分项检查与总体成功

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2025-02 · 论文 v1` · [原始来源](https://arxiv.org/html/2502.13897v1)<br>
> **GPT-4o-2024-05-13 — Table 2 overall Score: 64.51**；**GPT-4o-2024-05-13 — Collected-prompts success: 19.82%**<br>
> <sub>分别是表 2 综合评分最佳与表 5 自采集问题成功率最佳；后者不是整个混合题集的准确率。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](datascibench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/datascibench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · ↗ 过渡 (Transition) · `2025-02†` |
| **核心考察** | 覆盖多类数据科学任务，并为不同任务配置程序化指标和人工核验答案。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `代码与研究仓库` · `多源与异构数据` · `回答质量` · `执行成功` · `可执行验证` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2502.13897) · [💻 代码](https://github.com/THUDM/DataSciBench) · [📊 结构化结果 JSON](../data/results/datascibench.json) · [📚 引用 80](https://www.semanticscholar.org/paper/c4c9f7a2e76a1edfb4ab39eb78b99ff72763111c) |
| **相关评测** | [KramaBench](kramabench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) · [DA-Code](da-code.md) · [DABstep](dabstep.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/datascibench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/datascibench-light.svg" />
  <img alt="DataSciBench 主轨道成绩对比图（Pass@1）" src="../assets/charts/datascibench-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 19 条已记录结果 · 10 个骨干模型 · 已记录最佳：19.82%（直连 · GPT-4o） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/datascibench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 40 页正文与附录 A.1–A.13、B，包括代码和示例；核对表 2、5、6。

[arXiv 2502.13897v1 · 2025-02-19](https://arxiv.org/html/2502.13897v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DataSciBench 将数据科学任务拆解为任务—功能—检查（TFC）三层结构，并通过参考解法生成可执行检查，覆盖 222 题与 519 项检查。

- **测量对象与构造**：222 题中 167 题源自 BigCodeBench、55 题为其他收集任务；评测通过 DataInterpreter 式规划与执行框架运行 23 个模型，同时考察产出完成度、要求遵循程度与可视化质量。
- **相比既有基准**：<!-- EDITORIAL-METHOD:START -->相比 DS-1000 检查给定上下文中的代码片段，DataSciBench 将评测终点扩展到多步数据科学请求，并以按任务选择的检查项核对结果。它比单一字符串或执行通过率更细致，但分项检查、视觉评分与总体成功的尺度不同，不能混为同一种正确性。<!-- EDITORIAL-METHOD:END -->

[来源](https://arxiv.org/html/2502.13897v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

评测对每题独立运行 10 次并汇总多类子指标，但不同指标的量纲与汇总权重并不等价。

- **协议与控制**：SR 估计单次通过全部 TFC 检查的 pass@1（非十次中最好一次）；CR 将缺失／失败、完成但不合要求、符合要求分别记为 0 / 1 / 2。
- **综合分权重与裁判**：综合分数赋予 CR 65% 权重，其余 SR、视觉评分与五项功能分数各占 5%；视觉裁判为 GPT-4o-mini，其原始量表为 0–5，不应改写为百分制。
- **预算披露边界**：原文未完整报告温度、工具步数、token 或时间上限。

[来源](https://arxiv.org/html/2502.13897v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 全部 222 题的选定结果（Table 2）

全部 222 题、519 项 TFC；每题 10 次，SR 为 pass@1 估计，CR 上限为每项 2 分；DataInterpreter 式框架和 GPT-4o-mini 视觉裁判；其余预算未完整披露。

| 模型 | SR（%） | CR（%） | 综合分数 |
| --- | --- | --- | --- |
| GPT-4o-2024-05-13 | 66.31 | 68.44 | 64.51 |
| Deepseek-Coder-33B-Instruct | 55.86 | 61.23 | 56.76 |
| o1-mini | 29.77 | 45.26 | 38.78 |

事实位置：第 3.2–3.3、4.2 节，公式 2–4；表 2，PDF 第 6 页 · [来源](https://arxiv.org/html/2502.13897v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## GPT-4o 同一模型的题源分项（Tables 5–6）

同一 GPT-4o-2024-05-13；题源分组，55 与 167 是各自分母，每题十次；不是难度匹配的配对干预。

| 模型／题源 | 题数 | SR（%） |
| --- | --- | --- |
| GPT-4o-2024-05-13／其他来源 | 55 | 19.82 |
| GPT-4o-2024-05-13／BigCodeBench 来源 | 167 | 81.62 |

事实位置：第 3.2、5.2 节；附录 A.8 表 5–6，PDF 第 15 页 · [来源](https://arxiv.org/html/2502.13897v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

同一模型在不同题源上的表现差异悬殊，解读总体分数时必须区分题源构成与指标量纲。

- **边界与混杂**：同一 GPT-4o 在 167 道 BigCodeBench 来源题上的 SR 为 81.62%，在其余 55 题上仅为 19.82%，表明题源和难度组成显著主导总分；64.51 的综合分数不能替代端到端正确率。
- **尺度与分组约束**：视觉分数与其他检查的尺度不同，必须沿用论文公式与各指标单位；题源分组也并非难度匹配的受控实验。
- **未覆盖缺口与下一步**：固定框架与预算，按题源与难度分层报告全部检查通过率、部分完成程度及视觉裁判分歧，并在相同底层数据上施加要求扰动，以区分执行能力与要求遵循。

[来源](https://arxiv.org/html/2502.13897v1)
<!-- EVIDENCE:limitations:END -->
