# Mem2ActBench：提供正确工具后，能否从历史填对参数

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-07` · [原始来源](https://aclanthology.org/2026.acl-long.370/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mem2actbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mem2actbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-07†` |
| **核心考察** | 长期记忆是否会影响工具选择和参数填写。 |
| **评测维度** | `记忆驱动行动` · `用户状态与个性化` · `对话与长期历史` · `代码与研究仓库` · `多模态与 GUI` · `回答质量` · `轨迹质量` · `LLM Judge` |
| **原始资源** | [📄 论文](https://aclanthology.org/2026.acl-long.370/) · [💻 代码](https://github.com/Cantaloupe-M/Mem2ActBench) · [📊 结构化结果 JSON](../data/results/mem2actbench.json) · [📚 引用 54](https://www.semanticscholar.org/paper/c8e2417a59515b4f74dec06f631cc0a2280cbf60) |
| **相关评测** | [MemoryArena](memoryarena.md) · [PAST-Bench](past-bench.md) · [DynamicMem](dynamicmem.md) · [GroupMemBench](groupmembench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mem2actbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mem2actbench-light.svg" />
  <img alt="Mem2ActBench 主轨道成绩对比图（Argument F1）" src="../assets/charts/mem2actbench-light.svg" width="100%" />
</picture>

<sub>Argument F1 · 16 条已记录结果 · 3 个骨干模型 · 已记录最佳：35.93 F1（A-Mem / Qwen2.5-72B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mem2actbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 ACL 终版正文第 1—6 节、局限 / 伦理及附录 A—D，包括算法和提示模板；检查官方仓库 README 与根目录以核对评估器，看到构造流水线，但未验证评估器实现。未复现实验。

[ACL 2026 会议终稿（2026-07）](https://aclanthology.org/2026.acl-long.370.pdf)

[官方来源，2026-09-30 所见内容（可变页面）](https://github.com/Cantaloupe-M/Mem2ActBench)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

Mem2ActBench 检验智能体在已给定目标工具的条件下，能否从带噪声的历史对话中提取并填对隐含的工具调用参数。

- **测量对象与构造**：合并工具使用对话与闲聊噪声，提取绑定实体的事实、消解局部冲突并按拓扑顺序排列记忆更新；先生成金标准调用，再在最终查询中隐藏来自记忆的参数，并通过词面与模型过滤器排除明显泄漏。
- **相比既有基准**：相比 LoCoMo 等仅要求回答历史事实的任务，Mem2ActBench 要求将历史信息落地为工具参数；由于主设置已直接提供正确工具，它补充的是参数落地环节，并不等价于工具选择或完整执行成功评测（此为评测坐标比较，不表示直接继承前者数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

以下评测协议、题集规模与模型配置界定了主实验条件：

- **规模与语料切分**：共 400 个生成任务，评估按原顺序使用 429 个含证据会话（构造语料共 2,029 个会话）。
- **评测协议与模型**：7 种记忆框架共用 7B / 32B / 72B 的 Qwen2.5-Instruct 骨干（温度 0），检索嵌入为 BGE-M3，主表直接提供目标工具；历史链由 Qwen3-Next-80B-A3B-Instruct 构造，反向查询由 Kimi-K2-Thinking 生成。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主实验比较参数 F1，不是执行成功

论文报告的参数F1，0–100；不是执行成功率。直接提供正确工具，同列骨干一致；索引和检索实现不同。

400题，历史为429个含所需证据的会话；F1的微/宏汇总实现未在论文中明确。

| 系统 | Qwen2.5-7B参数F1 | Qwen2.5-32B参数F1 | Qwen2.5-72B参数F1 |
|---|---|---|---|
| A-mem | 30.99 | 33.72 | 35.93 |
| LTMemory | 26.71 | 33.87 | 35.32 |
| Mem0 | 14.21 | 24.52 | 28.95 |

定位：ACL终版表3：参数F1 · [原文](https://aclanthology.org/2026.acl-long.370.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 澄清带来更多证据和额外轮次

参数F1和一元词重合度，0–100。Qwen2.5-72B-Instruct。澄清条件由理想用户提供历史片段，改变轮次与信息访问，不是直接可比条件或硬上限。

独立200题子集。

| 策略 | 参数F1 | BLEU-1 |
|---|---|---|
| LTMemory基线 | 29.24 | 50.64 |
| 查询扩展 | 32.42 | 53.07 |
| 自我修正 | 29.68 | 51.73 |
| 交互澄清 | 48.68 | 61.89 |

定位：ACL终版表6、第5.6节 · [原文](https://aclanthology.org/2026.acl-long.370.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 91.3%是数据质量核验

五位专家，每个受检条目至少两人审阅；属于样本质量核验，不是智能体结果。91.3%无法直接对应200题中的整数通过数，汇总细节不明。

各阶段抽样数见表，每个条目至少两位专家审阅。

| 核验阶段 | 抽样条目数 | 通过核验（%） |
|---|---|---|
| 事实提取 | 200 | 96.5 |
| 冲突消解 | 150 | 86.7 |
| 记忆依赖 | 200 | 91.3 |

定位：ACL终版表2 · [原文](https://aclanthology.org/2026.acl-long.370.pdf)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

参数指标与选定诊断显示证据利用仍有明显提升空间，但指标语义矛盾与未验证评估器限制了更强的执行结论。

- **证据支持与结论边界**：主结果不能证明自主工具选择或真实执行质量；查询本身可能显式提及此前偏好（隐藏的是具体参数值，而非消除所有记忆提示），且合成冲突清理、模型依赖的泄漏过滤与未明确的 F1 汇总方式均限制外推。
- **指标与表格冲突**：第 4.1 节将 TA 定义为工具与全部参数均正确，但主表 TA 为 87—97% 而参数 F1 仅 14—36，第 5.4 节又另分工具 TSA 与全匹配 EM，语义未调和故本页不据 TA 下结论；表 4 的 `Recall@k` 栏实为检索深度 1 / 5 / 10 而非召回率，表 4—5 亦未明示骨干；平均轮数在摘要 / 表 1（12 轮）与第 3.4 节（13 轮）间不一致，表 1 的会话 / 词元口径混用了语料总计与单会话统计（不能声称每题均见 2,029 会话 / 3,238 总词元）。
- **未覆盖缺口与下一步**：先以人工评分调用核验已发布评估器，再固定骨干、schema 与预算，交叉比较金标准 / 检索证据与隐藏 / 提供工具身份；将参数精确匹配与真实执行分开统计，并与 MemoryArena 配对检验闭环效用。
<!-- EVIDENCE:limitations:END -->
