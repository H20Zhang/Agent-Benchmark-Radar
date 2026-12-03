# DeepResearch Bench：评估研究报告质量与引用支持

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时结果（历史参考，非最佳声明）** · `2025-06-13 · 论文 v1 快照` · [原始来源](https://arxiv.org/abs/2506.11763)<br>
> **Gemini-2.5-Pro Deep Research — RACE Overall: 48.88** (深度研究智能体 · RACE 总分)；**Perplexity Deep Research — Citation Accuracy: 90.24%** (深度研究智能体 · 引用准确率)<br>
> <sub>保留原始轨道中的指定结果，不把不同指标、子集或系统拼成一个榜首。<em>来自此前保存的原论文结果记录，仅作历史参考；本次未重跑实验，也不声明当前最佳。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](deepresearch-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/deepresearch-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · ↗ 过渡 (Transition) · `2025-06†` |
| **核心考察** | 多步网页研究、证据收集、引用质量和长篇报告生成。 |
| **评测维度** | `相关性与召回` · `文档与语料库` · `网页与实时搜索` · `代码与研究仓库` · `回答质量` · `检索质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2506.11763) · [💻 代码](https://github.com/Ayanami0730/deep_research_bench) · [📊 结构化结果 JSON](../data/results/deepresearch-bench.json) · [📚 引用 305](https://www.semanticscholar.org/paper/cca73506ab839718879a49ccce389d33907aa053) |
| **相关评测** | [BrowseComp-Plus](browsecomp-plus.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [AutoResearchBench](autoresearchbench.md) · [MC-Search](mc-search.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/deepresearch-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/deepresearch-bench-light.svg" />
  <img alt="DeepResearch Bench 主轨道成绩对比图（RACE Overall）" src="../assets/charts/deepresearch-bench-light.svg" width="100%" />
</picture>

<sub>RACE Overall · 12 条已记录结果 · 1 个骨干模型 · 已记录最佳：48.88（Deep Research / Gemini 2.5 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/deepresearch-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：正文第 1–6 节及附录 A–H，包含局限、指标公式、采集日期、工具设置和全部已提供提示；原文提示模板存在省略号。
- **主来源版本**：[arXiv v1；提交日期 2025-06-13，PDF 前页日期 2025-06-16](https://arxiv.org/pdf/2506.11763v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：与 BrowseComp 的短答案事实定位不同，DeepResearch Bench 评估长篇研究报告的组织结构、内容覆盖与引用支持。
- **互补坐标**：答中单个事实不能证明报告覆盖完整，而报告相对质量分也不能替代可验证问答正确率。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

DeepResearch Bench 将深度研究报告的相对内容质量与引用事实支持设为双轨测量对象。

- **测量对象与构造**：从 96,147 条匿名搜索聊天查询中经 `DeepSeek-V3-0324` 筛出 44,019 条研究请求并划分为 22 个领域，由专家据此编写 100 道任务（中英文各 50 道）。
- **RACE 相对评分**：清除引用格式后生成任务特定的四维权重与细化标准，由 Gemini 2.5 Pro 同时对目标报告与 Gemini Deep Research 参考报告打分，最终分数为目标加权分除以目标与参考加权分之和。
- **FACT 引用核验**：抽取并去重断言—URL 对，经 Jina Reader 获取网页并由 Gemini 2.5 Flash 判定是否支持；引用准确率按任务求平均（零引用任务记零），有效引用数为每任务受支持断言—URL 对数而非独立来源数。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

复现或解释表 1 与表 2 时，必须保留语言切分、采集时间窗、裁判选型与人工验证子集。

- **评测协议与裁判**：主评测为 100 题（中英文各 50 题）；RACE 使用 Gemini 2.5 Pro Preview，FACT 使用 Gemini 2.5 Flash，参考报告来自 2025 年 4 月的 Gemini Deep Research。
- **采集日期与预算差异**：2025 年采集区间各系统不同——OpenAI 为 4 月 1 日–5 月 8 日，Gemini 与 Grok 为 4 月 27–29 日，Perplexity 为 4 月 1–29 日；普通带搜索 LLM 在可配置时设为高搜索上下文、16,000 思考 token、最多 5 轮搜索与 36,000 输出 token（或原生上限），但这些参数不能外推为封闭商业 DRA 的等价预算。
- **人工验证分母**：人工验证覆盖 50 道中文题 × 4 系统 × 3 名专家，剔除低一致性样本后仅 37 题进入任务级相关性计算。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 报告质量、引用精度与数量

100 题；RACE 为相对质量分 ×100；引用准确率为逐任务百分比的宏平均；有效引用数为受支持断言—URL 对／任务。

| 系统 | RACE 综合分 | 引用准确率 | 每任务有效引用数 |
|---|---|---|---|
| Gemini-2.5-Pro Deep Research | 48.88 | 81.44 | 111.21 |
| OpenAI Deep Research | 46.98 | 77.96 | 40.79 |
| Perplexity Deep Research | 42.25 | 90.24 | 31.26 |

事实来源：表 1；节 3–4；附录 E · [论文](https://arxiv.org/pdf/2506.11763v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 评分方法与人工一致性

均以百分数表示；人工样本为 50 道中文题、4 个系统、每题 3 名专家。整体相关性跨 4 个系统均值计算，过滤后相关性只用 ICC≥0 的 37 题；配对分母存在下述报告疑点。

| 方法 | 配对偏好一致率 | 系统均值 Pearson | 过滤后任务平均 Pearson |
|---|---|---|---|
| 直接评分提示 | 58.89 | 98.89 | 40.3 |
| 完整 RACE | 71.33 | 99.54 | 60.24 |
| 去掉参考报告 | 66.56 | 97.46 | 57.51 |

事实来源：表 2；节 4.3；附录 F · [论文](https://arxiv.org/pdf/2506.11763v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **区分相对分与正确率**：RACE 的 48.88 是相对参考报告的质量分，而不是 48.88% 的任务正确率。
- **引用数量与精度分离**：Gemini 的每任务有效引用数（111.21）明显多于 Perplexity（31.26），但引用准确率（81.44%）低于 Perplexity（90.24%），说明信息产出量与支持精度会分离。
- **相关性指标边界**：RACE 相比直接评分提示提高了人工偏好一致率（71.33% 对 58.89%），但系统均值 Pearson 99.54 仅跨 4 个系统均值算得，不能当作逐报告准确率；任务级相关性亦排除了 13 道低一致题。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：基准仅有 100 题，人工验证限于 50 道中文题；参考报告与主裁判同属 Gemini 家族，需要外部裁判与参考敏感性检验；各商业系统的采集时间窗与内部预算并不对齐。
- **FACT 覆盖边界**：FACT 仅检查带引用的断言—URL 对，不能直接度量未引用断言的幻觉率或相对全部应有事实的召回率。
- **来源内部冲突**：附录将 50 题 × 4 系统 × 3 人写作“600 份报告”，实际为 200 份不同报告的 600 次评分；配对定义分母为 300，但表 2 中的 58.89% 并非 1/300 的整数倍；权重重复次数 T 未披露，FACT 的 100 对验证亦缺少分类别分母与完整混淆矩阵。
- **未覆盖缺口与下一步**：未引用幻觉与跨家族裁判偏差仍属缺口；下一步应固定证据、长度、日期与预算，替换参考报告与裁判，同时报告未过滤相关性与逐断言覆盖审查。
<!-- EVIDENCE:limitations:END -->

相关基准：[claimprobe](claimprobe.md) · [litreview-arena](litreview-arena.md)
