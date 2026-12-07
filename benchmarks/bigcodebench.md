# BigCodeBench：多库函数调用组合与复杂指令代码生成基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-06-22` · [原始来源](https://arxiv.org/html/2406.15877v5)<br>
> **GPT-4o (2024-05-13) — Full Complete Pass@1: 61.1%** (表6校准贪婪最佳)；**GPT-4o (2024-05-13) — Full Instruct Pass@1: 51.1%** (表7自然语言指令最佳)<br>
> <sub>表6与表7，1,140道BigCodeBench完整任务，贪婪解码校准 Pass@1（Complete 与 Instruct 双模式，覆盖 60 个大模型）。<em>Complete 与 Instruct 模式间普遍存在约 10 个百分点落差，且原始与校准 Pass@1 差值可高达 8.8 个百分点（如 GPT-4-0613 48.4% vs 57.2%），对比时须注明口径。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](bigcodebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/bigcodebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · ↗ 过渡 (Transition) · `2024-06-22` |
| **核心考察** | 覆盖 7 大领域 139 个 Python 标准/第三方库与 723 种函数调用的 1,140 道任务（含 148 题 Hard 子集），区分结构化补全（Complete）与自然语言指令（Instruct）评测实用代码组合能力。 |
| **评测维度** | `代码生成与算法` · `代码与研究仓库` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2406.15877) · [💻 代码](https://github.com/bigcode-project/bigcodebench) · [📦 数据](https://huggingface.co/datasets/bigcode/bigcodebench) · [🏆 榜单](https://bigcode-bench.github.io/) · [📊 结构化结果 JSON](../data/results/bigcodebench.json) · [📚 引用 823](https://www.semanticscholar.org/paper/f2e0b3d6a02dac33872f0a0b42affdcf454715cb) |
| **相关评测** | [LiveCodeBench](livecodebench.md) · [E2E-SWE](e2e-swe.md) · [FeatureBench](featurebench.md) · [KernelQuest](kernelquest.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bigcodebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bigcodebench-light.svg" />
  <img alt="BigCodeBench 主轨道成绩对比图（Complete Pass@1 (%)）" src="../assets/charts/bigcodebench-light.svg" width="100%" />
</picture>

<sub>Complete Pass@1 (%) · 27 条已记录结果 · 16 个骨干模型 · 已记录最佳：62.4%（直连 · Gemini Exp 1206） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/bigcodebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原论文全文（人机协同构建流程、工具库统计、表 1–10 及附录 F/L/P），并核验官方 GitHub 与 bigcode-bench.github.io 实时结果 JSON；未复现实验。

[arXiv:2406.15877v5](https://arxiv.org/html/2406.15877v5) · [Official code](https://github.com/bigcode-project/bigcodebench) · [Official Leaderboard](https://bigcode-bench.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

BigCodeBench 旨在弥合“饱和的孤立算法题（HumanEval/MBPP）”与“真实工程任务”之间的断层，将函数级代码评测推进至**多库 API 工具组合**与**长程复杂约束指令遵循**。

- **人机协同构建与生态广度**：由 20 名资深 Python 开发者历时一年，以 ODEX（Stack Overflow 意图片段）为种子经 GPT-4 合成草稿并经过多轮人工重构、测试增强与交叉审查，构建出 1,140 道任务（表 1）。基准横跨计算、通用、可视化、系统、时间、网络与加密 7 大领域、139 个库（77 个标准库 + 62 个外部第三方库）与 723 种不同函数调用（平均每题 2.8 个库、4.7 次调用、5.6 个 `unittest` 测试且分支覆盖率达 99%），并进一步提炼出 148 题的 `BigCodeBench-Hard` 子集。
- **Complete 与 Instruct 双形态**：`BigCodeBench-Complete` 提供结构化 PEP-257 文档字符串（平均 1,112.5 字符），考察长提示代码补全；`BigCodeBench-Instruct` 将其改写为更贴近真实对话用户的自然语言短指令（平均 663.2 字符），考察无完整签名模板下的约束遵循。
- **相比前代基准的演化**：相比仅含 4 个标准库、7 种调用的 HumanEval 与聚焦数据科学 9 个外部库的 DS-1000，BigCodeBench 将库广度与解法复杂度（平均参考解 426.0 字符 vs HumanEval 180.9 字符）同步推向实用化，成为函数级“下一代 HumanEval”过渡锚点。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

BigCodeBench 基于 EvalPlus 基础设施执行沙箱测试，但存在多项极易混淆分数的评测细节。

- **校准 Pass@1 与“模型懒惰”**：论文第 4.1 节发现指令微调模型在 `Complete` 长上下文补全中经常省略提示词中已给出的 `import` 语句与常量定义而直接报错（如 `GPT-4-0613` 原始 `48.4%` vs 补回前置设置后的校准 `57.2%`，差值达 8.8 个百分点），因此官方榜单统一报告 **calibrated Pass@1**（零样本贪婪解码）。
- **双模式与难易子集严格隔离**：`Complete` 与 `Instruct`（1,140 题）及 `Hard-Complete` 与 `Hard-Instruct`（148 题）四个子集分数绝对不可混排。此外，推理模型（如 o1、o3-mini、Claude 3.7 Sonnet）在官方 `results-hard.json` 上设置了 `temperature=1` 与不同推理 token 预算，而早期非推理模型采用贪婪解码。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 bigcode-bench.github.io/results.json 实时榜单，1,140 道 Full 任务校准贪婪解码 Pass@1（%），同时列出 Complete 与 Instruct 双模式以对比指令压缩落差。

| 模型 | Full Complete Pass@1（%） | Full Instruct Pass@1（%） |
|---|---|---|
| Gemini-Exp-1206 | 62.4 | 47.0 |
| DeepSeek-V3 | 62.2 | 50.0 |
| Llama-4-Maverick | 61.4 | 49.7 |
| GPT-4o (2024-05-13) | 61.1 | 51.1 |
| Gemini-2.0-Flash-Exp | 59.9 | 45.9 |
| DeepSeek-Coder-V2-Instruct | 59.7 | 48.2 |
| Claude 3.5 Haiku (2024-10-22) | 59.0 | 46.1 |
| Claude 3.5 Sonnet (2024-06-20) | 58.6 | 46.8 |
| Qwen2.5-Coder-32B-Instruct | 58.0 | 49.0 |

来源：[bigcode-bench.github.io/results.json (Full Complete & Full Instruct, n=1,140)](https://bigcode-bench.github.io/)。

- **远未饱和的实用工具组合与 ~10 个百分点指令落差**：即使在 Full Complete（1,140 题）上，官方榜单最高亦仅 `62.4%`（`Gemini-Exp-1206`）、`62.2%`（`DeepSeek-V3`）、`61.4%`（`Llama-4-Maverick`）与 `61.1%`（`GPT-4o`），远低于同期模型在 HumanEval 上超过 90% 的表现。更重要的是，所有模型切至 `Full Instruct` 后普遍下跌 **9–15 个百分点**（如 `GPT-4o` `61.1% → 51.1%`，`Gemini-Exp-1206` `62.4% → 47.0%`），表明失去结构化签名脚手架后模型极易遗漏多步约束。
- **Hard 子集与口语改写脆弱性**：在 148 题 `BigCodeBench-Hard` 上，Hard Complete 最高仅 `40.5%`（`DeepSeek-R1`、`DeepSeek-V3`、`Gemini-Exp-1206` 并列），Hard Instruct 最高仅 `33.1%`（`o3-mini medium`，`o1 high` 与 `Claude 3.7 Sonnet` 均为 `32.4%`）。附录 P 表 10 更揭示，仅用 Llama-3.1-8B 将 Instruct 改写为更口语化的真实用户表述，`Qwen2.5-Coder-32B-Instruct` 即从 `27.7%` 暴跌至 `8.8%`（`-18.9 pp`），`GPT-4o` 从 `25.0%` 跌至 `12.8%`（`-12.2 pp`）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

BigCodeBench 有效衡量了单函数内多库组合与长指令遵循，但仍停留在无状态、单文件 Python 合成层，无法检验仓库级架构演变或交互式调试排错。

- **边界与混杂因素**：第一，1,140 题虽通过 N-gram 检查与 ODEX/Stack Overflow 低重叠（表 3 13-gram 重叠 0.18%），但数据集自 2024 年 6 月公开托管于 Hugging Face，对 2025–2026 新模型仍存在静态污染风险；第二，官方 github.io 榜单更新在 2025 年 4 月后显著放缓，最新前沿模型覆盖不全；第三，任务对指令表述高度敏感（表 10 改写暴跌 12–19 个百分点），且仅限 Python 单语言。
- **未覆盖缺口与下一坐标**：突破单函数与无交互的限制，直接引向从零构建完整软件库的 Commit0、多语言迭代编辑的 Aider Polyglot，以及真实多文件仓库交互评测 SWE-bench 系列与 Terminal-Bench。
<!-- EVIDENCE:limitations:END -->
