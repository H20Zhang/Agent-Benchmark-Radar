# AgenticDataBench：数据科学任务与细粒度技能评估

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-07` · [原始来源](https://arxiv.org/abs/2607.01647)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](agenticdatabench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/agenticdatabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-07†` |
| **核心考察** | 用细粒度技能分类检查真实数据科学工作流的覆盖情况。 |
| **评测维度** | `端到端分析` · `业务语义与交付` · `轨迹质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2607.01647) · [📊 结构化结果 JSON](../data/results/agenticdatabench.json) · [📚 引用 11](https://www.semanticscholar.org/paper/737422a2cb857d6f59da6d51036d7ec14fc73fe6) |
| **相关评测** | [Data Exploration Benchmark](data-exploration-benchmark.md) · [DataClawBench](dataclawbench.md) · [DSGym](dsgym.md) · [StatABench](statabench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agenticdatabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agenticdatabench-light.svg" />
  <img alt="AgenticDataBench 主轨道成绩对比图（Overall accuracy）" src="../assets/charts/agenticdatabench-light.svg" width="100%" />
</picture>

<sub>Overall accuracy (%) · 12 条已记录结果 · 3 个骨干模型 · 已记录最佳：49.39%（Codex / Kimi-K2.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/agenticdatabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读第 1–7 节及所有方法、设置、结果、技能诊断与预算讨论（14 页，含参考文献；无附录），检查表 4 和图 7–9。

[arXiv 2607.01647v1 · 2026-07-02](https://arxiv.org/pdf/2607.01647v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

AgenticDataBench 先构建 433 项细粒度数据科学技能体系，再据此组织 344 道跨 15 个领域的可执行数据任务，在 Docker 环境中评测多模型与多代理框架的交互表现。

- **测量对象与构造**：从 6,510 个 Stack Overflow 解法中提取 29,602 个步骤描述，经嵌入聚类、LLM 拆分合并与专家修订得到 433 项技能；据此选取 102 个真实业务任务，并在公开数据上生成、人工校验 242 个任务（共 344 题），统一在含 Bash、Python 与数据库的 Docker 环境中执行。
- **框架与预算差异**：四个代理框架分别配对 Qwen3.5-397B-A17B、Kimi-K2.5、Claude Sonnet 4.6，使用默认温度但预算各异——DA-Agent 最多 80 步、保留 15 步历史、每步 1 分钟；Smolagents 最多 40 个编码步骤、每步 5 分钟；Claude Code 与 CodeX 每题 60 分钟且步骤超时自适应。
- **相比既有基准**：<!-- EDITORIAL-METHOD:START -->相比 DataSciBench 与 DA-Code 以任务输出为主要终点，AgenticDataBench 进一步用细粒度技能标签刻画同一执行任务，增加的是诊断分辨率而非新的统一成功定义；跨框架预算和软评分差异仍须独立保留。<!-- EDITORIAL-METHOD:END -->

[来源](https://arxiv.org/pdf/2607.01647v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

评测同时输出混合任务总分与事后 LLM 技能诊断，二者属于不同的验证层级。

- **协议与控制**：任务评分综合表格、JSON、文本、图表检查和归一化建模指标，统一映射到 0–1 后以百分制报告总分。
- **技能诊断边界**：另一 LLM 根据参考解法、技能标注与评分反馈诊断技能使用情况，出现少于三次的技能不进入技能比较；该诊断层属于解释层，并非独立的逐步骤可执行真值。

[来源](https://arxiv.org/pdf/2607.01647v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 固定 Kimi-K2.5 的框架与成本对照（选取结果）

344 个任务；任务分数混合二元与连续评分，完整聚合权重未说明；token 是轨迹均值；成功步骤占比以执行步骤为分母，不是答题正确率；预算随框架不同，不能作为等成本消融。

| 框架 | 任务总分（0–100） | 每轨迹 token（千） | 成功执行步骤占比（%） |
| --- | --- | --- | --- |
| Smolagents | 43.8 | 379.4 | 88.1 |
| DA-Agent | 44.8 | 145.4 | 94.1 |
| CodeX | 48.8 | 1091.2 | 59.5 |

事实位置：表 4–5，PDF 第 9–10 页；第 3.3、6.1 节 · [来源](https://arxiv.org/pdf/2607.01647v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

固定 Kimi-K2.5 时不同框架的得分与 token 开销差距显著，但多重变量同步变动限制了单因素归因。

- **边界与混杂**：CodeX 得分更高但平均步骤更多、成功执行步骤占比更低，体现探索与执行效率的权衡而非单纯按报错率排序；由于预算、上下文管理和提示适配共同变化，不能把优势单独归因于技能覆盖或跨步数据复用。
- **报告口径与披露缺口**：表 4 将 Claude Code / Kimi-K2.5 总分记为 44.3（正文一处误写为 43.3，本页采用表格）；技能裁判模型、人工一致性验证、重复次数及完整总分权重未披露；最多抽检十个失败任务的预算干预不能证明普遍预算不敏感。
- **未覆盖缺口与下一步**：固定模型、总时间与 token 预算，在同一框架内分别加入数据概要、跨步骤缓存与技能检索，以任务输出得分为主并人工抽检技能诊断准确度，同时测量大文件重复读取量与失效缓存问题。

[来源](https://arxiv.org/pdf/2607.01647v1)
<!-- EVIDENCE:limitations:END -->
