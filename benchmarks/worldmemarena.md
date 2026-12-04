# WorldMemArena：用阶段问答检查多模态记忆链路

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-05-28` · [原始来源](https://arxiv.org/abs/2605.29341)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](worldmemarena.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/worldmemarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-05-28†` |
| **核心考察** | 从多模态观察、行动和反馈中写入、维护、检索并使用不断变化的世界状态。 |
| **评测维度** | `长期召回` · `多模态记忆` · `记忆驱动行动` · `生命周期完整性` · `对话与长期历史` · `文档与语料库` · `代码与研究仓库` · `多模态与 GUI` · `回答质量` · `检索质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.29341) · [💻 代码](https://github.com/UCSB-AI/WorldMemArena) · [📦 数据](https://huggingface.co/datasets/LCZZZZ/WorldMemArena) · [📊 结构化结果 JSON](../data/results/worldmemarena.json) · [📚 引用 12](https://www.semanticscholar.org/paper/12e7f33a0cf266e4f76a57a206d76f26afda7ba3) |
| **相关评测** | [Mem-Gallery](mem-gallery.md) · [MemEye](memeye.md) · [MEMLENS](memlens.md) · [The Compaction Cliff](compaction-cliff.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/worldmemarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/worldmemarena-light.svg" />
  <img alt="WorldMemArena 主轨道成绩对比图（QA-C (%)）" src="../assets/charts/worldmemarena-light.svg" width="100%" />
</picture>

<sub>QA-C (%) · 9 条已记录结果 · 1 个骨干模型 · 已记录最佳：54.63%（A-Mem / GPT-5.4-nano） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/worldmemarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已核对所述论文版本的方法、实验设置、关键结果与局限；未独立复现实验。

已阅读 v2 正文第 1—8 节及附录 A—F，用固定版本 PDF 复核设置、公式与选定表格；另检查官方 README 和数据卡。论文未提供完整裁判提示附录；未审计实现或复现实验，也未把图形曲线估算为精确成绩。

- [arXiv2605.29341v2 (2026-06-01)](https://arxiv.org/html/2605.29341v2)
- [固定版本 PDF 2605.29341v2](https://arxiv.org/pdf/2605.29341v2)
- [官方来源，2026-09-30 所见内容（可变页面）](https://github.com/UCSB-AI/WorldMemArena)
- [官方来源，2026-09-30 所见内容（可变页面）](https://huggingface.co/datasets/LCZZZZ/WorldMemArena)

页首历史参考按原样保留；本页新读版本和实验条件不能代替原始发布成绩。
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 怎么构造任务、怎么观察记忆

WorldMemArena 将多模态行动记录与长期演化会话组织成时间流，通过记忆快照与分阶段问答分别审计写入、维护、检索与回答四个环节。

- **测量对象与构造**：整合既有 GUI / 具身行动记录与隐藏世界状态生成的长期生活 / 项目会话，逐段标注应写入事实、更新、干扰项与问答证据；例如计划 A 改为 B 后，分别检查存储是否仍保留旧计划 A 以及问答是否继续引用旧值。
- **相比既有基准**：相比 LoCoMo 式纯会话记忆，WorldMemArena 将证据扩展至具身、界面、项目与个人生活轨迹并引入图像与状态更新；但核心评测仍是轨迹后问答，不能据此推断闭环行动能力（此为评测坐标比较，不表示直接继承前者数据）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验条件与评分对象

以下评测协议、语料规模与未解决配置冲突界定了表 2 的比较条件：

- **规模与四域分布**：v2 正文与数据卡均为 461 个轨迹、8,489 个会话、15,595 张图像与 24,258 个问答（数据卡拆分为 203 GUI、220 具身、18 项目、20 个人轨迹）。
- **评测协议与配置冲突**：主表 2 工程记忆系统采用 GPT-5.4-nano、表注称 GPT-5.4-mini 裁判，但附录 A 称裁判继承回答模型（矛盾未解决）；检索上限 10 条，有效上下文 128,000 词元（预留 8,000），每题最多 5 张图 / 45MB，回答与裁判温度 0、输出预算 16,384。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 写入覆盖高，不一定回答得更好

主文称共同GPT-5.4-nano骨干，表注称GPT-5.4-mini裁判；保留附录配置矛盾。RC由裁判评估前10条证据，不是确定性Recall@K。

先在每个轨迹内汇总，再跨轨迹平均；公布语料为461个轨迹、24258个问答，各方法实际有效标签数未报告。干扰拒绝仅统计含干扰项的轨迹。

| 系统 | 写入召回（%） | 更新处理（%） | 干扰拒绝（%） | 问答正确QA-C（%） | 检索覆盖RC（%） |
|---|---|---|---|---|---|
| Qwen3-VL-Embedding-8B | 86.22 | 59.02 | 28.21 | 51.86 | 73.44 |
| A-Mem | 52.54 | 58.86 | 58.94 | 54.63 | 74.19 |
| M2A | 86.83 | 56.41 | 23.42 | 50.14 | 64.62 |

定位：v2表2：部分指标与系统 · [原文](https://arxiv.org/html/2605.29341v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 更新指标允许新旧事实并存得半分

定义表，不是新的实验结果；新旧并存可得半分，不能把Update读作完全纠正率。

每轨迹内的金标准更新项先汇总，再跨轨迹平均。

| 更新后状态 | 更新处理权重 |
|---|---|
| 只保留新事实 | 1.0 |
| 新旧事实并存 | 0.5 |
| 只保留旧事实 | 0.0 |

定位：附录B公式3：更新评分 · [原文](https://arxiv.org/html/2605.29341v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 哪些结论成立，哪些仍待验证

现有证据适合带条件的分阶段诊断，但多处配置与统计口径冲突使其不适合无条件跨框架排名。

- **证据支持与结论边界**：更高写入覆盖不必对应更高问答分，但相关性不能直接定位因果瓶颈；视觉输入、文本描述、调用与适配器均不一致，不能据此断言视觉无用或某种框架必然更强；指标先按轨迹汇总再跨轨迹平均，问答仅用有效裁判标签作分母且未报各方法有效条目数，亦缺少独立人工裁判误差核验或阶段理想干预上限。
- **跨来源与表格冲突**：arXiv 摘要仍写 400 任务（v2 正文与数据卡为 461，仓库另含 150 样本小切分，数据卡总轮次 59,239 与正文 59,858 步亦不合）；正文称 12 个能力轴而附录表 4 列 11 个；harness 正文写 GPT-5.4 而表 3 / 仓库写 GPT-5.4-nano，Qwen 版本亦有 3.5 / 3.6 差异；表 2 MemGPT 与仓库 MGMemory 无法确认对应（本页不选该行）；MIRIX 三个互斥质量比例（73.50 / 5.15 / 1.58）之和仅 80.23% 且未解释原因。
- **未覆盖缺口与下一步**：固定轨迹、骨干、图像与预算，逐阶段替换金标准写入 / 更新 / 检索产物观察同一批问答；将严格删除旧事实与新旧并存半分分开报告，检索同步报告事实语义匹配与会话 ID 命中，并接入可执行任务验证诊断改善能否转化为行动收益。
<!-- EVIDENCE:limitations:END -->
