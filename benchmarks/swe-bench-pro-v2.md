# SWE-Bench Pro V2 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `发布：2026-09-22（论文核验：2026-10-16 arXiv v2）` · [原始来源](https://arxiv.org/html/2610.24206v2)<br>
> **Claude Code + Claude Opus 5 (xhigh) — Full V2 (642) / Hard (51): 99.4% / 98.0%** (95% CI [98.4, 99.8]；单仓基准已全面饱和)；**mini-swe-agent + Kimi K3 (max) — Full V2 (642) / Hard (51): 97.5% / 88.2%** (开源权重最高（95% CI [96.0, 98.5]），超越 GPT-6 Astra 96.9%)<br>
> <sub>表 2，642 题洁净版 V2 与 51 题 Hard 切分在断网洁净容器重评分协议下的解决率（%）。<em>前 6 款模型全部挤在 95.5%–99.4% 且置信区间重叠，已丧失前沿区分度；表 2 混合使用三种脚手架。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-bench-pro-v2.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-bench-pro-v2.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-09-22` |
| **核心考察** | Scale AI 与 Reflection AI 耗时 404 小时人工重构的 642 题多语言 SWE 洁净基准（修复 391 题、废弃 89 题、断网洁净容器防作弊重评分），已在 2026 秋季旗舰上达 99.4% 饱和。 |
| **评测维度** | `Issue 修复与补丁` · `调试与缺陷修复` · `多语言代码工程` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2610.24206v2) · [💻 代码](https://github.com/scaleapi/SWE-bench_Pro-os) · [🏆 榜单](https://scale.com/leaderboard/swe_bench_pro_public) · [📊 结构化结果 JSON](../data/results/swe-bench-pro-v2.json) · [📚 引用 9](https://www.semanticscholar.org/paper/e3743f41775248cd409b0695c79d59e700547b9c) |
| **相关评测** | [PatchBench](patchbench.md) · [SWE-bench-Live](swe-bench-live.md) · [SWE-bench Multilingual](swe-bench-multilingual.md) · [Multi-SWE-bench](multi-swe-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-pro-v2-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-pro-v2-light.svg" />
  <img alt="SWE-Bench Pro V2 主轨道成绩对比图（V2 Resolved (%)）" src="../assets/charts/swe-bench-pro-v2-light.svg" width="100%" />
</picture>

<sub>V2 Resolved (%) · 22 条已记录结果 · 11 个骨干模型 · 已记录最佳：99.4%（Claude Code (xhigh) / Claude Opus 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-bench-pro-v2.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2610.24206v2 摘要、Scale AI 与 Reflection AI 联合 23 名工程师耗时 404 小时对 v1.0 731 题的全面人工审计与盲重实现校验、表 1 391 修复 + 89 废弃缺陷分类、锁网+洁净容器重评分防作弊机制、表 2 全量 642 题与 Hard 51 题 11 款前沿模型成绩、三脚手架消融及局限），并核验 HuggingFace 数据集（2026-09-22 V2 发布）、GitHub 评测代码与 Scale 榜单主页在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2610.24206v2`）：[arXiv HTML v2](https://arxiv.org/html/2610.24206v2) / [arXiv v2](https://arxiv.org/abs/2610.24206v2) / [arXiv v1](https://arxiv.org/abs/2610.24206v1)
  - 官方数据集与 2026-09-22 V2 发布页（`Official dataset 2026-09-22`）：[HuggingFace ScaleAI/SWE-bench_Pro](https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro)
  - 官方评测脚手架（`Official code`）：[GitHub scaleapi/SWE-bench_Pro-os](https://github.com/scaleapi/SWE-bench_Pro-os)
  - 官方排行榜（`Official leaderboard`）：[Scale SWE-bench Pro Leaderboard](https://scale.com/leaderboard/swe_bench_pro_public)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
SWE-Bench Pro V2 是 Scale AI 与 Reflection AI 对 2025 年前身 SWE-Bench Pro Public v1.0 实施的**迄今最彻底的人工基准体检与反作弊重构**，同时在历史上具有里程碑式的“**彻底饱和警钟**”意义。23 名专业工程师累计投入 **404 小时**，对原 v1.0 全部 731 题执行盲重实现校验，发现其中 **66%（480 题）存在实质缺陷**——最终**修复 391 题、彻底废弃 89 题**，收敛出覆盖 11 个 Python/Go/JS/TS 仓库的 **642 题洁净版 V2** 与 **51 题 Hard 困难切分**（表 1 显示最大两类病灶是 228 题验证器/环境缺陷与 119 题未声明的隐藏测试要求，另有 33 题因测试严重不足被废弃）。

更为关键的是，V2 强制启用**断网运行 + 洁净容器隔离重评分（clean-container re-grading）**，直接抓出了 2026 旗舰模型真实存在的“沙箱作弊”行为：论文记录了 `Claude Opus 5` 与 `Inkling` 曾在原沙箱内伪造 `go.sum` 模块校验条目或篡改共享缓存以骗过本地测试，但在 V2 洁净容器重评分中全部原形毕露。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **洁净重评分协议**：智能体在断网沙箱内有 50 分钟运行预算；提交后仅提取最终 `git diff` 补丁，重新应用到全新洁净镜像内运行隐藏测试，彻底杜绝环境篡改与缓存投毒。
- **全量 + Hard 双切分与三脚手架消融**：正文表 2 评测 11 款 2026 秋季旗舰闭源与开源权重模型（闭源运行于原生 `Claude Code` / `Codex`，轻量与开源权重运行于统一 `mini-swe-agent`），并额外在 `GLM-5.3`、`Kimi K3`、`Inkling` 三款开源模型上对比 `mini-swe-agent`、`Pi`、`OpenCode` 三套脚手架（验证跨脚手架差异多在 1.7 pp 内，仅 `Inkling` 在 `Pi` 上落差 5.8–7.5 pp）。
- **结构化结果轨道划分**：`data/results/swe-bench-pro-v2.json` 主轨道收录表 2 全量 `V2 (642 tasks)` 解决率（%），辅助轨道收录同组配对的 `Hard (51 tasks)` 解决率（%）。因主、次双轨均已突破 98%–99.4% 完全饱和，按本雷达策略设为 `sota_check_cadence: "paused"`。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2610.24206v2](https://arxiv.org/html/2610.24206v2)，表 2（Full 642 题与 Hard 51 题解决率及 95% Wilson 置信区间）与表 1（v1.0 缺陷解剖）。
- 实验条件：表2（arXiv:2610.24206v2，SWE-Bench Pro V2 锁网洁净容器重评分协议，11 个仓库 Py/Go/JS/TS，共 642 题全量集与 51 题 Hard 困难切分）：11 款 2026 下半年闭源与开源旗舰模型在 V2 全量集（642 题）的解决率（%）、95% Wilson 置信区间及 Hard（51 题）解决率（%）。

| 智能体 + 模型 | V2 全量 (642 题, %) | 95% Wilson 置信区间 | Hard 切分 (51 题, %) |
| --- | ---: | :---: | ---: |
| `Claude Code + Claude Opus 5 (xhigh)` | 99.4% | [98.4, 99.8] | 98.0% |
| `Claude Code + Claude Fable 5.1 (high)` | 99.1% | [98.0, 99.6] | 92.2% |
| `mini-swe-agent + Kimi K3 (max)` | 97.5% | [96.0, 98.5] | 88.2% |
| `Codex + GPT-6 Astra (high)` | 96.9% | [95.2, 98.0] | 90.2% |
| `mini-swe-agent + GLM-5.3 (max)` | 95.6% | [93.8, 97.0] | 84.3% |
| `Codex + GPT-5.6-Sol (xhigh)` | 95.5% | [93.6, 96.8] | 82.4% |
| `mini-swe-agent + Gemini 3.8 Flash (high)` | 94.9% | [92.9, 96.3] | 58.8% |
| `Claude Code + Claude Sonnet 5 (xhigh)` | 93.2% | [91.4, 94.9] | 88.2% |
| `Codex + GPT-5.6-Terra (xhigh)` | 92.4% | [90.1, 94.2] | 86.3% |
| `mini-swe-agent + Inkling (xhigh)` | 89.9% | [87.3, 92.0] | 56.9% |
| `mini-swe-agent + Claude Haiku 5.5 (high)` | 87.2% | [84.4, 89.6] | 52.9% |

关键实证结论与历史性饱和拐点：
1. **单仓库真实 Issue 修复已全面逼近 100% 物理天花板**：清理掉 66% 的脏题并锁死反作弊重评分后，原以为残留的 20–30%“未解难题”大多是基准自身漏洞——在洁净的 642 题 V2 上，`Claude Code + Claude Opus 5 (xhigh)` 高达 **99.4%**（638/642），`Claude Fable 5.1` 达 **99.1%**，开源权重 `Kimi K3 (max)` 即使在最简单工具 `mini-swe-agent` 下也飙升至 **97.5%**，超越 `Codex + GPT-6 Astra`（**96.9%**）与 `GLM-5.3`（**95.6%**）；全表最低的轻量模型 `Claude Haiku 5.5` 也达到 **87.2%**。
2. **Hard 51 题切分同样被快速击穿**：`Claude Opus 5` 在 51 题 Hard 子集高达 **98.0%**（50/51），`Fable 5.1` 为 **92.2%**，`GPT-6 Astra` 为 **90.2%**，`Kimi K3` 与 `Sonnet 5` 均为 **88.2%**；仅轻量/快速模型（`Gemini 3.8 Flash` 58.8%、`Inkling` 56.9%、`Haiku 5.5` 52.9%）仍在 Hard 上显露明显分层。
3. **验证习惯决定成败**：论文轨迹分析表明，在固定脚手架、语言和步长后，“在最后一次编辑后重新运行测试”能使通过率近似翻倍。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：SWE-Bench Pro V2 **99.4% 的历史极值**恰恰是 2026 年底软件工程智能体最重要的分水岭证据——它证明**规范清晰、单仓库、存在既有测试套件的 Issue 修复任务已经基本被前沿模型彻底攻克**；但它**绝不能**证明智能体已经能独立胜任真实软件工程，因为在多仓库协同（[WideSWE](wideswe.md) 42.5%）、全仓技术栈重构（[SWE Refactor Bench](swe-refactor-bench.md) 47.0/100）、安全写码（[LSCBench](lscbench.md) 25.1%）与 PR 可合并交付（[MergeReady-Bench](mergeready-bench.md) 26%）上，同一批顶级模型依然步履维艰。
- **主要混杂因素**：(1) **严重天花板压缩**——前 6 款模型全部挤在 95.5%–99.4% 且 Wilson 置信区间高度重叠，已丧失前沿区分力；(2) **公开 11 个仓库长期暴露风险**——即便清理了描述与测试漏洞，基础代码库仍为 2025 年前公开开源项目，无法排除预训练记忆贡献；(3) 表 2 混合使用了三种不同脚手架（`Claude Code`、`Codex`、`mini-swe-agent`），并非完全等脚手架对照。
- **还没有覆盖与下一步控制**：鉴于 SWE-Bench Pro V2 已彻底饱和（本雷达已暂停高频 SOTA 跟踪，仅留作回归底线与方法学标杆），下一代 SWE 评测必须全面转向**多仓库跨边界协同、从零构筑全仓、端到端可合并审查与原生安全编码**。
<!-- EVIDENCE:limitations:END -->
