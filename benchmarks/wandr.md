# WANDR：大规模发现、补全与逐记录证据核验

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-07-14` · [原始来源](https://arxiv.org/abs/2608.14747)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](wandr.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/wandr.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-07-14` |
| **核心考察** | 在实时网页上兼顾广度与深度地搜集记录，使用分层任务和无需穷举标准答案的逐条核验。 |
| **评测维度** | `实时与变化语料` · `网页与实时搜索` · `代码与研究仓库` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.14747) · [💻 代码](https://github.com/perplexityai/wandr) · [📊 结构化结果 JSON](../data/results/wandr.json) · [📚 引用 1](https://www.semanticscholar.org/paper/d8c31710779e097a4aecedee399ad29f3e511334) |
| **相关评测** | [LoHoSearch](lohosearch.md) · [LiveBrowseComp](livebrowsecomp.md) · [BrowseComp-Plus](browsecomp-plus.md) · [MERRIN](merrin.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/wandr-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/wandr-light.svg" />
  <img alt="WANDR 主轨道成绩对比图（Soft F1 (0–1)）" src="../assets/charts/wandr-light.svg" width="100%" />
</picture>

<sub>Soft F1 (0–1) · 7 条已记录结果 · 2 个骨干模型 · 已记录最佳：0.363 F1（Perplexity · high · Search as Code / GPT-5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/wandr.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 45 页正文与附录 A–J，涵盖所有任务构造／准入、实体规范化、评分伪代码与完整算例、运行成本、细粒度错误、输出交付消融和 RL 适用性边界；目视核对表 3–4 与第 41 页评分树。未运行线上研究任务或重新抓取其证据。

[arXiv 2608.14747v1 · 2026-08-14](https://arxiv.org/pdf/2608.14747v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

WANDR 将大规模网络调查表达为递归实体与子任务树，通过实时来源核验评测逐记录发现、补全与证据证明。

- **测量对象与构造**：500 个任务抽象自去标识产品请求的可复用结构，经作者／批评者循环、可执行与难度检查、10–12 次运行合并的近满配额可行性见证（不作答案键）、抽样裁判审计和可选人工签核筛选；任务中位数为 100 个核心成员、245 个记录，属于精选压力样本而非随机部署请求。
- **实体树与联动计分**：每个叶记录包含实体键、URL、摘录与结构化主张（例如为 70 家公司同时找任命证据与上市资格来源，共需至少 140 个配对叶记录而非任意 140 行）。实体别名经规范化并做开放身份语义去重，子任务沿共享键相乘，缺关键分支可令整个实体归零。
- **相比既有基准**：相比 WideSearch 与 DeepWideSearch 依赖单元格评分与人工金标准，WANDR 将要求转为递归实体／子任务树并以实时来源核验替代枚举全部答案，新增“每实体完成重复调查与证明”的坐标；它与 DRACO 报告质量评价互补，但所称 recall 是相对任务配额的质量调整完成度，而非对真实世界所有合格实体的召回。

[来源](https://arxiv.org/pdf/2608.14747v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

统一由 GPT-5.4 分级执行核验与树形聚合，但受测的六个生产系统各只运行一轮且配置未配平。

- **评测协议与叶级核验**：GPT-5.4 在抓取分流／规范化用 low、判断用 medium、身份去重用 high，异常页面走浏览器重试。完整叶判定要求页面可用、主张明确、摘录忠实、实体有效、整页满足所有条件且摘录单独足以证明所有条件；retrieval-only 仅查整页满足。仅置信度 2 或 3 的叶信号计入评分，更低等级视为缺失（不进 precision，但可能造成 recall 配额缺口）。
- **聚合口径与系统边界**：Soft precision 平均已交子节点；recall 对同实体取最差值、保留配额内最高分成员并补零；hard 在递归节点将不足满分的得分压为零，同时保留子任务乘法与固定标签平均。每题算 F1 后等权平均，不能用总体均值反推表中 F1；六个生产系统模型、接口、工具、交付渠道与预算不等，终端错误重试仍败按零计入 500 分母。

[来源](https://arxiv.org/pdf/2608.14747v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 记录质量与配额完成仍有明显损失

500 题各一轮，完整 verdict，错误运行补零后逐题等权平均；同模型名也不代表相同系统配置。成本为论文运行时 solver 账单，延迟不含核验，不是当前报价或等预算比较。Perplexity 用文件分享，另外两者从沙盒取文件。

| 系统／主运行配置 | 完成运行／500 | Soft F1（0–1） | Hard F1（0–1） | 求解成本（美元／题） | 求解中位延迟（分钟） |
| --- | --- | --- | --- | --- | --- |
| Perplexity / GPT-5.5 high / Search as Code | 500 | 0.363 | 0.133 | 5.20 | 14.9 |
| Anthropic / Opus 4.8 high / Managed Agents | 500 | 0.249 | 0.072 | 46.43 | 73.7 |
| OpenAI / GPT-5.5 high / Responses API | 499 | 0.121 | 0.035 | 0.50 | 8.6 |

事实位置：表 3–5，PDF 第 15–16 页 · [来源](https://arxiv.org/pdf/2608.14747v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 同一 45 题上增加 effort 并非总能提升

相同 45 个排程任务，各系统保留其最佳交付渠道；Perplexity xhigh 完成 44/45，其余 45/45，所有分数／成本仍除以 45。无重复方差；不同系统的同名 effort 不是统一计算预算。

| 系统／effort | Soft F1（0–1） | Hard F1（0–1） | 求解成本（美元／题） |
| --- | --- | --- | --- |
| Perplexity / high | 0.397 | 0.156 | 4.75 |
| Perplexity / xhigh | 0.447 | 0.224 | 7.32 |
| OpenAI / high | 0.153 | 0.073 | 0.49 |
| OpenAI / xhigh | 0.127 | 0.060 | 0.74 |

事实位置：表 6–7，PDF 第 18 页 · [来源](https://arxiv.org/pdf/2608.14747v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

高分系统体现了编排与状态管理的潜在价值，但抓取后端共用、口径差异与单轮运行限制了因果归因。

- **边界与混杂**：Perplexity 的优势与可编程扇出、持久候选表及配额回填一致，但非单因素因果实验，且其 solver 与评估首轮抓取共用后端，可能带来可访问性对齐优势；实时页面漂移、动态内容丢失与 LLM 身份／证据判断均会影响分数。最高 hard F1=0.133 并非 13.3% 整题通过率，而是成员层任务均值；结构深度与规模同内容难度共变，45 题交付消融为独立随机运行，RL 章节亦未报告训练增益。
- **口径与日期核对**：正文泛称 hard precision 为完整成员，但附录 G 仅对 recall 作配额补零（附录 H 的 Delhi 仅交 1/2 所需遗址却得 hard/soft precision=1/1、recall=0/0.5），故配额完整性须看 hard recall。主结果以 500 题补零平均，而错误分解子集另有分母（如 Parallel 仅 350）；论文署期 7 月 16 日、arXiv v1 为 8 月 14 日，登记的 7 月 14 日不等同 arXiv 首发。
- **未覆盖缺口与下一步**：固定模型、检索与抓取后端、总费用与 token 配额，做多次配对重复并随机对照代码编排、并行搜索、显式配额状态与回填；冻结证据快照并以独立 fetcher／人工抽样复核，分项报告配额完成、条件满足、摘录忠实度与真实集合覆盖估计，同时排查超额提交、别名填充与缓存污染。

[来源](https://arxiv.org/pdf/2608.14747v1)
<!-- EVIDENCE:limitations:END -->
