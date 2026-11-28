# FDABench：异构证据上的分析流程与工具调用评估

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-09` · [原始来源](https://arxiv.org/abs/2509.02473)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](fdabench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md)
<!-- NOTE-NAV:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 v3 共 12 页及附录 A–D，另读官方五页技术报告；核对表 6、10。

[arXiv 2509.02473v3 · 2026-08-15](https://arxiv.org/pdf/2509.02473v3)
[官方技术报告 · 2026-09-30](https://github.com/fdabench/FDAbench/blob/main/technical_report.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

FDABench v3 在 139 个数据库及冻结的文档、网页、图像、视频、音频证据上构造 2,007 个任务：579 单选、760 多选、668 报告。作者比较规划、反思、直接工具调用等工作流；部分既有系统由论文重新实现，不是直接运行原版。不能处理原生多模态的系统会获得文本回退输入，因此证据接口也影响比较。

[来源](https://arxiv.org/pdf/2509.02473v3)

<!-- EDITORIAL-METHOD:START -->
编辑比较：与 DA-Code 的交互产物任务相比，FDABench 更集中地组织异构证据上的分析流程，并考察工具选择及调用结果。版本中的工具调用成功率补充了最终产物检查，但它不是端到端分析任务成功率，二者不能替代。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

EX 对选择答案评分，RS 对报告的多个质量维度评分，TOS 衡量工具与参考执行结构的一致性；SR 指工具调用执行成功率，不是端到端任务通过率。技术报告给出 Gemini-3-Flash-preview 裁判，温度 0、最多 500 输出 token。代理本身没有完整统一的步数或 token 上限，数据构造模型的限制不能冒充评测预算。

[来源](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## GPT-5固定的选定工作流结果，v3 Table6

v3，固定 GPT-5；EX 对应 1,339 道选择题，RS 对应 668 份报告，TOS 为工具／结构分数；并非等 token 预算；Cost 是报告的资源结果。

| 模型／工作流 | RS（0–1） | EX（0–1） | TOS（0–1） | 报告的 token 成本 |
| --- | --- | --- | --- | --- |
| GPT-5／反思 | 0.418 | 0.628 | 0.331 | 12331 |
| GPT-5／规划 | 0.409 | 0.610 | 0.412 | 4430 |
| GPT-5／直接工具调用 | 0.450 | 0.536 | 0.392 | 2587 |

事实位置：主文第 4.3、5.1、5.3 节与表 6，PDF 第 8 页；技术报告第 1、6、9 节 · [来源](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 报告评分的一致性样本，v3 Table10

跨类型抽样 200 题、三个独立专家；报告子集数未披露；一致性系数不是任务正确率。

| 对照 | Krippendorff α | ICC(A,1) | Kendall τ-b |
| --- | --- | --- | --- |
| 报告：人工—人工 | 0.81 | 0.84 | 0.95 |
| 报告：人工—LLM | 0.76 | 0.79 | 0.92 |

事实位置：主文第 5.5 节与表 10，PDF 第 9 页；逐维度说明见技术报告第 5 节 · [来源](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

固定 GPT-5 后，反思、规划和直接工具调用在质量与成本上各有取舍。报告裁判一致性来自总计 200 个跨类型抽样任务，报告子集的确切数量未给出；这不是全体报告的保证。工具参考图可能漏掉合法替代路径。

本文采用 2026 年 8 月 15 日 v3，不应替代 2025 年首发的历史成绩。技术报告是本次读取的官方补充，评分器设置应随代码版本固定。

固定模型、预算及模态输入，分别消融规划与反思，对替代工具路径进行盲审，并同时报告答案、报告、工具选择和运行失败。

[来源](https://arxiv.org/pdf/2509.02473v3)
<!-- EVIDENCE:limitations:END -->
