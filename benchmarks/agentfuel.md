# AgentFuel：单轮时序状态与异常事件查询怎么评

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-03-12` · [原始来源](https://arxiv.org/abs/2603.12483)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](agentfuel.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/agentfuel.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-03-12†` |
| **核心考察** | 面向具体领域的时序对话智能体功能测试，重点覆盖有状态与事故型查询。 |
| **评测维度** | `端到端分析` · `对话与长期历史` · `代码与研究仓库` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2603.12483) · [📦 数据](https://huggingface.co/datasets/RockfishData/TimeSeriesAgentEvals) · [📊 结构化结果 JSON](../data/results/agentfuel.json) · [📚 引用 2](https://www.semanticscholar.org/paper/310cc57e018fec7b41ac9ffa95ef04fe7bea432b) |
| **相关评测** | [DSAEval](dsaeval.md) · [Spider 2.0](spider-2.md) · [DAComp](dacomp.md) · [DataSpace](dataspace.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agentfuel-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agentfuel-light.svg" />
  <img alt="AgentFuel 主轨道成绩对比图（Accuracy (%)）" src="../assets/charts/agentfuel-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 3 条已记录结果 · 已记录最佳：73%（Stateless） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/agentfuel.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述主论文版本的方法、设置、关键结果与局限；未独立复现实验。

- **核对范围**：阅读主文第 1—7 节和附录 A—D（共 32 页），涵盖查询生成、主实验、逐题结果与失败代码。
- **口径说明**：下列表格重新组织了有来源的选定事实；页首历史参考与正文采用的版本、切分和模型可能不同，不能跨表混合成绩。

[arXiv:2603.12483v1](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象、方法与比较

AgentFuel 从领域数据模式或样例出发，生成带有指定事件与异常窗口的合成时序，再构造对应的参考问答，对数据智能体进行端到端检查。

- **测量对象与构造**：这里的“有状态”指单次分析内的事件顺序或状态机语义（例如购物车处于满状态期间发生了多少次浏览），而不是智能体跨对话保留历史笔记或记忆。
- **交互范围**：论文第 3.1 节明确排除多轮对话与历史上下文，第 5.1 节采用单轮请求—响应评测。
- **相比既有基准**：相比普通表格问答基准，AgentFuel 补足了可定制的事件顺序、状态机与异常时间窗口条件。

[原文](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评测协议、实验设置与分母

- **领域与系统配置**：电商、物联网、通信三个领域各 24 题。6 种评测配置分别为 Databricks Genie 默认设置、Snowflake Cortex Analyst 默认设置、Nao / GPT-4.1，以及 PandasAI 搭配 o4-mini-2025-04-16、Claude Sonnet 4.6 与 Claude Opus 4.6。
- **协议与判分**：每题每配置独立运行 3 次，主实验由人工对照预期答案判分，错误回答与运行报错均计为失败；各配置的模型、工具与预算未统一。独立的 GEPA 小实验改用 GPT-4o-mini 评判器与受限输出格式，不能与主实验合并。
- **设计规模与分母限定**：任务设计包含 36 道无状态题、24 道非异常有状态题与 12 道异常题；按 6 种配置、各 3 次运行推导，对应设计规模为 648 / 432 / 216 份响应。因论文未单独披露 73 / 34 / 10 汇总的精确加权公式，上述推导规模不能冒充作者报告的有效统计分母。

[设置来源](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 查询类别间的差距

三领域、六配置的查询类别汇总；每题每配置3次运行，类别分母不同，不是单个模型的分数。

| 查询类别 | 准确率（%） |
|---|---|
| 无状态查询 | 73 |
| 有状态、无异常事件查询 | 34 |
| 异常事件查询 | 10 |

- **结果解读**：73 → 34 → 10 的落差将瓶颈定位在时序语义与异常窗口理解，不能归因于记忆模块；同时三类查询并非难度匹配的随机干预。

事实来源：§5.1–5.2,pp7–8;Figures6–8,p9 · [原文](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界、缺口与下一步

- **边界与混杂**：合成生成器未完整公开，公开数据本身无法复现生成过程；商业系统的内部模型与工具条件亦不匹配。若数据体积仅来自某发布文件，应视为文件版本元数据，不能从论文直接推定。
- **未覆盖缺口**：当前仅测量单轮分析，未覆盖跨问题记忆、澄清对话及长期项目维护。
- **下一步对照**：下一步应固定模型与工具，分别提供正确异常窗口与正确状态机，以区分发现失败与计算失败。

[原始证据](https://arxiv.org/pdf/2603.12483v1)
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

上述方法、对照与局限一起决定何时适合使用这个基准；表格不构成跨协议排行榜，结构校验也不证明事实正确或完成复现。

相关测量与对照：[DA-Code](da-code.md) · [DataSciBench](datascibench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md)

<!-- RESEARCH-DECISION:END -->
