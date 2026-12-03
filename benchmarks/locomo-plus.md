# LoCoMo-Plus：无直接提醒时的对话线索应用

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-02-11` · [原始来源](https://aclanthology.org/2026.acl-long.1150/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](locomo-plus.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/locomo-plus.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-02-11` |
| **核心考察** | 在后续问题省略旧约束时，评测智能体持续应用潜在用户约束的能力。 |
| **评测维度** | `长期召回` · `用户状态与个性化` · `对话与长期历史` · `检索质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://aclanthology.org/2026.acl-long.1150/) · [💻 代码](https://github.com/xjtuleeyf/Locomo-Plus) · [📊 结构化结果 JSON](../data/results/locomo-plus.json) · [📚 引用 32](https://www.semanticscholar.org/paper/301809842a80f6231a8d00883f92290b62e65d97) |
| **相关评测** | [InMind](inmind.md) · [MemoryArena](memoryarena.md) · [PerMemSafe](permemsafe.md) · [ImplicitMemBench](implicitmembench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/locomo-plus-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/locomo-plus-light.svg" />
  <img alt="LoCoMo-Plus 主轨道成绩对比图（Binary memory-awareness success (%)）" src="../assets/charts/locomo-plus-light.svg" width="100%" />
</picture>

<sub>Binary memory-awareness success (%) · 25 条已记录结果 · 11 个骨干模型 · 已记录最佳：26.06%（Full Context / Gemini 2.5 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/locomo-plus.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读论文集全部 16 页，即第 25085–25100 页：第 1–7 节、局限、附录 A–C 及全部生成／评判提示；目视核对主结果和评判可靠性表。本页采用 ACL 最终论文，并未将其冒充为已核验的初始预印本快照。

[ACL 2026 / 2026-07 / 2026.acl-long.1150](https://aclanthology.org/2026.acl-long.1150.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

LoCoMo-Plus 在既有长对话中植入语义疏远的线索—触发对，检验模型在没有直接提醒时能否主动调用历史约束。

- **测量对象与构造**：先生成短对话线索并人工筛查其记忆价值，再生成语义距离较大的触发语句并以 BM25 / MPNet 过滤重合，最后将通过验证的配对按时间间隔插入 LoCoMo 历史，且提问不显式宣告记忆测试类别（第 4 节）。
- **典型样例与评分标准**：用户此前希望备考时减少干扰、后来询问是否开始追剧，回答需在无直接提醒下利用旧目标（第 1 节）；认知评判器将明确提及线索或据此调整回答判为正确，完全忽略线索的泛化回答判为错误（表 7）。

### 测量坐标的演进

- **相比既有基准**：相比原版 LoCoMo 的事实问答扩展，LoCoMo-Plus 新增的核心坐标是历史线索与当前触发语句之间较弱的语义联系，而非再增加一类事实问题。
- **未覆盖边界**：下一步应区分恰当应用与仅仅提及记忆，并纳入旧目标已改变或不再适用的场景。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、评判设置与未明确控制项界定了主表可比范围（第 6 节；附录 A–B）：

- **上下文与回答模型**：直接输入模型接收完整对话；RAG 检索前 5 个片段，RAG 与记忆系统均由 GPT-4o 作答。
- **评测协议与评分**：主评判器为 Gemini-2.5-Flash，另用 GPT-4o 做评判器核对；认知、时间与对抗任务用二值标签，事实 / 常识任务允许部分正确。
- **未报告项与生成参数区分**：最终认知题分母、部分得分权重、推理温度、词元上限及重复次数未说明；生成阶段的温度 0.7、256 词元输出与每类关系 50 个样本属于数据生成参数，而非评测预算。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下摘选原文百分比分数。认知成绩来自最终认知集合上的二值记忆意识判断，论文未明确给出该集合的数值规模。事实平均分沿用论文对不同评分任务的汇总，不假定它是五类任务的宏平均。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| gemini-2.5-pro／事实型 | LoCoMo；汇总分母／权重未说明 | 原文事实型平均分（%） | 71.78 | 完整上下文；Gemini-2.5-Flash 评判；任务特定标签 | 表 1, 第 25090 页 (PDF 第 6 页) |
| gemini-2.5-pro／认知型 | LoCoMo-Plus；最终题数未说明 | 二值记忆意识成功率（%） | 26.06 | 完整上下文；主要评判器；不披露任务类型 | 表 1, 第 25090 页 (PDF 第 6 页) |
| gpt-4o／认知型 | LoCoMo-Plus；最终题数未说明 | 二值记忆意识成功率（%） | 21.05 | 完整上下文；相同主要评判器 | 表 1, 第 25090 页 (PDF 第 6 页) |
| A-Mem / GPT-4o／认知型 | LoCoMo-Plus；最终题数未说明 | 二值记忆意识成功率（%） | 17.20 | 结构化记忆；具体检索／词元预算未列出 | 表 1, 第 25090 页 (PDF 第 6 页) |

来源：[表 1, 第 25090 页 (PDF 第 6 页)](https://aclanthology.org/2026.acl-long.1150.pdf)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

事实型与认知型分数差距同时混入了任务与评分规则变化，且认知子集的评判校准尚不完备。

- **归因与评判边界**：事实到认知的落差并非单独的存储或检索效应；表 3 的跨评判器稳定性针对事实型汇总分，人工一致性样本量与归一化公式未给出，附录 B 亦披露终稿准备时存在待调查的评判差异。
- **能力解释上限**：认知线索意识并不等价于建议最优、不确定性校准充分，或能够避免过度应用过期约束。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与对照设计**：对相同历史构造直接提醒、语义疏远提醒与明确过期线索三种版本，固定回答模型与证据预算。
- **细粒度与盲评控制**：分别评测检索、线索提及、恰当调整与过度应用，并在认知子集上采用人工盲评与冻结版本评判器。
<!-- EVIDENCE:next:END -->
