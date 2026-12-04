# Beyond Goldfish Memory：多会话训练、摘要记忆与聊天质量

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2022-05` · [原始来源](https://aclanthology.org/2022.acl-long.356/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](beyond-goldfish-memory.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/beyond-goldfish-memory.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🧩 先驱 (Precursor) · `2022-05†` |
| **核心考察** | 多次真人聊天之间的开放域长期记忆与前后自洽。 |
| **评测维度** | `长期召回` · `记忆驱动行动` · `对话与长期历史` · `回答质量` · `检索质量` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://aclanthology.org/2022.acl-long.356/) · [📊 结构化结果 JSON](../data/results/beyond-goldfish-memory.json) · [📚 引用 431](https://www.semanticscholar.org/paper/88064de690af282dbdf222774f03ff070b9df22b) |
| **相关评测** | [LongMemEval](longmemeval.md) · [LoCoMo](locomo.md) · [AMA-Bench](ama-bench.md) · [WorldMemArena](worldmemarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/beyond-goldfish-memory-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/beyond-goldfish-memory-light.svg" />
  <img alt="Beyond Goldfish Memory 主轨道成绩对比图（Session 2 perplexity）" src="../assets/charts/beyond-goldfish-memory-light.svg" width="100%" />
</picture>

<sub>Session 2 perplexity ↓ · 15 条已记录结果 · 已记录最佳：8.7（SumMem-MSC 2.7B (FiD-RAG)） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/beyond-goldfish-memory.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 ACL 最终版 18 页全文、正文第 1—7 节、附录 A—D 及全部 15 表；渲染并逐页阅读末五页仅图像可见的摘要、完整对话、开场示例与采集 / 评价界面。未审计实现或独立训练评测。

[ACL 2022 最终版](https://aclanthology.org/2022.acl-long.356.pdf) · ACL 2022 final (2022-05)

[辅助材料（2026-09-30查阅）](https://aclanthology.org/2022.acl-long.356/)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

Beyond Goldfish Memory 提出 Multi-Session Chat（MSC）数据集，检验开放域对话模型在多会话间隔后持续调用与汇总个人信息的能力。

- **测量对象与构造**：两个角色在模拟的数小时或数天间隔后继续聊天，测试如何利用此前交谈形成的个人信息；续聊的众包人员可能更换而角色保持一致（并非真实用户持续数月交往）。第一会话直接继承 PersonaChat，后续新增人工对话与逐轮重要信息摘要，构成清晰数据谱系。
- **相比既有基准与方法**：相比 PersonaChat 一次性给定人物描述，MSC 让人物资料随互动扩展并将第五会话留作超出训练长度的检验；SumMem 先用监督摘要器提取新个人信息（无新增时输出空摘要），再检索生成回复，而 RAG、FiD、FiD-RAG 区分检索器训练与解码融合。它奠定了长对话记忆评测早期基础，但不测工具行动、撤权或物理删除。
- **示意续聊**：先前会话提过养宠物时，几天后的开场应自然追问宠物近况；摘要记忆可帮助维持话题连续性，但更常提及旧话题不自动证明细节准确。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

以下评测协议、数据集规模与训练设定界定了可比范围：

- **数据规模与划分**：训练含 4,000 个三会话系列和 1,001 个四会话系列，验证与测试第五会话分别为 500 / 501 个系列（不能把各会话行相加当成独立人物数）；每会话通常每人 6—7 轮，测试五会话平均约 66 句、1,614 个 BlenderBot BPE 词元；1,155 份人物设定在训练与验证 / 测试间严格分开。
- **模型与检索协议**：模型由 BlenderBot BST 2.7B 初始化并在 MSC 微调，编码截断为 128 / 512 / 1024；DPR 检索整会话或摘要文档，N 按验证集在 3 / 5 / 6 中择优。
- **训练预算与指标边界**：最多使用 8 张 32GB V100、4,000 次更新、批量 128（标准模型约 8 小时、检索模型约 16 小时）；自动指标沿用 ParlAI 默认值，困惑度越低越好，词汇 F1 / BLEU 不等价于记忆事实准确率。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 先区分训练增益与记忆架构增量

测试集，困惑度越低越好。BST到MSC同时改变训练数据；后两行与MSC-1024的差距才更接近记忆架构增量，但检索计算预算仍不同。

测试会话2为501系列、5939句；会话5为501系列、5945句。困惑度按词元似然聚合，不是正确系列数。

| 模型 | 会话2困惑度 | 会话5困惑度 | 会话开头困惑度 |
|---|---|---|---|
| BST 2.7B | 9.98 | 10.5 | 12.92 |
| MSC 2.7B (truncate 1024) | 8.76 | 9.16 | 8.09 |
| MSC 2.7B (FiD-RAG) | 8.75 | 9.11 | 8.03 |
| SumMem-MSC 2.7B (FiD-RAG) | 8.7 | 9.07 | 7.87 |

定位：表7：部分测试困惑度 · [原文](https://aclanthology.org/2022.acl-long.356.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 旧信息对开场尤其重要

同一BST 2.7B-1024初始化并用MSC训练；人工作出的金摘要是诊断参照，不是可部署写入器。开头更依赖旧信息，因此差距大于整会话。

验证第五会话500系列、5964句；开头只取开场回复。

| 上下文 | 会话5困惑度 | 会话5开头困惑度 |
|---|---|---|
| 无此前会话 | 9.3 | 10.46 |
| 原始对话历史 | 9.08 | 7.94 |
| 人工金摘要 | 8.96 | 7.77 |
| 预测摘要 | 9.0 | 7.81 |

定位：表4：部分验证上下文对照 · [原文](https://aclanthology.org/2022.acl-long.356.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 人工评分的分母与指标分别看

验证人物的第五会话，工人拿到此前四会话摘要，15条新消息中人类7条、机器人8条。前两指标按标注回复，最终评分按整场；不能将回复数当成独立会话数。RAG和FiD-RAG在不同指标上领先，不能选一个统一赢家。

表中列逐回复标注数；独立会话和工人数量未明确。显著性检验以BST为参照，不覆盖所有方法两两比较。

| 模型 | 引用对方旧话题% | 有吸引力回复% | 最终评分/5 | 标注回复数 |
|---|---|---|---|---|
| BST 2.7B | 14.5 | 53.0 | 3.14 | 668 |
| MSC 2.7B (truncate 1024) | 22.5 | 54.2 | 3.47 | 653 |
| SumMem-MSC 2.7B (RAG) | 33.8 | 62.1 | 3.65 | 668 |
| SumMem-MSC 2.7B (FiD-RAG) | 26.4 | 59.3 | 3.68 | 649 |

定位：表8：部分人工聊天评价 · [原文](https://aclanthology.org/2022.acl-long.356.pdf)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 词汇指标补充证据，不能代替事实正确性

保留论文原始数值刻度；按参考回复的词汇重合评分，开放聊天可能有多个好答案，因此不是任务成功百分比。

与表7相同测试池，开场为单独子集，保留原文F1/BLEU刻度。

| 模型 | 会话5 F1 | 开头F1 | 会话5 BLEU-4 | 开头BLEU-4 |
|---|---|---|---|---|
| BST 2.7B | 19.4 | 13.7 | 0.57 | 0.107 |
| MSC 2.7B (truncate 1024) | 20.0 | 14.1 | 0.631 | 0.139 |
| SumMem-MSC 2.7B (FiD-RAG) | 20.2 | 14.5 | 0.678 | 0.222 |

定位：附录A表13—14：部分词汇指标 · [原文](https://aclanthology.org/2022.acl-long.356.pdf)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

最明确的证据是跨会话训练与历史访问确有帮助，而摘要检索在较强 1024 词元基线上的自动指标增益较小。

- **证据支持与结论边界**：不能把全部改进归因于检索，更频繁引用旧话题也不直接证明事实更准确；3—5 会话实验未验证无限期记忆，“存储不忘”不保证检索与生成无误；角色扮演与续聊提示塑造了采集与人工评价分布，且缺少按人物 / 会话聚类的区间；伦理声明称记忆限于个人会话，但未单独测试泄漏或隐私保障。
- **表格与口径冲突**：表 9 的 Unique 数大于 Total 且与百分比不合，不应用于精确去重认证；正文称保留自身摘要略更重要，但表 4 仅保留对方摘要的困惑度更低；表 5 的 sparsity 图注指摘要生成频率，正文却将金标准 42% 解释为空摘要频率，口径存在歧义故不作为记忆容量结果。
- **未覆盖缺口与下一步**：与 LoCoMo 配对，在同骨干、同训练数据与匹配检索词元 / 候选数下对比原文与预测摘要，分列开头与会话中段的事实正确性、矛盾与吸引力；延长会话并加入资料更新，按人物系列报告区间，避免仅依赖词汇相似度。
<!-- EVIDENCE:limitations:END -->
