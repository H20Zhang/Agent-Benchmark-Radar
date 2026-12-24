# SWE-kernel-bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-14` · [原始来源](https://arxiv.org/html/2612.21630v1)<br>
> **Claude Code · Claude Opus 5 (gpu-tools) — H100 Gold-Parity %Pass (160 tasks): 58%** (H100 最高（%Cor 92%，1.13× 相对金标，$0.67/题；oneshot 38%）)；**Codex · GPT-5.6 Sol (gpu-tools) — H100 Gold-Parity %Pass (160 tasks): 44%** (H100 第二（%Cor 90%，0.88×）；表 14 A100 106 题以 63% 反超 Opus 5（48%）)<br>
> <sub>表 8，8 套代理系统在 NVIDIA H100 首发 160 项 PR 抽取 GPU 内核任务上使用 8 次 gpu-tools 工具调用的追平金标通过率 %Pass（正确且 ≥ 1.0× 金标加速比）。<em>主榜脚手架未统一（Claude Code / Codex / mini-SWE-agent，切换可致 ±10–15.6 pp 波动），且全部任务为模型抽取独立脚本。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](swe-kernel-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/swe-kernel-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-14` |
| **核心考察** | IBM Research 推出的可持续刷新 GPU 内核优化基准，从 10 个生产库 55,210 条已合并 PR 自动抽取 160 项 CUDA/Triton/CuTe 任务（中位金标加速 1.77×）；H100 带 NCU 工具评测下最强 Claude Opus 5 正确率 92% 但追平金标通过率仅 58%，且 A100 与 H100 出现跨卡排名反转。 |
| **评测维度** | `代码生成与算法` · `仓库级工程与特性` · `调试与缺陷修复` · `代码与研究仓库` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.21630v1) · [💻 代码](https://github.com/IBM/swe-kernel-bench) · [📊 结构化结果 JSON](../data/results/swe-kernel-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/78c52be6162538da5e9c6f2c7deb2e9fc8020af4) |
| **相关评测** | [Search-Engine Bench](search-engine-bench.md) · [SpaghettiCodeBench](spaghetticodebench.md) · [Spec2Repo](spec2repo.md) · [TwinEnv-Bench](twinenv-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-kernel-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-kernel-bench-light.svg" />
  <img alt="SWE-kernel-bench 主轨道成绩对比图（Gold-Parity %Pass (%)）" src="../assets/charts/swe-kernel-bench-light.svg" width="100%" />
</picture>

<sub>Gold-Parity %Pass (%) · 16 条已记录结果 · 8 个骨干模型 · 已记录最佳：58%（Claude Code (gpu-tools) / Claude Opus 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/swe-kernel-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（arXiv:2612.21630v1 全部 7 节及附录 A–D，含 10 仓库 160 题语料构成表 1、30 题外部专家保真度评审表 3、55,210 项 PR 挖掘漏斗表 4、加速比分布表 6、与 KernelBench/TritonBench 去重对比表 7、H100 主榜表 8、阈值敏感度表 9、脚手架消融表 12 与 A100/H100 跨卡反转表 14），并核验官方 GitHub 代码仓库在线可访问；未独立复现实验。

[arXiv:2612.21630v1](https://arxiv.org/html/2612.21630v1) · [Official benchmark & driver](https://github.com/IBM/swe-kernel-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

SWE-kernel-bench（IBM Research）以**生产级 GPU 内核性能工程与实卡加速优化能力**为测量对象，检验编码代理能否在仅见未优化参考实现 `source.py` 时，写出数值正确且实机性能追平或超越开源项目维护者已合并上线金标内核 `gold` 的 CUDA/Triton/CuTe 实现。

- **全自动 PR 挖掘漏斗与自包含任务抽取**：针对静态算子基准易饱和且脱离现代大模型推理栈的痛点，作者搭建了两阶段零人工干预的持续更新管线。首先从 23 个主流 GPU 开源库（表 4 共扫描 **55,210 条已合并 PR**）经规则过滤、`gpt-oss-120b` 11 类内核变更分类与 `Claude Opus 5` 审查，再将每条入选的 `kernel-generate` 或 `kernel-optimize` PR 抽取为共享调用签名的独立三元组：**未优化源码 `source`**、**维护者合入优化实现 `gold`** 与 **固定随机种子的工作负载集 `workload`**，并在目标 GPU 上执行正确性与显著加速比门控准入。首发版本收录 **160 项任务**，源自 **10 个生产库**（vLLM 56、SGLang 25、FlashInfer 24、TensorRT-LLM 14、TransformerEngine 13、Liger-Kernel 12、pytorch/ao 10 及 CuPy/JAX/cuML 6 项），覆盖注意力、MoE 路由、KV 缓存、量化与投机解码；金标涵盖 88 个 CUDA、71 个 Triton 与 1 个 CuTe 内核，中位金标加速比达 **1.77×**（几何均值 **3.19×**）。4 名外部内核专家抽检 30 题的平均保真度达 **4.42/5**（金标保真度 4.80/5）；双独立代理代码级比对显示 **98.1%** 的任务在 KernelBench 中无匹配、**70.6%** 在 TritonBench 中无匹配。
- **相比既有基准**：相比手工设计封闭算子集的 [KernelQuest](kernelquest.md) 与 KernelBench/TritonBench，以及依赖单仓构建环境的 [SWE-GPU-Bench](swe-gpu-bench.md) 与 [AscendInfraBench](ascendinfrabench.md)，SWE-kernel-bench 首次把 [SWE-rebench v2](swe-rebench-v2.md) 式的持续 PR 自动挖掘扩展至 GPU 内核优化，用真实合入的维护者金标取代弱 PyTorch 基线，并按版本不可变快照支持跨硬件迭代。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

SWE-kernel-bench 通过统一独立基准驱动与对照交互模式，分离“无实机反馈纯静态写内核”与“借助 GPU 编译/计时/Nsight Compute 剖析迭代调优”两类能力，并显式审计脚手架耦合与跨 GPU 架构迁移性。

- **双交互模式与硬件工具预算**：代理仅接收 `source.py`（隐藏 `gold` 与完整工作负载集），在 NVIDIA H100 上对比 **oneshot**（无 GPU 访问）与 **gpu-tools**（最多共享 8 次工具调用：`compile` 编译检测、`check` 误差核验、`time` 测中位延迟与相对源码加速比、`NCU` 调用 Nsight Compute 获取算力/DRAM 吞吐、占用率、寄存器/共享内存与屋顶线瓶颈）。统一评测驱动在每个工作负载上采样 10 组输入验证数值容差，仅当全部工作负载全部通过正确性后才计时，以几何平均相对金标加速比 `>= 1.0×` 定义主通过率 `%Pass`。
- **受测系统与偏差控制**：主榜在 160 题单次运行下评测 8 款模型-脚手架系统：`Claude Opus 5` 用 Claude Code、`GPT-5.6 Sol` 用 Codex，其余 6 款（`Gemini 3.1 Pro`、`Qwen3.5-397B-A17B-FP8`、`DeepSeek-V4-Pro`、`Kimi-K2.5`、`gpt-oss-120b`、`MiniMax-M2.5`）用 `mini-SWE-agent`。附录另做阈值敏感度检查（0.90×–1.10×，表 9）、脚手架对照（表 12 显示将 `Claude Opus 5` 换用 `mini-SWE-agent` 在 `gpu-tools` 下 `%Pass` 反升 +10.0 pp）、13 道公开披露 Claude 辅助 PR 的作者偏好审计（表 11 未见显著优势）及 106 题 A100 vs H100 跨卡实测（表 14）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表8（arXiv:2612.21630v1，首发全部 160 项 CUDA/Triton/CuTe GPU 内核优化任务，NVIDIA H100 单次运行，对比 oneshot 无卡与 gpu-tools 8 次 GPU/NCU 工具调用预算）：8 套当代代理系统的正确率 %Cor、追平或超越维护者金标通过率 %Pass（正确且相对金标加速比 ≥ 1.0×）、正确样本上的几何平均相对金标加速比、单题均费用、均词元与均轮次。

| 系统 | %Cor | %Pass | Gold-relative speedup | Cost ($) | Tok. | Turns |
|---|---|---|---|---|---|---|
| Claude Opus 5 (gpu-tools) | 92% | 58% | 1.13 | $0.67 | 285k | 15.4 |
| Claude Opus 5 (oneshot) | 80% | 38% | 0.90 | $0.71 | 310k | 13.7 |
| GPT-5.6 Sol (gpu-tools) | 90% | 44% | 0.88 | $0.43 | 367k | 12.5 |
| GPT-5.6 Sol (oneshot) | 81% | 34% | 0.84 | $0.19 | 54k | 4.5 |
| Gemini 3.1 Pro (gpu-tools) | 86% | 39% | 0.79 | $0.46 | 193k | 14.0 |
| Gemini 3.1 Pro (oneshot) | 78% | 26% | 0.71 | $0.53 | 230k | 11.1 |
| Kimi-K2.5 (gpu-tools) | 67% | 13% | 0.44 | $0.07 | 195k | 17.2 |
| Kimi-K2.5 (oneshot) | 39% | 8% | 0.54 | $0.05 | 90k | 7.3 |
| DeepSeek-V4-Pro (gpu-tools) | 62% | 12% | 0.52 | $0.40 | 403k | 24.2 |
| DeepSeek-V4-Pro (oneshot) | 41% | 8% | 0.50 | $0.36 | 391k | 14.7 |
| Qwen3.5 (gpu-tools) | 65% | 11% | 0.37 | $0.20 | 372k | 24.6 |
| Qwen3.5 (oneshot) | 45% | 9% | 0.42 | $0.09 | 138k | 9.1 |
| MiniMax-M2.5 (gpu-tools) | 64% | 6% | 0.33 | $0.12 | 363k | 26.1 |
| MiniMax-M2.5 (oneshot) | 36% | 2% | 0.30 | $0.06 | 157k | 11.5 |
| gpt-oss-120b (gpu-tools) | 78% | 3% | 0.26 | $0.05 | 339k | 24.8 |
| gpt-oss-120b (oneshot) | 63% | 2% | 0.19 | $0.01 | 52k | 8.3 |

结果揭示了“正确内核”与“生产级性能内核”之间的巨大鸿沟：在 H100 `gpu-tools` 模式下，最强系统 `Claude Opus 5` 的正确率高达 **92%**，但达到或超过维护者金标性能的 `%Pass` 仅为 **58%**（几何平均相对金标 1.13×）；`GPT-5.6 Sol` 与 `Gemini 3.1 Pro` 正确率亦达 90% 与 86%，`%Pass` 却分别仅 **44%** 与 **39%**；而全部 5 款开源权重模型尽管正确率可达 62%–78%，其 `%Pass` 全线跌至 **3%–13%**（相对金标仅 0.26×–0.52×）。硬件工具反馈大幅拉开领先优势（三大闭源模型 `%Pass` 提升 +10 至 +20 pp）。尤为关键的是，表 14 在 106 道兼容任务上的跨卡对比揭示了**硬件架构排名反转**：在 H100 上 `Claude Opus 5` 以 **58% 对 39%** 大幅领先 `GPT-5.6 Sol`，但在 A100 上针对性优化并评测时 `GPT-5.6 Sol` 反而以 **63% 对 48%** 反超，证明 GPU 内核代理排名不可跨代硬件外推。

[arXiv:2612.21630v1](https://arxiv.org/html/2612.21630v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

SWE-kernel-bench 借助全自动 PR 抽取管线与维护者金标把 GPU 内核基准带入持续演化的生产级赛道，但模型生成抽取代码、非对齐脚手架与工作负载覆盖度构成主要边界。

- **边界与混杂**：全部 160 项任务的源码、金标与工作负载测试脚本均由 LLM 抽取改写为独立运行文件，外部专家评审（表 3）指出工作负载覆盖与真实性得分最低（4.23/5），且脱离原仓库集成构建环境的独立算子会遗漏跨内核内存管理、流同步与框架调度开销；主榜存在显著**脚手架耦合**（`Opus 5` 用 Claude Code、`GPT-5.6 Sol` 用 Codex、其余模型用 `mini-SWE-agent`，且表 12 显示脚手架切换可带来高达 +10.0 至 +15.6 pp 的 `%Pass` 变动）；所有主榜系统每题仅跑 1 次，且 160 题历史 PR 合并截止于 2026 年 7 月，不能完全排除早期 PR 的预训练记忆风险。
- **未覆盖缺口与下一步**：首版仅纳入 `kernel-generate` 与 `kernel-optimize` 两类 PR 且主榜仅在单卡 NVIDIA H100 上跑全量评测，尚未覆盖融合、量化、分布式集合通信内核及 Blackwell B200/AMD MI300X/昇腾 NPU 等多元加速器，也未纳入更新的 `Opus 5.5`/`GPT-6` 代际模型；下一步控制应在统一脚手架下补测多卡/多架构快照、纳入其余 9 类内核变更并按时间切分最新 PR 以严防污染。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.21630v1](https://arxiv.org/html/2612.21630v1) · [GitHub](https://github.com/IBM/swe-kernel-bench)
