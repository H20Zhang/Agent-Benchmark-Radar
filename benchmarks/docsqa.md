# DocsQA

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-15` · [原始来源](https://arxiv.org/html/2612.23599v1)<br>
> **Neo4j-capable · GPT-5.6 Luna — WAC (%): 72.19%** (三套智能体 WAC 最高（配对区间与 Filesystem 71.49% / Hybrid 71.07% 均跨零，索引配置省 59.0%–60.5% 词元）)；**Dense (all-MiniLM-L6-v2) — Static Recall@10 (%): 62.94%** (产品内静态检索最高（nDCG@10 0.4044；BM25 46.60%）)<br>
> <sub>表1–2：DocsQA 全部 467 道真实开发者支持问题（四产品 4,860 篇文档、1,926 条加权要点），对比 5 款静态检索器与 3 套共享 gpt-5.6-luna 智能体配置。<em>无独立留出测试集，要点生成/回答/评审共享 gpt-5.6-luna 家族且 Neo4j 图扩展仅在 2/467 题触发。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](docsqa.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/docsqa.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-12-15` |
| **核心考察** | 关联 467 道真实 GitHub Discussions 开发者支持问答、4,860 篇四产品固定文档、601 对页面标签与 1,926 条加权回答要点，联合解耦文档召回、要点覆盖、词元成本与文档充分性。 |
| **评测维度** | `相关性与召回` · `迭代式搜索` · `文档与语料库` · `代码与研究仓库` · `回答质量` · `检索质量` · `效率与成本` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.23599v1) · [💻 代码](https://github.com/PowderXu/DocsQA) · [📦 数据](https://github.com/PowderXu/docsqa-data) · [📊 结构化结果 JSON](../data/results/docsqa.json) · [📚 引用 0](https://www.semanticscholar.org/paper/5328ca59563bcb698e9b86017e8673830d855929) |
| **相关评测** | [MC-Search](mc-search.md) · [UniCoRn](unicorn.md) · [Bright-Pro](bright-pro.md) · [Agent Retrieval Bench](agent-retrieval-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/docsqa-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/docsqa-light.svg" />
  <img alt="DocsQA 主轨道成绩对比图（WAC (%)）" src="../assets/charts/docsqa-light.svg" width="100%" />
</picture>

<sub>WAC (%) · 11 条已记录结果 · 1 个骨干模型 · 已记录最佳：72.19%（Neo4j-capable (Hybrid + conditional graph) / GPT-5.6 Luna） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/docsqa.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 5 节、局限性声明与附录 A–G（含表 1 产品内静态检索、表 2 三类智能体覆盖与词元成本、表 3 四产品数据分布、表 4 跨产品检索、表 5 配对覆盖置信区间、表 6–7 分产品明细与表 8 50 例文档充分性审计），并核验官方 GitHub 代码库与数据仓库在线可访问；未独立复现实验。

[arXiv:2612.23599v1](https://arxiv.org/html/2612.23599v1) · [Official code](https://github.com/PowderXu/DocsQA) · [Official data](https://github.com/PowderXu/docsqa-data)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

DocsQA 以**真实开发者支持场景下的文档检索、操作步骤要点覆盖与词元成本三元解耦评测**为测量对象，检验支持智能体在真实产品文档库中能否同时找回关键页面、完整覆盖回答所需的全部条件与操作步骤，并控制运行时推理词元开销。

- **真实社区问答与加权要点构造**：作者从 798 条含官方采纳答案且附文档链接的公开 GitHub Discussions 出发，经结构校验与独立参考答案规范化（要求覆盖度与反伪造分均 >0.90）保留 467 题，映射至 GitHub Docs（197 题 / 3,208 页）、Prisma（125 题 / 685 页）、Supabase（52 题 / 770 页）与 Tailwind CSS（93 题 / 197 页）共计 4,860 篇固定版本文档页（31,608 块）。历史链接经规范化补充迁移目标页并替换空目录页，形成 601 对 `question–page` 评分标签（366 题单页、101 题多页）；另由 `gpt-5.6-luna` 基于规范化参考与本地文档离线构建 1,926 条带 1–5 重要度权重的固定回答要点，沿用 [Bright-Pro](bright-pro.md) 的加权要点覆盖率（WAC，全覆盖 1 / 部分 0.5 / 缺失或错误 0）打分。此外，团队对 50 个抽样文档包开展三份独立充分性审计（表 8），检验“找回标注页面本身是否足以完整作答”。
- **相比既有基准**：相比仅提供每题 50 候选文档做片段抽取的 TechQA、纯多轮对话评测的 [MTRAG-UN](mtrag-un.md) 以及偏通用知识的 [Bright-Pro](bright-pro.md)，DocsQA 锚定真实软件产品文档快照，把**静态检索召回（表 1）**、**代理终答引用召回与要点覆盖（表 2）**、**运行时词元成本**以及**文档自身证据充分性审计（表 8）**放在同一批真实支持问题上联合观测，揭露“高要点覆盖可伴随极低标注页召回（Prisma 上 78.70% WAC vs. 14.40% 标注页召回）”与“26.0% 已标注文档包仍缺失关键配置条件”的评测盲点。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

DocsQA 在固定文档快照与固定要点清单下，分别设立 5 款静态检索器双范围对照（产品内 vs. 四产品全库，共 4,670 次排序）以及共享同一骨干模型 `gpt-5.6-luna` 的 3 套智能体配置（共 1,401 次首轮轨迹）。

- **静态与代理受控对比**：静态检索测试 `BM25`、`Dense (all-MiniLM-L6-v2)`、`Hybrid (RRF k=60)`、`Hybrid + reranker (ms-marco-MiniLM-L-6-v2)` 与 `Hybrid + native links`（文档内链两跳扩展），在主设置（产品内限定）与跨产品全库设置下返回前 10 篇独立页面。三套智能体均使用 `gpt-5.6-luna`、相同题目顺序、相同非检索工具与终答模式：`Filesystem` 仅用本地文件搜索与读取工具；`Hybrid` 使用 BM25+Dense RRF 索引检索后读页；`Neo4j-capable` 在 `Hybrid` 基础上条件开放原生内链与 KGGen 图扩展。无效轨迹（分别为 6、5、5 例）保留在 467 题分母中计零 WAC。
- **匿名联合裁判与统计检验**：`gpt-5.6-luna` 裁判（中等推理、16,384 输出预算、无截断）将三套智能体匿名并列评审并逐条标注固定要点，同时标记是否存在实质性无依据或矛盾陈述；WAC 差异采用 10,000 次问题级配对自助法计算 95% 置信区间（表 5）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：DocsQA 全部 467 道真实 GitHub Discussions 开发者支持问题（4,860 篇固定文档页、601 对规范化页面标签、1,926 条加权回答要点），三套智能体配置共享同一骨干模型 gpt-5.6-luna（每配置单次首轮运行，共 1,401 次轨迹，无效轨迹计零分保留在分母中）；报告宏平均加权要点覆盖率 WAC (%)、终答引用页 Recall@10 (%)、每题均值生成词元（Tokens，含缓存输入，不含离线建库与裁判）以及每题平均工具调用次数（附录 G）。

| 智能体配置 | WAC (%) | Recall@10 (%) | Mean Tokens | Mean Tool Calls |
|---|---|---|---|---|
| Neo4j-capable (gpt-5.6-luna) | 72.19 | 50.86 | 13,686 | 5.04 |
| Filesystem (gpt-5.6-luna) | 71.49 | 54.58 | 33,394 | 8.21 |
| Hybrid (gpt-5.6-luna) | 71.07 | 47.25 | 13,192 | 5.67 |

表 1 与表 2 共同表明**页面召回、要点覆盖与词元成本在开发者支持任务中明显解耦**：在产品内静态检索（表 1）中，`Dense`（`62.94%` Recall@10、`0.4044` nDCG@10）领先 `BM25`（`46.60%` / `0.2913`）达 `+16.34 pp`，文档内链扩展把 `Hybrid` 从 `60.45%` 小幅拉升至 `62.18%`，而 `ms-marco-MiniLM` 重排反使 `Hybrid` 暴跌 `-10.74 pp` 至 `49.71%`（四产品全库排序一致，表 4）。在智能体对比（表 2）中，三套系统的 `WAC` 紧密集中在 **71.07%–72.19%**，所有配对 95% 置信区间均跨零（`Neo4j - Filesystem = +0.70 pp [-1.35, +2.80]`、`Hybrid - Filesystem = -0.42 pp [-2.44, +1.62]`，表 5），但索引检索带来巨幅效率优势——`Hybrid`（13,192 词元）与 `Neo4j-capable`（13,686 词元）比 `Filesystem`（33,394 词元）分别节省 **60.5%** 与 **59.0%** 运行时生成词元（平均工具调用从 8.21 次降至 5.67/5.04 次），尽管 `Filesystem` 终答引用页 Recall@10 最高（`54.58%` vs. `47.25%`/`50.86%`）。同时三系统仍有 23.77%–25.05% 的回答被裁判检出实质性无依据/矛盾陈述，且在 50 例文档包三轮审计（表 8）中仅 **74.0%**（111/150 判定）被评为充分（如 Supabase `storage.remove()` 文档遗漏了必需的 DELETE 策略细节），说明“找回标注页”既不充分也非高覆盖的唯一路径。

[arXiv:2612.23599v1](https://arxiv.org/html/2612.23599v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

DocsQA 诚实拆解了开发者支持中检索、覆盖与成本的张力并附带文档充分性审计，但开发池无留出划分、同家族模型自评自测与极低图扩展触发率是显著边界。

- **边界与混杂**：467 题数据池在基准开发期曾被检视且未划分训练/验证/测试集；要点生成、智能体回答与答案评审全部共享 `gpt-5.6-luna` 单一模型家族，存在同源模型偏好偏差且缺乏人工-裁判一致性校准；每配置仅单次运行且未纳入同词元预算下的固定单轮 RAG 回答对照；`Neo4j-capable` 的图扩展在 467 题中仅实际触发 **2 次**（均在 Prisma），故无法据此归因图检索增益；词元统计包含缓存输入且不含离线建库、图入库与裁判成本，不能直接等同货币花费；50 例充分性审计高估了多页题比例且三份评审记录未经联合仲裁。
- **未覆盖缺口与下一步**：当前评测仅覆盖 4 个开源软件的静态英语文档与单一骨干模型，未测试跨版本文档漂移、代码仓库+文档联合排障及多模型跨家族裁判对比；下一步控制应建立严格留出的新产品测试集，用异构模型与专家人工验证 WAC 裁判，并加入预算对齐的静态 RAG 对照轨。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.23599v1](https://arxiv.org/html/2612.23599v1) · [GitHub](https://github.com/PowderXu/DocsQA) · [Data](https://github.com/PowderXu/docsqa-data)
