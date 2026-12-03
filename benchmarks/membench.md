# MemBench：记忆准确率、延迟与历史长度压力测试

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2025-06 · 论文 v1` · [原始来源](https://arxiv.org/html/2506.21605v1)<br>
> **RetrievalMemory / Qwen2.5-7B — Factual participation @100K accuracy: 83.3%**；**RetrievalMemory / Qwen2.5-7B — Factual observation @100K accuracy: 93.3%**<br>
> <sub>表 3、固定 Qwen2.5-7B 的两个 100K factual-memory 设置分别比较；不合成反思记忆总分。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](membench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/membench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · ↗ 过渡 (Transition) · `2025-06†` |
| **核心考察** | 事实记忆与反思记忆、参与者与观察者场景，以及效果、效率和容量。 |
| **评测维度** | `记忆驱动行动` · `回答质量` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2506.21605) · [💻 代码](https://github.com/import-myself/Membench) · [📊 结构化结果 JSON](../data/results/membench.json) · [📚 引用 106](https://www.semanticscholar.org/paper/ccdd3d4ba73aa28c538960f8ac91deba61cd670f) |
| **相关评测** | [MemoryAgentBench](memoryagentbench.md) · [StructMemEval](structmemeval.md) · [EvoMemBench](evomembench.md) · [LongMemEval](longmemeval.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/membench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/membench-light.svg" />
  <img alt="MemBench 主轨道成绩对比图（Choice accuracy (0–1)）" src="../assets/charts/membench-light.svg" width="100%" />
</picture>

<sub>Choice accuracy (0–1) · 6 条已记录结果 · 1 个骨干模型 · 已记录最佳：0.833（RetrievalMemory · participation / Qwen2.5-7B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/membench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读全部 17 页，包括第 1–5 节、局限及附录 A–D：档案、事实与反思型样例、统计、生成提示和细分结果；目视核对表 3–4、10–12。

[arXiv v1 / 2025-06-20](https://arxiv.org/pdf/2506.21605v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

MemBench 从用户与实体关系图出发构建按时间顺序写入的合成信息流，把参与式与观察式场景、事实回忆与反思推断拆开评测。

- **测量对象与构造**：将关系图属性转为含证据的对话或观察消息，插入新闻构造的无关干扰内容后按时间顺序写入记忆，测试事实回忆及偏好、情绪推断；参与式场景回放预设助手回复，不评测智能体自主选择的行动（第 3–4 节）。
- **典型样例**：用户先称活动持续四天、随后纠正为一天时，后续选择题应采用新值；反复表达对不同甜咸食物的偏好则支持更高层口味判断（图 3；附录 A.4）。
- **评分与开销指标**：答案采用选择题并与标签直接比较；Recall@10 衡量证据检索，延迟对应单次记忆操作。

### 测量坐标的演进

- **相比既有基准**：以 MemSim 的关系图模拟为基础，相比 LoCoMo、LongMemEval 的长期历史问答，MemBench 将参与式与观察式场景、事实型与反思型内容明确拆分为独立评测坐标，并加入操作耗时与历史长度压力。
- **未覆盖方向**：下一步应检验这些已存储或推断出的记忆，能否在相同成本下改善后续行动。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议与样本规模界定了各分片的可比条件：

- **评测协议与模型**：主实验使用 MemEngine、Qwen2.5-7B 和 multilingual-e5-small，并以新闻生成的噪声延长历史。
- **样本规模**：普通规模的参与式／观察式样本分别含事实型 360/280 项、反思型 120/60 项；扩展规模分别为 90/84 和 30/15 项。
- **未报告控制项**：具体记忆上限、采样参数、计时硬件和重复次数未明确报告。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下仅摘选原文报告值，不合成总排名。准确率为答对选择题数除以评测题数；论文给出抽样项数，但未完整解释实际分母。计时单位为秒／记忆操作，并非整次回答耗时。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| RetrievalMemory / Qwen2.5-7B／参与式 | 事实型，标称 100K；90 个抽样项 | 选择题准确率（0–1） | 0.833 | MemEngine；multilingual-e5-small；加噪历史 | 表 3, 第 7 页 |
| FullMemory / Qwen2.5-7B／参与式 | 事实型，标称 100K；90 个抽样项 | 选择题准确率（0–1） | 0.489 | 相同事实型样本；窗口上限未说明 | 表 3, 第 7 页 |
| RetrievalMemory / Qwen2.5-7B／观察式 | 事实型，表头标为 100K；84 个抽样项，实际分母未厘清 | 选择题准确率（0–1） | 0.933 | MemEngine；multilingual-e5-small | 表 3, 第 7 页 |
| GenerativeAgent / Qwen2.5-7B／写入 | 事实型参与式；每次操作；计时样本量未说明 | 写入延迟（秒／操作） | 6.116 | 仅记忆写入；硬件未说明 | 表 3, 第 7 页 |
| GenerativeAgent / Qwen2.5-7B／偏好 | 普通规模反思型参与式；切片分母未说明 | 选择题准确率（0–1） | 0.742 | 偏好切片；预设对话 | 表 10, 第 17 页 |
| GenerativeAgent / Qwen2.5-7B／情绪 | 普通规模反思型参与式；切片分母未说明 | 选择题准确率（0–1） | 0.412 | 情绪切片；预设对话 | 表 10, 第 17 页 |

来源：[表 3, 第 7 页; 表 10, 第 17 页](https://arxiv.org/pdf/2506.21605v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

原文表格存在重复单元、切分对齐与分母不一致，容量曲线因此不能单独界定架构自身的存储上限。

- **表格重复与切片对齐**：表 4 的 RetrievalMemory 准确率与表 3 完全重复，应标为原文报告值，不能当作独立确认；其普通规模反思型成绩对应表 10 的偏好列，情绪另列。
- **分母与长度冲突**：第 4.1 节与表头的观察式历史长度不一致，且 0.933 无法由 84 次单一二值试验还原。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与核对**：先公开逐题评分记录，核对重复单元格与长度标签，再固定回答模型与上下文上限复测。
- **成本—噪声对照**：在增加噪声时保持题目相同，分别绘制事实、偏好、情绪准确率与写入及查询成本的关系。
<!-- EVIDENCE:next:END -->
