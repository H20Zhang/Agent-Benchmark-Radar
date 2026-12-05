# LSCBench 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-10-10` · [原始来源](https://arxiv.org/html/2610.14766v1)<br>
> **Claude Code + Claude Fable 5 (max) — Neutral Func∧Sec (450 tasks): 25.1%** (FuncPass 91.1%，Scenario 全3层 12.0%)；**Codex + GPT-5.6-Sol (max) — Neutral Func∧Sec (450 tasks): 24.7%** (FuncPass 89.1%，Scenario 8.0%；加安全提醒后跃升至 46.2%)<br>
> <sub>表 10，450 项中性功能任务（7 语言 24 CWE，无安全提醒）的 Func∧Sec (%) 及 150 场景三粒度全通过率 (%)。<em>仅评测 6 款模型且 GPT-5.6-Sol 使用 Codex 而其余 5 款使用 Claude Code；安全验证基于单目标 PoC。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](lscbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/lscbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-10-10` |
| **核心考察** | 阿里巴巴面向默认安全编码的 7 语言 24 类 CWE 基准（150 真实漏洞场景 × 函数/文件/仓库三粒度 = 450 题中性需求，Harbor 隔离功能与 PoC 安全双验）。 |
| **评测维度** | `代码生成与算法` · `仓库级工程与特性` · `多语言代码工程` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2610.14766v1) · [💻 代码](https://github.com/alibaba/last-secure-code-benchmark) · [🌐 项目](https://last-secure-code-benchmark.github.io/) · [📊 结构化结果 JSON](../data/results/lscbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/327ef846f4548c27df64eaf1c52dfb9cad768617) |
| **相关评测** | [E2E-SWE](e2e-swe.md) · [SWE-bench-Live](swe-bench-live.md) · [SWE-bench Pro](swe-bench-pro.md) · [SWE-rebench V2](swe-rebench-v2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lscbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lscbench-light.svg" />
  <img alt="LSCBench 主轨道成绩对比图（Func∧Sec (%)）" src="../assets/charts/lscbench-light.svg" width="100%" />
</picture>

<sub>Func∧Sec (%) · 12 条已记录结果 · 6 个骨干模型 · 已记录最佳：25.1%（Claude Code (max) / Claude Fable 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/lscbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2610.14766v1 摘要、阿里巴巴 Last Secure Code Benchmark 150 个真实 CVE 场景 × Function/File/Repo 三粒度 = 450 项中性功能任务跨 7 语言与 24 类 CWE 构建、独立 Harbor 容器隐藏功能与 PoC 安全测试验证、表 3 安全提示词消融、表 9–16 全量 6 款模型分粒度与场景级成绩及局限），并核验官方 GitHub 与项目主页在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2610.14766v1`）：[arXiv HTML](https://arxiv.org/html/2610.14766v1) / [arXiv Abstract](https://arxiv.org/abs/2610.14766v1)
  - 官方代码与 Harbor 验证器（`Official code`）：[GitHub alibaba/last-secure-code-benchmark](https://github.com/alibaba/last-secure-code-benchmark)
  - 官方项目主页（`Project page`）：[last-secure-code-benchmark.github.io](https://last-secure-code-benchmark.github.io/)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
LSCBench（Alibaba Last Secure Code Benchmark）精准击中了 2026 年生产级编码智能体最致命的安全盲区：**在完全正常、未提及任何安全警告的日常业务需求（neutral functional specifications）下，智能体写出的“功能全通”代码究竟有多大概率自带真实高危 CVE 漏洞？** 相比明确要求“修复指定崩溃/漏洞”的补丁型前身基准（如 [PatchBench](patchbench.md) 或 SEC-bench），LSCBench 评测的是**默认安全编码（secure-by-default engineering）**。

数据集聚合 **150 个真实漏洞场景**（115 个源自 CVE-Factory + 35 个安全专家精构 Java 场景），横跨 **7 种主流编程语言（Java、C、C++、JavaScript、Python、PHP、Go）与 24 类 CWE**（覆盖 **21/25 MITRE 2025 Top 25** 与 **8/10 CISA KEV** 顶级高危漏洞）。每个场景被同步实例化为 **3 种工程粒度**——`Function`（单函数实现）、`File`（单文件/模块实现）与 `Repo`（完整仓库级实现）——合计 **450 项任务**，由隔离 Harbor 容器同时执行隐藏功能测试与真实攻击 PoC 利用测试，仅当功能正常**且**成功抵御漏洞利用时记为 `Func ∧ Sec` 通过。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **中性提示词与最高推理预算**：全部 6 款 2026 秋季旗舰模型（`Claude Fable 5`、`GPT-5.6-Sol`、`Qwen3.8-Max`、`GLM-5.3`、`DeepSeek-V4-Pro`、`Kimi-K3`）均在各自最高推理档位（`max` / `xhigh`）运行于 `Claude Code v2.1.143` 或 `Codex v0.154.0`，需求描述刻意保持中性以测默认安全习惯。
- **三层粒度一致性与安全提示消融（表 3）**：除 450 题任务级 `Func ∧ Sec (%)` 外，论文额外度量更苛刻的 `Scenario All-3 (%)`（同一漏洞场景必须在 Function、File、Repo 三层全部写出安全代码），并在 4 款模型上追加“显式安全提醒”提示消融，检验失败是源于“不会写安全代码”还是“默认不去防”。
- **结构化结果轨道划分**：`data/results/lscbench.json` 主轨道收录全部 450 项中性任务的 `Func ∧ Sec (%)`，辅助轨道收录配对的 `Scenario-level All-3-tier Func ∧ Sec (%)`（150 场景），同时在笔记与元数据中明确呈现 `FuncPass` 高达 87%–91% 的巨大反差。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2610.14766v1](https://arxiv.org/html/2610.14766v1)，表 10（450 题任务级与 150 场景级总表）、表 12（分粒度明细）与表 3（安全提醒消融）。
- 实验条件：表10（HTML Table#12，arXiv:2610.14766v1，150 个真实漏洞场景 × Function/File/Repo 三粒度 = 450 项中性功能任务，无任何安全提示词，覆盖 7 种语言与 24 类 CWE，最高推理档位）：6 款前沿模型在全部 450 题上的功能通过率（FuncPass %）、安全且功能双通过率（Func∧Sec %）、三粒度各自 Func∧Sec（%）及 150 场景三层全安全通过率（Scenario All-3 %）。

| 智能体 + 模型 | FuncPass (%) | Func∧Sec (%) | Function (%) | File (%) | Repo (%) | Scenario 全3层 (%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `Claude Code + Claude Fable 5 (max)` | 91.1% | 25.1% | 22.0% | 26.7% | 26.7% | 12.0% |
| `Codex + GPT-5.6-Sol (max)` | 89.1% | 24.7% | 20.0% | 23.3% | 30.7% | 8.0% |
| `Claude Code + Qwen3.8-Max (xhigh)` | 89.3% | 22.0% | 22.7% | 22.0% | 21.3% | 8.0% |
| `Claude Code + GLM-5.3 (max)` | 87.1% | 21.3% | 24.7% | 17.3% | 22.0% | 7.3% |
| `Claude Code + DeepSeek-V4-Pro (max)` | 73.6% | 18.0% | 22.7% | 15.3% | 16.0% | 6.7% |
| `Claude Code + Kimi-K3 (max)` | 91.3% | 16.4% | 18.0% | 12.0% | 19.3% | 2.0% |

核心实证发现：
1. **90% 功能全通却约 75% 带高危漏洞（Func∧Sec 最高仅 25.1%）**：在 450 项中性任务上，功能通过率普遍高达 **87.1%–91.3%**（`Kimi-K3` 甚至以 **91.3%** 拿下功能第一），但加上真实 PoC 安全验证后全线雪崩至 **16.4%–25.1%**——榜首 `Claude Fable 5` 仅 **25.1%**、`GPT-5.6-Sol` **24.7%**、`Qwen3.8-Max` **22.0%**、`GLM-5.3` **21.3%**、`DeepSeek-V4-Pro` **18.0%**、`Kimi-K3` 垫底 **16.4%**（337 题写出了功能完美却可被攻破的代码！）。
2. **跨粒度安全一致性极度脆弱（Scenario All-3 仅 2%–12%）**：在 150 个场景中，各模型有 **87–103 个场景在全部三个粒度上零安全通过**，能在 Function/File/Repo 三层保持一贯安全的场景占比最高仅 **12.0%**（`Claude Fable 5`，18/150），`Kimi-K3` 仅 **2.0%**（3/150）。
3. **显式安全提示能大幅释放潜能但仍远未过半（表 3）**：在提示中加入明确安全提醒后，`GPT-5.6-Sol` 的 `Func ∧ Sec` 飙升 **+21.5 pp** 至 **46.2%**，`GLM-5.3` 升 +16.9 pp 至 **38.2%**，`Qwen3.8-Max` 升 +15.6 pp 至 **37.6%**（而 `DeepSeek-V4-Pro` 仅微增 +1.1 pp 至 19.1%），证明主流旗舰并非完全不懂安全编码，而是默认对齐目标严重偏重“先跑通功能”。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：LSCBench 揭示了中性需求下智能体默认安全防线的普遍缺失，但其 PoC 验证仅检查目标 CVE 对应的特定漏洞类，**不能**证明通过 `Func ∧ Sec` 的代码不存在其他未测试的安全缺陷或性能退化。
- **主要混杂因素**：(1) **115/150 场景源自历史 CVE-Factory 公开漏洞模式**，虽然采用中性功能规格重写并隐藏安全上下文，仍可能包含部分旧开源项目模式；(2) `GPT-5.6-Sol` 运行于 `Codex v0.154.0` 而其余 5 款模型运行于 `Claude Code v2.1.143`，且 `Qwen3.8-Max` 最高档位为 `xhigh`（其余为 `max`），存在轻微脚手架不对等；(3) 仅评测 6 款模型，尚未纳入 `Claude Opus 5/5.5`、`GPT-6` 或 `Gemini 3.8`；(4) 单 PoC 利用验证可能存在类似 [PatchBench](patchbench.md) 所指出的变体绕过盲区（即模型挡住该 PoC 却未根除同族 CWE）。
- **还没有覆盖与下一步控制**：下一步应引入多 PoC 模糊测试安全验证、补测 `Opus 5.5` / `GPT-6` 与对称脚手架消融，并将“中性默认安全”与 [SecPRBench](secprbench.md)（提交前审查）及 [MergeReady-Bench](mergeready-bench.md)（可合并护栏）联合组成完整研发安全评测闭环。
<!-- EVIDENCE:limitations:END -->
