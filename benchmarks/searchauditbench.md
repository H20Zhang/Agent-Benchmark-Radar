# SearchAuditBench：失败轨迹诊断与修复续跑的分开评测

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2026-08 · 论文 v1` · [原始来源](https://arxiv.org/html/2608.05212v1)<br>
> **SearchAuditor / GPT-5.5 — Full Pass Score (FPS): 32.26%**；**SearchAuditor / GPT-5.5 — CS-Strict: 44.89%**<br>
> <sub>表 2 的轨迹审计配置最佳；FPS 判完整审计、CS-Strict 判关键错误步骤，不是搜索任务最终答案成功率。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](searchauditbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/searchauditbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-05†` |
| **核心考察** | 考察审计模型能否在超长失败搜索轨迹中定位错误、归因根因，并提出通过专家准则判分的修复建议；不等同于重跑搜索成功。 |
| **评测维度** | `轨迹诊断` · `离线执行轨迹` · `轨迹质量` · `确定性指标` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.05212) · [💻 代码](https://github.com/lzzzx666/SearchAuditor) · [📊 结构化结果 JSON](../data/results/searchauditbench.json) · [📚 引用 4](https://www.semanticscholar.org/paper/b1c420e524ff84330896886bf30bb369c8239c0b) |
| **相关评测** | [AgenticRAGTracer](agenticragtracer.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) · [VAKRA](vakra.md) · [GISA](gisa.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/searchauditbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/searchauditbench-light.svg" />
  <img alt="SearchAuditBench 主轨道成绩对比图（Fully-Passed Score (FPS)）" src="../assets/charts/searchauditbench-light.svg" width="100%" />
</picture>

<sub>Fully-Passed Score (FPS) (%) · 20 条已记录结果 · 3 个骨干模型 · 已记录最佳：32.26%（SearchAuditor / GPT-5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/searchauditbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读正文第 1–6 节与附录 A–G，共 33 页，包括排除规则、标注规范、成本、盲审评判器、两个完整案例及五个审计提示；核对表 2–4。

[arXiv 2608.05212v1 · 2026-08-05](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

SearchAuditBench 从失败网页搜索轨迹中筛选 1,243 条单一关键错误样本，将离线失败诊断与过程级修复分开评测。

- **测量对象与构造**：8 个开放权重搜索模型在 5 个基准上运行统一 Search／Visit 框架产出 3,500 条原始轨迹；筛出可判分错误并排除参考答案有误、轨迹损坏、离线不可判的环境失败及无单一关键错误的样本，最终保留 1,243 条。四位作者标注者按例分工（每例一人定标），由 Claude Opus 4.6 先提出候选错误区域。
- **审计任务与示例**：审计者已知最终失败，但不可见金标答案且不能联网；SearchAuditor 结合整体、逆向约束和正向时间线三个分支诊断，再用轨迹窗口裁决并撰写修复指令。示例中模型明知题目要求完全立方数，却套用“两个立方和”题型输出 1729；有效修复必须恢复原数学约束而非泄露答案。
- **相比既有基准**：相比仅提供最终答案对错的 BrowseComp 等原任务以及最相近的诊断框架 AgentRx，SearchAuditBench 新增关键步骤、根因与过程级修复建议的监督，并在第 5.4 节把建议接入实际续跑，但仍不等同于在未知是否失败的在线运行中提前发现并纠错。

[来源](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

主实验在三种高推理强度审计主干上固定各阶段同一模型，并区分定位、诊断与修复三层指标。

- **评测协议与指标**：审计主干为 GPT-5.5、Gemini-3.1-Pro、Claude-Opus-4.8（均 high effort，各阶段共享同一主干）。CS-Strict 要求精确命中关键助手消息，CS-Loose 容许标注窗口，Diag 同时要求宽松定位与根因正确；DeepSeek-V4-Flash 逐项判分每例 3–5 项专家修复准则，Rep@Diag 仅以诊断正确子集为分母，FPS 则以全体样本为分母。
- **裁判盲审与预算边界**：对 200 个诊断通过输出的盲审整例一致率为 82.5%，不代表全流程标注一致性。主实验总预算与重复不确定性未完整给出；成本样本允许模型级与传输级重试，因此名义五阶段不等同于恰好五次调用。

[来源](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 固定 GPT-5.5 的离线审计结果

完整 1,243 条可审计失败；除 Rep@Diag 外以全部样本为分母，Rep@Diag 以各方法自身诊断正确子集为分母；FPS 要同时通过诊断和所有修复准则。原搜索任务没有在该表重跑。

| 审计方法 | CS-Strict（%） | Diag（%） | Rep@Diag（%） | FPS（%） |
| --- | --- | --- | --- | --- |
| All-at-Once | 38.29 | 32.90 | 80.68 | 26.55 |
| SearchAuditor | 44.89 | 38.05 | 84.78 | 32.26 |

事实位置：表 2 与第 5.1 节，第 5–6 页 · [来源](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 实际续跑：错误修复率与总体准确率

LiveBrowseComp 335 题；生成代理分别 Kimi-K2.6、Quest-35B，审计主干 GPT-5.5。Fix Rate 分母分别为 213、300 条可判分失败；总体分母均为 335，原正确率为 34.03%、8.96%。Generic hint 使用 SearchAuditor 的同一预测位置；重试从头开始，修复保留此前前缀，计算与上下文不同。

| 干预 | Kimi 修复率（%） | Kimi 总体正确率（%） | Quest 修复率（%） | Quest 总体正确率（%） |
| --- | --- | --- | --- | --- |
| 无引导重新运行 | 9.39 | 40.00 | 5.00 | 13.43 |
| 相同位置的泛化提醒 | 5.63 | 37.61 | 4.67 | 13.13 |
| SearchAuditor 修复续跑 | 17.37 | 45.07 | 10.33 | 18.21 |

事实位置：第 5.4 节与表 4，第 6–7 页 · [来源](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 同计算结构的审计视角对照

随机 300 例子集、GPT-5.5，保留三阶段流程；原文将三个整体副本定义为相同计算的对照，不等同完整 1,243 例成绩。该对照比跨主干或跨调用量比较更接近审计视角干预，仍未报告重复区间。

| 配置 | CS-Strict（%） | FPS（%） |
| --- | --- | --- |
| 整体＋逆向约束＋正向时间线 | 49.00 | 31.67 |
| 三个整体审计副本 | 46.00 | 27.33 |

事实位置：表 3 与第 5.3 节，第 6 页 · [来源](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

离线诊断和续跑恢复分别提供了独立证据，但筛选偏差、额外审计开销与口径错位限制了推广范围。

- **边界与混杂**：仅保留可从冻结轨迹辨识单一原因的失败会筛掉环境失败与多原因问题，故“多数失败源于证据使用而非检索”仅适用于本语料。实际续跑在 LiveBrowseComp 上对 213 条 Kimi 与 300 条 Quest 可判分失败截取到预测步骤注入修复（不可判运行仍计入总体错误）；SearchAuditor 优于重试与同位泛化提醒，但新增审计计算未与更大重试预算配平且已知失败。固定 100 例上 GPT-5.5 审计均值 214.1 秒、275.6K 输入 token，单次整体审计仅 38.5 秒、68.9K，质量提升伴随显著开销。
- **口径修正与统计注意**：第 5.4 节已在 LiveBrowseComp 实测修复续跑，不应误写为未开展的下一步；但 FPS 仍只是离线诊断及建议通过率，不能与续跑成功混同。附录 E 成本测于 100 例，而表 9 的 FPS 复制全量 1,243 例成绩，并非同子集性价比；共用裁判亦不自动消除对不同输出风格的差异误差。
- **未覆盖缺口与下一步**：在含成功、失败与环境异常的未筛选轨迹上测试在线触发，报告误报、错改正确运行的比例与最终成功；匹配含审计在内的总 token／时间预算，与多次独立重试和无诊断回滚对照，并以多人独立标注量化参考标签与裁判误差。

[来源](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:limitations:END -->
