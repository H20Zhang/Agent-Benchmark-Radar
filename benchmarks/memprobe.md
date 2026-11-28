# MEMPROBE / MemAudit：任务做完后，记忆里究竟留下了什么

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-06-23` · [原始来源](https://arxiv.org/abs/2606.24595)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memprobe.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memprobe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-06-23†` |
| **核心考察** | 普通协助结束后，能否从智能体留下的记忆产物中恢复隐藏的用户状态。 |
| **评测维度** | `长期召回` · `结构化记忆` · `记忆驱动行动` · `用户状态与个性化` · `代码与研究仓库` · `检索质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.24595) · [💻 代码](https://github.com/sora1998/MemProbe) · [📊 结构化结果 JSON](../data/results/memprobe.json) · [📚 引用 2](https://www.semanticscholar.org/paper/dcbc83076a37f6200d84d8815b7a6ba0aa309ef4) |
| **相关评测** | [MemoryArena](memoryarena.md) · [ImplicitMemBench](implicitmembench.md) · [WorldMemArena](worldmemarena.md) · [Agent Memory Bakeoff](agent-memory-bakeoff.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memprobe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memprobe-light.svg" />
  <img alt="MEMPROBE 主轨道成绩对比图（Full-store B (0–1)）" src="../assets/charts/memprobe-light.svg" width="100%" />
</picture>

<sub>Full-store B (0–1) · 4 条已记录结果 · 已记录最佳：0.624（longctx_full） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memprobe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述主论文版本的方法、设置、关键结果与局限；未独立复现实验。

论文 v2 主文与附录 A—K，包含 PDF 提示及案例；另核对官方复现指南和结果说明。

- [arXiv:2606.24595v2](https://arxiv.org/html/2606.24595v2)
- [main@2026-09-30（复现说明）](https://github.com/sora1998/MEMAUDIT-bench/blob/main/docs/reproduction.md)
- [main@2026-09-30（官方仓库）](https://github.com/sora1998/MEMAUDIT-bench)

下列表格重新组织了有来源的选定事实。页首历史参考与正文采用的版本、切分和模型可能不同，不能跨表混合成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象、方法与比较

MEMPROBE（9 月 v2 改名为 MemAudit）在普通交互结束后冻结记忆存储并反向审计可恢复的用户状态，将即时协助效果与持久记忆留存拆开评估（[原文](https://arxiv.org/html/2606.24595v2)）。

- **身份区分**：MEMPROBE 为 6 月基准名、9 月 v2 标题为 MemAudit，与另一篇 9 月 MemProbe 稳定性—可塑性论文并非同一身份。
- **测量对象与构造**：先让智能体协助模拟用户完成普通任务，随后冻结最终记忆存储，分别通过“完整存储读取”或“每目标检索前 5 条”重建隐藏的结构化用户状态。
- **相比既有基准**：相比仅看下游任务成功率的评测，它补足的是任务结束后的记忆产物审计。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与分母

以下评测协议、样本分母与聚合规则界定了表 2 比较范围（[设置来源](https://arxiv.org/html/2606.24595v2)）：

- **规模与分母**：50 名模拟用户、每人 31 个目标（共 1,550 个目标），交互上限 25 轮，重建读取与评判均使用 GPT-5.4-mini。
- **评测协议与指标口径**：恢复指标 B 先按类别求均值再对 5 类等权平均，并非全部目标直接合并的二元准确率；表中 SD 为用户间标准差而非置信区间；官方发表的 Mem-T 条件为 `memt_memonly`（Mem-T-4B 管记忆，共同骨干给最终回答）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一最终存储，不同访问方式

论文v2表2，50用户×31目标；五类等权恢复分数，同一轨迹结束后的同一存储分别完整读取与前5条读取。

| 系统 | 完整存储B（0–1） | 完整存储SD | 前5条B（0–1） | 前5条SD |
|---|---|---|---|---|
| amem | 0.611 | 0.062 | 0.54 | 0.062 |
| longctx_full | 0.624 | 0.067 | 0.503 | 0.075 |
| mem0 | 0.613 | 0.06 | 0.473 | 0.079 |

完整读取和检索读取都可能失分，但不能把全部差距等同于存储删除：表示形式、读出、查询和截断都参与。`longctx_full` 存的是原始对话，仍不是完美恢复。

事实来源：v2 表 2 · [原文](https://arxiv.org/html/2606.24595v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 即时任务完成与持久恢复不是同一个指标

v2表2的无记忆对照；完成率和类别平衡恢复分数有不同测量对象与汇总，不能互换。

| 配置 | 任务完成率（%） | 完整存储B（0–1） |
|---|---|---|
| nomem | 99.935 | 0.0 |

这是一条诊断证据：普通协助接近完成，并不意味着记住了用户状态。未报告的无记忆前 5 条结果不能填成零。

事实来源：v2 表 2 · [原文](https://arxiv.org/html/2606.24595v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界、缺口与下一步

恢复分数刻画的是按细则重建用户状态的能力，而非对纯存储保真的直接测量（[原始证据](https://arxiv.org/html/2606.24595v2)）。

- **证据支持与结论边界**：模拟用户、可披露属性筛选与分叉交互轨迹限制了外推与因果归因；页首首版历史参考与本节 v2 结果须保持分开。
- **系统与版本差异**：Mem-T 完整读取存在上下文溢出，不能据此判为“记忆最差”（论文 v2 报 0.130 ± 0.251，官方 README 报 0.131 ± 0.251，差异未解决），且其最多可用 6 步 ReAct 搜索而非单次近邻读取；官方明确当前 main 模拟器不同于 paper-v1 归档，新 main 运行不等同于原实验重放。
- **未覆盖缺口与下一步**：相比单一关注下游成功率，本基准补足记忆产物审计；下一步应固定轨迹、存储与读取预算，并将记忆恢复分数与后续个性化效用配对观察。
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

上述方法、对照与局限一起决定何时适合使用这个基准；表格不构成跨协议排行榜，结构校验也不证明事实正确或完成复现。

相关测量与对照：[LoCoMo](locomo.md) · [LongMemEval](longmemeval.md) · [MemProbe (stability–plasticity)](memprobe-stability-plasticity.md)

<!-- RESEARCH-DECISION:END -->
