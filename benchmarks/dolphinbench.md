# DolphinBench：历史依赖动作的准确率、成本与延迟

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-21` · [原始来源](https://arxiv.org/abs/2609.24971)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dolphinbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dolphinbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-09-21` |
| **核心考察** | 在模拟工作应用中，以冻结记忆、历史依赖对照和逐题状态重置，测任务行动、总成本与延迟。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.24971) · [💻 代码](https://github.com/mem0ai/dolphinbench) · [🌐 项目](https://dolphinbench.ai) · [📊 结构化结果 JSON](../data/results/dolphinbench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/4d74c690402ae6760a64a879f980124ca014412f) |
| **相关评测** | [LoCoMo](locomo.md) · [LongMemEval](longmemeval.md) · [MemoryAgentBench](memoryagentbench.md) · [MPBench](mpbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dolphinbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dolphinbench-light.svg" />
  <img alt="DolphinBench 主轨道成绩对比图（Task success (%)）" src="../assets/charts/dolphinbench-light.svg" width="100%" />
</picture>

<sub>Task success (%) · 7 条已记录结果 · 3 个骨干模型 · 已记录最佳：70.67%（Mem0 / GPT-5.6 Luna） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dolphinbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 v2 全部六节正文、两张表和构造/验证图；完整阅读固定提交 `81cb6f8405b40a9e76089cef650806a80af06ea2` 的 README 与标准评测指南。未逐条审计原始运行轨迹，未执行代码或独立复现。

[arXiv 2609.24971v2 (2026-09-22)](https://arxiv.org/html/2609.24971v2)

[辅助材料（2026-09-30查阅）](https://github.com/mem0ai/dolphinbench/blob/81cb6f8405b40a9e76089cef650806a80af06ea2/README.md)

[辅助材料（2026-09-30查阅）](https://github.com/mem0ai/dolphinbench/blob/81cb6f8405b40a9e76089cef650806a80af06ea2/docs/CANONICAL_EVALUATION.md)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

DolphinBench 将长历史记忆接入模拟办公应用动作，同步测量历史依赖任务的成功率、总美元成本与延迟。

- **测量对象与冻结协议**：三名知识工作者各有约 50 万词元的用户消息，智能体按日期摄入并自行生成回复，历史处理完成后冻结记忆，每题重开干净对话与应用状态；请求省略必须记住的收件人、日期、偏好或内容（例如“把更新发给项目负责人”，需同时找对人并在同一次模拟发送中满足收件人与内容检查），每题含 1—4 个独立计分动作，全部通过才算成功。
- **相比既有基准**：与 LoCoMo 的历史问答相比，它新增历史依赖应用动作与从摄入到测试的总成本；与 MemoryArena 的依赖子任务相比，它测冻结历史效用而不在测试期积累经验；另需注意本文把 Mem2ActBench 描述为完整模拟执行过宽（后者主设置直接给出正确工具而测参数）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

评测包含 600 道经双重认证的跨应用任务，综合确定性工具调用检查与模型语义核验。

- **人物与筛题认证**：CEO、基础设施工程师、产品经理每人 200 题（共 600 题，50 万词元仅计用户消息、不含摄入回复）；筛题要求 GPT-5.6-Luna 带所需原始历史两次全过、不带历史两次全败，并复核失败源自信息缺失而非工具缺陷。
- **协议、评分与成本**：工具调用以确定性检查核验，需语义解释时用 GPT-5.6-Sol（同封邮件的收件人与内容须在同一次发送中满足）；总美元成本含摄入、测试与记忆处理，中位任务延迟含工具但不含摄入等待；v2 表 2 报告 13 种配置，未提供重复运行区间、完全统一预算或独立人工裁判核验。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一 Luna 骨干下存在三项指标权衡

同一Hermes与GPT-5.6-Luna，记忆系统各自摄入历史。数值沿用论文v2，不代表当前价格或实时榜单；总成本不按已取整分项重新相加。内置记忆的0表示没有单列记忆账单，不是摄入免费。

每配置600题、三人物；成本覆盖相应摄入和测试运行，不是每题美元成本。

| 记忆系统 | 任务成功（%） | 智能体成本（美元） | 记忆成本（美元） | 总成本（美元） | 任务延迟中位数（秒） |
|---|---|---|---|---|---|
| 内置记忆 | 65.67 | 61.48 | 0 | 61.48 | 44.35 |
| Mem0 | 70.67 | 61.54 | 34.68 | 96.21 | 37.69 |
| Hindsight | 69.5 | 57.99 | 26.66 | 84.65 | 55.31 |

定位：表2：Hermes与GPT-5.6-Luna部分配置 · [原文](https://arxiv.org/html/2609.24971v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 换框架和骨干后，系统次序会改变

同一Claude Code与Claude Sonnet 5；与Hermes表分轨解释，不能把骨干、框架和记忆差异全部归因于某个后端。Honcho在此配置分组分数高于Mem0，而Luna分组顺序不同。

每配置600题；报告一次汇总，没有重复运行区间。

| 记忆系统 | 任务成功（%） | 总成本（美元） | 任务延迟中位数（秒） |
|---|---|---|---|
| 内置记忆 | 26.33 | 1132.75 | 32.19 |
| Mem0 | 32.33 | 1830.57 | 42.3 |
| Honcho | 35.83 | 1565.82 | 37.92 |

定位：表2：Claude Code与Claude Sonnet 5部分配置 · [原文](https://arxiv.org/html/2609.24971v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 50 万词元只统计用户内容

使用o200k_base分词器，仅统计用户消息。生成回复和记忆表示会增加实际处理量；模拟日期跨年不等于服务真实运行多年。

三个完整用户历史，共600题。

| 人物 | 用户消息词元数 | 任务数 |
|---|---|---|
| Alex Valdez | 500109 | 200 |
| Morgan Chen | 500100 | 200 |
| Riley Tanaka | 500056 | 200 |

定位：固定版README：用户消息语料规模 · [原文](https://github.com/mem0ai/dolphinbench/blob/81cb6f8405b40a9e76089cef650806a80af06ea2/README.md)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

认证模型与高分骨干重合、作者与被测产品归属重叠，以及三人物冻结协议，共同限制了当前榜单的外部解释力。

- **边界与混杂**：任务认证基于指定 Luna 两次采样，既不能证明所有模型无历史必败，也不是模型无关的 100% 上限，且筛选模型同时是最高分配置骨干，可能引入选择偏好；作者隶属 Mem0 且评测包含 Mem0，需结合独立复现解读；仅含三名合成人物、短动作任务与模拟应用，未覆盖跨用户泛化、真实服务故障或摄入/测试交错，相同接口亦不意味着上下文、内部模型、成本与延迟已对齐。
- **文档与版本核对**：固定版标准指南称三组各用 5 套系统，但论文与 README 在 Claude Code 组仅列 3 套（本页按论文 13 行覆盖）；指南中 Morgan 单人物的 82/200、138/200、126/200 与 18 次获准重跑不是 600 题主表；Supermemory 含自托管兼容补丁，Hindsight 运行客户端 0.6.1 与工具依赖 0.9.2 存在版本差；个别已取整成本分项与总和差一美分，本页保留原报告总数。
- **未覆盖缺口与下一步**：固定摄入器、执行模型、工具与裁判，在无历史、预算匹配检索与直接提供相关历史之间配对比较，分开记录证据到达与动作正确；完整披露摄入、维护、查询及摊销并重复整次运行，再单设测试期允许写入的在线协议。
<!-- EVIDENCE:limitations:END -->
