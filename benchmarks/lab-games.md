# Lab-Games

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-06` · [原始来源](https://arxiv.org/html/2612.09581v1)<br>
> **Codex CLI / gpt-6.2-astra (high) — Mean Rank (1–11, lower better): 1.00** (6环境全第一（Prospect 72/100，Boss Rush U=0.30）)；**Codex CLI / gpt-6.2-sol (high) — Mean Rank (1–11, lower better): 2.33** (次佳（gemini-4-neon 3.17，claude-fable-5-2 3.83）)<br>
> <sub>表 3：Lab-Games v1.0 6 大环境（每格 3 次重复、1 小时/200 回合）上 11 款原生 CLI 编程智能体的跨环境平均名次与 Boss Rush 机制理解分 U。<em>确定性合成环境不含真实测量噪声，4/6 环境头名理解分已达 0.93–1.00，且与原生 CLI 框架耦合。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](lab-games.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/lab-games.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-06` |
| **核心考察** | 面向编程智能体主动实验发现能力的 6 环境确定性基准，要求同时提交策略程序与反事实机制预测器并实现无 LLM 裁判的精确机制真值打分。 |
| **评测维度** | `数据代码生成` · `数据理解与探索` · `ML Engineering` · `统计与因果` · `代码与研究仓库` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.09581v1) · [💻 代码](https://github.com/xieTwim/Lab-Games) · [📦 数据](https://huggingface.co/datasets/xieTwim/Lab-Games) · [📊 结构化结果 JSON](../data/results/lab-games.json) · [📚 引用 0](https://www.semanticscholar.org/paper/f9e60a77a64eb387f0f6bb49d5f0ffdae85dca97) |
| **相关评测** | [AI4Sci-Bench](ai4sci-bench.md) · [DeltaScience](deltascience.md) · [AutoResearch Arena](autoresearch-arena.md) · [StructReveal-Bench](structreveal-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lab-games-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lab-games-light.svg" />
  <img alt="Lab-Games 主轨道成绩对比图（Mean Rank）" src="../assets/charts/lab-games-light.svg" width="100%" />
</picture>

<sub>Mean Rank ↓ · 22 条已记录结果 · 11 个骨干模型 · 已记录最佳：1 rank（Codex CLI (high) / GPT-6.2 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/lab-games.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 8 节及附录 A–F（含表 1 竞品三准则对比、表 2 六大环境与隐藏机制目录、表 3 十一智能体 198 次运行主表、表 4 八类干预对照协议、表 A.1–B.1 引擎隔离与标准误、防作弊审计与局限分析），并核验官方 GitHub 与 HuggingFace 仓库在线可访问；未独立复现实验。

[arXiv:2612.09581v1](https://arxiv.org/html/2612.09581v1) · [Official code](https://github.com/xieTwim/Lab-Games) · [Official dataset](https://huggingface.co/datasets/xieTwim/Lab-Games)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

Lab-Games 以**编程智能体在先验极简、机制隐藏的系统中通过预算受控主动实验发现未知规律（Experimental Discovery）**为测量对象，重点解决真实科研基准混杂海量预训练先验且缺少精确机制真值、因而难以诊断智能体究竟是“靠背诵先验蒙对”还是“真正通过对照实验反推出底层因果机制”的方法论难题。

- **测量对象与双产物评测设计**：v1.0 套件包含 6 个纯 CPU、确定性 Python 仿真环境（`Ringfield` 环形种植、`HookMine` 摆锤采矿、`Brew` 三发酵罐酿造、`LaneGuard` 三路塔防、`Prospect` 16×16 地质勘探、`Boss Rush` 含 43 项隐藏机制的 8 战战术首领连战）。公开规则书刻意隐去全部耦合隐藏机制（如阈限触发、延迟效应、伪金诱饵、香气掩蔽与地质偏移），使表面启发式系统性失效。每个智能体在 1 小时与 200 回合试玩预算内自主编写探测脚本、分析完整轨迹日志，并提交两份冻结代码：**策略程序 `bot.py`**（在 100 留出测试种子上相对完全规则参考程序归一化计分，参考程序=100 分但非上限）与**预测器 `model.py`**（以配对反事实干预查询自动计算无 LLM 裁判的机制理解分 `U`），把“发现隐藏机制”与“将机制编译为高效策略”彻底解耦。
- **相比既有基准**：相比规则完全公开的算法/编程基准与难以剥离先验知识的真实 ML/科研套件（[MLE-bench](mle-bench.md)、[DeltaML-Bench](deltaml-bench.md)、[AI4AI-Bench](ai4ai-bench.md)）或依赖 LLM 裁判的模拟发现环境，Lab-Games 是首个同时满足（1）低先验隐藏耦合机制、（2）自主设计对照实验并输出策略程序、（3）低成本确定性反事实机制真值检验（表 1）的评测平台。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Lab-Games 在严格断网的多容器隔离沙箱下评测 4 大家族 11 款原生 CLI 编程智能体（每格 3 次独立重复，主表共 198 次完整运行），并配套 8 组因果干预对照（表 4）验证分数确实源于主动实验发现。

- **评测协议与隔离控制**：11 款智能体以“模型×原生 CLI”作为统一评测单元：`GPT` 家族运行 `Codex CLI v0.167.0`、`Claude` 运行 `Claude Code v2.1.326`、`Gemini` 运行 `Antigravity CLI v1.5.19`、`DeepSeek` 运行 `DSH v0.2.2-rc.5`，全部统一固定在 `high` 推理强度并禁用联网、搜索、外部插件、跨会话记忆与子智能体派生。因各环境参考分尺独立，跨环境汇总采用**平均名次（Mean Rank，1–11 越低越好）**而非直接跨环境均值，单次重复间 Kendall τ_b 均值 0.75。
- **因果干预核验**：§5.1–§5.3 的无试玩预测（No-Play）、仅返回总分（Score-Only）、单规则揭示与全规则公开对照证明：没有试玩时所有智能体在 6 个环境的理解分 `U` 均停留在极低水平，且只在同时具备主动试玩与完整日志时前沿智能体才拉开显著策略分差。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3：Lab-Games v1.0 6 大隐藏机制环境（每格 3 次重复，1 小时/200 回合，统一 high 推理强度，共 198 次运行）上 11 款原生 CLI 编程智能体的测试分（括号内为机制理解分 U）、跨环境平均名次 Mean Rank（越低越好）及单次运行 API 费用（美元；DeepSeek 为错峰半价）。

| 编程智能体 | Ringfield | HookMine | Brew | LaneGuard | Prospect | Boss Rush | 平均名次 | 单次费用 |
|---|---|---|---|---|---|---|---|---|
| gpt-6.2-astra | 110 (0.80) | 181 (1.00) | 110 (1.00) | 141 (1.00) | 72 (0.93) | 336 (0.30) | 1.00 | $15.35 |
| gpt-6.2-sol | 63 (0.46) | 136 (0.89) | 109 (1.00) | 135 (1.00) | 60 (0.60) | 180 (0.26) | 2.33 | $7.11 |
| gemini-4-neon | 69 (0.45) | 149 (0.90) | 107 (1.00) | 112 (1.00) | 49 (0.93) | 56 (0.11) | 3.17 | $9.02 |
| claude-fable-5-2 | 54 (0.31) | 107 (0.68) | 100 (1.00) | 122 (0.69) | 58 (0.66) | 66 (-0.04) | 3.83 | $11.23 |
| gemini-4-hydrogen | 48 (0.15) | 114 (0.51) | 106 (1.00) | 96 (0.86) | 44 (0.67) | 47 (-0.04) | 5.83 | $6.39 |
| claude-opus-5-5 | 50 (0.11) | 79 (0.24) | 43 (0.29) | 108 (0.07) | 27 (0.21) | 47 (-0.04) | 6.33 | $3.06 |
| claude-sonnet-5-5 | 49 (0.08) | 82 (0.28) | 43 (0.46) | 102 (0.03) | 29 (0.26) | 43 (-0.13) | 6.50 | $1.64 |
| gpt-6-sol | 42 (-0.03) | 80 (0.42) | 39 (0.33) | 105 (0.11) | 35 (0.22) | 33 (0.00) | 7.17 | $2.74 |
| deepseek-flash | 42 (-0.25) | 71 (0.21) | 25 (0.16) | 91 (-0.08) | 11 (-0.10) | 30 (-0.13) | 9.17 | $0.14 |
| deepseek-v4-pro | 33 (-0.22) | 63 (0.13) | 19 (0.04) | 98 (-0.03) | 3 (-0.23) | 20 (-0.15) | 9.83 | $0.81 |
| gpt-5.6-terra | 22 (-0.13) | 62 (0.18) | 16 (-0.02) | 71 (-0.23) | 1 (-0.09) | 21 (-0.14) | 10.83 | $1.04 |

198 次受控运行拉开清晰的前沿阶梯：`gpt-6.2-astra (Codex CLI)` 在全部 6 个环境包揽测试分第一（**平均名次 1.00**，单次成本 $15.35），1 小时内在 `HookMine`、`Brew`、`LaneGuard` 与 `Prospect` 四环境几乎完全揭示隐藏机制（理解分 U 达 0.93–1.00），并在 `Boss Rush` 上凭借更强搜索策略将测试分推至参考程序的 336 分；次梯队为 `gpt-6.2-sol`（平均名次 **2.33**）、`gemini-4-neon`（**3.17**）与 `claude-fable-5-2`（**3.83**）。对比之下，较早代际或小成本模型（`claude-opus-5-5` 6.33、`gpt-6-sol` 7.17、`deepseek-flash` 9.17、`gpt-5.6-terra` 10.83）在隐藏机制理解上几乎全面失守（U 普遍 ≤0.30 甚至为负，表明预测器劣于简单基线）。即便对最强的 `gpt-6.2-astra`，在空间反演难度高的 `Prospect`（测试分 72/100）和 43 机制耦合的 `Boss Rush`（理解分 U 仅 **0.30**，其余模型均 ≤0.26 且半数 ≤0）上仍保留充足上升空间；过程快照回放（§6）进一步定位早期过早停机与低信息量探测为弱智能体的两大系统性死结。

[arXiv:2612.09581v1](https://arxiv.org/html/2612.09581v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

Lab-Games 以极低算力成本提供了少见的“精确反事实机制真值 + 可回放过程诊断”研究平台，但合成游戏抽象边界、公开后污染风险及 CLI 耦合仍是核心约束。

- **边界与混杂**：全部 6 个环境为纯文本/数值接口的确定性合成模拟器，缺少真实科学发现中常见的实验测量噪声、视觉诊断图谱（如曲线/空间图）与外部文献融合；最强智能体已在 1 小时内将 4 个较小环境的理解分逼近 0.93–1.00（主要剩余区分度集中在 `Prospect` 与 `Boss Rush`），且全面开源机制代码后，由于所有种子共享同一套隐藏机制，仅靠新随机种子无法抵御未来的预训练污染（需依赖无试玩预测门禁与版本换机制）；此外主表将模型与其原生 CLI 绑定，且 `Gemini` 费用统计仅计主智能体词元、DeepSeek 采用错峰半价费率。
- **未覆盖缺口与下一步**：基准尚未覆盖含随机实验噪声、混杂反转（辛普森悖论式掩蔽效应）、微弱信号主动放大与多模态图表诊断的发现任务；下一步控制应按期轮换私有/新版本隐藏机制参数、引入带随机观测噪声与视觉图谱的高阶环境，并在统一开放框架下做跨家族解耦复测。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.09581v1](https://arxiv.org/html/2612.09581v1) · [GitHub](https://github.com/xieTwim/Lab-Games) · [HuggingFace](https://huggingface.co/datasets/xieTwim/Lab-Games)
