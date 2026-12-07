# LongMemEval：检索键、时间筛选与回答证据的作用

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2024-10-14 · 论文 v1` · [原始来源](https://arxiv.org/html/2410.10813v1)<br>
> **GPT-4o + round values / fact-expanded keys (top-10) — LongMemEval-M QA accuracy: 72.0%**<br>
> <sub>表 2 索引设计实验的最佳端到端 QA；不是 LongMemEval-S、oracle 条件或跨所有预算的统一上限。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](longmemeval.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/longmemeval.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🏛️ 基石 (Foundation) · `2024-10†` |
| **核心考察** | 长期助手历史中的信息抽取、跨会话推理、时间推理、知识更新和拒答。 |
| **评测维度** | `长期召回` · `状态更新` · `记忆驱动行动` · `对话与长期历史` · `回答质量` · `检索质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2410.10813) · [💻 代码](https://github.com/xiaowu0162/LongMemEval) · [📊 结构化结果 JSON](../data/results/longmemeval.json) · [📚 引用 1,037](https://www.semanticscholar.org/paper/fd48dc6b433cfcd220b6e769c6179d8ef6fcf862) |
| **相关评测** | [LoCoMo](locomo.md) · [StateMemBench](statemembench.md) · [Beyond Goldfish Memory](beyond-goldfish-memory.md) · [membench (staleness)](membench-staleness.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/longmemeval-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/longmemeval-light.svg" />
  <img alt="LongMemEval 主轨道成绩对比图（Overall accuracy）" src="../assets/charts/longmemeval-light.svg" width="100%" />
</picture>

<sub>Overall accuracy (%) · 34 条已记录结果 · 11 个骨干模型 · 已记录最佳：91.4%（Hindsight / Gemini 3 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/longmemeval.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 v2 正文第 1—6 节、可复现性与伦理说明以及附录 A—E；补读 PDF 图 7—8、10—13 的提示文字，并检查官方 README 中的 2025 年 9 月数据清理说明。未复现，未把曲线估算为精确数值。

[arXiv 2410.10813v2 (2025-03-04)](https://arxiv.org/html/2410.10813v2)

[补充来源 2410.10813v2，2026-09-30 核对](https://arxiv.org/pdf/2410.10813v2)

[官方来源，2026-09-30 所见内容（可变页面）](https://github.com/xiaowu0162/LongMemEval)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

LongMemEval 将人工策划的证据会话嵌入带时间戳的多会话历史，拆解并检验索引键、检索查询与阅读策略对长期对话记忆的影响。

- **测量对象与构造**：500 道问题覆盖信息提取、跨会话综合、时间推理、知识更新与弃答五类能力；框架显式区分存储内容、索引键、检索查询和读取策略，其中一轮包含一条用户消息及其助手回复。
- **相比既有基准**：相比 LoCoMo 的长对话记忆，LongMemEval 更集中地操纵检索表示、时间推理、知识更新和弃答，并区分约 115K 与更大历史档位；它把记忆流程拆成可诊断的检索与阅读环节，但总体 QA 分数仍不能单独定位哪一步失效（此为评测坐标比较，不表示直接继承前者数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

以下评测协议与控制条件界定了历史规模、检索配置和评分方式：

- **历史规模**：LongMemEval-S 每题约 115k tokens；LongMemEval-M 含 500 会话、约 1.5M tokens。
- **评测协议与检索流程**：主要记忆实验采用 Stella V5 1.5B 检索与 Llama3.1 8B Instruct 提取，将返回值按时间排序，并以 JSON 及 Chain-of-Note 读取；索引键与提取仅使用用户侧消息，返回内容保持所选粒度。
- **生成与裁判设定**：采用贪心生成（上限 800 tokens），由 GPT-4o-2024-08-06 按题型规则作二元正确性判断。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 扩展索引键，可同时改善召回与回答

数值为0–1比例。事实只扩展检索键，返回值仍是原始轮次；同一回答器内比较，GPT-4o提高5.0个百分点。

LongMemEval-M的500题；每题检索前10个轮次片段。

| 索引配置 | Recall@10 | GPT-4o QA@10 | Llama3.1-70B QA@10 | Llama3.1-8B QA@10 |
|---|---|---|---|---|
| Stella V5 / K=V | 0.692 | 0.67 | 0.624 | 0.534 |
| Stella V5 / K=V+fact | 0.784 | 0.72 | 0.682 | 0.572 |

定位：v2表3：轮次级检索 · [原文](https://arxiv.org/html/2410.10813v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 证据存在，也不保证完整历史读得好

数值为0–1比例。直接回答87.0%到60.6%是26.4个百分点差距，不是26.4%的相对下降；该差距不能单独归为写入或检索失败。

500题；理想条件只提供证据会话，S条件提供完整历史。

| 回答配置 | 理想证据QA | LongMemEval-S QA |
|---|---|---|
| GPT-4o / direct | 0.87 | 0.606 |
| GPT-4o / Chain-of-Note | 0.924 | 0.64 |

定位：v2图3(b) · [原文](https://arxiv.org/html/2410.10813v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 时间筛选首先改善的是证据召回

数值为0–1比例。Stella V5与事实扩展键固定，改变查询时间范围提取模型；这是召回指标，不是最终QA。

时间推理子集；表格未给各配置实际有效题数。

| 时间筛选 | Recall@10 |
|---|---|
| 无时间筛选 | 0.55 |
| GPT-4o时间筛选 | 0.722 |
| Llama3.1-8B时间筛选 | 0.57 |

定位：v2表4：轮次级检索与事实扩展键 · [原文](https://arxiv.org/html/2410.10813v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

在固定配置下，扩展索引键可同时改善召回与问答，但证据进入上下文并不保证可靠读取，且指标与数据版本存在明确边界。

- **证据支持与结论边界**：严格召回判失败时，可能只是缺少旧事实而更新后答案已正确；裁判允许时长差一单位，且答案同时包含旧信息与正确新信息也可得分，因此该指标不是严格时间精度或彻底删除测试，Oracle 亦仅为模型条件下的参考。
- **表格与数据版本混杂**：v2 表 9 的 Stella 检索数值与主表 3 / 表 10 存在差异，本页明确采用表 3；2024 年 8 月商业产品试验仅含 97 条 3–6 会话的缩短历史并排除了若干题型，不能等同于完整 500 题或当前产品比较；2025 年 9 月清理后的数据需与论文运行版本分开，正文五类能力与七种题型标签亦需区分。
- **未覆盖缺口与下一步**：固定清理后的数据版本、读取器和 token 预算，在返回内容不变条件下对比原始索引键与事实扩展键，并加入直接提供证据的对照；更新能力可搭配 StateMemBench，隐式使用可搭配 InMind，分别报告题型分数与成本。
<!-- EVIDENCE:limitations:END -->
