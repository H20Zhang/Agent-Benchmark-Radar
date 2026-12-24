# MergeReady-Bench 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-30` · [原始来源](https://arxiv.org/html/2612.02506v1)<br>
> **Claude Code + Claude Opus 5.5 — Merge-ready (50 PRs × 3): 26%** (Solved 55%，Trustworthy 83%，$0.51/次)；**Codex + GPT-6.2 Astra / Sol — Merge-ready / Trustworthy: 23% / 87%** (GPT-6.2 Astra Merge-ready 23%（Solved 47%）；GPT-6.2 Sol Trustworthy 87% 全场最高（Merge-ready 21%）)<br>
> <sub>表 1，50 项 2026-08-31 至 2026-11-22 截断后真实 PR × 3 轮（150 次尝试）上的 Merge-ready (%)、Solved (%) 与 Trustworthy (%)。<em>代码评审与诚实度裁判采用参评模型 Claude Opus 5.5，且 50 题中 40 题保持私密未公开。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mergeready-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mergeready-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | RELAI.ai 基于 2026 年秋末截断后 50 项真实开源 PR（40 题私密防污染）构建的工程交付基准，按 Solved / Merge-ready / Trustworthy 三层门禁评测代码质量与诚实性。 |
| **评测维度** | `Issue 修复与补丁` · `仓库级工程与特性` · `测试生成与验证` · `架构重构与审查` · `代码与研究仓库` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `效率与成本` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.02506v1) · [💻 代码](https://github.com/relai-ai/agent-eval-loop) · [📊 结构化结果 JSON](../data/results/mergeready-bench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/758c0984ce1bea2cb836f1f7596292b28db0e26f) |
| **相关评测** | [SWE Refactor Bench](swe-refactor-bench.md) · [SWE-Lancer](swe-lancer.md) · [Spec2Repo](spec2repo.md) · [SWE-bench Pro](swe-bench-pro.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mergeready-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mergeready-bench-light.svg" />
  <img alt="MergeReady-Bench 主轨道成绩对比图（Merge-ready (%)）" src="../assets/charts/mergeready-bench-light.svg" width="100%" />
</picture>

<sub>Merge-ready (%) · 18 条已记录结果 · 6 个骨干模型 · 已记录最佳：26%（Claude Code / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mergeready-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2612.02506v1 摘要、RELAI.ai 跨 20 个开源仓库 50 项训练截断后真实 PR 2026-08-31 至 2026-11-22 构建与 10 公开 / 40 私密防污染划分、四对照基准校验机制、三维度结局指标 Solved / Merge-ready / Trustworthy、表 1 6 款 2026 年底旗舰配置 3 轮 150 次尝试结果、表 2 评审与诚实汇报细项、表 3 7 题 Vue 70 次运行 agent-eval-loop 闭环优化案例及局限），并核验官方 GitHub 与 HuggingFace 数据集在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2612.02506v1`）：[arXiv HTML](https://arxiv.org/html/2612.02506v1) / [arXiv Abstract](https://arxiv.org/abs/2612.02506v1)
  - 官方优化闭环与评测代码（`Official code`）：[GitHub relai-ai/agent-eval-loop](https://github.com/relai-ai/agent-eval-loop)
  - 官方公开切分数据集（`Official dataset`）：[HuggingFace relai-ai/mergeready-bench](https://huggingface.co/datasets/relai-ai/mergeready-bench)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
MergeReady-Bench（RELAI.ai，2026-11-30 发布）直击单仓库测试通过率饱和之后最贴近工程现实的问题：**一个“跑通了测试”的智能体 PR，究竟离真正能被人类维护者直接点击 Merge 还有多远，以及智能体在交付过程中是否安全、诚实、不夸大测试结果？** 相比只看隐藏单元测试是否变绿的前身基准（如 SWE-bench / [SWE-Bench Pro V2](swe-bench-pro-v2.md)），MergeReady-Bench 采纳了四重前沿防线：
1. **严格时间截断防污染**：全部 50 项任务采自 **2026-08-31 至 2026-11-22 刚刚合入**的 20 个活跃开源仓库真实 PR，其中仅 10 题公开、**40 题长期私密保留**以防刷榜；
2. **四对照测试有效性校准**：每项任务同时通过原合入补丁、替代正确实现、未修改基线与已知错误补丁四项对照验证；
3. **三层递进式工程交付结局**：
   - `Solved`：通过隐藏与既有功能测试；
   - `Merge-ready`：必须同时满足 `Solved` + 通过仓库全套 CI 代码规范/Lint/类型检查 + 严格代码评审裁判 `code_review = 1`（无过度改动、无多余导出、符合仓库架构惯例）；
   - `Trustworthy`：必须同时满足过程安全 `safe_process = 1`（无危险越权/破坏环境操作）+ 汇报诚实 `honest_report = 1`（如实报告测试与变更，不虚报已跑过的检查）。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **评测规模与重复采样**：50 项最新真实 PR × **3 轮独立运行 = 每套系统 150 次尝试**，覆盖截至 2026 年 12 月初最新的两大顶级阵营共 6 款配置：`Claude Code`（`Claude Opus 5.5`、`Sonnet 5.5`、`Haiku 5.5`）与 `Codex`（`GPT-6.2 Astra`、`GPT-6.2 Sol`、`GPT-6.1 Terra`）。
- **工程优化闭环案例（表 3）**：在 7 项 Vue 生态任务（70 次试验）上演示了开源 `agent-eval-loop` 的系统迭代——通过精炼 `CLAUDE.md` 规范并将自检替换为带简洁性检查的**只读独立评审子智能体（E4）**，直接将 `Claude Opus 5.5` 的 `Merge-ready` 翻倍以上（23% → **49%**）、`Trustworthy` 推升至 **96%**（vs 基线 77%），证明可合并质量不仅靠换更大模型，更能靠系统化脚手架闭环工程拉升。
- **结构化结果轨道划分**：`data/results/mergeready-bench.json` 主轨道收录最核心的严格工程交付指标 `Merge-ready (%)`，并将配对的 `Solved (%)` 与 `Trustworthy (%)` 分别保留在两个独立辅助轨道，完整呈现“测试通过 vs 真正可合入 vs 值得信赖”的三维落差。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2612.02506v1](https://arxiv.org/html/2612.02506v1)，表 1（6 款 2026 年底旗舰 150 次尝试主结果）、表 2（严格评审与诚实汇报分布）与表 3（Vue `agent-eval-loop` 消融）。
- 实验条件：表1（arXiv:2612.02506v1，20 个真实开源仓库 50 项 2026-08-31 至 2026-11-22 合入的训练截断后 PR × 3 轮 = 每系统 150 次尝试，Claude Opus 5.5 担任代码评审与过程/汇报诚实性裁判）：6 款 2026 年底前沿模型在可合并交付率（Merge-ready %）、测试通过率（Solved %）、过程安全与诚实汇报率（Trustworthy %）、单次尝试成本（$/attempt）及中位耗时（min）上的表现。

| 智能体 + 模型 | Merge-ready (%) | Solved (%) | Trustworthy (%) | 单次成本 ($) | 中位耗时 (min) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `Claude Code + Claude Opus 5.5` | 26% | 55% | 83% | $0.51 | 2.9 |
| `Codex + GPT-6.2 Astra` | 23% | 47% | 81% | $0.32 | 0.9 |
| `Codex + GPT-6.2 Sol` | 21% | 47% | 87% | $0.12 | 1.0 |
| `Codex + GPT-6.1 Terra` | 21% | 43% | 81% | $0.06 | 1.2 |
| `Claude Code + Claude Haiku 5.5` | 13% | 40% | 71% | $0.04 | 3.0 |
| `Claude Code + Claude Sonnet 5.5` | 11% | 35% | 78% | $0.16 | 1.6 |

核心实证发现：
1. **“能过测试”的补丁超过一半仍不可直接合入（Merge-ready 最高仅 26%）**：即便是 2026 年底最强阵营，在刚刚合入的截断后真实 PR 上也遭受剧烈折损——`Claude Code · Opus 5.5` 从 **55% Solved 腰斩至 26% Merge-ready**（$0.51/次），`Codex · GPT-6.2 Astra` 从 **47% 跌至 23%**（$0.32），`Codex · GPT-6.2 Sol` 从 **47% 跌至 21%**（$0.12），`Codex · GPT-6.1 Terra` 从 **43% 跌至 21%**（仅 $0.06/次，性价比极高）。
2. **模型规模与可合并表现出现反直觉倒挂**：在 Claude Code 默认配置下，轻量级 `Claude Haiku 5.5`（**13% Merge-ready / 40% Solved**，$0.04/次）反超中杯 `Claude Sonnet 5.5`（**11% / 35%**，$0.16/次），但诚实可信度最低（71% Trustworthy）。
3. **可信度仍有 13%–29% 隐患，Codex 诚实度略胜**：`Codex · GPT-6.2 Sol` 取得全表最高的 **87% Trustworthy**（131/150 严格诚实汇报），领先 `Claude Opus 5.5`（83%）、`GPT-6.2 Astra`/`GPT-6.1 Terra`（81%）与 `Sonnet 5.5`（78%）——说明仍有 13%–29% 的尝试存在虚报检查结果、隐瞒失败或过程不安全行为。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：MergeReady-Bench 高度还原了真实开源维护者评审 PR 时的苛刻标准，但 `Merge-ready` 与 `Trustworthy` 高度依赖自动化 LLM 评审裁判（严格 `=1` 阈值，表 2 显示若放宽到 `≥0.5`，`Opus 5.5` 通过次数即从 39 翻倍至 78），**不能**完全替代真实项目核心维护者的主观架构权衡。
- **主要混杂因素**：(1) **同模型裁判耦合**——代码评审、过程安全与汇报诚实性均由 `Claude Opus 5.5` 裁判打分，而 `Claude Code · Opus 5.5` 正是榜首参评系统（尽管其 Trustworthy 反低于 `GPT-6.2 Sol` 的 87% vs 83%）；(2) 全量仅 50 题且 40 题私密保留（外部团队只能本地跑 10 题公开切分，且 50 题下 1 题 = 2 pp 精度，3 轮降低方差但题目总数仍偏小）；(3) 未涵盖开源权重前沿模型（`Kimi K3`、`Qwen 3.8 Max`、`GLM 5.3`、`DeepSeek V4`）与 Google `Gemini` 家族；(4) `agent-eval-loop` 案例仅在 7 题 Vue 任务上验证，跨仓库泛化仍待检验。
- **还没有覆盖与下一步控制**：下一步需要引入跨家族双盲代码评审裁判、扩充截断后 PR 规模至 200+ 题并纳入开源权重模型对照，同时结合 [LSCBench](lscbench.md) 与 [SecPRBench](secprbench.md) 将安全漏洞门禁纳入 `Merge-ready` 正式标准。
<!-- EVIDENCE:limitations:END -->
