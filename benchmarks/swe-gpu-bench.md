# SWE-GPU-Bench 深度笔记

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-30` · [原始来源](https://arxiv.org/html/2611.41278v1)<br>
> **Codex CLI + GPT-6 Astra — Agent Test Pass@1: 58.3%** (Patch 100.0%，Compile 100.0%（GPT-6.1 Sol 58.0%，GPT-5.6 Sol 56.7%）)；**OpenCode + DeepSeek-V4.1-Flash — Agent Test Pass@1: 55.3%** (开源权重最高（Compile 100.0%，较单轮 Oracle 24.3% 跃升 +31.0 pp）)<br>
> <sub>表 2，13 款 Agent 配置在 30 个真实 GPU 仓库（单卡 A100/H100 预配置容器、pass@1）上的 Patch / Compile / Test (%) 解决率。<em>GPT 与开源模型分属 Codex CLI 与 OpenCode 脚手架、早期下线模型分母略有差异，且 Agent 轨道缺少 Claude 与 Gemini 对照。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-gpu-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-gpu-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | 面向真实 GPU 软件栈（CUTLASS、CCCL、FlashInfer、Triton、TensorFlow 等 30 仓库）的 417 项多语言仓库级维护与 Perf-Replay 性能加速基准，在真卡 A100/H100 容器上揭示编译 100% 而测试解决最高 58.3% 的新瓶颈。 |
| **评测维度** | `Issue 修复与补丁` · `仓库级工程与特性` · `调试与缺陷修复` · `多语言代码工程` · `代码与研究仓库` · `执行成功` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.41278v1) · [💻 代码](https://github.com/chenfengshijie/SWE-GPU-Bench) · [📦 数据](https://huggingface.co/datasets/Froze/SWE-GPU-Bench) · [📊 结构化结果 JSON](../data/results/swe-gpu-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/f0d44ea21c5e71bf0393a653f9f800a15263da55) |
| **相关评测** | [Multi-SWE-bench](multi-swe-bench.md) · [SWE-bench Multilingual](swe-bench-multilingual.md) · [GameSWE](gameswe.md) · [SWE-bench-Live](swe-bench-live.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-gpu-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-gpu-bench-light.svg" />
  <img alt="SWE-GPU-Bench 主轨道成绩对比图（Test (%)）" src="../assets/charts/swe-gpu-bench-light.svg" width="100%" />
</picture>

<sub>Test (%) · 23 条已记录结果 · 16 个骨干模型 · 已记录最佳：58.3%（Codex CLI / GPT-6 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-gpu-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## 证据边界与阅读记录

<!-- EVIDENCE:reading:START -->
- 阅读状态：已阅读原文完整 HTML 全文（arXiv:2611.41278v1 摘要、30 个真实 GPU 开源仓库 417 项任务——含 378 通用集与 39 Perf-Replay 性能加速集——五阶段构建与洁净容器验证流水线、表 2 Agent 与 Oracle 双设定 18 款模型完整结果、表 3 Perf-Replay 加速实测、表 9 运行耗时与 Token 开销、表 10 按任务类型/文件数/语言数拆解及第 6 节与附录 B.1 局限），并核验官方 GitHub 与 HuggingFace 数据集在线可访问；未复现实验。
- 核验来源：
  - 原文全文（`arXiv:2611.41278v1`）：[arXiv HTML](https://arxiv.org/html/2611.41278v1) / [arXiv Abstract](https://arxiv.org/abs/2611.41278v1)
  - 官方代码与容器流水线（`Official code`）：[GitHub chenfengshijie/SWE-GPU-Bench](https://github.com/chenfengshijie/SWE-GPU-Bench)
  - 官方数据集（`Official dataset`）：[HuggingFace Froze/SWE-GPU-Bench](https://huggingface.co/datasets/Froze/SWE-GPU-Bench)
<!-- EVIDENCE:reading:END -->

## 它到底测什么与为何重要

<!-- EVIDENCE:method:START -->
SWE-GPU-Bench（2026-11-30 发布）首次将真实 GPU 基础设施软件工程完整拉入仓库级 SWE 评测。相比此前只测孤立算子/内核生成的前身 GPU 编码基准（KernelBench、TritonBench、FlashInfer-Bench），以及只跑在 CPU 环境下的通用仓库基准（[SWE-bench](swe-bench.md)、[SWE-bench-Live](swe-bench-live.md)、GSO），现实中的 GPU 工程修改往往同时跨越 CUDA 内核、C++ 主机启动逻辑、Python 绑定、CMake/Bazel 构建文件与硬件测试。SWE-GPU-Bench 的核心变化包括：
1. **30 个主力 GPU 基础设施仓库、417 项真实合并 PR**：涵盖 CUTLASS、CCCL、FlashInfer、Triton、TVM、TensorFlow 等底层栈，包含 **378 项通用维护任务**与 **39 项 Perf-Replay 性能加速任务**（399 个唯一 PR，18 项共享）。超过四分之一任务修改 >4 个文件（平均 3.7 文件、178.6 行），过半数任务横跨 ≥2 种编程语言。
2. **真卡编译与三阶段门禁（Patch → Compile → Test）**：每项任务在 NVIDIA A100/H100 对应架构容器内完成构建与原生 PR 测试，并在 `Perf-Replay` 子集上叠加**正确性门控后的真实 GPU 性能加速比测量**，直击“改快了但算错”或“过编译但算子语义错误”的工程瓶颈。
3. **单轮 Oracle 文件直给 vs 多轮交互 Agent 受控对照**：同一批任务上对比“直接给出全部修改文件但无编译器反馈”的 Oracle 设定与交互式 Agent 设定，定量揭示编译器与 GPU 测试反馈的价值。
<!-- EVIDENCE:method:END -->

## 评测协议与公平比较控制

<!-- EVIDENCE:setup:START -->
- **五阶段构建与洁净验证**：规则筛选（必须同时修改测试文件与 GPU/CUDA/C++/构建文件）→ LLM 过滤器（GPT-5.2 分类并筛查可复现性）→ 编码智能体合成安装与测试命令 → 无智能体洁净容器 `fail-to-pass` 重放验证 → 人工复核。评估前移除全部后续 Git 历史，并强制回滚候选补丁对测试文件的任何篡改。
- **双设定评测与脚手架分工**：Oracle 设定提供问题描述、README 与金补丁修改的全部非测试源码，单轮输出搜索替换补丁；Agent 设定在预配置容器内单次 `pass@1` 自主探索、编译与自测——GPT 家族运行于 `Codex CLI`，其余开源模型运行于 `OpenCode`。单任务平均耗时 20.81 分钟（其中容器编译与测试评分占 ~4.3 分钟），Agent 消耗约 3.02M 总 Token（是单轮 Oracle 46.9K Token 的 **~64×**）。
<!-- EVIDENCE:setup:END -->

## 关键实证结果

<!-- EVIDENCE:result-1:START -->
- 数据来源：[arXiv:2611.41278v1](https://arxiv.org/html/2611.41278v1)，表 2（Agent 与 Oracle 双设定 18 款模型主结果）、表 3（39 题 Perf-Replay 性能加速）、表 9（耗时与 Token 成本）与表 10（任务类型/文件数/语言数拆解）。
- 实验条件：表2（arXiv:2611.41278v1，30 个真实 GPU 仓库 417 项维护任务在单卡 NVIDIA A100/H100 预配置容器下的 pass@1 Agent 设定；GPT 家族使用 Codex CLI，其余开源模型使用 OpenCode；注：近期前沿模型跑满修订后全量通用集，早期已下线接口模型按附录 B.1 统计有效保留子集）：13 款 Agent 配置的补丁生成率 Patch (%)、GPU 编译通过率 Compile (%) 与功能测试解决率 Test (%)。

| 智能体 + 模型 | Patch (%) | Compile (%) | Test (%) |
| --- | ---: | ---: | ---: |
| `Codex CLI + GPT-6 Astra` | 100.0% | 100.0% | 58.3% |
| `Codex CLI + GPT-6.1 Sol` | 100.0% | 100.0% | 58.0% |
| `Codex CLI + GPT-5.6 Sol` | 98.0% | 98.0% | 56.7% |
| `OpenCode + DeepSeek-V4.1-Flash` | 100.0% | 100.0% | 55.3% |
| `Codex CLI + GPT-5.5` | 100.0% | 95.2% | 48.9% |
| `OpenCode + DeepSeek-V4-Pro` | 94.0% | 94.0% | 43.3% |
| `Codex CLI + GPT-5-Codex` | 85.0% | 47.0% | 33.0% |
| `Codex CLI + GPT-5.1-Codex` | 74.7% | 57.8% | 33.0% |
| `Codex CLI + GPT-5 mini` | 87.8% | 56.7% | 30.0% |
| `OpenCode + DeepSeek-V3.1` | 85.1% | 58.5% | 29.0% |
| `OpenCode + Kimi K2.5` | 85.0% | 53.0% | 27.0% |
| `OpenCode + DeepSeek-V3.2` | 86.7% | 56.1% | 26.5% |
| `OpenCode + DeepSeek-V4-Flash` | 88.2% | 88.2% | 26.3% |

核心实证发现：
1. **编译壁垒已被 2026 年底前沿模型攻破，瓶颈全面转移至 GPU 功能测试（最高 58.3%）**：早期模型在异构 CUDA/CMake 构建面前大量失败（Agent 编译率仅 47.0%–58.5%），但最新一代 `GPT-6 Astra`、`GPT-6.1 Sol` 与 `DeepSeek-V4.1-Flash` 均实现 **100.0% Patch 与 100.0% Compile**；然而测试解决率最高仍停留在 **58.3%（GPT-6 Astra）**、**58.0%（GPT-6.1 Sol）**、**56.7%（GPT-5.6 Sol）** 与 **55.3%（DeepSeek-V4.1-Flash，距第一仅 3 pp）**。
2. **交互式编译/测试反馈对开源模型带来翻倍以上跃升**：即便 Oracle 设定直接奉上金补丁修改的文件，所有模型在交互式 Agent 下仍大幅反超 Oracle——`DeepSeek-V4.1-Flash` 从 **24.3% 飙升至 55.3%**（+31.0 pp），`DeepSeek-V4-Pro` 从 **21.4% 升至 43.3%**，`GPT-6 Astra` 从 **49.2% 升至 58.3%**。
3. **Perf-Replay 正确性门控加速依然极其惨淡**：在 39 项真实性能 PR 子集上（表 3，金补丁平均加速 6.4%），参评的 4 套早期模型仅通过 **1–3/39 题**功能测试（`GPT-5.1-Codex` 3/39、加速 3.3%；`Kimi K2.5` 2/39、3.3%），案例分析显示模型虽能写对功能，却常在计时循环内引入隐式设备—主机同步或缺少缓存行对齐。
<!-- EVIDENCE:result-1:END -->

## 结论边界、混杂因素与未来缺口

<!-- EVIDENCE:limitations:START -->
- **分数边界与不能证明什么**：SWE-GPU-Bench 评估前已预执行环境安装命令 `S`，因此分数衡量的是“预配好 CUDA 工具链后的多语言代码维护能力”，**不能**证明智能体能从零配置异构 GPU 驱动与依赖环境；此外 `Perf-Replay` 仅 39 题且指标异构，无法单独构成跨模型加速比排名。
- **主要混杂因素**：(1) **版本修订期分母不完全一致**（附录 B.1 明确披露）——`GPT-5.6-Sol` 及后续前沿模型（`GPT-6-Astra`、`GPT-6.1-Sol`、`DeepSeek-V4.1-Flash`、`DeepSeek-V4-Pro`）跑满修订后的完整通用集，而部分已下线早期 API 模型按修订后保留有效子集计算比例；(2) **脚手架不对称**——GPT 家族用 `Codex CLI` 而非 GPT 模型用 `OpenCode`，且缺少 `Claude Opus 5 / 5.5` 与 `Gemini 3/4` 的 Agent 评测；(3) 硬件锁定 NVIDIA A100/H100，未验证 Blackwell 或 AMD ROCm/Ascend；(4) 历史合并 PR 存在一定预训练暴露风险，且单次 `pass@1` 未测方差。
- **还没有覆盖与下一步控制**：下一步需要在完全统一的开源脚手架与冻结全量分母上补测 `Claude Opus 5.5`、`GPT-6.2`、`Gemini 4` 与 `GLM-5.3`，扩充 2026 年截断后的新 PR 与 Perf-Replay 规模，并引入多架构 GPU 及从零环境配置轨道。
<!-- EVIDENCE:limitations:END -->
