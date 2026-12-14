# PantryBenchGen

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-03` · [原始来源](https://arxiv.org/html/2612.04967v1)<br>
> **Raw events · Claude Sonnet 4.5 — Answer Accuracy (%): 63.3** (全集最高（Letta 59.8%，Mem0 57.1%）)；**SQL agent · Claude Sonnet 4.5 — Reviewed Accuracy (%): 79.8** (247 题人工复核子集最佳（总分 60.2%）)<br>
> <sub>表4公开 DHRD Stockholm 面板（1,931 道可答题 + 225 道拒答题，Claude Sonnet 4.5 阅读器，6 种消费记忆配置）。<em>静态快照不含更新/遗忘，三 LLM 评判尚缺盲审人工校准，预印本正文未附公开复现仓库链接。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](pantrybenchgen.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/pantrybenchgen.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-03` |
| **核心考察** | 面向真实外卖订单历史（DHRD）的五维语义轴约束消费记忆基准生成与评测管线，通过 Vendi 多样性与 Stanza 确定性校验抑制出题坍缩，在 1,931 道可答题与 225 道拒答题上直接对比 Raw events、SQL、Letta 与 Mem0。 |
| **评测维度** | `长期召回` · `结构化记忆` · `用户状态与个性化` · `数据库与表格` · `离线执行轨迹` · `回答质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.04967v1) · [📊 结构化结果 JSON](../data/results/pantrybenchgen.json) · [📚 引用 0](https://www.semanticscholar.org/paper/b4d3512b853641efd2c3ba4d4d6a094aad69cae4) |
| **相关评测** | [HEAMS](heams.md) · [EchoMem](echomem.md) · [LifeTrail](lifetrail.md) · [DC-Bench](dc-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/pantrybenchgen-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/pantrybenchgen-light.svg" />
  <img alt="PantryBenchGen 主轨道成绩对比图（Answer Accuracy (%)）" src="../assets/charts/pantrybenchgen-light.svg" width="100%" />
</picture>

<sub>Answer Accuracy (%) · 18 条已记录结果 · 1 个骨干模型 · 已记录最佳：63.3%（Raw events / Claude Sonnet 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/pantrybenchgen.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节及附录 A–H 关键细节（含五维语义轴合同示例表 1、生成产出与 Vendi 多样性对比表 2、Stanza 确定性句法统计表 3、DHRD 公开队列与私有队列记忆评测表 4、基准谱系对照表 5 及第 5 节/可复现性局限讨论）；论文声明随基准发布 DHRD 复现包但预印本未附公开仓库链接，未独立复现实验。

[arXiv:2612.04967v1](https://arxiv.org/html/2612.04967v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

PantryBenchGen 以**真实消费订单历史上的消费者长期记忆与可量化多样性评测（Consumer Memory Evaluation under Measured Diversity）**为测量对象，解决电商/生活服务场景中“下游代理评测把记忆质量与工具框架混为一谈”以及“无约束 LLM 出题发生多样性坍缩”两大顽疾。

- **五维语义轴约束生成与确定性校验**：管线直接作用于真实结构化订单历史（既验证于 100 位生产外卖用户的私有队列 36,516 笔订单，也在 MIT 许可公开数据集 Delivery Hero Recommendation Dataset [DHRD] 的斯德哥尔摩、新加坡与台北三城各 100 位≥20 单用户上完整复现）。每道题先沿最多五个语义轴抽样规格——`memory type`（情景/语义）、`lookup type`（检索/聚合/比较/推断/评估）、`verb`、`noun` 与 `situation`（排序/餐饮时段等条件），再由 LLM 按规格起草问题并由双 LLM 裁判对照原始订单核验证据支持度；证据不足的题目自动转为**拒答（Abstention）幻觉探针**，同时用开源 NLP 解析器 `Stanza` 确定性检验生成问题是否忠实兑现指定语义轴。多样性被显式量化为三项客观指标：嵌入空间 Vendi 有效独立题数（variety）、语义轴成对组合覆盖率（coverage）与约束轴数/查询复杂度（complexity）。
- **相比既有基准**：相比基于合成对话的 [LoCoMo](locomo.md)、[LongMemEval](longmemeval.md) 与 [EchoMem](echomem.md)，或把消费记忆与端到端商品推荐代理耦合的基准，PantryBenchGen 直接面向真实事务型订单日志剥离记忆表征本身的损益（对比原始事件、SQL 代理与 Letta/Mem0），并首次用 Vendi 计数实证了无约束出题的严重多样性坍缩（40 题中仅 6.3–9.4 道独立题 vs 五轴约束下 10.3–16.2 道，跨 Claude Opus 5、GPT-5.6 与 Gemini 3.5 Flash 三家族稳定复现）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

PantryBenchGen 把问题生成多样性审计与记忆系统直接评分拆成两阶段受控实验，使同一份真实订单日志上不同存储表征（原始事件、结构化 SQL、Mem0、Letta）可在统一阅读器下横向比较。

- **公开 DHRD 评测协议**：主记忆评测在公开可复现的 DHRD 斯德哥尔摩队列（由 `Claude Opus 5` 起草、产出 1,931 道可答题与 225 道不可答拒答题，并抽样人工复核 247 道可答题与 6 道拒答题）上固定 `Claude Sonnet 4.5` 为统一阅读器，对比 6 种配置：`Raw events`（将消费原始事件文本入库供读取）、`SQL agent`（直接查询原始订单行）、`Letta`、`Mem0`（标准配置）、`Mem0 steered`（引导式提示）与 `Mem0 retrieval`（仅检索片段）。私有队列则在 1,911 道可答题 + 307 道拒答题上以 `GPT-5.6` 为阅读器对比 `Raw orders` 与三套内部记忆系统 A/B/C（单用及与原始订单并用）。
- **多维诊断指标**：表 4 不仅报告带 95% 置信区间的总答题准确率 `Answer` 与拒答率 `Abstain`，还拆解人工复核子集准确率 `Reviewed`、≥4 个约束轴高难子集、时序题（Temporal）、聚合统计题（Aggregate）以及存储词元、单题上下文词元、延迟与唯一胜出题数，以捕捉“压缩省词元却损失聚合精度”的结构性权衡。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表4（公开 DHRD Stockholm 面板）：基于 Delivery Hero 真实订单历史生成的 1,931 道可答题与 225 道拒答题（其中 247 题与 6 题经人工复核），统一由 Claude Sonnet 4.5 担任阅读器，比较 6 种消费记忆配置在总体答题准确率（%）、人工复核准确率（%）、拒答率（%）、≥4 轴复杂题、时序题、聚合题与上下文规模（k 词元）上的表现。

| 记忆配置 (DHRD Stockholm) | 答题 (%) | 人工复核 (%) | 拒答 (%) | ≥4 轴 (%) | 时序 (%) | 聚合 (%) | 上下文 (k tok) |
|---|---|---|---|---|---|---|---|
| Raw events | 63.3 | 71.7 | 93.8 | 59 | 53 | 66 | 3.1 |
| SQL agent | 60.2 | 79.8 | 88.0 | 57 | 55 | 73 | 5.0 |
| Letta | 59.8 | 68.8 | 95.6 | 55 | 48 | 64 | 4.0 |
| Mem0 | 57.1 | 61.1 | 95.1 | 54 | 45 | 63 | 3.8 |
| Mem0 steered | 41.8 | 40.5 | 95.6 | 37 | 29 | 47 | 4.1 |
| Mem0 retrieval | 40.0 | 41.3 | 98.2 | 42 | 22 | 40 | 2.1 |

在公开 DHRD 斯德哥尔摩真实订单集上，任何有损记忆压缩都付出明显精度代价：`Raw events` 以 **63.3%**（95% CI [61.0, 65.7]）领跑总体答题准确率，紧随其后的是 `SQL agent`（60.2%）与 `Letta`（59.8%），而标准 `Mem0` 降至 **57.1%**，`Mem0 steered`（41.8%）与 `Mem0 retrieval`（40.0%）在时序（22%–29%）与聚合统计（40%–47%）上大幅失血（尽管 `Mem0 retrieval` 因保守拒答取得最高 98.2% 拒答率）。值得注意的是，在 247 道经人工复核的子集上，`SQL agent` 以 **79.8%** 反超 `Raw events`（71.7%）与 `Letta`（68.8%），凸显结构化精确聚合对真实事务日志的不可替代性。在私有 100 账户队列上同样重现该规律：纯压缩记忆系统 A/B/C 分别仅得 54.5% / 19.9% / 14.6%，落后于直接读取 `Raw orders`（66.5%），仅当记忆系统 A 与原始订单叠加时略升至 67.8%（代价为 138.2k 词元与拒答率降至 52.8%）。

[arXiv:2612.04967v1](https://arxiv.org/html/2612.04967v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

PantryBenchGen 把消费记忆评测从合成对话推进到真实事务日志与可量化多样性控制，但静态单快照协议、多阶段 LLM 裁判依赖与公开代码链接尚未落地限制了其作为即用排行榜的完备性。

- **边界与混杂**：作者在第 5 节明确指出，两个 LLM 裁判负责判定金标证据支持度、第三个 LLM 负责批改全部系统作答，而人工仅抽查了 253 道斯德哥尔摩题目与私有样本点检，尚未做盲审人机一致率审计，故 DHRD 分数应视为单次诊断快照而非标准化榜单；公开 DHRD 缺失私有队列 24 个行为字段中的 8 个（如商品选项、评分、位置明细），且订单密度比私有队列稀疏约 23 倍；论文虽在可复现性声明中说明将发布 DHRD 复现代码与语料，但预印本正文中尚未给出可访问的公开代码仓库 URL，私有队列也因隐私永久不可复现。
- **未覆盖缺口与下一步**：当前评测面向固定历史快照上的静态只读问答，完全未覆盖消费者偏好跨月演变更新、主动遗忘删除或冲突订单纠错；下一步控制应核实公开仓库与固定 DHRD 基准题集发布链接，补充盲审人工裁判校准，并把消费订单日志扩展为含动态偏好变更的增量交互流。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.04967v1](https://arxiv.org/html/2612.04967v1)
