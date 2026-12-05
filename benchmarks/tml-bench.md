# TML-Bench：短时预算下的自动建模与预测交付

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-03-05` · [原始来源](https://arxiv.org/abs/2603.05764)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](tml-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/tml-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-03-05†` |
| **核心考察** | 在固定时间预算和隐藏标签下，产出有效且有竞争力的表格机器学习提交。 |
| **评测维度** | `端到端分析` · `ML Engineering` · `业务语义与交付` · `文档与语料库` · `代码与研究仓库` · `回答质量` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2603.05764) · [💻 代码](https://github.com/MykolaPinchuk/TML-bench) · [📊 结构化结果 JSON](../data/results/tml-bench.json) · [📚 引用 3](https://www.semanticscholar.org/paper/83d1649c2fb9e8ea0d8d6e2eb4071a6aeceb6163) |
| **相关评测** | [DSGym](dsgym.md) · [DeltaML-Bench](deltaml-bench.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [RecurSciBench](recurscibench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/tml-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/tml-bench-light.svg" />
  <img alt="TML-Bench 主轨道成绩对比图（RMSE）" src="../assets/charts/tml-bench-light.svg" width="100%" />
</picture>

<sub>RMSE ↓ · 4 条已记录结果 · 2 个骨干模型 · 已记录最佳：0.0655 RMSE（Kilo Code (1200 s, XGBoost prompt) / MiniMax-M2.1） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/tml-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

完整阅读 19 页 v1 与附录 A–F，包括计分、框架运行与竞赛规模；逐一检查全部结果图。

[arXiv 2603.05764v1 · 2026-03-05](https://arxiv.org/pdf/2603.05764v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

TML-Bench 在较短的代理执行期限内测量预测建模质量：Kilo Code 离线运行并校验预测文件，结束后再于隐藏留出集评分；主汇总则为每个模型选取各竞赛中归一化成绩最佳的预算。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：每个竞赛提供训练数据与测试输入，离线代理载入表格、建立训练／验证划分、在有限时间内选择预处理与算法并输出全部测试行预测，截止后由隐藏留出集评分。
- **质量与交付分离**：短截止时间同时考验建模质量、工具执行速度与按时交付；作者仅取成功运行的中位数，相当于将“交付可靠性”与“成功交付后的条件质量”分开。
- **相比既有基准**：相比 MLE-bench 的长时竞赛流程，TML-Bench 将墙钟时间收紧为显式主变量，测量的是短时可交付建模质量，不能把较高的归一化汇总分数直接解释为更强的通用科研能力。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

每格成绩取最早五次成功运行的中位数，并在 1,200 秒条件下同步调整了算法提示。

- **协议与控制**：成绩分母仅计最早五次成功运行而非五次总尝试，且主比较只纳入覆盖全部 12 种设置的模型。
- **提示与预算混杂**：1,200 秒条件额外强调 XGBoost，导致时间预算与提示指导同时变化。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v1 §3.6；采用隐藏留出集的原生指标，每格取五次成功运行的中位数。期限约束 agent 阶段，不含后续计分。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| MiniMax-M2.1-TEE · 240 s | 客流预测；10,289 条留出记录 | RMSE ↓ | 0.066846 | Kilo Code；240 s | 第 3.6 节, 第 6 页; 表 2, 第 19 页 |
| MiniMax-M2.1-TEE · 600 s | 客流预测；10,289 条留出记录 | RMSE ↓ | 0.065770 | Kilo Code；600 s | 第 3.6 节, 第 6 页; 表 2, 第 19 页 |
| MiniMax-M2.1-TEE · 1200 s | 客流预测；10,289 条留出记录 | RMSE ↓ | 0.065489 | Kilo Code；1200 s；XGBoost 提示 | 第 3.6 节, 第 6 页; 表 2, 第 19 页 |
| GPT OSS120B TEE · 1200 s | 银行客户流失；3,000 条留出记录 | AUC ↑（0–1） | 0.928000 | Kilo Code；1200 s；XGBoost 提示 | 第 3.6 节, 第 6 页; 表 2, 第 19 页 |

事实来源：[第 3.6 节, 第 6 页; 表 2, 第 19 页](https://arxiv.org/pdf/2603.05764v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

最佳预算汇总、成功运行筛选与缺失的硬件／token 披露，限制了时间扩展曲线的因果归因。

- **边界与混杂**：MiniMax-M2.1-TEE 领先的是相对最佳预算汇总，既不是准确率，也不代表固定预算下处处领先；仅从成功运行取中位数使分数不包含完成可靠性；原文未提供精确硬件及 token 用量，且 1,200 秒叠加 XGBoost 提示使时间扩展结果无法单归因于更多计算。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：固定提示、硬件与网络条件，仅改变截止时间，将超时与无效提交全部纳入分母并另附成功条件下的质量，借此分离 XGBoost 指导、时间增加与成功样本筛选各自的影响。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
