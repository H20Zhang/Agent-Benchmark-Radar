# LitReview Arena：以专家偏好评估综述与自动裁判

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时诊断结果（历史参考）** · `2026-07-01 · 论文 v1 快照` · [原始来源](https://arxiv.org/abs/2608.21374)<br>
> **LitJudge — Spearman ρ: 0.792** (与专家 Utility 判断的相关性)<br>
> <sub>评分器与人工判断的相关性，不是研究智能体的任务得分。<em>来自此前保存的原论文结果记录，仅作历史参考；本次未重跑实验，也不声明当前最佳。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](litreview-arena.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/litreview-arena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-07-01` |
| **核心考察** | 由领域专家成对比较文献综述的覆盖、依据、结构、研究建议与总体效用。 |
| **评测维度** | `代码与研究仓库` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.21374) · [💻 代码](https://github.com/VanellopeAsher/LitReview-Arena) · [📊 结构化结果 JSON](../data/results/litreview-arena.json) · [📚 引用 0](https://www.semanticscholar.org/paper/da4028dfa1824942b1d0cc86e10ad51f1af0f8d2) |
| **相关评测** | [BrowseComp-Plus](browsecomp-plus.md) · [Bright-Pro](bright-pro.md) · [LoHoSearch](lohosearch.md) · [ClaimProbe](claimprobe.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/litreview-arena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/litreview-arena-light.svg" />
  <img alt="LitReview Arena / LitReviewBench / LitJudge 主轨道成绩对比图（Spearman ρ）" src="../assets/charts/litreview-arena-light.svg" width="100%" />
</picture>

<sub>Spearman ρ · 6 条已记录结果 · 3 个骨干模型 · 已记录最佳：0.792（LitJudge / Qwen3-235B-A22B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/litreview-arena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

21 页正文第 1–8 节、影响说明及附录 A.1–A.11 全部阅读；第 9 页图 2 流程和留出子领域雷达图另经渲染查看。未核验数据／代码，校准划分与生成配置缺口仍在。

[arXiv 2608.21374v1；PDF 页边日期 2026-07-01 与编号月份不一致，尚未厘清](https://arxiv.org/pdf/2608.21374v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相比 DeepResearch Bench 的自动报告量表与 SciArena 的一般科学任务，LitReview Arena 按综述主题匹配领域专家并分五维收集偏好，以组织结构与研究建议为核心信号校准自动裁判；偏好仍须与事实正确性并列看待。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

LitReview Arena 以领域匹配专家的匿名成对投票构建综述偏好榜单，并用检索示例与人工缺口锚点校准自动裁判。

- **测量对象与投票构造**：从 OpenAlex 2022–2025 年引用超 50 次的 3,000 余篇 AI 综述提取主题并转为统一请求；105 名具 AI 论文写作经验的研究者按领域匹配、匿名随机左右比较草稿，对文献覆盖、主张支持、组织结构、研究建议与总体效用投 A／B／平局／两者皆差并写理由（约 3,000 条五维专家判断，非 15,000 名独立专家），冻结记录后用 BT／Elo 类方法聚合。
- **自动裁判校准**：LitJudge 以 Qwen3-235B 为主干，每例检索至多 3 例结构相似对战、3 例内容相似对战及 3 条人工综述研究缺口锚点（以 MMR 兼顾相关性与多样性）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

榜单涵盖人类与 9 个系统，但生成细节、校准互斥规则与特殊平局计分存在关键限定。

- **评测协议与披露缺口**：生成提示、工具／检索配置、模型日期、停止上限、总主题与各对战分母及人工草稿形成成本未完整披露，故并非等预算代理消融。500 条 battle 用于裁判元评测／校准，虽称留出 20% AI 子领域，但 battle／主题互斥划分、去自例规则与锚点是否来自同题未清晰交代（图 2 明确将对应人工综述作为锚点输入）。
- **计分与聚合口径**：专家平局／两者皆差统一计 0.5 信用（无论裁判输出），因此“准确率”非普通四分类正确率；Spearman 为系统排行榜相关，异于逐对一致率；附录给出 Elo 初始 1,500、K=32 与平局半胜，但 BothBad 进入榜单的完整处理未明示。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 专家相对评分与生成 token 量

约3000条五维专家判断，精确各系统对战分母未给；评分是相对BT/Elo量，非百分数；token为作者实测均值但未清楚拆分输入/输出/工具，非等预算比较。

| 系统 | 每题token（千） | 结构评分D3 | 研究建议评分D4 | 总体评分D5 |
|---|---|---|---|---|
| 人类 | 未报告 | 1502.5 | 1521.5 | 1668.8 |
| GPT-5.2 | 38.096 | 1322.4 | 1272.7 | 1449.1 |
| Sonar Deep Research | 322.08 | 1262.1 | 1322.7 | 1285.9 |
| Claude Opus 4.5 | 5.49 | 1177.6 | 1099.9 | 1135.5 |

事实来源：表 1 · [论文](https://arxiv.org/pdf/2608.21374v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 校准与同例数随机 ICL 对照

500条battle校准/元评测系列，具体互斥切分未完整说明；单位为排行榜Spearman相关（−1到1），不是battle准确率。随机ICL使用相同示例数量。

| Qwen3-235B 裁判 | D2排名ρ | D3排名ρ | D4排名ρ | D5排名ρ |
|---|---|---|---|---|
| 未校准 | 0.442 | 0.467 | 0.43 | 0.467 |
| 随机少样本ICL | 0.554 | 0.583 | 0.737 | 0.634 |
| LitJudge | 0.673 | 0.649 | 0.842 | 0.792 |

事实来源：附录 A.8 表 5 · [论文](https://arxiv.org/pdf/2608.21374v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 人工与裁判一致性不能混作同一上限

所有值0–1；裁判—专家中专家中立标签无条件计0.5。专家与裁判间的精确有效配对数未给；后者是Qwen与DeepSeek-V3.2，不是人工一致性，也非Spearman。

| 维度 | 裁判—专家调整准确率 | 专家间准确率 | 裁判间准确率 |
|---|---|---|---|
| D3结构 | 0.598 | 0.639 | 0.747 |
| D4建议 | 0.62 | 0.556 | 0.739 |
| D5总体 | 0.606 | 0.861 | 0.747 |

事实来源：表 3 · [论文](https://arxiv.org/pdf/2608.21374v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

成对胜率、Elo 分值与榜单相关性属于不同量纲，解读时不可混用或按比例放大。

- **胜率与 Elo 边界**：23.0% 源自所有非人类系统对人类的 208/904 决定性对战（已排除平局），并非“最强模型胜率”。GPT-5.2 总体评分 1,449.1 对人类 1,668.8，Elo 非比率量表，不能由均值比推导“代理优于基座 60% 以上”。
- **校准信号含义**：Qwen LitJudge 将 D5 排行榜相关从 0.467 提至 0.792（同例数随机 ICL 为 0.634），支持任务匹配校准优于该随机对照，但既非 79.2% 逐例准确率，也不等同达到人类一致性。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

专家偏好不等同事实核验，且论文在胜率归属、一致率方向与指标命名上存在多处冲突。

- **边界与混杂**：偏好不替代事实与引用核查，人类综述仅是本组参考而非绝对上限，相对排名受对手、主题、投票分布与聚合方式左右。约 3,000 投票缺精确独立主题数、多人覆盖率与置信区间（107 问卷回复与 105 有效标注者未必矛盾）；校准或依赖对应人工综述，冷启动能力未证，生物试点亦缺样本量与表 7 单位。
- **文本与表格冲突**：摘要将 23% 误归为“最强系统”，正文第 4.1 节实为全部非人类 208/904 决定性对战；第 5.2 节称专家 D3／D4 一致率高于裁判，表 3 却是 0.639／0.556 对 0.747／0.739（方向相反）；第 6.2 节误称 agreement accuracy，表 5／图 2 实为 Spearman，且不宜与专家逐对一致率直接并比；PDF 页边日期 7 月 1 日与 8 月 arXiv 编号尚未对齐。
- **未覆盖缺口与下一步**：锁定主题互斥校准集、公开锚点来源与去自例规则、配平生成预算，并联合报告普通四分类逐例指标、排名 bootstrap 与人工事实审查。
<!-- EVIDENCE:limitations:END -->

相关基准：[das-bench](das-bench.md) · [deepresearch-bench](deepresearch-bench.md)
