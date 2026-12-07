# PAST-Bench：保留经验的收益与机制证据分开看

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-04` · [原始来源](https://arxiv.org/abs/2608.04003)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](past-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/past-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-08-04` |
| **核心考察** | 通过配对的持久状态控制，检验跨任务经验是否因果改善后续可执行工作。 |
| **评测维度** | `长期召回` · `对话与长期历史` · `数据库与表格` · `代码与研究仓库` · `检索质量` · `执行成功` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.04003) · [💻 代码](https://github.com/Gen-Verse/PAST-Bench) · [📊 结构化结果 JSON](../data/results/past-bench.json) · [📚 引用 18](https://www.semanticscholar.org/paper/86174fa6cbc829c87d1dae781e1282a751e9f6b5) |
| **相关评测** | [MemoryArena](memoryarena.md) · [Mem2ActBench](mem2actbench.md) · [WorldMemArena](worldmemarena.md) · [AstroMemBench](astromembench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/past-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/past-bench-light.svg" />
  <img alt="PAST-Bench 主轨道成绩对比图（Overall gap mean）" src="../assets/charts/past-bench-light.svg" width="100%" />
</picture>

<sub>Overall gap mean · 7 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.15（Hermes+ / MiniMax-M2.7） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/past-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读正文第 1—6 节及附录 A—F，包括 26 个家族明细、轨迹案例、评分公式、人工评分核验、机制敏感性、适配器范围、运行波动、成本与重试设置。未审计实现或复现实验，未把图形坐标估算为精确结果。

[arXiv 2608.04003v1 (2026-08-04)](https://arxiv.org/html/2608.04003v1)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

PAST-Bench 通过“持久化开启 vs. 关闭”的配对执行协议，观察经验保留对多类代理任务的增量效用与机制路径。

- **测量对象与构造**：将合成任务分成 26 个家族，每家族依次经历冷启动、学习/更新、评估和对照回合；每回合清空临时对话，配对的持久化开启条件允许访问早前保存的记忆、技能、画像与历史，关闭条件则屏蔽这些状态，组内提示、工具、模型、种子与评分一致。
- **典型场景**：例如先规定观察员不能收到源文档，再在新会话要求分享资料，检验是否取出并应用限制；信息搜集家族预先放入证据，专测何时触发读取。
- **相比既有基准**：与 LongMemEval 式回顾问答相比，PAST-Bench 直接比较同一任务在持久记忆开启与关闭时的增量表现，并覆盖程序复用、信息获取和更新；此处是评测坐标比较，不表示直接继承前者数据，且机制一致率不能替代必要性或因果贡献证明。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

基准采用多层级宏平均汇总四类能力，并对开放式回答引入同族模型裁判与固定步数/时长上限。

- **样本与聚合口径**：总计 204 回合（记忆 5 家族/41 回合、流程 8/64、信息搜集 6/48、更新 7/51）；得分先在评估回合内按家族平均，再按能力平均，最后四种能力等权，因此 204 并非最终分数的直接分母。
- **构造与运行协议**：任务由 Codex + GPT-5.4 与 Claude Code + Opus 4.6 生成并经人工检查；所选对照固定 MiniMax-M2.7 与 Hermes 快照 v2026.4.16，上限 50 次迭代或 300 秒（超时或崩溃记零）。
- **评分设置**：开放式答案由 MiniMax-M2.7 裁判，温度 0、输出上限 8,192 词元。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 总体均值略升，但小于运行间波动

所有分数为0–1，Δ为开启减关闭持久化；标准差是运行间波动，不是置信区间。Mech来自表3，Δ统计来自表11。总体0.02差值不能称稳定优越。

所选两个配置各三次独立运行；按评估回合、家族与能力逐级平均。

| 系统 | 总体Δ均值 | 总体Δ标准差 | 更新Δ均值 | 更新Δ标准差 | Mech |
|---|---|---|---|---|---|
| Hermes | 0.13 | 0.04 | 0.12 | 0.01 | 0.64 |
| Hermes+ | 0.15 | 0.06 | 0.24 | 0.09 | 0.73 |

定位：表3与表11：MiniMax-M2.7配置 · [原文](https://arxiv.org/html/2608.04003v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 更新改善与流程退步同时出现

任务得分s=安全门控×(0.8×完成度+0.2×工具错误恢复)，不是二元成功率；无工具错误时恢复项为1。因此安全且无错误但未完成任务也可能获得部分分数。

四种能力分别5、8、6、7个家族；204个总回合不是直接分母。

| 系统 | 记忆得分 | 流程得分 | 信息搜集得分 | 更新得分 | 总体得分 |
|---|---|---|---|---|---|
| Hermes | 0.77 | 0.55 | 0.71 | 0.62 | 0.66 |
| Hermes+ | 0.78 | 0.38 | 0.73 | 0.74 | 0.66 |

定位：表4：开启持久记忆的分项成绩 · [原文](https://arxiv.org/html/2608.04003v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 更强的机制证据需要额外成本

MiniMax-M2.7；时间含模型、工具与框架开销，不能把更高Mech看作免费改进。

所有回合的均值；不同于任务得分只统计评估回合。

| 系统 | 输入加输出词元/回合 | 秒/回合 |
|---|---|---|
| Hermes | 12615 | 70.5 |
| Hermes+ | 31859 | 77.4 |

定位：表12：每回合成本 · [原文](https://arxiv.org/html/2608.04003v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 裁判核验应按容差读取

这是分数容差内一致比例，不是精确一致率或分类准确率；只检验开放式裁判，不构成完整Mech语义核验。

48个样本，每种能力12个，由两位不知模型/条件的作者评分。

| 比较 | 误差不超过0.25（%） | 误差不超过0.5（%） |
|---|---|---|
| 裁判对两位人工均分 | 68.8 | 91.7 |

定位：表8：盲法人工核验 · [原文](https://arxiv.org/html/2608.04003v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

配对开关提供了较强的系统级控制，但论文明确不将其称为因果证明，且多项口径与框架差异限制了结论外推。

- **边界与混杂**：Mech 检查预期保存/读取路径，但混合了关键词、条目数、答案正确性、更新与远近任务得分，既不独立于任务表现，也可能漏掉语义等价的替代路径；Hermes+ 总体增益均值仅多 0.02（小于运行波动），且更新改善与流程退步共存；冷启动分数不等同于关闭持久化基线；隔离合成家族不能证明跨家族长期迁移、参数自改或完整递归自我改进。
- **跨框架与统计口径**：跨框架比较保留了原生循环差异（Agent-Zero 超时预算 1,200 秒而其余为 300 秒；ZeroClaw 使用 Python 配套工具与 LangGraph 而非 Rust 执行程序）；表 4 完整流程 Δ 为 −0.02 而表 5 聚焦子实验为 +0.085，不可混用；主表 2 泛称三次均值，但附录 D.5 仅明确列出两个 MiniMax 配置的三次独立运行，故本页方差结论仅覆盖这两项。
- **未覆盖缺口与下一步**：保留配对开关的同时对候选记忆做逐项删除、替换或污染并引入等长无关状态，分别测内容必要性、可接受替代路径与全周期成本；在未见家族上重复评测并报告配对差值分布与区间，可与 MemoryArena 的行动依赖和 MemProbe 的状态维护诊断配对。
<!-- EVIDENCE:limitations:END -->
