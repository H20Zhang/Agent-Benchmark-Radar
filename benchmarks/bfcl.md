# BFCL (Berkeley Function Calling Leaderboard)：函数调用与智能体工具评测基石榜单

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **历史论文结果（非首版参考）** · `首版 V1：2024-02-26（ICML 2025 论文汇总表 1）` · [原始来源](https://proceedings.mlr.press/v267/patil25a.html)<br>
> **GPT-4o-2024-11-20 (Prompt) — ICML 2025 Overall Acc: 66.4%** (论文表 1 最佳)；**GPT-4o-2024-11-20 (FC) — ICML 2025 Overall Acc: 65.8%** (论文表 1 原生 FC 最佳)；**Qwen2.5-72B-Instruct (Prompt) — ICML 2025 Overall Acc: 57.0%** (论文表 1 开源最佳)<br>
> <sub>ICML 2025 论文表 1，5,551 条（Single-Turn + Crowd-Sourced + Multi-Turn + Agentic）总准确率（%）；早期 V1 博客（2024-02-26）已随榜单迭代至 V4 覆盖。<em>ICML 2025 论文表 1（含 SQL、单后端 Memory）与当前实时 BFCL V4 榜单（含三后端 Memory、Format Sensitivity 与新权重）协议不同，已分轨记录。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](bfcl.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/bfcl.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🏛️ 基石 (Foundation) · `2024-02-26` |
| **核心考察** | 覆盖 V1 单轮多语言 AST、V2 真实众包多语种查询、V3 有状态多轮执行与 V4 联网搜索/记忆/格式敏感度的行业标准函数调用榜单。 |
| **评测维度** | `函数与 API 调用` · `多轮用户协同交互` · `多步 API 组合编程` · `对话与长期历史` · `网页与实时搜索` · `数据库与表格` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://proceedings.mlr.press/v267/patil25a.html) · [💻 代码](https://github.com/ShishirPatil/gorilla) · [📦 数据](https://huggingface.co/datasets/gorilla-llm/Berkeley-Function-Calling-Leaderboard) · [🌐 项目](https://gorilla.cs.berkeley.edu/blogs/8_berkeley_function_calling_leaderboard.html) · [🏆 榜单](https://gorilla.cs.berkeley.edu/leaderboard.html) · [📊 结构化结果 JSON](../data/results/bfcl.json) · [📚 引用 935](https://openalex.org/W7238670041) |
| **相关评测** | [MultiVerse](multiverse.md) · [τ-Knowledge](tau-knowledge.md) · [τ²-Bench](tau2-bench.md) · [Context2Agent Bench](context2agent-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bfcl-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bfcl-light.svg" />
  <img alt="BFCL (Berkeley Function Calling Leaderboard) 主轨道成绩对比图（BFCL V4 Overall Acc (%)）" src="../assets/charts/bfcl-light.svg" width="100%" />
</picture>

<sub>BFCL V4 Overall Acc (%) · 30 条已记录结果 · 20 个骨干模型 · 已记录最佳：77.47%（FC / Claude Opus 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/bfcl.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 ICML 2025 正式论文全文（PMLR 267:48371–48392，含表 1–3 与附录 A–J）及官方 V1/V3/V4 协议文档，并直接拉取核验实时 BFCL V4 榜单数据（data_overall.csv，109 个模型）；未复现实验。

[ICML 2025 (PMLR 267)](https://proceedings.mlr.press/v267/patil25a.html) · [Live BFCL V4 Leaderboard (verified 2026-12-05)](https://gorilla.cs.berkeley.edu/leaderboard.html) · [Official code](https://github.com/ShishirPatil/gorilla)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

UC Berkeley Gorilla 团队推出的 BFCL（Berkeley Function Calling Leaderboard）自 2024 年 2 月 26 日 V1 首发至 ICML 2025 正式论文与实时 V4 榜单，已成为全球大模型评测函数调用（Function Calling）能力的事实行业标准。

- **四代演进与测量对象扩张**：**V1（2024-02-26）** 首创跨 Python、Java、JavaScript 与 REST API 的单轮 Simple/Multiple/Parallel/Parallel-Multiple 函数调用与 Irrelevance 拒答评测，提出无需实际执行即可高保真替代的**抽象语法树（AST）子串匹配**；**V2 Live（2024-08-14）** 从 64,517 条真实用户查询中去重精修出 2,251 条覆盖 15+ 语言的众包样本以检测静态集污染；**V3 Multi-Turn（2024-09-19）** 引入 8 套自定义有状态 API（车控、交易、旅行、文件系统、消息、Twitter、票务、数学）共 800 题（Base、Miss Func、Miss Param、Long Context 各 200 题），联合终态检查与最小可行响应轨迹检查；**V4 Agentic（2025-07-17）** 进一步加入 DuckDuckGo 多跳联网搜索、三后端持久化记忆（KV / Vector / Recursive Summarization）与 Prompt 格式敏感度评测。
- **污染诊断机制**：ICML 2025 论文表 2–3 通过对比静态单轮集与半年后采集的众包集困惑度及字符级负对数似然（Char-NLL），揭示专用微调模型 `Salesforce xLAM-7B` 的 Char-NLL 从 0.340 恶化至 0.427（PPL 3.67→5.09），成为工具调用领域最早的实证污染体检。
- **相比既有基准的演进意义**：相较于依赖易失效 RapidAPI 与 ChatGPT 裁判的 ToolBench，以及仅覆盖 2 个客服域的 τ-bench，BFCL 以全确定性 AST + 状态验证打通了从“单轮语法正确”到“有状态多轮与记忆/搜索智能体”的连续评测阶梯。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

BFCL 官方代码库统一提供原生工具接口（**FC 模式**，函数定义通过 `tools` 字段传入）与提示词约束（**Prompt 模式**，在系统提示词中规定 Python 可调用语法输出）两条评测通道，并同步统计全套调用美元成本与平均/P95 延迟。

- **严格版本隔离与评分机制**：ICML 2025 论文（5,551 题，含 SQL 子集）与实时 BFCL V4 榜单（109 个模型，含三后端 Memory 与 Format Sensitivity 指标）采用不同的题库构成与总分加权，因此本 Radar 将实时 V4 Overall Acc 作为主轨道，将 V3 有状态多轮（Multi Turn Acc，800 题）与 ICML 2025 论文表 1 分别置于独立辅助轨道。
- **FC vs. Prompt 解码机制差异**：论文第 5.1 节实证发现，Prompt 模式的解析失败数是 FC 模式的 3 倍以上（412.93 vs. 182.5 / 4,251 题），但在成功解码的复杂多函数与跨语言（Java/JS）任务中，FC 模式的严格结构约束反而增加调用数量错误（77.5 vs. 21），导致同一基座在两种模式下排名分化（如实时 V4 中 `Gemini-3-Pro-Preview` Prompt 72.51% 高于 FC 68.14%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方实时 BFCL V4 榜单（data_overall.csv，109 个模型，2026-12-05 核验），展示 Overall Acc 及 Non-Live AST、Live、Multi-Turn、Web Search、Memory 五大分项得分（%）。

| 系统 / 模型 | Overall (%) | Non-Live (%) | Live (%) | Multi-Turn (%) | Web Search (%) | Memory (%) |
|---|---|---|---|---|---|---|
| Claude-Opus-4-5-20251101 (FC) | 77.47 | 88.58 | 79.79 | 68.38 | 84.50 | 73.76 |
| Claude-Sonnet-4-5-20250929 (FC) | 73.24 | 88.65 | 81.13 | 61.37 | 81.00 | 64.95 |
| Gemini-3-Pro-Preview (Prompt) | 72.51 | 90.65 | 83.12 | 60.75 | 80.00 | 61.72 |
| GLM-4.6 (FC thinking) | 72.38 | 87.56 | 80.90 | 68.00 | 77.50 | 55.70 |
| Grok-4-1-fast-reasoning (FC) | 69.57 | 88.27 | 78.46 | 58.87 | 82.50 | 53.98 |
| Claude-Haiku-4-5-20251001 (FC) | 68.70 | 86.50 | 78.68 | 53.62 | 83.50 | 54.41 |
| Gemini-3-Pro-Preview (FC) | 68.14 | 85.75 | 81.72 | 63.12 | 68.50 | 54.84 |
| o3-2025-04-16 (Prompt) | 63.05 | 81.94 | 73.21 | 62.25 | 50.50 | 51.83 |
| GPT-5.2-2025-12-11 (FC) | 55.87 | 81.85 | 70.39 | 28.12 | 75.50 | 45.81 |
| xLAM-2-32b-fc-r (FC) | 54.66 | 89.60 | 75.50 | 69.50 | 25.50 | 20.86 |

来源：[data_overall.csv (BFCL V4 Live Leaderboard, verified 2026-12-05)](https://gorilla.cs.berkeley.edu/leaderboard.html)。

- **核心对比支持的结论**：截至 2026-12-05，实时 BFCL V4 榜单头名 `Claude-Opus-4-5-20251101 (FC)` 达到 **77.47%**，领先第二名 `Claude-Sonnet-4-5`（73.24%）、`Gemini-3-Pro-Preview (Prompt)`（72.51%）与开源权重头名 `GLM-4.6 (FC thinking)`（72.38%）。横向对比分项可见明显的难度梯度：头部模型在 Non-Live 单轮 AST 上已普遍突破 87%–90%，在 Live 众包集上达 78%–83%，但在 V3 有状态多轮（60%–68%，`GPT-5.2 (FC)` 仅 28.12%）与 V4 记忆管理（45%–73%，`o3` 为 51.83%、`GPT-5.2` 为 45.81%）仍存在显著未饱和空间。
- **专用微调模型在 V3 vs. V4 上的显著分化**：单独观察 V3 Multi-Turn 轨道（800 题），专用函数调用模型 `xLAM-2-70b-fc-r` 以 **77.38%** 领跑全榜（`xLAM-2-32b-fc-r` 69.50%），高于通用前沿模型 `Claude-Opus-4-5`（68.38%）；但切入 V4 Agentic 后，`xLAM-2-32b` 在 Web Search（25.50%）与 Memory（20.86%）大幅跌落，总分仅 54.66%，说明纯函数调用 SFT 并不能自动迁移至通用搜索与记忆管理。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

BFCL V4 仍是函数调用领域最具公信力的确定性基准，但其分数衡量的是标准化 JSON/Python 工具接口下的单智能体调用精度，不能直接等同于真实企业多应用或对抗环境下的端到端工作流可靠性。

- **核心边界与混杂因素**：第一，**版本协议演进带来的不可比性**——许多模型厂商在技术报告中混用 V2、V3 与 V4 总分或只报单轮 AST，极易掩盖多轮与记忆短板；第二，**FC vs. Prompt 与格式敏感度混杂**——同一模型在工具描述格式微调或切换 FC/Prompt 模式时得分波动可达 4–10 个百分点；第三，**模拟环境与无用户协同**——V3 多轮使用固定轮次脚本而非动态用户模拟器，不涉及用户目标模糊、企业合规策略博弈或真实多服务器 MCP 异构延迟；第四，**V4 Web Search 依赖实时搜索引擎**，存在时间漂移。
- **未覆盖缺口与下一坐标**：函数调用评测的下一阶段需与真实企业策略对话（τ-bench / τ²-Bench）、高密度跨应用编程（AppWorld）、实时多 MCP 服务器编排（MCP-Universe / MCP-Bench）及提示词注入防御（AgentDojo）形成互补矩阵。
<!-- EVIDENCE:limitations:END -->
