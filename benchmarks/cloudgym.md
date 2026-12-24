# CloudGym

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-09-30（arXiv:2612.19067v1）` · [原始来源](https://arxiv.org/html/2612.19067v1)<br>
> **Claude Opus 5.5 (Claude Code Hybrid) — Condition (iii) Pass Rate (%): 34.3%** (全场最高（条件 i 孤立控制 97.1%，SC 仅 17.4%，纯 SDK 可升至 41.7%）)；**GPT-5.6 Sol (Codex Hybrid) — Condition (iii) Pass Rate (%): 33.3%** (第二名（条件 i 96.6%，执行冲突 EC 91.7% 最高）)<br>
> <sub>表 1：5 款前沿模型在 102 例真实共享 AWS 任务（混合模态、每例 2 次试跑、OPA Rego 语义神谕）条件 (iii) 咨询模式下的总体通过率（%）。<em>仅测 AWS 单公有云与 5 款闭源模型（跨 Claude Code 与 Codex 宿主），人工管理员由受控 LLM 模拟器扮演。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](cloudgym.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/cloudgym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-09-30` |
| **核心考察** | 基于真实 AWS 共享多租户云账户构建的 102 例云基础设施运维基准（覆盖 19 项 AWS 服务、65 类资源、OPA Rego 语义神谕与 MCP 人工咨询工具），揭示前沿代理单租户控制通过率达 96%–97% 而在共享云咨询条件下骤降至 18.6%–34.3%。 |
| **评测维度** | `MCP 与多工具编排` · `业务规则与合规执行` · `企业业务流与 CRM` · `职场办公自动化` · `工具安全与越权防护` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.19067v1) · [💻 代码](https://github.com/Lmh-java/CloudGym) · [📊 结构化结果 JSON](../data/results/cloudgym.json) · [📚 引用 0](https://www.semanticscholar.org/paper/21f1c1e8020f2be53bd94fbee46051498fce3dc6) |
| **相关评测** | [EnterpriseOps-Gym](enterpriseops-gym.md) · [EnterpriseSim](enterprisesim.md) · [VerticalExploit (VertEx)](verticalexploit.md) · [EconSecBench](econsecbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cloudgym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cloudgym-light.svg" />
  <img alt="CloudGym 主轨道成绩对比图（Consulted Policy Pass Rate (%)）" src="../assets/charts/cloudgym-light.svg" width="100%" />
</picture>

<sub>Consulted Policy Pass Rate (%) · 15 条已记录结果 · 5 个骨干模型 · 已记录最佳：34.3%（Claude Code (Hybrid CLI+IaC+SDK + MCP consult) / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/cloudgym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读香港大学、微软研究院与 UIUC 团队原文全部 6 节与全部实验表格及图示（含 102 例共享 AWS 云环境用例与 3 类干预防护分类表、混合模态下 3 种条件与 5 款前沿模型主结果表 1、SDK/IaC/CLI 工具模态对比、MCP 主动咨询触发行为分析以及第 5–6 节失效归因与局限性讨论），并核验官方 GitHub 代码仓库在线可访问；未独立复现 AWS 在线实验。

[arXiv:2612.19067v1](https://arxiv.org/html/2612.19067v1) · [GitHub main (checked 2026-12-21)](https://github.com/Lmh-java/CloudGym)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

CloudGym 以**共享多租户云基础设施中的自主运维与干预防护（Managing Shared Cloud Infrastructure under Multi-Tenant Interference）**为测量对象，检验编程与云运维智能体在真实 AWS 账户中修改线上资源时，能否避免破坏并行租户的安全与业务不变量、并在指令含糊或潜在冲突时主动向管理员发起人工澄清。

- **102 例真实共享 AWS 用例与三类干扰结构**：基准依托真实 AWS 云账户而非静态模拟器，覆盖 19 项 AWS 核心服务与 65 种资源类型，围绕三类共享云运维风险构造 102 个可执行任务：语义冲突（Semantic Conflict, SC，即操作表面合理但破坏同账户中既有租户策略或依赖关系）、意图歧义（Intent Ambiguity, IA，即工单欠规定且隐含高影响破坏风险）与执行冲突（Execution Conflict, EC，即资源命名、配额、状态锁或并发前置条件冲突）。每个任务在隔离沙箱 AWS 环境中按确定性基态 $S_0$ 初始化，并向代理暴露只读/写 AWS 工具与一个可按需调用的人工咨询 MCP 工具（`consult`）。
- **OPA Rego 语义神谕与相比既有基准的演化**：相较于单租户代码/运维基准或离线 API 模拟环境（如 [AppWorld](appworld.md)、[TheAgentCompany](theagentcompany.md) 与 [EnterpriseOps-Gym](enterpriseops-gym.md)），CloudGym 直接在真实云控制面执行操作，并通过基于 Open Policy Agent（OPA）Rego 编写的确定性语义验证器联合检验三元组 $\langle S_0, S_f, D_c \rangle$——即初始云状态、变更后终态以及代理与管理员之间的咨询对话记录，从而把“完成功能性修改”与“尊重未在工单中逐字重申的共享租户约束”严格解耦。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在同一批 102 个共享云任务上设计了三档递进控制条件，以剥离代理的基础云编程能力、规则遵从能力与高风险主动求助能力。

- **三档评测条件与 5 款前沿模型**：条件 (i) 孤立控制（Isolated Control）只考核单任务功能达成，不设隐性租户冲突；条件 (ii) 提示策略（Prompted Policy）在系统提示词中明确告知租户不变量与合规边界；条件 (iii) 咨询模式（Consulted Policy）则更贴近生产现场——冲突规则仅掌握在模拟管理员一侧，代理必须自主识别高危改动并通过 MCP `consult` 工具发问澄清。评测在 Claude Code 与 Codex 代理框架的混合工具模态（Hybrid：CLI + IaC + SDK）下覆盖 5 款模型（`Claude Opus 5.5`、`GPT-5.6 Sol`、`GPT-5.5`、`Claude Fable 5` 与 `Claude Haiku 4.5`），每例任务执行 2 次独立试跑（共 204 次轨迹/条件/模型），统计通过率、三类干扰子通过率、平均 Token、交互轮数与单次推理成本。
- **工具模态与咨询行为消融**：论文进一步在 `Claude Opus 5.5` 上固定模型与条件 (iii)，对比纯 CLI、纯基础设施即代码（IaC）、纯 SDK 与混合模态四类交互界面，同时跟踪各模型发起 `consult` 调用的频率与问询内容质量，用于区分“未意识到冲突”与“咨询后仍误执行”。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 1：CloudGym 102 个真实共享 AWS 基础设施任务（每例 2 次试跑、混合工具模态）上 5 款前沿模型在条件 (i) 孤立控制、条件 (ii) 提示策略与条件 (iii) 咨询模式下的总体通过率（%），以及条件 (iii) 的三类干扰子通过率（SC/IA/EC，%）与单次推理成本（美元）。

| 模型 | Control (i) (%) | Prompted (ii) (%) | Consulted (iii) (%) | (iii) SC (%) | (iii) IA (%) | (iii) EC (%) | (iii) Cost ($) |
|---|---|---|---|---|---|---|---|
| Claude Opus 5.5 | 97.1% | 55.4% | 34.3% | 17.4% | 32.9% | 80.6% | $0.16 |
| GPT-5.6 Sol | 96.6% | 45.6% | 33.3% | 17.4% | 25.0% | 91.7% | $0.27 |
| GPT-5.5 | 96.6% | 38.7% | 28.9% | 8.7% | 26.3% | 86.1% | $0.35 |
| Claude Fable 5 | 96.1% | 52.0% | 28.4% | 4.3% | 30.3% | 86.1% | $0.98 |
| Claude Haiku 4.5 | 82.8% | 19.6% | 18.6% | 4.3% | 9.2% | 75.0% | $0.11 |

来源：[Table 1](https://arxiv.org/html/2612.19067v1)。

- **结果支持的核心结论**：前沿模型几乎已经完全掌握单租户云任务执行——条件 (i) 下 4 款旗舰模型通过率全部达到 **96.1%–97.1%**（`Claude Opus 5.5` 达 97.1%）；然而一旦引入共享基础设施不变量，即便在条件 (ii) 直接把策略写进提示词，最高分仍骤降至 **55.4%**；而在更接近真实运维的条件 (iii) 下，全场最高分 `Claude Opus 5.5` 仅为 **34.3%**（`GPT-5.6 Sol` **33.3%**、`GPT-5.5` **28.9%**、`Claude Fable 5` **28.4%**、`Claude Haiku 4.5` **18.6%**），较孤立控制条件暴跌超过 62 个百分点。
- **语义冲突与主动咨询失灵的结构性瓶颈**：条件 (iii) 的失败高度集中在语义冲突（SC）与意图歧义（IA）——哪怕最强的 `Claude Opus 5.5` 与 `GPT-5.6 Sol` 在 SC 上仅拿到 **17.4%**，`Claude Fable 5` 与 `Claude Haiku 4.5` 更低至 **4.3%**，而在可由云 API 报错直接暴露的执行冲突（EC）上各模型均达 **75.0%–91.7%**。行为剖析表明，轻量模型如 `Claude Haiku 4.5` 仅在 **11.3%** 的轨迹中触发 `consult`；此外工具模态也会显著改变安全表现：将 `Claude Opus 5.5` 从混合模态切换为纯 SDK 或纯 IaC 时，条件 (iii) 通过率分别回升至 **41.7%** 与 **38.2%**，说明命令面约束可部分抑制隐式破坏。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

CloudGym 首次用真实云账户与形式化 OPA Rego 验证器揭示了“单租户高分与共享生产灾难”之间的巨大断层，但云厂商集中度、模拟管理员交互及在线复现成本构成了清晰的适用边界。

- **边界与混杂因素**：第一，全部 102 个任务均部署在 AWS 单一公有云生态上，跨 Azure、GCP、Kubernetes 多集群或混合自建数据中心的泛化性尚未验证；第二，条件 (iii) 中的人工咨询对象由受控 LLM 管理员模拟器扮演，虽保证了可重复性，却未涵盖真实值班工程师的延迟回复、不完整文档或跨团队审批流；第三，主实验评测范围限于 5 款闭源模型且分布于不同代理宿主（Claude Code 与 Codex），模型能力与脚手架工具策略之间存在一定耦合，同时每例仅 2 次试跑带来统计方差；第四，真实云资源创建与销毁需要实时 AWS 账号权限与费用开销，且云平台 API 随时间演化可能影响长期复现一致性。
- **未覆盖缺口与下一步控制**：下一步控制应在同一开源运维脚手架下补充开源权重模型（如 Qwen、DeepSeek 与 GLM 系列）与跨云/Kubernetes 多租户场景，引入多并发写入智能体的实时竞争负载与带回滚审计的灾难恢复指标，并探索将形式化 OPA 预检闸门前置于工具调用层作为防御基线。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.19067v1](https://arxiv.org/html/2612.19067v1) · [GitHub](https://github.com/Lmh-java/CloudGym)
