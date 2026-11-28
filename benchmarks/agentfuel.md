# AgentFuel：单轮时序状态与异常事件查询怎么评

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-03-12` · [原始来源](https://arxiv.org/abs/2603.12483)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](agentfuel.en.md) &nbsp;|&nbsp; [🏠 主页](../README.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md)
<!-- NOTE-NAV:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述主论文版本的方法、设置、关键结果与局限；未独立复现实验。

主文第1—7节和附录A—D（32页），包括查询生成、主实验、逐题结果与失败代码。

[arXiv:2603.12483v1](https://arxiv.org/pdf/2603.12483v1)

下列表格重新组织了有来源的选定事实。页首历史参考与正文采用的版本、切分和模型可能不同，不能跨表混合成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象、方法与比较

从领域数据模式或样例出发，生成带有特定事件与异常窗口的合成时序，再构造与这些模式对应的参考问答，最后对数据智能体做端到端检查。这里的“有状态”指一次分析中的事件顺序或状态机语义，例如购物车处于满状态期间发生了多少次浏览；它不指智能体保留前一个用户问题的笔记或记忆。论文第3.1节明确排除多轮对话与历史上下文，第5.1节使用单轮请求—响应。

[原文](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与分母

电商、物联网、通信三个领域各24题。六种配置分别是 Databricks Genie 默认设置、Snowflake Cortex Analyst 默认设置、Nao/GPT-4.1，以及 PandasAI 搭配 o4-mini-2025-04-16、Claude Sonnet 4.6、Claude Opus 4.6。每题每配置独立运行3次，主实验人工对照预期答案，将错误回答和运行错误都计为失败；模型、工具与预算没有统一。GEPA 小实验另用 GPT-4o-mini 评判器和受限输出格式，不能与主实验直接合并。

[设置来源](https://arxiv.org/pdf/2603.12483v1)
设计包含36道无状态、24道非异常有状态、12道异常题；按6种配置、各3次运行推导，对应设计规模为648／432／216份响应。论文没有单独披露73／34／10汇总的精确加权公式，这些推导规模不能冒充作者给出的有效统计分母。

<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 查询类别间的差距

三领域、六配置的查询类别汇总；每题每配置3次运行，类别分母不同，不是单个模型的分数。

| 查询类别 | 准确率（%） |
|---|---|
| 无状态查询 | 73 |
| 有状态、无异常事件查询 | 34 |
| 异常事件查询 | 10 |

73→34→10 的落差把问题定位到时序语义和异常窗口理解，不能归因于记忆模块。不同类别也并非难度匹配的随机干预。

事实来源：§5.1–5.2,pp7–8;Figures6–8,p9 · [原文](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界、缺口与下一步

生成器没有完整公开，公开数据并不等于能复现生成过程；商业系统的内部模型和工具条件不匹配。这里已测的是单轮分析，未测的是跨问题记忆、澄清对话及长期项目维护。数据体积若只来自某个发布文件，应视为文件版本信息，不从论文推定。相比普通表格问答，本基准补的是可定制的事件与时序条件。下一步固定模型和工具，分别提供正确异常窗口与正确状态机，区分发现失败和计算失败。

[原始证据](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

上述方法、对照与局限一起决定何时适合使用这个基准；表格不构成跨协议排行榜，结构校验也不证明事实正确或完成复现。

相关测量与对照：[DA-Code](da-code.md) · [DataSciBench](datascibench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md)

<!-- RESEARCH-DECISION:END -->
