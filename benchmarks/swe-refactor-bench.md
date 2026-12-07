# SWE Refactor Bench 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-08-24` · [原始来源](https://arxiv.org/html/2608.23564v1)<br>
> **Claude Code + Claude Opus 5 (xhigh) — Composite Score (0–100): 47.0** (5/20 题通过三阶段验收，行为测试 92.8%，$74.9/题)；**Codex + GPT-5.6 Sol (max) — Composite Score (0–100): 28.5** (4/20 题通过三阶段验收，行为测试 84.1%，$143.5/题)<br>
> <sub>表 3，20 项全仓技术栈迁移（867K LoC，三阶段反盲区验证协议）上 8 款参评模型最优档位综合分（0–100）。<em>全量 520 次运行仅 5.4% 通过三阶段验收（13/20 题零解），且 Stage I 迁移审计由参评模型 GPT-5.6-Sol 执行。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-refactor-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-refactor-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-08-24` |
| **核心考察** | 涵盖 20 个开源仓库（86.7 万行代码）四大类全仓技术栈迁移的基准，首创迁移审计否决 + 13 万行为测试 + 6 智能体对抗反例的三阶段反盲区验收协议。 |
| **评测维度** | `仓库级工程与特性` · `多语言代码工程` · `测试生成与验证` · `架构重构与审查` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.23564v1) · [🌐 项目](https://lab.einsia.ai/swe-refactor-bench) · [📊 结构化结果 JSON](../data/results/swe-refactor-bench.json) · [📚 引用 11](https://www.semanticscholar.org/paper/d2bd15589f8cc086da44aa7b977bd35d5b8733f5) |
| **相关评测** | [MergeReady-Bench](mergeready-bench.md) · [MedSWE-Bench](medswe-bench.md) · [SecPRBench](secprbench.md) · [TestSuiteBench](testsuitebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-refactor-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-refactor-bench-light.svg" />
  <img alt="SWE Refactor Bench 主轨道成绩对比图（Migration Score (0–100)）" src="../assets/charts/swe-refactor-bench-light.svg" width="100%" />
</picture>

<sub>Migration Score (0–100) · 34 条已记录结果 · 8 个骨干模型 · 已记录最佳：47（Claude Code (xhigh) / Claude Opus 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-refactor-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2608.23564v1 摘要、867,062 LoC 20 项四大类全仓技术栈迁移任务构建、克服测试“盲区”的三阶段协议——Stage I 迁移审计否决 κ=0.795 / Stage II 130,118 条固定行为测试 / Stage III 六智能体对抗式可执行反例验证、表 3 全量 26 组模型×推理强度配置成绩与美元成本、失败解剖及局限），并核验官方项目页在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2608.23564v1`）：[arXiv HTML](https://arxiv.org/html/2608.23564v1) / [arXiv Abstract](https://arxiv.org/abs/2608.23564v1)
  - 官方项目主页（`Project page`）：[lab.einsia.ai/swe-refactor-bench](https://lab.einsia.ai/swe-refactor-bench)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
SWE Refactor Bench 的测量对象是**整仓级别的端到端技术栈迁移与架构重构能力**，而非局部函数补丁。基准精选 20 个真实开源仓库（总计 **867,062 行代码**），覆盖四大典型架构迁移场景：**7 项语言迁移**（如 C→Rust、Go→Zig）、**7 项框架迁移**（如 Flask→Starlette、Vue→React）、**3 项平台迁移**（如 SQLite POSIX→wasm32-wasi）以及 **3 项构建工具链迁移**（如 Autotools→CMake、Maven→Gradle），为每个任务分配长达 **6–30 小时**的真实工程执行预算。

相比常规测试套件驱动的前身基准，SWE Refactor Bench 最突出的评测方法学突破在于正面攻克“**测试盲区（Verification Blindness）**”——智能体在全仓迁移中经常通过保留旧库包装器、偷偷降级或钻测试空子拿到 90%+ 单元测试通过率。为此作者设计了**三阶段递增式否决验证协议**：
1. **Stage I 迁移审计否决（Migration Audit）**：基于 136 条任务专属架构红线，由 `GPT-5.6-Sol` 三票多数决审查是否真正完成目标技术栈迁移（与人类工程师一致率 `κ = 0.795`），伪迁移直接一票否决；
2. **Stage II 固定行为测试（Behavioural Tests）**：运行跨全库 **130,118 条固定行为测试**，必须 100% 全部通过；
3. **Stage III 对抗式智能体验证（Agentic Verification）**：派出 6 个独立编码智能体（各给 1 小时预算）主动寻找可执行反例（回归漏洞、语义偏移或未迁移残余），一旦构造出可复现失败用例即驳回。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **评测规模与算力投入**：20 项全仓迁移 × 26 组模型与推理强度配置（覆盖 `Claude Opus 5`、`GPT-5.6 Sol`、`Claude Sonnet 5`、`GPT-5.6 Luna` 的多档 effort 扫频，以及 `Kimi K3`、`Qwen 3.8 Max`、`DeepSeek V4 Flash`、`GLM 5.2` 的 `max` 档），累计 **520 次长程完整迁移运行**。
- **综合得分公式（Score / 100）**：并非单一通过率，而是由三阶段结果加权合成的 0–100 分（完全通过三阶段方记满分项；全量 520 次运行中仅 **28 次（5.4%）通过全部三阶段**，且 **20 题中有 13 题零系统通过**）。
- **结构化结果轨道划分**：`data/results/swe-refactor-bench.json` 主轨道收录 8 款参评模型各自最强档位的综合 `Score (0–100)`，辅助轨道则完整收录表 3 全部 26 组模型×推理档位配置，以便分析推理强度缩放与单题高达 $143.5 的成本曲线。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2608.23564v1](https://arxiv.org/html/2608.23564v1)，表 3（26 组完整迁移评测与成本明细）。
- 实验条件：表3（arXiv:2608.23564v1，20 项全仓技术栈迁移任务、867,062 LoC、6–30 小时单题预算、三阶段严苛验收协议）：8 款参评模型各自最优推理强度配置在综合分（Score out of 100，式 4）、固定行为测试通过率（Behavioural pass %）与单任务平均 API 成本（USD/task）上的表现。

| 智能体 + 模型（最优档位） | 综合分 Score (/100) | 行为测试通过率 (%) | 单题成本 (USD/task) |
| --- | ---: | ---: | ---: |
| `Claude Code + Claude Opus 5 (xhigh)` | 47.0 | 92.8% | $74.9 |
| `Codex + GPT-5.6 Sol (max)` | 28.5 | 84.1% | $143.5 |
| `Claude Code + Kimi K3 (max)` | 19.5 | 93.9% | $28.9 |
| `Claude Code + Claude Sonnet 5 (medium)` | 15.0 | 73.9% | $11.9 |
| `Codex + GPT-5.6 Luna (max)` | 10.5 | 89.1% | $2.8 |
| `Claude Code + Qwen 3.8 Max (max)` | 10.0 | 74.7% | $14.5 |
| `Claude Code + DeepSeek V4 Flash (max)` | 7.0 | 90.7% | $4.3 |
| `Claude Code + GLM 5.2 (max)` | 6.5 | 85.2% | $17.5 |

核心实证发现：
1. **高行为测试通过率与极低真实交付率形成强烈反差**：例如 `Kimi K3 (max)` 跑出了全表最高的 **93.9%** 固定行为测试通过率，`DeepSeek V4 Flash (max)` 也达 **90.7%**，但经过 Stage I 迁移审计与 Stage III 对抗反例验证后，二者综合分分别跌至 **19.5** 与 **7.0**（后者 0/20 题被最终接受），定量印证了“仅靠固定行为测试会严重高估重构质量”。
2. **前沿模型稳步领跑但仍处 <50 未饱和区**：`Claude Code + Claude Opus 5 (xhigh)` 以 **47.0 / 100** 显著领先（5/20 题通过三阶段验收，$74.9/题），其次为 `Codex + GPT-5.6 Sol (max)` 的 **28.5**（4/20 题，成本高达 **$143.5/题**）与 `Claude Code + Kimi K3 (max)` 的 **19.5**（2/20 题，$28.9/题）；其余模型均在 15.0 及以下。
3. **推理强度并非越高越好**：`Claude Opus 5` 在 `xhigh`（47.0）显著强于 `max`（31.0）；`Claude Sonnet 5` 在 `medium`（15.0）反超 `high`/`xhigh`/`max`（6.0–9.0），说明超高推理预算在超长程重构中可能诱发过度设计或偏离迁移约束。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：SWE Refactor Bench 刻画了全仓技术栈迁移这一极限场景下的真实交付断层，但其 0–100 综合分是自定义加权指标而非纯二进制全通率（全通率仅最高 25% = 5/20）；同时仅 20 个仓库意味着单题波动极大，**不能**用于区分分差在 3–5 分以内的中尾部模型。
- **主要混杂因素**：(1) **Stage I 审计模型同族耦合**——136 条迁移审计规则由 `GPT-5.6-Sol` 三票裁判执行，而 `GPT-5.6-Sol` 本身正是主要参评模型之一（虽有 κ=0.795 人工校核但仍存潜在偏好）；(2) **Stage III 对抗验证器成本与非确定性**——6 智能体各跑 1 小时构造反例带来高昂复现成本，且不同时间点的验证模型版本会影响驳回率；(3) 单题成本高达 $75–$143.5，限制大规模学术复现，且 13/20 题目前处于全零天花板；(4) 参评模型运行在各自原生商业脚手架（Claude Code vs Codex）下，未做交叉脚手架消融。
- **还没有覆盖与下一步控制**：下一步需要开源可复现的固定版本验证镜像、交叉更换 Stage I 审计裁判以消除同族偏差、补充双脚手架交叉对照，并扩充题库规模（可与 [E2E-SWE](e2e-swe.md)、[WideSWE](wideswe.md) 和 [FeatureBench](featurebench.md) 联立定位仓库级工程能力谱系）。
<!-- EVIDENCE:limitations:END -->
