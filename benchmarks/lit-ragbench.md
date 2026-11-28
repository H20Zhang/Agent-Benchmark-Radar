# LIT-RAGBench：给定证据后检验阅读与拒答

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-10-22` · [原始来源](https://arxiv.org/abs/2603.06198)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](lit-ragbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/lit-ragbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2025-10-22†` |
| **核心考察** | 在已给定检索上下文时，考察生成器的逻辑、整合、表格、推理与拒答能力。 |
| **评测维度** | `推理密集检索` · `数据库与表格` · `代码与研究仓库` · `确定性指标` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2603.06198) · [💻 代码](https://github.com/Koki-Itai/LIT-RAGBench) · [📦 数据](https://huggingface.co/datasets/neoai-inc/LIT-RAGBench) · [📊 结构化结果 JSON](../data/results/lit-ragbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/27b75e7545e0addc766dd10464b1350846f4188d) |
| **相关评测** | [Bright-Pro](bright-pro.md) · [LoHoSearch](lohosearch.md) · [MC-Search](mc-search.md) · [GISA](gisa.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lit-ragbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lit-ragbench-light.svg" />
  <img alt="LIT-RAGBench 主轨道成绩对比图（Abstention accuracy）" src="../assets/charts/lit-ragbench-light.svg" width="100%" />
</picture>

<sub>Abstention accuracy · 5 条已记录结果 · 3 个骨干模型 · 已记录最佳：0.967（直连 · Claude Sonnet 4） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/lit-ragbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：全文第 1–7 节、全部结果与局限；该 PDF 无独立附录，提示另置于代码库（本次未核验）；图 3 与表 2 经图像核对。
- **主来源版本**：[arXiv 2603.06198v1，2026-03-06；PDF 标注 LREC 2026](https://arxiv.org/pdf/2603.06198v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：LIT-RAGBench 与 RGB 同属受控证据使用评测，但借助虚构实体、逻辑、表格与证据删除变体强化了对阅读器推理和弃答边界的诊断。
- **测量坐标变化**：它刻意移除检索器以隔离阅读器错误，因此适合诊断上下文消费能力，但不能为端到端搜索系统整体排名。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

LIT-RAGBench 将固定上下文下的生成器证据消费、组合推理与弃答校准设为核心测量对象。

- **测量对象与构造**：由 3 名日语母语作者设计虚构公司、产品与人物场景，经 GPT-5 辅助并由 2 人独立复核；54 道主任务涵盖整合、推理、逻辑与表格（其中 42 题组合两种能力、12 题单能力）。
- **弃答变体与双语构造**：删除标准证据衍生 54 道证据不足题，再各添 3 道矛盾证据题与 3 道不完整分块题，每语言共 114 题；英文版由 GPT-5 翻译并按摘要所述人工整理。
- **输入条件**：每题直接提供打乱顺序的相关与干扰块（至少 8 块、每块约 512 token），要求模型仅依据文档作答并在证据不足时弃答。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 2 与表 3 时，需固定裁判版本、解码参数、类别重叠规则以及不可直接反推的总体聚合口径。

- **评测协议与模型快照**：由 `GPT-4.1-2025-04-14` 依据语义一致性做 0/1 判分（未报告本数据上的人工裁判一致率）；所选快照为 `GPT-5-2025-08-07`、`o4-mini-2025-04-16` 与 `Claude-Sonnet-4-2025-05-14`。
- **解码与分母规则**：可配置模型设温度 0、`top_p = 1`，推理模型使用最大生成长度；类别标签允许重叠（组合题计入两个类别），`Main` 为四主类别均值，弃答分母 60 题，过度弃答在 54 道可答主任务上计算。
- **汇总边界**：论文总体聚合公式与图 3 数值不完全一致，本文优先保留可定位的类别分数。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 弃答正确与过度弃答的取舍

均为0–1；Main是54道主任务所属四类别的均值，类别重叠；弃答分母60题，过度弃答分母54题，GPT-4.1裁判。

| 英语模型 | Main均值 | 弃答正确率 | 过度弃答率 |
|---|---|---|---|
| Claude-Sonnet-4 | 0.65 | 0.967 | 0.37 |
| o4-mini | 0.839 | 0.9 | 0.074 |
| GPT-5 | 0.828 | 0.933 | 0.093 |

事实来源：表 2–3 · [论文](https://arxiv.org/pdf/2603.06198v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 同一模型的语言差异

0–1；每语言114题，推理与表格仅各自重叠子集，过度弃答为54题；英文是同场景翻译，不是独立抽样基准。

| Claude-Sonnet-4 语言 | 推理正确率 | 表格正确率 | 过度弃答率 |
|---|---|---|---|
| 日语 | 0.783 | 0.677 | 0.148 |
| 英语 | 0.565 | 0.516 | 0.37 |

事实来源：表 2–3 · [论文](https://arxiv.org/pdf/2603.06198v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **正确弃答必须与过度弃答代价同看**：`Claude-Sonnet-4` 英语弃答正确率高达 0.967，但在 54 道可答主任务上过度弃答率达 0.370、拉低 Main 均值至 0.650；相比之下 `o4-mini` 弃答 0.900、过度弃答仅 0.074、Main 达 0.839，说明谨慎性与可用性会分离。
- **跨语言表现差异显著**：同一 `Claude-Sonnet-4` 在日语与英语翻译场景上的过度弃答率分别为 0.148 与 0.370；基准未评测检索排序、工具选择或自主多轮搜索，Agentic RAG 仅是未来方向而非已测能力。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：题量小且分布不均衡，54 道不足证据题源自同一批主场景而非 114 个独立场景；虚构实体虽降低记忆依赖，但未消除语言或合成风格偏差；多能力重叠阻碍单因子归因，且单次打乱文档顺序不足以证明位置偏差已消除。
- **来源内部冲突**：第 5.2 节定义总体为五类别等权均值，但表 2 中 GPT-5 日语五项均值约 0.862 而非图 3 的 0.872；第 5.3 节称 Qwen Thinking 为 0.821（实为表 2 日语 Main 均值），而图 3 给出日语 0.840／英语 0.859；弃答细分 34.6%／1.9%／1.9% 并非 114 道唯一题的占比；矛盾与不完整分块每语言各仅 3 题，无法支撑稳健能力外推。
- **未覆盖缺口与下一步**：可复算聚合公式、人工裁判审核与真实检索对接仍属缺口；下一步应公开完整聚合规则，开展文档顺序多种子重复与人工裁判抽查，扩充矛盾与不完整分块样本，并在相同检索输出下对比生成器。
<!-- EVIDENCE:limitations:END -->

相关基准：[rgb](rgb.md) · [t2-ragbench](t2-ragbench.md)
