# IRTS-ToolBench：不规则时间序列的工具辅助推理

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-06-13` · [原始来源](https://arxiv.org/abs/2606.15107)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](irts-toolbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/irts-toolbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-06-13†` |
| **核心考察** | 在异步、缺失且采样频率不一的非规则时间序列上选择工具并完成可核验问答。 |
| **评测维度** | `端到端分析` · `回答质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.15107) · [💻 代码](https://github.com/SanhornC/IRTS-ToolBench) · [📊 结构化结果 JSON](../data/results/irts-toolbench.json) · [📚 引用 2](https://www.semanticscholar.org/paper/db7f79b56c8dbb846510867063c07a20bdd29b23) |
| **相关评测** | [DA-Code](da-code.md) · [DataClawBench](dataclawbench.md) · [HEP-Ex-Bench](hep-ex-bench.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/irts-toolbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/irts-toolbench-light.svg" />
  <img alt="IRTS-ToolBench 主轨道成绩对比图（Overall accuracy (%)）" src="../assets/charts/irts-toolbench-light.svg" width="100%" />
</picture>

<sub>Overall accuracy (%) · 4 条已记录结果 · 2 个骨干模型 · 已记录最佳：78.59%（Zero-shot without tools / Qwen3.6-27B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/irts-toolbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

- **核对范围**：完整阅读正文第 1–6 节及附录 A–E（共 15 页），覆盖全部任务定义、构造流程、工具集、实验结果与 3 个图示案例，并核对表 2。

[arXiv 2606.15107v1 · 2026-06-13](https://arxiv.org/pdf/2606.15107v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

IRTS-ToolBench 面向不规则采样单变量时间序列的工具辅助推理，包含 1,700 道跨 10 类任务与 13 个领域的选择题或判断题。

- **测量对象与构造**：基于两个既有时序问答资源中的规则序列，利用 LLM 选择缺失机制、生成参数并执行变换得到不规则序列；数据生成与质量筛选使用 GPT-5.1、Claude Sonnet 4.5 与 Gemini 2.5 Flash。
- **工具库与参考集合**：内置 7 个不规则采样算子与 23 个分析工具；参考工具集合由三个模型投票生成（无多数时取并集），因此属于约定参考集合，而非数学证明的最小必需工具序列。

[来源](https://arxiv.org/pdf/2606.15107v1)

<!-- EDITORIAL-METHOD:START -->
- **相比既有基准**：一般数据分析基准往往弱化时间采样不规则性，IRTS-ToolBench 则专门要求处理不规则时序并匹配专用工具；相比单一预测任务，它同时覆盖规则性、统计特征等多元推理目标，测量重心在于时间结构与工具适配，而非默认工具调用必能提升预测。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与评测协议

- **答案与工具分轨评分**：最终答案采用选项精确匹配，报告样本加权总正确率及分类正确率；工具集合的完全／部分／不匹配比例单独统计，不计入答案分数。
- **协议与选行说明**：下表选取完整报告全部 10 类的两组模型，避免 Claude 两个无工具配置的缺项干扰比较。评测为零样本设置，但论文未完整披露步数、token、温度与重复运行配置。

[来源](https://arxiv.org/pdf/2606.15107v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 有无工具的同模型对照（选取指标）

表 2 完整 10 类结果，总分以 1,700 题为分母，子类分母见表头；选项精确匹配；零样本；工具开关是论文对照条件，但预算、重跑和具体封装未完整披露。

| 模型 | 总正确率（%） | 异常检测（%，250 题） | 缺失密度区间（%，150 题） |
| --- | --- | --- | --- |
| Qwen3.6-27B / 无工具 | 78.59 | 96.80 | 58.00 |
| Qwen3.6-27B / 有工具 | 74.41 | 99.60 | 81.33 |
| DeepSeek-V4-Flash / 无工具 | 60.29 | 59.20 | 31.33 |
| DeepSeek-V4-Flash / 有工具 | 74.00 | 96.40 | 98.67 |

事实位置：附录 C 表 2，第 11 页；题数见附录 A 表 1，第 7 页；指标见第 4 节，第 3–4 页 · [来源](https://arxiv.org/pdf/2606.15107v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

- **边界与混杂**：工具效应高度依赖模型与任务——DeepSeek-V4-Flash 在缺失密度判断与总分上显著提升，而 Qwen3.6-27B 虽改善了异常检测，总分却出现下降（尤其规则性判别下滑）。合成的缺失机制与上下文描述可能让答案依赖构造规则，不能直接证明对真实传感器缺失原因的因果识别能力。
- **报告口径冲突**：Claude 两个无工具行缺少预测与规则性判别成绩、整体分母不透明，故未纳入上表；正文称 Qwen“所有设置都更好”的概括偏强，因为其有工具总分（74.41）低于 Claude 有工具配置（76.00）。此外，两名人工评审仅抽查约 2%，不构成全基准人类对照。
- **未覆盖缺口与下一步**：下一步应固定同一模型、提示、总预算与工具入口，分别报告数值计算、规则性识别与机制归因，并引入自然产生的不规则序列与多条等价正确工具路径，以检验参考工具集是否误罚有效解法。

[来源](https://arxiv.org/pdf/2606.15107v1)
<!-- EVIDENCE:limitations:END -->
