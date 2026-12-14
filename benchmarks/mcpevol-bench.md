# MCPEvol-Bench：面向 MCP 服务器动态版本演化的多工具智能体适应性基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-07-16` · [原始来源](https://arxiv.org/html/2607.14642v1)<br>
> **Claude-Opus-4-6 — Evolutionary Competency Score (ECS, 0–10): 6.09** (12模型最高 ECS（Late TF 6.77）)；**Claude-Sonnet-4-6 — Evolutionary Competency Score (ECS, 0–10): 5.22** (12模型次高 ECS（Late TF 6.18）)<br>
> <sub>表3（201 项跨服务器任务、123 台多版本 MCP 服务器、Early/Middle/Late 三阶段，DeepSeek-Chat 1–10 裁判）的 12 模型演化胜任分 ECS（0–10）与 Late 阶段完成度。<em>主榜基于 DeepSeek-Chat 1–10 裁判打分，GPT-5.4 与 Claude-Sonnet-4-6 经 5 轮演化分别下滑 13.7% 与 14.4%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mcpevol-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mcpevol-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-07-16` |
| **核心考察** | 基于对 1,869 个远程端点与 515 个 NPM MCP 仓库（9,273 历史版本）的实证演化分析，构建覆盖 123 台多版本 MCP 服务器、1,272 个工具与 201 项跨服务器任务的 11 类源码级变异基准，以演化胜任分（ECS）评测 12 个模型跨版本工作流稳定性。 |
| **评测维度** | `函数与 API 调用` · `MCP 与多工具编排` · `多步 API 组合编程` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `可执行验证` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2607.14642v1) · [💻 代码](https://github.com/Octobrist/MCPEvol-Bench) · [📊 结构化结果 JSON](../data/results/mcpevol-bench.json) · [📚 引用 3](https://www.semanticscholar.org/paper/c137925d1721ea02176f9de716fe67e16d239d78) |
| **相关评测** | [DynamicMCPBench](dynamicmcpbench.md) · [MCP-Atlas](mcp-atlas.md) · [MultiVerse](multiverse.md) · [GraphToolBench](graphtoolbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mcpevol-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mcpevol-bench-light.svg" />
  <img alt="MCPEvol-Bench 主轨道成绩对比图（Evolutionary Competency Score (ECS, 0–10)）" src="../assets/charts/mcpevol-bench-light.svg" width="100%" />
</picture>

<sub>Evolutionary Competency Score (ECS, 0–10) · 24 条已记录结果 · 12 个骨干模型 · 已记录最佳：6.09（Multi-turn MCP Loop / Claude Opus 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mcpevol-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 1,869 远程端点与 515 仓库 9,273 版本的实证演化分析、11 类 AST 源码变异算子、201 题任务合成、表 1–11（含 12 模型三阶段主表、真实历史版本表 5、智能体认知模块消融表 4 与裁判人类一致性表 8），并核验官方 GitHub 仓库在线；未复现演化部署。

[arXiv:2607.14642v1](https://arxiv.org/html/2607.14642v1) · [Official code and benchmark](https://github.com/Octobrist/MCPEvol-Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

MCPEvol-Bench 抓住既有 MCP 基准普遍忽略的现实维度——MCP 工具接口在真实生产中持续高频演进——通过大规模实证监测与源码级迭代变异，测量智能体在工具集演化后维持原有工作流完整性的适应能力。

- **大规模 MCP 演化实证与 11 类 AST 源码变异算子**：作者连续 12 周监测 Smithery 上 1,869 个远程 MCP 端点（可用率从 72.7% 跌至 52.0%）并追踪 515 个 NPM MCP 仓库的 9,273 个历史版本（54.6% 的初始工具被修改或废弃），提炼出覆盖 **TOOL**（工具新增、替换、删除、整合）、**PARAM**（灵活扩展、约束变异、参数精简、接口重构）与 **DESC**（工具/参数/联合描述更新）三层的 11 类变异算子。为避免历史旧版依赖失效导致无法部署，框架用 AST 锚定 `server.tool` 注册片段，由 Claude-Opus-4-5 在保持向后兼容的前提下迭代修改源码，再由 DeepSeek-Chat 生成多测试用例做功能完整性验证，产出 Early（原版）、Middle（演化 3 轮）与 Late（演化 5 轮）三代可运行 NPM MCP 套件。
- **跨服务器任务构造与演化胜任分（ECS）**：从 9 大功能域的 123 台无密钥 MCP 服务器（1,272 个工具）随机抽取 2–5 台同域服务器合成 201 项跨服务器任务（平均上下文 25.90 工具、调用 4.37 次、涉及 3.76 台服务器），并经可解性 >=9.0/10、实用性 >=6.0/10 与人工复核过滤。除三阶段完成度外，基准提出综合平均分与跨版本波动的 `ECS = μ_TF × (1 - σ/μ)`，防止弱模型因三阶段同样低分（零方差）而虚高。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

每项任务在 Early、Middle、Late 三个 MCP 服务器版本上使用固定候选服务器池运行（刻意绕开动态工具检索，以纯粹隔离工具演化影响），并沿用 MCP-Bench 评分协议由默认裁判 DeepSeek-Chat 依据指令、执行轨迹与最终回答按 1–10 标度给出 **Task Fulfillment** 与 **Planning Effectiveness** 两项得分。

- **12 模型全量对照与裁判一致性核验**：表 3 覆盖 6 个商业模型（GPT-5.4、GPT-5.1、GPT-4o、Claude-Opus-4-6、Claude-Sonnet-4-6、Gemini-2.5-Pro）、2 个长推理模型（o3、Claude-Sonnet-4-5-thinking）与 4 个开源模型（Gemma-4-31B-it、Qwen3.5-27B、Llama-3.3-70B、Qwen3.5-9B），表 7 报告三阶段方差（0.03–0.18）；表 8 证实 DeepSeek-Chat、Gemini-2.5-Pro 与 GPT-4o-mini 与人类专家排序的相关系数 `ρ̄` 达 0.73–0.85。
- **真实历史版本对照与认知模块消融**：表 5 在 50 个可部署的真实历史 MCP 服务器版本（86 项任务）上验证前沿模型真实衰减；表 4 在 Late 阶段为 GPT-5.4 分别叠加 Reflection、Plan 与 Memory 认知模块，测试架构补救幅度。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表3：12 个 LLM 在 MCPEvol-Bench 201 项跨服务器任务上经 Early（原版）、Middle（3 轮变异）与 Late（5 轮变异）三阶段的 Task Fulfillment（1–10，DeepSeek-Chat 裁判）及演化胜任分 ECS（0–10）。

| 系统 / 模型 | Early TF | Middle TF | Late TF | ECS（0–10） |
|---|---|---|---|---|
| Claude-Opus-4-6 | 7.15 | 6.93 | 6.77 | 6.09 |
| Claude-Sonnet-4-6 | 7.22 | 6.61 | 6.18 | 5.22 |
| GPT-5.4 | 7.23 | 6.74 | 6.24 | 5.20 |
| Claude-Sonnet-4-5-thinking | 6.40 | 6.13 | 5.72 | 4.52 |
| Gemma-4-31B-it | 5.05 | 5.19 | 5.16 | 4.45 |
| GPT-5.1 | 6.28 | 5.94 | 5.32 | 4.32 |
| o3 | 5.79 | 5.23 | 5.07 | 4.24 |
| Gemini-2.5-pro | 5.73 | 5.20 | 4.96 | 3.84 |
| GPT-4o | 5.24 | 5.03 | 4.43 | 3.80 |
| Qwen3.5-27B | 4.46 | 4.55 | 4.13 | 3.78 |
| Llama-3.3-70B | 3.84 | 3.88 | 3.93 | 3.56 |
| Qwen3.5-9B | 3.38 | 3.21 | 3.41 | 3.20 |

来源：[Table 3 (Performance across Three Evolution Stages) & Tables 4–5](https://arxiv.org/html/2607.14642v1)。

- **结果支持的核心结论**：在原版（Early）服务器上，GPT-5.4（7.23）、Claude-Sonnet-4-6（7.22）与 Claude-Opus-4-6（7.15）几乎并驾齐驱，但历经 5 轮向后兼容演化后显著分化——GPT-5.4 与 Claude-Sonnet-4-6 分别下跌 **13.7%**（至 6.24）与 **14.4%**（至 6.18），GPT-5.4 规划有效性更从 5.71 骤降至 3.87；唯有 Claude-Opus-4-6 保持高度稳健（Late 6.77），以 **ECS 6.09** 领先第二名近 0.9 分。开源模型 Gemma-4-31B-it 虽起跑较低（5.05），但跨版本几乎无退化（Late 5.16），以 ECS 4.45 反超 GPT-5.1（4.32）与 o3（4.24）。
- **机制归因与真实演化印证**：错误轨迹分析显示工具演化几乎不增加语法错误或工具误选，而是令**规划错误激增 34.1%、推理错误激增 35.6%**；算子消融揭示 9/11 变异降低性能，其中加法类改动最具破坏性（O1 工具新增 -0.96、O4 工具整合 -0.90、O9 描述更新 -0.81），而减法类精简近似中性（O7 参数裁剪 +0.08、O2 替换 +0.10）。表 5 在 50 个真实历史 MCP 版本上复现了同向衰减（GPT-5.4 -12.3%、Claude-Sonnet-4-6 -11.7%、Claude-Opus-4-6 -4.1%）；表 4 显示叠加 Memory 模块可将 Late 阶段 GPT-5.4 的规划有效性从 3.87 提至 5.04（TF 6.24→6.71）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

MCPEvol-Bench 证明向后兼容的接口膨胀同样会瓦解前沿工具智能体的规划逻辑，但主榜高度依赖单一 LLM 裁判且尚未联合评测动态工具检索器。

- **边界与混杂因素**：第一，全部 12 模型的 Task Fulfillment 与 Planning Effectiveness 均由单一 1–10 标度 LLM 裁判（DeepSeek-Chat）打分，而非确定性环境状态断言（尽管表 8 抽检人类专家排序相关性达 0.73–0.85）；第二，源码变异本身由 Claude-Opus-4-5 执行，可能对同家族 Claude-Opus-4-6 带来潜在风格亲和（尽管表 5 真实历史版本上 Opus 4.6 同样退化最小）；第三，实验刻意固定候选服务器以隔离演化效应，未检验真实生产中动态工具检索/路由叠加接口演化后的双重退化；第四，真实历史版本对照仅覆盖 3 个模型与 86 项任务。
- **未覆盖缺口与下一步控制**：下一步应引入确定性效应/状态验证器替代纯主观 1–10 裁判，把真实历史 MCP 版本测试扩展至全部开源与推理模型，并在动态工具检索器参与下评测多版本漂移鲁棒性。
<!-- EVIDENCE:limitations:END -->
