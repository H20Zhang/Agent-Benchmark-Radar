# WorkBench：职场沙箱结果导向评测与动作副作用基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-05-01` · [原始来源](https://arxiv.org/html/2405.00823)<br>
> **ReAct / GPT-4 — Accuracy (all 26 tools): 43%** (主设定最佳（2+ 动作题仅 18%）)；**ReAct / GPT-4 — Accuracy (required tools): 49%** (仅必需工具参考)；**ReAct / Claude-2 — Accuracy (all 26 tools): 26%** (次优基线)<br>
> <sub>原文表 5 与表 7，690 项职场任务上 5 款 ReAct 智能体在全量 26 工具与仅提供必需工具两种设置下的结果导向准确率（%）。<em>GPT-3.5 与 Llama-2-70B 因上下文窗口限制在全量 26 工具下得 0%；结果仅基于 2024 年文本 ReAct 提示，尚未覆盖原生工具调用前沿模型。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](workbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/workbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · ↗ 过渡 (Transition) · `2024-05-01` |
| **核心考察** | 在涵盖邮件、日历、网站分析、CRM 与项目管理的 5 数据库 26 工具职场沙箱中构造 690 项任务，以结果导向的数据库终态对比与副作用率评测智能体。 |
| **评测维度** | `函数与 API 调用` · `企业业务流与 CRM` · `职场办公自动化` · `数据库与表格` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2405.00823) · [💻 代码](https://github.com/olly-styles/WorkBench) · [📊 结构化结果 JSON](../data/results/workbench.json) · [📚 引用 80](https://www.semanticscholar.org/paper/4c6fd0ef6ff1acb313f208a98d80f454a8317234) |
| **相关评测** | [CRMArena](crmarena.md) · [AgentDojo](agentdojo.md) · [AppWorld](appworld.md) · [Context2Agent Bench](context2agent-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/workbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/workbench-light.svg" />
  <img alt="WorkBench 主轨道成绩对比图（Outcome Accuracy (All Tools, %)）" src="../assets/charts/workbench-light.svg" width="100%" />
</picture>

<sub>Outcome Accuracy (All Tools, %) · 10 条已记录结果 · 5 个骨干模型 · 已记录最佳：43%（ReAct / GPT-4） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/workbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、5 数据库职场沙箱设计、结果导向评测定义、表 1–7 与第 5 节局限性讨论，并核验官方 GitHub 仓库可访问；未复现实验。

[arXiv:2405.00823](https://arxiv.org/html/2405.00823) · [Official code](https://github.com/olly-styles/WorkBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

WorkBench 是连接早期只读 API 调用与现代可写企业环境的重要过渡基准，它首次在办公自动化场景下系统提出**结果导向评测（Outcome-Centric Evaluation）**与**动作副作用（Side Effects）**量化指标。

- **五库二十六工具的职场沙箱**：作者构建了包含 Email、Calendar、Web Analytics、CRM 与 Project Management 五个模拟数据库及 26 个读写/分析工具的轻量级离线沙箱，基于 69 个业务模板生成 **690** 项具唯一目标数据库终态的任务（5 个单领域 480 题 + 跨领域多步组合 210 题），涵盖邮件收发转发、日程变更、客户记录维护与流量绘图等日常办公操作。
- **结果导向终态校验与副作用审计**：与比对固定工具调用序列的过程评测不同，WorkBench 直接将智能体执行完毕后的全部 5 个数据库状态与真值终态逐项比对，允许任意合法路径及中途纠错，同时单独统计因错误增删改导致的**非预期副作用率**（如误删他人日程或错发邮件）。
- **相比既有基准的演进意义**：相较于只读检索型的 ToolBench 与 GAIA，以及偏函数语法匹配的 API-Bank / 早期 BFCL，WorkBench 证明了“写操作结果正确性”与“不破坏无关记录”必须作为独立维度纳入评测；这一状态差分思路随后被 AppWorld、τ-bench 与 TheAgentCompany 全面继承并大幅深化。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

论文在统一文本 ReAct 框架下评测了 5 款当时主流模型（GPT-4、GPT-3.5、Claude-2、Llama-2-70B、Mixtral-8x7B），设计了全量 26 工具与仅提供必需工具两组核心对照。

- **工具范围与动作深度分层**：主设定将全部 26 个工具的说明注入上下文以模拟真实职场工具选择；辅助对照仅提供当前任务所需工具以剥离工具召回与上下文长度瓶颈。表 7 进一步按任务所需最小写动作数拆分为 0 动作（无需修改数据库，检验克制不乱改）、1+ 动作与 2+ 动作三档，揭示整体均分背后的结构性落差。
- **领域副作用统计**：表 6 针对 `GPT-4`（全量工具）按 6 个业务域拆解准确率与副作用率（Analytics 39% 准确率伴随 54% 副作用、Calendar 65%/22%、CRM 23%/6%、Email 48%/6%、Project Management 39%/4%、Multi-Domain 40%/29%），使“做错且弄脏数据库”的风险首次定量可见。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 5 与表 7：690 项职场任务上 5 款 ReAct 智能体在全量 26 工具、仅必需工具及按动作步数（0 动作、1+ 动作、2+ 动作，全量工具）拆分的准确率（%）。

| 系统 / 模型 | 仅必需工具 (%) | 全量 26 工具 (%) | 0 动作题 (%) | 1+ 动作题 (%) | 2+ 动作题 (%) |
|---|---|---|---|---|---|
| GPT-4 | 49 | 43 | 75 | 36 | 18 |
| Claude-2 | 23 | 26 | 71 | 14 | 1 |
| Mixtral-8x7B | 20 | 16 | 77 | 2 | 1 |
| GPT-3.5 | 14 | 0 | 0 | 0 | 0 |
| Llama-2-70B | 3 | 0 | 0 | 0 | 0 |

来源：[Table 5 & Table 7](https://arxiv.org/html/2405.00823)。

- **核心对比支持的结论**：在全量 26 工具设定下，即便最强的 `GPT-4` 也仅完成 **43%** 任务（仅必需工具时为 49%），`Claude-2` 为 26%、`Mixtral-8x7B` 为 16%，而 `GPT-3.5` 与 `Llama-2-70B` 因上下文窗口限制无法装下 26 个工具提示直接降至 0%（在仅必需工具设定下分别回升至 14% 与 3%）。
- **0 动作题拉高总分与多动作断崖下跌**：表 7 暴露出关键混杂现象——在无需修改数据库的 0 动作任务上，`Mixtral-8x7B`（77%）、`GPT-4`（75%）与 `Claude-2`（71%）表现颇高，但在需要 2 次以上写动作的任务上，`GPT-4` 骤降至 **18%**，`Claude-2` 与 `Mixtral-8x7B` 双双跌至 **1%**，证明高总分很大程度上来自“无操作任务”而非可靠的多步状态规划；且表 5 与表 7 中 `Claude-2` 全量工具总分存在轻微口径差（26% vs. 24%）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

WorkBench 确立了写状态差分与副作用审计范式，但其简单模板沙箱与早期 ReAct 评测难以代表真实企业复杂度或当前前沿模型的上限。

- **核心边界与混杂因素**：第一，**沙箱规模与噪声偏理想化**——作者在第 5 节明确指出，合成数据库体量小、无垃圾邮件/长线程/数据缺损噪声，现实收件箱往往包含数万条异构记录；第二，**模板同质化与零动作权重**——690 题源自 69 个固定模板且包含大量 0 动作题，单一总分易高估多步写能力；第三，**实验覆盖滞后**——论文仅评估 2024 年初文本 ReAct，未提供原生 Function Calling 与 2025–2026 前沿推理模型的官方复评榜单，且无多轮用户澄清或跨同事协作。
- **未覆盖缺口与下一坐标**：后续职场基准需将轻量 CSV 沙箱升级为真实全栈企业应用（GitLab/CRM/OwnCloud/即时通讯）、引入自然语言协作与权限隐私边界（即 AppWorld、CRMArena 与 TheAgentCompany 推进的方向）。
<!-- EVIDENCE:limitations:END -->
