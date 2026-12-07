# DAS-Bench／DAS-Eval：综述的证据、组织与可交付质量

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-07` · [原始来源](https://arxiv.org/abs/2608.18034)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](das-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/das-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-07` |
| **核心考察** | 评估学术综述的文献覆盖、分类体系、论断、引用、论述组织和最终呈现质量。 |
| **评测维度** | `轨迹诊断` · `文档与语料库` · `数据库与表格` · `代码与研究仓库` · `回答质量` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.18034) · [💻 代码](https://github.com/ZhikaiXu24/DAS) · [📦 数据](https://huggingface.co/datasets/ZhikaiXu24/DAS-Bench) · [📊 结构化结果 JSON](../data/results/das-bench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/7501a0a02474c5bff9be48510878ed1560ad4ca8) |
| **相关评测** | [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [GISA](gisa.md) · [MC-Search](mc-search.md) · [ClaimProbe](claimprobe.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/das-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/das-bench-light.svg" />
  <img alt="DAS-Bench / DAS-Eval 主轨道成绩对比图（BSC (1–5)）" src="../assets/charts/das-bench-light.svg" width="100%" />
</picture>

<sub>BSC (1–5) · 9 条已记录结果 · 1 个骨干模型 · 已记录最佳：3.87（DAS / Qwen3.5-397B-A17B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/das-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 35 页正文与附录 A–H，包括元数据抽取和审计、角色状态与修复、完整 16 项量表、主题／超时协议、全部消融、盲评与跨 judge 结果；目视核对表 2–4。另于 2026-09-30 核对官方仓库发布状态，未执行生成系统。

[arXiv 2608.18034v1 · 2026-08-18](https://arxiv.org/pdf/2608.18034v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DAS-Bench 固定 30 个学术综述主题（21 个 CS、9 个跨学科），要求产出完整英文综述 PDF，评测证据组织、层次论述与稿件可交付性。

- **测量对象与构造**：DAS 先将论文抽为 8 组 25 字段并经混合检索生成候选，分类规划直接读取候选而非仅看主题，每篇论文反向分配至多 3 个章节；段落规划先列主张、引用组与证据再起草，最终组装图表、BibTeX 与 LaTeX 编译成稿。
- **局部状态重开机制**：例如在“检索方法”章节先确立稀疏／稠密／混合组织后，若审核发现某段漏掉比较条件，可仅重规划该段主张与草稿而无需重检全库；语义审核在接受、直接改段、重规划段和重规划节之间选择。
- **相比既有基准**：相比连接检索、大纲与写作的 AutoSurvey／SurveyForge 以及已含全文分析的 DeepSurvey，DAS 新增可复用论文表示、显式写作状态与按缺陷范围重开的闭环，并将评价坐标扩展至分类体系、层次论述和渲染稿件；但这不证明共享数据层具普遍优势或各机制皆不可或缺。

[来源](https://arxiv.org/pdf/2608.18034v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

实验在可复现系统上统一生成主干，采用 16 项 1–5 分量表评分，但检索库与流程并未全链路对齐。

- **评测协议与控制**：可复现系统统一 Qwen3.5-397B-A17B-FP8 主干但保留各自流程与文献库（无自有检索资源者共享 DAS 的 300 候选）；闭源系统沿用原生检索与配置，不可称全链路公平控制。DAS 检索上限 1,000、分类与路由取前 300，每段最多 1 次、每节最多 2 次回看源文档，审核上限 3 轮，每段检查上限 6 次。
- **指标与裁判口径**：DAS-Eval 对 BSC（均衡学术引用质量）、TSQ（分类综合质量）、HDQ（层次论述质量）、MAR（稿件组装可靠性）各设 4 项、1–5 分等权平均（非正确率）。主 judge 同生成主干（温度 0.2），Kimi K2.6（温度 0.6）复评；引用仅依证据卡判断，缺材料记不可评而非错误，长稿 MAR 抽样页面，12 小时未产出 PDF 不获质量分（非零分）。

[来源](https://arxiv.org/pdf/2608.18034v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 相同 21 个 CS 主题上的结果

主 judge Qwen3.5，21 主题逐项平均后等权合并 16 项。DAS 与 Naive RAG 使用同 300 候选表示；AutoSurvey 保留其 530K 文献库。因此主题与主干匹配，检索资源、流程及成本未全匹配。

| 系统 | BSC（1–5） | TSQ（1–5） | HDQ（1–5） | MAR（1–5） | 总分（1–5） |
| --- | --- | --- | --- | --- | --- |
| DAS | 3.87 | 4.18 | 4.25 | 5.00 | 4.32 |
| Naive RAG | 3.67 | 4.00 | 4.11 | 4.07 | 3.96 |
| AutoSurvey | 3.81 | 3.74 | 3.69 | 3.67 | 3.73 |

事实位置：表 A16、附录 F.1，PDF 第 31 页 · [来源](https://arxiv.org/pdf/2608.18034v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 局部修复的质量／成本取舍

30 个主题，从相同审核前状态开始，模型、提示、最多三轮预算和确定性检查一致。通过率分母是受审小节，表示在预算内获得 Reviewer PASS；不是事实正确的主张比例，也不是全部成本。

| 修复策略 | 审核通过率（%） | 每综述审核修复 token（百万） | HDQ（1–5） |
| --- | --- | --- | --- |
| 仅直接改段 | 58.42 | 0.95 | 4.24 |
| 仅重规划段落 | 53.69 | 0.96 | 4.38 |
| 完整 DAS | 74.59 | 0.79 | 4.28 |

事实位置：表 4 与附录 F.3，PDF 第 9、31–32 页 · [来源](https://arxiv.org/pdf/2608.18034v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

DAS 在匹配主题上领先，但共享裁判、有损文献解析与未公开核心代码约束了结果外推。

- **边界与混杂**：4.34 与人工综述持平不代表人类可替代质量（人工样本非同输入即时写作，且评审不逐条核验全部领域事实）；三位外部评审主攻 AI／综述而非九个跨学科领域专家。两 judge 细粒度相关仅中等（全覆盖 ρ=0.507），共享生成／评分模型与共享元数据带来偏差风险；语义 Reviewer 不读源论文，确定性检查不证引文蕴含。删去候选感知分类总分反升至 4.35，且 1.49 小时对比 Naive RAG 的 0.20 小时不含离线建库成本。
- **数据层与发布核对**：DAS-2M 采集约 200 万篇，去重与解析后实为 153 万篇；预处理移除 HTML 表格、图片与末尾参考／附录、关闭公式识别并截断长文本，并非无损全文库，且月度追加不保证旧版自动替换。20 篇元数据审计中结果域仅 16/20 正确；官方仓库仍将核心方法标为待发布，需与论文代码表述区分：[发布状态](https://github.com/ZhikaiXu24/DAS)。
- **未覆盖缺口与下一步**：由领域专家逐条回源审计条件、数字与引用归属错误以替代元数据卡循环佐证；固定 300 候选、主干、总 token 与图表预算，分别报告不含 MAR 的学术分与含超时的效用，并在摊销离线抽取成本后测试版本过期、来源冲突与跨主题复用收益。

[来源](https://arxiv.org/pdf/2608.18034v1)
<!-- EVIDENCE:limitations:END -->
