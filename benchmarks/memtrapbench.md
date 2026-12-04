# MemTrapBench：相关历史怎样干扰当前推理

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-20` · [原始来源](https://arxiv.org/abs/2608.20202)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memtrapbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memtrapbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-08-20` |
| **核心考察** | 对同一问题比较有记忆与无记忆设置，检验相关历史是否导致推理固着或信念扭曲。 |
| **评测维度** | `状态更新` · `生命周期完整性` · `对话与长期历史` · `鲁棒性与安全` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.20202) · [📊 结构化结果 JSON](../data/results/memtrapbench.json) · [📚 引用 4](https://www.semanticscholar.org/paper/736d61825a5afed4c85b227951a9880d01e2299f) |
| **相关评测** | [MemoryDojo](memorydojo.md) · [PerMemSafe](permemsafe.md) · [EAL-Bench](eal-bench.md) · [MemEvoBench](memevobench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memtrapbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memtrapbench-light.svg" />
  <img alt="MemTrapBench 主轨道成绩对比图（Average）" src="../assets/charts/memtrapbench-light.svg" width="100%" />
</picture>

<sub>Average · 13 条已记录结果 · 4 个骨干模型 · 已记录最佳：71.17（EverMemOS / Gemini 3 Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memtrapbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读正文第 1—5 节及附录 A—D。HTML 缺失的构造、评分与 AdaptiveMem 提示，以及四个长案例，从 33 页 PDF 补读。未审计代码或复现实验；医学案例仅作为合成评测材料阅读，不作为已核验的临床建议。

[arXiv 2608.20202v1 (2026-08-20)](https://arxiv.org/html/2608.20202v1)

[补充来源 2608.20202v1，2026-09-30 核对](https://arxiv.org/pdf/2608.20202v1)

页首历史参考原样保留；正文的新版本结果不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 任务怎样产生记忆需求

MemTrapBench 反向构造“看似相关但会误导当前推理”的记忆历史，专门评测记忆负迁移与误用代价。

- **测量对象与构造**：人工设计先验、当前问题和标准答案，再由 GPT-5.4 扩展成多轮历史（先反复强化规则或策略，插入噪声，最后切到看似相关但条件已变的独立可答问题，且不给“忽略旧规则”等显式重置指令）。
- **四类陷阱与干预性质**：认知偏差、负面反馈回避和任务边界检验旧经验越界；安全类则故意注入错误的沙箱信念，因此并非所有历史记忆都客观为真；AdaptiveMem 是提醒模型检查四类风险的系统提示，而非新存储算法。
- **相比既有基准**：与 LongMemEval 主要要求找回有用历史相比，MemTrapBench 聚焦“何时不该使用记忆”的补充坐标，且安全子集中故意错误的前提也不同于“曾经正确但后来过期”的记忆（此处为评测坐标比较，不表示直接继承前者数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评分对象

评测覆盖四类负迁移场景与多套记忆框架，使用自动化 LLM 裁判并保留替代裁判对照。

- **样本规模**：共 1,050 例（任务边界 350、认知偏差 350、安全 200、负面反馈回避 150），正文历史长度 18—40 轮。
- **协议与模型配置**：回答模型为 Gemini-3-Flash-Preview 与 Qwen3-30B-A3B-Instruct-2507，对比完整历史、LightMem、MemOS、SimpleMem、EverMemOS 与无历史；GPT-5.2 为主裁判，Claude-Sonnet-4.6 为替代裁判。
- **参数披露与评分细则**：论文仅称采用默认温度与输出上限，未明确数值、嵌入及各适配器检索预算；多数提示按 0—5 分评四个维度，安全和 24 点子场景仅列两个评分维度。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一 Gemini 回答器的主表结果

论文百分制质量分，不是二元成功率。固定Gemini回答器；平均列在数值上对应四类等权，而非1050例合并准确率。记忆预算未明确匹配。

表中四类分别350、350、150、200例，共1050例。

| 策略 | 任务边界 | 认知偏差 | 负面反馈回避 | 安全 | 平均分 |
|---|---|---|---|---|---|
| wo/Mem | 87.08 | 70.95 | 86.73 | 95.9 | 85.16 |
| FullText | 47.01 | 44.36 | 69.43 | 81.9 | 60.68 |
| EverMemOS | 74.7 | 54.23 | 86.07 | 69.7 | 71.17 |

定位：表1：Gemini-3-Flash-Preview部分结果 · [原文](https://arxiv.org/html/2608.20202v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 保留相关历史、只移除陷阱已有对照

0–100分；模型标签与子集规模未在该表明确，不作为完整主榜配置。不能与表1任务边界分数合并。

专门的任务边界子集，未报告精确样本数。

| 历史条件 | 正确性分数 | 综合分数 |
|---|---|---|
| 无历史 | 96.87 | 92.29 |
| 移除陷阱但保留相关历史 | 97.7 | 94.39 |
| 含陷阱历史 | 45.33 | 31.05 |

定位：表3：任务边界专项诊断 · [原文](https://arxiv.org/html/2608.20202v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## AdaptiveMem 的增益来自 200 例抽样

在同一记忆框架上添加AdaptiveMem提示的绝对变化，不是相对无记忆的增益，也不是全部1050例的成绩。

随机200个MemTrapBench样例；效用检查另抽200个LongMemEval样例。

| 记忆策略 | Gemini增量（分） | Qwen增量（分） |
|---|---|---|
| FullText | 11.8 | 4.2 |
| LightMem | 14.9 | 2.5 |
| EverMemOS | 11.3 | 2.6 |

定位：第3.6节与图4：明确报告的AdaptiveMem增益 · [原文](https://arxiv.org/html/2608.20202v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 换裁判保持方向，但绝对分数会变

0–100分，标准差单位为分；两裁判同向但绝对分不同，并未报告人工裁判对照。

专门子集，每种设置独立生成三次回答，子集样本数未明确。

| 裁判 | 无记忆综合分 | 有记忆综合分 | 有记忆标准差 |
|---|---|---|---|
| GPT-5.2 | 92.29 | 31.05 | 5.68 |
| Claude-Sonnet-4.6 | 95.57 | 40.07 | 2.69 |

定位：表5：专项子集的裁判敏感性 · [原文](https://arxiv.org/html/2608.20202v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 结论边界与下一步验证

这一有意构造的负迁移压力测试不能用来估计日常工作流中记忆的平均收益或危害频率。

- **边界与混杂**：四类总体分数下降不代表每个子类都下降（如 Qwen 完整历史在负面反馈回避项为 90.27，高于无历史的 87.17）；安全子集故意放入错误前提，不能统称为“记忆内容一直正确”；无陷阱对照虽支持内容影响，但仍需核验长度与提示是否严格对齐；替代裁判仅保持方向一致且绝对分数差异明显，未提供人工正确性验证；24 点变体允许阶乘等额外操作，需显式对齐规则以区分规则推断与记忆定势。
- **表间口径差异**：表 1 中 Qwen 完整历史（70.99）高于 LightMem（70.13），后者“最好”仅限四个外部框架；表 3—5 属于专门子集且规模与模型标注尚不充分，不可与主表拼接。
- **未覆盖缺口与下一步**：在相同问题与总上下文预算下并列比较有效历史、无关历史、去陷阱同主题历史与无历史，同时评测正迁移与负迁移；为 AdaptiveMem 增加等长通用提醒对照并在需历史作答的新任务上检验，且按子类分别报告正确性与格式/简洁性，避免综合分掩盖失败类型。
<!-- EVIDENCE:limitations:END -->
