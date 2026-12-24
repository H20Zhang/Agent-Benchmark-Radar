# Search-Engine Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-10` · [原始来源](https://arxiv.org/html/2612.16984v1)<br>
> **Claude Code + Claude Fable 5.2 (max) — Score@1 (47 tasks): 52.7%** (唯一超 50% 配置（95% CI [46.0, 59.4]，总费用 $1,154.29）)；**Claude Code + DeepSeek-V4.1-Flash-1017 (max) — Score@1 (47 tasks, open-weight best): 27.6%** (开源权重第一（仅 $16.61；全部 8 款开源模型均低于 30%）)<br>
> <sub>表 1，14 套最高推理努力编码代理配置在全部 47 项 Search-Engine Bench 任务（24 CPU + 23 单卡 A100-40GB）私有保留查询门控下的宏平均 Score@1 (%)。<em>单次 Score@1 评测且 GPT 系列用 Codex、其余用 Claude Code 存在脚手架耦合；GLM 5.3 文本端点在 5 项图像任务返回 HTTP 400 计零。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](search-engine-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/search-engine-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-10` |
| **核心考察** | 基于 Harbor 容器框架评测编码代理自主构建与优化全栈搜索引擎的能力，涵盖 47 项真实任务（31 项核心检索管线、8 项模型训练、8 项 RAG；24 CPU + 23 单卡 GPU），严格隔离公开验证集开发与私有保留查询上的延迟/内存/合规门控评测。 |
| **评测维度** | `代码生成与算法` · `仓库级工程与特性` · `终端与系统运维` · `架构重构与审查` · `代码与研究仓库` · `检索质量` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.16984v1) · [💻 代码](https://github.com/VectorSpaceLab/Search-Engine-Bench) · [🏆 榜单](https://search-engine-bench.github.io/leaderboard/) · [📊 结构化结果 JSON](../data/results/search-engine-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/a668733fa3c39325996baf37ab3c5f2131fea636) |
| **相关评测** | [SpaghettiCodeBench](spaghetticodebench.md) · [Spec2Repo](spec2repo.md) · [AscendInfraBench](ascendinfrabench.md) · [NL2Repo-Pro](nl2repo-pro.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/search-engine-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/search-engine-bench-light.svg" />
  <img alt="Search-Engine Bench 主轨道成绩对比图（Score@1 (%)）" src="../assets/charts/search-engine-bench-light.svg" width="100%" />
</picture>

<sub>Score@1 (%) · 14 条已记录结果 · 14 个骨干模型 · 已记录最佳：52.7%（Claude Code / Claude Fable 5.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/search-engine-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（arXiv:2612.16984v1 全部 6 节及附录 A 任务清单，含三阶段构造、47 项任务构成与两阶段隔离门控协议、14 配置主表 1、658 次试验失效归因表 2、人工参考对比表 3 及四大轨迹瓶颈 B1–B4），并核验官方 GitHub 仓库与在线实时榜单可访问；未独立复现实验。

[arXiv:2612.16984v1](https://arxiv.org/html/2612.16984v1) · [Official code & toolkit](https://github.com/VectorSpaceLab/Search-Engine-Bench) · [Official live leaderboard](https://search-engine-bench.github.io/leaderboard/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

Search-Engine Bench 以**编码代理自主构建与联合优化端到端搜索引擎系统（Autonomous Search-Engine Engineering）**为测量对象，超越静态问答评测与二值单元测试，要求代理在容器化真实硬件与严格资源边界下交付可重建、可泛化到私有未见查询的搜索系统。

- **测量对象与任务构造**：基准基于 Harbor 框架构建 47 项真实工程任务（37 项从零构建、10 项基于工作基线改进），横跨现代搜索栈三大阶段——**核心检索管线（31 项）**（如 `rust-bm25-search` 在 884 万段落上零依赖实现 Rust BM25、`filtered-ann-retrieval` 在千万向量上满足 15ms 过滤精确召回、`memory-constrained-dense-retrieval` 在 512 MiB 内存下检索 150 万向量）、**搜索模型训练（8 项）**（如 LoRA 适配指令嵌入器、离线代码重排微调）与**RAG 系统构建（8 项）**；覆盖文本、长文档、多模态、结构化（图谱/表/公式/分子）、源码与原始向量六类数据，以及生物医学、法律、金融、古汉语与高棉语等九大垂直域。任务来自一线生产痛点与顶会论文，经三位领域评审去重筛选、确定性/反作弊验证器校验与两轮编码代理试跑审计后定稿。
- **相比既有基准**：相比仅检二值功能测试的 [SWE-bench](swe-bench.md)、[Terminal-Bench](terminal-bench.md) 与 [NL2Repo-Pro](nl2repo-pro.md)，以及单点算子优化基准 [SWE-GPU-Bench](swe-gpu-bench.md) 或静态评测预计算排序的传统 IR/RAG 基准（如 BEIR、BRIGHT），Search-Engine Bench 将连续检索质量与严格延迟/内存/存储上限、私有保留查询泛化以及合规审计统一纳入自主系统编码循环。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Search-Engine Bench 采用两阶段隔离容器协议，把公开验证迭代与私有保留查询评测物理分离，并同时做确定性门控与轨迹合规审计。

- **两阶段隔离与硬件配额**：Stage 1（开发阶段）为每个任务提供 1–6 小时壁钟预算、固定语料与小型公开验证集，通过每容器出口网关禁止公网访问（21 项完全离线，26 项仅白名单放行指定 OpenRouter/Jina 推理端点）；全部 23 项 GPU 任务统一在单张 NVIDIA A100-SXM4 40GB 上运行。Stage 2（验证阶段）仅导出声明的交付产物，在全新容器中重建并在私有保留查询上执行严格超时与内存限制评测（延迟敏感任务取 5 次测速中位数，LLM 判分任务取 3 次独立评判均值）。
- **门控计分与配置**：单题得分 `Score@1_i = 1[valid] · 1[compliant] · g_i`，任一构建错误、超限或合规审计失败（如硬编码标签、越权 API 调用、篡改冻结权重）均直接记零；总分为 47 题无权均值（0–100），并经 5 种尺度无关聚合方式核验排序稳健性（Spearman ρ ∈ [0.9604, 0.9912]）。14 套配置涵盖 6 款闭源与 8 款开源权重模型（全最高推理努力，4 款 GPT 搭 `Codex CLI`，其余 10 款搭 `Claude Code`，共 658 次运行），报告 10,000 次 Bootstrap 95% CI 与配对置换检验。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表1（arXiv:2612.16984v1，47 项容器化搜索系统构建与优化任务，24 CPU + 23 单卡 NVIDIA A100-SXM4 40GB，1–6 小时开发预算，全部最高推理努力单次 Score@1）：14 套编码代理配置（6 闭源、8 开源权重；GPT 用 Codex、其余用 Claude Code）的宏平均 Score@1 (%)、95% Bootstrap 置信区间、均步数、均耗时、总 Token 与总 API 费用。

| 配置 / 模型 | 脚手架 | Score@1 (%) | 95% CI | 均步数 | 均耗时 (min) | 总词元 (M) | 费用 ($) |
|---|---|---|---|---|---|---|---|
| Claude Fable 5.2 (max) | Claude Code | 52.7 | [46.0, 59.4] | 143.8 | 152.8 | 754.1 | $1,154.29 |
| Claude Opus 5.5 (max) | Claude Code | 48.4 | [40.3, 56.5] | 110.0 | 109.8 | 912.8 | $498.74 |
| GPT-6.1 Sol (max) | Codex | 46.4 | [39.6, 53.2] | 168.0 | 103.4 | 939.0 | $250.79 |
| GPT-6 Astra (max) | Codex | 45.9 | [39.3, 52.4] | 128.9 | 103.4 | 700.9 | $1,339.08 |
| GPT-6.1 Terra (max) | Codex | 42.5 | [36.6, 48.4] | 262.9 | 92.9 | 2248.8 | $232.30 |
| DeepSeek-V4.1-Flash-1017 (max) | Claude Code | 27.6 | [20.8, 34.6] | 203.6 | 110.2 | 874.7 | $16.61 |
| Kimi K3.1 Pro (max) | Claude Code | 26.6 | [20.5, 33.2] | 183.5 | 98.5 | 786.9 | $240.61 |
| Kimi K3 (max) | Claude Code | 25.4 | [19.3, 32.0] | 116.4 | 133.0 | 435.2 | $290.18 |
| Step 5 Preview (max) | Claude Code | 19.5 | [14.0, 25.7] | 192.4 | 132.8 | 800.6 | $119.11 |
| MiMo-V2.6-Pro (max) | Claude Code | 18.6 | [13.3, 24.6] | 132.4 | 135.4 | 565.3 | $17.12 |
| GLM-5.3 (max) | Claude Code | 18.4 | [12.5, 24.8] | 140.1 | 127.0 | 580.3 | $191.41 |
| GLM-5.3-Flash (max) | Claude Code | 16.4 | [11.3, 22.2] | 160.3 | 139.4 | 663.2 | $24.80 |
| MiMo-V2.6-Flash (max) | Claude Code | 15.3 | [10.2, 20.9] | 116.5 | 152.8 | 474.1 | $6.00 |
| GPT-6 Luna (max) | Codex | 13.1 | [8.6, 18.6] | 143.0 | 86.9 | 817.2 | $13.78 |

14 套配置呈现出明显的闭源/开源三层分化：`Claude Fable 5.2 + Claude Code` 以 **52.7% Score@1** 成为唯一突破 50% 的配置，其次为 `Claude Opus 5.5`（48.4%）、`GPT-6.1 Sol`（46.4%）、`GPT-6 Astra`（45.9%）与 `GPT-6.1 Terra`（42.5%），第一梯队在全部 45 组配对检验上显著领先其余模型（p < 0.001）；全部 8 款开源权重模型均低于 30%，由 `DeepSeek-V4.1-Flash-1017`（27.6%，总花费仅 **$16.61**，位于成本-得分帕累托前沿）领跑，其后为 `Kimi K3.1 Pro`（26.6%）与 `Kimi K3`（25.4%）。阶段与目标分解显示：在标准化**模型训练**上开源模型几乎追平闭源（`Kimi K3` 41.9% 逼近 `Opus 5.5` 43.0%），但在**质量门控效率任务**与**向量检索底层优化**上分化悬殊（效率门控上 `Opus 5.5` 91.9% / `Fable 5.2` 90.5% 对比 `GPT-6.1 Sol` 52.7% 与开源最高 31.2%）。表 2 显示 658 次运行中虽有 82.2% 产出正分可运行解，仅 21.4% 达到 50 分且 2.3% 获满分；117 次零分中过半栽在未达质量门槛（32.5%）或超时超内存（23.1%）。三裁判轨迹诊断进一步定位出四大瓶颈：未对齐任务指标（B1）、顾质失速或顾速失质（B2）、忽略或误用验证反馈（B3，高达 25.5%–63.8% 轨迹残留已知缺陷）以及对小型公开验证集过拟合（B4，波及 40.4%–66.0% 运行）。

[arXiv:2612.16984v1](https://arxiv.org/html/2612.16984v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

Search-Engine Bench 以开源 Harbor 工具链、实时榜单与完整轨迹归档建立了高难度的搜索系统编码坐标，但单次运行、脚手架耦合与端点差异仍需审慎解读。

- **边界与混杂**：受单轮 658 次长时运行与最高超 $1,300 单模型成本限制，全部 14 套配置仅报告单次 `Score@1`（梯队内 1–4 分差距不具统计显著性）；GPT 系列运行于 `Codex CLI` 而 Claude 及全部开源模型运行于 `Claude Code`，未做交叉脚手架解耦；`GLM-5.3` 文本端点在 5 项图像任务因 HTTP 400 计零，而 `Fable 5.2`/`Opus 5.5` 在 `constrained-molecular-search` 上因安全拒答回退至 `Claude Opus 5`；47 题混合了原始质量分、相对基线增益与门控效率三类量纲（虽已通过 5 种尺度无关聚合核验排名）。
- **未覆盖缺口与下一步**：全部 23 项 GPU 任务限定在单卡 A100 环境，尚未覆盖分布式分片索引、高并发多节点在线流量与增量动态更新运维；下一步控制应补充同模型跨脚手架对照、核心任务多随机种子方差评估以及多卡分布式检索集群轨道。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.16984v1](https://arxiv.org/html/2612.16984v1) · [GitHub](https://github.com/VectorSpaceLab/Search-Engine-Bench) · [Leaderboard](https://search-engine-bench.github.io/leaderboard/)
