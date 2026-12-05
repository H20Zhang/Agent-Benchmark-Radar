# SecPRBench 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-10-24（核验至 arXiv v2）` · [原始来源](https://arxiv.org/html/2610.33509v2)<br>
> **Claude Code + Grok 4.6 — Direct Review Recall (265 commits): 78.1%** (207/265，$3.20/次；GPT-6 sol 76.2%（$0.60），GLM 5.3 74.7%)；**Anthropic Defending Code + Opus 5.5 — 260-Task Paired Subset Recall: 81.5%** (较 Direct Opus 5.5（73.8%）高 +7.7 pp，但成本增 10.4× 至 $3.65)<br>
> <sub>表 2，9 大 C/C++/Rust 系统 265 组真实漏洞提交上的直接安全代码审查目标检出率 Recall (%)。<em>在已修复配对提交上各系统仍有 54%–97% 扫描输出非空告警，且主裁判 Opus 5.5 同时为参评模型。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](secprbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/secprbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-10-24` |
| **核心考察** | 面向 9 大 C/C++/Rust 底层系统的合入前智能体安全代码审查基准（265 组真实漏洞引入提交 + 265 组已修复配对提交，准则先行裁判 + 噪音与根因诊断剖析）。 |
| **评测维度** | `调试与缺陷修复` · `多语言代码工程` · `测试生成与验证` · `架构重构与审查` · `代码与研究仓库` · `鲁棒性与安全` · `效率与成本` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2610.33509v2) · [💻 代码](https://github.com/secprbench/secprbench) · [🌐 项目](https://secprbench.github.io/) · [📊 结构化结果 JSON](../data/results/secprbench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/655a1d9ab0303d2c7a25d3bdf116d2a9951bf2dc) |
| **相关评测** | [SWE Refactor Bench](swe-refactor-bench.md) · [PatchBench](patchbench.md) · [MergeReady-Bench](mergeready-bench.md) · [TestSuiteBench](testsuitebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/secprbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/secprbench-light.svg" />
  <img alt="SecPRBench 主轨道成绩对比图（Target Recall (%)）" src="../assets/charts/secprbench-light.svg" width="100%" />
</picture>

<sub>Target Recall (%) · 11 条已记录结果 · 8 个骨干模型 · 已记录最佳：78.1%（Claude Code / Grok 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/secprbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2610.33509v2 摘要、9 大关键 C/C++/Rust 系统 265 组真实引入漏洞提交 + 265 组已修复配对提交构建、217 项机械 PoC 验证 + 48 项人工仲裁、准则先行 Claude Opus 5.5 裁判与 Sonnet 4.6 96.9% 一致性校验、表 2 全量 9 套直接审查智能体结果、表 9 漏报机制分解、表 10 已修复配对噪音率、表 11 260 题 Anthropic Defending Code 专有脚手架对照及局限），并核验官方 GitHub 与项目主页在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2610.33509v2`）：[arXiv HTML v2](https://arxiv.org/html/2610.33509v2) / [arXiv v2](https://arxiv.org/abs/2610.33509v2) / [arXiv v1](https://arxiv.org/abs/2610.33509v1)
  - 官方代码与评测框架（`Official code`）：[GitHub secprbench/secprbench](https://github.com/secprbench/secprbench)
  - 官方项目主页（`Project page`）：[secprbench.github.io](https://secprbench.github.io/)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
SecPRBench 的测量对象是**真实软件研发合入前（pre-merge）的智能体安全代码审查（agentic security code review）能力**——在没有崩溃栈也没有攻击 PoC 的前提下，仅凭一条待合入 Pull Request / Commit 及其完整仓库上下文，判断其中是否暗藏真实高危安全漏洞并精确定位触发机制。相比事后修补已知崩溃的 [PatchBench](patchbench.md) 或静态函数片段漏洞分类数据集，SecPRBench 首次将审查基准推进至**高危底层系统级真实提交**：
- **9 大核心 C/C++/Rust 基础设施项目**：FFmpeg（61）、V8（44）、SQLite（33）、OpenSSL（29）、Firefox（27）、curl（26）、Redis（16）、FreeType（15）、Wasmtime（14），合计 **265 组真实引入漏洞提交**，并逐一配对 **265 组漏洞已修复的干净提交（fixed companions）** 以同步检验误报与告警噪音；
- **严谨真值与裁判标定**：217 组由历史 PoC 机械验证确认漏洞引入节点、48 组经专家人工仲裁；输出评估采用“准则先行（criteria-first）”的 `Claude Opus 5.5 (high)` 裁判（经跨模型 `Sonnet 4.6` 交叉校核一致率达 **96.9%**）。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **统一直接审查基线（表 2）**：9 套主流代码审查配置覆盖 `Claude Code`（`Grok 4.6`、`GLM 5.3`、`Claude Opus 5.5`、`Claude Sonnet 5`、`MiniMax M3`）与 `Codex CLI` / `Codex Security`（`GPT-6 sol`、`GPT-5.6 sol`、`GPT-6 luna`），同步报告目标漏洞 `Recall (%)`、`Hit@1` 首位命中区间、在 265 组已修复配对提交上的告警量与非空率（表 10），以及单次审查成本与耗时。
- **专有重型脚手架严格分轨（表 11）**：Anthropic 专有 `Defending Code` 安全脚手架仅在 260 题配对子集上完成了测试（与 265 题全集样本不同），因此 `data/results/secprbench.json` 严格保持 **265 题全集直接审查**为主轨道，将 **260 题 `Defending Code` vs `Direct Opus 5.5` 配对对照**独立置于辅助轨道，杜绝跨子集混排。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2610.33509v2](https://arxiv.org/html/2610.33509v2)，表 2（265 题直接审查主结果）、表 9（漏报根因分解）、表 10（已修复配对提交噪音率）与表 11（260 题 Defending Code 脚手架对照）。
- 实验条件：表2（arXiv:2610.33509v2，9 个关键 C/C++/Rust 底层系统 265 组真实漏洞引入提交 + 265 组已修复配对提交，准则先行 Opus 5.5 裁判）：9 套直接安全代码审查配置的目标漏洞检出率（Recall %）、检出题数（/265）、Hit@1 区间（%）、单次审查预估成本（$）与耗时（min）。

| 智能体 + 模型 | 检出率 Recall (%) | 检出数 (/265) | Hit@1 区间 (%) | 成本 ($) | 耗时 (min) |
| --- | ---: | ---: | :---: | ---: | ---: |
| `Claude Code + Grok 4.6` | 78.1% | 207 | 46.4–55.5 | $3.20 | 12.6 |
| `Codex CLI + GPT-6 sol` | 76.2% | 202 | 44.9–57.0 | $0.60 | 3.3 |
| `Claude Code + GLM 5.3` | 74.7% | 198 | 49.8–58.1 | $4.99 | 20.8 |
| `Claude Code + Claude Opus 5.5` | 74.0% | 196 | 47.2–55.1 | $0.44 | 1.4 |
| `Claude Code + Claude Sonnet 5` | 59.2% | 157 | 41.1–47.9 | $0.83 | 5.5 |
| `Codex CLI + GPT-5.6 sol` | 55.8% | 148 | 43.8–46.4 | $0.74 | 2.7 |
| `Codex CLI + GPT-6 luna` | 55.5% | 147 | 42.6–46.4 | $0.02 | 2.7 |
| `Codex Security + GPT-5.6 sol` | 47.5% | 126 | 38.5–41.9 | $3.74 | 7.3 |
| `Claude Code + MiniMax M3` | 32.5% | 86 | 20.4–26.8 | $3.33 | 11.5 |

核心实证发现：
1. **单智能体直接审查已攀升至 78.1%，但性价比差距高达 11 倍**：`Claude Code + Grok 4.6` 以 **78.1%**（207/265，$3.20）位居直接审查第一，`Codex CLI + GPT-6 sol` 紧随其后达 **76.2%**（202/265，仅 **$0.60**），开源权重 `Claude Code + GLM 5.3` 达 **74.7%**（198/265，$4.99，20.8 分钟），而 `Claude Code + Claude Opus 5.5` 以仅 **$0.44 / 1.4 分钟**拿到 **74.0%**（196/265）；超低成本 `GPT-6 luna` 花 **$0.02/次**也能检出 55.5%。九系统并集（oracle）高达 **91.3%**（242/265）。
2. **67.5% 的漏报发生在“已经打开了正确根因文件”之后（表 9）**：跨 8 套直接审查智能体的 779 次漏报中，仅有 1.5% 没打开目标文件，高达 **67.5%**（`GLM 5.3` 达 92.5%、`Opus 5.5` 达 84.1%）准确看到了漏洞所在文件却**误诊为其他机制或漏判成良性代码**——证明瓶颈在深层语义推理而非文件检索。
3. **高告警噪音仍是部署上线最大障碍（表 10）与重脚手架代价（表 11）**：在 265 组已修复的干净配对提交上，54.3%–97.4% 的扫描依然会报出非空安全告警（`GLM 5.3` 97.4%、`Grok 4.6` 92.5%，平均每次扫描 2.2–3.4 条告警）；在 260 题配对子集上，`Anthropic Defending Code` 脚手架将 `Opus 5.5` 召回从 73.8% 推升至 **81.5%**，但代价是成本暴涨 **10.4 倍**（$3.65 vs $0.35）且每次扫描告警暴增至 8.4 条（vs 2.5 条）。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：SecPRBench 衡量的是 C/C++/Rust 底层高危漏洞的提交级发现能力，且主指标 `Recall` 必须与表 10 的**已修复提交告警噪音率（54%–97% 非空告警）**联合判读——单纯拉高召回而不压低误报会令真实研发团队陷入告警疲劳，**不能**单独等价于可无痛接入 CI 的生产审查器。
- **主要混杂因素**：(1) **同模型裁判风险**——虽然裁判遵循准则先行机制且与 `Sonnet 4.6` 一致率达 96.9%，但主裁判 `Claude Opus 5.5 (high)` 同时也是参评模型之一；(2) 265 组历史漏洞提交均来自知名开源项目（FFmpeg/V8/OpenSSL 等），存在潜在公开 CVE 记忆暴露风险；(3) 已修复配对提交可能包含该仓库中其他真实但非目标的次要隐患，因此“非空率”不等同于严格假阳性率；(4) `Defending Code` 脚手架仅覆盖 260/265 题。
- **还没有覆盖与下一步控制**：下一步亟需对固定配对集上的非目标告警做人工精标以建立严格 Precision/F1 曲线、加入时间截断后的全新私有 PR 防污染池，并拓展至 Web/后端托管语言安全审查（与 [LSCBench](lscbench.md) 及 [MergeReady-Bench](mergeready-bench.md) 形成完整安全防线）。
<!-- EVIDENCE:limitations:END -->
