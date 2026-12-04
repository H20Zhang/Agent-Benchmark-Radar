# GISA：用结构化答案检验网页信息搜集

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-02-06` · [原始来源](https://arxiv.org/abs/2602.08543)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](gisa.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/gisa.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-02-06†` |
| **核心考察** | 考察真实信息需求下的搜索规划、纵向推理、横向汇总和结构化作答。 |
| **评测维度** | `推理密集检索` · `迭代式搜索` · `实时与变化语料` · `轨迹诊断` · `网页与实时搜索` · `数据库与表格` · `多源与异构数据` · `回答质量` · `轨迹质量` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.08543) · [💻 代码](https://github.com/RUC-NLPIR/GISA) · [📦 数据](https://huggingface.co/datasets/RUC-NLPIR/GISA) · [📊 结构化结果 JSON](../data/results/gisa.json) · [📚 引用 7](https://www.semanticscholar.org/paper/85dbc02766ab1e47b63a4422e5392694fe31e49f) |
| **相关评测** | [MERRIN](merrin.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [MC-Search](mc-search.md) · [EvoBrowseComp](evobrowsecomp.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/gisa-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/gisa-light.svg" />
  <img alt="GISA 主轨道成绩对比图（Overall EM）" src="../assets/charts/gisa-light.svg" width="100%" />
</picture>

<sub>Overall EM (%) · 4 条已记录结果 · 1 个骨干模型 · 已记录最佳：19.3%（ReAct (thinking) / Claude Sonnet 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/gisa.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：正文第 1–8 节及附录 A–C，包括全部分析、格式归一化、提示、工具与行为指标；未核实动态数据实际更新记录。
- **主来源版本**：[arXiv v1；PDF 所印日期为 2026-02-09](https://arxiv.org/pdf/2602.08543v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相较 BrowseComp 的单个短答案与 DeepResearch Bench 的长报告偏好评分，GISA 要求输出可确定性归一化的集合、列表和表格。
- **测量坐标变化**：它将大范围网页信息搜集转化为确定性结构化比对，同时暴露整表精确匹配对局部格式和缺项的高度敏感性。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

GISA 将开放网页信息搜集后的结构化输出完整性与人工检索轨迹对照设为测量对象。

- **测量对象与构造**：15 名信息检索方向研究生从浏览中提出问题，明确 `item` / `set` / `list` / `table` 结构与排序约束，仅用 Google 人工求解并记录搜索、结果页与点击轨迹，由另一人核验答案与轨迹一致。
- **难度过滤与规模**：剔除 `DeepSeek-V3.2` 在无推理无搜索条件下可完整答对的题目，保留 373 题（稳定题 223、动态题 150）。
- **确定性结构指标**：回答经 TSV 抽取及大小写、空白、数字格式归一化后计算整答 EM，同时报告集合 F1、列表内容 F1、SequenceMatcher 顺序分以及表格行 F1 与单元格 F1；人工轨迹仅作过程参照，不代表唯一正确搜索路径。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 3 与表 4 时，必须固定题型分布、ReAct 工具预算以及商业系统的额外格式转换环节。

- **题型与评测协议**：四类题型依次为 22、50、48、253 题；ReAct 使用 Google Serper 取前 10 条并由 Jina 读取网页，再经同一基座的非思考模式摘要；每题上限 30 次工具调用、每步上限 8,192 输出 token，禁用并行调用。
- **商业系统差异**：商业产品内部预算不对齐，Google AI Mode 回答还经人工转为 CSV，不能按同协议与 ReAct 基线直接排序。
- **判分与维护声明**：最终答案经归一化后确定性评分（无 LLM 答案裁判），但浏览摘要仍依赖 LLM；动态答案承诺每月维护，本次未核查实际更新日志。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 完整成功与局部信息质量

分数为百分数；整体 EM 分母为 373 题，表格指标在 253 题上计算；共享 ReAct 工具及 30 次调用上限。

| Claude 4.5 Sonnet 模式 | 整体 EM | 表格 EM | 表格行 F1 | 表格单元格 F1 |
|---|---|---|---|---|
| 无推理模式 | 16.36 | 9.49 | 47.85 | 63.71 |
| 推理模式 | 19.3 | 13.04 | 49.92 | 65.17 |

事实来源：表 3 · [论文](https://arxiv.org/pdf/2602.08543v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 更高分不必更多调用或费用

373 题每题平均；费用使用论文当时单价，含主推理与浏览摘要的模型 token，不应解释为现价或完整服务成本。

| Claude 4.5 Sonnet 模式 | 搜索调用 | 浏览调用 | token 费用（美元） |
|---|---|---|---|
| 无推理模式 | 10.11 | 5.67 | 1.62 |
| 推理模式 | 7.57 | 4.63 | 1.37 |

事实来源：表 3–4 · [论文](https://arxiv.org/pdf/2602.08543v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **整表全对与局部信息质量必须拆看**：Claude 4.5 Sonnet 推理模式的整体 EM 为 19.30%，但表格单元格 F1 达 65.17%，说明整表全对与局部提取正确属于不同尺度。
- **推理模式未必更贵**：开启推理后整体 EM 由 16.36% 升至 19.30%，而论文估算的每题 token 费用反由 1.62 美元降至 1.37 美元（搜索与浏览调用均减少），不能笼统断言开启推理必然增加费用；商业产品的封闭预算与手工转表也阻止其被视作纯基座能力排名。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：动态题得分更低不能直接证明训练污染（题目内容与难度同样变化）；单靠无搜索 DeepSeek 筛题无法保证对所有系统都需要检索；表格题占 253/373 使总 EM 对格式与完整度高度敏感；人工轨迹相似度仅具相关性，且错误分类基于 50 条失败样本多标签统计，并非全库失败概率。
- **来源内部冲突**：结论写最高 EM 为 18.23% 而摘要与表 3 为 19.30%（本文采用明确表行）；图 5 称抽样 40 题，但 8.90% 与 22.22% 非 1/40 步长；附录 C 将相邻查询 Jaccard 定义为越低越多样，后文叙述方向相反（本文只采公式）；正文“推理增加 token 成本”的泛化说法与表 4 中 Claude 推理模式更便宜矛盾；记录日期 2026-02-06 与 PDF 印期 2026-02-09 不自动等同。
- **未覆盖缺口与下一步**：格式纠错敏感性与固定快照对照仍属缺口；下一步应固定答案日期快照与工具预算，独立审计格式修复前后分数，并以配对干预检验更深入浏览的净收益。
<!-- EVIDENCE:limitations:END -->

相关基准：[sgr-bench](sgr-bench.md) · [wandr](wandr.md)
