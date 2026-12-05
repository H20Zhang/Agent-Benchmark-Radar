# MCP-Bench：28 服务器跨领域模糊任务 MCP 编排基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-08-28` · [原始来源](https://arxiv.org/html/2508.20453)<br>
> **gpt-5 — Overall Score (0–1): 0.749** (单服 0.749 / 多服 0.750 / Task Fulfillment 0.677)；**o3 — Overall Score (0–1): 0.715** (单服 0.720 / 多服 0.710 / Task Fulfillment 0.641)；**gpt-oss-120b — Overall Score (0–1): 0.692** (开源最高（单服 0.706 / 多服 0.675）)<br>
> <sub>原文表 3，20 款闭源与开源模型在 104 项任务（56 单服务器 + 48 多服务器）上的综合总分（Overall Score，0–1）；单服务器（表 4）与多服务器（表 5）分轨保存。<em>综合分（0–1）混入了普遍已达 95%–100% 的规则校验项（工具名/Schema 合规），使整体数值显得高于纯粹任务完成度（最高 0.677），且主观裁判采用 OpenAI o4-mini 存在潜在同族偏好。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mcp-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mcp-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2025-08-28` |
| **核心考察** | Accenture 发布的 28 服务器 / 250 工具跨领域 MCP 编排基准，以 104 项模糊高目标单/多服务器任务结合规则校验与乱序均值化 LLM 裁判评测规划与信息落地。 |
| **评测维度** | `函数与 API 调用` · `MCP 与多工具编排` · `职场办公自动化` · `多步 API 组合编程` · `文档与语料库` · `网页与实时搜索` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2508.20453) · [💻 代码](https://github.com/Accenture/mcp-bench) · [📊 结构化结果 JSON](../data/results/mcp-bench.json) · [📚 引用 152](https://www.semanticscholar.org/paper/59fc74abfc134648270e1317d53ad7eb5f8205ba) |
| **相关评测** | [MCP-Universe](mcp-universe.md) · [DynamicMCPBench](dynamicmcpbench.md) · [MCP-Atlas](mcp-atlas.md) · [MS-Eval](ms-eval.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mcp-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mcp-bench-light.svg" />
  <img alt="MCP-Bench 主轨道成绩对比图（Overall Score (0–1)）" src="../assets/charts/mcp-bench-light.svg" width="100%" />
</picture>

<sub>Overall Score (0–1) · 40 条已记录结果 · 17 个骨干模型 · 已记录最佳：0.749（MCP Agent Loop / GPT-5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mcp-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 28 个开源 MCP 服务器列表、模糊任务合成、规则+LLM 裁判评测方法、表 1–9 与第 6.4 节裁判消融，并核验官方 Accenture GitHub 仓库可访问；未复现实验。

[arXiv:2508.20453](https://arxiv.org/html/2508.20453) · [Official code](https://github.com/Accenture/mcp-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Accenture 发布的 MCP-Bench 与一周前问世的 MCP-Universe 形成天然互补：如果说 MCP-Universe 重在 6 域硬执行校验，MCP-Bench 则聚焦**超广 MCP 服务器覆盖（28 个实时开源服务器、250 个工具）、无显式工具名的模糊高目标任务描述，以及跨 2–3 个服务器的联合编排与并行规划**。

- **28 个异构实时 MCP 服务器与跨服耦合**：工具生态横跨生物医学（BioMCP，14 工具）、临床医学计算（Medical Calculator，22 工具）、去中心化金融（DEX Paprika，11 工具）、开源情报（OSINT）、科学计算、美国国家公园、Google Maps、Hugging Face、大都会艺术博物馆与学术检索。共合成并校验 104 项多子目标任务（56 单服务器 + 30 双服务器 + 18 三服务器），例如同时串联 Google Maps、Weather 与 National Parks 规划带海拔差与 50% 降雨预警的 7 天行程，或联用 BioMCP 与 Paper Search 汇总 BRAF V600E 临床试验与 FDA 不良事件。
- **规则校验 + 乱序均值化 LLM 裁判**：评测前半段采用确定性规则统计工具名合法率、Schema 合规率与执行成功率；后半段采用 `o4-mini` 裁判按 6 项细粒度量表（任务完成 TF、信息落地 IG、工具适切性、参数准确度、依赖意识与并行效率 PE）打分，并通过**提示词乱序与多轮均值化**把不同模型裁判方差（CV）从 16.8% 降至 15.1%、人工一致度从 1.24 提至 1.43/2（表 7）。
- **相比既有基准的演化**：它首次大样本横向揭示了“会按 Schema 调工具”与“能跨多服务规划并行依赖并把实时工具数据严谨落地到报告中”之间的巨大鸿沟。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

表 3–6 在同一 MCP 执行循环框架下评测了来自 8 家机构的 **20 款闭源与开源模型**（OpenAI GPT-5/o3/gpt-oss-120b/20b/gpt-4o/mini、Anthropic Claude Sonnet 4、Google Gemini 2.5 Pro/Flash-Lite/Gemma-3-27B、Alibaba Qwen3-235B/30B、Z.AI GLM-4.5、Moonshot Kimi-K2、Meta Llama-3.1/3.2/3.3、Mistral Small 2503 与 Amazon Nova Micro）。

- **单服与多服分轨**：我们在结果库中以表 3 全量综合总分（0–1）为主轨道，同时将表 5 多服务器编排（48 题）与表 4 单服务器（56 题）单独建轨，清晰观察跨服务器切换时的衰减幅度。
- **效率与冗余调用监控（表 6）**：除质量得分外，论文同步统计每题平均轮数与工具调用次数——高效顶尖模型（`qwen3-235b` 仅 4.0 轮 / 16.4 次、`kimi-k2` 3.9 轮 / 20.6 次、`gemini-2.5-pro` 8.2 轮 / 37.4 次）与陷入循环重试的弱模型（`llama-3-1-8b` 高达 17.3 轮 / **155.6 次调用**）形成鲜明对比。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 3：12 款主要代表模型（全表 20 款）在 104 项 MCP 任务上的综合总分（Overall Score，0–1）及任务完成度（TF）、信息落地（IG）与规划并行效率（PE）子项。

| 系统 / 模型 | 综合总分 (0–1) | 任务完成 (TF) | 信息落地 (IG) | 并行效率 (PE) |
|---|---|---|---|---|
| gpt-5 | 0.749 | 0.677 | 0.828 | 0.339 |
| o3 | 0.715 | 0.641 | 0.706 | 0.359 |
| gpt-oss-120b | 0.692 | 0.636 | 0.705 | 0.329 |
| gemini-2.5-pro | 0.690 | 0.562 | 0.725 | 0.329 |
| claude-sonnet-4 | 0.681 | 0.554 | 0.676 | 0.328 |
| qwen3-235b-a22b-2507 | 0.678 | 0.549 | 0.625 | 0.355 |
| glm-4.5 | 0.668 | 0.525 | 0.682 | 0.297 |
| gpt-oss-20b | 0.654 | 0.547 | 0.623 | 0.309 |
| kimi-k2 | 0.629 | 0.502 | 0.577 | 0.307 |
| qwen3-30b-a3b-instruct-2507 | 0.627 | 0.481 | 0.530 | 0.303 |
| gpt-4o | 0.595 | 0.394 | 0.542 | 0.272 |
| llama-3-3-70b-instruct | 0.558 | 0.349 | 0.493 | 0.262 |

来源：[Table 3](https://arxiv.org/html/2508.20453)。

- **核心对比支持的结论**：20 款模型中，`gpt-5` 以 **0.749** 断层领跑综合总分（且是极少数多服务器 0.750 不低于单服务器 0.749 的模型，信息落地 IG 高达 **0.828**），`o3`（**0.715**）居次；开源模型表现亮眼：`gpt-oss-120b`（**0.692**）险胜 `gemini-2.5-pro`（**0.690**）与 `claude-sonnet-4`（**0.681**），`qwen3-235b-a22b-2507`（**0.678**）与 `glm-4.5`（**0.668**）紧咬第一梯队；而前代主力 `gpt-4o` 仅排第 12（0.595）。
- **规则项饱和 vs. 规划/并行深水区**：几乎所有中高端模型在工具名合法率（97.5%–100.0%）与 Schema 合规率（97.6%–99.9%）上均已逼近满分，真正拉开代差的是**信息落地（0.295–0.828）、任务完成度（0.261–0.677）与并行效率（最高仅 `o3` 0.359、`qwen3-235b` 0.355、`gpt-5` 0.339）**——说明当前模型即便调对了每个单接口，也普遍缺乏对无依赖子任务的并行编排能力。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

MCP-Bench 以 28 服务器广度与六维过程诊断为多服务器 MCP 编排提供了宝贵透视，但评分结构与裁判选择决定了阅读其总分时必须保持审慎。

- **核心边界与混杂因素**：第一，**复合总分偏温和且受高基线规则项拉抬**——把普遍 >95% 的语法/Schema 合规与 0.3–0.6 的规划完成分合成 0–1 总分，容易掩盖端到端严格全过率远低于 0.75 的事实；第二，**单一家族 LLM 裁判偏差**——所有主观维度由 OpenAI `o4-mini` 评分，而前三名恰好全是 OpenAI 模型（`gpt-5`、`o3`、`gpt-oss-120b`），论文虽做了乱序均值化，但未引入跨家族多裁判交叉校验；第三，**规模有限与实时服务器漂移**——104 题样本量较小，且 28 个外部开源 MCP 服务器长期运行易受第三方数据源变动影响。
- **未覆盖缺口与下一坐标**：建议将 MCP-Bench 与纯代码执行校验的 **MCP-Universe** 联合使用，并在后续 MCP 基准中用确定性断言替代主观裁判、引入工具权限与安全注入测试。
<!-- EVIDENCE:limitations:END -->
