# Multi-SWE-bench：七门非 Python 语言仓库级 Issue 修复与 RL 社区基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-04-03` · [原始来源](https://arxiv.org/html/2504.02605v1)<br>
> **MopenHands + Claude 3.7 Sonnet — Rust / C++ / Java / Python: 15.90% / 14.73% / 21.88% / 52.20%** (表4多语言与Python对比代表)；**MSWE-agent + Claude 3.7 Sonnet — Java / TS / C++: 23.44% / 11.16% / 11.63%** (表4 Java 最高)<br>
> <sub>表4，九款主流大模型在 MagentLess、MSWE-agent 与 MopenHands 三套多语言适配脚手架下覆盖 7 门非 Python 语言（1,632 题）及 Python Verified（500 题）的分语言解决率。<em>表4按语言分别报告解决率而未给单列宏平均；官方后续推出均衡采样的 Multi-SWE-bench-Mini（400题）与 Flash（300题）统一总榜，切勿与单语言最高分混为一谈。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](multi-swe-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/multi-swe-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · ↗ 过渡 (Transition) · `2025-04-03` |
| **核心考察** | 覆盖 Java、TS、JS、Go、Rust、C、C++ 七门非 Python 语言的 1,632 道专家核验真实仓库 Issue 任务（附 Mini/Flash 榜单与 4,723 条 RL 数据），系统暴露跨语言泛化断崖。 |
| **评测维度** | `Issue 修复与补丁` · `仓库级工程与特性` · `调试与缺陷修复` · `多语言代码工程` · `代码与研究仓库` · `执行成功` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2504.02605) · [💻 代码](https://github.com/multi-swe-bench/multi-swe-bench) · [📦 数据](https://huggingface.co/datasets/bytedance-research/Multi-SWE-Bench) · [🏆 榜单](https://multi-swe-bench.github.io/) · [📊 结构化结果 JSON](../data/results/multi-swe-bench.json) · [📚 引用 250](https://www.semanticscholar.org/paper/2b4aab99b67027083ca7269b8b3d01aa4867b3a4) |
| **相关评测** | [SWE-GPU-Bench](swe-gpu-bench.md) · [SWE-bench Multilingual](swe-bench-multilingual.md) · [GameSWE](gameswe.md) · [SWE-bench-Live](swe-bench-live.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/multi-swe-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/multi-swe-bench-light.svg" />
  <img alt="Multi-SWE-bench 主轨道成绩对比图（Mini % Resolved）" src="../assets/charts/multi-swe-bench-light.svg" width="100%" />
</picture>

<sub>Mini % Resolved · 18 条已记录结果 · 12 个骨干模型 · 已记录最佳：25.75%（MopenHands / Qwen3-Coder） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/multi-swe-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原论文全文（五阶段构建流水线、68 名专家问卷标注、表 1–8 及三套脚手架改造细节），并核验官方 GitHub 与 multi-swe-bench.github.io 实时 Mini/Flash/分语言榜单 JSON；未复现实验。

[arXiv:2504.02605v1](https://arxiv.org/html/2504.02605v1) · [Official code](https://github.com/multi-swe-bench/multi-swe-bench) · [Official Leaderboard (Mini & Flash)](https://multi-swe-bench.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Multi-SWE-bench 由 ByteDance Seed 团队推出，针对 SWE-bench 几乎完全绑定 Python 生态导致无法评估多语言工程泛化的盲区，首次构建起**覆盖七大主流编译与静态/动态类型语言的大规模人工核验 Issue 修复基准与开源 RL 社区**。

- **五阶段流水线与 68 名专家人工核验**：团队从 GitHub 500+ 星且具 CI/CD 工作流的高质量仓库筛选项目，经 PR 爬取、基于 CI 配置的 Docker 环境构建与 `Any→PASSED / FAILED→PASSED / NONE→PASSED` 三类测试跃迁验证后，由 68 名专家标注员按清晰度、测试覆盖与严重缺陷问卷逐一审核 2,456 个候选样本，最终沉淀 **1,632 道高质量非 Python 实例**（涵盖 Java、TypeScript、JavaScript、Go、Rust、C、C++），并同步开源 4,723 条 `Multi-SWE-RL` 强化学习训练数据及后续 400 题均衡子集 `Mini` 与 300 题 `Flash`。
- **揭示复杂编译与多文件补丁的真实门槛**：表 2 统计显示非 Python 任务显著重于 Python Verified——例如 TypeScript Hard 平均补丁达 806.6 行、26.5 个文件，Go Hard 达 238.6 行、6.6 个文件，而 Python Hard 仅 55.8 行、2.0 个文件。
- **相比前代基准的演化**：在 SWE-bench Verified 突破 65% 的节点，Multi-SWE-bench 与同期 SWE-bench Multilingual 共同证明了“Python 刷榜≠多语言软件工程泛化”，并将开源数据生产流水线延伸至 SWE 强化学习训练生态。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Multi-SWE-bench 的评测结果深刻揭示了**脚手架语言适配缺陷**如何与模型本身能力交织混杂：

- **三套多语言改造脚手架**：原作者将三套原生 Python 脚手架改造为 `MagentLess`（接入 Tree-sitter、以全文件内容取代骨架、省略多语言回归重排）、`MSWE-agent`（截断超长终端输出、添加 `.gitignore` 防止 C/C++ 编译产物 `.o`/`.bin` 破坏 `git apply`）与 `MopenHands`（CodeAct v2.1 适配）。
- **指标与子集区分**：除解决率外，论文还跟踪文件级定位成功率、输入/输出 token 与单题美元成本（表 7–8，TypeScript 上 MagentLess 单题输入高达 24 万 token）。由于完整 1,632 题按语言分布不均且不同模型仅提交了部分语言，横向对比应优先采用均衡的 `Mini`（400 题）或统一 `MopenHands` 的 `Flash`（300 题）轨道。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 Multi-SWE-bench-Mini 跨语言综合榜单（400 道专家核验非 Python 实例，leaderboard-mini.json）的解决率（%）与解决题数；论文表 4 分语言明细与 Flash 300 题榜单在正文对照分析。

| 系统 / 模型 | Mini 解决率（%） | 解决题数（/400） | 日期 |
|---|---|---|---|
| MopenHands + Qwen3-Coder-480B-A35B | 25.75 | 103 | 2025-07-25 |
| MopenHands + Claude 3.7 Sonnet | 18.25 | 73 | 2025-03-29 |
| MopenHands + Gemini 2.5 Pro | 18.00 | 72 | 2025-04-26 |
| MSWE-agent + Claude 3.7 Sonnet | 15.25 | 61 | 2025-03-29 |
| MopenHands + Claude 3.5 Sonnet | 12.25 | 49 | 2025-03-29 |
| MagentLess + Gemini 2.5 Pro | 12.25 | 49 | 2025-04-26 |
| MagentLess + o1 | 10.75 | 43 | 2025-03-29 |
| MagentLess + Llama-4-Maverick | 10.25 | 41 | 2025-04-26 |
| MagentLess + DeepSeek-R1 | 10.00 | 40 | 2025-03-29 |

来源：[multi-swe-bench/experiments dist/leaderboard-mini.json (400 tasks) & Paper Table 4](https://multi-swe-bench.github.io/)。

- **跨出 Python 后的断崖式暴跌（全线停留在 <26% 前沿区间）**：在原论文表 4 中，`MopenHands + Claude 3.7 Sonnet` 在 Python Verified 上解决 `52.20%`，但在七门非 Python 语言上骤降至 Java `21.88%`、Rust `15.90%`、C++ `14.73%`、C `8.59%`、Go `7.48%`、JS `5.06%` 与 TS `2.23%`。在均衡 400 题 `Mini` 实时榜单上，开源代码大模型 `MopenHands + Qwen3-Coder-480B-A35B` 以 `25.75%`（103/400）高居榜首，明显超过 `Claude 3.7 Sonnet`（`18.25%`）与 `Gemini 2.5 Pro`（`18.00%`）；在统一 `MopenHands` 的 `Flash`（300 题）榜单上同样由 `Qwen3-Coder-480B-A35B`（`25.33%`）、`Claude 4 Sonnet`（`25.00%`）与 `o3`（`23.67%`）领跑，整体仍远低于 50%。
- **单语言专项突破与代理架构敏感性**：分语言全量榜单（`leaderboard.json`）显示 2026 年专项代理已在部分系统语言取得大幅跃迁（如 `CodeArts Agent + CodeArts-GLM-5.1` 在 C 达 `53.91%`、C++ 达 `47.29%`，`CodeArts-MiniMax-M2.5` 在 Java 达 `43.75%`），但 Go（最高 `12.62%`）、Rust（最高 `15.90%`）与 JS（最高 `17.13%`）依然极难，证明跨语言生态鸿沟仍未弥合。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

Multi-SWE-bench 是目前体量最大的多语言开源 Issue 修复基准之一，但在仓库分布均衡度与榜单同步完整性上存在明显边界。

- **边界与混杂因素**：第一，部分语言的题目高度集中在极少数巨型仓库（表 1 显示 `cli/cli` 占 Go 绝大多数 397 题、`svelte` 占 JS 272 题、`material-ui` 占 TS 174 题），容易放大单个项目的构建或测试特性；第二，官方 `Mini` 与 `Flash` 榜单停留在 2025 年 7 月前后，而 2026 年新提交多分散在单个语言子榜，造成跨语言总榜滞后；第三，C/C++ 等编译型项目对 Docker 环境、编译缓存与 `git diff` 干净度高度敏感。
- **未覆盖缺口与下一坐标**：与更轻量、覆盖 42 个仓库 9 种语言且持续接入 2026 旗舰模型的 SWE-bench Multilingual 互补，并进一步指向含商业私有跨语言仓库的 SWE-bench Pro 与活水防污染的 SWE-bench-Live MultiLang。
<!-- EVIDENCE:limitations:END -->
