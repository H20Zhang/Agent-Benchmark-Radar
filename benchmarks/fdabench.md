# FDABench：异构证据上的分析流程与工具调用评估

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-09` · [原始来源](https://arxiv.org/abs/2509.02473)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](fdabench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/fdabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2025-09†` |
| **核心考察** | 在结构化数据、非结构化材料、网页和多模态来源上完成多源分析。 |
| **评测维度** | `Text-to-SQL` · `端到端分析` · `文档与语料库` · `网页与实时搜索` · `数据库与表格` · `代码与研究仓库` · `多模态与 GUI` · `多源与异构数据` · `回答质量` · `轨迹质量` · `效率与成本` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2509.02473) · [💻 代码](https://github.com/fdabench/FDAbench) · [📊 结构化结果 JSON](../data/results/fdabench.json) · [📚 引用 20](https://www.semanticscholar.org/paper/61f18d20ee4050500319ae16ca35257385195f08) |
| **相关评测** | [DataSpace](dataspace.md) · [DA-Code](da-code.md) · [DSAEval](dsaeval.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/fdabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/fdabench-light.svg" />
  <img alt="FDABench 主轨道成绩对比图（RS (0–1)）" src="../assets/charts/fdabench-light.svg" width="100%" />
</picture>

<sub>RS (0–1) · 5 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.45（Tool-use / GPT-5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/fdabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 v3 共 12 页及附录 A–D，另读官方五页技术报告；核对表 6、10。

[arXiv 2509.02473v3 · 2026-08-15](https://arxiv.org/pdf/2509.02473v3)
[官方技术报告 · 2026-09-30](https://github.com/fdabench/FDAbench/blob/main/technical_report.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

FDABench v3 在 139 个数据库及冻结的文档、网页、图像、视频、音频证据上构造 2,007 个任务，集中比较异构证据上的分析工作流与工具调用。

- **测量对象与构造**：2,007 个任务包含 579 道单选、760 道多选与 668 份报告；作者对比规划、反思、直接工具调用等工作流，其中部分既有系统由论文重新实现而非直接运行原版，且不支持原生多模态的系统会获得文本回退输入（构成证据接口混杂）。
- **相比既有基准**：<!-- EDITORIAL-METHOD:START -->与 DA-Code 的交互产物任务相比，FDABench 更集中地组织异构证据上的分析流程，并显式考察工具选择及调用结果；工具调用成功率补充了最终产物检查，但它并非端到端分析任务成功率，二者不能互替。<!-- EDITORIAL-METHOD:END -->

[来源](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

评测采用多维指标分别刻画选择正确性、报告质量、工具结构一致性与调用执行率，并配合固定参数的 LLM 裁判。

- **协议与控制**：EX 对选择答案评分，RS 对报告多个质量维度评分，TOS 衡量工具与参考执行结构的一致性；SR 仅指工具调用执行成功率，不是端到端任务通过率。
- **裁判与预算边界**：技术报告给出 Gemini-3-Flash-preview 裁判（温度 0、最多 500 输出 token）；代理本身没有完整统一的步数或 token 上限，数据构造模型的限制不能冒充评测预算。

[来源](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## GPT-5 固定的选定工作流结果（v3 Table 6）

v3，固定 GPT-5；EX 对应 1,339 道选择题，RS 对应 668 份报告，TOS 为工具／结构分数；并非等 token 预算；Cost 是报告的资源结果。

| 模型／工作流 | RS（0–1） | EX（0–1） | TOS（0–1） | 报告的 token 成本 |
| --- | --- | --- | --- | --- |
| GPT-5／反思 | 0.418 | 0.628 | 0.331 | 12331 |
| GPT-5／规划 | 0.409 | 0.610 | 0.412 | 4430 |
| GPT-5／直接工具调用 | 0.450 | 0.536 | 0.392 | 2587 |

事实位置：主文第 4.3、5.1、5.3 节与表 6，PDF 第 8 页；技术报告第 1、6、9 节 · [来源](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 报告评分的一致性样本（v3 Table 10）

跨类型抽样 200 题、三个独立专家；报告子集数未披露；一致性系数不是任务正确率。

| 对照 | Krippendorff α | ICC(A,1) | Kendall τ-b |
| --- | --- | --- | --- |
| 报告：人工—人工 | 0.81 | 0.84 | 0.95 |
| 报告：人工—LLM | 0.76 | 0.79 | 0.92 |

事实位置：主文第 5.5 节与表 10，PDF 第 9 页；逐维度说明见技术报告第 5 节 · [来源](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

固定 GPT-5 后，反思、规划与直接工具调用在报告质量、选择准确率与 token 成本间各有取舍，不能按单一指标排序。

- **边界与混杂**：报告裁判一致性来自跨类型抽样的 200 题，未披露其中报告子集的确切数量，无法直接担保全体报告评分；工具参考图也可能漏掉合法替代路径。
- **版本限定**：本笔记采用 2026 年 8 月 15 日的 v3，不应替代 2025 年首发的历史成绩；官方技术报告作为本次读取的补充，评分器设置应随代码版本固定。
- **未覆盖缺口与下一步**：固定模型、预算及模态输入，分别消融规划与反思，对替代工具路径进行盲审，并同时报告答案、报告、工具选择与运行失败。

[来源](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:limitations:END -->
