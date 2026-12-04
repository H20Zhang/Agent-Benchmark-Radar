# MemFuseBench：融合跨来源事件，同时保留证据出处

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-07-21` · [原始来源](https://arxiv.org/abs/2608.18704)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memfusebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memfusebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-07-21` |
| **核心考察** | 跨异构事件流的来源连接、因果融合、冲突裁决与溯源记忆基准。 |
| **评测维度** | `长期召回` · `生命周期完整性` · `代码与研究仓库` · `多源与异构数据` · `检索质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.18704) · [📦 数据](https://github.com/Darwin-Agent/Mi-Memory/tree/master/MemFuse/MemFuseBench) · [📊 结构化结果 JSON](../data/results/memfusebench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/660441819b931d4b953873222bdc9c34c7641a9b) |
| **相关评测** | [WorldMemArena](worldmemarena.md) · [The Compaction Cliff](compaction-cliff.md) · [Utility Under Attack](utility-under-attack.md) · [PerMemSafe](permemsafe.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memfusebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memfusebench-light.svg" />
  <img alt="MemFuseBench 主轨道成绩对比图（Overall checklist score）" src="../assets/charts/memfusebench-light.svg" width="100%" />
</picture>

<sub>Overall checklist score · 9 条已记录结果 · 2 个骨干模型 · 已记录最佳：0.5223（Long-Context / GPT-4.1-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memfusebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读全文的方法、实验设置、结果及局限；未独立复现实验。

已读正文全部章节及附录 A–E，包括六阶段构造、模型核验、融合图、精确检索设置、消融和全部已刊提示。附录明确仅节选完整提示库，未刊提示未读取；未独立复现。

[主论文全文](https://arxiv.org/pdf/2608.18704v1) · arXiv:2608.18704v1
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

MemFuseBench 新增的核心测量坐标是**跨来源语义事件融合**，同时要求在融合后保留证据出处。

- **相比既有基准**：与 LoCoMo、LongMemEval 的单流对话历史记忆相比，本基准把同一情节拆散到设备、应用、用户和时间各来源，要求连接互补片段、解释冲突并区分视角。
- **与相邻多模态评测的区别**：与 LifeBench、SMMBench 相邻，但此处是由统一潜在场景生成的语义事件，而非独立采集的真实多模态传感流，因此不应把事件来源标签等同于原始感知能力。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

基准通过 Scene-to-Sensor 流程将统一潜在场景投射为多设备观测日志，以测量跨来源证据的融合与溯源能力。

- **测量对象与构造**：先生成人物和设备清单，再生成因果时间线，将同一活动投射为各设备可观察到的带时间戳事件；随后生成六类问题、去重并排除常识捷径、注入不改变答案的相似干扰。
- **质量控制与规模**：逐阶段审阅—修订后，由三种强模型读全上下文独立答题、分歧再人工修订（约 20% 问题至少修订一次）；最终包含 6 个场景、7,823 条事件、357 道题（平均每题需 9.4 条事件，其中 71 道融合题平均需 15.2 条，70 道冲突题仅需 2.8 条）。
- **示例与基线方法**：典型示例是合并家庭对话、工作日历与通话记录以判断安排，同时排除错误日期的相似记录；MemFuse 保留不可变原子事件，以聚类摘要作为检索入口，经成员、因果和语义边连接并在检索后回溯原事件。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与计分口径

实验在三个底座模型上评测有限条数记忆系统与全上下文基线，各配置的最终词元和计算预算并不对等。

- **协议与底座配置**：分别以 Qwen3-30B-A3B、GPT-4.1 Mini、Gemini 3.1 Flash Lite 同时执行系统特定 LLM 调用与最终回答，嵌入统一使用 BGE-M3；全上下文读全部场景，其他系统最终返回 20 条上下文，不是等 token、等计算比较。
- **检索与装包参数**：MemFuse 初始种子候选 30 条，最多 3 次改写，因果扩展 2 跳、语义 1 跳（阈值 0.8），回答期至少 2 轮、最多 5 轮；附录允许最多 3 个融合摘要（每组 10 成员）且摘要占用 20 条名额，总上限 128,000 字符。
- **生成与评审口径**：回答温度 1、输出上限 2,048 token，构造与规划上限 4,096；GPT-4.1 Mini 裁判温度 0、上限 4,096，按逐清单覆盖再逐题平均计分（非六类别等权，也不独立惩罚清单外幻觉）；错误重试 8 次、格式再试 3 次，仍不可评分则暂不发布聚合而非记零。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同底座的总体质量与 token 成本

357题逐题平均0–1；Fusion为71题。有限检索组20条、全上下文不限该条数；token为整个评测构建/推断量，不是每题费用，横杠为未报告或不适用。

| 系统 | 清单总体分 | 融合类分 | 构建token（百万） | 推断token（百万） |
|---|---|---|---|---|
| 朴素RAG | 0.3289 | 0.1823 | — | 0.76 |
| EverMemOS | 0.455 | 0.3945 | 55.3 | 12.31 |
| MemFuse | 0.4574 | 0.3308 | 29.73 | 7.1 |
| 全上下文 | 0.5223 | 0.4219 | — | — |

来源：表2，GPT-4.1 Mini部分 · [论文](https://arxiv.org/pdf/2608.18704v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 回答期检索比预构造结构贡献更大

同357题，Gemini3.1 Flash Lite，最终20条，GPT-4.1 Mini裁判；0–1逐题覆盖均值。单项删组件，不保证调用/token成本相同；无区间。

| 变体 | 总体清单分 |
|---|---|
| MemFuse | 0.4698 |
| 去回答期代理检索 | 0.3662 |
| 去检索约束 | 0.4185 |
| 去图结构 | 0.4514 |
| 去融合记忆 | 0.4618 |

来源：图4及消融段 · [论文](https://arxiv.org/pdf/2608.18704v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 证据支持的结论

MemFuse 在三底座的有限条数系统中总体点估计最高，但增益主要来自回答期迭代检索，且成本与全上下文优势均存在明显边界。

- **与全上下文及基线对比**：全上下文在 GPT 与 Gemini 条件下仍高于有限条数系统，且 GPT 条件下 MemFuse 仅领先 EverMemOS 0.0024。
- **消融归因**：Gemini 消融中去掉回答期代理检索下降 0.1036，远大于去掉融合摘要的 0.0080，提示主要收益来自迭代查证；由于删组件同时改变了计算量，不能全部归因于图结构。
- **成本边界**：Qwen 底座构建 MemFuse 需 93.27 百万 token，高于 EverMemOS 的 76.52 百万，成本优势并不普遍。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源缺口与下一步

全合成场景、同族裁判与文档口径差异限制了外部泛化与机制归因。

- **边界与混杂**：全部 357 题仅来自 6 个全合成场景，并非 357 个独立世界；来源真实性、冲突权威与因果关系均受生成器假设约束；模型核验后的 20% 修订不等于独立人工上限或逐标签一致性；裁判与一个被测底座同族，且清单覆盖分不验证每个最终主张的出处；各系统条目长度与压缩不同、提示略异，单次点估计无置信区间。
- **文本与附录冲突**：正文称最终投射为 20 个原子事件，附录 C 却让融合摘要先进入并占条目名额，实际装包需以实现核验；正文排名公式提及时间衰减，附录显式公式只列图跳衰减、RRF、路径先验及本实验为零的日期加分（不补写未列时间常数）；完整提示库及场景生成模型的精确角色配置均未全部刊出。
- **未覆盖缺口与下一步**：按场景聚类估计不确定性，在等最终 token 及等检索调用下比较各系统；通过逐事件移除检验多来源必要性，并用独立真实来源与人工出处/幻觉审查复核。
<!-- EVIDENCE:limitations:END -->
