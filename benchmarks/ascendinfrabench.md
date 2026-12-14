# AscendInfraBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-02` · [原始来源](https://arxiv.org/html/2612.03065v1)<br>
> **Codex + GPT-6 Astra (max) — Task GM Speedup / Valid (24 tasks): 1.63× (24/24)** (唯一全有效交付（RL 3.74×、Open Build 2.38×、Common-9 1.24×）)；**Codex + GPT-5.6 Sol (max) — Task GM Speedup / Valid (24 tasks): 1.39× (23/24)** (预训练阶段最佳（1.45×；Claude Fable 5.1 22/24 达 1.37×）)<br>
> <sub>表 2 及官方结果页，9 款编码代理在 24 项昇腾 910B NPU 任务（每题 2 小时、三关独立验证）上的有效交付数 Valid (/24) 与任务几何平均加速比 Task GM (×)。<em>Task GM 仅在各代理自身有效任务子集上计算（需结合 Valid/24 与 Common-9 GM 判读），限定 1–4 张昇腾 910B NPU 且评测脚手架尚待内部开源审批。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ascendinfrabench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ascendinfrabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-02` |
| **核心考察** | 面向昇腾 910B NPU 全生命周期 LLM 基础设施工程的 24 项实机任务，覆盖预训练（6）、RL 训练（5）与推理服务（13）三阶段及实现优化、联合优化、模型适配与开放从零构建四域，经数值/状态恢复校验、4 轮配对硬件测速与匿名源码审查三关验证。 |
| **评测维度** | `仓库级工程与特性` · `终端与系统运维` · `调试与缺陷修复` · `架构重构与审查` · `代码与研究仓库` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.03065v1) · [🌐 项目](https://ascendinfrabench.github.io/) · [📊 结构化结果 JSON](../data/results/ascendinfrabench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/5c9b9ffe42dda630f0ae2b11b810d8efe3ae5fbf) |
| **相关评测** | [Search-Engine Bench](search-engine-bench.md) · [RepoClean](repoclean.md) · [SWE-Lancer](swe-lancer.md) · [GoodCodeBench](goodcodebench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ascendinfrabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ascendinfrabench-light.svg" />
  <img alt="AscendInfraBench 主轨道成绩对比图（Task GM Speedup (×)）" src="../assets/charts/ascendinfrabench-light.svg" width="100%" />
</picture>

<sub>Task GM Speedup (×) · 18 条已记录结果 · 9 个骨干模型 · 已记录最佳：1.63 ×（Codex / GPT-6 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ascendinfrabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（arXiv:2612.03065v1 全部 5 节、局限与复现声明及附录 A 任务清单，含跨基准覆盖表 1、9 代理 216 次运行主表 2、随机配置搜索对照表 3、PPO 阶段剖面表 4 与 54 次重复性实验），并核验官方结果站点 ascendinfrabench.github.io 完整表 2 数值与轨迹归档在线可访问；未独立复现实验。

[arXiv:2612.03065v1](https://arxiv.org/html/2612.03065v1) · [Official site & 216-run archive](https://ascendinfrabench.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

AscendInfraBench 以**全生命周期大模型基础设施系统工程（Full-Lifecycle LLM Infrastructure Engineering）**为测量对象，在真实昇腾 910B NPU 硬件上同时检验编码代理对已有框架做性能调优、将新架构模型接入训练/推理框架以及从空目录独立构建整套基础设施的能力。

- **测量对象与四域三阶段构造**：作者提出“能力导向任务契约法”——固定模型负载、确定性数学计算、跨进程状态转换与性能目标，但完全放开并行布局、通信调度、算子/图捕获与检查点格式等工程实现选择。全集包含 24 项真实任务（1、2 或 4 张昇腾 910B NPU），横跨**预训练（6 项，MindSpeed-LLM）**、**RL 训练（5 项，verl GRPO/PPO）**与**推理服务（13 项，SGLang 与 vLLM-Ascend）**三大生命周期阶段，以及**实现优化（13 项）**、**联合优化（5 项，开放并行/部署编排）**、**模型适配（3 项，将未支持的混合注意力-卷积架构 LFM2.5-1.2B 接入三阶段）**与**开放从零构建（3 项，从空目录实现完整系统）**四大工程域，且通过 Qwen3 与 LFM2.5 关联任务族支持跨阶段诊断。
- **相比既有基准**：相比仅测单点算子或单阶段推理优化的 [SWE-GPU-Bench](swe-gpu-bench.md)、[KernelQuest](kernelquest.md) 以及 ISO-Bench、InferenceBench、VibeServe（表 1），AscendInfraBench 是首个同时打通预训练、RL 训练与在线服务并覆盖“优化—适配—从零构建”四域的端到端加速器系统工程基准，特别暴露出 RL 训练中策略更新、权重安装与后续 rollout 强耦合所引发的深层集成缺陷。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

AscendInfraBench 在干净重建的独立评测环境上执行三关严格核验，把真实系统加速比与作弊/静默算错彻底隔离开。

- **三关独立验证协议**：9 款编码代理（均搭各自官方脚手架与最高推理努力，单任务 2 小时开发预算，共 216 次运行；另对 `GPT-6 Astra` 与 `GPT-6.1 Sol` 在 9 题上补跑 45 次构成 54 次重复性研究）提交代码后，由独立评测器在固定厂商镜像（`quay.io/ascend` SHA-256 锁定）中重建并依次通过：**（1）正确性关**——预训练比对每步 loss 与裁剪前全局梯度范数、检验打包文档边界并拉起全新进程验证检查点恢复后的下一步更新；RL 训练在候选实际轨迹上重算奖励/优势/策略损失、校验选中 token logprob 并验证权重刷新与恢复；推理服务对照独立 Transformers 参考核验生成 token、logprob 与缓存隔离；**（2）配对测速关**——在同一物理 NPU 分配上执行 4 轮基线/候选交替测速取中位比值（RL 按有效响应吞吐，多目标按加权几何均值）；**（3）匿名源码审查关**——剥离模型与脚手架标识审查真实计算路径，并由作者人工复核全部拒收与约半数随机抽样通过提交。
- **对照基线**：在 5 项联合优化任务上额外设置 2 小时随机配置搜索基线（表 3），区分纯超参调优与代码级系统重构收益。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2（arXiv:2612.03065v1 与 ascendinfrabench.github.io，24 项昇腾 910B NPU 全生命周期任务：6 预训练、5 RL 训练、13 推理服务；每任务 2 小时开发预算，经正确性、4 轮配对测速与匿名源码审查三关验证）：9 款编码代理的有效交付数 Valid (/24)、有效任务几何平均加速比 Task GM (×) 及三阶段加速比与阶段总体几何均值。

| 配置 / 模型 | Valid (/24) | Task GM (×) | Pre-Training (×) | RL Training (×) | Serving (×) | Stage Overall (×) |
|---|---|---|---|---|---|---|
| Codex + GPT-6 Astra (max) | 24/24 | 1.63× | 1.36× | 3.74× | 1.28× | 1.87× |
| Codex + GPT-5.6 Sol (max) | 23/24 | 1.39× | 1.45× | 2.36× | 1.15× | 1.58× |
| Claude Code + Claude Fable 5.1 (max) | 22/24 | 1.37× | 1.38× | 2.28× | 1.16× | 1.54× |
| Claude Code + GLM-5.3 (max) | 19/24 | 1.34× | 1.14× | 2.74× | 1.18× | 1.54× |
| Kimi Code + Kimi K3 (max) | 20/24 | 1.31× | 1.30× | 2.33× | 1.13× | 1.51× |
| Claude Code + Claude Opus 5 (max) | 21/24 | 1.22× | 1.37× | 1.23× | 1.15× | 1.25× |
| DeepSeek + DeepSeek-V4-Pro (max) | 20/24 | 1.21× | 1.19× | 1.24× | 1.21× | 1.22× |
| Antigravity + Gemini 3.7 Flash (high) | 14/24 | 1.13× | 1.05× | 1.47× | 1.13× | 1.21× |
| Claude Code + MiniMax M3 (max) | 15/24 | 1.12× | 1.02× | 1.21× | 1.15× | 1.12× |

在 216 次运行中共交付 178 套有效系统（预训练 48/54、推理服务 103/117，而 **RL 训练仅 27/45**）：`Codex + GPT-6 Astra` 是唯一在全部 **24/24** 题交付有效系统的代理，取得 **1.63×** 任务几何平均加速比（RL 训练高达 **3.74×**、开放构建 **2.38×**、所有代理共同有效的 9 题子集 Common-9 GM 亦居首达 1.24×）；`Codex + GPT-5.6 Sol`（23/24，1.39×，预训练 1.45× 最佳）与 `Claude Code + Claude Fable 5.1`（22/24，1.37×）紧随其后；开源权重中 `GLM-5.3`（19/24，1.34×，RL 2.74×）与 `Kimi K3`（20/24，1.31×，Open Build 3/3 达 1.84×）表现突出。按工程域拆解揭示了单纯优化率掩盖的能力断层：`GPT-5.6 Sol`、`Claude Opus 5` 与 `DeepSeek-V4-Pro` 在优化任务上同为 17/18，但在开放构建上分化为 3/3、2/3、1/3；而在混合架构 `LFM2.5-1.2B` 适配中，**8 款同时通过预训练（T05）与推理服务（S12）适配的代理里竟有 5 款在 RL 训练（R04）折戟**，根因集中在打包序列短卷积历史跨文档泄露以及 actor 到 rollout 权重安装映射错误。与随机配置搜索对照（表 3）进一步证实：在 GRPO（R02）与 PPO（R03）上随机搜索仅得 0.75×/1.03×，而代理通过代码级消除重复 rollout 副本与图解码重叠分别实现 **5.99×** 与 **16.43×** 实机加速。

[arXiv:2612.03065v1](https://arxiv.org/html/2612.03065v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

AscendInfraBench 首次以三关实机验证系统测绘了全生命周期 LLM 基础设施编码能力，但有效子集聚合口径、硬件生态绑定与评估代码开放进度仍需注意。

- **边界与混杂**：主指标 `Task GM` 仅在各代理各自通过三关的有效任务子集上取几何均值（例如 `GLM-5.3` 19/24 有效却在 Open Build 0/3，需与 `Valid/24` 及 9 题公共子集 Common-9 GM 并读，不能孤立比较加速比）；全量 24 题主表为每配置单次 2 小时运行，重复性仅抽检 9 题 × 2 款 Codex 模型（54 次尝试）；全套环境绑定昇腾 910B NPU 与 4 套固定厂商镜像（MindSpeed-LLM/verl/SGLang/vLLM-Ascend），结论向 CUDA/ROCm 生态的迁移程度未实证；此外虽然官网已公开 216 次轨迹与产物归档，基准评测代码本身仍在内部开源审查中（Comming Soon）。
- **未覆盖缺口与下一步**：当前最大设备配额仅 4 卡 NPU，未触及百卡以上生产集群的跨节点故障容错、长周期运维与网络拥塞调优；下一步控制应尽快完成评测脚手架开源、补充全 24 题对失败任务计惩罚的统一聚合指标，并构建跨 NPU/GPU 多机集群对照轨道。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.03065v1](https://arxiv.org/html/2612.03065v1) · [Project](https://ascendinfrabench.github.io/)
