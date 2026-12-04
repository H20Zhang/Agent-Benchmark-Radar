# DSAgentBench：图形桌面中的端到端数据科学

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08` · [原始来源](https://arxiv.org/abs/2608.10366)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dsagentbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dsagentbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-08†` |
| **核心考察** | 使用笔记本、IDE、终端、浏览器和数据库完成完整数据科学工作流。 |
| **评测维度** | `端到端分析` · `数据理解与探索` · `网页与实时搜索` · `数据库与表格` · `代码与研究仓库` · `多模态与 GUI` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.10366) · [💻 代码](https://github.com/vis-nlp/DSAgentBench) · [📊 结构化结果 JSON](../data/results/dsagentbench.json) · [📚 引用 2](https://www.semanticscholar.org/paper/17d10be4ee45da17329d978cd9836467338ec0d4) |
| **相关评测** | [DataSpace](dataspace.md) · [DataClawBench](dataclawbench.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [KramaBench](kramabench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dsagentbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dsagentbench-light.svg" />
  <img alt="DSAgentBench 主轨道成绩对比图（Task success (%)）" src="../assets/charts/dsagentbench-light.svg" width="100%" />
</picture>

<sub>Task success (%) · 8 条已记录结果 · 3 个骨干模型 · 已记录最佳：56.7%（OSWorld GUI agent (Screenshot + A11y) / Claude Sonnet 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dsagentbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 23 页正文、局限及附录 A–D，覆盖任务、环境、评分、所有提示模板、结果和错误分析；核对表 3／4／11 以及图 6–9 的失败截图。

[arXiv 2608.10366v1 · 2026-08-11](https://arxiv.org/pdf/2608.10366v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DSAgentBench 在基于 OSWorld 的 Ubuntu 图形桌面上构造 275 个人工数据科学任务，考察代理通过 GUI 操作真实工具链完成分析的能力。

- **测量对象与构造**：任务覆盖数据读取、探索、特征、建模、验证及可视化；代理依靠 1920×1080 截图（或截图加可访问性树），通过 PyAutoGUI 操作编辑器、Notebook、终端与浏览器，命令行亦须经桌面交互进入。需注意仅 56.7% 的题为多阶段流程，不能表述为每题均覆盖完整生命周期。
- **相比既有基准**：<!-- EDITORIAL-METHOD:START -->相比 DA-Code 允许直接调用可执行数据科学工具，DSAgentBench 要求经由图形桌面操作编辑器、终端与浏览器，新增界面定位与操作恢复对分析质量的影响坐标；GUI 成功率不等同于纯分析能力，也不能从部分多阶段题推断全集覆盖完整生命周期。<!-- EDITORIAL-METHOD:END -->

[来源](https://arxiv.org/pdf/2608.10366v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

主实验固定交互步数、时间与生成参数，并在确定性检查之后对约 10% 的题目引入视觉裁判。

- **协议与控制**：主实验上限为 15 个交互步骤、1,800 秒，温度 0.1、top-p 0.9，每次调用最多 2,000 输出 token，动作后等待 2 秒；开源模型仅测截图，不支持本实验的可访问性树接口。
- **判分阈值与视觉裁判**：各题先检查文件、执行与数值／图表要求并生成 0–1 分，达到 ≥ 0.95 记任务成功（平均分另行报告）；约 10% 题在确定性检查后启用视觉裁判（通常为 GPT-4o，评审 GPT-4o 自身产物时改用 Gemini-2.5-Pro）。

[来源](https://arxiv.org/pdf/2608.10366v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 相同模型在两种观察接口下的任务成功率（选取）

275 题基准；每题评分≥0.95 算成功；15 交互步骤和 1,800 秒；温度 0.1、top-p 0.9、2,000 输出 token／调用；表中百分比照录，不反推未披露的逐题原始计数。

| 模型 | 仅截图成功率（%） | 截图＋可访问性树成功率（%） |
| --- | --- | --- |
| Claude-4.6-Sonnet | 50.55 | 56.70 |
| GPT-5 | 23.63 | 29.81 |
| GPT-4o | 19.34 | 24.54 |

事实位置：表 3，第 7 页；第 5.2 节；附录 B.5–B.6，第 15–16 页 · [来源](https://arxiv.org/pdf/2608.10366v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## GPT-4o 的预算消融（两个端点）

GPT-4o，截图＋可访问性树；表 11；成功阈值 0.95，平均分为另一个指标；不能推广为其他模型的预算曲线。

| 交互预算 | 任务成功率（%） | 平均分（0–1） |
| --- | --- | --- |
| 15 步 | 24.54 | 0.55 |
| 50 步 | 25.81 | 0.57 |

事实位置：第 5.4 节与表 11，第 8、15 页 · [来源](https://arxiv.org/pdf/2608.10366v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

观察接口差异、单模型预算消融及论文内部表述冲突均限制了外推范围，解读时须区分 UI 操作与统计推理。

- **边界与混杂**：可访问性树对不同模型帮助不等，不能把界面读取与数据推理混为通用数据科学能力；GPT-4o 的 15→50 步消融提升有限，但仅检验单一模型，不能外推为所有代理均不受预算制约；错误分析抽样 604 条闭源与 150 条开源运行，且并非所有配置都有方差估计。
- **报告口径冲突**：摘要称确定性评估，正文明确约 10% 题在确定性门控后使用视觉 LLM 裁判；附录表 15 标题写平均分（%），单元格实为 0–1；JEDI 示例提示写最多 100 步，与主实验 15 步不符，实际预算须以运行配置为准；论文称 DA-Code / MLAgentBench “只做静态执行”的概括过强，本页不沿用。
- **未覆盖缺口与下一步**：固定数据任务，对照 GUI、终端 API 与有类型的数据工具三种接口并统一总时间与模型调用预算；在相同中间状态注入操作错误，分别测量定位、分析与恢复，避免将 UI 失败误判为统计推理失败。

[来源](https://arxiv.org/pdf/2608.10366v1)
<!-- EVIDENCE:limitations:END -->
