# DeepResearch Bench II

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-01-13` · [原始来源](https://arxiv.org/html/2601.08536v1)<br>
> **OpenAI-GPT-o3 Deep Research — DRB-II Total Score: 45.40%** (全部 8 个原论文系统总分与 InfoRecall（39.98%）最高)；**Gemini-3-Pro Deep Research — DRB-II Total Score: 44.60%** (总分第二且 Presentation（91.85%）最高；Gemini-2.5-Pro 以 51.91% 居 Analysis 首位)<br>
> <sub>表3：DeepResearch Bench II 全部 132 道中英双语任务（22 领域，9,430 条专家复核细粒度二元细则），由 Gemini-2.5-Pro 按每批 50 条三值打分（1/0/-1，封禁源文章记 -1）；覆盖原论文 8 个深度研究系统。<em>官方排行榜现已迁至严格纯文本 GPT-5.5 裁判并暂剔除第 112、114 题（剩余 130 题），不可与首版 Gemini-2.5-Pro 分数直接对比；仅靠提示词封禁源文章仍存在 0.24%–13.20% 泄露率，且各商业系统检索预算未对齐。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](deepresearch-bench-ii.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/deepresearch-bench-ii.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-01-13` |
| **核心考察** | 基于 132 篇 CC 许可专家综述文章构建 9,430 条细粒度二元评分细则，从信息召回、深度分析与呈现质量三维度评估中英双语深度研究智能体（DRA）的长篇调查报告。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `迭代式搜索` · `文档与语料库` · `网页与实时搜索` · `回答质量` · `检索质量` · `鲁棒性与安全` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2601.08536v3) · [💻 代码](https://github.com/imlrz/DeepResearch-Bench-II) · [📦 数据](https://huggingface.co/datasets/muset-ai/DeepResearch-Bench-II-Dataset) · [🏆 榜单](https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard) · [📊 结构化结果 JSON](../data/results/deepresearch-bench-ii.json) · [📚 引用 44](https://www.semanticscholar.org/paper/5b22355ffe8731534d50270d6df3a1fac4fda00e) |
| **相关评测** | [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [Bright-Pro](bright-pro.md) · [MC-Search](mc-search.md) · [MERRIN](merrin.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/deepresearch-bench-ii-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/deepresearch-bench-ii-light.svg" />
  <img alt="DeepResearch Bench II 主轨道成绩对比图（DRB-II Total Score (%)）" src="../assets/charts/deepresearch-bench-ii-light.svg" width="100%" />
</picture>

<sub>DRB-II Total Score (%) · 34 条已记录结果 · 4 个骨干模型 · 已记录最佳：68.85%（Infini-AI DeepResearch (2026-12-09 update) / Infini-AI DeepResearch） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/deepresearch-bench-ii.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 132 题四阶段专家细则构造流程、三值评分协议、表 3 主评测结果、表 4 裁判人工一致性、表 10 源文章泄露审计及附录许可清单，并核对官方 GitHub 代码仓库、Hugging Face 数据集与 `2026-12-03` 实时排行榜 CSV（GPT-5.5 现行榜与 Gemini-2.5 历史榜）；未复现实验。

[arXiv:2601.08536v3](https://arxiv.org/html/2601.08536v3) · [official-leaderboard-2026-12-03](https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

DeepResearch Bench II 以**基于专家综述细粒度原子细则的深度研究报告诊断（Fine-Grained Rubric-Based Deep Research Report Evaluation）**为核心测量对象，旨在克服既有研究报告评测中“粗粒度量表主观性强”与“纯 LLM 生成标准脱离真实专家洞察”的双重瓶颈。

- **测量对象与构造**：基准围绕 132 篇 CC 许可（129 篇 CC-BY-4.0、2 篇 CC-BY-NC-4.0、1 篇 CC0）的人类专家深度调查文章逆向生成 132 道双语任务（中英文各 66 题、覆盖 22 个领域），经“专家文章筛选→LLM 拆解核心要点→自动化结构核验→超过 400 小时领域专家人工精修与去重”四阶段流水线，产出 9,430 条可核查原子二元细则（题均约 71 条：Information Recall 52.902 条、Analysis 12.773 条、Presentation 5.652 条）。
- **相比既有基准**：相比前代 [DeepResearch Bench](deepresearch-bench.md)（DRB-I）依赖动态生成的 RACE 相对质量分与 Gemini 参考报告，DRB-II 改为固定、可逐条核查的绝对二元细则并通过 `blocked` 列表惩罚直接抄袭源文章的捷径；相比仅评短答案检索的 BrowseComp 系列，DRB-II 显式拆分事实召回、分析综合与版式呈现三层能力，使各维短板可直接定位。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

DRB-II 的公开评估脚本（`run_evaluation.py`、`aggregate_scores.py`）对每份报告按每批 50 条细则调用裁判执行三值判定（`1` 满足、`0` 不满足、`-1` 通过引用被封禁源文章获取信息，任务总分按满足数减去被惩罚项计算并跨任务宏平均），但**必须严格区分原论文 Gemini-2.5-Pro 轨道与现行官方 GPT-5.5 纯文本轨道**。

- **评测协议与裁判迁移**：原论文 v1/v3 在全部 132 题上使用 Gemini-2.5-Pro 裁判（10 份报告人工抽检准确率 91.75%、F1 89.57%，高于 GPT-5 的 88.36%/78.28% 与 Gemini-2.5-Flash 的 89.45%/79.79%）。2026 年 8–10 月，官方维护者完成 738 条人工匹配校验（GPT-5.5 三值准确率 91.19%、κ=0.7993、Pearson r=0.9587，优于 Gemini 3.1 Pro Preview 的 91.06%/κ=0.7896/r=0.8689 与 Claude Opus 4.8 的 83.33%/κ=0.6479），遂将实时榜单迁至严格纯文本 GPT-5.5 裁判（忽略 DOCX 内嵌图片、剔除纯 PDF 报告），同时暂时排除有问题的第 112、114 题，仅在剩余 130 题上计分。
- **比较边界**：各商业与自研深度研究系统的外部搜索引擎、网页抓取深度、工具轮次与推理成本预算均未对齐；此外，在现行 GPT-5.5 官方榜上，10 个新提交系统有效题数为 130，而 4 个早期基线因纯 PDF 报告被剔除仅含 125–129 题，跨裁判与跨分母的分数严禁混排。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3：DeepResearch Bench II 全部 132 道中英双语任务（中英文各 66 题、22 领域、9,430 条细粒度二元细则），由 Gemini-2.5-Pro 按每批 50 条三值打分（1/0/-1，封禁源文章记 -1）；原论文 v1 与 v3 表 3 逐字一致，同时保留在官方历史排行榜中。

| 系统 | InfoRecall (%) | Analysis (%) | Presentation (%) | TotalScore (%) |
|---|---|---|---|---|
| OpenAI-GPT-o3 Deep Research | 39.98 | 49.85 | 89.16 | 45.40 |
| Gemini-3-Pro Deep Research | 39.09 | 48.94 | 91.85 | 44.60 |
| Gemini-2.5-Pro Deep Research | 34.91 | 51.91 | 90.24 | 41.98 |
| Doubao Deep Research | 34.83 | 49.43 | 83.51 | 40.99 |
| Qwen3-Max Deep Research | 34.18 | 48.04 | 74.59 | 39.25 |
| Grok Deep Search | 33.52 | 42.50 | 91.42 | 39.23 |
| Perplexity Research | 33.05 | 44.47 | 79.34 | 38.58 |
| Tongyi Deep Research | 22.95 | 35.89 | 86.13 | 29.89 |

原论文首版 8 个系统中，最强者 OpenAI-GPT-o3 Deep Research 总分仅 45.40%，在信息召回（39.98%）与深度分析（49.85%）上仍满足不足半数专家细则；各系统在版式呈现（74.59%–91.85%）上普遍高分，但在事实覆盖与深度推演上存在显著缺口。在独立维护的 `2026-12-03` 现行官方 GPT-5.5 纯文本排行榜（130 有效题，详见结构化结果 JSON 主轨道）上，新一代专精深度研究系统已大幅跃升：TerseMind DeepResearch 达 68.77%（InfoRecall 65.71% / Analysis 74.33% / Presentation 90.63%）、Infini-AI DeepResearch 67.24%、Xiaoyi DeepResearch 7.0 66.29%、DuMate-DeepResearch 63.29%，而同裁判复评的早期系统 GPT-o3 DR 为 43.12%（129 题）、Gemini 3 Pro DR 为 41.52%（127 题），反映两代系统在信息召回与分析深度上的实质进步（但不可将 GPT-5.5 轨道分数与上表 Gemini-2.5-Pro 分数直接相减）。

[arXiv:2601.08536v3](https://arxiv.org/html/2601.08536v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

DeepResearch Bench II 建立了目前最具细粒度可验证性的长篇深度研究报告评测标准之一，但源文章泄露风险、单裁判迁移与开放网页漂移仍是解释分数的关键边界。

- **边界与混杂**：仅依赖系统提示词要求代理避开原始综述文章并不足以彻底阻断泄露——原文表 10 显示 8 个系统的封禁源命中率在 0.24%–13.20% 之间（均值 3.64%，其中 Qwen3-Max 高达 13.20%），且若代理在未显式标注引用的情况下间接复述源文，三值惩罚无法完全捕获；现行 GPT-5.5 文本裁判主动忽略图表与纯 PDF 报告，削弱了对多模态可视化呈现的测量；此外，全自动批处理仍依赖单一商业裁判 API 且任务规模限于 132 题，在实时网页演进中难以实现跨年度零漂移复现。
- **未覆盖缺口与下一步**：当前尚未联合记录端到端搜索次数、时延与美元成本，也未纳入多轮交互澄清或按受众自适应调整的报告场景；下一步控制应在协议层引入离线网页代理过滤（而非仅靠提示词封禁）、同步公开开源/跨家族多裁判一致性审计，并强制要求提交系统附带有效题数分母与搜索成本元数据。
<!-- EVIDENCE:limitations:END -->

[arXiv:2601.08536v3](https://arxiv.org/html/2601.08536v3) · [GitHub](https://github.com/imlrz/DeepResearch-Bench-II) · [Hugging Face Dataset](https://huggingface.co/datasets/muset-ai/DeepResearch-Bench-II-Dataset) · [Leaderboard](https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard)
