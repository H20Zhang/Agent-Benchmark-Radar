# MedMemoryBench：模拟长期医疗历史上的检查点问答

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-05-12` · [原始来源](https://arxiv.org/abs/2605.11814)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](medmemorybench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/medmemorybench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-05-12†` |
| **核心考察** | 在持续增长的医疗对话中追踪病情、时间变化和复杂临床信息，并观察记忆饱和。 |
| **评测维度** | `状态更新` · `对话与长期历史` · `回答质量` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.11814) · [💻 代码](https://github.com/AQ-MedAI/MedMemoryBench) · [📦 数据](https://huggingface.co/datasets/Cyan27/MedMemoryBench) · [📊 结构化结果 JSON](../data/results/medmemorybench.json) · [📚 引用 6](https://www.semanticscholar.org/paper/96cb8f53fbe9c1a06e107998c686d84ed7d2fe82) |
| **相关评测** | [GroupMemBench](groupmembench.md) · [OmniMemBench](omnimembench.md) · [LongMemEval](longmemeval.md) · [MEMLENS](memlens.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/medmemorybench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/medmemorybench-light.svg" />
  <img alt="MedMemoryBench 主轨道成绩对比图（Reported Avg. (%), Efficient）" src="../assets/charts/medmemorybench-light.svg" width="100%" />
</picture>

<sub>Reported Avg. (%), Efficient · 10 条已记录结果 · 1 个骨干模型 · 已记录最佳：51.58%（Long-Context / GPT-5.1） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/medmemorybench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读全部 27 页，包括正文第 1–7 节和附录 A–G，覆盖标注者资格、补充基座／评判结果、完整作答／评判提示、基线适配和仅限研究的限制；目视核对主表及预算／成本图。

[arXiv v1 / 2026-05-12](https://arxiv.org/pdf/2605.11814v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

MedMemoryBench 在模拟的一年期纵向医疗会话中设置时间检查点问答，检验记忆系统在异质优先级事实与辅助噪声下的检索与临床推理。

- **测量对象与构造**：20 个去标识病例档案扩展为合成一年期事件图，由患者 / 医生智能体生成会话并以累积摘要指导后续模拟；过敏与禁忌等高优先级事实用于构造记忆依赖题，人工可在问答构建后回改先前不一致对话（第 4 节）。评测按时间写入会话，每 10 个会话回答已具备证据的问题并排除未来信息（第 5 节）。
- **典型样例**：睡眠呼吸暂停示例中设备使用时长与睡眠指标跨就诊变化，后续问题须将正确历史测量与当前阶段关联，而非仅复制最近匹配句（图 3；此为基准案例，非治疗建议）。

### 测量坐标的演进

- **相比既有基准**：相比提供加噪参照的 LoCoMo 以及已有更新 / 流式坐标的 LongMemEval 与 MemoryAgentBench，MedMemoryBench 将这些问题放入事实优先级不同的医学结构历史中。
- **价值边界**：其新增价值在于该领域与优先级组合，而非证明所有既有记忆基准都静态、无噪声。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、题型结构与评分阈值界定了表 2 的比较条件：

- **规模与双模式**：共 2,020 个会话、15,988 轮与 1,939 题；混合模式为每个档案另加约 200 个辅助会话（含常识咨询与家属代理咨询）。
- **六类任务与评分**：涵盖实体精确匹配（EEM）、时间定位（TLA）、状态更新（SUA）、选择题（MQ）、推断生成（IG）与多跳临床推断（MCD），采用精确匹配或二元评判；MCD 要求节点 / 因果覆盖 ≥ 0.75、链完整度 ≥ 0.7 且结论正确。
- **评测协议与模型**：主系统共用 GPT-5.1、BGE-small-v1.5、默认前 5 条与 4,096 分块（温度 0.3、输出上限 10,240），原始历史对照具 128K 窗口；重复次数、置信区间与具体检查点权重未提供。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下摘选表 2 比较，保留原文数值。精简与混合共享临床问题，但辅助历史和检查点位置可能不同。记忆单元及持久核心记忆不同，默认前五条不等于相同词元暴露。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Long-Context | 1,939 题；六类任务准确率的平均 | 原文平均分（%），精简／混合 | 51.58 / 38.75 | 原始历史；128K 上下文窗口；GPT-5.1；必要时由 Claude-4-Sonnet 评判 | 表 2, 第 7 页 |
| Letta | 1,939 题；六类任务准确率的平均 | 原文平均分（%），精简／混合 | 51.21 / 41.55 | 核心记忆加检索记忆；GPT-5.1；必要时由 Claude-4-Sonnet 评判 | 表 2, 第 7 页 |
| A-Mem | 1,939 题；六类任务准确率的平均 | 原文平均分（%），精简／混合 | 44.84 / 29.27 | 已存储记忆条目；GPT-5.1；必要时由 Claude-4-Sonnet 评判 | 表 2, 第 7 页 |
| Embedding | 1,939 题；六类任务准确率的平均 | 原文平均分（%），精简／混合 | 42.15 / 40.78 | 稠密检索；BGE-small-v1.5；GPT-5.1；必要时由 Claude-4-Sonnet 评判 | 表 2, 第 7 页 |
| A-Mem / MCD | 191 道多跳临床推断题 | 准确率（%），精简／混合 | 31.93 / 10.80 | GPT-5.1；默认前 5 条；三个评判阈值加结论正确 | 表 2, 第 7 页; 附录 D.2, 第 25 页 |

来源：[表 2, 第 7 页; 附录 D.2, 第 25 页](https://arxiv.org/pdf/2605.11814v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

汇总口径、基线适配与非临床标注资质共同界定了结论上限，基准结果不能推导临床有效性或部署安全。

- **汇总与适配边界**：表 2 平均分对应六类准确率等权均值而非 1,939 题合并准确率；精简模式中 Letta 略低于原始历史，部分混合单元格反升，不能断言每类任务必然退化；附录 E 将 HippoRAG-v2 缓存至最后会话才建索引（检查点行为未明），MIRIX 与 ReMem 亦有显著适配。
- **评判与临床边界**：标注者为医疗业务部门工程人员且未明示临床资质，200 条输出人工一致率为 87.5%（生成推断类更弱）；幻觉指标为错误回答中未拒答的比例，而非每次就诊伤害率。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与检查点审计**：审查检查点轨迹以证明各方法仅索引当时可见历史，并将精简 / 混合查询对齐至相同临床状态。
- **对照隔离与聚类报告**：固定问题证据分别改变噪声与历史长度，在每检查点加入金标检索，并按患者聚类报告不确定性，区分过时状态、代理人物混淆、证据缺失与合理医学替代推理。
<!-- EVIDENCE:next:END -->
