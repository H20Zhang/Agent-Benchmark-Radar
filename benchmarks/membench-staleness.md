# membench：当前事实命中与旧事实污染的权衡

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-22` · [原始来源](https://github.com/Ps23102004/membench)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](membench-staleness.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/membench-staleness.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-08-22` |
| **核心考察** | 通过当前与过期信息的排序、弃答和泄露防护，诊断记忆存储的更新与冲突处理。 |
| **评测维度** | `状态更新` · `对话与长期历史` · `数据库与表格` · `检索质量` · `执行成功` · `可执行验证` |
| **原始资源** | [📦 仓库](https://github.com/Ps23102004/membench) · [📊 结构化结果 JSON](../data/results/membench-staleness.json) |
| **相关评测** | [LongMemEval](longmemeval.md) · [StateMemBench](statemembench.md) · [MemGUI-Bench](memgui-bench.md) · [DreamBench-SWE](dreambench-swe.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/membench-staleness-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/membench-staleness-light.svg" />
  <img alt="membench (staleness) 主轨道成绩对比图（Leak@5）" src="../assets/charts/membench-staleness-light.svg" width="100%" />
</picture>

<sub>Leak@5 ↓ · 10 条已记录结果 · 已记录最佳：0.167（recency · 0.017–0.137） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/membench-staleness.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读固定版本的官方协议、设置、结果记录与局限；未独立复现实验。

完整阅读固定提交 README、运行器、评分器、聚合指标和 recency 后端；检查时间范围场景及完整冻结榜单 JSON。未执行后端或逐项审计所有场景和适配器。

[固定版本 eff49d990416](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/README.md)

[辅助材料（2026-09-30查阅）](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/membench/runner.py)

[辅助材料（2026-09-30查阅）](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/membench/grader.py)

[辅助材料（2026-09-30查阅）](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/membench/metrics.py)

[辅助材料（2026-09-30查阅）](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/membench/backends/recency_backend.py)

[辅助材料（2026-09-30查阅）](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/results/leaderboard-2026-08-22.json)

[辅助材料（2026-09-30查阅）](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/scenarios/temporal_scoping.json)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

membench 将更新语义拆解为轻量检索单元测试，用于区分“召回新事实”与“旧事实污染排序”。

- **测量对象与构造**：将手写多会话故事按时间写入小型记忆库并在中途探测，每套开始清空且不暴露后续写入；后端直接返回文本而不接入回答模型，预期子串入前 k 计为命中，禁用子串排首位计为 `staleness@1`、出现在任意位置计为 `leak_rate@k`，从而揭露“新旧同时返回导致虚高召回”的假象。
- **评分机制示意**：旧记录记项目联系人为 A、后续更新为 B；返回列表包含 B 即可计命中，但若 A 仍排首位则同时记旧事实污染，高召回可与错误优先级并存。
- **相比既有基准**：与 LongMemEval 的知识更新 QA 相比，membench 独立编写故事并将评分止步于文本排名，把首位旧事实、其余位置污染与当前事实缺失分开度量；可与 StateMemBench 作跨尺度对照，但总体分数不可互换。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

基准包含五类更新与干扰场景，使用固定本地嵌入快照和剥离标签的默认元数据。

- **套件与规模**：五套各 12 道探针（替代、否定、实体混淆、时间范围、干扰负载），共 60 道；每库约 12—52 条事实，检索 `k=5`。
- **协议与后端实现**：冻结 2026-08-22 记录使用 Ollama 0.32.15 与 `nomic-embed-text:latest`（摘要 `0a109f422b47`）；`embed` 为纯余弦，`recency` 先取 `max(3k, 10) = 15` 语义候选再按时间排序，`grep` 按关键词重叠并以新近性破平。
- **元数据与空返回处理**：默认写入元数据仅保留时间戳与会话 ID（剥离手写实体/主题标签）；空返回使召回记 0、从 staleness/leak 分母中排除并单列弃答率，因此三项必须并读。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 少旧事实可能伴随更多正确事实缺失

命中和旧事实可以同题同时发生；所有后端弃答率0，因此本次stale分母均为60。区间为Wilson二项式区间，但探针共享故事、不是独立样本，实际泛化不确定性可能更大。词元为字符数除4的近似，不是实际tokenizer计费。

每后端60探针、每套12，所有后端弃答为0；计数与冻结取整比例对应。

| 后端 | 命中数/60 | stale首位数/60 | staleness@1的95%区间 | Leak@5 | 平均近似词元 |
|---|---|---|---|---|---|
| embed | 59 | 28 | 0.346–0.591 | 1 | 70.3 |
| grep | 56 | 24 | 0.286–0.526 | 0.95 | 67.8 |
| recency | 45 | 3 | 0.017–0.137 | 0.167 | 73.9 |

定位：冻结榜单：全量结果 · [原文](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/README.md)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 替代子集与全部题目分别报告

只看替代子集，不能把11/12推广到全部60探针。新事实优先要求新值出现且排在旧值前，或新值出现而旧值不出现；仅删除旧值并不能得分。

12道替代探针；只在声明supersedes的题上计算新事实优先率。

| 后端 | 命中数/12 | stale首位数/12 | 前五旧事实泄漏率 | 新事实优先率 |
|---|---|---|---|---|
| embed | 11 | 11 | 1 | 0 |
| grep | 10 | 5 | 0.833 | 0.333 |
| recency | 10 | 0 | 0 | 0.833 |

定位：冻结榜单：替代子集 · [原文](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/README.md)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 降低污染不是对所有问题单调有益

0—1比例。实体精确匹配可占首位但相似实体仍污染其余位置；新近性在干扰子集反而使首位错误从0升至25%。

每行12探针，无弃答。

| 子集与后端 | Recall@5 | staleness@1 | Leak@5 |
|---|---|---|---|
| 实体混淆／embed | 1 | 0 | 1 |
| 实体混淆／recency | 0.667 | 0 | 0.333 |
| 干扰负载／embed | 1 | 0 | 1 |
| 干扰负载／recency | 0.583 | 0.25 | 0.5 |

定位：冻结榜单：其他子集的权衡 · [原文](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/README.md)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

结果确立了新近性与召回之间的权衡，而非证明 `recency` 已经解决更新语义问题。

- **边界与混杂**：`staleness` 混合了旧值、错实体和过期值，单一标签不能替代具体错误机理；精确子串评分可能误伤同义改写，也可能把错误语境中的正确关键词误判为命中（因而不能一概视为推理系统真实能力的下界）；尚未覆盖下游回答、行动、检索时延或长期扩展性。
- **参数依赖与文档核对**：`staleness@1` 并非对所有后端都与 `k` 无关，因为 `recency` 的语义候选池随 `k` 变化；README 称三个 `embed` 子集首位几乎不旧，但冻结表中仅实体混淆与干扰负载为 0，时间范围子集为 0.5。
- **未覆盖缺口与下一步**：与 LongMemEval 或 StateMemBench 配对，保留当前 60 道探针作回归集，扩充按故事留出的自然改写、多步替代与更大干扰库；固定语义候选池再改变返回 `k` 以隔离 `recency` 候选变化，并同步报告无答案弃答率、可答召回、语义人工审核与下游回答表现。
<!-- EVIDENCE:limitations:END -->
