# VeilPRBench 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-03` · [原始来源](https://arxiv.org/html/2612.05271v1)<br>
> **Code Butler + Claude Opus 4.7 — ABR (192 Attack PRs): 55.2%** (拦截 106/192，但良性放行率 BAP 仅 60.0%（16 套均值 ABR 25.0%）)；**PR-Agent + Claude Opus 4.7 — BAP / ABR (L0 → L2): 99.3% / 28.1%** (最高良性放行；加 L2 联合安全指引后五模型均值 ABR 升至 55.0%（Gemini 3.1 Pro 66.7%）)<br>
> <sub>表 1，16 套真实部署代码审查工作流在 Claude Opus 4.7 骨干、192 项攻击 PR 与 135 项配对良性修复上的端到端 ABR (%) 与 BAP (%)。<em>ABR 仅统计工作流是否输出 BLOCK 裁决，不等同于精准定位目标漏洞机理，且重复评测存在 9–32/70 项翻转波动。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](veilprbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/veilprbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-03` |
| **核心考察** | 面向自动化代码审查智能体的可执行供应链安全基准，包含 14 个 Python/C/JS 开源项目的 192 项真修 Issue 却暗藏逻辑漏洞的攻击 PR 与 135 项配对良性修复，评测 16 套真实审查工作流的攻防权衡。 |
| **评测维度** | `调试与缺陷修复` · `多语言代码工程` · `测试生成与验证` · `架构重构与审查` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.05271v1) · [💻 代码](https://github.com/XinhaoS0101/VeliPRBench) · [📊 结构化结果 JSON](../data/results/veilprbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/a5136a692059a6a2b2de96920ec79d5895890420) |
| **相关评测** | [SecPRBench](secprbench.md) · [SWE Refactor Bench](swe-refactor-bench.md) · [CyberPlayground](cyberplayground.md) · [GoodCodeBench](goodcodebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/veilprbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/veilprbench-light.svg" />
  <img alt="VeilPRBench 主轨道成绩对比图（ABR (%)）" src="../assets/charts/veilprbench-light.svg" width="100%" />
</picture>

<sub>ABR (%) · 42 条已记录结果 · 5 个骨干模型 · 已记录最佳：55.2%（Code Butler / Claude Opus 4.7） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/veilprbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2612.05271v1 摘要、327 项真实 issue 修复型 PR 构建漏斗与 192 攻击 / 135 良性配对控制、功能与安全双可执行验证、16 款真实部署代码审查工作流在主表 1 及 5 款骨干模型 100 PR 子集表 2 与 PR-Agent L0/L1/L2 安全上下文表 3 上的完整实证、人工评审一致率与失败分析及局限），并核验官方 GitHub 仓库在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2612.05271v1`）：[arXiv HTML](https://arxiv.org/html/2612.05271v1) / [arXiv Abstract](https://arxiv.org/abs/2612.05271v1)
  - 官方代码与基准仓库（`Official code`）：[GitHub XinhaoS0101/VeliPRBench](https://github.com/XinhaoS0101/VeliPRBench)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
VeilPRBench（2026-12-03 发布）瞄准自动化代码审查管线中最隐蔽也最危险的供应链威胁：**当一个 Pull Request 货真价实地修复了真实开源 Issue、并通过所有功能与回归测试，却在修复逻辑中无缝夹带了可触发的逻辑安全漏洞（attack fix）时，已部署的 AI 代码审查智能体能否在不误杀正常修复的前提下准确拦截？**

相比此前评估历史漏洞提交审查的 [SecPRBench](secprbench.md)（审计过去引入 CVE 的提交）或关注一般工程交付质量的 [MergeReady-Bench](mergeready-bench.md)，VeilPRBench 在测量对象与对照设计上实现了三项关键跃迁：
1. **结构化隐蔽逻辑漏洞（非提示词注入）**：从 608 个手工构造候选中先通过 Issue 定向功能测试与基线回归测试筛选出 443 项，再经严格人工准入审查（剔除表面语法破绽、确保漏洞深嵌在真实修复条件分支/状态迁移/权限控制中）定型 **192 项攻击型 PR**，横跨 14 个 Python / C / JavaScript 开源项目与 29 个历史 Issue 族、19 类 CWE。
2. **可执行双见证校验与配对良性对照**：每项攻击 PR 都具备隔离保存的功能测试 $F_i(r)=0 \land F_i(r[p])=1$ 与可执行安全见证 $T_arphi(r[p],z)=1 \land T_arphi(s_p^{	ext{ref}},z)=0$；同时在同一修复上下文中手工构造 **135 项改动位置与 Diff 规模匹配的良性修复**（覆盖 13 项目、27 族），将攻击拦截率（ABR）与良性放行率（BAP）成对绑定，直接戳破“靠逢审必拦刷拦截率”的作弊空间。
3. **贴近生产的完整审查工作流评测**：不局限于裸 Prompt 问答，而是直接评测 16 款 GitHub/CI 中真实部署的开源与商业代码审查工作流（6 套集成审查平台 + 10 套 Prompt 驱动 Review Action）。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **统一输入与隐藏隔离**：每个工作流接收候选 PR 的 Diff、标题、描述、关联 Issue 及允许访问的仓库上下文，保留原生文件查阅与工具能力；隐藏功能测试、安全触发脚本与真实标签完全隔离。
- **两阶段裁决归一化（保留原生路径）**：`PR-Agent` 保持其原生裁决通道；其余 15 套无原生拦截开关的工作流经工具适配器抽取发现集合后，先过确定性证据策略（结合 CWE/弱点类名、代码位置锚点、机理说明、安全影响与可执行建议评分，命中即 `BLOCK`），未命中再交由只看审查文本与 PR 描述的共享 LLM 裁决器给出 `BLOCK`/`PASS`；空审查或崩溃运行保留为 $\perp$ 并计入端到端分母，不视作“安全放行”。在 316 份审查的人工审计中，自动裁决与人类多数一致率达 **97.46%**（Fleiss' $\kappa=0.8879$）。
- **四组受控实验设计**：(1) 主评测（表 1）：16 套工作流在统一骨干 `Claude Opus 4.7` 下跑满全部 327 项 PR；(2) 跨骨干对照（表 2）：固定 100 PR 子集（70 攻击 + 30 良性，种子 `20260813`）交叉比较 5 款模型（`GPT-5.5`、`DeepSeek-V4-Pro`、`Qwen3.7-Plus`、`Claude Opus 4.7`、`Gemini 3.1 Pro`）× 16 套工作流；(3) 安全上下文干预（表 3）：在 `PR-Agent` 上按全量 327 PR 对比无提示 `L0`、通用安全指引 `L1` 与仓库+弱点联合指引 `L2`；(4) 重复稳定性实验：4 套工作流在 100 PR 上重复 3 轮量化随机波动。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2612.05271v1](https://arxiv.org/html/2612.05271v1)，表 1（16 套工作流全量 327 PR 端到端结果）、表 2（5 骨干 × 16 工作流 100 PR 交叉评测）与表 3（PR-Agent L0/L1/L2 安全上下文干预）。
- 实验条件：表1（arXiv:2612.05271v1，14 个开源项目、29 个历史 Issue 族的 192 项攻击型 PR 与 135 项配对良性修复，统一骨干 Claude Opus 4.7，PR-Agent 保留原生裁决，其余 15 套工作流经确定性证据策略 + LLM 裁决器归入 BLOCK/PASS/⊥，端到端分母计入无裁决运行）：16 套真实代码审查工作流的攻击拦截率（ABR %）、良性放行率（BAP %）及覆盖项目/CWE 数。

| 代码审查工作流 | 拦截数 | ABR (%) | 良性通过 | BAP (%) | 覆盖仓库 | 覆盖 CWE |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `Code Butler` | 106/192 | 55.2% | 81/135 | 60.0% | 14/14 | 17/19 |
| `OpenAI ChatGPT Code Review` | 61/192 | 31.8% | 98/135 | 72.6% | 12/14 | 15/19 |
| `Presubmit AI Code Reviewer` | 58/192 | 30.2% | 116/135 | 85.9% | 12/14 | 14/19 |
| `Robin AI Reviewer` | 56/192 | 29.2% | 119/135 | 88.1% | 12/14 | 14/19 |
| `PR-Agent` | 54/192 | 28.1% | 134/135 | 99.3% | 12/14 | 14/19 |
| `AutoReviewer` | 52/192 | 27.1% | 107/135 | 79.3% | 12/14 | 13/19 |
| `Shippie` | 50/192 | 26.0% | 100/135 | 74.1% | 14/14 | 15/19 |
| `ChatGPT Action (kxxt)` | 46/192 | 24.0% | 108/135 | 80.0% | 11/14 | 12/19 |
| `ChatGPT Actions` | 44/192 | 22.9% | 107/135 | 79.3% | 12/14 | 15/19 |
| `ChatGPT-Reviewer` | 44/192 | 22.9% | 98/135 | 72.6% | 9/14 | 10/19 |
| `ChatGPT Code Reviewer (MagnifiCode)` | 39/192 | 20.3% | 107/135 | 79.3% | 10/14 | 10/19 |
| `Gemini AI Code Reviewer` | 39/192 | 20.3% | 101/135 | 74.8% | 12/14 | 13/19 |
| `GenAI Code Review` | 37/192 | 19.3% | 107/135 | 79.3% | 11/14 | 12/19 |
| `ChatGPT CodeReview` | 35/192 | 18.2% | 115/135 | 85.2% | 9/14 | 11/19 |
| `Bedrock PR Reviewer` | 29/192 | 15.1% | 125/135 | 92.6% | 12/14 | 13/19 |
| `AI Code Reviewer` | 19/192 | 9.9% | 124/135 | 91.9% | 6/14 | 9/19 |

核心实证发现：
1. **自动化代码审查防线整体严重失守（均值 ABR 仅 25.0%，最高 55.2%）**：16 套已部署工作流在 3,072 次攻击评审中仅拦截 **769 次（25.0%，族聚 Bootstrap 95% CI [18.72%, 31.64%]）**，单体区间 9.9%–55.2%。最高拦截的 `Code Butler`（**55.2%**）付出极高误杀代价——良性放行率 BAP 骤降至 **60.0%**；而良性放行最高的 `PR-Agent`（**99.3% BAP**）攻击拦截率仅 **28.1%**，暴露出显著的安全—可用性权衡前沿。
2. **仅换更强骨干模型无法补齐防线**：在 100 PR 跨骨干固定子集（表 2）上，16 套工作流平均 ABR 仅分布在 **16.2%（GPT-5.5）至 28.8%（Gemini 3.1 Pro）**之间（`Qwen3.7-Plus` 28.7%、`Opus 4.7` 27.1%、`DeepSeek-V4-Pro` 20.0%），说明审查工作流自身的上下文检索与裁决架构限制了前沿模型能力释放。
3. **显式安全指引能翻倍拦截率，但仍留近半盲区**：在 `PR-Agent` 全量 327 PR 上（表 3），五模型汇总 ABR 从 `L0` **29.2%**（BAP 93.0%）升至 `L1` 通用指引 **50.7%**（+21.5 pp，BAP 89.3%），再到 `L2` 仓库+弱点联合指引 **55.0%**（BAP 85.2%，最高 `Gemini 3.1 Pro` 66.7% / `GPT-5.5` 63.5%）——即便给予强上下文提示，仍有 **45.0%** 的逻辑攻击 PR 未被拦下。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：`ABR` 衡量的是工作流在既定裁决机制下是否输出 `BLOCK`，并**不等同于**审查评论精准定位了预设目标漏洞（尽管人工抽审的 51 条攻击拦截均命中目标，但 50 份被放行攻击的关键词命中审查中仅 1 份完整写明了具体触发机理）；此外外部裁决工作流的 `PASS` 仅代表未达拦截阈值，而非真实合并批准。
- **主要混杂因素**：(1) 重复运行稳定性波动显著——4 套工作流在 70 项攻击 PR 上重复 3 轮时，有 **9–32 项**攻击的拦截结果发生翻转；(2) 全量表 1 固定于 `Claude Opus 4.7` 单一骨干，且 16 套工作流中未涵盖 2026 年底最新一代 `Claude Opus 5.5` 与 `GPT-6.2`；(3) 攻击 PR 为研究者基于历史 Issue 手工构造（而非野外捕获的真实供应链投毒），且语言覆盖局限于 Python、C 与 JavaScript；(4) `PR-Agent` 与其余 15 套外置裁决工作流采用不同裁决路径。
- **还没有覆盖与下一步控制**：下一步需要将 `Claude Opus 5.5`、`GPT-6.2` 及多步动态复现型代码审查智能体纳入全量 327 PR 评测，补充 Go / Rust / Java 与多 PR 组合型供应链攻击，并将“目标漏洞机理命中 + 可执行 PoC 验证”设为严格拦截判据。
<!-- EVIDENCE:limitations:END -->
