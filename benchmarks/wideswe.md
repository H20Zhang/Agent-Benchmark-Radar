# WideSWE 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-09-27` · [原始来源](https://arxiv.org/html/2609.33382v1)<br>
> **Codex CLI + GPT-5.6-sol — Overall Case Success (120 cases): 42.50%** (Repo 63.64% / Bugfix 41.67% / Feature 43.33%（仅 86.7 次 API）)；**Claude Code + Qwen 3.8 Max — Overall Case Success (120 cases): 37.50%** (开源权重最高且 Bugfix 48.33% 全场第一)<br>
> <sub>表 1，120 项跨仓库任务（60 Bugfix + 60 Feature，253 目标仓库）全目标仓联合通过率 Overall Case (%)。<em>仅 GPT-5.6-sol 同时评测了 Codex CLI 与 Claude Code 两种脚手架（同模型差达 10 pp），其余 5 款模型仅测 Claude Code。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](wideswe.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/wideswe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-09-27` |
| **核心考察** | 跨 41 个软件生态、253 个目标仓库的 120 项真实多仓库协同 Bugfix 与 Feature 基准（最高 20 个上下文仓库，要求全部目标仓 F2P/P2P 联合全通）。 |
| **评测维度** | `Issue 修复与补丁` · `仓库级工程与特性` · `多语言代码工程` · `架构重构与审查` · `代码与研究仓库` · `执行成功` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.33382v1) · [💻 代码](https://github.com/ZJU-ACES-ISE/WideSWE) · [📊 结构化结果 JSON](../data/results/wideswe.json) · [📚 引用 0](https://www.semanticscholar.org/paper/008876c2fdc37b7c912ee5e2eec8c59fcaf482ec) |
| **相关评测** | [SWE-bench Pro](swe-bench-pro.md) · [SWE-Lancer](swe-lancer.md) · [MergeReady-Bench](mergeready-bench.md) · [Multi-SWE-bench](multi-swe-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/wideswe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/wideswe-light.svg" />
  <img alt="WideSWE 主轨道成绩对比图（Overall Case Success (%)）" src="../assets/charts/wideswe-light.svg" width="100%" />
</picture>

<sub>Overall Case Success (%) · 14 条已记录结果 · 6 个骨干模型 · 已记录最佳：42.5%（Codex CLI / GPT-5.6 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/wideswe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2609.33382v1 摘要、从 103 个顶级 GitHub 组织挖掘 41 生态 120 项真实跨仓库协同任务与 253 个目标仓库的构建方法、96 组生产者-消费者与 24 组并行传播拓扑、表 1 主结果、表 4 联合 vs 独立执行消融、表 8 F2P/P2P 细粒度统计及局限），并核验官方 GitHub 仓库在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2609.33382v1`）：[arXiv HTML](https://arxiv.org/html/2609.33382v1) / [arXiv Abstract](https://arxiv.org/abs/2609.33382v1)
  - 官方代码与跨仓评测框架（`Official code`）：[GitHub ZJU-ACES-ISE/WideSWE](https://github.com/ZJU-ACES-ISE/WideSWE)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
当单仓库 Issue 修复在 [SWE-Bench Pro V2](swe-bench-pro-v2.md) 上飙升至 **99.4%** 彻底饱和之际，WideSWE 精准指出真实工业开发中最关键的“下一道硬墙”：**跨多个相互依赖的代码仓库同步定位、变更接口并传播修复或新特性**。相比单仓库前身基准，WideSWE 从 103 个顶级开源 GitHub 组织中跨越 **41 个软件生态**系统性挖掘出 **120 项真实多仓库协同任务**（60 项跨仓 Bugfix + 60 项跨仓 Feature），涵盖 **253 个目标仓库**与多达 **20 个并发挂载的上下文仓库**，刻画了两类核心依赖拓扑：**96 项生产者-消费者契约联动（producer-consumer）**与 **24 项并行同步传播（parallel propagation）**。

其验证标准极其严格：系统必须同时定位所有受影响的目标仓库并交付相互兼容的补丁，仅当**全部目标仓库的 2,815 条 Fail-to-Pass 与 22,139 条 Pass-to-Pass 测试全部通过**时，整个 `Case` 才判定为成功。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **规模与执行验证**：120 项真实多仓库任务（60 Bugfix / 60 Feature）、253 个目标仓库、2,815 条 F2P 与 22,139 条 P2P 确定性可执行测试。
- **对比矩阵与脚手架控制**：在统一 `Claude Code` 脚手架下横评 6 款 2026 秋季旗舰模型（`Qwen 3.8 Max`、`Claude Opus 5`、`GPT-5.6-sol`、`DeepSeek V4 Pro`、`GLM 5.3`、`Gemini 3.8 Flash`），并增设 `Codex CLI + GPT-5.6-sol` 对照组直接隔离脚手架差异（同模型差达 **+10.00 pp**！）。
- **联合 vs 独立执行消融（表 4）**：对比把多仓库作为一个联合工作区求解（Joint: Overall 40.45%、94.7 次 API）与逐仓拆解独立求解（Independent: Overall 35.96%、296.6 次 API），量化揭示联合规划在跨仓特性开发（43.33% vs 31.67%）与成本上（省 68% API 调用）的压倒性优势。
- **结构化结果轨道划分**：`data/results/wideswe.json` 主轨道收录表 1 的严格多仓全部通过 `Overall Case Success (%)`，辅助轨道收录单仓粒度 `Overall Repo Success (%)`，直观呈现“改对一仓、漏改关联仓”的系统性断层。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2609.33382v1](https://arxiv.org/html/2609.33382v1)，表 1（主评测结果）、表 4（联合 vs 独立执行消融）与表 8（细粒度测试通过率）。
- 实验条件：表1（arXiv:2609.33382v1，120 项跨仓库真实协同任务 = 60 Bugfix + 60 Feature，253 个目标仓库、最高 20 个上下文仓库、2,815 条 F2P 与 22,139 条 P2P 测试，要求所有目标仓库全部通过方记 Case 成功）：7 组前沿模型×脚手架配置的整体 Case 成功率（%）、单仓库成功率（Repo %）、Bugfix Case（%）、Feature Case（%）及平均 API 调用次数。

| 智能体 + 模型 | 整体 Case (%) | 单仓 Repo (%) | Bugfix (%) | Feature (%) | 均 API 次数 |
| --- | ---: | ---: | ---: | ---: | ---: |
| `Codex CLI + GPT-5.6-sol` | 42.50% | 63.64% | 41.67% | 43.33% | 86.7 |
| `Claude Code + Qwen 3.8 Max` | 37.50% | 56.92% | 48.33% | 26.67% | 177.1 |
| `Claude Code + Claude Opus 5` | 35.00% | 55.34% | 41.67% | 28.33% | 160.2 |
| `Claude Code + GPT-5.6-sol` | 32.50% | 56.92% | 33.33% | 31.67% | 134.8 |
| `Claude Code + DeepSeek V4 Pro` | 26.67% | 47.83% | 38.33% | 15.00% | 160.2 |
| `Claude Code + GLM 5.3` | 20.00% | 39.92% | 30.00% | 10.00% | 151.1 |
| `Claude Code + Gemini 3.8 Flash` | 10.83% | 15.81% | 21.67% | 0.00% | 146.1 |

核心实证发现：
1. **同样一批 95%–99% 旗舰模型在跨仓场景集体腰斩至 ≤42.5%**：`Codex CLI + GPT-5.6-sol` 以 **42.50%** 整体 Case 成功率领先（Repo 63.64%，仅 86.7 次 API），其次是开源权重 `Claude Code + Qwen 3.8 Max` 的 **37.50%**（在 Bugfix 上以 **48.33%** 拔得头筹！）以及 `Claude Code + Claude Opus 5` 的 **35.00%**；`Gemini 3.8 Flash` 在跨仓 Feature 任务上甚至跌至 **0.00%**。
2. **“部分仓库已过、全局却失败”是头号死因**：榜首 `Codex CLI + GPT-5.6-sol` 的 69 个失败案例中，有 **48 个案例至少已经让 1 个仓库通过全部 F2P 测试**，失败根源并非写不出单仓代码，而是未能识别全部受影响下游仓库或未能贯彻端到端接口契约。
3. **跨仓 Feature 比 Bugfix 难得多，且 Codex CLI 显著优于 Claude Code**：在同一模型 `GPT-5.6-sol` 上，`Codex CLI`（42.50%，86.7 API）全面领先 `Claude Code`（32.50%，134.8 API）整整 **+10.00 pp**；除 `GPT-5.6-sol + Codex`（43.33% Feature）外，所有模型在跨仓 Feature 上均暴跌至 0%–31.67%。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：WideSWE 精准刻画了**既有跨仓库生态系统内的同步缺陷修复与接口特性传播**，但**不能**覆盖跨仓库微服务运行时联调（如分布式 RPC / K8s 部署，见 [SREGym](sregym.md)）或从零新建全套多仓系统。
- **主要混杂因素**：(1) **单次评估与脚手架不对称**——仅 `GPT-5.6-sol` 在 `Codex CLI` 与 `Claude Code` 上做了双脚手架对照，其余 5 款模型仅测 `Claude Code`（因此无法排除 `Qwen 3.8 Max`、`Opus 5` 或 `DeepSeek V4 Pro` 在各自原生脚手架下表现更高的可能）；(2) 120 项任务（每类 60 题）规模下，单题对应 0.83 pp（子类 1.67 pp）；(3) 源自公开 GitHub 组织历史 PR，随着新模型训练语料更新需持续滚动刷新时间窗口。
- **还没有覆盖与下一步控制**：下一步应补齐 `GPT-6`、`Claude Opus 5.5` 与多脚手架交叉对照，将时间截断后的私有或最新跨仓 PR 纳入动态防污染切分，并与单仓基准 [SWE-Bench Pro V2](swe-bench-pro-v2.md) 和 [FeatureBench](featurebench.md) 联立追踪单仓→多仓迁移斜率。
<!-- EVIDENCE:limitations:END -->
