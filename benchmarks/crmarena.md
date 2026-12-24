# CRMArena：真实企业 Salesforce CRM 多角色业务操作基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-11-04` · [原始来源](https://arxiv.org/html/2411.02305)<br>
> **o1 (prompt FC) — Function Calling ALL: 64.3%** (9 项任务均值（ReAct 57.7%）)；**gpt-4o (FC) — Function Calling ALL: 54.4%** (9 项任务均值（ReAct 38.2% / Act 29.4%）)；**llama3.1-405b (prompt FC) — Function Calling ALL: 51.3%** (9 项任务均值（ReAct 33.8% / Act 22.2%）)<br>
> <sub>原文表 2，9 款模型在 9 项客服任务（1,170 条可答查询）上的 Function Calling 轨道总体均值（ALL %）；ReAct 与 Act 严格分轨。<em>表 2 中 o1、Llama-3.1 与 DeepSeek-R1 因原生工具接口表现差或不支持而采用提示式 Function Calling（prompt FC），且 DeepSeek-R1 在该模式下塌缩至 9.0%（ReAct 下为 35.1%）；不可与后续多轮扩展版 CRMArena-Pro 混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](crmarena.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/crmarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · ↗ 过渡 (Transition) · `2024-11-04` |
| **核心考察** | Salesforce 发布的企业级 CRM 智能体基准，在 16 类互联 Salesforce 对象沙箱中通过 9 项客服岗位任务与 1,170 条可答查询系统对比 Act、ReAct 与 Function Calling。 |
| **评测维度** | `函数与 API 调用` · `业务规则与合规执行` · `企业业务流与 CRM` · `职场办公自动化` · `文档与语料库` · `数据库与表格` · `回答质量` · `执行成功` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2411.02305) · [💻 代码](https://github.com/SalesforceAIResearch/CRMArena) · [📦 数据](https://huggingface.co/datasets/Salesforce/CRMArena) · [📊 结构化结果 JSON](../data/results/crmarena.json) · [📚 引用 116](https://www.semanticscholar.org/paper/0d73f0f5cfa58b96c023dd0dc1940faf3451c0ce) |
| **相关评测** | [FrontierCowork](frontiercowork.md) · [CRMArena-Pro](crmarena-pro.md) · [Context2Agent Bench](context2agent-bench.md) · [ORGWorld](orgworld.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/crmarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/crmarena-light.svg" />
  <img alt="CRMArena 主轨道成绩对比图（Function Calling ALL (%)）" src="../assets/charts/crmarena-light.svg" width="100%" />
</picture>

<sub>Function Calling ALL (%) · 25 条已记录结果 · 8 个骨干模型 · 已记录最佳：64.3%（Function Calling (prompt) / o1） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/crmarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文沙箱构建、9 项 CRM 岗位任务、专家真实性评估、表 1–5 与第 7 节局限性，并核验官方 GitHub 与 HuggingFace 数据集可访问；未复现实验。

[arXiv:2411.02305](https://arxiv.org/html/2411.02305) · [Official code](https://github.com/SalesforceAIResearch/CRMArena) · [HuggingFace dataset](https://huggingface.co/datasets/Salesforce/CRMArena)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Salesforce AI Research 发布的 CRMArena 是企业级 SaaS 业务运营智能体评测的代表性过渡基准：它脱离玩具级模拟表，直接在**真实的 Salesforce 组织沙箱**中部署 16 类高度互联的企业对象（Account、Contact、Case、Order、Knowledge__kav、Product2 等），并围绕真实客服组织架构评测 LLM 智能体。

- **三类客服角色与九项专业任务**：团队联合一线 CRM 从业者设计了覆盖**客服专员（Service Agent）、客服分析师（Analyst）与客服经理（Manager）**的 9 项业务任务——包括工单路由（NCR）、处理时长/转接次数统计（HTU/TCU）、命名实体消歧（NED）、合规违规识别（PVI）、知识库问答（KQA）、高频问题与月度趋势分析（TII/MTA）以及区域绩效对比（BRI），共生成 1,170 条可答查询（每任务 130 条）并配设不可答拒答对照集（表 5）。
- **双层动作空间对比（低层 SOQL/SOSL vs. 领域函数）**：同一套任务同时支持在 **Act / ReAct** 模式下手写 Salesforce SOQL/SOSL 数据库查询，以及在 **Function Calling** 模式下调用封装好的业务函数，使研究者得以直接剥离“数据库语法能力”与“高层业务决策能力”。
- **专家真实性背书与演进意义**：论文通过 CRM 从业者盲评验证了组织结构与工单流转的行业真实感（表 14），成为首个聚焦 B2B/B2C 企业 CRM 系统内部多表关联推理的公开基准，并直接催生了更全面的多轮扩展版 CRMArena-Pro。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

表 2 覆盖 9 款闭源与开源模型（`o1`、`gpt-4o`、`gpt-4o-mini`、`claude-3.5-sonnet`、`claude-3-sonnet`、`llama3.1-405b/70b/8b` 与 `deepseek-r1`），在 1,170 条可答查询上以 KQA 使用 F1、其余 8 项使用精确对象 ID 匹配（Exact Match）计算 9 任务总均值（ALL %）。

- **严格按脚手架分轨**：由于高阶业务函数（Function Calling）比直接手写 SOQL/SOSL（Act/ReAct）降低了大量语法门槛，我们在结果库中将 Function Calling（主轨道）、ReAct 与 Act 严格拆分为三条独立轨道。此外，原文第 3.1 节说明 `Llama-3.1` 原生函数调用表现不佳，故与 `o1`、`deepseek-r1` 一并采用提示式 Function Calling（prompt FC）。
- **不可答查询与成本权衡**：表 5 单独评测了 5 项任务上的不可答查询拒答率，表 3 分析了每题平均成本与轮数，发现非推理模型中 `gpt-4o`（FC）兼具最高成功率（54.4%）与最低单题调用成本。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 2：9 款模型在 1,170 条可答企业 CRM 查询上的 9 任务均值（ALL %），按 Function Calling（o1/Llama-3.1/DeepSeek-R1 为提示式 FC）、ReAct 与 Act 分列呈现。

| 系统 / 模型 | Function Calling ALL (%) | ReAct ALL (%) | Act ALL (%) |
|---|---|---|---|
| o1 | 64.3 | 57.7 | — |
| gpt-4o | 54.4 | 38.2 | 29.4 |
| llama3.1-405b | 51.3 | 33.8 | 22.2 |
| claude-3.5-sonnet | 41.8 | 34.3 | 37.4 |
| llama3.1-70b | 41.1 | 27.8 | 18.6 |
| gpt-4o-mini | 19.5 | 28.3 | 16.7 |
| claude-3-sonnet | 15.1 | 17.3 | 16.6 |
| deepseek-r1 | 9.0 | 35.1 | — |
| llama3.1-8b | 0.0 | 3.1 | 2.5 |

来源：[Table 2](https://arxiv.org/html/2411.02305)。

- **核心对比支持的结论**：在 Function Calling 轨道下，推理模型 `o1 (prompt)` 取得最高总均值 **64.3%**（在 TII 99.2%、MTA 84.6%、BRI 74.8% 上大幅领先），非推理旗舰 `gpt-4o` 达 **54.4%**，`llama3.1-405b (prompt)` 达 **51.3%**，`claude-3.5-sonnet` 为 **41.8%**。相比之下，需手写 SOQL/SOSL 的 ReAct 轨道整体骤降 15–20 个百分点（`o1` 57.7%、`gpt-4o` 38.2%、`deepseek-r1` 35.1%），而无思考步骤的 Act 轨道进一步跌至 `claude-3.5-sonnet` 37.4% 与 `gpt-4o` 29.4%。
- **脚手架敏感性与反常坍塌**：`deepseek-r1` 在 ReAct 手写 SOQL 上取得 **35.1%**，却在提示式 Function Calling 上暴跌至 **9.0%**（`llama3.1-8b` 更是 0.0%）；`claude-3.5-sonnet` 在 FC 的 NCR 工单路由仅 4.6%（ReAct 下 62.9%），表明工具抽象格式与长业务规则提示对不同模型族具有极强交互影响。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

CRMArena 首次把真实 Salesforce 对象图谱搬进智能体评测，但初代版本存在显著任务维度与交互深度限制。

- **核心边界与混杂因素**：第一，**单轮静态查询局限**——所有 1,170 条问题均为一次性给出完整信息的单轮任务，缺乏客户多轮追问、信息补全与动态状态变更；第二，**业务角色偏窄**（原文第 7 节）——仅覆盖客服（Service）三条角色线，未涵盖销售（Sales）与报价配置（CPQ）；第三，**缺少数据保密评估与数据稀疏感**——未测试企业敏感字段防泄露，且专家评估指出合成组织中部分页面字段偏空；第四，**提示式 FC vs. 原生 FC 不完全对等**，放大了特定模型在格式遵从上的波动。
- **未覆盖缺口与下一坐标**：上述全部缺口已在半年后的升级版 **CRMArena-Pro**（19 任务、B2B/B2C、多轮用户模拟与机密性拒答测试）以及跨应用办公沙箱 **TheAgentCompany** 中得到直接延展。
<!-- EVIDENCE:limitations:END -->
