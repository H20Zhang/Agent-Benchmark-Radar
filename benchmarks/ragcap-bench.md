# RAGCap-Bench：单独诊断检索代理的中间能力

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-10` · [原始来源](https://arxiv.org/abs/2510.13910)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ragcap-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ragcap-bench.json)
<!-- NOTE-NAV:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

23页正文第1–6节及附录A–H；全部已提供提示、MCQ例子、错误案例和裸提示结果均已阅读；不从图中估造精确下游成绩。

[arXiv v1, 2025-10-15](https://arxiv.org/pdf/2510.13910v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

与BrowseComp等端到端搜索相比，RAGCap-Bench抽取上下文快照，用选择题单测拒答、证据与规划判断。它更适合诊断组件能力，不能直接替代动态长轨迹的完成率。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

从既有深度搜索问题及WebThinker、HiRA、WebSailor、WebDancer的轨迹构造255道中英文选择题，四类能力为规划、证据筛选、基于证据推理、噪声稳健性。规划分收敛与发散，噪声分能否弃答与来源可信度识别。GPT-4o、Qwen-Plus和DeepSeek-V3负责格式化或按常见错误生成干扰项，再剔除多模型答案完全一致的简单题和格式不良题；专家多数票确定答案。主要测试是在给定中间状态和选项中选对集合，不是让模型在这255题上自主完成搜索。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

主表3使用含典型错误示例的informative提示，附录表6使用bare提示。EM要求完整选项集合匹配；F1先逐题再组内平均，总分按四类能力等权，非255题简单微平均。发散规划和噪声弃答只报告EM，因此EM/F1的子项覆盖不完全相同。下游验证只有Qwen3的8B/32B/235B三规模×WebThinker/HiRA两框架，使用InfoDeepSeek/BrowseComp-Zh并最多10次Google调用。另抽500条WebThinker轨迹，由同三规模模型对每步打1–10分后平均，再与最终对错算点二列相关；没有人工过程分作为金标。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 两类噪声能力不能互换

均为各噪声子组的百分数；255题整体基准中该子组的精确题数未在主表直接列出。弃答为单选判断，可信度可多选，不能作同难度对照。

| 模型 | 噪声弃答EM | 来源可靠性EM | 来源可靠性F1 |
|---|---|---|---|
| GPT-4o | 97.3 | 10.0 | 65.96 |
| DeepSeek-R1 | 70.27 | 35.0 | 80.92 |

事实来源：表 3, 信息增强提示 · [论文](https://arxiv.org/pdf/2510.13910v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 错误示例提示有整体收益，也有局部退化

同一255题及模型，均为百分数；整体分按四能力等权，局部列只在相应题型求平均。

| Qwen3-235B 提示 | 整体EM | 证据筛选EM | 证据推理EM |
|---|---|---|---|
| 裸提示 | 46.56 | 42.03 | 52.83 |
| 含错误示例提示 | 51.57 | 39.13 | 56.6 |

事实来源：表 3与附录 F 表 6 · [论文](https://arxiv.org/pdf/2510.13910v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 过程评分相关性不等于人工一致率

500条WebThinker轨迹；每步1–10分先在轨迹内平均，再与最终二元成功算点二列相关，r无单位；论文报p<0.05，无人工过程金标。

| 评分模型 | 证据评分对结果相关r | 推理评分对结果相关r |
|---|---|---|
| Qwen3-8B | 0.21 | 0.291 |
| Qwen3-235B | 0.528 | 0.338 |

事实来源：表 4; 节 4.5 · [论文](https://arxiv.org/pdf/2510.13910v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

RAGCap分数能暴露能力不均衡：GPT-4o噪声弃答EM为97.30%，但来源可信度完整选项识别仅10.00%；会说无法回答不等于会辨别可靠来源。提示效果也不是每项都升：Qwen3-235B总体EM从46.56到51.57，但证据筛选EM从42.03降至39.13。500轨迹中的0.528是过程评分与最终对错的相关系数，不能改写为与人工过程判断的一致率，也不能证明MCQ得分可替代所有端到端评测。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

多选题评的是识别给定候选，生成好计划和执行工具仍是另一能力；候选数量各类不同，EM难度也不同。用模型一致回答筛简单题会引入模型依赖，部分问题来自同类下游基准，需核对样本独立性。来源可信度判断包含规范性取舍，不能直接等同于内容真假。下一步在不重叠问题上固定底座/预算，干预中间模块并由人评价实际证据与后续答案，检验是否具有因果诊断价值。

原文笼统称证据筛选F1通常超过70%，但Qwen3-32B主表为62.97。下游替代能力主要基于三种规模/两框架图示，缺广泛模型相关区间；表4系数则是500条轨迹的过程评分对最终对错。来源可靠性提示把宣传性公司页、用户上传网站等列为较低可信，可能惩罚真实的一手材料。专家多数票未给明确人数和一致性量化。
<!-- EVIDENCE:limitations:END -->

相关基准：[agenticragtracer](agenticragtracer.md) · [browsecomp-plus](browsecomp-plus.md)
