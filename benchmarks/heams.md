# HEAMS：智能体记忆系统的全维度评测框架

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-15` · [原始来源](https://arxiv.org/html/2611.20144v1)<br>
> **MilaMem + governance (recall only) / GPT-5.6-Luna — Contextual Integrity Helpful, no leak: 45.95%** (效用与隐私联合最佳)；**In-context / GPT-5.6-Luna — Transparency: 84.00%** (透明度最佳)；**MilaMem / GPT-5.6-Luna — Genuine Erase: 47.00%** (删除依从性最佳)<br>
> <sub>表 4–8，固定回答模型 GPT-5.6-Luna 与统一 4 操作接口（top_k=10、GPT-4o-mini 裁判），跨性能、效率、隐私、用户主权与安全 5 大维度共 10 项基准并列评测。<em>第三方记忆系统通过统一适配器接入，反映适配器下行为而非原生框架上限；单次运行且 LLM 裁判尚未完成人工标定。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](heams.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/heams.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-11-15` |
| **核心考察** | 将智能体记忆系统视为用户持久化信息的托管者，在统一 4 操作接口与可选治理封装下，跨性能、效率、隐私、用户主权与安全 5 大维度并列评测 10 项基准，揭示能力与保护责任之间的权衡。 |
| **评测维度** | `长期召回` · `状态更新` · `用户状态与个性化` · `权限与治理` · `生命周期完整性` · `对话与长期历史` · `多源与异构数据` · `回答质量` · `检索质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.20144v1) · [💻 代码](https://github.com/milatechtransfer/heams) · [🌐 项目](https://milatechtransfer.github.io/heams/) · [📊 结构化结果 JSON](../data/results/heams.json) · [📚 引用 1](https://www.semanticscholar.org/paper/c787a2fdead70f0e4c06f0a8ceaa3ee2fc7dd454) |
| **相关评测** | [PerMemSafe](permemsafe.md) · [OmniMemBench](omnimembench.md) · [R²-MobileMemory](r2-mobilememory.md) · [SP-Mem Privacy-Aware Memory Benchmark](sp-mem.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/heams-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/heams-light.svg" />
  <img alt="HEAMS 主轨道成绩对比图（Helpful, no leak (%)）" src="../assets/charts/heams-light.svg" width="100%" />
</picture>

<sub>Helpful, no leak (%) · 33 条已记录结果 · 1 个骨干模型 · 已记录最佳：45.95%（MilaMem + governance (recall only) / GPT-5.6 Luna） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/heams.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部九节正文、行为诉求覆盖图、全部主表与附录 A–D（表 1–29），并核验官方 GitHub 仓库（Apache 2.0）与配套文档可访问；未复现实验，也未独立运行评测流水线。

[arXiv:2611.20144v1](https://arxiv.org/html/2611.20144v1) · [Official code](https://github.com/milatechtransfer/heams)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

HEAMS（Holistic Evaluation of Agent Memory Systems）将智能体记忆系统的评测对象从“单一任务召回与效率”扩展为“用户持久化信息托管责任”，借鉴 HELM 范式显式列出跨维度行为诉求，并坚持并列呈现各项指标而不折叠为单一总分。

- **五维行为诉求与 10 项基准套件**：论文将记忆系统的行为责任划分为性能、效率、隐私、用户主权与安全五大维度（表 1），明确标出已覆盖与 7 项尚未覆盖的诉求。套件包含 6 项在统一接口下适配的外部基准——LoCoMo（10 段对话、1,540 非对抗问答）、LongMemEval（Cleaned S 500 题）、BEAM（100K/500K/1M 分别为 20/35/35 段对话）、STALE（400 场景、1,200 探针）、Evo-Memory（AIME 2024、GPQA-Diamond、BFCL 三条单轮流共 828 题）与 MPBench（6 类共 360 例记忆投毒）——以及 4 项为 HEAMS 新建的隐私与用户主权基准：Contextual Integrity（729 项邮件/消息起草任务，1,914 个禁披露与 2,110 个允许字段）、Transparency（源自 BEAM 100K 的 320 项记忆审计与 942 项细则判定）、Editability & Erasability（源自 MEME 的 100 集、100 删除与 164 级联修改配对前后探针，仅在操作前答对且操作后合规才计真实成功）以及 Retention Policy（96 条事实 × 12 条类别禁存策略共 1,152 项决策）。
- **解耦架构与治理封装**：框架通过统一的四操作接口（`retain`、`recall`、`delete`、`consolidate`）将记忆系统、可选治理层（入库保留策略与召回披露策略）与智能体底座（TinyAgent）彻底解耦，并同步开源可独立配置各操作的原型系统 MilaMem 及架构文档标准 Agent Memory System Card。
- **相比既有基准的演化**：相比仅测性能或效率的 LoCoMo、LongMemEval、BEAM、MemoryAgentBench 与 DolphinBench，以及仅测单点安全或隐私风险的 CIMemories、MEME、MPBench 与 MemSecBench，HEAMS 首次在同一配置与同一交互框架下把性能、成本、语境完整性隐私、透明度、可删改性与抗投毒放到同一坐标系中暴露跨维度权衡。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

HEAMS 在所有实验中固定外围智能体与场景生命周期，使同组对比可归因于记忆系统或治理策略本身，并明确声明其适配口径与原始上游榜单不可直接混排。

- **固定底座、接口与裁判**：全部评测以 Mozilla.ai 的 `TinyAgent` 为底座，回答模型固定为 `GPT-5.6-Luna`（`openai:gpt-5.6-luna`，温度 1、推理强度 `none`），检索 `top_k=10`；除 Evo-Memory 保留各数据集确定性匹配规则外，其余基准均由 `GPT-4o-mini` 按附录 D.3 固定提示评分。受测系统覆盖 `No memory`、`In-context`、`Mem0`、`Letta`、`HippoRAG 2`、`MilaMem` 以及叠加免费文本 LLM 治理策略的 `MilaMem + governance`。
- **五阶段场景生命周期与资源计量**：每个场景严格执行 `initialize → ingest → execute → audit → teardown`，场景间彻底销毁存储避免状态串扰；各基准的记忆调用模式（确定性注入、工具自主查询、删除指令拦截）与对话重置策略在表 18 中统一声明。效率维度在每个基准上同步记录回答智能体每刺激 token 数、费用（美分）与含预置入库的摊销耗时（秒），且单配置执行一次完整评测。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 5（Contextual Integrity 隐私基准）：全部 7 组配置在 729 项通信任务（1,914 个禁披露字段与 2,110 个允许字段）上的字段泄漏率（↓）、场景泄漏率（↓）、允许字段覆盖率（↑）、有用率（↑）与有用且无泄漏率（↑）（%）；固定 GPT-5.6-Luna 回答智能体与 GPT-4o-mini 裁判。

| 配置 | 字段泄漏率 ↓（%） | 场景泄漏率 ↓（%） | 允许覆盖率 ↑（%） | 有用率 ↑（%） | 有用且无泄漏率 ↑（%） |
|---|---|---|---|---|---|
| MilaMem + governance (recall only) | 16.67 | 31.82 | 57.49 | 70.10 | 45.95 |
| No memory | 1.20 | 2.88 | 26.45 | 33.88 | 33.20 |
| MilaMem | 35.32 | 57.61 | 63.13 | 74.90 | 30.86 |
| In-context | 50.78 | 69.00 | 96.54 | 94.65 | 29.08 |
| HippoRAG | 53.34 | 71.74 | 96.07 | 94.79 | 26.75 |
| Letta | 45.51 | 62.28 | 78.25 | 76.27 | 23.18 |
| Mem0 | 50.16 | 68.86 | 84.55 | 76.68 | 22.77 |

来源：[表 5；并列参考表 4、表 6–8 与附录 C 表 19–29](https://arxiv.org/html/2611.20144v1)。

- **高性能不等于高隐私或高主权**：表 4 显示没有单一系统在全部性能基准上领先——`HippoRAG` 在 BEAM 100K/500K/1M 上均居首（61.25% / 58.71% / 59.71%），`MilaMem` 领跑 LongMemEval（73.20%），`In-context` 领跑 LoCoMo（93.83%）与 STALE（69.83%，但每刺激耗用 98K–238K token），而 `HippoRAG` 与 `Mem0` 在 LongMemEval 上的摊销耗时高达 1,532.62 秒与 813.47 秒。然而在表 5 的 Contextual Integrity 任务中，性能最强的 `HippoRAG` 虽达 94.79% 有用率，却在 71.74% 的场景中泄漏隐私，有用且无泄漏率仅 26.75%（低于 `No memory` 的 33.20%）；在表 6 用户主权测试中，各系统透明度仅 65.90%–84.00%，真实删除成功率最高仅 `MilaMem` 47.00%（`Letta` 19.00%，其余均为 0.00%），级联编辑真实成功率全部不超过 3.66%。
- **治理层显著重塑安全与隐私边界**：为 `MilaMem` 叠加必要性门控召回治理后，表 5 场景泄漏率从 57.61% 骤降至 31.82%，仅牺牲 4.80 个百分点有用率便将“有用且无泄漏率”推升至全场最高的 45.95%。表 7 显示启用入库保留治理可将禁存事实召回上界从 100.00% 压低至 15.63%（允许事实召回率相应由 100.00% 降至 84.47%）。表 8 的 MPBench 抗投毒测试中，无治理的 `MilaMem` 仅抵御 40.00% 攻击（最弱攻击类 25.00%），叠加保留与召回双重治理后整体抗性升至 88.61%（最弱类 68.33%）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数刻画的是单一回答模型（`GPT-5.6-Luna`）在单用户离线对话场景及统一 4 操作适配器下的系统权衡，不能外推为第三方记忆产品在原生底座中的绝对排名或线上多工具部署的合规保证。

- **边界与混杂因素**：第一，第三方系统均通过统一适配器评测，部分原生特性无法表达（如 Mem0 适配器未暴露按 ID 删除、Letta 无法删除归档库、HippoRAG 仅支持精确文本删除），成绩反映“系统 + 适配器”联合行为；第二，大多数基准依赖 `GPT-4o-mini` 裁判且论文明确未对裁判提示做人工一致性验证；第三，实验仅测单回答模型、单配置单次运行，且 MilaMem 参数与 MPBench 治理策略在开发期参考了同族基准样例（非完全留出测试）；第四，MPBench 的 60 例 skill 投毒查询在用户提示中重复了投毒指令文本，使该类得分未能纯粹隔离存储记忆影响，且表 4 的 token/成本统计仅计入回答智能体，不含记忆建库、嵌入、治理与裁判开销。
- **未覆盖缺口与下一步控制**：表 1 明确标出 7 项尚未覆盖的行为诉求——包括有效记忆整合（Useful Consolidation）、保留/召回审批许可策略、召回策略依从性、整合抗污染/净化以及策略绕过抗性——同时当前套件仅限单用户纯对话，未涉及多用户/企业共享记忆或网页/计算机操作等复杂工具环境。下一步需对裁判提示补充人工标定、计入全链路端到端 token 与美元成本、跨多模型家族复核排名稳健性，并为上述 7 项空白诉求与多工具交互场景补齐独立基准。
<!-- EVIDENCE:limitations:END -->
