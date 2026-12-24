# FeatureBench 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-02-11（含 2026-12-05 官方实时榜核验）` · [原始来源](https://libercoders.github.io/FeatureBench/)<br>
> **Codex + GPT-5.1-Codex — Full Resolved (200 tasks): 12.5%** (Full 41.66% Passed；Claude Code + Opus 4.5 为 11.0%)；**OpenHands + Claude Opus 4.7 — Lite Resolved (30 tasks, live): 46.7%** (Lite 78.16% Passed（与 Full 200 题严格分轨）)<br>
> <sub>表 2 与官方 full.json（200 题 Full 完整解决率 %）及官方 lite.json（30 题 Lite 实时解决率 %）。<em>2026 年春季之后发布的前沿模型目前仅在 30 题 Lite 榜单出现，200 题 Full 榜单尚未补全对应评测。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](featurebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/featurebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-02-11` |
| **核心考察** | 基于测试依赖图自动剥离构建的复杂端到端特性研发基准（24 个 Python 仓库、200 题 Full / 30 题 Lite、3,825 个 Docker 环境，均 790.2 行代码、15.7 文件）。 |
| **评测维度** | `代码生成与算法` · `仓库级工程与特性` · `代码与研究仓库` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.10975v1) · [💻 代码](https://github.com/LiberCoders/FeatureBench) · [🏆 榜单](https://libercoders.github.io/FeatureBench/) · [📊 结构化结果 JSON](../data/results/featurebench.json) · [📚 引用 69](https://www.semanticscholar.org/paper/3da0ac2c5c9252d3374a9e563ef49be61bd93b44) |
| **相关评测** | [E2E-SWE](e2e-swe.md) · [LSCBench](lscbench.md) · [NL2Repo-Pro](nl2repo-pro.md) · [Search-Engine Bench](search-engine-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/featurebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/featurebench-light.svg" />
  <img alt="FeatureBench 主轨道成绩对比图（Full Resolved (%)）" src="../assets/charts/featurebench-light.svg" width="100%" />
</picture>

<sub>Full Resolved (%) · 28 条已记录结果 · 17 个骨干模型 · 已记录最佳：12.5%（Codex / GPT-5.1-Codex） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/featurebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（摘要、基于测试依赖图自动剥离特性与构建 L1/L2 任务的算法、24 个 Python 仓库 200 题与 3,825 个 Docker 镜像构建细节、表 1–2 主评测结果、成本/Token 消耗与失败归因及局限），并实时抓取官方榜单 full.json（8 条）与 lite.json（20 条）交叉核验；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2602.10975v1`）：[arXiv HTML](https://arxiv.org/html/2602.10975v1) / [arXiv Abstract](https://arxiv.org/abs/2602.10975v1)
  - 官方代码与容器构建管线（`Official code`）：[GitHub LiberCoders/FeatureBench](https://github.com/LiberCoders/FeatureBench)
  - 官方数据集（`Official dataset`）：[HuggingFace LiberCoders/FeatureBench](https://huggingface.co/datasets/LiberCoders/FeatureBench)
  - 官方实时榜单（`Official leaderboard`）：[libercoders.github.io/FeatureBench](https://libercoders.github.io/FeatureBench/)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
FeatureBench 的测量对象是**仓库级端到端复杂特性开发（feature-oriented agentic coding）**，正面回应了 SWE-bench 等单 PR 缺陷修复前身基准日益饱和、补丁过短（均值仅约 32.8 LoC、1.7 个文件）的问题。其核心技术方法是一套**测试驱动的依赖图特性剥离框架（TDD-style dependency-graph separation）**：从成熟开源项目的单元测试出发，沿静态与动态调用依赖图自动反向追溯属于同一完整特性的多文件、多 commit 代码子图，将其干净地从仓库中移除（保留其他既有特性完好无损），并区分 **L1 增量特性扩展**（在已有框架上追加新特性）与 **L2 从零构建子系统**两类任务。

这一自动化机制不仅生成了平均需要 **790.2 行代码、跨 15.7 个文件、29.2 个函数与 62.7 条 Fail-to-Pass 测试**的 200 项高难度任务（比 SWE-bench 大一个数量级），还能以极低人工成本持续刷新新仓库与新版本，避免静态基准被模型快速记忆刷榜。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **规模与分层**：200 个 Full 评测任务与 3,825 个可复现 Docker 环境，横跨 24 个真实 Python 仓库（涵盖机器学习、科学计算、Web/CLI 与系统工具），并划分 30 题 `Lite` 快速子集供高频迭代评测。
- **确定性执行验证**：全部在隔离 Docker 容器内通过原有测试框架执行 Fail-to-Pass（特性正确性）与 Pass-to-Pass（不破坏其他功能）回归验证，输出两个严格区分的指标：`% Resolved`（全量 F2P 与 P2P 通过）和 `% Passed`（通过测试比例）。
- **严格轨道分离**：官方榜单明确区分 `Full (200 tasks)` 与 `Lite (30 tasks)` 两个不兼容切分——截至 2026-12-05，2026 年春季之后发布的新模型（如 Claude Opus 4.7、GPT-5.5、DeepSeek-V4-Pro）**仅**评测了 30 题 `Lite` 子集而尚未补齐 200 题 `Full`。因此 `data/results/featurebench.json` 严格保持 `Full (200 tasks)` 为主轨道（8 条完整记录），将 20 条 `Lite (30 tasks)` 实时成绩独立置于辅助轨道，杜绝跨切分混排。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2602.10975v1](https://arxiv.org/html/2602.10975v1) 表 2 及官方实时榜单 [libercoders.github.io/FeatureBench](https://libercoders.github.io/FeatureBench/)（`full.json` 与 `lite.json`，2026-12-05 核验）。
- 实验条件：表2 与官方实时 full.json（FeatureBench Full 200 题，24 个 Python 仓库，平均 790.2 LoC / 15.7 文件 / 62.7 条 F2P 测试，L1 增量扩展 + L2 从零实现）：8 组智能体与模型配置的完整解决率（% Resolved）及细粒度测试通过率（% Passed）。

| 智能体 + 模型 | Full 解决率 (% Resolved) | Full 测试通过率 (% Passed) |
| --- | ---: | ---: |
| `Codex + GPT-5.1-Codex` | 12.5% | 41.66% |
| `Claude Code (routing) + Claude Opus 4.5` | 11.0% | 43.29% |
| `OpenHands + Claude Opus 4.5` | 10.5% | 45.53% |
| `OpenHands (mock) + DeepSeek-V3.2` | 5.5% | 26.30% |
| `Gemini-CLI + Gemini-3-Pro-Preview` | 5.0% | 32.43% |
| `OpenHands + Gemini-3-Pro-Preview` | 4.5% | 30.08% |
| `OpenHands + Qwen3-Coder-480B-A35B-Instruct` | 3.5% | 24.55% |
| `OpenHands + Qwen3-Coder-30B-A3B-Instruct` | 1.0% | 17.52% |

核心实证发现与实时演进：
1. **Full 200 题呈现极深前沿空间（最高仅 12.5%）**：在完整 200 题上，`Codex + GPT-5.1-Codex` 取得 **12.5%** Resolved（41.66% Passed），`Claude Code + Claude Opus 4.5` 为 **11.0%**（43.29% Passed），`OpenHands + Claude Opus 4.5` 为 **10.5%**（45.53% Passed）；开源权重最佳的 `OpenHands + DeepSeek-V3.2` 仅 **5.5%**，较同期 SWE-bench Verified 70%+ 水平暴跌超 60 个百分点。
2. **Lite 30 题实时跃升但远未饱和**：在官方 `lite.json` 30 题子集上，2026 年 4 月模型快速爬升——`OpenHands + Claude Opus 4.7` 达 **46.7%** Resolved（78.16% Passed），`OpenHands + GPT-5.5` 与开源 `OpenHands + DeepSeek-V4-Pro` 并列 **26.7%**，`OpenHands + GPT-5.4` 为 **23.3%**，`OpenHands + Claude Opus 4.6` 与 `OpenHands + Kimi-2.6` 均为 **20.0%**，清晰展现了代际进步但仍远低于 80% 饱和线。
3. **测试通过率与完整解决率存在巨大鸿沟**：多数系统能通过 30%–45% 的单项 F2P 测试，却难以一次性打通跨 15+ 文件的全部接口约束，导致完整解决率不足 1/3。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：FeatureBench 验证的是**单仓库 Python 生态内遵循既有测试契约的复杂特性实现能力**；它**不能**衡量跨语言（Rust/Go/C++）工程、跨多仓库接口演进，或无先验测试时智能体自主设计规格与验证测试的能力。
- **主要混杂因素**：(1) **Full 与 Lite 覆盖失衡**——2026 年 2 月后发布的前沿模型仅更新在 30 题 Lite 榜单（每题 3.33 pp 误差），200 题 Full 榜停留在 2025 年底至 2026 年初模型；(2) 部分条目在官方 JSON 中标注特殊运行模式（如 `Claude Code (routing)`、`OpenHands (mock)`），脚手架与工具路由不完全一致；(3) 依赖图自动剥离出的规格提示在边界情况下可能向智能体暴露较细的函数签名提示。
- **还没有覆盖与下一步控制**：亟需在完整 200 题 Full 集上补测 Claude Opus 4.7/5、GPT-5.5/5.6 与 DeepSeek-V4-Pro 等 2026 新一代模型，并将依赖图特性剥离方法扩展至多语言（可与 [E2E-SWE](e2e-swe.md)、[WideSWE](wideswe.md) 及 [TestSuiteBench](testsuitebench.md) 互补对读）。
<!-- EVIDENCE:limitations:END -->
