# StructReveal-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-14` · [原始来源](https://arxiv.org/html/2612.22335v1)<br>
> **PlotPilot · GPT-5.4 — All Accuracy (0–1): 0.711** (Hard 0.602；较最强外部基线 PandasAI (0.644) 高 +6.67 pp)；**PlotPilot · DeepSeek V3.2 — All Accuracy (0–1): 0.654** (视觉配平对照下仍领先 TaskWeaver + Visual (0.590) 6.44 pp)<br>
> <sub>表 3：StructReveal-Bench 全量 300 道统计欺骗原始表任务（3 次运行均值 ± SD），对比三骨干×四代理。<em>首版论文未公开数据与代码仓库，表 3 视觉接口未对全部骨干配平且解释质量使用 DeepSeek V3.2 单裁判。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](structreveal-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/structreveal-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-14` |
| **核心考察** | 以 300 道十类统计欺骗原始表格任务评测数据代理的证据感知声明裁决与选择性可视化能力，揭示聚合统计掩盖关键结构时的证据失效瓶颈。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `数据理解与探索` · `统计与因果` · `代码与研究仓库` · `回答质量` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.22335v1) · [📊 结构化结果 JSON](../data/results/structreveal-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/4dea36fcf91180e31af8e9a713d0267302194803) |
| **相关评测** | [AI4Sci-Bench](ai4sci-bench.md) · [MariBench](maribench.md) · [StatValidBench](statvalidbench.md) · [FDABench2](fdabench2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/structreveal-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/structreveal-bench-light.svg" />
  <img alt="StructReveal-Bench 主轨道成绩对比图（All Accuracy (0–1)）" src="../assets/charts/structreveal-bench-light.svg" width="100%" />
</picture>

<sub>All Accuracy (0–1) · 16 条已记录结果 · 3 个骨干模型 · 已记录最佳：0.711（PlotPilot / GPT-5.4） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/structreveal-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 8 节（含问题定义与 300 题十类统计欺骗构造、PlotPilot 证据图与选择性可视化算法、表 1–2 标准基准对照、表 3 三骨干×四代理 3 次重复主表、表 4 DeepSeek V3.2 视觉权限配平对照、表 5 双骨干机制消融及 150 次中间验证器人工审计与过程分析）；原文 v1 尚未公开代码或数据仓库链接，未独立复现实验。

[arXiv:2612.22335v1](https://arxiv.org/html/2612.22335v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

StructReveal-Bench 以**原始表格分析中的证据感知声明裁决与选择性可视化（Evidence-Aware Claim Adjudication with Selective Visualization）**为测量对象，针对“代码执行无误、聚合统计正确，但因未揭露隐藏在原始数据中的关键结构而得出无支撑结论”这一**证据失效（Evidential Failure）**构建受控评测。

- **三家族十类统计欺骗与原始表输入**：基准包含 **300 道全原始表格任务**（由 379 道候选经程序唯一性检查与独立专家评审筛留 288 道并按同协议增补 12 道，审前评审员一致性 `Cohen's κ = 0.7433`），覆盖三大欺骗家族共 10 种机制：**聚合谬误**（如亚组反转/辛普森悖论）、**关系误设**（非线性或错误函数形式）与**结构盲区**（多峰分布、时序断点或异常机制）。任务按主导工作流需求划分为五类（Types A–E），其中 **Type D** 为专属可视化驱动子集，其余四类覆盖可执行证据构建、跨源验证、工具编排与迭代取证；全集跨越 9 种题型、Easy/Medium/Hard 三档难度及单表/多表输入。所有任务**只提供原始表格、不附带现成图表**，迫使代理自主诊断现有证据是否充分、是否需要主动绘图揭露隐藏结构并修正声明。
- **相比既有基准**：相比评估常规代码执行与洞察生成的 [InsightBench](insightbench.md) 与 [Data Exploration Benchmark](data-exploration-benchmark.md)、评估按指令出图质量的 [matplotgym](matplotgym.md) 或基于现成图表作答的 ChartQA 类基准，StructReveal-Bench 把“可视化”重新定义为条件触发的**证据获取动作**，并同时考察最终答案唯一正确率与基于证据图的解释有效性（EVS / AES-Prec）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

StructReveal-Bench 采用“多骨干主对比 + 视觉权限配平对照 + 机制消融 + 验证器过程审计”四层实验设计，分离视觉能力本身与闭环证据裁决的贡献。

- **统一协议与配平控制**：主表（表 3）在 3 款骨干模型（`GPT-5.4`、`Qwen3.7-plus`、`DeepSeek V3.2`）上横向评测 `TaskWeaver`、`SheetAgent`、`PandasAI` 与作者提出的 `PlotPilot`（维护溯源证据图、诊断充分/不足/冲突三态、选择性绘图并局部修复受冲突依赖），每配置独立运行 3 次报告均值 ± 标准差。由于主表中仅 `PlotPilot` 具备视觉通道，表 4 在 `DeepSeek V3.2` 上额外构建**视觉权限配平对照**，向三大外部基线同样开放 `PlotPilot` 的绘图工具与 `GPT-4o-mini` 视觉后端；表 5 则在 `GPT-5.4` 与 `DeepSeek V3.2` 上系统消融“无可视化 / 仅修复 / 强制绘图 / 自适应绘图无修复 / 完整 PlotPilot”。
- **指标与人工校准**：除确定性答案准确率（`All / Easy / Medium / Hard`）外，解释质量（`EVS`、`AES-Prec`）由 `DeepSeek V3.2` 固定匿名提示确定性打分（在 120 条分层样本上验证人—机与人—人一致性良好），另对 150 次验证器中间判定做独立人工审计。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 3：StructReveal-Bench 全量 300 道统计欺骗原始表格任务（五类工作流需求、三档难度、10 类欺骗模式），报告三次独立运行的均值 ± 样本标准差；准确率范围为 0–1，解释质量 EVS 与 AES-Prec 由固定匿名提示、确定性解码的 DeepSeek V3.2 裁判评分；仅 PlotPilot 使用视觉模型（GPT-5.4 与 Qwen3.7-plus 用原生视觉，DeepSeek V3.2 外挂 GPT-4o-mini）。

| 系统与骨干 | All Acc (0–1) | Easy Acc (0–1) | Medium Acc (0–1) | Hard Acc (0–1) | EVS | AES-Prec |
|---|---|---|---|---|---|---|
| PlotPilot (GPT-5.4) | 0.711 ± 0.012 | 0.874 ± 0.025 | 0.748 ± 0.023 | 0.602 ± 0.016 | 6.410 ± 0.104 | 0.840 ± 0.026 |
| PandasAI (GPT-5.4) | 0.644 ± 0.016 | 0.749 ± 0.038 | 0.691 ± 0.018 | 0.556 ± 0.004 | 6.154 ± 0.079 | 0.801 ± 0.010 |
| SheetAgent (GPT-5.4) | 0.640 ± 0.009 | 0.847 ± 0.041 | 0.682 ± 0.016 | 0.506 ± 0.020 | 5.956 ± 0.229 | 0.816 ± 0.029 |
| TaskWeaver (GPT-5.4) | 0.622 ± 0.017 | 0.787 ± 0.049 | 0.706 ± 0.023 | 0.473 ± 0.016 | 5.893 ± 0.199 | 0.712 ± 0.025 |
| PlotPilot (Qwen3.7-plus) | 0.689 ± 0.015 | 0.836 ± 0.033 | 0.739 ± 0.010 | 0.576 ± 0.012 | 6.910 ± 0.347 | 0.838 ± 0.040 |
| TaskWeaver (Qwen3.7-plus) | 0.669 ± 0.023 | 0.831 ± 0.025 | 0.703 ± 0.023 | 0.563 ± 0.024 | 6.426 ± 0.229 | 0.794 ± 0.028 |
| PandasAI (Qwen3.7-plus) | 0.632 ± 0.017 | 0.792 ± 0.019 | 0.630 ± 0.019 | 0.558 ± 0.016 | 4.780 ± 0.193 | 0.678 ± 0.028 |
| SheetAgent (Qwen3.7-plus) | 0.629 ± 0.032 | 0.776 ± 0.050 | 0.627 ± 0.051 | 0.561 ± 0.009 | 6.571 ± 0.181 | 0.802 ± 0.042 |
| PlotPilot (DeepSeek V3.2) | 0.654 ± 0.017 | 0.765 ± 0.025 | 0.673 ± 0.027 | 0.587 ± 0.009 | 5.654 ± 0.233 | 0.652 ± 0.031 |
| TaskWeaver (DeepSeek V3.2) | 0.460 ± 0.022 | 0.689 ± 0.028 | 0.445 ± 0.033 | 0.364 ± 0.013 | 4.702 ± 0.268 | 0.653 ± 0.044 |
| SheetAgent (DeepSeek V3.2) | 0.436 ± 0.011 | 0.694 ± 0.025 | 0.470 ± 0.019 | 0.284 ± 0.012 | 4.730 ± 0.326 | 0.597 ± 0.022 |
| PandasAI (DeepSeek V3.2) | 0.414 ± 0.019 | 0.617 ± 0.034 | 0.448 ± 0.021 | 0.289 ± 0.012 | 3.981 ± 0.247 | 0.610 ± 0.034 |

主结果（表 3）显示现有通用数据代理在统计欺骗原始表上存在显著瓶颈：即便使用 `GPT-5.4`，三大外部基线全集准确率也仅 **0.622–0.644**（Hard 题仅 **0.473–0.556**），`DeepSeek V3.2` 下更跌至 **0.414–0.460**（Hard 仅 0.284–0.364）。`PlotPilot` 在三款骨干上分别将全集准确率推高至 **0.711**（+6.67 pp）、**0.689**（+2.00 pp）与 **0.654**（+19.44 pp），且增益高度集中在可视化驱动的 Type D 子集（分别领先最强基线 +21.0、+14.5 与 +32.3 pp）。表 4 的视觉配平对照证实，单纯给基线增加绘图工具与 `GPT-4o-mini` 仅把 `TaskWeaver` 提升至 0.590（仍落后 `PlotPilot` 6.44 pp，Hard 落后 8.53 pp）；表 5 消融进一步揭示组件强交互——仅做自适应绘图但不做局部修复（`0.544 / 0.512`）反而低于完全不绘图（`0.563 / 0.539`），表明揭露矛盾后缺少定向修复会破坏声明稳定性。验证器审计（图 4C）同时暴露残余失效：验证器三态 Macro-F1 为 0.759–0.842，假充分率 4.8%–9.7%，局部修复纠正 66.7%–77.8% 初始错误但仍有 8.3%–15.4% 有害修改。

[arXiv:2612.22335v1](https://arxiv.org/html/2612.22335v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

StructReveal-Bench 清晰刻画了原始表格上的“计算正确却证据不足”失效模式，但首版资源未公开、视觉与非视觉信息等价对照缺失以及裁判同源性构成了关键限制。

- **边界与混杂**：原文 v1 尚未公开发布 300 题数据集、参考解释与评测脚本，外部复现与持续追踪受限；主表 3 中基线不具备视觉接口（仅 `DeepSeek V3.2` 在表 4 做了视觉权限配平，未对 `GPT-5.4` 与 `Qwen3.7-plus` 补全视觉配平对照）；解释质量 `EVS` 与 `AES-Prec` 由 `DeepSeek V3.2` 担任 LLM 裁判，与受测骨干之一同源，存在潜在评审偏置；在非可视化驱动子集（Types A/B/C/E）上增益依赖骨干而非一致为正；此外，基准聚焦刻意构造的十类统计欺骗模式，无法直接推断对未见欺骗机制或开放生产工作流的泛化能力。
- **未覆盖缺口与下一步**：实验尚未检验“信息等价的非视觉统计诊断（如纯数值分箱/残差检验）对比视觉编码”的纯模态因果优势，也未评估端到端 token/绘图成本与多轮人机追问；下一步控制应尽早开源全部 300 题数据与确定性评测器，补齐所有骨干的视觉与信息等价非视觉双对照，并引入跨模型家族评审团校验解释指标。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.22335v1](https://arxiv.org/html/2612.22335v1)
