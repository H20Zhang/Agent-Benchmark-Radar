# MCP-Universe：真实在线多服务器 MCP 执行校验前沿基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-08-20` · [原始来源](https://arxiv.org/html/2508.14704)<br>
> **GPT-5 (ReAct) — Overall Success Rate: 43.72%** (Avg Eval 60.23% / Financial 67.50%)；**Grok-4 (ReAct) — Overall Success Rate: 33.33%** (Avg Eval 49.01% / Browser 41.03%)；**Claude-4.0-Sonnet (ReAct) — Overall Success Rate: 29.44%** (Avg Eval 50.61% / Financial 55.00%)<br>
> <sub>原文表 3（统一 ReAct 智能体流水线，231 项执行校验任务，11 个真实 MCP 服务器），14+ 款首发模型总体成功率（Overall SR %）。<em>此处冻结 2025-08 原文表 3 ReAct 首发基准线；官方实时榜单后续新增的 Function Calls 轨道（最高 Gemini-3-Pro-Preview 44.59%）与 ReAct 更新（GPT-5-High 44.16%）均分轨记录于 data/results/mcp-universe.json。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mcp-universe.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mcp-universe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2025-08-20` |
| **核心考察** | Salesforce 推出的真实多服务器 MCP 执行校验基准，覆盖 11 个在线 MCP 服务器、6 大领域与 231 项高难任务，以代码级动态校验器持续追踪 Function Calls 与 ReAct 实时榜单。 |
| **评测维度** | `函数与 API 调用` · `MCP 与多工具编排` · `职场办公自动化` · `多步 API 组合编程` · `网页与实时搜索` · `代码与研究仓库` · `多源与异构数据` · `回答质量` · `执行成功` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2508.14704) · [💻 代码](https://github.com/SalesforceAIResearch/MCP-Universe) · [🏆 榜单](https://mcp-universe.github.io/) · [📊 结构化结果 JSON](../data/results/mcp-universe.json) · [📚 引用 133](https://www.semanticscholar.org/paper/6935b713ca7e42dfa2ec93b0adacc16b291edc1d) |
| **相关评测** | [MCP-Bench](mcp-bench.md) · [MCP-Atlas](mcp-atlas.md) · [AppWorld](appworld.md) · [DynamicMCPBench](dynamicmcpbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mcp-universe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mcp-universe-light.svg" />
  <img alt="MCP-Universe 主轨道成绩对比图（Overall Success Rate (%)）" src="../assets/charts/mcp-universe-light.svg" width="100%" />
</picture>

<sub>Overall Success Rate (%) · 42 条已记录结果 · 23 个骨干模型 · 已记录最佳：44.59%（Native Function Calls / Gemini 3 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mcp-universe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 11 个真实 MCP 服务器接入、执行校验器代码样例、表 1–6 与长上下文/未知工具分析，并直接抓取官方实时榜单（mcp-universe.github.io）Function Calls、ReAct 与 Agent Framework 三张完整榜单；未复现实验。

[arXiv:2508.14704](https://arxiv.org/html/2508.14704) · [Official Live Leaderboard (2026-12-05)](https://mcp-universe.github.io/) · [Official code](https://github.com/SalesforceAIResearch/MCP-Universe)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Salesforce AI Research 发布的 MCP-Universe 是 Model Context Protocol（MCP）协议兴起后最具代表性的**真实在线服务器 × 确定性执行校验**前沿基准：与早期依赖模拟接口或 LLM 主观裁判的 MCP 测试集不同，它把智能体直接接入 11 个真实生产级 MCP 服务器，并用实时执行代码验证结果。

- **6 大真实应用域 × 11 个 MCP 服务器 × 231 项过滤难题**：涵盖 **Location Navigation**（Google Maps）、**Repository Management**（GitHub MCP）、**Financial Analysis**（Yahoo Finance + Calculator + Date）、**3D Designing**（Blender MCP）、**Browser Automation**（Playwright MCP）与 **Web Searching**（Google Search + Fetch + Notion + Weather）。作者显式剔除了“不调 MCP 就能答出”或“5 次重试内即可轻松通过”的简单题，最终保留 231 项高难任务。
- **三层执行校验器告别 LLM-as-a-Judge 漂移**：每项任务配备程序化 **Format Evaluator**（输出结构校验）、**Static Evaluator**（精确值/状态校验）与 **Dynamic Evaluator**（评测当下实时调用同一 MCP 工具拉取最新股价、GitHub 分支/PR 状态或地图坐标作为动态真值，例如附录表 13 的 `github_check_branches_exist` 与 `check_quant_investment_task_output`），从根源上抗记忆污染。
- **相比既有基准的演化**：MCP-Universe 将“工具调用评测”从封闭静态函数列表（BFCL）推进到了开放协议生态下的真实异构工具编排（含 3D 建模、真实浏览器、真实 GitHub 写操作与动态金融数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

论文主表（表 3）最初在统一 ReAct 管道下评测了 14+ 款主流闭源与开源模型；官方随后在实时榜单页面（https://mcp-universe.github.io/）扩展并严格区分了三条轨道：**LLM (w/ Function Calls)**（21 款模型）、**LLM (w/ ReAct)**（28 款模型）与 **Enterprise Agent Frameworks**（OpenAI Agent SDK、Cursor Agent 1.4.5、HarmonyReAct 等 8 个配置）。

- **主轨选择与三轨隔离**：鉴于现代前沿模型普遍优先通过原生函数调用协议对接 MCP 工具 Schema，本 Radar 以官方实时榜单的 **Function Calls 轨道**作为主轨道，并将 **ReAct 轨道**（含论文首发 SOTA `GPT-5-Medium` 43.72%）与 **Agent Framework 轨道**严格分轨保存。
- **长上下文与未知工具专项诊断（第 4.3–4.5 节）**：论文揭示随着挂载 MCP 服务器增多、工具返回 JSON 迅速撑满上下文，以及遇到未见过的新工具（如 Blender 3D 材质节点、GitHub 分支操作），模型成功率呈显著衰减。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方实时榜单 LLM (w/ Function Calls) 轨道（231 题）：列出前 12 款模型的总体成功率（Overall SR %）、平均校验器通过分（Avg Eval %）、金融分析（Fin %）与仓库管理（Repo %）分项。

| 系统 / 模型 | 总成功率 (%) | 平均校验分 (%) | 金融分析 (%) | 仓库管理 (%) |
|---|---|---|---|---|
| Gemini-3-Pro-Preview | 44.59 | 61.67 | 82.50 | 18.18 |
| GPT-5-Medium | 41.99 | 59.29 | 60.00 | 30.30 |
| Grok-4.1-Fast | 40.69 | 60.58 | 85.00 | 15.15 |
| Claude-4.5-Sonnet | 35.06 | 54.38 | 80.00 | 12.12 |
| Claude-4.0-Sonnet | 32.90 | 52.61 | 77.50 | 6.06 |
| Grok-4-Fast | 32.47 | 52.20 | 80.00 | 6.06 |
| Claude-4.0-Sonnet-Thinking | 31.60 | 50.83 | 72.50 | 6.06 |
| Kimi-K2-Thinking | 26.41 | 45.23 | 60.00 | 12.12 |
| Claude-4.5-Haiku | 26.41 | 44.63 | 60.00 | 12.12 |
| GPT-OSS-120B | 25.54 | 39.78 | 42.50 | 15.15 |
| Grok-Code-Fast-1 | 24.68 | 43.89 | 57.50 | 12.12 |
| GLM-4.6 | 20.78 | 35.87 | 47.50 | 12.12 |

来源：[Official Live Leaderboard · Table 2 (Function Calls, checked 2026-12-05)](https://mcp-universe.github.io/)。

- **核心对比支持的结论**：截至 2026-12-05 核验，无论 Function Calls 还是 ReAct 轨道，**没有任何模型突破 45% 总体成功率**——在 Function Calls 主轨上，`Gemini-3-Pro-Preview` 以 **44.59%**（平均校验分 61.67%）居首，`GPT-5-Medium`（**41.99%**）、`Grok-4.1-Fast`（**40.69%**）与 `Claude-4.5-Sonnet`（**35.06%**）位列第一梯队；开源阵营最高仅 `Kimi-K2-Thinking`（**26.41%**）与 `GPT-OSS-120B`（**25.54%**）。在 ReAct 辅助轨上，`GPT-5-High` 达 **44.16%**、`GPT-5-Medium` 达 **43.72%**，`Grok-4`（33.33%）居次。
- **领域极端不均衡与框架效应**：跨 6 域拆解显示，顶尖模型在金融分析（`Grok-4.1-Fast` 85.00%、`Gemini-3-Pro-Preview` 82.50%）和 3D 设计（52.63%）上已展现强执行力，但在 **Repository Management（GitHub 真实建仓/分支/PR 流程）上普遍惨跌至 6%–18%**（仅 `GPT-5-Medium` 达 30.30%）。在企业框架对比（表 5）中，`OpenAI Agent SDK` 将 `o3` 从 ReAct 的 26.41% 提至 **31.60%**，而 `Cursor Agent 1.4.5` 在网页检索上反跌至 7.27%（总分 26.41% 低于同基座 ReAct 的 29.44%），证明通用编程 Agent 脚手架不能自动迁移到广义 MCP 任务。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

MCP-Universe 确立了真实执行式 MCP 评测的最高现实度，但其强外部实时依赖带来不可忽视的复现与扩展代价。

- **核心边界与混杂因素**：第一，**外部在线 API 时效漂移与限流**——直接依赖 Google Maps、GitHub、Yahoo Finance 与实时网页，长期运行受第三方密钥配额、网页反爬改版与服务中断影响；第二，**跨轨道模型排名倒挂**——例如 `GPT-5-Medium` 在 ReAct 下（43.72%）高于原生 FC（41.99%），而 `Claude-4.0-Sonnet` 正好相反（FC 32.90% vs. ReAct 29.44%），说明工具协议适配度与基座能力强烈耦合；第三，**任务偏单域多工具**——多数任务集中于单一业务域内的 MCP 服务器，跨多服务器联合编排密度低于同月发布的 MCP-Bench。
- **未覆盖缺口与下一坐标**：将 MCP-Universe 的代码级执行校验与 MCP-Bench 的 2–3 服务器跨域模糊编排及可控回放代理结合，是 2026 年 MCP 评测演进的关键方向。
<!-- EVIDENCE:limitations:END -->
