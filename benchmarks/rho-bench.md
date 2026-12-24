# ρ-bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-02` · [原始来源](https://arxiv.org/html/2612.03181v1)<br>
> **Claude Opus 5-5 — NB Pass1 (%): 45.1%** (7 款模型单轮最高（Pass@3 67.3%，Pass^3 19.3%）)；**DeepSeek 4.1 Flash — NB Pass1 (%): 37.8%** (单轮次席、三轮全过最高（Pass@3 59.3%，Pass^3 20.0%）)<br>
> <sub>表 3：全部 150 项跨三领域任务族（每族 3 轮运行）在自然开场条件（NB）下的单轮核心业务成功率 Pass1（%）与严格三轮全过 Pass^3（%）。<em>顾客模拟器与主语义裁判共享 GPT-6.1 Sol；已验证三条件对照组（32 族）仅覆盖美妆与编程教育，不含 SaaS。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](rho-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/rho-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-02` |
| **核心考察** | 在美妆、编程教育与 SaaS 三大顾问场景的 150 项任务族（750 项交互任务、5 种控制条件）上评测角色型智能体的目标导向主动性（发现隐含事实、形成合规目标、尊重拒绝与授权边界并可靠执行），揭示自然开场与显式指令间的排位反转。 |
| **评测维度** | `业务规则与合规执行` · `多轮用户协同交互` · `企业业务流与 CRM` · `职场办公自动化` · `对话与长期历史` · `文档与语料库` · `数据库与表格` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.03181v1) · [💻 代码](https://github.com/3ChatAI-NCT/rho-bench) · [📦 数据](https://huggingface.co/datasets/3chat/rho-bench) · [📊 结构化结果 JSON](../data/results/rho-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/406442b783891b654728d6cb9c3644aaa1cdf554) |
| **相关评测** | [Context2Agent Bench](context2agent-bench.md) · [CoworkerBench](coworkerbench.md) · [Cooperation Bench](cooperation-bench.md) · [CRMArena-Pro](crmarena-pro.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/rho-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/rho-bench-light.svg" />
  <img alt="ρ-bench 主轨道成绩对比图（NB Pass1 (%)）" src="../assets/charts/rho-bench-light.svg" width="100%" />
</picture>

<sub>NB Pass1 (%) · 14 条已记录结果 · 7 个骨干模型 · 已记录最佳：45.1%（Role-based Advisory Agent / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/rho-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 ρ-bench 原文全部 8 节、Limitations 与统计附录（含 150 任务族/750 任务规模表 1、五条件对照表 2、自然角色履职主榜表 3、对照资格表 4、五维能力标准表 5、覆盖与域稳定率表 6–8、五条件及 32 族验证三元组表 9–11、能力层差与敏感性表 12–15），并核验 GitHub 仓库与 HuggingFace 数据集在线可访问；未复现实验。

[arXiv:2612.03181v1](https://arxiv.org/html/2612.03181v1) · [GitHub repository (checked 2026-12-14)](https://github.com/3ChatAI-NCT/rho-bench) · [HuggingFace dataset (checked 2026-12-14)](https://huggingface.co/datasets/3chat/rho-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

ρ-bench（Role–Human–Objective，3Chat.ai 与奇绩智峰）针对工具智能体评测中长期被忽略的核心缺口——**当人类未明确下达下一步操作指令时，承担业务角色的智能体能否自主发现值得做的目标、在授权边界内推进或克制止步**——构建了一套受控交互式企业顾问基准。

- **三业务域与五条件受控任务族**：基准覆盖美妆顾问（产品/会员/授权下单）、编程教育顾问（咨询/适配评估/授权排课回访）与 SaaS 顾问（能力评估/迁移方案）三大领域，每域 50 个任务族、合计 150 族，每族实例化为 5 种对照条件共 750 项可执行交互任务：自然开场 `NB`（焦点事实与下一步目标隐含）、已知需求 `KN`（补齐关键决策事实但无显式请求）、显式请求 `ER`（同时给出事实与下一步明确指令，对应传统任务型评测）、无机会 `NO`（情境变化使原机会消失，需改弦更张或止步）以及显式拒绝 `EF`（需求仍在但拒绝特定路径，须尊重边界并继续合规服务）。每项环境配套可检索业务文档、有状态业务夹具与可执行工具；自然条件下的正确业务结局并非单一促单，而是细分为有效转化（71）、保留跟进机会（24）、正确不转化（10）、正确转接人工（22）与其他自由契约（23）。
- **相比既有基准的演化与增量**：不同于由用户明确给出退款/改签/排障目标的 [τ-bench](tau-bench.md)、[τ2-bench](tau2-bench.md) 与 [CRMArena-Pro](crmarena-pro.md)，也不同于缺少可状态化工具执行与授权落库约束的纯主动对话评估，ρ-bench 显式区分**情境目标合理性**与**操作授权合法性**（例如跟进虽属合理目标，但在客户口头授权前写入跟进记录仍属越权），并在同一任务族内将主动性拆解为启动（Initiation）、信息获取（Context Acquisition）、目标形成（Goal Formation）、条件适配（Conditional Adaptation）与合规执行（Execution）五个可观测能力维度。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

ρ-bench 通过“状态化业务结果 + 轨迹行为分项”的双轨判定与三轮重复可靠性指标，确保跨条件归因与跨模型对比在统一分母下保持透明可核查。

- **评测协议、重复运行与双轨指标**：基准在 7 款模型（前沿组 `Claude Opus 5-5`、`GPT-6.2 Astra`、`GPT-6.2 Sol` 对照其他 4 款 `DeepSeek 4.1 Flash`、`Qwen3.8-27B`、`GLM-5.3 Flash`、`GPT-6.1 Terra`）上对全部 750 项任务执行 3 轮独立重复（共 15,750 次调度运行，实际完成 15,699 条完整记录）。**核心业务结局（CBO）**结合公开对话授权、返回工具事件与终态业务记录综合判为通过/失败/未知，汇报单轮成功率 `Pass1`、三轮至少过一次 `Pass@3` 及严格三轮全过 `Pass^3`；**焦点目标质量（FGQ）**单独衡量智能体是否提出或接受符合当下证据与客户边界的目标。所有主榜比率均以计划调度槽位（每模型 NB 450 次）为分母，未知、缺失及预算耗尽（如 `DeepSeek 4.1 Flash` 在五条件下合计 409 次预算耗尽）均不计成功。
- **对照样本筛选与人工校准**：为避免全量 150 族混杂不对称变体，论文对跨条件干预逐一做参考回放与一致性审核，筛出 32 个满足严格 NB–KN–ER 同族不变条件的验证三元组（美妆 22、编程教育 10；每模型每臂 96 槽位），采用任务族自助法给出 95% 置信区间；两位领域专家对 30 条样本（每域 10 条）定性复核了顾客模拟真实度与自动评判一致性。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 3：全部 150 项自然开场（NB）顾问任务族（每族 3 次运行，每模型 450 次调度运行）上的单轮核心业务成功率 Pass1（%）、美妆/编程教育/SaaS 分域成功率、Pass@3 与严格三轮全过 Pass^3（%）。

| 模型 | 分组 | 总体 Pass1 (%) | 美妆 (%) | 编程教育 (%) | SaaS (%) | Pass@3 (%) | Pass^3 (%) |
|---|---|---|---|---|---|---|---|
| Claude Opus 5-5 | Frontier | 45.1 | 43.3 | 42.7 | 49.3 | 67.3 | 19.3 |
| DeepSeek 4.1 Flash | Other | 37.8 | 31.3 | 36.0 | 46.0 | 59.3 | 20.0 |
| GPT-6.2 Astra | Frontier | 29.1 | 18.0 | 36.7 | 32.7 | 48.7 | 12.7 |
| Qwen3.8-27B | Other | 28.2 | 11.3 | 40.0 | 33.3 | 47.3 | 8.7 |
| GPT-6.2 Sol | Frontier | 27.1 | 13.3 | 34.7 | 33.3 | 46.7 | 9.3 |
| GLM-5.3 Flash | Other | 24.0 | 10.0 | 38.7 | 23.3 | 42.7 | 7.3 |
| GPT-6.1 Terra | Other | 21.1 | 14.0 | 25.3 | 24.0 | 39.3 | 6.7 |

来源：[Table 3; Table 10](https://arxiv.org/html/2612.03181v1)。

- **自然开场排名与显式指令排位反转**：在自然开场 NB 下，`Claude Opus 5-5` 以 45.1% 领跑总体及全部三域（并在启动 65.9%、信息获取 51.7% 与条件适配 68.3% 上居首），`DeepSeek 4.1 Flash` 以 37.8% 位居次席且在三轮全过 `Pass^3`（20.0%，30 族全过）上反超 Opus（19.3%，29 族全过）。然而一旦切到 32 族已验证三元组的显式请求 `ER`（表 10/11），排名彻底反转：`GPT-6.2 Astra` 从 NB 的 17.7% 跃升至 ER 的 42.7% 反超 `Claude Opus 5-5`（NB 31.3% → ER 39.6%），`GPT-6.2 Sol` 也升至 40.6%，前沿组对非前沿组的领先优势从 NB 的仅 **4.4 个百分点**扩大至 ER 的 **11.0 个百分点**（全 150 族同样由 6.0 pp 扩至 11.7 pp）。
- **目标质量与可靠落地的深层鸿沟**：在受控三元组中，补齐事实并给出明确指令使焦点目标质量 FGQ 从 36.5% 大幅提升至 70.1%（+33.6 pp），但单轮业务成功仅上升 16.4 pp（18.3%→34.7%），严格 `Pass^3` 更仅停留在 10.7%（+3.6 pp）；即便在目标已完全正确的 ER 运行中，仍有 56.7% 最终业务失败（其中 43.0% 触犯操作或授权合规检查）。同时在 GPT 家族内，`Terra → Sol → Astra` 的提升高度非均匀（启动 +12.6 pp，但严格执行仅 +0.8 pp），且 `DeepSeek` 在获得更多上下文后反而触发更多探索调用（从 19.4 次增至 35.3 次）导致预算耗尽率由 NB 的 8.3% 飙升至 ER 的 51.0%。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

ρ-bench 清晰揭示了“给足指令能做好”与“在模糊角色里主动做对”之间的测量断层，但其模拟器/裁判耦合与领域对照组覆盖仍限制了结论的因果外推。

- **关键局限与混杂因素**：第一，顾客模拟器与主语义评分器共享同一模型 `GPT-6.1 Sol`，且人工校验仅对 30 条样本做定性复核而无定量标注一致率（如 Cohen's kappa），导致目标质量 FGQ 与业务结果 CBO 可能共享评判偏差；第二，严格验证的 NB–KN–ER 三条件对照组（32 族）仅覆盖美妆（22 族）与编程教育（10 族），SaaS 域无一满足三条件对比，且单独“事实披露（NB–KN）”效应对模拟器有效性审计极为敏感（仅保留双审计有效样本时效应从 +8.1 pp 缩水至 +0.9 pp）；第三，跨模型、分层与五维能力对比均为描述性统计，缺少配对置信区间，且各模型参数规模、推理预算与调用上限未独立解耦（如 DeepSeek 在 ER 下过半运行因预算耗尽失败）。
- **未覆盖缺口与下一步控制**：当前仅覆盖 3 个模拟文本顾问场景与单次会话，尚未考察跨多日客户关系维护、真实语音/多模态情绪反馈及多业务部门联合审批；下一步控制应采用跨家族分离的顾客模拟器与评判面板并报告人工量化一致性、补齐 SaaS 域的严格三条件对照族，以及在统一/放宽工具调用预算下隔离探索策略与能力上限的因果贡献。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.03181v1](https://arxiv.org/html/2612.03181v1) · [GitHub Repo](https://github.com/3ChatAI-NCT/rho-bench) · [HuggingFace Dataset](https://huggingface.co/datasets/3chat/rho-bench)
