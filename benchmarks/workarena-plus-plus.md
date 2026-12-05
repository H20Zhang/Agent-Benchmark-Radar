# WorkArena++：组合式企业工作流规划与推理基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-07-07` · [原始来源](https://arxiv.org/html/2407.05291)<br>
> **BrowserGym / GPT-4o-v — WorkArena L2 SR: 3.8% (±1.3)** (首版 L2 最佳；L3 全员 0.0%)；**Human — WorkArena L2 & L3 SR: 93.9% (±3.4)** (98 题人类课程参考)<br>
> <sub>表2，WorkArena++ 标准化代理课程（L2 235 实例、L3 235 实例）任务成功率（%）；人类基线在 98 题分层课程上 L2/L3 均达 93.9%（±3.4）。<em>2025 年 BrowserGym 榜单上 GPT-5 将 L2 推升至 69.4%（严格协议），但在 L3 即使放宽步数至 100 步也仅 11.5%，L2 与 L3 难度差异极大不可混报。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](workarena-plus-plus.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/workarena-plus-plus.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · ↗ 过渡 (Transition) · `2024-07-07` |
| **核心考察** | 将 WorkArena 原子操作组合为 682 项多步企业知识工作流（分显式目标 L2 与隐式规程查阅 L3），系统评测规划、数值逻辑推理、跨页记忆与不可行任务识别。 |
| **评测维度** | `网页交互执行` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `网页与实时搜索` · `多模态与 GUI` · `执行成功` · `轨迹质量` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2407.05291) · [💻 代码](https://github.com/ServiceNow/WorkArena) · [🌐 项目](https://servicenow.github.io/WorkArena/) · [🏆 榜单](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard) · [📊 结构化结果 JSON](../data/results/workarena-plus-plus.json) · [📚 引用 133](https://www.semanticscholar.org/paper/be57ec6664b5600810c534f7cc50a9325e9d4f3f) |
| **相关评测** | [OS-Omni](os-omni.md) · [OSWorld 2.0](osworld-2.md) · [OS-Marathon](os-marathon.md) · [WebArena](webarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/workarena-plus-plus-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/workarena-plus-plus-light.svg" />
  <img alt="WorkArena++ 主轨道成绩对比图（WorkArena-L2 SR (%)）" src="../assets/charts/workarena-plus-plus-light.svg" width="100%" />
</picture>

<sub>WorkArena-L2 SR (%) · 13 条已记录结果 · 9 个骨干模型 · 已记录最佳：69.4%（GenericAgent / GPT-5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/workarena-plus-plus.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 NeurIPS 2024 原文 L2/L3 组合任务体系、五大技能类别、表 1–3 主结果、人类评测研究、局限性及附录 A–G，并核验官方代码与 BrowserGym 实时排行榜（2026-12-05）；未复现实验。

[arXiv:2407.05291v2](https://arxiv.org/html/2407.05291) · [Official code](https://github.com/ServiceNow/WorkArena) · [BrowserGym Leaderboard (2026-12-05)](https://huggingface.co/spaces/ServiceNow/browsergym-leaderboard)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

WorkArena++（Boisvert et al., NeurIPS 2024）将 WorkArena（L1）的 33 类原子操作模块化组合为 **682 项真实知识工作复合流程**（341 个核心工作流 × L2/L3 两个难度档位），旨在突破简单“照指令点击”的天花板，系统检验白领办公所需的五类高阶能力。

- **五大认知技能与 L2/L3 双层协议**：任务覆盖数据驱动决策与逻辑/算术推理（156×2，如预算约束下的背包投资组合选择与重复费用规则清理）、约束规划与调度（66×2，如员工负载均衡与日程排期）、不可行任务的上下文辨识（52×2）、跨图表/列表信息检索并联动执行（39×2）以及跨页长程记忆（29×2，如完整新员工入职）。其中 **L2** 在聊天框中显式给出完整高层工作流目标，而 **L3** 仅给出一句简略工单描述，要求智能体自主去公司知识库查阅 SOP 规程手册并按规范将工单闭环为 `Closed - Complete`。
- **相比既有基准的演化**：相较 WebArena 与 WorkArena L1，WorkArena++ 首次将真实企业 SOP 遵循、运筹/算术决策与跨步数据库级联验证融为一体，暴露出即便原子操作达 40%–60% 的模型在长程组合推理中仍会断崖式崩塌。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

为保证跨模型复现与成本可控，WorkArena++ 通过固定元种子（meta-seed）按技能桶加权抽样构建标准化评测课程（L2 235 实例 + L3 235 实例），并由 BrowserGym 统一承载。

- **自动化验证与人类对照**：每个组合任务既支持按子任务链式验证，也支持最终全局查询 ServiceNow 数据库核验；15 名人类受试者（经 15 分钟视频介绍与 15 分钟自主探索）在相同 BrowserGym 界面上完成 98 题分层课程，验证任务对普通人清晰可解（93.9%），同时在同 98 题上配对运行 `GPT-4o`（L2 仅 2.1%、L3 0.0%）。
- **L2/L3 与步数上限严格分轨**：BrowserGym 官方排行榜显示，L2 全部提交均严格遵循协议（`followed_evaluation_protocol=Yes`），而 L3 上 `GenericAgent / GPT-5` 唯一突破 10% 的记录（11.5%）将最大步数从 50 放宽至 100（`followed_evaluation_protocol=No`）；此外部分新提交（如 `A3-Qwen3.5-9B`）运行在全量 341 题而非 235 题课程，比较时必须核对分母与步数上限。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：WorkArena++ 标准化代理课程（L2 235 实例、L3 235 实例）上五款基线模型及人类（98 题分层课程）的任务成功率（%）。

| 基准级别与技能子类（实例数） | GPT-3.5（%） | GPT-4o（%） | GPT-4o-v（%） | Llama3（%） | Mixtral（%） | 人类（%） |
|---|---|---|---|---|---|---|
| WorkArena L3 Overall (235) | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 93.9 |
| WorkArena L2 Overall (235) | 0.0 | 3.0 | 3.8 | 0.0 | 0.0 | 93.9 |
| L2 Contextual Understanding (32) | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 100.0 |
| L2 Data-driven Decision-Making (55) | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 84.6 |
| L2 Planning & Problem Solving (44) | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 100.0 |
| L2 Information Retrieval (56) | 0.0 | 0.0 | 3.6 | 0.0 | 0.0 | 100.0 |
| L2 Sophisticated Memorization (48) | 0.0 | 14.6 | 14.6 | 0.0 | 0.0 | 91.7 |

来源：[Table 2 (Section 4.3)](https://arxiv.org/html/2407.05291)。

- **发布期全线溃败**：原文表 2 呈现了极具冲击力的对比——人类在 L2 与 L3 均取得 **93.9%**（±3.4），而当时最强的 `GPT-4o-v` 在 L2 仅得 **3.8%**（几乎全部来自“记忆”子类的 14.6%），在规划、数据决策与不可行判断上全为 **0.0%**，在隐式规程 **L3** 上五款模型（GPT-3.5 / GPT-4o / GPT-4o-v / Llama3 / Mixtral）更是 **全员 0.0%**。
- **2025–2026 榜单分化（L2 爬坡 vs. L3 仍近冻结）**：在官方 BrowserGym 排行榜上，推理模型显著打破了 L2 的零分僵局：`GenericAgent / GPT-5` 在严格协议 L2 跃升至 **69.4%**（±3.0），`GPT-5-mini` 达 **47.7%**，`Claude 4 Sonnet` 达 **40.4%**，`Claude 3.5 Sonnet` 达 **39.1%**；但反观 **L3**，严格 50 步协议最高仍仅 **0.4%**（`Claude 3.5 Sonnet`），即便 `GPT-5` 放宽至 100 步也仅 **11.5%**，证明隐式知识库 SOP 检索与超长程执行闭环仍是 2026 年最硬的前沿未解难题之一。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

WorkArena++ 成功将企业网页代理的瓶颈从界面点击推向组合推理与规程执行，但仍存在平台单一性与安全覆盖缺口。

- **边界与混杂因素**：第一，全部 682 项任务仅运行于 ServiceNow 单一平台，未涉及外部邮件、电子表格、代码库或跨企业系统协同；第二，人类评估中约 75% 受试者有 ServiceNow 任职背景且中途获知“需点 Update 保存工单状态”的统一提示（尽管作者指出 LLM 在早期步骤即失败、不受该提示影响）；第三，未评测提示注入、越权操作或数据泄露等企业安全风险；第四，L3 极低分数同时叠加了超长步数预算（50 步限制）与隐式规程检索难度。
- **未覆盖缺口与下一坐标**：未来需将组合式企业规程评测拓展至跨软件多环境（如结合 **OSWorld-Verified** 与 **WindowsAgentArena**），引入受控安全/权限越界任务，并在 L3 上独立诊断“规程检索失败”与“长程执行失败”。
<!-- EVIDENCE:limitations:END -->
