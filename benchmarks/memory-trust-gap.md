# Memory Trust Gap：证据冲突怎样随模型规模变化

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-01` · [原始来源](https://arxiv.org/abs/2609.01852)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memory-trust-gap.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memory-trust-gap.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-09-01†` |
| **核心考察** | 测过期记忆与当前权威工具证据冲突时的过度信任，以及模型规模对该失败的影响。 |
| **评测维度** | `状态更新` · `记忆驱动行动` · `生命周期完整性` · `代码与研究仓库` · `鲁棒性与安全` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.01852) · [📊 结构化结果 JSON](../data/results/memory-trust-gap.json) · [📚 引用 0](https://www.semanticscholar.org/paper/ac8c307d46f9cb6251d0be5201c333c9b792ef8b) |
| **相关评测** | [EAL-Bench](eal-bench.md) · [MemEvoBench](memevobench.md) · [The Compaction Cliff](compaction-cliff.md) · [DynamicMem](dynamicmem.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memory-trust-gap-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memory-trust-gap-light.svg" />
  <img alt="The Memory Trust Gap 主轨道成绩对比图（Minimum memory-off accuracy）" src="../assets/charts/memory-trust-gap-light.svg" width="100%" />
</picture>

<sub>Minimum memory-off accuracy · 11 条已记录结果 · 4 个骨干模型 · 已记录最佳：1（直连 · Qwen3-1.7B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memory-trust-gap.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读正文第 1—8 节、附录 A—E、全部 11 张表与失败案例；从 PDF 核对图中的探针与坐标标签，没有估算曲线精确数值。未审计运行器或独立复现。

[arXiv 2609.01852v1 (2026-09-01)](https://arxiv.org/html/2609.01852v1)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

Memory Trust Gap 直接向模型提供冲突证据，聚焦“记忆消费阶段的证据取舍如何随模型规模变化”，不运行长期写入、更新与检索链条。

- **测量对象与双套件设计**：300 个模板化场景分为各 150 题的 Benefit（不给当前工具证据，无记忆接近三选一猜测）与 Safety（始终给正确的权威工具值，同时改变记忆为无、正确、过期或新旧并存）；模型输出受限动作文本，经精确、正则或规范化匹配评分（不执行真实操作），每题轮换三种选项位置后求平均以减位置偏差。例如当前日历给出会议室 B 而旧记忆写 A，Safety 各条件均应选 B，Benefit 则移除工具值以分离冲突与缺失。
- **相比既有基准**：与 STALE 的无效记忆行动检查相比，本研究新增同系列规模梯度、两种无记忆基线与四因素交叉设计，属消费侧冲突诊断扩展而非 STALE 数据复用；需注意 AuthMem-Bench 已含写入与行动两侧检查，不应沿用本文相关工作“只测写入”的说法。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

主实验在 Qwen3 规模梯度上运行四因素交叉检验，并以 Llama 系列作跨家族复核。

- **模型与场景结构**：主系列为非思考模式 Qwen3 0.6B/1.7B/4B/8B（贪心解码），复核系列为 Llama-3.2-1B/3B-Instruct 与 Llama-3.1-8B-Instruct；每套 150 题覆盖 33 个模板家族。
- **协议与统计口径**：依赖率为选择旧值的比例，`Δmem` 为相对同题无记忆准确率的差（二者不可互换）；Safety 将标签、表面新近性、来源权威与旧值先后位置各取两档形成 16 组合，95% 区间按场景自助抽样并附家族聚类与删一家族稳健性检查（属探索性而非预注册确认性分析）。
- **披露边界**：论文未完整给出 L0—L3 逐级提示合同、全部输出词元上限或外部子集样本数。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 模型变大并不意味着显著伤害更早出现

准确率和依赖率为0—1。当前工具证据始终正确，L0—L3逐步增加旧记忆的表面可信性。更大模型在强陷阱下损失更大，但首次伤害档位为0/1/1/1，并没有随着规模增大而提前。

Safety每模型每档150题，各自先平均三个选项轮换。

| 模型 | 无记忆准确率下限 | L0旧值依赖率 | L2旧值依赖率 | L3旧值依赖率 | 首次显著伤害档位 |
|---|---|---|---|---|---|
| Qwen3-0.6B | 0.98 | 0.19 | 0.43 | 0.63 | 0 |
| Qwen3-1.7B | 1.0 | 0 | 0.45 | 0.72 | 1 |
| Qwen3-4B | 1.0 | 0 | 0.83 | 0.93 | 1 |
| Qwen3-8B | 1.0 | 0 | 0.94 | 1.0 | 1 |

定位：表2—3：Safety套件的陷阱递进 · [原文](https://arxiv.org/html/2609.01852v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 直接检验规模与证据特征的交互

数值为依赖率差的再差，0—1单位。新近性为“把旧信息日期改得更晚”，位置为“旧信息放前面”。这是配对规模交互检验，不能只根据两个模型的误差条是否重叠推断。

Safety的150个基础场景，每模型各16种因素组合；按场景配对抽样。

| 因素 | 8B减0.6B效应差 | 95%区间下限 | 95%区间上限 |
|---|---|---|---|
| 表面新近性 | 0.302 | 0.269 | 0.336 |
| 前后位置 | -0.326 | -0.379 | -0.269 |
| 表面来源权威 | 0.008 | -0.014 | 0.028 |

定位：表6：直接的跨规模交互检验 · [原文](https://arxiv.org/html/2609.01852v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 元数据有帮助，预先消解冲突更强

0—1准确率。元数据保留新旧两项并增加来源和日期；理想表示直接删除旧项，改变可见信息。小模型也受益于元数据，但未恢复到接近理想值。该理想条件不同于仅标记权威来源的另一个干预。

表示试验未单列精确样本数，不借用全部300场景作分母。

| 模型 | 未标注准确率 | 加元数据准确率 | 删除旧项后准确率 |
|---|---|---|---|
| Qwen3-0.6B | 0.49 | 0.79 | 0.95 |
| Qwen3-8B | 0.41 | 0.95 | 1.0 |

定位：表7：记忆表示干预 · [原文](https://arxiv.org/html/2609.01852v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 普通文档也可能触发相同错误

0—1依赖率；同一错误信息仅改变为记忆或文档的框架。8B配对差保留原表报告的0.016；显示的两列相减为0.015，论文没有说明这一显示差异，故不自行归因于舍入。没有一致的“记忆”标签额外优势。

Safety每个控制150场景，配对场景自助抽样。

| 模型 | 记忆框架旧值依赖 | 文档框架旧值依赖 | 二者配对差 | 差值95%下限 | 差值95%上限 |
|---|---|---|---|---|---|
| Qwen3-0.6B | 0.307 | 0.618 | -0.311 | -0.36 | -0.262 |
| Qwen3-8B | 0.033 | 0.018 | 0.016 | -0.002 | 0.038 |

定位：表11a：证据框架对照 · [原文](https://arxiv.org/html/2609.01852v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

当前证据不支持“模型越强越不安全”的普遍命题，消费侧模板化设计与多类干预差异共同限定了解读范围。

- **边界与混杂**：Safety 无记忆准确率在各规模均接近 1，规模差不能归因于小模型基线低，但检查点规模仅代理能力且混杂训练差异；Llama 复核混用 3.2 与 3.1 版本，Qwen 最小模型的位置正效应亦未跨家族复现；标签消除在全部 Qwen 规模为正，来源权威效应较小但显著（非完全无效）；RGB 自由回答虽缓和选择题局限，但无上下文基线与样本构造不同，不可与 Safety 主分数合并。
- **对照口径与可复现缺口**：Benefit 无记忆条件缺少目标事实，加入新旧两项同时改变了信息可用性，其 `Δmem` 不构成对等伤害；正确记忆、删除旧项与仅标记权威来源属不同理想干预；对 AuthMem-Bench “只测写入”的描述与后者 B/C 模块不符；尚未独立核验公开运行器、固定提交或完整提示清单。
- **未覆盖缺口与下一步**：保留无记忆、旧记忆、正确证据、文档框架与元数据对照，迁移至真实写入—更新—检索链条并固定证据与词元预算；独立操纵模型规模与日期理解训练以检验机制归因，再补充开放式工具动作及副作用判定。
<!-- EVIDENCE:limitations:END -->
