# CompAct-Bench：长程智能体工作上下文压缩基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-19` · [原始来源](https://arxiv.org/html/2611.25673v1)<br>
> **Claude Opus 5 (Max) — Full 200-instance Post-compaction Avg@3: 68.5%** (总榜最佳（Search 62.0%，Coding 81.2%）)；**Gemini 3.8 Flash (High) — Post-compaction Avg@3: 65.5%** (Workspace 最佳 56.0%)；**Kimi K3 (Max) — Post-compaction Avg@3: 62.0%** (开源权重最佳)<br>
> <sub>表 2 与表 12，200 个经 pass^3 筛选的长程轨迹实例（79 BrowseComp、96 SWE-bench Verified、25 内部 CompanyBench），经迭代比例校准（IRC）统一压缩至 10% 字符保留率并在匹配剩余动作预算 T-b 下由固定执行器独立续跑 3 次。<em>Workspace 含 25 项内部 CompanyBench 任务且首版尚未公开完整轨迹与 IRC 代码仓库；结果受限于固定单执行器与单次压缩边界。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](compact-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/compact-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-11-19` |
| **核心考察** | 将工作上下文压缩直接转化为下游可执行续跑测试：在经 pass^3 筛选的 200 条长程轨迹（BrowseComp、SWE-bench Verified 与内部 CompanyBench）中途插入 25%/50%/75% 压缩边界，经 IRC 校准至 10% 保留率后，检验固定执行器能否在匹配剩余预算 T-b 内完成原任务。 |
| **评测维度** | `长期召回` · `状态更新` · `记忆驱动行动` · `生命周期完整性` · `网页与实时搜索` · `代码与研究仓库` · `离线执行轨迹` · `执行成功` · `轨迹质量` · `效率与成本` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.25673v1) · [🌐 项目](https://compaction-eval.github.io/CompAct-Bench/) · [📊 结构化结果 JSON](../data/results/compact-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/31e041c39b32f5ef9b412b3739a14d7e182687e2) |
| **相关评测** | [DC-Bench](dc-bench.md) · [MemoryDojo](memorydojo.md) · [AstroMemBench](astromembench.md) · [R²-MobileMemory](r2-mobilememory.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/compact-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/compact-bench-light.svg" />
  <img alt="CompAct-Bench 主轨道成绩对比图（Post-compaction Avg@3 (%)）" src="../assets/charts/compact-bench-light.svg" width="100%" />
</picture>

<sub>Post-compaction Avg@3 (%) · 48 条已记录结果 · 12 个骨干模型 · 已记录最佳：68.5%（IRC Compactor (Max) / Claude Opus 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/compact-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、迭代比例校准（IRC）、全部主实验与阶段/状态持久化/失败归因分析及附录 A–H（表 1–25），并核验官方项目主页可访问；确认首版未提供公开代码与轨迹下载仓库，未复现实验。

[arXiv:2611.25673v1](https://arxiv.org/html/2611.25673v1) · [Project page](https://compaction-eval.github.io/CompAct-Bench/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

CompAct-Bench 将大语言模型的工作上下文压缩能力从“摘要文本像不像原文”转化为可执行、前瞻性的过程级功能评测：核心测量对象是经过压缩的工作上下文 `M_b` 能否让同一执行智能体在原环境边界状态与严格匹配的剩余动作预算下继续完成任务。

- **三类状态持久化体制与 pass^3 筛选**：基准精选 200 个长程任务（每条参考轨迹至少 8 轮交互，且固定执行器在无压缩时三次独立运行全部通过 pass^3，以排除固有执行波动），覆盖三类任务状态分布：79 项 BrowseComp 信息检索（均值 35.3K token、30.4 轮，证据几乎完全驻留于上下文）、96 项 SWE-bench Verified 软件工程（均值 8.8K token、19.4 轮，已写入仓库的修改由环境持久化承载）以及 25 项内部 CompanyBench 工作区任务（均值 122.8K token、58.5 轮，环境状态与长对话历史混合）。每条轨迹按长度分层分配至 25%、50% 或 75% 执行边界，压缩后由确定性动作回放重建边界环境状态，并严格限制续跑最多执行 `T - b` 步。
- **迭代比例校准（IRC）消除长度混杂**：为避免压缩器通过输出更长文本“作弊”，论文提出无模型依赖的字符级两阶段校准流程 IRC（渐进收缩 + 衰减步长精修），在系统/任务头原样保留的前提下，将可压缩历史主体 `H_b` 的输出比例精确控制在目标值 `r = 0.10` 的容差区间 `[0.097, 0.103]` 内，同时支持在 5%–80% 目标区间检验校准行为。
- **相比既有基准的演化**：相比以静态摘要重合度为主的 SummEval、仅测长上下文读取的 LongBench/RULER，以及侧重硬性安全约束在多轮预算下留存率的 Compaction Cliff，CompAct-Bench 首次把通用前沿 LLM 本身作为“工作上下文压缩器”置于多领域可执行续跑闭环中评测，并系统拆解“状态在上下文还是在环境”与“遗漏 vs. 认知状态畸变”两类失效机制。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主评测固定所有下游执行器、任务边界、基础压缩提示与 10% 字符保留目标，仅将压缩模型作为自变量进行配对比较。

- **12 个前沿压缩器与固定下游执行器**：评测覆盖 `Claude Opus 5`、`Gemini 3.8 Flash`、`Kimi K3`、`GPT-5.6-Sol`、`DeepSeek V4 Pro`、`HY3`、`GLM 5.3 Flash`、`Qwen3.8-Flash`、`GLM 5.2`、`Gemini 3.1 Pro Preview`、`Qwen3.7-Plus` 与 `Doubao Seed 2.1 Pro`，均启用各自最强可用推理/思考挡位（表 3–4）。所有模型使用统一基础压缩提示（表 5）与 IRC（`r=0.10`、`ε=0.03`、`K=30`；2,400 次压缩的中位实现比例为 `0.0986`，86.0%–86.7% 落入容差区间，均耗 4.6–11.8 次压缩调用）。下游执行器与评测器按领域严格固定（表 6）：Search 与 Coding 使用 `Claude Opus 4.8`（分别由 `Gemini 3.5 Flash` 裁判与仓库单元测试评分），Workspace 使用 `GPT-5.5 Codex` 与 CompanyBench 原生评测器。
- **单压缩 × 三续跑与统计/错误归因控制**：每个压缩器对每实例生成 1 份 `M_b`，随后在相同边界状态下独立续跑 3 次，以严格预算内成功均值 `Avg@3` 计分，200 实例总分为任务微平均；表 12 给出 10,000 次分层自助重采样的 95% 置信区间。附录 G 使用 `GPT-5.6-Sol` 通过盲法三阶段（边界状态清单 → 压缩错误 → 续跑行为）与原文逐字引证核验标注 6 类错误并经人工抽检复核。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 2（200 实例全集、10% IRC 字符保留目标）：12 个前沿模型在 Search（79 BrowseComp）、Coding（96 SWE-bench Verified）、Workspace（25 内部 CompanyBench）及 200 实例微平均（Overall）上的压缩后续跑严格准确率 Avg@3（%）；全部任务压缩前均为 100%（pass^3）。

| 模型 | Search（%） | Coding（%） | Workspace（%） | Overall（%） |
|---|---|---|---|---|
| Claude Opus 5 (Max) | 62.0 | 81.2 | 40.0 | 68.5 |
| Gemini 3.8 Flash (High) | 57.0 | 75.0 | 56.0 | 65.5 |
| Kimi K3 (Max) | 50.6 | 79.2 | 32.0 | 62.0 |
| GPT-5.6-Sol (Max) | 51.9 | 76.0 | 20.0 | 59.5 |
| DeepSeek V4 Pro (Max) | 44.3 | 72.4 | 44.0 | 57.8 |
| HY3 (High) | 44.3 | 72.9 | 40.0 | 57.5 |
| GLM 5.3 Flash (Max) | 39.2 | 76.0 | 40.0 | 57.0 |
| Qwen3.8-Flash (Max) | 34.2 | 77.1 | 32.0 | 54.5 |
| GLM 5.2 (Max) | 32.9 | 75.0 | 24.0 | 52.0 |
| Gemini 3.1 Pro Preview (High) | 39.2 | 70.8 | 16.0 | 51.5 |
| Qwen3.7-Plus (64K) | 31.6 | 66.7 | 32.0 | 48.5 |
| Doubao Seed 2.1 Pro (High) | 31.6 | 67.7 | 8.0 | 46.0 |

来源：[表 2；置信区间见表 12，分边界与状态持久化消融见表 13–14 及附录 G 表 16–17](https://arxiv.org/html/2611.25673v1)。

- **结果支持的核心结论**：尽管全部 200 项任务在压缩前均为 3/3 全通过，10% 强压缩后 12 个模型的平均准确率仍跌至 56.7%（46.0%–68.5%），最强的 `Claude Opus 5` 也仅达 68.5%（95% CI `[62.0, 74.5]`），显著高于尾部 `Doubao Seed 2.1 Pro`（`[40.0, 52.5]`）。三领域 Spearman 秩相关仅 0.26–0.62，表明单领域难以替代多领域评测；最强 4 个模型仍在 15.2% Search、7.3% Coding 与 32.0% Workspace 任务上共同失败。
- **阶段反转、状态位置与两类失败路径**：表 13 揭示截然相反的阶段趋势——随着边界后移（25% → 50% → 75%），Search 平均准确率从 52.9% 单调跌至 42.6% 与 34.6%，而 Coding 反从 64.0% 升至 72.7% 与 86.1%（12 个模型无一例外在 75% 边界最高）。表 14 的无历史消融阐明了机制：在 Coding 75% 边界仅重建仓库状态即可达到 71.9%（较初始仓库 15.6% 高 +56.3 个百分点），已落盘的代码修改充当了外部记忆；而在上下文驻留的 Search 任务中，`M_b` 在各边界持续贡献 +26.0 至 +27.2 个百分点。失败剖析（表 16–17）显示 91.6%–97.7% 的失败属于预算耗尽，关键遗漏（CO）使重复劳动概率增加 +18.2 个百分点，而过早定论（PC，56.7% vs. 46.0%）与进度/状态丢失（PSL，55.2% vs. 44.6%）更易诱发提前提交错误答案。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前得分验证的是在“单次压缩边界 + 固定执行器已可稳定解决任务”条件下各模型的 10% 字符压缩保真度，不能直接等同于无约束任务求解能力、跨执行器稳健性或多轮连续压缩稳定性。

- **边界与混杂因素**：第一，全部任务依赖固定单执行器（Search/Coding 为 `Claude Opus 4.8`，Workspace 为 `GPT-5.5 Codex`），执行器对压缩格式的偏好可能与特定模型家族耦合；第二，Workspace 领域的 25 项任务源自内部未公开的 `CompanyBench`，且首版虽上线交互式项目主页但尚未公开参考轨迹、边界回放脚本与 IRC 评测代码；第三，IRC 采用字符比例且不计入原样保留的系统/任务头（Workspace 保留头约 30K 字符），各模型容差命中率存在差异（`Doubao Seed 2.1 Pro` 仅 52.5%、Workspace 整体 59.7%），同时平均需调用 4.6–11.8 次压缩器却未计入主表成本对比；第四，每实例仅生成 1 份压缩上下文（仅续跑做 3 次平均），且 RQ4 错误归因依赖单模型 `GPT-5.6-Sol` 标注加抽样人工复核。
- **未覆盖缺口与下一步控制**：当前协议仅在单条轨迹内施加 1 次压缩，尚未测多轮循环压缩下的状态漂移与复合误差积累，也未对比主动记忆写入或结构化账本等非纯摘要压缩范式。下一步应公开 BrowseComp 与 SWE-bench 轨迹及 IRC 评测套件、以开源工作区基准替代内部 CompanyBench、引入跨执行器交叉矩阵并同步报告端到端压缩调用与续跑总成本。
<!-- EVIDENCE:limitations:END -->
