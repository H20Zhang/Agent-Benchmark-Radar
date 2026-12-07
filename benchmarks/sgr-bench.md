# SGR-Bench：专业数据门户中的检索状态与结构化答案

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2026-05 · 论文 v1` · [原始来源](https://arxiv.org/html/2605.22219v1)<br>
> **GPT-5.5 / CLI agent — Overall Item-F1: 66.18%**；**GPT-5.5 / CLI agent — Overall Row-F1: 43.37%**<br>
> <sub>表 2/3、100 个任务中的最佳配置；Item-F1 与整行正确性的 Row-F1 分开保留。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](sgr-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/sgr-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-05†` |
| **核心考察** | 在证据受站点筛选、层级、范围或视图状态控制时完成搜索。 |
| **评测维度** | `相关性与召回` · `迭代式搜索` · `网页与实时搜索` · `回答质量` · `检索质量` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.22219) · [📦 数据](https://huggingface.co/datasets/PKUAIWeb/SGR-BENCH) · [📊 结构化结果 JSON](../data/results/sgr-bench.json) · [📚 引用 2](https://www.semanticscholar.org/paper/3f6def10f5444e66469fd5cd5d81800344096e53) |
| **相关评测** | [MERRIN](merrin.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [DeepResearch Bench II](deepresearch-bench-ii.md) · [LiveBrowseComp](livebrowsecomp.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/sgr-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/sgr-bench-light.svg" />
  <img alt="SGR-Bench 主轨道成绩对比图（Item-F1）" src="../assets/charts/sgr-bench-light.svg" width="100%" />
</picture>

<sub>Item-F1 (%) · 22 条已记录结果 · 8 个骨干模型 · 已记录最佳：66.18%（直连 · GPT-5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/sgr-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

- **核对范围**：正文第 1–5 节与附录 A–K，包括评分公式、工具约束、6 个案例、全部错误分析与输出行数分析；核对表 3，参考文献不作为实验内容。
- **主来源版本**：[arXiv 2605.22219v1 · 2026-05-21](https://arxiv.org/pdf/2605.22219v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

SGR-Bench 将专业数据门户上的检索状态配置与行级结构化表格提取设为联合测量对象。

- **测量对象与构造**：100 个任务来自 50 个底层问题的两种配对表述（一版明确部分检索约束，一版仅说明目标），共享目标网站、参考答案与规定列序的表格格式；6 类来源覆盖 12 个公开数据生态。
- **站点筛选与基线依赖**：站点从 Wikipedia 外链池筛选，由 Qwen-Plus 辅助排序、ChatGPT-5.2 Pro 辅助拟题，再经人工解题、状态操作必要性与捷径核查，并保留基线只能部分推进的题目（因此分布依赖构造时基线）；典型失败如将 `medical OR doctor` 改为 `medical bills OR doctors`，返回看似可分析却属于错误人群的数据。
- **相比既有基准**：编辑比较下，BrowseComp 侧重发现答案证据，SGR-Bench 进一步要求把专业站点配置到正确的筛选、层级与范围以提取规定行表；相较通用网页操作任务，其终点仍是信息提取而非任意站点写操作。

[来源](https://arxiv.org/pdf/2605.22219v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

解释 SGR-Bench 分数时，需保持工具约束、CLI 差异与三项结构化指标各自的分母和语义。

- **评测协议与控制**：8 个 CLI 系统限定使用 Serper 搜索、网页读取与 PDF 读取；每题独立会话、medium effort、最长 6,000 秒、连续 3,000 秒无进展判停滞，且不共享题间上下文；商业产品另经人工网页界面测试，不属于同等工具配置。
- **规范化与指标定义**：评分前按人工规则做别名、日期与单位规范化（不补缺值、不改错事实），随后确定性计算 Item-F1（字段级）、Row-F1（完整行级）与 P.O.A.（共有行两两顺序，少于两行记零）。
- **汇总口径**：总分为任务宏平均而非题目二元通过率；重复运行次数与方差未完整报告。

[来源](https://arxiv.org/pdf/2605.22219v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 全量任务上的选取 CLI 系统结果

100 个任务表述的宏平均，包含 50 个配对问题；同类外部检索工具及每题 6,000 秒上限，但 CLI／模型不同；这些是系统分数，不是严格相同控制器下的模型排名。

| 系统 | Item-F1（%） | Row-F1（%） | P.O.A.（%） |
| --- | --- | --- | --- |
| GPT-5.5 / Codex CLI | 66.18 | 43.37 | 90.40 |
| GLM-5.1 / Claude Code | 65.64 | 33.32 | 87.25 |
| Claude Opus 4.7 / Claude Code | 61.38 | 38.51 | 81.31 |

事实位置：表 3，第 18 页；表 2，第 8 页；附录 C，第 16–17 页 · [来源](https://arxiv.org/pdf/2605.22219v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 审核失败中的选取首要原因

分母为 156 条可分析失败轨迹，不是全部 100 题或所有系统；来自八 CLI 模型 × 22 个对齐任务槽位，共 176 次，另 20 次被审核为正确；每次仅一个首要标签。表中选取三类，其余三类未列出。

| 原因 | 失败次数 | 失败占比（%） |
| --- | --- | --- |
| 检索范围漂移 | 58 | 37.2 |
| 判定条件不匹配 | 43 | 27.6 |
| 最终答案拼装 | 16 | 10.3 |

事实位置：附录 G–H、表 4，第 20–21 页 · [来源](https://arxiv.org/pdf/2605.22219v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

- **核心结论与边界**：Item-F1 显著高于 Row-F1（如 GPT-5.5 为 66.18% 对 43.37%），说明结构化答案的跨字段约束绑定值得单测，但仅凭 F1 差值不能因果证明状态控制是唯一瓶颈。
- **局限与混杂**：人工审核覆盖 22 个槽位 × 8 模型共 176 条轨迹（其中 156 条失败），每条仅标注最早不可恢复原因，且不含商业产品或漏洞库来源；稳定公开站点选择、辅助构题、小规模以及未公开完整批处理设施与轨迹集均限制外推与复现。
- **控制差异与来源冲突**：GPT-5.5 使用 Codex CLI 而其余模型使用 Claude Code；原文称“明确提示会显著降低难度”过强（表 2 中部分模型目标式表述分数反而更高且无显著性检验）；附录图 5 学术样本标 62 而表 5 标 64，图 7 行数分组与邻近正文不符（本文不采用）。
- **未覆盖缺口与下一步**：网页与结构化 API 的同数据对照以及配对统计检验仍属缺口；下一步应固定页面快照与模型，分阶段提供正确站点、检索状态与完整证据，在 50 个题对上做配对检验并同步报告字段、整行、顺序、耗时与调用量。

[来源](https://arxiv.org/pdf/2605.22219v1)
<!-- EVIDENCE:limitations:END -->
