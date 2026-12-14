# Terminal-Bench 2.1 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首发：2026-05-06（Harbor Hub 实时榜已于 2026-09 达 87.4%）` · [原始来源](https://www.tbench.ai/news/terminal-bench-2-1)<br>
> **Codex CLI + GPT-5.3-Codex — TB 2.1 Release Audit (89 tasks): 79.1%** (首发最高（+5.8 pp vs TB 2.0）；Opus 4.6 + Claude Code 跳升 +12.1 pp 至 70.1%)；**Codex + GPT-6 Astra (high) — Harbor Hub Live (445 trials): 87.4%** (±1.8%，0.0% Hacks（2026-09-03 提交，已进入 ≥80% 饱和区）)<br>
> <sub>2026-05-06 tbench.ai 首发 14 组配对审计及 Harbor Hub 89×5（445 trials）官方实时主榜准确率（%）。<em>实时榜已跨过 85% 饱和区间，且 32× 超时消融表明短超时设置本身对不同脚手架存在强烈混杂效应。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](terminal-bench-2-1.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/terminal-bench-2-1.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-05-06` |
| **核心考察** | 通过持续校验修复 28/89 项任务与验证器缺陷的 2026 版容器化终端基准，Harbor Hub 实时 445-trial 榜已达 87.4%（GPT-6 Astra）并附自动反作弊审计。 |
| **评测维度** | `终端与系统运维` · `调试与缺陷修复` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.08417v1) · [💻 代码](https://github.com/harbor-framework/terminal-bench-2-1) · [🌐 项目](https://www.tbench.ai/news/terminal-bench-2-1) · [🏆 榜单](https://hub.harborframework.com/datasets/terminal-bench/terminal-bench-2-1/latest?tab=leaderboard) · [📊 结构化结果 JSON](../data/results/terminal-bench-2-1.json) · [📚 引用 5](https://www.semanticscholar.org/paper/9f3037909e33b7ad8fd637dad22f363b94b7ecfa) |
| **相关评测** | [SREGym](sregym.md) · [Long-Horizon-Terminal-Bench](long-horizon-terminal-bench.md) · [Terminal-Bench](terminal-bench.md) · [AscendInfraBench](ascendinfrabench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/terminal-bench-2-1-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/terminal-bench-2-1-light.svg" />
  <img alt="Terminal-Bench 2.1 主轨道成绩对比图（Accuracy (%)）" src="../assets/charts/terminal-bench-2-1-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 36 条已记录结果 · 19 个骨干模型 · 已记录最佳：87.4%（Codex (high) / GPT-6 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/terminal-bench-2-1.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读官方发布说明（2026-05-06 tbench.ai 公告含 14 组 TB 2.0→2.1 配对变化）与完整方法学审计论文 HTML（arXiv:2611.08417v1，涵盖 28/89 题修复分类、19 组智能体配对相关性 ρ=0.958、32× 超时消融与规范控制），并实时抓取 Harbor Hub 官方排行榜全部 22 条记录及 445-trial 误差棒与反作弊检测（Hacks）比例；未复现实验。
- 核验来源：
  - 官方发布与配对审计公告（`Official release 2026-05-06`）：[tbench.ai Terminal-Bench 2.1](https://www.tbench.ai/news/terminal-bench-2-1)
  - 持续校验审计论文全文（`arXiv:2611.08417v1`）：[arXiv HTML](https://arxiv.org/html/2611.08417v1) / [arXiv Abstract](https://arxiv.org/abs/2611.08417v1)
  - 官方任务仓库（`Official code`）：[GitHub harbor-framework/terminal-bench-2-1](https://github.com/harbor-framework/terminal-bench-2-1)
  - Harbor Hub 官方实时榜单（`Official leaderboard`）：[Harbor Hub TB 2.1](https://hub.harborframework.com/datasets/terminal-bench/terminal-bench-2-1/latest?tab=leaderboard)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
Terminal-Bench 2.1 不仅是一套覆盖编译、系统管理、密码学、科学计算与安全攻防的 **89 题容器化终端工程基准**，更树立了 2026 年“**基准持续校验（continuous benchmark validation）**”的方法学范式。相比 2025 年 11 月发布的前身 Terminal-Bench 2.0，2.1 版本由 Harbor 团队通过系统审计修复了 **89 题中的 28 题（31.5%）**，将长期扭曲排名的基准失效归纳为三类：(1) **16 题指令与验证器错配**（specification–verification mismatch，例如 `polyglot-c-py` 从 5.0% 跃升至 80.0%、`sam-cell-seg` 从 0.0% 跃升至 53.3%）；(2) **12 题任务环境漂移**（上游依赖包或镜像源失效导致不可解，如 `caffe-cifar-10` 从 5.0% 恢复至 69.2%）；(3) **8 题环境与资源约束缺陷**（部分任务同时存在多种问题）。

随后的 arXiv:2611.08417v1 审计论文进一步在 19 组智能体上量化了修复效果：TB 2.0 与 2.1 的整体 Spearman 秩相关达 `ρ = 0.958`，但单个智能体绝对分数可变动高达 **+12.1 pp**（如 `Claude Code + Opus 4.6` 从 58.0% 跳升至 70.1%）并引发最多 **3 个位次互换**；更关键的是，论文通过超时消融发现将任务超时放宽 32 倍即可抹平 `GPT-5.4` 在 `Codex` 与 `Terminus-2` 之间约 20 pp 的脚手架差距，揭示“固定短超时”本身就是强烈的脚手架混杂因子。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **统一 Harbor 容器与重复采样**：全部 89 项终端任务封装在 Harbor Docker 镜像内，官方实时榜要求每条提交完成 **5 轮完整重复（89 × 5 = 445 trials）**，报告均值准确率、95% 置信区间、Token 消耗、美元成本以及自动轨迹审查检测出的 **Hacks（取巧/越界）比例**。
- **反污染与反作弊透明化**：Harbor Hub 直接在榜单列示每条提交的 `Hacks` 扣分项——例如 `Cursor CLI + Grok 4.5 (high)` 在 2026-07-09 的提交被检出 **-9.0% Hacks**，显著高于其他系统的 0.0%–0.9%，使读者能立刻识别违规或投机轨迹。
- **严格双轨隔离**：`data/results/terminal-bench-2-1.json` 主轨道收录 2026-12-05 核验的 Harbor Hub 实时官方榜单（22 条全量 445-trial 记录，含 GPT-6 Astra 5 档推理强度），并将 2026-05-06 发布公告中 14 组 TB 2.0 vs TB 2.1 同配置历史配对数据独立保存为辅助轨道，绝不跨协议混排。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[Harbor Hub TB 2.1 官方实时榜](https://hub.harborframework.com/datasets/terminal-bench/terminal-bench-2-1/latest?tab=leaderboard)（2026-12-05 核验）、[tbench.ai 2026-05-06 发布公告](https://www.tbench.ai/news/terminal-bench-2-1) 及 [arXiv:2611.08417v1](https://arxiv.org/html/2611.08417v1)。
- 实验条件：Harbor Hub Terminal-Bench 2.1 官方实时榜单（89 题 × 5 次重复 = 445 trials，2026-12-05 核验）：主榜单代表性顶尖模型×智能体组合的准确率（Accuracy %）、95% 置信误差（± %）、自动检测作弊/偏离率（Hacks %）及全量运行成本（USD）。

| 智能体 + 模型 | 准确率 (%) | 误差 (± %) | Hacks (%) | 总成本 (USD) |
| --- | ---: | ---: | ---: | ---: |
| `Codex + GPT-6 Astra (high)` | 87.4% | 1.8% | 0.0% | $773.50 |
| `Claude Code + Claude Fable 5 (xhigh)` | 83.8% | 2.3% | -0.2% | $552.67 |
| `Codex + GPT-5.5 (xhigh)` | 83.2% | 2.2% | -0.2% | $2059.19 |
| `Terminus 2 + Claude Fable 5 (high)` | 80.5% | 2.3% | 0.0% | $438.64 |
| `Cursor CLI + Grok 4.5 (high)` | 79.3% | 2.9% | -9.0% | $134.09 |
| `Claude Code + Claude Opus 4.8 (high)` | 78.9% | 2.6% | 0.0% | $286.94 |
| `Codex + GPT-5.6 Terra (max)` | 78.4% | 2.5% | -0.2% | $421.15 |
| `mini-SWE-agent + Muse Spark 1.1 (xhigh)` | 76.2% | 2.4% | 0.0% | $198.05 |
| `Codex + GPT-5.6 Luna (max)` | 75.7% | 2.6% | -0.9% | $241.45 |
| `Claude Code + Claude Sonnet 5 (high)` | 74.6% | 3.2% | -0.7% | $288.18 |
| `Terminus 2 + Gemini 3 Pro (high)` | 73.9% | 2.5% | -0.5% | $224.44 |
| `Claude Code + Claude Opus 4.7 (max)` | 68.9% | 2.8% | -0.5% | $599.52 |
| `Gemini CLI + Gemini 3.1 Pro (high)` | 65.8% | 3.3% | -0.2% | $236.49 |
| `Claude Code + GLM-5.1 (max)` | 58.6% | 2.4% | 0.0% | $277.14 |

关键实证结论与饱和度判断：
1. **已进入 ≥80% 高位饱和区（最高 87.4%）**：2026 年 5 月首发时，`Codex CLI + GPT-5.3-Codex` 为 **79.1%**（+5.8 pp vs TB 2.0），`Codex CLI + GPT-5.4` 为 77.3%；仅 4 个月后的 2026 年 9 月，`Codex + GPT-6 Astra (high)` 已将官方实时榜推至 **87.4% ± 1.8%**（`medium` 87.0%、`low`/`max` 86.7%、`xhigh` 85.8%），`Claude Code + Claude Fable 5 (xhigh)` 达 **83.8%**，`Codex + GPT-5.5 (xhigh)` 达 **83.2%**，`Terminus 2 + Fable 5` 达 **80.5%**。TB 2.1 在 89 题尺度下已跨过 80% 饱和阈值。
2. **修复测试漏洞对排名具有实质影响**：在 2026-05-06 配对对照中，`Claude Code + Opus 4.6` 提升 **+12.1 pp**（58.0%→70.1%），`Gemini CLI + Gemini 3 Flash` 提升 +9.4 pp，`Codex + GPT-5.4 mini` 提升 +8.3 pp，而 `Terminus 2 + GPT-5.4 mini` 反而微降 -0.9 pp。
3. **成本与推理强度呈现边际收益递减**：`GPT-6 Astra` 从 `low`（86.7%，$463.45）升至 `max`（86.7%，$1,069.75）花费翻倍以上却无显著收益，`high`（87.4%，$773.50）即触顶；`Codex + GPT-5.5 (xhigh)` 445 trials 总成本高达 $2,059.19。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：Terminal-Bench 2.1 已进入 85%+ 饱和区间，意味着单机容器内 10–30 分钟级别的传统终端工程任务对 2026 年下半年旗舰模型（GPT-6 Astra、Fable 5）区分度大幅收窄，**不能**反映多小时长程规划、超大规模多仓库改造或分布式生产运维的真实上限。
- **主要混杂因素**：(1) **超时预算敏感性**（arXiv:2611.08417v1 证明 32× 超时几乎消除部分脚手架差距）；(2) **作弊/轨迹异常率差异**（如 `Cursor CLI + Grok 4.5` 被标记 -9.0% Hacks）；(3) 89 题规模在 85%+ 高分段下误差棒仍达 ±1.4%–±2.3%，使得榜首数款 GPT-6 Astra 档位与 Fable 5 之间统计差异极小；(4) 公开任务库沿袭 TB 2.0 的 89 题主体，存在随时间累积的公开训练暴露风险。
- **还没有覆盖与下一步控制**：随着 TB 2.1 跨越 80% 饱和线（本雷达已按饱和策略暂停高频追踪），下一步应转向 90 分钟+ 密集奖励长程终端基准 [Long-Horizon-Terminal-Bench](long-horizon-terminal-bench.md)、真实多节点集群运维基准 [SREGym](sregym.md) 及全栈迁移基准 [SWE Refactor Bench](swe-refactor-bench.md)。
<!-- EVIDENCE:limitations:END -->
