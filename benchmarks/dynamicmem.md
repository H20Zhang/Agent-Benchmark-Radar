# DynamicMem：画像补全和个性化服务为什么不同步

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-06-22` · [原始来源](https://arxiv.org/abs/2606.22877)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dynamicmem.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dynamicmem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-06-22†` |
| **核心考察** | 从十五个月、多个应用的零散行为中推断并更新用户属性、习惯和偏好。 |
| **评测维度** | `状态更新` · `记忆驱动行动` · `用户状态与个性化` · `鲁棒性与安全` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.22877) · [💻 代码](https://github.com/wenyaxie023/DynamicMem) · [📦 数据](https://huggingface.co/datasets/xiewenya/dynamicmem) · [📊 结构化结果 JSON](../data/results/dynamicmem.json) · [📚 引用 4](https://www.semanticscholar.org/paper/3ec6edd820d52abe3b15a6f25624be0997d2d39c) |
| **相关评测** | [Mem2ActBench](mem2actbench.md) · [MemoryArena](memoryarena.md) · [R²-MobileMemory](r2-mobilememory.md) · [MemoryDojo](memorydojo.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dynamicmem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dynamicmem-light.svg" />
  <img alt="DynamicMem 主轨道成绩对比图（Habit State Completion score）" src="../assets/charts/dynamicmem-light.svg" width="100%" />
</picture>

<sub>Habit State Completion score · 10 条已记录结果 · 1 个骨干模型 · 已记录最佳：56.9（A-Mem / GPT-5-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dynamicmem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 v1 正文第 1—6 节及附录 A—K，包括构造、回答、评分和失败诊断的全部提示，并核对作者对未报告误差条的说明。采用表中数值与正文明确给出的变化量，未从曲线估算绝对分数；未审计实现或复现实验。

[arXiv2606.22877v1 (2026-06-22)](https://arxiv.org/html/2606.22877v1)

页首历史参考按原样保留；本页新读版本和实验条件不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 怎么构造任务、怎么观察记忆

DynamicMem 围绕随时间演化的用户画像，同时评测显式状态恢复与场景驱动的个性化服务。

- **测量对象与构造**：先从人物种子生成属性、习惯、偏好以及外部生活事件驱动的变化，再把状态变化转成跨应用事件链和带状态的请求/响应日志，并只保留检查点之前证据支持的字段。
- **双轨任务差异**：状态补全直接给出要恢复的状态键；个性化服务只给场景与任务，要求把记忆转成提醒、过滤或配置；五个季度检查点分别使用截至当时的日志。
- **相比既有基准**：与 LongMemEval 的长历史问答相比，DynamicMem 将状态补全与场景驱动服务并列测量，新增时间检查点和任务需求差异，用于观察“知道某事实”与“按需使用该事实”之间的距离；此处是评测坐标比较，不表示直接继承了前者的数据。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验条件与评分对象

评测在长跨度合成日志上统一固定查询与任务文本，但各记忆系统的实际检索上下文预算并不相同。

- **数据规模与标注**：覆盖 10 个 PersonaHub 人物、1,790 条事件链与 17,715 个日志事件（平均每人约 220 万词元），包含 1,824 道状态补全题与 1,810 道服务题，总计 4,994 个细粒度评分点。
- **协议与模型配置**：构造模型为 Gemini-3-Flash-preview，记忆构建与回答模型为 GPT-5-mini，嵌入为 text-embedding-3-large，评分为 GPT-5.4。
- **检索条数与预算差异**：RAG 与 HippoRAG2 取 20 条，A-Mem 取 5 条并扩展 5 个邻居，MemoryOS 与 SimpleMem 取 10 条，实际输入上下文并不等长。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 记得某个习惯，不代表会在场景中主动用上

0–100分；每字段s=0.8×Core+0.2×Detail/2，Core∈{0,1}、Detail∈{0,1,2}。同一记忆库但查询不同，不能断言检索内容相同。

跨五个检查点；总计1824个状态补全问题、1810个服务问题。表未单列习惯类别的评分字段数。

| 系统 | 习惯：状态补全分数 | 习惯：服务分数 | 偏好：服务分数 |
|---|---|---|---|
| Vanilla RAG | 53.5 | 5.3 | 65.0 |
| A-Mem | 56.9 | 7.4 | 64.4 |
| MemoryOS | 52.3 | 9.6 | 62.5 |

定位：表2、第4.3节评分规则 · [原文](https://arxiv.org/html/2606.22877v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 从 3 个月到 15 个月：两类任务的变化不同

原文明确报告的差值，不是从图中估算的绝对分数；历史长度和当前目标状态同时变化。

C1对应前3个月，C5对应15个月；每个检查点的可评分字段随状态变化。

| 系统 | 状态补全变化（分） | 服务变化（分） |
|---|---|---|
| Vanilla RAG | -4.4 | 2.8 |
| A-Mem | -8.9 | 4.9 |
| SimpleMem | -16.7 | -1.5 |

定位：第5.1节发现1：C5相对C1的报告变化 · [原文](https://arxiv.org/html/2606.22877v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 相同回答模型，检索上下文仍不等长

回答器GPT-5-mini一致，但输入预算不等；不含统一化写入成本。

每次查询实际返回的记忆上下文平均长度。

| 系统 | 状态补全上下文（千词元） | 服务上下文（千词元） |
|---|---|---|
| Vanilla RAG | 12.6 | 14.6 |
| A-Mem | 15.6 | 17.0 |
| SimpleMem | 20.8 | 20.7 |

定位：附录I：回答上下文预算 · [原文](https://arxiv.org/html/2606.22877v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## 评分核验只覆盖一个人物和四种配置

A-Mem、HippoRAG2、Oracle、RAG各189项；不能扩展为所有人物/系统的误差保证，也未验证失败原因分类器。

用户001，A-Mem、HippoRAG2、Oracle和RAG各189项。

| 范围 | 审计条目 | 不合理判定 | 一致率（%） |
|---|---|---|---|
| 用户001，四种配置 | 756 | 28 | 96.3 |

定位：附录I：人工评分核验 · [原文](https://arxiv.org/html/2606.22877v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## 哪些结论成立，哪些仍待验证

平均画像补全随历史增长下降，但服务得分并非全部平稳（如 SimpleMem 略降），结论仍受限于多项评测与归因边界。

- **边界与混杂**：稳定事实保留与最新变化替换应分开看，当前曲线与案例不能单独证明某种压缩或索引机制就是主因；金证据只标事实首次出现，后续复述也可能有效，因此引用召回下降会夸大信息缺失；理想证据只是给同一回答器正确日志的条件参考，不是硬上限。
- **失败归因口径冲突**：“93% 以上”的分析以每个系统/任务抽取 300 个非满分且有引用的案例为对象，排除了无引用失败；回答提示要求模型自行生成局部证据片段，诊断提示却将其视为全部可见证据，两者是否一致未经核验，因而无法据此证明替换回答模型无益。更新子集按图注使用最近一次出现后刚变化的事实，稳定保留子集才锚定 C1。
- **生态与统计缺口**：仅含 10 个合成人物、经可观测性筛选、无误差条且裁判核验只覆盖单用户；所有应用记录均来自合成环境，服务任务仅生成并评分提醒、筛选或配置字段，没有覆盖真实工具执行或实际服务结果。
- **未覆盖缺口与下一步**：冻结相同日志、查询与总预算，比较原始记录、摘要和显式更新状态，并按季度分开报告稳定与变化字段；保存全部检索上下文与回答引用分别人工审计充分性，再以理想证据与替换回答器做配对干预，并补入真实工具执行任务以检验旧画像的实际代价。
<!-- EVIDENCE:limitations:END -->
