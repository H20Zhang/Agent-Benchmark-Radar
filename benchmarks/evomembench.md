# EvoMemBench：把记忆更新时序与任务能力分开看

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-05-18` · [原始来源](https://arxiv.org/abs/2605.18421)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](evomembench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/evomembench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-05-18†` |
| **核心考察** | 在回合内与跨回合、知识型与执行型两条轴上统一比较记忆系统。 |
| **评测维度** | `记忆驱动行动` · `文档与语料库` · `网页与实时搜索` · `回答质量` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.18421) · [💻 代码](https://github.com/DSAIL-Memory/EvoMemBench) · [📊 结构化结果 JSON](../data/results/evomembench.json) · [📚 引用 23](https://www.semanticscholar.org/paper/7fd669266b5a08fcfbf2a5838c68e14590ac9eb0) |
| **相关评测** | [CompAct-Bench](compact-bench.md) · [DC-Bench](dc-bench.md) · [MemoryArena](memoryarena.md) · [AstroMemBench](astromembench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/evomembench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/evomembench-light.svg" />
  <img alt="EvoMemBench 主轨道成绩对比图（EventQA accuracy %）" src="../assets/charts/evomembench-light.svg" width="100%" />
</picture>

<sub>EventQA accuracy % · 18 条已记录结果 · 1 个骨干模型 · 已记录最佳：91.2%（A-MEM / DeepSeek-V3.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/evomembench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 v2 正文第 1—6 节及附录 A—C，包括完整改写提示、指标、方法适用范围与全部补充结果表；检查 PDF 图 3—4 热图标签与官方仓库概览。未审计实现、重建数据计数或独立运行。

[arXiv 2605.18421v2 (2026-06-15)](https://arxiv.org/html/2605.18421v2)

[辅助材料（2026-09-30查阅）](https://github.com/DSAIL-Memory/EvoMemBench)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

EvoMemBench 用统一的记忆更新时序组织六套知识与执行测试，用以区分“单任务内保留/修订”与“跨任务经验累积”。

- **测量对象与构造**：将记忆按“单任务内 vs. 跨任务”与“知识 vs. 执行”两条轴展开为六套测试；所谓“自演化”指外部记忆随观察更新，而非更新模型参数。单任务内按每个信息块或交互轮更新；跨任务在共享背景内逐题写回经验并在更换独立背景时清空；跨环境迁移则先在来源环境建库再冻结记忆测目标环境。
- **相比既有基准**：知识保留与修订直接复用 MemoryAgentBench 的检索和选择性遗忘任务，工具使用改写自 BFCL，跨任务知识取自 CL-Bench，并继承 xbench、WebWalkerQA 与 ALFWorld。核心变化是将既有任务纳入统一更新时序，例如先创建目录、后续仅指代“刚建的目录”同时保留金标准操作顺序以减少显式重复答案。
- **归因提醒**：改写后的任务仍高度依赖规划、工具调用与评分器，不能将全部失败直接归因于记忆模块。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

六套题库覆盖知识问答与多步执行，主比较固定骨干模型但各方法的实际条目长度、计算量与适用子集并不完全对齐。

- **样本规模**：六套题库共报告 5,754 个样本，包括 InEp-Know 2,800、InEp-Exec 800、CrossEp-Know 884、CrossEp-Tool 800、CrossEp-Web 270、CrossEp-Emb 200。
- **协议与模型控制**：15 种记忆方法共用 DeepSeek-V3.2；Gemini-3-Flash 与 GPT-5-mini 仅作为异骨干长上下文参照，不能用于隔离记忆机制；各设置只评适用方法，并非完整 15×6 矩阵。
- **检索与窗口设置**：默认嵌入为 text-embedding-v4，知识任务取前 10 条、执行任务取前 3 条（未对齐条目长度与计算量）；InEp-Exec 测试 16K/32K/64K/128K 窗口，优先保留当前输入与记忆并截去较早历史。
- **计分与成本口径**：知识按正确答案比例、执行按最终目标成功率评分，进度分另按每任务通过的检查点比例再平均；总词元包含任务代理与记忆模块的全部输入与输出调用。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 保留事实与修订冲突不是同一能力

相同DeepSeek-V3.2骨干。单跳和多跳是FactConsolidation两类，不是删除存储的验证。提高检索类成绩不保证提高冲突修订成绩。

InEp-Know题库包含2000个检索样本与800个修订样本；四列各用对应子集，不是共同分母。

| 方法 | EventQA准确率% | LongMemEval S*准确率% | 多跳修订准确率% | 单跳修订准确率% |
|---|---|---|---|---|
| DeepSeek-V3.2 | 83 | 32.33 | 10 | 65 |
| BM25 | 88.8 | 50.33 | 7 | 54 |
| Mem0 | 79.2 | 52 | 7 | 49 |
| A-MEM | 91.2 | 51 | 5 | 35 |

定位：表3：部分保留与修订结果 · [原文](https://arxiv.org/html/2605.18421v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 窗口更大不保证成绩单调上升

同一骨干的报告Overall成功率。窗口包含当前请求、记忆与保留历史，扩大窗口并不使所有方法单调改善。

表2报告每领域200题、共800题；逐格完成数和重复运行区间未列。

| 方法 | 16K成功率% | 32K成功率% | 64K成功率% | 128K成功率% |
|---|---|---|---|---|
| DeepSeek-V3.2 | 28.5 | 35.5 | 45.3 | 39.5 |
| BM25 | 36.5 | 44.5 | 47.2 | 40.5 |
| ReasoningBank | 43 | 49.5 | 47.1 | 48 |
| AWM | 31.5 | 43 | 53.1 | 35 |

定位：表4：部分单任务执行窗口比较 · [原文](https://arxiv.org/html/2605.18421v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 难度档位与汇总权重改变解释

共享背景内顺序写回，按DeepSeek-V3.2基线成绩将背景分成三个难度档。Overall数值对应四领域等权均值，不是884题汇总准确率；Hard基线为0的结果受分档方式影响。

120个背景、884题，四领域题数为294/257/306/27；每领域难度档精确题数未列。

| 方法 | Easy准确率% | Medium准确率% | Hard准确率% |
|---|---|---|---|
| DeepSeek-V3.2 | 52.1 | 12.6 | 0 |
| BM25 | 47.2 | 13.8 | 10.1 |
| A-MEM | 43.8 | 10 | 6.7 |
| ACE | 44.8 | 16.5 | 13 |

定位：表5：部分跨任务知识难度比较 · [原文](https://arxiv.org/html/2605.18421v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 执行改善也要看计算成本

ALFWorld跨任务经验累积；成功率列是两个类别，词元列是六类别按题数加权均值，不能把总体成本当成这两个子集的单独成本。

Clean & Place为37题、Pick Two & Place为45题；词元均值覆盖六类共200题。

| 方法 | Clean & Place成功率% | Pick Two & Place成功率% | 平均总词元 |
|---|---|---|---|
| DeepSeek-V3.2 | 56.8 | 57.8 | 37175 |
| A-MEM | 81.1 | 84.4 | 57338 |
| ReasoningBank | 81.1 | 73.3 | 43609 |

定位：表6与表9：部分具身任务表现与成本 · [原文](https://arxiv.org/html/2605.18421v2)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:result-5:START -->
## 部分完成与最终成功必须分开

InEp-Exec 16K同骨干条件。进度是部分完成，最终成功要求完整目标；步数与词元都包含失败运行，不代表成功任务的单位成本。

报告题库800题，逐格完成数与置信区间未说明。

| 方法 | 最终成功率% | 进度分% | 平均步数 | 平均总词元 |
|---|---|---|---|---|
| DeepSeek-V3.2 | 28.5 | 50.9 | 12.59 | 74630 |
| BM25 | 36.5 | 57 | 13.58 | 109255 |
| ReasoningBank | 43 | 58.9 | 15.47 | 151345 |

定位：表4、14、15与16：16K下的表现与成本 · [原文](https://arxiv.org/html/2605.18421v2)
<!-- EVIDENCE:result-5:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

这些结果支持按任务、预算和记忆表示做场景化选型，但不支持统一最佳系统或单一记忆能力总分。

- **边界与混杂**：程序化方法、检索和压缩同时改变内容、提示与计算，缺少逐组件因果隔离；跨环境热图虽出现正负迁移，但“与目标决策过程匹配”仍停留在解释层面，未被匹配度干预直接证明。
- **统计与上限缺失**：文中未给出重复种子、置信区间或完整温度/输出上限，小差距不能视为稳定排序；基准亦未提供人类或理想记忆统一上限，异模型长上下文参照不能充当上限。
- **样本与溯源缺口**：题库规模不等于逐行完成数；工具使用多项成绩以 2 个百分点步进，但单凭此点不能认定分母为 50 或推翻每领域 200 题的说明；表 5 的 Overall 数值对应四领域等权均值；当前 README 文件名带 `BFCL_v4` 而附录 A 描述 `BFCL-V3-MultiTurn`，该版本差异需要实现溯源，不能据此直接改写论文成绩版本。
- **未覆盖缺口与下一步**：与 MemoryAgentBench 并读，固定题目、骨干、提示与可见词元，分别比较不更新、原始历史检索和经验写回；在按另一骨干预先划定的难度组上复测并报告共同样本、种子和成本；跨环境实验需同时保留无记忆、来源记忆冻结与目标内学习三组，以区分一般上下文帮助与可迁移经验。
<!-- EVIDENCE:limitations:END -->
