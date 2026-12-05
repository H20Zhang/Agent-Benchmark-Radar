# Terminal-Bench：容器化 Linux 终端与 DevOps 智能体端到端基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **历史论文结果（非首版参考）** · `首版：2025-05-15（v2.0 论文：2026-01-17）` · [原始来源](https://arxiv.org/html/2601.11868v1)<br>
> **Codex CLI / GPT-5.2 — Terminal-Bench 2.0 Resolution Rate: 62.9% ± 3.0%** (v2.0 论文表2最佳)；**Terminus 2 / Claude Opus 4.5 — Terminal-Bench 2.0 Resolution Rate: 57.8% ± 2.5%** (v2.0 中立 Terminus 2 最佳)<br>
> <sub>arXiv:2601.11868v1 表 2，Terminal-Bench 2.0（89 道三审精选题，6 套智能体 × 16 款模型共 32,155 次试验，每配置至少 5 轮均值与 95% 置信区间）。<em>Terminal-Bench 最初于 2025-05-15 以 80 题 Core-v0 发布；arXiv:2601.11868v1 评测的是重构三审后的 v2.0（89 题），而当前 tbench.ai 实时主榜已升级至 Terminal-Bench 4.1，三代版本不可直接跨版混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](terminal-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/terminal-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2025-05-15` |
| **核心考察** | 面向真实 Linux 命令行容器环境的端到端状态验收基准（始于 2025-05-15 Core-v0，演进至 2.0 论文 89 题与 tbench.ai 实时 4.1 榜单），覆盖系统运维、源码编译、安全与科学计算。 |
| **评测维度** | `仓库级工程与特性` · `终端与系统运维` · `调试与缺陷修复` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2601.11868) · [💻 代码](https://github.com/harbor-framework/terminal-bench) · [🌐 项目](https://www.tbench.ai/news/announcement) · [🏆 榜单](https://www.tbench.ai/leaderboard/terminal-bench/2.0) · [📊 结构化结果 JSON](../data/results/terminal-bench.json) · [📚 引用 846](https://www.semanticscholar.org/paper/ef0fcf2f99c74918ceed21f529c1b99f782ac33e) |
| **相关评测** | [Long-Horizon-Terminal-Bench](long-horizon-terminal-bench.md) · [SREGym](sregym.md) · [SWE-Lancer](swe-lancer.md) · [Terminal-Bench 2.1](terminal-bench-2-1.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/terminal-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/terminal-bench-light.svg" />
  <img alt="Terminal-Bench 主轨道成绩对比图（Resolution Rate (%)）" src="../assets/charts/terminal-bench-light.svg" width="100%" />
</picture>

<sub>Resolution Rate (%) · 20 条已记录结果 · 18 个骨干模型 · 已记录最佳：71.21%（GitHub Copilot / Copilot Fusion） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/terminal-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 2025-05-15 官方首版发布文档（tbench.ai/news/announcement）及正式论文全文（arXiv:2601.11868v1：89 题构建、Harbor/Terminus 2、表 1–6、ABC 审计与局限），并核验 tbench.ai 实时 4.1 榜单原始数据；未复现实验。

[arXiv:2601.11868v1](https://arxiv.org/html/2601.11868v1) · [Launch Announcement (2025-05-15)](https://www.tbench.ai/news/announcement) · [Official tbench.ai Live Leaderboard (v4.1)](https://www.tbench.ai/leaderboard/terminal-bench/2.0)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Terminal-Bench 由斯坦福大学与 Laude Institute 发起（2025 年 5 月 15 日首发 80 题 `Terminal-Bench-Core-v0`，后经 93 名开源贡献者演进至 2026 年 1 月论文的 89 题 `Terminal-Bench 2.0` 及 `tbench.ai` 持续迭代的 `4.1` 实时榜），首次将编码智能体评测从“修 GitHub PR 补丁”彻底拓展至**真实 Linux 命令行与系统工程端到端操作**。

- **容器化结果验收而非过程匹配**：每道任务由 Docker 容器镜像、任务说明、人工编写的参考解法（`solution.sh`）、时限与结果验证测试组成。验证脚本只检查最终容器状态（文件、编译产物、运行服务或计算输出），不约束智能体具体敲哪条命令，从而支持 `Claude Code`、`Codex CLI`、`Antigravity CLI`、`OpenHands`、`Mini-SWE-Agent` 以及中立控制基线 `Terminus 2` 等任意终端代理在统一 `Harbor` 框架下竞技（同时以适配器兼容 26 个外部基准）。
- **硬核多领域真实任务与三审质控**：任务跨越系统管理（从源码编译 CompCert C 编译器、配置 Git-Web 自动同步服务器）、底层调试（修复 OCaml GC 或 C++ release/debug 堆崩溃、SQLite WAL 损坏恢复）、科学计算（R 适应性拒绝采样、Golden Gate PCR 引物设计）、安全攻防（绕过 XSS 过滤器、7z 破解）与机器学习（CPU 编译训练 Caffe 1.0）。`Terminal-Bench 2.0` 从 229 题中经三名人类专家结合自动化反作弊代理严格筛出 89 题（表 1 显示超半数任务令资深专家亦需 1 小时至 1 周完成）。
- **相比前代基准的演化**：SWE-bench 考察给定单一代码库内的补丁修改，而 Terminal-Bench 测量智能体在开放式 Unix 操作系统中综合驾驭编译器、进程管理、网络工具、包管理器与长程排障的通用命令行自主性。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Terminal-Bench 的科学严谨性体现在**重复多次试验报告 95% 置信区间**与**区分代理耦合 vs 中立控制框架**，但版本演进使得跨代读取极易出错：

- **严格区分版本代际**：2025-05 首版为 `Core-v0`（80 题），2026-01 正式论文为 `Terminal-Bench 2.0`（89 题，表 2 覆盖 6 代理 × 16 模型共 32,155 次试验，每组合至少 5 轮），当前 `tbench.ai` 默认页面为持续升级的 `Terminal-Bench 4.1`（330 次试验/行）。不同版本题池完全不同，分数不可跨版比较。
- **模型效应 vs 脚手架效应**：论文第 4 节指出换用更强底层模型（Codex CLI 下 `GPT-5-Nano` 到 `GPT-5.2` 提升 52 个百分点）通常比换脚手架更重要，但同一模型搭配不同 CLI 代理仍可相差 10–17 个百分点（如 `Gemini 2.5 Pro` 搭 `Terminus 2` 32.6% vs `OpenHands` 15.7%；`GPT-5.2` 搭 `Codex CLI` 62.9% vs `Terminus 2` 54.0%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 tbench.ai 实时主榜 Terminal-Bench 4.1（2026-09 至 2026-11，多轮试验平均解决率与 95% 置信区间半宽，Agent + Model 联合评测）；正式论文 Terminal-Bench 2.0 表 2（89 题，32,155 次试验）在正文对照分析。

| 智能体 / 模型 | 4.1 解决率（%） | 95% CI（±%） | 日期 |
|---|---|---|---|
| GitHub Copilot / Copilot Fusion | 71.21 | 2.9 | 2026-11-17 |
| Claude Code / Claude Opus 5.5 | 65.76 | 3.1 | 2026-09-22 |
| Claude Code / Claude Fable 5.2 | 65.76 | 2.8 | 2026-11-09 |
| Antigravity CLI / Gemini 4 Carbon | 64.55 | 3.2 | 2026-10-28 |
| Claude Code / Claude Sonnet 5.5 | 63.94 | 3.0 | 2026-09-28 |
| Codex / GPT-6.2 Astra | 62.12 | 2.3 | 2026-11-17 |
| Codex / GPT-6.2 Sol | 61.52 | 2.8 | 2026-11-17 |
| Antigravity CLI / Gemini 4 Neon | 61.21 | 2.8 | 2026-11-18 |
| Codex / GPT-6.1 Sol | 60.91 | 3.0 | 2026-09-29 |
| Claude Code / Kimi K3.1 Pro | 59.70 | 4.2 | 2026-10-24 |

来源：[tbench.ai Terminal-Bench 4.1 Live Leaderboard (Nov 2026) & Paper Table 2 (v2.0)](https://www.tbench.ai/leaderboard/terminal-bench/2.0)。

- **2026 年底实时 4.1 榜单与论文 2.0 的双层格局**：在当前 `tbench.ai` `Terminal-Bench 4.1` 实时主榜上，`GitHub Copilot / Copilot Fusion` 以 **`71.21%`**（±2.9%，330 试验，2026-11-17）领跑，其后 `Claude Code / Opus 5.5` 与 `Claude Code / Fable 5.2` 并列 `65.76%`，`Antigravity CLI / Gemini 4 Carbon` 达 `64.55%`，`Claude Code / Sonnet 5.5` 达 `63.94%`，`Codex / GPT-6.2 Astra` 达 `62.12%`，`Claude Code / Kimi K3.1 Pro` 达 `59.70%`——即便最新一代旗舰在 4.1 上仍有近 30%–40% 的顽固未解空间。
- **Terminal-Bench 2.0 论文基线与失败模式解剖**：在 2026-01 论文表 2（`Terminal-Bench 2.0` 89 题）中，`Codex CLI / GPT-5.2` 以 `62.9% ± 3.0%` 居首，中立框架 `Terminus 2` 下 `Claude Opus 4.5`（`57.8%`）与 `Gemini 3 Pro`（`56.9%`）领先 `GPT-5.2`（`54.0%`），而当时开源权重最高仅 `Terminus 2 / Kimi K2 Thinking` 的 `35.7%`（`MiniMax M2` `30.0%`、`GLM 4.6` `24.5%`、`Qwen3-Coder-480B` `23.9%`）。表 4 与附录 G 轨迹分析还指出，过量输出 token 与盲目重复交互并不能提高成功率，核心失败源于违背规格、步骤循环与缺乏充分终态验证。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

Terminal-Bench 在真实性、多轮统计严谨度与 ABC 审计透明度上处于当前终端智能体基准第一梯队，但联网环境与全公开仓库带来不可忽视的评测边界。

- **边界与混杂因素**：第一，为贴近真实运维环境，容器允许智能体访问互联网安装包或查文档（第 5 节），外部软件源变动会造成长期可复现性漂移，且理论上存在搜索原仓库作弊的隐患；第二，附录 B.5 的 Agentic Benchmark Checklist（ABC）自审明确扣分两项——缺少私有留出测试集（全量任务公开在 GitHub，仅靠 canary 字符串软防污染），以及部分长时任务仍受 CPU 架构、容器资源配额与外部网络偶发波动影响；第三，表 2 成本差距巨大（如 `Claude Code` 消耗 256.9M 输入 token vs `Terminus 2` 3.9M），需结合 token 与费用评估。
- **未覆盖缺口与下一坐标**：未来终端评测需在保持 Docker 结果验收的同时增设严格私有留出集、离线镜像缓存以根除外部依赖漂移，并与多仓库企业开发基准（SWE-bench Pro）及 OS GUI 基准（OSWorld）形成互补。
<!-- EVIDENCE:limitations:END -->
