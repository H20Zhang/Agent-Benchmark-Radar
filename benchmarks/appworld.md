# AppWorld：9 应用 457 API 可执行交互式代码工具世界基石基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-07-26（ACL 2024 Best Resource Paper）` · [原始来源](https://arxiv.org/html/2407.18901)<br>
> **ReAct / GPT-4o — Test-Challenge TGC: 30.2%** (首发最佳（SGC 13.0%；Test-Normal TGC 48.8%）)；**PlanExec / GPT-4o — Test-Challenge TGC: 19.7%** (Test-Normal TGC 44.6%)；**FullCodeRefl / LLaMA-3-70B — Test-Challenge TGC: 7.0%** (首发开源最佳（Test-Normal TGC 24.4%）)<br>
> <sub>原文表 3，Test-Normal（168 题）与未见应用 Test-Challenge（417 题）上 ReAct / PlanExec / FullCodeRefl / IPFunCall 的 TGC 与 SGC（%）。<em>官方实时榜单在 2026 年已升至 92.8% Test-Challenge TGC（部分含领域 RL 或合成数据微调，如 SynthAPI / AgentRL），与 2024 年零样本提示基线属不同训练范式。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](appworld.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/appworld.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🏛️ 基石 (Foundation) · `2024-07-26` |
| **核心考察** | 在含 9 款日常应用、457 个 API 与百名虚拟用户的自包含可执行引擎上评测 750 项跨应用交互编程任务，以数据库差分单元测试（TGC/SGC）判分。 |
| **评测维度** | `函数与 API 调用` · `职场办公自动化` · `多步 API 组合编程` · `数据库与表格` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2407.18901) · [💻 代码](https://github.com/stonybrooknlp/appworld) · [🌐 项目](https://appworld.dev/appworld) · [🏆 榜单](https://appworld.dev/appworld/leaderboard) · [📊 结构化结果 JSON](../data/results/appworld.json) · [📚 引用 626](https://www.semanticscholar.org/paper/19430ba54cc873dc5061bb53601fc576486d5a3c) |
| **相关评测** | [Context2Agent Bench](context2agent-bench.md) · [MCP-Universe](mcp-universe.md) · [MCP-Bench](mcp-bench.md) · [BFCL (Berkeley Function Calling Leaderboard)](bfcl.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/appworld-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/appworld-light.svg" />
  <img alt="AppWorld 主轨道成绩对比图（Test-Challenge TGC (%)）" src="../assets/charts/appworld-light.svg" width="100%" />
</picture>

<sub>Test-Challenge TGC (%) · 23 条已记录结果 · 13 个骨干模型 · 已记录最佳：92.8%（IBM CUGA / GLM-5.3-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/appworld.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、AppWorld Engine 架构、状态单元测试评测、表 1–11 与第 7 节局限性，并直接拉取核验官方实时榜单 JSON（appworld.dev/appworld/leaderboard.json，26 条记录截至 2026-10-28）；未复现实验。

[arXiv:2407.18901](https://arxiv.org/html/2407.18901) · [Official AppWorld Leaderboard (verified 2026-12-05)](https://appworld.dev/appworld/leaderboard) · [Official code](https://github.com/stonybrooknlp/appworld)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Stony Brook 与 AI2 推出的 AppWorld（ACL 2024 Best Resource Paper）是**交互式代码生成 × 大规模跨应用 API 编排**的标志性基石基准，将工具使用从“扁平 JSON 单步调用”彻底提升至“带循环、分页、异常处理与跨库状态变更的 Python 程序化代理”。

- **高保真可控数字世界引擎**：AppWorld Engine（6 万行工程代码）内置 **9** 款相互连通的日常应用（Amazon、Gmail、Venmo、Spotify、Splitwise、Phone、SimpleNote、FileSystem、Supervisor），提供 **457** 个完整 REST 风格 API 及 API 文档探索接口，并模拟约 100 位虚拟用户的真实生活数据、干扰邮件、过期优惠码与边界障碍。
- **对比集场景设计与程序化数据库单元测试**：750 项任务由 250 个场景各实例化 3 个对比变体构成（Train 90、Dev 57、同分布 Test-Normal 168、未见应用组合 Test-Challenge 417）。Test-Challenge 平均需调用 10.5 个唯一 API、累计 **46.8 次 API 调用**（最高 649 次）并编写 **56.9 行 Python 解答代码**。判分采用基于数据库哈希差分的单元测试集（Test-Challenge 平均每题 8.0 条断言，既检验目标达成又防范附带破坏），输出任务完成率 **TGC** 与要求同一场景 3 个对比变体全部通过的严苛场景完成率 **SGC**。
- **相比既有基准的演进意义**：相比简单单步调用的 BFCL v1/v2、无代码控制流的 WorkBench 与 28 个 API 的 τ-bench，AppWorld 首次把“动态翻阅 457 个 API 文档 + 迭代执行 Python 交互代码 + 跨应用状态校验”做成完全离线可复现的统一标尺。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

智能体在交互式 Python Shell 中运行，可先调用 `ApiDocs` 检索相关应用文档，再分步生成并执行 Python 代码与后端数据库交互，直至调用 `task_completed` 或触及最大交互轮数。

- **严格拆分 Test-Challenge 与 Test-Normal 轨道**：Test-Normal（168 题）与应用分布与 Train/Dev 一致，而 Test-Challenge（417 题）包含未在训练集出现的应用组合与更高跨应用复杂度（最多横跨 6 个应用）。本 Radar 遵循官方榜单默认聚焦，以 **Test-Challenge TGC** 作为主轨道，将 Test-Normal TGC 独立建轨，并在主表中同步保留更抗捷径的 SGC。
- **API 检索消融与训练范式区分**：原文表 4 证明 API 检索并非核心瓶颈（给 `GPT-4o ReAct` 提供 Oracle 真实 API 仅将 Test-Challenge TGC 从 30.2% 提至 35.2%），真正的难点在于多步控制流与边界条件处理；同时 2025–2026 年官方榜单同时收录通用智能体架构（IBM CUGA、AtlasHarness、LARA MAS、Button Agent）与基于 AppWorld 训练环境微调/强化学习的专用系统（SynthAPI、ApsaraLab AgentRL、LOOP），比较时必须显式区分训练范式。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

AppWorld 官方实时榜单（appworld.dev/appworld/leaderboard.json，截至 2026-10-28）：Test-Normal（168 题）与未见应用 Test-Challenge（417 题）上的任务完成率（TGC %）与对比集场景全对率（SGC %）。

| 系统 / 模型 | Test-Normal TGC (%) | Test-Normal SGC (%) | Test-Challenge TGC (%) | Test-Challenge SGC (%) |
|---|---|---|---|---|
| IBM CUGA / GLM-5.3-Flash (2026-09) | 93.5 | 91.1 | 92.8 | 84.2 |
| AtlasHarness / GLM-5.3 (2026-10) | 94.0 | 87.5 | 89.5 | 78.4 |
| LARA MAS / Claude Opus 4.7 (2026-09) | 88.7 | 82.1 | 85.6 | 77.0 |
| SynthAPI / Qwen3.5-27B (2026-10) | 88.7 | 83.9 | 83.7 | 71.2 |
| kecaipan capybara / GPT-5.6-Luna (2026-08) | 85.1 | 73.2 | 73.4 | 52.5 |
| Button Agent / Claude Opus 4.6 (2026-03) | 91.1 | 89.3 | 72.4 | 64.8 |
| ApsaraLab AgentRL / Qwen3-14B (2026-02) | 86.9 | 80.4 | 67.6 | 50.4 |
| IBM CUGA / GPT-4.1 (2025-07) | 73.2 | 62.5 | 57.6 | 48.2 |
| LOOP / Qwen2.5-32B (2025-04) | 72.6 | 53.6 | 47.2 | 28.8 |
| ReAct / GPT-4o (2024-07 paper best) | 48.8 | 32.1 | 30.2 | 13.0 |

来源：[leaderboard.json (26 live entries through 2026-10-28, verified 2026-12-05) & Paper Table 3](https://appworld.dev/appworld/leaderboard)。

- **从 30.2% 到 92.8% 的两年跃升**：2024 年 7 月首发时，最强的 `ReAct / GPT-4o` 在 Test-Normal 仅 48.8% TGC（32.1% SGC），在未见应用 Test-Challenge 仅 **30.2% TGC** 与 **13.0% SGC**，开源 `Llama-3-70B` 仅 7.0% TGC，`ToolLLaMA` 与 `CodeAct (Mistral-7B)` 均为 0.0%。经 2025 年 `IBM CUGA / GPT-4.1`（57.6%）与 `LOOP / Qwen2.5-32B`（47.2%）爬坡后，2026 年下半年榜单迎来井喷：`IBM CUGA / GLM-5.3-Flash`（2026-09-07）以 **92.8% Test-Challenge TGC / 84.2% SGC**（Test-Normal 93.5%）登顶，`AtlasHarness / GLM-5.3`（2026-10-21）达 **89.5% TGC**（Test-Normal 94.0% 最高），`LARA MAS / Claude Opus 4.7` 达 **85.6%**，微调开源 27B 模型 `SynthAPI / Qwen3.5-27B` 亦冲上 **83.7%**。
- **TGC 饱和背后的 SGC 残余差距与泛化分裂**：值得注意的是，许多系统在 Test-Normal 与 Test-Challenge 间仍存在剧烈分裂（例如 `RooAGI_agentbuilder_memtune_rl` 在 Test-Normal 高达 76.2% 但在 Test-Challenge 骤降至 15.3%，暴露严重过拟合），且即便是 92.8% 的头名在对比集全对率 SGC 上也仍存在 **8.6 个百分点**落差（84.2%）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

AppWorld 凭借卓越工程质量成为近两年进步最清晰的代码工具基准之一，但 2026 年末突破 92% TGC 意味着其静态 9 应用世界正迈入饱和区。

- **核心边界与混杂因素**：第一，**纯 API/代码界面而无 GUI/视觉操作**——作者第 7 节明确指出，现实中大量应用未开放完善 API 而需通过浏览器或移动端图形界面操作；第二，**单轮指令且无交互式用户澄清**——原版不测试需求模糊时的多轮对话（促使团队随后推出 User-in-the-Loop 扩展 `AppWorld-UL`）；第三，**固定 9 应用模式面临 RL 过拟合风险**——由于开源环境可直接采样强化学习轨迹（如 `ApsaraLab AgentRL`、`SynthAPI`），在未控训练数据边界时高分难以完全区隔通用规划能力与环境内专项记忆。
- **未覆盖缺口与下一坐标**：在 AppWorld 趋近饱和后，下一坐标需转向带真实人类/同事交互的动态多平台企业环境（TheAgentCompany）、真实实时异构 MCP 服务器生态（MCP-Universe / MCP-Bench）及用户协作版 AppWorld-UL。
<!-- EVIDENCE:limitations:END -->
