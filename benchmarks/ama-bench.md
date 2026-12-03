# AMA-Bench：轨迹问答、工具检索与有限执行验证

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2026-02 · 论文 v1` · [原始来源](https://arxiv.org/html/2602.22769v1)<br>
> **AMA-Agent — Average accuracy: 57.22%**<br>
> <sub>首版摘要报告的 AMA-Agent 平均准确率最佳；属于记忆问答协议，不是环境行动成功率。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ama-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ama-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-02†` |
| **核心考察** | 真实和可扩展合成的智能体—环境轨迹上的长程记忆。 |
| **评测维度** | `长期召回` · `记忆驱动行动` · `对话与长期历史` · `回答质量` · `检索质量` · `轨迹质量` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.22769) · [📊 结构化结果 JSON](../data/results/ama-bench.json) · [📚 引用 71](https://www.semanticscholar.org/paper/9fadf4b306ecf6195cd23e59e140afbc95f9334b) |
| **相关评测** | [Beyond Goldfish Memory](beyond-goldfish-memory.md) · [LongMemEval](longmemeval.md) · [MemoryArena](memoryarena.md) · [WorldMemArena](worldmemarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ama-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ama-bench-light.svg" />
  <img alt="AMA-Bench 主轨道成绩对比图（Average Accuracy）" src="../assets/charts/ama-bench-light.svg" width="100%" />
</picture>

<sub>Average Accuracy (%) · 28 条已记录结果 · 1 个骨干模型 · 已记录最佳：57.22%（AMA-Agent / Qwen3-32B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ama-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 v4 正文第 1—7 节及附录 A—L，包括 PDF 中的构造、路由、代码提示及 WebArena、BabyAI、TextWorld 案例；核对跨表差异，未复现实验。

[arXiv 2602.22769v4 (2026-05-27)](https://arxiv.org/html/2602.22769v4)

[补充来源 2602.22769v4，2026-09-30 核对](https://arxiv.org/pdf/2602.22769v4)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

AMA-Bench 将智能体执行轨迹转化为长期记忆问答任务，并在修订版中补充了有限的在线执行检验。

- **测量对象与构造**：基准围绕行动—观察轨迹提出回忆、因果依赖、状态更新和状态抽象四类问题；配套方法 AMA-Agent 则用 LLM 提取状态图，先检索 top 5 节点，再按需查邻域或通过 Python 搜索原始轨迹 JSON。
- **相比既有基准**：相比 LoCoMo、LongMemEval 的用户对话记忆，AMA-Bench 以智能体执行轨迹为记忆来源，扩展至因果、更新与抽象问题；v4 又加入有限在线执行检查，轨迹问答与实际任务结果必须并列但分开报告（此为评测坐标比较，不表示直接继承前者数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

以下评测协议与分母界定了轨迹问答和长上下文对照的可比边界：

- **规模与分母**：表 9 包含 6 个领域、208 条轨迹、2,496 道 QA（平均 57,506 tokens）；另有覆盖 8K–128K 的 1,200 道合成 QA。
- **评测协议与裁判**：核心协议一次建记忆、独立回答问题并在题间冻结；Qwen3-32B 担任二元裁判，主方法比较亦共用该模型作答。
- **长上下文基线设定**：LongContext 使用 32,768 token 窗口、预留 4K 输出，超长时截去中间部分。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 固定 Qwen3-32B 时，四种能力分别怎样变化

准确率为0–1，原表括号是F1，不是误差范围。共用Qwen3-32B，记忆和工具流程不同。

2496个问答：回忆839、因果596、更新647、抽象414；总均值不是四类等权。

| 系统 | 回忆 | 因果推断 | 状态更新 | 状态抽象 | 平均准确率 |
|---|---|---|---|---|---|
| AMA-Agent | 0.6238 | 0.6145 | 0.5305 | 0.4719 | 0.5722 |
| MemoRAG | 0.4708 | 0.5497 | 0.4257 | 0.3659 | 0.4606 |
| EMem | 0.4631 | 0.4925 | 0.4512 | 0.3421 | 0.461 |

定位：v4表5 · [原文](https://arxiv.org/html/2602.22769v4)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 删除图或工具，是组合流程干预

准确率为0–1。去图条件改用Qwen3-Embedding-4B上下文索引，去工具条件禁用调用；不能把差值全部归于图的因果语义。

同一轨迹问答套件，改变AMA-Agent内部流程。

| 配置 | 平均准确率 |
|---|---|
| AMA-Agent | 0.57 |
| AMA-Agent without causality graph | 0.43 |
| AMA-Agent without tool retrieval | 0.44 |

定位：v4表7 · [原文](https://arxiv.org/html/2602.22769v4)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## v4 已有有限的在线执行检查

沿用表6，分数为0–100。同一Qwen3-32B执行智能体，但Table19另报TextWorld 50.5%，差异未解释。

表格与附录没有明确给出执行样本数，不能借用2496个离线问答作分母。

| 系统 | TextWorld执行（%） | TextWorld QA（%） | Spider2执行（%） | Spider2 QA（%） |
|---|---|---|---|---|
| AMA-Agent | 51.5 | 40.4 | 26.2 | 57.4 |
| LongContext | 47.5 | 33.0 | 23.5 | 50.9 |

定位：v4表6；与表19的差异见局限 · [原文](https://arxiv.org/html/2602.22769v4)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 裁判校准只覆盖一个回答模型

混淆矩阵计数，裁判一致率92.67%；不能代表全部系统和题目。

300个GPT-5.2回答，每领域50个，人工裁决。

| 判定 | 条目数 |
|---|---|
| 真阳性 | 190 |
| 假阳性 | 7 |
| 假阴性 | 15 |
| 真阴性 | 88 |

定位：v4表17 · [原文](https://arxiv.org/html/2602.22769v4)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

现有证据支持轨迹 QA 改进与有限的在线执行验证，但跨表冲突、代码后备路径及引用缺口限制了架构归因与跨任务迁移结论。

- **证据支持与结论边界**：图提取仍是有损语义抽象，而代码后备路径可直接访问原始日志；六个系统间的相关性不能证明单题 QA 可预测执行，亦不能据此声称跨任务迁移。
- **跨表数值与引用冲突**：表 6 中 AMA-Agent 的 TextWorld 成功率为 51.5%，表 19 却为 50.5%，未予调和；表 22 的 Qwen3-32B AMA 分数 0.5629 不同于表 5 的 0.5722 且排序未完全保持；表 8 所列 33 条具身 / 34 条软件工程轨迹与表 9 的 30 / 36 及总计 208 条冲突；摘要中的 11.16 个百分点优势对应 MemoRAG，而非表 5 新增的 EMem；正文称裁判差异“8.1 分以内”与表 16 一致率 84.7% 冲突，不能声称排名对裁判不变。
- **实现追溯与提示边界**：v4 中 EMem / HiMem 引用仍存在 Anonymous / TODO 身份缺口；PDF 附录 K 的图构造提示接收 `previous_state_text`，与正文第 5.1 节的独立局部抽取表述不完全一致，不能声称绝无历史错误传播。
- **未覆盖缺口与下一步**：匹配原始日志访问、工具调用、嵌入与 token 预算，对比状态图与同等细节的非图记录；保留执行验证，并增加匹配的未见后续任务检验经验迁移。
<!-- EVIDENCE:limitations:END -->
