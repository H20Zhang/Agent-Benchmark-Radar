# ToolBench-X：面向不可靠工具环境与可恢复故障诊断的多步工具调用基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-06-24` · [原始来源](https://arxiv.org/html/2606.25819v1)<br>
> **Doubao-Seed-2.0-Lite — Overall Accuracy (0–1): 0.513** (全量 1,106 题最高分)；**GPT-5.4 — Overall Accuracy (0–1): 0.453** (全量 1,106 题次高分)<br>
> <sub>表2全量 1,106 项多步可恢复故障任务（4,956 个确定性 Python 工具、5 类可靠性危害）上的 12 模型整体准确率（0–1 标度）。<em>全部 12 个模型均低于 0.60（调用错误最高仅 0.353），定向故障提示可回收 60%–80% 失分，而追加 10 轮重试仅增 3.5–11.5 pp。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](toolbench-x.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/toolbench-x.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-06-24` |
| **核心考察** | 包含 7 大现实主题的 1,106 项可执行多步任务与 4,956 个确定性 Python 工具，向干净工具环境系统注入五类可恢复可靠性危害（规范漂移、调用错误、执行失败、输出漂移、跨源冲突），以精确状态与标准答案匹配量化故障诊断与恢复能力。 |
| **评测维度** | `函数与 API 调用` · `多步 API 组合编程` · `工具安全与越权防护` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.25819v1) · [💻 代码](https://github.com/Foreverskyou/ToolBench-X) · [📊 结构化结果 JSON](../data/results/toolbench-x.json) · [📚 引用 18](https://www.semanticscholar.org/paper/b148ad26d43b02426c7a12bbb6fcfeb270ef03c5) |
| **相关评测** | [DynamicMCPBench](dynamicmcpbench.md) · [GraphToolBench](graphtoolbench.md) · [AppWorld](appworld.md) · [EnterpriseSim](enterprisesim.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/toolbench-x-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/toolbench-x-light.svg" />
  <img alt="ToolBench-X 主轨道成绩对比图（Overall Accuracy (0–1)）" src="../assets/charts/toolbench-x-light.svg" width="100%" />
</picture>

<sub>Overall Accuracy (0–1) · 24 条已记录结果 · 10 个骨干模型 · 已记录最佳：0.513（Zero-shot Tool Loop / Doubao-Seed-2.0-Lite） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/toolbench-x.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文问题形式化、五类可恢复故障构造与人工核验流程、表 1–7（含 12 模型全量主表、工具链复杂度分层与 8,130 条失败轨迹行为统计）及 Hint/TTS/Oracle 诊断实验，并核验官方 GitHub 仓库在线；未本地重跑全部 1,106 题。

[arXiv:2606.25819v1](https://arxiv.org/html/2606.25819v1) · [Official code and dataset](https://github.com/Foreverskyou/ToolBench-X)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

ToolBench-X 将工具调用智能体的测量对象从干净转移核 `P_0` 下的“函数名与参数格式是否正确”推进到受扰动转移核 `P_h` 下的“在工具规范漂移、调用畸变、执行报错、输出变形与跨源冲突中识别故障并恢复到唯一标准答案”。

- **五类可恢复可靠性危害与人工审核**：全库覆盖电商交易、数据分析、娱乐媒体、金融经济、政务公共服务、健康管理等 7 大主题、1,106 项多步任务与 4,956 个确定性 Python 工具，按顺序（Sequential）、并行（Parallel）与混合（Mixture）三类工作流组织。基准先在干净环境锁定唯一标准答案，再注入五类危害——**规范漂移**（Specification Drift，字段重命名/类型与单位变更）、**调用错误**（Invocation Error，中间件丢参/截断/类型强制转换）、**执行失败**（Execution Failure，超时/连接异常/解析失败）、**输出漂移**（Output Drift，包装字段/单位附加/非规范格式）与**跨源冲突**（Cross-source Conflict，多分支证据不一致或残缺）——并经人工全量核验确保每题至少保留一条可达原始标准答案的有效恢复路径。
- **相比既有工具基准的演化**：表 1 对比显示 BFCL v1–v3、ToolBench、AnyToolBench、τ-bench、τ²-bench、T-EVAL 与 UltraTool 均默认干净可靠工具契约，AgentNoiseBench 也仅覆盖执行与输出两类顺序噪声；ToolBench-X 首次在同一可执行套件中覆盖全部五类危害与顺序/并行/混合三种拓扑，并用 Baseline / Hint / TTS / Oracle 四元诊断实验把“故障诊断瓶颈”与“算力不足”解耦。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测采用完全自动化的可执行后端状态与标准答案匹配，不引入 LLM 裁判：任务结束时若后端记录的执行状态与真值一致，或最终回答显式包含标准答案，即计为成功（Accuracy，`[0, 1]`）。

- **全量 12 模型评测与复杂度分层**：表 2 在全部 1,106 项任务上评测 12 个专有与开源模型，按三类工作流与五类异常分项汇报；表 3 按每题所需工具数划分为低复杂度（`<=3` 工具，N=104）、中复杂度（4 工具，N=829）与高复杂度（`>=5` 工具，N=173）三个桶，量化长链故障复合衰减。
- **四元诊断消融与失败轨迹归因**：在按任务与异常分层抽样的 200 题子集上对比四种设定——`Baseline`（标准注入）、`Hint`（首次失败后告知环境异常类别）、`TTS`（无提示额外授予 10 轮反思重试预算）与 `Oracle`（无注入干净环境）；同时基于 8,130 条失败轨迹计算平均调用膨胀比 `R̄` 与四类行为标签（早期放弃 EA、无效续跑 IC、工具欠用 UU、综合失败 SF，表 6）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：12 个代表性 LLM 在 ToolBench-X 全量 1,106 项任务上的整体准确率（Overall，0–1 标度），以及最易恢复的输出漂移（Output）、最难恢复的调用错误（Invocation）与跨源冲突（Cross-Source）分项准确率。

| 系统 / 模型 | 整体准确率 | 输出漂移 | 跨源冲突 | 调用错误 |
|---|---|---|---|---|
| Doubao-Seed-2.0-Lite | 0.513 | 0.750 | 0.460 | 0.353 |
| GPT-5.4 | 0.453 | 0.727 | 0.350 | 0.283 |
| DeepSeek-V4-Pro | 0.425 | 0.663 | 0.335 | 0.272 |
| GLM-5.1 | 0.420 | 0.557 | 0.373 | 0.318 |
| Qwen-3.5-35B-A3B-Thinking | 0.419 | 0.602 | 0.350 | 0.301 |
| Gemini-3.1-Flash | 0.416 | 0.572 | 0.354 | 0.301 |
| Claude-Sonnet-4.6 | 0.410 | 0.655 | 0.312 | 0.272 |
| Qwen-3.0-30B-A3B-Instruct | 0.403 | 0.617 | 0.354 | 0.243 |
| Qwen-3.5-35B-A3B | 0.372 | 0.572 | 0.319 | 0.225 |
| GPT-4o | 0.359 | 0.527 | 0.300 | 0.249 |
| MiniMax-M2.7 | 0.249 | 0.402 | 0.186 | 0.179 |
| Kimi-K2.6 | 0.212 | 0.330 | 0.137 | 0.127 |

来源：[Table 2 (Main Results on ToolBench-X) & Table 3 (Tool-Count Complexity)](https://arxiv.org/html/2606.25819v1)。

- **结果支持的核心结论**：在不可靠工具环境下，全部 12 个模型均低于 0.60：Doubao-Seed-2.0-Lite 以 0.513 领先，其余包括 GPT-5.4（0.453）、DeepSeek-V4-Pro（0.425）、GLM-5.1（0.420）与 Claude-Sonnet-4.6（0.410）均低于 0.50；开源思维链模型 Qwen-3.5-35B-A3B-Thinking 达 0.419，较非思考版提升 +4.7 pp 并反超 GPT-4o（0.359）。异常维度呈现超过 30 pp 的断层：输出漂移平均达 0.581，而调用错误全员低至 0.127–0.353，说明模型擅长事后解析脏结果，却极不擅长在异常边界前主动重建合法调用。
- **诊断瓶颈与复杂度衰减**：在 200 题诊断池中，干净工具 `Oracle` 与 `Baseline` 相差 35–50 pp；提供简短故障提示（`Hint`）即可恢复 +25.5 至 +35.5 pp（回收 60%–80% 失分，如 GPT-5.4-Mini 达 0.840、Claude-Sonnet-4.6 达 0.775），而无提示追加 10 轮推理（`TTS`）仅增 +3.5–11.5 pp（GPT-5.4-Mini 0.520、Claude-Sonnet-4.6 0.535）。同时表 3 证实工具数从 `<=3` 增至 `>=5` 时多数模型下滑 6–15 pp（如 GLM-5.1 从 0.490 跌至 0.335），且 48.6%（3,952/8,130）的失败属于盲目重复调用的“无效续跑”。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

ToolBench-X 精准隔离了五类可恢复工具故障的诊断难度，但所测为确定性单操作者 Python 沙箱，尚不能替代真实在线多服务或并发写事务基准。

- **边界与混杂因素**：第一，全部 4,956 个工具由 LLM 生成的 Python 代码实现且采用静态确定性注入，缺乏真实生产 API 中的异步副作用、鉴权续期与并发写锁竞争；第二，成功判定同时接受后端状态一致或最终回复显式包含标准答案，后者对自由文本答案存在一定字符串包含宽松度；第三，原文表 2 标注为 `Gemini-3.1-Flash`（0.416），而表 3 与表 6 中同一得分标注为 `Gemini-3.1-Flash-Lite`，跨表命名略有不一致；第四，Hint vs. TTS 因果消融仅在 200 题与 5 个模型上进行。
- **未覆盖缺口与下一步控制**：下一步应将五类可恢复故障迁移至真实 MCP/数据库状态写操作环境（验证幂等性与防重复提交），并在全量 1,106 题上评测具备主动异常探针与工具契约自检模块的智能体框架。
<!-- EVIDENCE:limitations:END -->
