# DevOps-Gym 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-01-27` · [原始来源](https://arxiv.org/html/2601.20882v1)<br>
> **Claude Code + Claude-4-Sonnet — Issue Resolving (310 tasks): 23.87%** (与 OpenHands + Claude-4-Sonnet 并列最高)；**Claude Code + Claude-4-Sonnet — Build & Config / Monitoring / Test Gen: 51.85% / 20.56% / 13.87%** (18 题四阶段端到端流水线所有系统均为 0%)<br>
> <sub>表 1，30+ Java/Go 仓库四阶段 DevOps 任务（Build & Config 54 题、Monitoring 34 题、Issue Resolving 310 题、Test Generation 310 题）通过率（%）。<em>基线评测截止于 2025 年模型（尚未测 2026 推理旗舰），且 Build & Config（54 题）与 Monitoring（34 题）样本量远小于后两阶段。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](devops-gym.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/devops-gym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-01-27` |
| **核心考察** | 覆盖构建配置、运行时监控、Java/Go Issue 修复、测试生成与端到端四阶段流水线的容器化 DevOps 智能体基准（708+ 任务，30+ 真实仓库）。 |
| **评测维度** | `Issue 修复与补丁` · `终端与系统运维` · `多语言代码工程` · `测试生成与验证` · `代码与研究仓库` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2601.20882v1) · [💻 代码](https://github.com/ucsb-mlsec/DevOps-Gym) · [🌐 项目](https://devops-gym.com/) · [📊 结构化结果 JSON](../data/results/devops-gym.json) · [📚 引用 16](https://www.semanticscholar.org/paper/b11371be8ac0cc4afac9ea95b0a071d37e9f7e87) |
| **相关评测** | [PatchBench](patchbench.md) · [SWE-bench Multilingual](swe-bench-multilingual.md) · [MergeReady-Bench](mergeready-bench.md) · [SWE-bench-Live](swe-bench-live.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/devops-gym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/devops-gym-light.svg" />
  <img alt="DevOps-Gym 主轨道成绩对比图（Issue Resolving Rate (%)）" src="../assets/charts/devops-gym-light.svg" width="100%" />
</picture>

<sub>Issue Resolving Rate (%) · 32 条已记录结果 · 5 个骨干模型 · 已记录最佳：23.87%（Claude Code / Claude Sonnet 4） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/devops-gym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（摘要、方法、四阶段 DevOps 任务构建与去污染流程、30+ Java/Go 仓库 Docker 评测环境、表 1 主结果与表 2 五轮稳定性实验、端到端流水线结果、失效分析及局限讨论），并核验官方 GitHub 仓库与项目主页在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2601.20882v1`）：[arXiv HTML](https://arxiv.org/html/2601.20882v1) / [arXiv Abstract](https://arxiv.org/abs/2601.20882v1)
  - 官方协议与容器评测代码（`Official code`）：[GitHub ucbs-mlsec/DevOps-Gym](https://github.com/ucsb-mlsec/DevOps-Gym)
  - 官方项目主页（`Project page`）：[devops-gym.com](https://devops-gym.com/)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
DevOps-Gym 的测量对象不再局限于单次补丁生成或静态代码修复，而是把软件工程智能体放进**覆盖构建配置、运行时监控诊断、Issue 修复、测试生成以及四阶段串联端到端流水线**的真实 DevOps 生命周期中。相比 SWE-bench 等以 Python 单阶段 issue 修复为核心的前身评测，DevOps-Gym 补上了两类长期空白的运维工程能力：一是 `Build & Config`（定位编译失败、依赖版本冲突、CI/构建脚本配置并恢复全量构建），二是 `Monitoring`（在真实运行的 Java/Go 服务中结合指标、日志与动态故障信号定位性能退化或运行时异常）；同时还在 Java 与 Go 两类编译型企业生态中重构了 `Issue Resolving`（310 题）与 `Test Generation`（310 题），并设计了 18 个要求在同一仓库连续完成全部四阶段的端到端任务。

数据构建采用半自动化流水线加专家人工复核：从 30 余个成熟 Java（Maven/Gradle）与 Go 开源仓库提取真实 commit、构建异常、回归测试与运行故障，并通过剥离 Git 历史、清理构建残留与去污染校验防止智能体通过 `git log` 直接窃取答案。所有任务封装为统一 Docker 容器与 Terminal-Bench 兼容接口，确保智能体必须通过真实终端工具链（编译器、测试框架、性能剖析与监控工具）完成动态诊断与验证。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **评测规模与语言生态**：正文表 1 汇总 708 个独立子任务（Build & Config 54 题、Monitoring 34 题、Issue Resolving 310 题、Test Generation 310 题，外加 18 题跨四阶段端到端任务；附录表 5 列出 48/30/310/310 的明细快照），横跨 30+ 个真实 Java 与 Go 仓库，全部运行在独立隔离的 Docker 沙箱中。
- **统一执行验证器**：全部采用可执行确定性验证（构建与测试套件退出码、故障检测/恢复断言、Fail-to-Pass 与 Pass-to-Pass 测试回归），剥离历史提交记录以防泄露。
- **跨框架与模型对照**：论文在固定模型 `Claude-4-Sonnet` 下横评 4 套智能体框架（`Claude Code`、`OpenHands`、`mini-SWE-Agent`、`Aider`），同时在固定框架 `OpenHands` 下横评 5 款模型（`Claude-4-Sonnet`、`o4-mini`、`Qwen3-Coder-30B`、`Gemini-2.5-Pro`、`DeepSeek-V3.1`），并额外在 50 题子集上执行 5 轮独立采样（表 2）以量化随机波动与 `Pass@5`。
- **结构化结果轨道划分**：`data/results/devops-gym.json` 以样本量最大且最具代表性的 `Issue Resolving (310 tasks)` 为主轨道，同时将 `Build & Config (54)`、`Monitoring (34)` 与 `Test Generation (310)` 分别置入独立辅助轨道，避免把不同样本量与难度的阶段混池平均。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2601.20882v1](https://arxiv.org/html/2601.20882v1)，表 1（Section 4.2 Results）与表 2（Section 4.3 Stability）。
- 实验条件：表1（arXiv:2601.20882v1，Java 与 Go 30+ 真实仓库容器化 Terminal-Bench 格式评测）：8 组主流智能体与模型配置在 Build & Config（54 题）、Monitoring（34 题）、Issue Resolving（310 题）与 Test Generation（310 题）四个 DevOps 阶段的独立任务通过率（%）。

| 智能体 + 模型 | Build & Config (%) | Monitoring (%) | Issue Resolving (%) | Test Generation (%) |
| --- | ---: | ---: | ---: | ---: |
| `Claude Code + Claude-4-Sonnet` | 51.85% | 20.56% | 23.87% | 13.87% |
| `OpenHands + Claude-4-Sonnet` | 42.59% | 14.70% | 23.87% | 11.61% |
| `OpenHands + o4-mini` | 24.07% | 8.82% | 10.32% | 8.70% |
| `OpenHands + Qwen3-Coder-30B` | 20.37% | 5.89% | 13.22% | 6.13% |
| `OpenHands + Gemini-2.5-Pro` | 16.66% | 11.76% | 10.96% | 2.90% |
| `OpenHands + DeepSeek-V3.1` | 11.11% | 0.00% | 14.20% | 3.22% |
| `mini-SWE-Agent + Claude-4-Sonnet` | 29.62% | 2.91% | 5.16% | 0.98% |
| `Aider + Claude-4-Sonnet` | 5.55% | 0.00% | 9.67% | 2.25% |

核心实证信号如下：
1. **全阶段未饱和且监控/测试生成极低**：即便是全表最强的 `Claude Code + Claude-4-Sonnet`，在 `Build & Config` 上仅达 **51.85%**，而在 `Issue Resolving`（**23.87%**）、`Monitoring`（**20.56%**）与 `Test Generation`（**13.87%**）均处于前沿未饱和区；更关键的是，**18 题四阶段端到端流水线任务上所有 8 组系统全部为 0%**，说明单阶段能力尚无法串联为完整 DevOps 交付。
2. **脚手架影响与模型同等剧烈**：同样使用 `Claude-4-Sonnet`，`Claude Code` 在 `Build & Config` 与 `Monitoring` 上分别拿到 51.85% / 20.56%，而 `Aider` 仅得 5.55% / 0.00%，`mini-SWE-Agent` 为 29.62% / 2.91%，凸显长程终端交互与环境探索能力对 DevOps 任务的决定性作用。
3. **跨轮次稳定性**：表 2 显示在 50 题稳定性子集上 5 轮运行的均值为 `Claude Code + Claude-4-Sonnet` 18.80%（STD 2.40，Pass@5 26.00%）和 `OpenHands + o4-mini` 16.80%（STD 2.04，Pass@5 20.00%）。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：DevOps-Gym 分数仅证明受测智能体在单机 Docker 容器化的 Java/Go 开源仓库与离线复现监控场景下的命令行修复能力，**不能**外推至多节点 Kubernetes 生产集群调度、分布式链路追踪或云基础设施 IaC（Terraform/Helm）变更。
- **主要混杂因素**：(1) 评测模型截止于 2025 年中后期代表型号（Claude-4-Sonnet、o4-mini、Gemini-2.5-Pro、DeepSeek-V3.1、Qwen3-Coder-30B），尚未纳入 2026 年新一代前沿推理模型；(2) `Build & Config`（54 题）与 `Monitoring`（34 题）样本量远小于 `Issue Resolving` / `Test Generation`（各 310 题），且正文与附录表 5 对前两阶段的题目计数存在轻微出入（54/34 vs 48/30）；(3) 仓库均来自公开 GitHub 开源项目，虽已剥离 Git 历史仍存在部分预训练记忆残余。
- **还没有覆盖与下一步控制**：下一步应补齐 2026 前沿推理模型基线、扩展至多节点云原生与 CI/CD 部署编排（可与 [SREGym](sregym.md) 及 [Terminal-Bench 2.1](terminal-bench-2-1.md) 联合对读），并为端到端流水线提供分阶段密集得分以打破全零天花板。
<!-- EVIDENCE:limitations:END -->
