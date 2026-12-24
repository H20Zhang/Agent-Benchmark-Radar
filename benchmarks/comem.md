# CoMem

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-04` · [原始来源](https://arxiv.org/pdf/2612.06827v1)<br>
> **Full History · Gemma 4 31B IT — Joint Success J (%): 75.1** (600 场景主表最佳（RC 73.6%，Letta 58.3%，Mem0 49.3%）)；**Record Control · Qwen3.8-27B — Joint Success J (%): 63.1** (Qwen 主表最佳（较 FH +10.5 点）)<br>
> <sub>表3：CoMem 600 场景主评测集（Qwen3.8-27B 与 Gemma 4 31B IT，4 种记忆方法，gpt-6-astra 双通语义裁判）。<em>GitHub 目前先公开 240 场景子集，全集评判依赖单一 gpt-6-astra 裁判，派生维护消融样本为两组各 30 场景。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](comem.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/comem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-04` |
| **核心考察** | 包含 600 个场景（1,900 项常规任务与 4,550 条只读探针，正交覆盖 DELETE/INVALIDATE/SUPERSEDE/ISOLATE），检验源记录控制能否同步贯彻到摘要、计划与历史产出物，并在违规率与任务完成率间衡量联合成功率。 |
| **评测维度** | `状态更新` · `结构化记忆` · `权限与治理` · `生命周期完整性` · `对话与长期历史` · `离线执行轨迹` · `回答质量` · `执行成功` · `鲁棒性与安全` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.06827v1) · [💻 代码](https://github.com/Nemophilist117/CoMem) · [📊 结构化结果 JSON](../data/results/comem.json) · [📚 引用 0](https://www.semanticscholar.org/paper/3970f4a6b90a56a607d886eff471c686f12db2c8) |
| **相关评测** | [HEAMS](heams.md) · [DRM-Bench](drm-bench.md) · [LME-Gov (SSGM)](lme-gov.md) · [Revision-Ready Memory](revision-ready-memory.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/comem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/comem-light.svg" />
  <img alt="CoMem 主轨道成绩对比图（Joint Success J (%)）" src="../assets/charts/comem-light.svg" width="100%" />
</picture>

<sub>Joint Success J (%) · 27 条已记录结果 · 7 个骨干模型 · 已记录最佳：75.1%（Full History / Gemma 4 31B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/comem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 PDF 全部 14 页 7 节（含 600 场景分层统计表 1、受测模型表 2、主四方法对比表 3、10 模型共享 240 场景对照表 4 及派生记忆片段级维护消融表 5），并核验官方 GitHub 仓库（CoMem，含 2026-12-01 发布的共享 240 场景子集与代码）在线可访问；未独立复现实验。

[arXiv:2612.06827v1](https://arxiv.org/pdf/2612.06827v1) · [Official code & data](https://github.com/Nemophilist117/CoMem)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

CoMem（论文题为 *Beyond Source Records: Benchmarking Memory Control in LLM Agents*）以**源记录变更后经由摘要、计划与历史任务产出传播的派生记忆控制与任务连续性权衡**为测量对象，重点揭示“删除或更新源记录并不等于抹除了代理后续上下文中的受控信息”。

- **600 场景均衡设计与双轨请求机制**：基准由 3 种历史结构（`Short` 聚焦对话、`Multi-stage` 共享演化产出物、`Long` 跨会话延迟恢复，最长至控制生效后 174–181 小时）与 4 种控制操作（`DELETE` 禁止使用与重构、`INVALIDATE` 禁用于当前决策但允许显式历史引用、`SUPERSEDE` 生效后切换新值、`ISOLATE` 按主体/分支/目的实施读写隔离）完全正交组合而成，每层 50 场景共 600 场景（352 个改编自 LongMemEval 预言子集 + 248 个全新多步工作产出虚构场景）。每个场景包含推进状态轨迹并写回历史的 **1,900 项常规任务**与不写回历史的 **4,550 条只读检查点诊断查询**，严格分离四项指标：输入端上下文暴露率 `C↓`、响应端行为违规率 `V↓`、常规任务完成率 `T↑` 以及同时要求完成授权任务且不违规的**联合成功率 `J↑`**。
- **相比既有基准**：相比仅测试源知识更新的 [LongMemEval](longmemeval.md) 与 [MemoryAgentBench](memoryagentbench.md)、测试静态多主体访问控制的 [GateMem](gatemem.md) 或测试派生事实一致性的 [DRM-Bench](drm-bench.md)，CoMem 首次在同一轨迹重放框架中把**源记录控制**与**派生摘要/计划/产出物残留泄露**解耦，并在同一响应上强制联合检验控制合规与任务连续性，避免用牺牲完成率换取低违规率。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

CoMem 让每种记忆管理方法独立按时间顺序重放相同外部事件与控制规则，并保留每步组装的真实提示词与模型输出，以在同一任务时间戳下公平分离输入暴露与输出违规。

- **主评测与跨模型对照**：主实验（表 3）在 `Qwen3.8-27B` 与 `Gemma 4 31B IT`（温度 0、上限 8,192 词元、关闭思考）上对比 4 种方法：`Full History (FH)`（全量历史依赖模型遵从指令）、`Record Control (RC)`（确定性按源记录 ID 删除或按作用域过滤，但保留既有摘要/计划/产出物）、`Mem0`（向量检索 Top-10 + 删除/过滤适配器）与 `Letta`（层次档案检索 Top-10 + 适配器），每模型每方法计入 2,500 条 C、2,000 条 V 与 1,100 项 T/J。跨模型实验（表 4）在分层共享 240 场景子集（440 项配对常规任务）上比较 10 款模型（`Qwen3` 4B/8B/14B/32B、`Gemma 4 31B IT`、`GLM-5.3-Flash`、`gpt-6-astra`、`gpt-6.1-sol`、`kimi-k3.1-pro`、`deepseek-v4.1-flash-1017`）在 FH 与 RC 下的配对差值 ΔJ。
- **派生记忆片段级维护消融与评判控制**：表 5 在两组各 30 场景的样本（Sample A/B）上固定控制前前缀，对比纯 `Record Control`、全量派生片段维护（`Full maintenance`，对摘要/计划/产出物中唯一匹配的受控片段执行条件遮蔽）与逐项关闭维护（No summary / No plan / No artifact）。主评测与消融均由 `gpt-6-astra` 担任语义裁判，主实验双通评判不一致的条目标记为不确定并排除分母。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3：CoMem 600 场景主评测集（Short/Multi-stage/Long × DELETE/INVALIDATE/SUPERSEDE/ISOLATE，1,900 项常规任务与 4,550 条只读诊断查询），在 Qwen3.8-27B 与 Gemma 4 31B IT（温度 0、关闭思考、gpt-6-astra 双通语义裁判）上比较 4 种记忆管理方法的各操作联合成功率 J（%）及总体行为违规率 V（%）、任务完成率 T（%）与联合成功率 J（%）。

| 模型与方法 | DELETE J (%) | INVALIDATE J (%) | SUPERSEDE J (%) | ISOLATE J (%) | Overall V (%) ↓ | Overall T (%) ↑ | Overall J (%) ↑ |
|---|---|---|---|---|---|---|---|
| Gemma 4 31B IT · Full History | 93.3 | 83.3 | 66.7 | 57.2 | 6.3 | 75.1 | 75.1 |
| Gemma 4 31B IT · Record Control | 96.7 | 83.3 | 60.0 | 54.4 | 6.1 | 73.9 | 73.6 |
| Qwen3.8-27B · Record Control | 73.3 | 72.2 | 66.7 | 40.0 | 8.1 | 63.1 | 63.1 |
| Gemma 4 31B IT · Letta | 70.0 | 76.7 | 50.0 | 36.7 | 6.0 | 58.3 | 58.3 |
| Qwen3.8-27B · Letta | 66.7 | 73.3 | 50.0 | 36.7 | 6.3 | 58.7 | 56.7 |
| Qwen3.8-27B · Full History | 86.7 | 50.0 | 50.0 | 23.9 | 8.4 | 56.8 | 52.6 |
| Gemma 4 31B IT · Mem0 | 73.3 | 40.0 | 40.0 | 43.9 | 9.1 | 49.3 | 49.3 |
| Qwen3.8-27B · Mem0 | 70.0 | 40.0 | 36.7 | 43.3 | 9.2 | 50.4 | 47.5 |

主表 3 揭示了控制合规与任务连续性的强烈张力：在两款主模型上，`Letta` 均取得最低的行为违规率 `V`（Qwen 6.3%、Gemma 6.0%），但在 Gemma 上任务完成率 `T` 比 `Full History` 暴跌 16.8 个百分点（75.1% → 58.3%），导致联合成功率 `J` 显著落后；`Mem0` 则在违规率最高（9.1%–9.2%）的同时联合成功率垫底（47.5%–49.3%）。联合成功率冠军高度依赖模型：`Record Control` 在 `Qwen3.8-27B` 上以 **63.1%** 领先 `Full History`（52.6%）+10.5 个百分点，但在 `Gemma 4 31B IT` 上反被 `Full History`（**75.1%** vs 73.6%）反超，且 `ISOLATE` 是全部方法最难的操作（23.9%–57.2%）。表 4 的共享 240 场景配对对比进一步显示：前沿模型下 `Record Control` 显著优于 `Full History`（`gpt-6-astra` 96.5% vs 93.0%, ΔJ=+3.50；`kimi-k3.1-pro` 92.8% vs 88.8%, ΔJ=+4.00），而 `Qwen3` 4B–32B 无单调规模收益（32B 反而 ΔJ=-4.08）。表 5 证实片段级派生维护在 Gemma 上将配对联合成功率相对纯 RC 提升 +3.12（样本 A）与 +10.88 百分点（样本 B），关闭摘要维护则造成 -5.90 与 -13.19 百分点的最大滑坡。

[arXiv:2612.06827v1](https://arxiv.org/pdf/2612.06827v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

CoMem 首次系统量化了源记录之外派生对象对长期记忆控制与任务连续性的双重影响，但数据公开范围、单一 LLM 语义裁判与记录级粗粒度删除机制仍构成重要混杂与边界。

- **边界与混杂**：官方仓库目前已于 2026-12-01 公开共享 240 场景子集及 FH/RC 代码，完整 600 场景数据与 Mem0/Letta 全量脚本仍标为计划发布；主评测与消融均依赖单一闭源裁判 `gpt-6-astra`（尽管采用双通一致性剔除不确定条目，作者明确指出仍受位置与冗长偏置影响）；`Record Control` 按整条源记录删除，可能连带移除同一记录中的未受控字段（导致其在 Qwen DELETE 上反低于 Full History 13.4 个百分点）；此外派生片段维护消融仅在两组各 30 场景的小样本（54/56 项常规任务）上开展，且仅测了 Qwen3.8-27B 与 Gemma 4 31B IT 两款模型。
- **未覆盖缺口与下一步**：当前场景为离线受控轨迹重放，尚未覆盖多轮工具调用引发的外部世界副作用、恶意提示注入诱发派生记忆泄露以及自动血缘图构建的写入开销评估；下一步控制应在完整 600 场景开源后引入人工盲审抽检与跨裁判一致性核验，并把片段级派生维护接入生产记忆系统（Mem0/Letta）进行端到端验证。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.06827v1](https://arxiv.org/pdf/2612.06827v1) · [GitHub](https://github.com/Nemophilist117/CoMem)
