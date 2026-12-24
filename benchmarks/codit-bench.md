# Codit-Bench 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-01` · [原始来源](https://arxiv.org/html/2612.01110v1)<br>
> **mini-swe-agent (read-only) + Claude Opus 5 — PassRate / F1 (516 tasks): 48.06% / 50.15%** (248/516，精确率 52.43%，均值 $2.118/题)；**mini-swe-agent (read-only) + GPT-6.1 Sol — PassRate / Prec. (516 tasks): 43.99% / 27.19%** (227/516，F1 33.60%，$0.184/题；配对 50 题寻错落后修错 48–50 pp)<br>
> <sub>表 4，11 款主流模型在 39 个开源仓库 516 项只读代码审计任务（50 步上限、无执行）上的通过率 PassRate (%)、精确率 (%) 与 F1 (%)。<em>75.4% 任务源自历史 SWE-bench Verified/Pro 仓库且三裁判模型均在参评名单内，精确率未计入非目标真实缺陷。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](codit-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/codit-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-01` |
| **核心考察** | 覆盖 39 个开源仓库 516 项任务的只读静态代码审计寻错基准，在有界调用图与行为规格下禁止运行代码，揭示顶尖模型通过率仅 48.06% 且寻错落后修错整整 48–50 个百分点。 |
| **评测维度** | `Issue 修复与补丁` · `调试与缺陷修复` · `架构重构与审查` · `代码与研究仓库` · `回答质量` · `效率与成本` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.01110v1) · [💻 代码](https://github.com/fmagent-project/Codit-Bench) · [📦 数据](https://huggingface.co/datasets/FM-Agent/Codit-Bench) · [🌐 项目](https://fm-agent.ai/codit_bench) · [📊 结构化结果 JSON](../data/results/codit-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/c341380344b1abf3b751f66453fc9b8dcfaddb28) |
| **相关评测** | [SWE-Lancer](swe-lancer.md) · [GoodCodeBench](goodcodebench.md) · [MergeReady-Bench](mergeready-bench.md) · [PatchlessBench](patchlessbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/codit-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/codit-bench-light.svg" />
  <img alt="Codit-Bench 主轨道成绩对比图（PassRate (%)）" src="../assets/charts/codit-bench-light.svg" width="100%" />
</picture>

<sub>PassRate (%) · 22 条已记录结果 · 11 个骨干模型 · 已记录最佳：48.06%（mini-swe-agent (read-only) / Claude Opus 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/codit-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2612.01110v1 摘要、516 项只读代码审计寻错任务与有界调用图/行为规格自动化构建管线、三模型多数投票 LLM 裁判与 97.5% 人工一致性校验、表 4 11 款主流模型主结果、第 5.2 节 50 题配对寻错 vs 修错 48–50 pp 落差分析、表 5 调用图规模衰减与表 7 强弱推理模式及第 6 节局限），并核验官方项目站、GitHub 与 HuggingFace 数据集在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2612.01110v1`）：[arXiv HTML](https://arxiv.org/html/2612.01110v1) / [arXiv Abstract](https://arxiv.org/abs/2612.01110v1)
  - 官方代码与评测脚手架（`Official code`）：[GitHub fmagent-project/Codit-Bench](https://github.com/fmagent-project/Codit-Bench)
  - 官方数据集（`Official dataset`）：[HuggingFace FM-Agent/Codit-Bench](https://huggingface.co/datasets/FM-Agent/Codit-Bench)
  - 官方项目主页（`Project page`）：[fm-agent.ai/codit_bench](https://fm-agent.ai/codit_bench)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
Codit-Bench（2026-12-01 发布）将“**在没有 Issue 报错线索、没有 PR Diff、也禁止运行代码的情况下，通过只读静态代码审计主动发现未知软件缺陷**”确立为独立测量对象。相比已知报错修补基准（[SWE-bench Verified](swe-bench-verified.md)、[SWE-bench Pro](swe-bench-pro.md)）、仅聚焦安全漏洞的 [SecPRBench](secprbench.md) 或只审增量 Diff 的代码审查基准，Codit-Bench 解决了静默代码审计评测的三大难题：
1. **有界函数调用图 + 隐藏目标的行为规格**：每道题形式化为 $(C, G, S; Y)$——模型拿到含错代码库 $C$、划定审计边界的函数调用图 $G=(V,E)$ 与说明预期行为和领域知识的规格文档 $S$，但看不到 Issue 描述、修复补丁与 Git 历史，必须仅凭静态代码阅读输出直接故障函数集合及“触发条件 + 错误操作 + 根因”完整解释。
2. **可扩展自动化构建与 516 题广覆盖**：通过四阶段自动化流水线从 **39 个真实开源仓库**构建 516 项任务（307 题取自 SWE-bench Verified、82 题取自 SWE-Bench Pro、127 题取自近期热门仓库新 Issue），横跨 8 类通用与业务逻辑缺陷，并标注 8 维难度与危害度标签。
3. **寻错与修错的受控配对解耦**：因为部分任务与 SWE-Bench Pro 共享底层真实缺陷，Codit-Bench 首次能够在同一批缺陷上精确测量“知道问题去修”与“自己审出未知问题”之间的真实能力鸿沟。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **统一只读审计协议**：全部 11 款模型（涵盖 Anthropic、OpenAI、DeepSeek、Qwen、Z.ai、Moonshot 六大家族）均运行在剥离写改与执行权限的改良 `mini-swe-agent` 中，仅允许文件阅读与代码搜索，单题上限 50 步，严禁运行程序、改写文件、联网或查看提交历史。
- **函数精确匹配 + 跨家族三裁判多数投票**：预测须同时满足故障函数集合匹配与根因语义匹配。语义裁判采用三款跨家族模型（`GPT-6.1-Sol`、`DeepSeek-v4.1-Flash`、`Qwen-3.8-Flash`）独立投票（≥2 票通过）；在 5,676 次运行中三裁判全票一致率达 **98.61%**（仅 1.39% 出现 2-1 分歧），40 条随机全票样本与两位资深开发人工一致率 **97.5%**（39/40），20 条分歧样本中人类 100% 认同多数派裁判。
- **配对修错对照（第 5.2 节）**：在 50 题 SWE-Bench Pro 重叠任务上，对 `GPT-5.6-Luna`、`GPT-5.6-Terra`、`GPT-5.6-Sol` 同步复跑完整可执行修错实验，直接对比找错与修错表现。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2612.01110v1](https://arxiv.org/html/2612.01110v1)，表 4（11 款模型在 516 题上的完整主结果）、第 5.2 节（50 题配对寻错 vs 修错对照）、表 5（调用图规模衰减）与表 7（强弱模型推理模式差异）。
- 实验条件：表4（arXiv:2612.01110v1，39 个开源仓库 516 项只读静态代码审计任务：307 题来自 SWE-bench Verified、82 题来自 SWE-Bench Pro、127 题来自近期热门仓库 Issue；统一只读版 mini-swe-agent、最多 50 步、禁止执行与改码、三模型投票语义裁判）：11 款前沿模型在目标缺陷召回/通过率 Rec.(PassRate %)、精确率 Prec. (%)、F1 (%)、平均步数、Token 与单题成本上的表现。

| 模型 | Rec.(PassRate %) | Prec. (%) | F1 (%) | 平均步数 | 平均 Token | 单题成本 ($) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `Claude Opus 5` | 48.06% | 52.43% | 50.15% | 14.30 | 519K | $2.118 |
| `GPT-6.1 Sol` | 43.99% | 27.19% | 33.60% | 7.28 | 85K | $0.184 |
| `DeepSeek-V4.1-Flash` | 34.88% | 36.89% | 35.86% | 29.30 | 1,598K | $0.081 |
| `GPT-5.6 Sol` | 31.01% | 23.85% | 26.96% | 7.86 | 146K | $0.585 |
| `Qwen3.8-Flash` | 25.19% | 37.68% | 30.20% | 40.29 | 1,648K | $0.114 |
| `DeepSeek-V4-Pro` | 22.09% | 22.98% | 22.53% | 34.59 | 1,427K | $0.250 |
| `Kimi K3` | 21.51% | 29.60% | 24.92% | 23.10 | 890K | $0.954 |
| `GPT-5.6 Terra` | 16.86% | 16.29% | 16.57% | 7.36 | 131K | $0.108 |
| `GPT-5.6 Luna` | 15.31% | 15.52% | 15.41% | 7.09 | 101K | $0.009 |
| `DeepSeek-V4-Flash` | 13.18% | 22.30% | 16.57% | 34.77 | 1,648K | $0.214 |
| `GLM-5.3-Flash` | 12.02% | 22.55% | 15.68% | 23.96 | 915K | $0.060 |

核心实证发现：
1. **无执行静态寻错全员未过半（12.02%–48.06%），召回与精确率剧烈分化**：最强模型 `Claude Opus 5` 通过率仅 **48.06%**（248/516，精确率 **52.43%**，F1 **50.15%**，单题高达 $2.118），仍漏掉 51.94% 的未知缺陷；`GPT-6.1 Sol` 通过率第二（**43.99%**，227/516，$0.184）但因广撒网报告 835 条候选导致精确率骤降至 **27.19%**，反低于 `Qwen3.8-Flash`（**37.68%**）与 `DeepSeek-V4.1-Flash`（**36.89%**，仅 $0.081/题）。
2. **发现未知 Bug 比修复已知 Bug 难整整 48–50 个百分点**：在 50 题 SWE-Bench Pro 配对样本上，`GPT-5.6-Luna`、`GPT-5.6-Terra`、`GPT-5.6-Sol` 的修错通过率分别领先寻错 **50、50 与 48 pp**；模型成功修好的缺陷中 **74%–86%** 竟在无 Issue 提示时根本审不出来（90% 的 Issue 报告直接给出了症状与分支定位线索）。
3. **调用图越大衰减越剧烈，且“多想多搜”并不带来稳定增益**：调用图节点从 1–2 个扩至 ≥11 个时通过率下滑 10–21 pp（表 5）；在 8/11 模型上成功运行的平均步数反低于失败运行（如 `Opus 5` 10.82 vs 19.74 步），强模型胜在能构造非显式触发条件（72.2% vs 弱模型 10.0%）与具体反例（67.8% vs 4.4%，表 7）。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：Codit-Bench 严格隔离了“无执行只读静态推理发现未知缺陷”的能力，但非目标预测可能包含真实存在却不在标注真值中的其他缺陷，因此 Precision 与 F1 代表针对目标缺陷的保守下界，**不能**直接等同于生产环境中的真实误报率。
- **主要混杂因素**：(1) **历史基准污染暴露**——516 题中 307 题源自 SWE-bench Verified、82 题源自 SWE-Bench Pro（合计占 75.4%），前沿模型可能已记忆原 Issue 线索（仅 127 题为新收集 Issue）；(2) **规格与范围构建随机性**——尽管调用图确定性抽取，触发条件与行为规格由 LLM 生成，重新生成会带来难度波动；(3) **参评模型兼任裁判**——三裁判成员（`GPT-6.1-Sol`、`DeepSeek-v4.1-Flash`、`Qwen-3.8-Flash`）均在 11 款参评模型之列（尽管三裁判一致率高达 98.61% 且与人类一致率 97.5%）；(4) 尚未测试 2026 年末的 `Claude Opus 5.5` 与 `GPT-6.2`。
- **还没有覆盖与下一步控制**：下一步应依托其自动化管线全面切换至 2026 年截断后的新鲜 Issue 切分，引入完全独立于参评阵营的跨家族裁判与真实非目标 Bug 人工核验，并将静态寻错与可执行 PoC 复现闭环衔接。
<!-- EVIDENCE:limitations:END -->
