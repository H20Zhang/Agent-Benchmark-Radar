# MCP-Atlas：基于真实 MCP 服务器的大规模跨工具编排基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-01-31` · [原始来源](https://arxiv.org/html/2602.00933v1)<br>
> **Claude Opus 4.5 — Pass Rate (v1): 62.3%** (首版论文最佳（均覆盖率 78.5%）)；**Gemini 3 Pro — Pass Rate (v1): 54.1%** (首版论文次席（均覆盖率 73.2%）)<br>
> <sub>表3（2026-01 原版协议），1,000 项跨 36 台真实 MCP 服务器任务，Gemini 2.5 Pro 原子声明裁判（覆盖率 >=75% 判通过），20 轮上限。<em>Scale 于 2026 年 4 月升级实时榜单裁判、新增瞬时重试并将 20 轮上限改为 100 次工具调用，新版实时榜已达 90.7%（不可与首版 62.3% 直接混排）。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mcp-atlas.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mcp-atlas.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-01-31` |
| **核心考察** | Scale AI 构建的 1,000 项跨服务器真实 MCP 工具调用基准（36 台生产 MCP 服务器、220 个工具，含 500 公开 + 500 私有留出题），在不提及工具名的自然语言请求与干扰工具池下以原子声明覆盖率判分。 |
| **评测维度** | `函数与 API 调用` · `MCP 与多工具编排` · `多步 API 组合编程` · `网页与实时搜索` · `数据库与表格` · `代码与研究仓库` · `多源与异构数据` · `回答质量` · `执行成功` · `轨迹质量` · `效率与成本` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.00933v1) · [💻 代码](https://github.com/scaleapi/mcp-atlas) · [📦 数据](https://huggingface.co/datasets/ScaleAI/MCP-Atlas) · [🏆 榜单](https://scale.com/leaderboard/mcp_atlas) · [📊 结构化结果 JSON](../data/results/mcp-atlas.json) · [📚 引用 70](https://www.semanticscholar.org/paper/ca23c337b804f33f8a11f50edda785b8d6b860fa) |
| **相关评测** | [DynamicMCPBench](dynamicmcpbench.md) · [MCP-Bench](mcp-bench.md) · [MCP-Universe](mcp-universe.md) · [MCPEvol-Bench](mcpevol-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mcp-atlas-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mcp-atlas-light.svg" />
  <img alt="MCP-Atlas 主轨道成绩对比图（Pass Rate (%, v2 live)）" src="../assets/charts/mcp-atlas-light.svg" width="100%" />
</picture>

<sub>Pass Rate (%, v2 live) · 28 条已记录结果 · 27 个骨干模型 · 已记录最佳：90.7%（MCP-Atlas v2 Harness / Gemini 4 Argon） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mcp-atlas.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、36 台真实 MCP 服务器与干扰构造、声明覆盖判分协议、表 1–11 及局限性讨论，并核验官方 GitHub 仓库、HuggingFace 500 题公开数据集与 Scale 官方实时榜单（含 2026 年 4 月协议升级说明）；未复现实验。

[arXiv:2602.00933v1](https://arxiv.org/html/2602.00933v1) · [Official code](https://github.com/scaleapi/mcp-atlas) · [Official public 500-task dataset](https://huggingface.co/datasets/ScaleAI/MCP-Atlas) · [Scale live leaderboard (2026-12-05)](https://scale.com/leaderboard/mcp_atlas)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

MCP-Atlas（Scale AI）针对 2025 年首批 MCP 基准面临的“小规模手写验证器不足 250 题 vs. 大规模自动生成/整体 LLM 裁判失真”两难，构建了 2026 年首个千题级真实服务器 MCP 能力坐标。

- **千题规模、36 台生产 MCP 服务器与干扰池**：基准包含 1,000 项人工多轮审核任务（500 题公开发布于 HuggingFace，500 题私有留出防过拟合），运行于 36 台版本锁定的真实容器化 MCP 服务器（220 个工具，零模拟桩），覆盖基础搜索、分析数据库、办公协作、金融行情与代码仓库五大桶。每题仅暴露 10–25 个受控工具（3–7 个目标工具来自至少 2 台不同服务器 + 5–10 个同类别/同服务器高混淆干扰工具），单轮自然语言提示严禁出现服务器或工具名，逼迫模型自主完成 3–6 步跨服务器发现、参数化与约 1/3 含条件分支的组合调用。
- **原子声明覆盖率判分与四类内部诊断**：主评分不依赖固定调用路径或整体风格打分，而是将参考答案拆解为独立可核验的原子事实声明，按每条声明满足度（1 / 0.5 / 0）计算覆盖率，并以 0.75 为通过阈值（表 10 证明阈值在 0.65–0.85 间模型排序 Spearman `≥ 0.98`）；同时在内部对全部失败案例归因为工具使用（均值 56.7%，其中“未调工具”占 36.0%）、任务理解（30.3%）、回复质量（8.5%）与逻辑错误（4.5%）四类诊断标签。
- **相比既有基准的演化**：表 1 对比显示，MCP-Universe（231 题）、MCP-Bench（104 题）、Toolathlon（108 题）与 MCPMark（127 题）规模受限，而 MCPEval 与 MCP-RADAR 依赖自动生成或混合模拟；MCP-Atlas 以人工双审千题 + 真实容器 + 50% 私有榜单形成 2026 年最广泛引用的 MCP 工具能力标尺。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

所有模型通过统一的轻量级 MCP 客户端封装在隔离容器与白名单网络出口中运行，原样暴露工具 JSON Schema 并强制类型校验。特别需要严格区分前后两版官方评测协议：

- **2026 年 1 月论文原版协议（v1，表 3）**：评测 13 款模型，设置 20 轮交互上限、无瞬时工具错误自动重试，由 `Gemini 2.5 Pro` 担任原子声明裁判与失败归因裁判（100 题三人盲审多数票一致率 78%）。
- **2026 年 4 月官方实时榜单升级协议（v2，scale.com/leaderboard/mcp_atlas）**：Scale 官方声明于 2026 年 4 月升级了评分裁判、新增瞬时工具故障重试机制，并将 20 轮上限改为单任务 100 次最大工具调用预算（例如 `Claude Opus 4.5` 由原版 62.3% 升至新版高强度 69.8%）。本雷达严格将原版论文表 3 与 2026 年 4 月后实时榜单拆分为独立轨道，绝不跨协议混排。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

论文表3（v1 初始协议，2026-01-31）：全部 1,000 题、Gemini 2.5 Pro 原子声明裁判、20 轮上限、覆盖率 >=75% 判通过的通过率（%）与平均声明覆盖率（%）。（注：2026-04 升级后官方实时榜单 v2 见结构化结果 JSON 主轨道，Gemini 4 Argon 已达 90.7%。）

| 系统 / 模型 | v1 通过率（%） | v1 平均覆盖率（%） |
|---|---|---|
| Claude Opus 4.5 | 62.3 | 78.5 |
| Gemini 3 Pro | 54.1 | 73.2 |
| GPT-5 | 44.5 | 61.7 |
| Claude Sonnet 4.5 | 43.8 | 62.1 |
| o3 Pro (high) | 43.6 | 66.9 |
| Claude Opus 4.1 | 40.9 | 64.9 |
| Claude Sonnet 4 | 35.6 | 57.3 |
| GLM-4.5 Air | 34.0 | 60.5 |
| Kimi K2 Instruct | 23.9 | 50.4 |
| Qwen3-235B-A22B | 12.0 | 29.0 |
| Gemini 2.5 Pro | 8.8 | 30.7 |
| GPT-4o | 7.2 | 28.5 |
| Gemini 2.5 Flash | 3.4 | 17.8 |

来源：[Table 3; Table 6 and Scale live leaderboard (v2, 2026-12-05)](https://arxiv.org/html/2602.00933v1)。

- **结果支持的核心结论**：在 2026 年 1 月原版协议下，最强模型 `Claude Opus 4.5` 仅通过 62.3%（覆盖率 78.5%），`Gemini 3 Pro` 54.1%，`GPT-5` 44.5%，金融与代码桶明显难于分析桶（表 6：Opus 4.5 在分析桶 71.5% 而在代码桶 55.8%），且 56.7% 的失败源自未调工具或参数错误。经过 2026 年一年工具微调演进叠加 Scale 4 月协议升级（100 次工具调用与重试），官方实时榜单截至 2026-12-05 已出现大面积跨越 80% 饱和线：`Gemini 4 Argon` 达 90.7%，`Muse Spark 1.1` 88.1%，`Claude Fable 5.1` 87.2%，`Claude Opus 5 (xhigh)` 85.8%，`Qwen3.8-2.4T-A95B (xhigh)` 84.5%，`GLM 5.3` 84.2%。
- **协议变迁的解读警示**：实时榜单 v2 的 90.7% 不能与原版论文 v1 的 62.3% 做简单减法归因为纯模型进步——仅协议放宽（重试 + 100 次调用 + 新裁判）就使同一模型 `Claude Opus 4.5` 提升了 +7.5 个百分点（62.3% → 69.8%）。这也说明单轮只读信息检索型 MCP 编排在 2026 年底已趋于饱和，前沿挑战正向状态写操作、并发冲突与多轮协作转移。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数衡量的是单轮自然语言指令下跨真实 MCP 服务器的信息收集与答案综合能力，不验证持久化后端状态变更或副作用安全。

- **边界与混杂因素**：第一，2026 年 4 月实时榜单升级了裁判、重试与调用预算，导致 v1 与 v2 分数不可直接混比；第二，评分完全落在最终文本回答的原子声明上（原版 Gemini 2.5 Pro 裁判与人工多数票一致率为 78%，且存在 22% 边界分歧，同时可能对同家族 Gemini 输出存微弱风格亲和）；第三，公开集仅包含 500 题且不含内部诊断流水线，第三方难以复现私有 500 题与完整失败分类；第四，依赖外部真实 API 的 MCP 服务器随时间面临数据漂移与限流风险。
- **未覆盖缺口与下一步控制**：后续 MCP 基准需转向带确定性后端状态与副作用检查的多轮写任务（如 Thinkingbox、EnterpriseSim）、引入 `pass^k` 重复可靠性并公开版本化的裁判校准基准。
<!-- EVIDENCE:limitations:END -->
