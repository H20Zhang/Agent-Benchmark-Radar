# LoCoMo：长对话中的问答、事件摘要与记忆表示

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2024-02-27 · 论文 v1` · [原始来源](https://arxiv.org/html/2402.17753v1)<br>
> **GPT-3.5-turbo-16K + observation RAG (top-5) — QA overall F1: 41.4**；**GPT-3.5-turbo — Event-summary FactScore F1: 45.9**<br>
> <sub>分别为表 2–3 的自动 QA 最佳与表 4 的事件总结 F1 最佳；不含人类对照。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](locomo.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/locomo.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🏛️ 基石 (Foundation) · `2024-02-27` |
| **核心考察** | 超长多会话对话中的 QA、事件总结和多模态对话生成。 |
| **评测维度** | `长期召回` · `多模态记忆` · `对话与长期历史` · `多模态与 GUI` · `回答质量` · `检索质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://aclanthology.org/2024.acl-long.747/) · [💻 代码](https://github.com/snap-research/locomo) · [📊 结构化结果 JSON](../data/results/locomo.json) · [📚 引用 1,246](https://www.semanticscholar.org/paper/0bf3a1867f7245b8a702093901c66b08b518eafc) |
| **相关评测** | [LongMemEval](longmemeval.md) · [Beyond Goldfish Memory](beyond-goldfish-memory.md) · [WorldMemArena](worldmemarena.md) · [LongMemEval-V2](longmemeval-v2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/locomo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/locomo-light.svg" />
  <img alt="LoCoMo 主轨道成绩对比图（Overall accuracy）" src="../assets/charts/locomo-light.svg" width="100%" />
</picture>

<sub>Overall accuracy (%) · 41 条已记录结果 · 11 个骨干模型 · 已记录最佳：90%（Backboard / Gemini 2.5 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/locomo.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 ACL 终版正文第 1—9 节与附录 A—D，包括构造、三种任务、设置、结果、提示与案例；另定点核对 2 月 v1 表格以区分历史参考。未独立复现，未将曲线估算为精确数据。

[ACL 2024 会议终稿](https://aclanthology.org/2024.acl-long.747.pdf)

[补充来源 2402.17753v1，2026-09-30 核对](https://arxiv.org/html/2402.17753v1)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

LoCoMo 通过跨会话、带日期因果事件图的多轮对话，同时检验历史信息记忆、事件归纳与多模态续写。

- **测量对象与构造**：两个以人设为条件的智能体沿带日期的因果事件图对话，由人工修正对话、图像与事件依据中的不一致；套件分别评估历史问答、事件摘要事实覆盖和多模态续写。
- **记忆表示（Observation）**：将原始话语转为关联说话人与来源轮次的事实陈述，便于考察不同证据表示对检索与回答的影响。
- **相比既有基准**：相比更短的多会话对话评测，LoCoMo 将同一组人物放进跨度更长、含图像分享的对话，并同时设置问答、事件摘要与对话生成；三项任务评分不同，后续只复用问答子集的研究不能声称覆盖原套件全部能力（此为评测坐标比较，不表示直接继承前者数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

以下评测协议与分母界定了各任务的可比边界：

- **数据规模与分母**：10 条英文测试对话平均 588.2 轮、27.2 会话、16,618.1 tokens；1,986 道 QA 涵盖单跳 841、多跳 282、时间 321、开放知识 96、对抗 446 道。
- **模态与检索协议**：QA 和摘要任务将图像替换为 BLIP-2 描述；DRAGON 检索对话、事实观察或摘要，其中 k 表示条目数，并未匹配 tokens。
- **推理控制**：评估温度为 0、top-p 为 1，各模型仅执行一次推理运行。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 扩大上下文，也可能让拒答变差

分数均为0–100。受限窗口截去较早对话；不同模型及人工条件不代表相同计算预算。

1986个问答，其中时间题321个、对抗题446个。总分沿用原表，不从类别均值重新构造。

| 系统与窗口 | 上下文 | 总F1 | 时间题F1 | 对抗题F1 |
|---|---|---|---|---|
| gpt-3.5-turbo / 4K | 4K | 23.9 | 15.6 | 34.8 |
| gpt-3.5-turbo / 16K | 16K | 35.9 | 24.3 | 14.8 |
| gpt-4-turbo / 128K | 128K | 51.6 | 51.4 | 15.7 |
| Human | — | 87.9 | 92.6 | 89.4 |

定位：ACL终版表2 · [原文](https://aclanthology.org/2024.acl-long.747.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 事实观察、原对话和摘要的检索效果不同

分数均为0–100。共用GPT-3.5-turbo回答器与DRAGON检索器，证据表示和上下文长度不同。

同一问答套件；摘要召回按相关会话计算，不保证摘要保留了答案事实。

| 检索配置 | 检索条数k | 总F1 | 证据召回R@k |
|---|---|---|---|
| gpt-3.5-turbo + Dialog RAG / k=5 | 5 | 38.8 | 56.7 |
| gpt-3.5-turbo + Observation RAG / k=5 | 5 | 43.3 | 56.2 |
| gpt-3.5-turbo + Observation RAG / k=25 | 25 | 42.1 | 67.5 |
| gpt-3.5-turbo + Summary RAG / k=5 | 5 | 30.9 | 72.1 |

定位：ACL终版表3 · [原文](https://aclanthology.org/2024.acl-long.747.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 事件摘要使用另一套评分

分数均为0–100。增量事件摘要，无RAG；模型和窗口同时变化，不能孤立解释某一个因素。

10条对话，平均每条35.8个金标准事件。

| 系统 | 上下文 | 原子事实精确率 | 原子事实召回率 | 原子事实F1 |
|---|---|---|---|---|
| Llama-3-70B-Instruct | 4K | 40.3 | 35.6 | 37.8 |
| gpt-4-turbo | 128K | 51.9 | 46.5 | 48.9 |

定位：ACL终版表4 · [原文](https://aclanthology.org/2024.acl-long.747.pdf)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

现有证据表明记忆表示会改变检索与回答质量，但受样本规模、单次运行与评分形式限制，尚不足以支撑单一架构效应或部署收益结论。

- **证据支持与结论边界**：top-5 证据召回近似时，事实观察的 F1 更高，且提高召回未必改善回答；但仅 10 条人工修订的合成对话、单次推理、词面评分及图像描述替代都限制了外推范围。
- **版本与数据切分差异**：2 月 v1 与 ACL 终版的模型和结果不同，不能把新表倒填为首版最佳；ACL 终版 RAG 读取器标为 gpt-3.5-turbo，不能沿用首版 16K 型号标签。QA 与摘要测试使用 10 条人工修订对话，MiniGPT-5 续写训练另用 50 条未人工过滤对话。
- **指标与表格混杂**：QA 使用归一化词面部分匹配 F1，摘要使用原子事实指标，二者不是同一种准确率；原表 3 一条 k 值位置有歧义，本页未选该行。
- **未覆盖缺口与下一步**：在采用后续裁判时也保留原始 QA F1；固定读取器、题目和 token 预算，对比原始轮次、事实观察、完整历史与直接给定证据；并搭配 LongMemEval 检验时间更新，用 MemoryArena 检验恢复历史是否改善行动成功。
<!-- EVIDENCE:limitations:END -->
