# MemoryArena：跨会话行动依赖和严格成功率

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-02-18` · [原始来源](https://arxiv.org/abs/2602.16313)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memoryarena.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memoryarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-02-18†` |
| **核心考察** | 在跨会话的智能体—环境循环中，用早期行动与反馈指导后续行动。 |
| **评测维度** | `长期召回` · `记忆驱动行动` · `用户状态与个性化` · `对话与长期历史` · `网页与实时搜索` · `代码与研究仓库` · `多模态与 GUI` · `检索质量` · `执行成功` · `轨迹质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2602.16313) · [💻 代码](https://github.com/ZexueHe/MemoryArena) · [📊 结构化结果 JSON](../data/results/memoryarena.json) · [📚 引用 111](https://www.semanticscholar.org/paper/a7729d9ef14fdbf69ed1a53a0c75a70407760ca5) |
| **相关评测** | [Mem2ActBench](mem2actbench.md) · [PAST-Bench](past-bench.md) · [R²-MobileMemory](r2-mobilememory.md) · [WorldMemArena](worldmemarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memoryarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memoryarena-light.svg" />
  <img alt="MemoryArena 主轨道成绩对比图（All-Task Avg SR）" src="../assets/charts/memoryarena-light.svg" width="100%" />
</picture>

<sub>All-Task Avg SR · 30 条已记录结果 · 6 个骨干模型 · 已记录最佳：0.2（Text-Embedding-3-Small RAG） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memoryarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读正文第 1—5 节及附录 A—C 的方法与结果，检查 PDF 提示 8—11 和案例 12—19 的相关内容。长篇数学推导未独立重证；图形曲线未数字化，未复现实验。

[arXiv 2602.16313v2 (2026-09-17)](https://arxiv.org/html/2602.16313v2)

[补充来源 2602.16313v2，2026-09-30 核对](https://arxiv.org/pdf/2602.16313v2)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

MemoryArena 将多会话记忆从静态问答推向相互依赖的连续行动任务，检验前一会话的交互轨迹能否切实支撑后续执行。

- **测量对象与构造**：每组任务开始时清空记忆，在不同会话依次执行相互依赖的子任务，保存交互轨迹并在后续会话检索续行；购物检验兼容性，旅行累积跨成员约束，搜索逐步叠加条件，形式推理复用中间推导。
- **相比既有基准**：相比 LongMemEval 的历史问答，MemoryArena 要求把前一子任务产生的经验或状态转化为后续行动，并按依赖任务组严格评分；新增的核心坐标是跨会话行动依赖而非更长上下文，但部分搜索子题仍需无历史对照验证其依赖必要性（此为评测坐标比较，不表示直接继承前者数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

以下评测协议、任务规模与预算上限界定了各域的可比条件：

- **规模与分母**：v2 包含 701 组任务、4,850 个子任务（购物 150 组、旅行 270 组、搜索 221 组、数学 40 组、物理 20 组）。
- **评测协议与步数预算**：附录 B 实际采用会话开始时检索（通用公式允许逐行动检索）；购物每件上限 20 轮、输出 4,096 tokens，旅行每人最多 30 次工具调用，形式推理输出上限 8,192 tokens、温度为 0。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一任务智能体，外部记忆有得有失

均为[0,1]比例；进度先计算每组通过子任务比例再平均；软进度进一步对各子任务满足的约束比例取平均。任务智能体均为Claude-Sonnet-4.6，记忆表示与访问方式不同，没有普遍最优者。搜索/形式推理按最终答案评分，购物/旅行要求整体输出有效。

购物150组、旅行270组、搜索221组、数学40组、物理20组；表中为四舍五入比例。

| 系统 | 购物成功率 | 购物进度 | 旅行成功率 | 旅行软进度 | 搜索成功率 | 数学成功率 | 物理成功率 |
|---|---|---|---|---|---|---|---|
| Claude-Sonnet-4.6 / Long context | 0.13 | 0.79 | 0.0 | 0.89 | 0.06 | 0.37 | 0.4 |
| Claude-Sonnet-4.6 / Text-Embedding-3-Small | 0.04 | 0.55 | 0.0 | 0.42 | 0.27 | 0.37 | 0.63 |
| Claude-Sonnet-4.6 / MemoRAG | 0.01 | 0.54 | 0.0 | 0.47 | 0.35 | 0.3 | 0.5 |

定位：v2表5、附录C.1 · [原文](https://arxiv.org/html/2602.16313v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 依赖深度增加，条件通过率下降但非零

条件约束通过率，[0,1]。到深度4仍非零。这不是无条件的整趟旅行成功率，也不能证明只有推理环节失败。

团体旅行约束，仅在前序约束正确时统计；各深度的具体样本数未给出。

| 条件 | 依赖深度0 | 依赖深度1 | 依赖深度2 | 依赖深度3 | 依赖深度4 |
|---|---|---|---|---|---|
| 长上下文记忆 | 0.48 | 0.29 | 0.21 | 0.18 | 0.15 |

定位：v2表7、附录C.3 · [原文](https://arxiv.org/html/2602.16313v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 论文已有近似理想记忆干预

长上下文任务分数及增量，采用[0,1]尺度。注入前序金标准结果和LLM整理的流程。近似理想条件同时改变证据和呈现方式，并非硬上限。

表8未明确给出干预样本数与模型名称。

| 任务 | 原始分数 | 报告的绝对增量 |
|---|---|---|
| 团体旅行 | 0.0 | 0.05 |
| 渐进搜索 | 0.06 | 0.05 |

定位：v2表8、附录C.3 · [原文](https://arxiv.org/html/2602.16313v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

外部记忆在同一任务智能体下呈现明显跨任务取舍，而端到端分数将记忆、行动与推理耦合在一起，难以直接锁定单一失败环节。

- **证据支持与结论边界**：外部记忆可改善搜索却降低购物表现，严格旅行成功率为零时仍能满足大量软约束；搜索和形式推理只检查最后一个子任务，购物和旅行要求整体输出满足条件；近似理想记忆（表 8）是有价值的诊断参照，但不能替代严格匹配干预。
- **跨表与协议混杂**：表 3 / 图注的 GPT-5.1-mini 与正文第 4.1 节的 GPT-5-mini 命名冲突（故本页选用标注清晰的 Claude-Sonnet-4.6）；表 7 深度 4 通过率为 0.15，不能复述正文“最终归零”；表 8 数学原分 0.26 与主表 0.21 不同，不可合并；公式写逐动作检索而附录 B 为逐会话检索；渐进搜索分解提示要求子题可独立回答且末轮附原题，需无历史对照验证依赖必要性。
- **未覆盖缺口与下一步**：在相同任务种子下配对无历史、原始历史、学习记忆及金标准结果加流程条件，匹配行动与检索预算以区分获取失败与使用失败；并搭配 LoCoMo 检验回忆、MemProbe 检验受控保留与更新。
<!-- EVIDENCE:limitations:END -->
