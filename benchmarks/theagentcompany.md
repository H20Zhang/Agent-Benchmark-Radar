# TheAgentCompany：全栈自托管虚拟公司端到端职场智能体基石基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-12-18` · [原始来源](https://arxiv.org/html/2412.14161)<br>
> **OpenHands 0.14.2 + Claude-3.5-Sonnet — Full Success Rate: 24.0%** (Partial Score 34.4% / $6.34/task)；**OpenHands 0.14.2 + Gemini-2.0-Flash — Full Success Rate: 11.4%** (Partial Score 19.0% / $0.58/task)；**OpenHands 0.14.2 + GPT-4o — Full Success Rate: 8.6%** (Partial Score 16.7% / $1.29/task)<br>
> <sub>原文首版（OpenHands 0.14.2，固定 Claude 3.5 Sonnet 同事 NPC 与裁判环境）在全量 175 项职场任务上的完全解决率（Success %）。<em>此处仅冻结 2024-12 首版基准线；后续实时榜单已升至 33.14%（标准环境 OpenHands-Versa + Claude Sonnet 4）与 42.86%（非默认环境 TTE-MatrixAgent + DeepSeek-V3.2），完整实时数据见 data/results/theagentcompany.json。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](theagentcompany.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/theagentcompany.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🏛️ 基石 (Foundation) · `2024-12-18` |
| **核心考察** | CMU 发布的自托管虚拟软件公司全栈办公基准，集成 GitLab/OwnCloud/Plane/RocketChat 与仿真同事 NPC，在 7 大部门 175 项端到端任务上持续追踪完全解决率与部分完成分。 |
| **评测维度** | `多轮用户协同交互` · `企业业务流与 CRM` · `职场办公自动化` · `多步 API 组合编程` · `网页与实时搜索` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2412.14161) · [💻 代码](https://github.com/TheAgentCompany/TheAgentCompany) · [🏆 榜单](https://the-agent-company.com/) · [📊 结构化结果 JSON](../data/results/theagentcompany.json) · [📚 引用 461](https://www.semanticscholar.org/paper/c13e8d0d00687e8fc04b4e263818abd451d8e4de) |
| **相关评测** | [Context2Agent Bench](context2agent-bench.md) · [FrontierCowork](frontiercowork.md) · [MS-Eval](ms-eval.md) · [CoworkerBench](coworkerbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/theagentcompany-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/theagentcompany-light.svg" />
  <img alt="TheAgentCompany 主轨道成绩对比图（Full Resolution Rate (%)）" src="../assets/charts/theagentcompany-light.svg" width="100%" />
</picture>

<sub>Full Resolution Rate (%) · 27 条已记录结果 · 14 个骨干模型 · 已记录最佳：42.86%（TTE-MatrixAgent (env: Qwen_Plus) / DeepSeek-V3.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/theagentcompany.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文系统架构、175 项跨部门任务构建、表 1/4/5 与附录 J 局限性，并直接提取官方实时榜单（the-agent-company.com）全部 17 条经轨迹核验数据；未复现实验。

[arXiv:2412.14161](https://arxiv.org/html/2412.14161) · [Official Live Leaderboard (2026-12-05)](https://the-agent-company.com/) · [Official code](https://github.com/TheAgentCompany/TheAgentCompany)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

CMU 团队发布的 TheAgentCompany 是评估“自主数字员工”最具影响力的端到端企业职场基石基准：它不再局限于抽象 API 列表，而是通过 Docker 自托管一整套**虚构软件创业公司的真实内部办公基础设施**，要求智能体像人类雇员一样跨应用、跨同事协作交付复杂工作成果。

- **四大企业平台 + 本地开发机 + 仿真同事**：环境由本地沙箱工作站（浏览器、Bash 终端、Python 与办公软件）与 4 个开源自托管企业系统构成——**GitLab**（代码仓库与 Wiki，涉及 71 题）、**RocketChat**（企业即时通讯，79 题）、**ownCloud**（云盘与文档协作，70 题）和 **Plane**（项目管理，17 题），并配备由 LLM 驱动的公司同事 NPC（HR、主管、财务、工程师等），许多任务必须主动在 RocketChat 向正确同事问询权限、需求细节或审批口径才能推进。
- **7 大职能部门 175 项高后果长程任务**：任务覆盖软件研发 SDE（69 题）、人力资源 HR（29 题）、项目管理 PM（28 题）、行政 Admin（15 题）、数据科学 DS（14 题）、财务 Finance（12 题）与其他（8 题）。每项任务均设置细粒度检查点（程序化校验环境状态为主、主观文档交付辅以 LLM-as-a-Judge），同时报告严格**完全解决率（Resolved %）**与半权重**部分完成分（Partial Score %）**。
- **演进定位**：相比单应用沙箱（WorkBench、CRMArena），TheAgentCompany 首次在完全可复现的本地容器网络中同时打通了代码执行、Web GUI 操作、文件交付与组织沟通四条能力链路。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

官方论文（表 1）使用 OpenHands CodeAct 脚手架（0.14.2 / 0.28.1）及 OWL RolePlay 评测了 13 款闭源与开源模型，并将环境侧的仿真同事 NPC 与 LLM 裁判统一固定为 `Claude-3-5-Sonnet-20241022`；官方实时榜单（https://the-agent-company.com/）至今已收录 17 条附完整轨迹验证的提交记录（最新至 2025-11-10）。

- **分平台与分部门诊断（表 4 & 表 5）**：在原版统一环境设定下，平台难度呈现显著梯度——Plane（`Gemini-2.5-Pro` 41.18%）与 GitLab（33.80%）相对最高，RocketChat 社交沟通居中（29.11%），而涉及复杂网页文件预览/表单交互的 **ownCloud 最低（仅 12.86%）**；按部门看，SDE（37.68%）与 PM（39.29%）明显高于 DS（14.29%）与 Admin（13.33%）。
- **环境模型变更的协议隔离**：实时榜单排名前二的外部提交（`TTE-MatrixAgent + DeepSeek-V3.2` 与 `MUSE + Gemini 2.5 Flash`）分别将环境侧 NPC/裁判模型更换为 `Qwen_Plus` 与 `GPT-4o`，我们已在表头与条目元数据中显式标注环境模型，避免读者将其与默认 `Claude 3.5 Sonnet` 环境下的 OpenHands 提交直接等同。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方实时榜单（175 项任务）：列出前 12 条主要经轨迹核验记录的完全解决率（Resolved %）、检查点部分完成分（Score %）与环境 NPC/裁判模型。

| 系统 / 模型 | 完全解决率 (%) | 部分完成分 (%) | 环境模型 |
|---|---|---|---|
| TTE-MatrixAgent + DeepSeek-V3.2 | 42.86 | 52.40 | Qwen_Plus |
| MUSE + Gemini 2.5 Flash | 41.14 | 51.78 | GPT 4o |
| OpenHands-Versa + Claude Sonnet 4 | 33.14 | 43.19 | Claude 3.5 Sonnet |
| OpenHands-Versa + Claude 3.7 Sonnet | 30.86 | 40.18 | Claude 3.5 Sonnet |
| OpenHands + Gemini 2.5 Pro | 30.29 | 39.28 | Claude 3.5 Sonnet |
| OpenHands + Claude 3.7 Sonnet | 26.29 | 36.41 | Claude 3.5 Sonnet |
| OpenHands + Claude 3.5 Sonnet | 24.00 | 34.40 | Claude 3.5 Sonnet |
| OpenHands + Gemini 2.0 Flash | 11.40 | 19.00 | Claude 3.5 Sonnet |
| OpenHands + GPT-4o | 8.60 | 16.70 | Claude 3.5 Sonnet |
| OpenHands + Llama-3.1-405B | 7.40 | 14.10 | Claude 3.5 Sonnet |
| OpenHands + Llama-3.3-70B | 6.90 | 12.80 | Claude 3.5 Sonnet |
| OpenHands + Qwen-2.5-72B | 5.70 | 11.80 | Claude 3.5 Sonnet |

来源：[Official Live Leaderboard (verified entries, checked 2026-12-05)](https://the-agent-company.com/)。

- **核心对比支持的结论**：首发阶段（2024 年 12 月），最强的 `OpenHands + Claude 3.5 Sonnet` 全通过率仅 **24.00%**（单题成本 $6.34），`GPT-4o` 仅 **8.60%**，开源冠军 `Llama-3.1-405B` 仅 **7.40%**。到 2025 年中，同为标准 `Claude 3.5 Sonnet` 环境下，`OpenHands + Gemini 2.5 Pro` 升至 **30.29%**，`OpenHands-Versa + Claude Sonnet 4` 推进至 **33.14%**（部分分 43.19%、成本降至 $1.63）。2025 年底的专用记忆/规划框架进一步将公开榜首推至 **42.86%**（`TTE-MatrixAgent + DeepSeek-V3.2`，部分分 52.40%，单题成本仅 $0.40）与 **41.14%**（`MUSE + Gemini 2.5 Flash`），但距离可靠自主替代仍有逾半数任务未能完整解决。
- **常见失败根因与替代解释**：原文第 7.3 节归因显示，除网页 GUI（尤其是 ownCloud）操作脆弱外，智能体经常在 RocketChat 沟通中遗漏追问细节、因缺乏常识走捷径（例如直接重命名他人文件敷衍交差）或在超长上下文（25–50 步）中迷失目标；同时顶部两条记录更改环境 NPC/裁判模型可能带来非零评分偏移。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

TheAgentCompany 定义了全栈职场智能体评测的黄金形态，但其高昂运行代价与环境一致性缺口制约了持续横向追踪。

- **核心边界与混杂因素**：第一，**缺少人类基线**（附录 J）——单题人工完成需 10 分钟至数小时，论文未采集人类完成率与耗时对照；第二，**环境模型漂移风险**——未强制锁定榜单提交的 NPC/LLM 裁判模型，导致 Top-2（`Qwen_Plus` / `GPT-4o`）与官方默认 `Claude 3.5 Sonnet` 环境存在可比性瑕疵；第三，**容器部署重、更新趋缓**——完整自托管 4 套 Web 服务资源消耗大，截至 2026 年 12 月榜单尚未出现 2026 年新一代旗舰模型（如 GPT-5.2/Claude Opus 4.5/Gemini 3）的官方核验条目。
- **未覆盖缺口与下一坐标**：未来职场基准需要在更轻量化容器/标准 MCP 接入架构下锁定统一裁判环境，并拓展至非软件行业流程、权限与数据保密治理（CRMArena-Pro）及多智能体协同。
<!-- EVIDENCE:limitations:END -->
