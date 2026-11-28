# BEAM：长篇合成对话的记忆评测

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2025-10 · 论文 v1` · [原始来源](https://arxiv.org/html/2510.27246v1)<br>
> **LIGHT / Llama-4-Maverick — Average @500K: 0.359**；**LIGHT / Llama-4-Maverick — Average @10M: 0.266**<br>
> <sub>表 1 对应长度下的十类能力均值最佳；500K 与 10M 是不同设置。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](beam.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/beam.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · ↗ 过渡 (Transition) · `2025-10†` |
| **核心考察** | 百万到千万词元的连贯对话记忆。 |
| **评测维度** | `长期召回` · `对话与长期历史` · `回答质量` · `检索质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2510.27246) · [📊 结构化结果 JSON](../data/results/beam.json) · [📚 引用 46](https://www.semanticscholar.org/paper/de7d68cf4796d23ffa562bcde4c4cbc903e16923) |
| **相关评测** | [LoCoMo](locomo.md) · [LongMemEval](longmemeval.md) · [SCALE-QA](scale-qa.md) · [AMA-Bench](ama-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/beam-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/beam-light.svg" />
  <img alt="BEAM 主轨道成绩对比图（Reported mixed-metric average (unitless)）" src="../assets/charts/beam-light.svg" width="100%" />
</picture>

<sub>Reported mixed-metric average (unitless) · 6 条已记录结果 · 2 个骨干模型 · 已记录最佳：0.359（LIGHT · 500K / Llama 4 Maverick） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/beam.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读全部 80 页：第 1–6 节与附录 A–G，包括生成算法、全部 44 组提示、所提供的完整任务与记事本样例，以及消融和检索表格；目视核对表 1、8。另有后续 v2，本页结果仍绑定 v1。

[arXiv v1 / 2025-10-31](https://arxiv.org/pdf/2510.27246v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

BEAM 通过规划式叙事扩展长篇合成对话，并用十类能力画像与混合评分刻画超长历史下的记忆表现。

- **测量对象与构造**：先生成叙事情节规划，再扩展为用户与助手对话，并由人工确认探测问题及原子答案条件；每段对话覆盖十类能力、每类两题。九类能力按条件满足程度计 0/0.5/1 分，事件排序采用模型对齐后的 Kendall tau-b，因此所列均值不是二值答题准确率（第 2 节）。
- **典型样例**：面对关于先前参与某活动的矛盾陈述，参考答案要求同时指出两种说法并请求澄清；事件排序关注话题在对话中被提及的顺序，而非真实事件发生日期（附录 B.6、D；提示 6、16）。

### 测量坐标的演进

- **相比既有基准**：相比 LoCoMo、LongMemEval 的对话记忆评测，BEAM 引入更长的规划式叙事、更广的领域与十类能力画像；LIGHT 则将情景索引、近期工作记忆和压缩记事本结合起来。
- **未覆盖方向**：下一步应固定证据与问题，检验在相同写入与作答成本下，延长历史是否仍会导致退化。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、组件配置与未报告控制项界定了 v1 的实验范围（第 3–4 节）：

- **数据规模与推理**：共 100 段对话、2,000 道探测题，推理温度为 0。
- **检索与 LIGHT 协议**：RAG 使用 BGE-small-en-v1.5 / FAISS 检索 5 个对话对；LIGHT 另以 Qwen2.5-32B-AWQ 建索引和筛选，并由 GPT-4.1-nano 将超过 30K 词元阈值的记事本压缩至约 15K 词元。
- **窗口与未明确项**：Qwen 直接输入窗口为 128K，RAG / LIGHT 为 32K，10M 条件下直接输入基线仅见近期窗口；评判模型身份、工作记忆长度、重复运行次数及各长度组样本数未明确列出。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下摘选 v1 的事实行。Average 对十个能力分数取平均，其中九个汇总原子条件得分，一个使用事件排序相关系数。每段对话贡献二十题，但各长度组题数未列出，评判模型也未说明。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Llama-4-Maverick-fp8 / LIGHT / 500K | BEAM v1 500K 长度组；10 类能力均值；该组题数未列明 | 原文混合指标均值（无量纲） | 0.359 | 键值索引、筛选后的记事本、近期轮次 | 表 1, 第 8 页 |
| Llama-4-Maverick-fp8 / RAG / 500K | BEAM v1 500K 长度组；10 类能力均值；该组题数未列明 | 原文混合指标均值（无量纲） | 0.330 | 检索原始对话对前 5 项；相同 BGE 嵌入模型 | 表 1, 第 8 页 |
| Llama-4-Maverick-fp8 / LIGHT / 10M | BEAM v1 10M 长度组；10 类能力均值；该组题数未列明 | 原文混合指标均值（无量纲） | 0.266 | 键值索引、筛选后的记事本、近期轮次 | 表 1, 第 8 页 |
| Llama-4-Maverick-fp8 / RAG / 10M | BEAM v1 10M 长度组；10 类能力均值；该组题数未列明 | 原文混合指标均值（无量纲） | 0.249 | 检索原始对话对前 5 项；相同 BGE 嵌入模型 | 表 1, 第 8 页 |
| Gemini-2.0-flash / LIGHT / 10M | BEAM v1 10M 长度组；10 类能力均值；该组题数未列明 | 原文混合指标均值（无量纲） | 0.192 | 键值索引、筛选后的记事本、近期轮次 | 表 1, 第 8 页 |
| Gemini-2.0-flash / RAG / 10M | BEAM v1 10M 长度组；10 类能力均值；该组题数未列明 | 原文混合指标均值（无量纲） | 0.216 | 检索原始对话对前 5 项；相同 BGE 嵌入模型 | 表 1, 第 8 页 |

来源：[表 1, 第 8 页](https://arxiv.org/pdf/2510.27246v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

跨模型反转、消融表不一致与跨长度组题目差异，限制了将分数差解读为普遍架构优势或纯粹长度效应。

- **架构优势边界**：所选 Gemini 行表明 LIGHT 并非普遍占优；表 8 中移除工作记忆在部分较短历史条件下反而有益，与所有组件始终有益的概括不符。
- **表格与混杂因素**：表 8 前两个长度组的基础均值与表 1 的 Qwen 行不同，且消融骨干模型未明确指认；生成过程偏向早期证据且各长度组问题不同，无法将组间差距视为纯粹的长度效应。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与预算匹配**：在不同历史长度下使用相同探测题与证据，匹配检索和记事本的总词元数，并公布写入调用与成本。
- **评分与统计控制**：固定评判器和事件对齐流程，用人工盲评子集验证，并分别报告各能力及按对话聚类的不确定性。
<!-- EVIDENCE:next:END -->
