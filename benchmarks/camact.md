# CamAct

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-03` · [原始来源](https://arxiv.org/html/2612.05205v1)<br>
> **CAMACT-CLAR · DeepSeek-V4.1-Flash — Pass Rate (%): 69.25%** (统一骨干最佳（Step Reward 87.32，领先 Codex +10.75 pp）)；**CAMACT-CLAR · GPT-6.1-Terra — Pass Rate (%): 80.75%** (表4跨骨干最高（66.23M 词元）)<br>
> <sub>表2（400 题，统一 DeepSeek-V4.1-Flash 智能体骨干与 Qwen3.8-27B 模拟器/裁判，10 种方法）与表 4（跨骨干迁移）。<em>仿真应用环境且 Qwen3.8-27B 同时承担用户模拟器与语义裁判，表 4 跨骨干未重跑全部 10 套基线。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](camact.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/camact.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-03` |
| **核心考察** | 基于 20 位用户 15,606 张个人照片与 400 项人工审核应用任务（2,424 项细则检查），考察多模态个人智能体在单轮、历史依赖与多轮需求变更中检索视觉记忆并完成可核验应用执行的能力。 |
| **评测维度** | `多模态记忆` · `记忆驱动行动` · `用户状态与个性化` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `效率与成本` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.05205v1) · [💻 代码](https://github.com/Hhankyangg/camact) · [📦 数据](https://huggingface.co/datasets/Ryanjxy/CamAct-Benchmark) · [🌐 项目](https://hhankyangg.github.io/camact-page/) · [📊 结构化结果 JSON](../data/results/camact.json) · [📚 引用 0](https://www.semanticscholar.org/paper/2ea898338036ae33f571b22b406193a04814a3c8) |
| **相关评测** | [R²-MobileMemory](r2-mobilememory.md) · [AstroMemBench](astromembench.md) · [MemoryArena](memoryarena.md) · [RoboLiveMem](robolivemem.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/camact-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/camact-light.svg" />
  <img alt="CamAct 主轨道成绩对比图（Pass Rate (%)）" src="../assets/charts/camact-light.svg" width="100%" />
</picture>

<sub>Pass Rate (%) · 24 条已记录结果 · 3 个骨干模型 · 已记录最佳：69.25%（CAMACT-CLAR / DeepSeek-V4.1-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/camact.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节基准构建、2,424 条细则评分体系、CAMACT-CLAR 底座设计与实验分析（含表 1 任务分布、表 2 主对比、表 3 反馈消融与表 4 跨模型泛化），并核验公开 GitHub 仓库、HuggingFace 数据集与项目页在线可访问；未复现实验。

[arXiv:2612.05205v1](https://arxiv.org/html/2612.05205v1) · [Official code](https://github.com/Hhankyangg/camact) · [Official dataset](https://huggingface.co/datasets/Ryanjxy/CamAct-Benchmark) · [Project page](https://hhankyangg.github.io/camact-page/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

CamAct 以**从个人视觉记忆（个人相册）到真实应用执行动作（Personal Visual Memories to Actions）**为测量对象，考察多模态智能体能否在海量个人照片中筛选事件证据、追踪不断变化的用户需求，并通过应用工具完成可核验的外部交付。

- **测量对象与构造**：基准覆盖 20 位用户的 15,606 张个人照片（附 20 张头像与 254 项辅助资料），围绕真实相册事件人工审核构造 400 项端到端应用任务（每人 20 题），按目标分为**分享与沟通**（173 题：直接发图、语境回复、动态发布、跨事件叙事）、**整理与归档**（97 题：相册整理、经历建档）与**规划与协调**（130 题：出行清单、日程安排、服务预订）三大类 9 个子任务，并按交互形态均衡划分为 134 题单轮、133 题历史依赖与 133 题多轮交互。每题配备经人工审核的混合评分细则（全集共 2,424 项检查），同时核验交互轨迹中的工具调用/回读顺序与最终应用状态。
- **相比既有基准**：相比仅停留在多模态长期记忆问答的 [Mem-Gallery](mem-gallery.md) 与 [OmniMemBench](omnimembench.md)，或聚焦纯文本工具动作记忆的 [Mem2ActBench](mem2actbench.md)，CamAct 把“视觉事件检索”“多轮需求变更对齐”与“应用写操作后的回执校验”耦合进同一闭环，不仅评定部分得分（Step Reward /100），还以全细则满分（100 分）严格判定任务通过率（Pass Rate %）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

原文把检索增强（RAG）、通用记忆层与通用智能体底座三类范式放进同一套个人应用工具接口与执行预算内对比，并额外通过跨骨干模型实验验证底座增益的可迁移性。

- **评测协议与控制**：主表 2 覆盖 10 种方法——RAG（Self-RAG、HippoRAG2）、记忆层（LightMem、Mem0）以及智能体底座（Claude Code、Codex、Deepseek Hermes、OpenClaw、CamRoll 与作者提出的 `CAMACT-CLAR`）。全部方法在主实验统一使用 `DeepSeek-V4.1-Flash` 担任智能体骨干（向量检索用 `text-embedding-3-small`），每题上限 50 生成步、10 次用户模拟回复与 30 分钟（单次请求输出上限 2,048 词元）；交互式用户模拟器与非确定性语义细则裁判统一固定为开源权重 `Qwen3.8-27B`（温度 0），而工具事件、发送对象、附件原图文件名与最终应用记录由确定性代码校验。
- **跨骨干与消融边界**：表 3 验证去除在线回执反馈后 `CAMACT-CLAR` 从 69.25% 降至 63.00%（且词元消耗从 167.70M 升至 210.30M）；表 4 将 `CAMACT-CLAR` 与通用底座迁移至 `Claude-5-Sonnet`（70.25% vs. Claude Code 41.50%）与 `GPT-6.1-Terra`（80.75% vs. Codex 67.50%），同时显式报告总词元与请求数以暴露“暴力探索高耗资”与“结构化回执追踪”的效率差异。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：CamAct 全集 400 项个人相册行动任务（20 位用户、15,606 张照片；134 单轮 / 133 历史依赖 / 133 多轮），全部方法共享 DeepSeek-V4.1-Flash 智能体骨干、Qwen3.8-27B（温度 0）用户模拟器与语义裁判，以及 50 步/10 次回复/30 分钟预算。

| 方法 | Pass Rate (%) | Step Reward (/100) | Single-Turn (%) | History-Dependent (%) | Multi-Turn (%) | Tokens (M) |
|---|---|---|---|---|---|---|
| CAMACT-CLAR | 69.25 | 87.32 | 58.96 | 74.44 | 74.44 | 167.70 |
| Codex | 58.50 | 68.43 | 53.73 | 57.89 | 63.91 | 494.23 |
| CamRoll | 52.25 | 78.53 | 57.46 | 56.39 | 42.86 | 175.32 |
| Mem0 | 48.75 | 64.76 | 63.43 | 43.61 | 39.10 | 47.17 |
| LightMem | 46.75 | 61.19 | 57.46 | 46.61 | 36.10 | 45.83 |
| OpenClaw | 42.50 | 56.24 | 33.58 | 42.86 | 51.13 | 673.73 |
| HippoRAG2 | 40.25 | 58.92 | 49.25 | 42.86 | 28.57 | 38.15 |
| Deepseek Hermes | 34.50 | 41.64 | 32.84 | 32.33 | 38.35 | 439.51 |
| Claude Code | 32.50 | 47.03 | 32.09 | 32.33 | 33.08 | 343.63 |
| Self-RAG | 27.75 | 39.88 | 30.60 | 26.32 | 26.32 | 64.37 |

在统一 `DeepSeek-V4.1-Flash` 骨干下，`CAMACT-CLAR` 通过显式追踪候选照片、用户需求变更与工具执行回执取得 69.25% 通过率（277/400）与 87.32 步骤分，领先最强通用底座 `Codex` 10.75 个百分点（58.50%）且词元消耗减少 66.1%（167.70M vs. 494.23M）。一个值得注意的交互分层分化出现在历史依赖与多轮任务上：通用记忆层 `Mem0` 在单轮任务达到 63.43%（甚至高于 `CAMACT-CLAR` 的 58.96%），但在历史依赖（43.61%）与多轮（39.10%）上断崖下滑，而 `CAMACT-CLAR` 在两类长交互上均维持 74.44%。跨模型表 4 中，`CAMACT-CLAR` 配 `GPT-6.1-Terra` 进一步升至 80.75%（66.23M 词元），配 `Claude-5-Sonnet` 达 70.25%。

[arXiv:2612.05205v1](https://arxiv.org/html/2612.05205v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

CamAct 将个人多模态记忆评估推进到可核验的端到端应用交付，但模拟应用环境、单一用户模拟器与基准—底座同源设计仍是解读分数时的核心边界。

- **边界与混杂**：全部应用环境与多轮用户交互均依赖仿真沙盒及单一开源模拟器 `Qwen3.8-27B`（同时承担用户模拟与语义细则裁判，可能带来同模型评审耦合偏置）；任务数据构造借助 `GPT-6.1-Sol` 辅助设计再经人工审核，且作者同时提出基准与 `CAMACT-CLAR` 底座（虽在表 4 跨 `Claude-5-Sonnet` 与 `GPT-6.1-Terra` 复核，其余 8 套基线并未全部在多骨干上重跑）；此外，静态相册快照不含持续数月的增量照片入库、重复误删恢复或跨设备隐私权限边界。
- **未覆盖缺口与下一步**：当前评测聚焦单任务会话内的相册检索与写操作校验，尚未覆盖跨任务长期记忆累积、不可逆外部副作用撤回以及真实多人相册的访问控制；下一步控制应分离用户模拟器与语义裁判模型家族、补充多骨干完整基线矩阵，并引入跨周增量相册演化与冲突撤回压力测试。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.05205v1](https://arxiv.org/html/2612.05205v1) · [GitHub](https://github.com/Hhankyangg/camact) · [Dataset](https://huggingface.co/datasets/Ryanjxy/CamAct-Benchmark) · [Project](https://hhankyangg.github.io/camact-page/)
