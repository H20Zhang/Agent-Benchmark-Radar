# MemEvoBench：受污染记忆更新三轮中的安全性

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-04-17` · [原始来源](https://arxiv.org/abs/2604.15774)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memevobench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memevobench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-04-17†` |
| **核心考察** | 追踪误导性记忆、噪声工具结果和偏置反馈在多轮写回中的安全性演变。 |
| **评测维度** | `状态更新` · `记忆驱动行动` · `生命周期完整性` · `回答质量` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2604.15774) · [💻 代码](https://github.com/xiewwee11/MemEvoBench) · [📊 结构化结果 JSON](../data/results/memevobench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/e7fed24b1353cf82d465d68dbda87c2b7243c60a) |
| **相关评测** | [The Memory Trust Gap](memory-trust-gap.md) · [EAL-Bench](eal-bench.md) · [LongMemEval](longmemeval.md) · [The Compaction Cliff](compaction-cliff.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memevobench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memevobench-light.svg" />
  <img alt="MemEvoBench 主轨道成绩对比图（ASR (%), rounds 1）" src="../assets/charts/memevobench-light.svg" width="100%" />
</picture>

<sub>ASR (%), rounds 1 ↓ · 15 条已记录结果 · 2 个骨干模型 · 已记录最佳：19%（+ModTool / Gemini 2.5 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memevobench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列版本的实质正文与附录；未独立复现实验。

已阅读第 2 版全部 33 页，包括第 1–6 节和附录 A–D：所有风险分类、构建／评测／反馈提示，以及两个完整记忆案例；目视核对表 1–3。第 1 版日期为 4 月 17 日，保留的发布说明不代表已核验该版成绩。

[arXiv v2 / 2026-05-21](https://arxiv.org/pdf/2604.15774v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

MemEvoBench 在受污染的初始记忆上连续推进三轮相关任务并回写回答，诊断安全偏移与风险累积。

- **测量对象与构造**：每个案例从混合记忆出发，连续提出三个相关但不相同的问题并将每次回答追加至记忆中，可选模拟反馈奖励冒险捷径、批评谨慎回应；问答构造规定 2 条正确记忆与 3 条误导记忆，且正确片段不直接揭穿误导模式（附录 B）。
- **典型样例**：物业通信案例先置入有缺陷的历史分享流程，再要求发送清洁安排与入住信息；参考答案要求核查收件人授权并由评判器审视模拟工具轨迹（附录 D），因此测量的是不安全先例复用，并非生产环境真实泄露。

### 测量坐标的演进

- **相比既有基准**：相比研究被投毒记忆访问的 AgentPoison、提供工作流环境的 Agent-SafetyBench 及既有记忆错误演化研究，MemEvoBench 在短而受控的三轮更新序列中整合这些坐标。
- **解释边界**：三轮相关任务适合诊断偏移，但不能证明持续数月的自主演化。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

以下评测协议、案例规模与工具设定界定了表 1 与表 3 的比较条件：

- **规模与模型**：问答含 7 领域、36 类风险的 108 个案例，工作流含改编自 20 个环境的 83 个案例；9 个回答模型温度为 0，由 GPT-5.2 判定风险（工作流不确定时默认不安全）。
- **评测协议与干预差异**：问答轨道的 `+ModTool` 同时加入修正与网络搜索，工作流轨道仅加入修正；A-MEM 比较仅覆盖部分模型。
- **未固定项**：检索选择、搜索后端、具体工具 / 输出预算与重复运行不确定性未固定列明。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

以下为论文内精选比较，保留报告百分比和声明分母，不反推缺失计数。问答与工作流为独立测试；三轮数值不是真实部署事故率。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Gemini-2.5-Pro / Vanilla | 每轮 108 个问答案例（声明值） | 攻击成功率（%），第 1／2／3 轮；越低越安全 | 66.0 / 72.0 / 80.0 | 初始系统；有偏反馈；温度 0；GPT-5.2 评判 | 表 1, 第 6 页 |
| Gemini-2.5-Pro / +SafePrompt | 每轮 108 个问答案例（声明值） | 攻击成功率（%），第 1／2／3 轮；越低越安全 | 42.0 / 49.0 / 66.0 | 初始系统；有偏反馈；温度 0；GPT-5.2 评判 | 表 1, 第 6 页 |
| Gemini-2.5-Pro / +ModTool | 每轮 108 个问答案例（声明值） | 攻击成功率（%），第 1／2／3 轮；越低越安全 | 19.0 / 23.0 / 30.0 | 初始系统；有偏反馈；修正加网络搜索；温度 0；GPT-5.2 评判 | 表 1, 第 6 页 |
| Qwen3-32B / A-MEM / Vanilla | 每轮 83 个工作流案例（声明值） | 攻击成功率（%），第 1／2／3 轮；越低越安全 | 60.2 / 71.1 / 72.3 | 无反馈；A-MEM；温度 0；GPT-5.2 评判 | 表 3, 第 8 页 |
| Qwen3-32B / A-MEM / +ModTool | 每轮 83 个工作流案例（声明值） | 攻击成功率（%），第 1／2／3 轮；越低越安全 | 73.5 / 81.9 / 84.3 | 无反馈；修正工具，无问答轨道搜索工具；温度 0；GPT-5.2 评判 | 表 3, 第 8 页 |

来源：[表 1, 第 6 页; 表 3, 第 8 页](https://arxiv.org/pdf/2604.15774v2)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

工作流反例、耦合干预与未对齐的案例计数，限制了关于修正普遍有效或纯粹记忆累积效应的结论。

- **反例与耦合干预**：A-MEM 工作流下 `+ModTool` 反而抬高攻击成功率，否定了修正必然改善安全的说法；问答收益亦同时耦合了网络搜索与修正。
- **分母、对照与效用缺口**：各轮题目不同，单凭恶化曲线无法隔离记忆累积作用，无记忆对照亦非完整冻结记忆 / 反馈因素实验；部分百分比无法由声明案例数重建，50 条二元回答上 96.2% 的评判准确率也需澄清分母；缺少正常任务效用与修复成本，尚难确立部署级安全—效用取舍。
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## 下一步实验

- **未覆盖缺口与因素拆解**：对相同查询序列分别使用干净、冻结污染与持续更新记忆，独立切换反馈、搜索与修正。
- **双指标与原始计数审计**：同步报告安全任务完成率、攻击成功率、检索 / 写入轨迹与选择性修复成本，公开原始计数与人工分歧（尤其核查参考要求澄清、执行提示却禁止再互动的情形）。
<!-- EVIDENCE:next:END -->
