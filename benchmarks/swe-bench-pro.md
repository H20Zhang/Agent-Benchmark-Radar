# SWE-bench Pro：抗污染 GPL 与商业私有仓库的企业级长程工程基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-09-21（v2：2025-11-14）` · [原始来源](https://arxiv.org/html/2509.16941v2)<br>
> **SWE-Agent + Claude Sonnet 4.5 — Public (N=731) % Resolved: 43.6%** (v2 表1公开集最佳（表5限额下 GPT-5 High 25.9%）)；**SWE-Agent + Claude Opus 4.1 — Commercial (N=276) % Resolved: 17.8%** (表2商业私有集最佳)<br>
> <sub>论文 v2 表 1（Public 731 题，SWE-Agent 统一脚手架，无 $2 成本硬限）、表 5（50 轮 $2 成本上限）及表 2（Commercial 商业私有 276 题）。<em>表 1（不限成本）与表 5（50 轮 $2 上限）同一模型差距极大（如 Claude Sonnet 4 从 17.6% 跃至 42.7%）；Scale 实时官网自 2026-04 起新增带星号（*）的 mini-swe-agent 脚手架提交，必须与 SWE-Agent 分轨对比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-bench-pro.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-bench-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2025-09-21` |
| **核心考察** | 跨 41 个仓库的 1,865 道企业级长程多文件工程题（公开 GPL 731 题 + 留出 858 题 + 18 家初创商业私有 276 题），配人工需求与接口规范，确立抗污染企业 SWE 前沿标尺。 |
| **评测维度** | `Issue 修复与补丁` · `仓库级工程与特性` · `多语言代码工程` · `架构重构与审查` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2509.16941) · [💻 代码](https://github.com/scaleapi/SWE-bench_Pro-os) · [📦 数据](https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro) · [🏆 榜单](https://scale.com/leaderboard/swe_bench_pro_public) · [📊 结构化结果 JSON](../data/results/swe-bench-pro.json) · [📚 引用 426](https://www.semanticscholar.org/paper/4b83aa6340be8e0e59309d37ac4a3c9ae1ece14e) |
| **相关评测** | [WideSWE](wideswe.md) · [E2E-SWE](e2e-swe.md) · [MergeReady-Bench](mergeready-bench.md) · [SWE-bench-Live](swe-bench-live.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-pro-light.svg" />
  <img alt="SWE-bench Pro 主轨道成绩对比图（Public % Resolved (SWE-Agent)）" src="../assets/charts/swe-bench-pro-light.svg" width="100%" />
</picture>

<sub>Public % Resolved (SWE-Agent) · 34 条已记录结果 · 23 个骨干模型 · 已记录最佳：45.89%（SWE-Agent / Claude Opus 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-bench-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原论文 v2 全文（三分区防污染架构、人工增补规格与接口设计、表 1–6 及第 7 节局限），并核验官方 GitHub 与 scale.com/leaderboard/swe_bench_pro_public 实时 JSON 数据；未复现实验。

[arXiv:2509.16941v2](https://arxiv.org/html/2509.16941v2) · [Official code](https://github.com/scaleapi/SWE-bench_Pro-os) · [Official Scale Leaderboard](https://scale.com/leaderboard/swe_bench_pro_public)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

SWE-bench Pro 由 Scale AI 推出，直接针对 SWE-bench Verified 两大饱和根源——**MIT/Apache 宽松开源仓库广泛进入预训练语料**以及 **161/500 题仅需修改 1–2 行代码**——构建起面向真实企业级长周期工程的 **1,865 题抗污染前沿基准**。

- **三分区法律与访问隔离防污染**：任务源自 **41 个活跃维护仓库**（覆盖 B2B 服务、商业应用与开发者工具，语言涵盖 Python、JS/TS 与 Go），划分为三部分：**Public 公开集**（731 题，11 个强 Copyleft GPL 协议仓库，借助许可证法律边界降低大厂抓取入库概率）、**Held-Out 留出集**（858 题，12 个 GPL 仓库，不公开）以及 **Commercial 商业私有集**（276 题，与 18 家早期初创企业正式合作获取的闭源真实生产代码库）。
- **小时至天级长程任务与三件套人工规格增强**：题目涵盖复杂新特性、重构、安全与 UI/UX 改动，往往需跨多文件修改数百行代码（人类资深工程师耗时数小时至数天）。为避免真实提交信息过于简略引发单元测试假阴性，Scale 人工撰写并核验三件套提示：**Problem Statement**（问题动机）+ **Requirements**（对齐测试的行为需求清单）+ **Interface**（预期类/函数签名接口）。
- **相比前代基准的演化**：在 SWE-bench Verified 迫近 80% 时，SWE-bench Pro 通过“强 Copyleft + 私有商业仓库 + 多文件长补丁”将同期模型得分重新压回 20%–45% 区间，确立 2025–2026 企业软件工程的新前沿坐标系。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

SWE-bench Pro 的官方榜单隐藏着**两项极易导致误读的关键协议分界线**，对比分数时必须严格拆轨：

- **关键脚手架分叉：`SWE-Agent` vs `mini-swe-agent*`**：Scale 官网自 2026 年 4 月起将 5 款最新旗舰模型标记星号（`*`），页面脚注写明 `*Run with mini-swe-agent harness`，而此前全部 20 款模型运行的是原始 `SWE-Agent` 脚手架。由于换用不同脚手架本身即可显著改变长程多文件探索效率，二者绝不可在同一排名中混排。
- **成本上限与人工规格消融的剧烈影响**：论文表 5（限 50 轮且单题成本上限 `$2`）中 `Claude Sonnet 4` 仅 `17.6%`、`GPT-5 (High)` `25.9%`，放宽至表 1 后分别飙升至 `42.7%` 与 `41.8%`；表 3 更揭示，若剥离人工撰写的 `Requirements + Interface` 仅留 `Problem Statement`，`GPT-5 (High)` 暴跌自 `25.9%` 至 `8.40%`，`Claude Opus 4.1` 暴跌自 `22.7%` 至 `8.20%`。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

Scale 官方 Public 公开集榜单（731 题，统一 SWE-Agent 脚手架，非星号条目），含 95% 置信区间半宽；2026 年采用 mini-swe-agent* 的 5 款模型与商业私有集（276 题）在正文分轨对照。

| 模型（统一 SWE-Agent） | Public 解决率（%） | 95% CI（±%） | 日期 |
|---|---|---|---|
| Claude Opus 4.5 | 45.89 | 3.60 | 2025-12-11 |
| Claude 4.5 Sonnet | 43.60 | 3.60 | 2025-09-19 |
| Gemini 3 Pro Preview | 43.30 | 3.60 | 2025-11-26 |
| Claude 4 Sonnet | 42.70 | 3.59 | 2025-09-19 |
| GPT-5 (High) | 41.78 | 3.49 | 2025-11-26 |
| GPT-5.2-Codex | 41.04 | 3.57 | 2026-01-27 |
| Claude 4.5 Haiku | 39.45 | 3.55 | 2025-09-19 |
| Qwen3-Coder-480B-A35B | 38.70 | 3.55 | 2026-01-27 |
| MiniMax M2.1 | 36.81 | 3.55 | 2026-01-12 |
| Gemini 3 Flash | 34.63 | 3.55 | 2026-01-12 |
| GPT-5.2 | 29.94 | 2.15 | 2026-01-27 |
| Kimi-K2 | 27.67 | 3.25 | 2025-09-19 |

来源：[scale.com/leaderboard/swe_bench_pro_public (Public N=731 SWE-Agent track + mini-swe-agent* & Private tracks)](https://scale.com/leaderboard/swe_bench_pro_public)。

- **统一 SWE-Agent 轨道全线低于 46%，开源模型已逼近 39%**：在与论文一致的统一 `SWE-Agent` Public 轨道（731 题）上，`Claude Opus 4.5` 以 **`45.89%`** 居首，`Claude 4.5 Sonnet`（`43.60%`）、`Gemini 3 Pro Preview`（`43.30%`）、`Claude 4 Sonnet`（`42.70%`）、`GPT-5 (High)`（`41.78%`）与 `GPT-5.2-Codex`（`41.04%`）紧密咬合；开源权重 `Qwen3-Coder-480B-A35B`（`38.70%`）与 `MiniMax M2.1`（`36.81%`）稳居 36%–39%，而 `DeepSeek-V3.2`（`15.56%`）与 `GPT-OSS-120B`（`16.20%`）在长程多文件 SWE-Agent 循环中落差巨大。
- **商业私有集再降一半，2026 `mini-swe-agent*` 轨道突破 50%–61%**：切至完全零污染的 18 家初创公司商业私有集（276 题，SWE-Agent），所有模型几乎腰斩：`GPT-5.2-Codex` 仅 `27.74%`、`GPT-5.2` `23.81%`、`Claude Opus 4.5` `23.44%`、`Gemini 3 Pro` `17.95%`、`GPT-5` `14.86%`、`GPT-4o` 仅 `3.62%`。而在 2026 年 4–7 月切换 `mini-swe-agent*` 脚手架的新轨道上，`Muse Spark 1.1*` 推高至 Public **`61.5%`** / Commercial **`51.5%`**，`GPT-5.4 (xHigh)*` 达 `59.1%` / `43.4%`，`Claude Opus 4.6 (thinking)*` 达 `51.9%` / `47.1%`，`Gemini 3.1 Pro (thinking)*` 达 `46.1%` / `32.2%`——即便在新脚手架下，私有商业集仍普遍停留在 32%–51% 前沿区间。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

SWE-bench Pro 是当前最具代表性的企业级长程 SWE 前沿基准，但人工规格增补、语言偏斜与榜单脚手架换代构成了清晰的方法学边界。

- **边界与混杂因素**：第一，为保证单元测试可判性，每题都附带人工详写的需求清单与精确接口定义，表 3 证明去掉这些增补后模型立刻下跌近三分之二（`25.9% → 8.40%`），因此主榜单测的是“给定明确架构规格后的长程实现力”，而非真实企业中面对模糊需求的交互澄清能力；第二，第 7.1 节承认语言主要集中于 Python、JS/TS 与 Go，Java、C++ 与 Rust 覆盖不足；第三，Scale 官网未将早期模型重跑于 `mini-swe-agent*`，导致 2025 与 2026 两代模型横跨两套不同脚手架。
- **未覆盖缺口与下一坐标**：下一阶段需在保留私有商业仓库防污染机制的同时，补齐 Java/C++/Rust 系统仓库、统一单一开源脚手架重跑全量模型，并引入多轮需求澄清与非确定性多解验证器。
<!-- EVIDENCE:limitations:END -->
