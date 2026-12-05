# CompareDR

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-22` · [原始来源](https://arxiv.org/html/2611.29549v1)<br>
> **ChatGPT Deep Research · GPT-6 — CompareDR Total Score: 83.08** (总分与 Evidence 最高（86.09）)；**LongCat-DeepResearch · LongCat — CompareDR Total Score: 82.62** (Reasoning（82.64）与 Synthesis（78.79）最高)<br>
> <sub>表3：CompareDR 全部 40 道中英深度研究任务（9 个系统共 360 份报告、1,099 条冻结人工复核标准，使用全部题内报告对与 GPT-5.5 medium 混合裁判双向评估）的综合总分（0–100）。<em>仅含 40 道任务与 80 对人工盲评，9 套商业/开源深度研究系统的工具与成本未对齐，且换用 Gemini 2.5 Pro 裁判时系统排序相关性降至 ρ=0.400。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](comparedr.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/comparedr.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-11-22` |
| **核心考察** | 将任务级逐篇审计与基于段落关联图的成对比较及选择性证据核查结合，在 40 道中英任务、360 份报告与 80 对人工盲评上度量深度研究报告的相对优劣。 |
| **评测维度** | `相关性与召回` · `迭代式搜索` · `轨迹诊断` · `文档与语料库` · `网页与实时搜索` · `回答质量` · `检索质量` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.29549v1) · [💻 代码](https://github.com/CompareDR/CompareDR) · [📊 结构化结果 JSON](../data/results/comparedr.json) · [📚 引用 0](https://www.semanticscholar.org/paper/c8dba320ac5db0e0ae3a447b0cc9e4fea995f242) |
| **相关评测** | [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [MC-Search](mc-search.md) · [DeepResearch Bench II](deepresearch-bench-ii.md) · [DRBench Pro](drbench-pro.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/comparedr-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/comparedr-light.svg" />
  <img alt="CompareDR 主轨道成绩对比图（Total Score (0–100)）" src="../assets/charts/comparedr-light.svg" width="100%" />
</picture>

<sub>Total Score (0–100) · 13 条已记录结果 · 6 个骨干模型 · 已记录最佳：83.08（ChatGPT Deep Research · GPT-6 / GPT-6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/comparedr.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文混合评估协议 3.4、任务与标准构成表 1–2、系统主表 3、人工偏好与修订敏感度表 4–5、组件与跨裁判消融表 6–8 及 Limitations 章节，并核对官方 GitHub 仓库；未复现实验。

[arXiv:2611.29549v1](https://arxiv.org/html/2611.29549v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

CompareDR 针对深度研究报告“单篇总分无法回答哪份报告更值得信赖、差异究竟出在哪里”的痛点，将**个体任务达标度与相对比较价值（Comparative Merit）**设为联合测量对象。

- **测量对象与构造**：基准精选 40 道中英双语研究任务（中文 20、英文 20，取自 DRB-I 6 题、DRB-II 22 题、ResearchRubrics 12 题），收集 9 套深度研究系统的 360 份长篇报告，并由人工复核冻结 1,099 条评估标准——其中 776 条**逐篇标准（PT）**考核响应完整性与基础证据，323 条**成对指南（PW）**考核证据强弱、推理深度、综合洞察与可读性，另配 80 对盲评人工偏好与 119 组人工确认的可控修订样本。
- **相比既有基准**：相比仅做单篇打分的 DeepResearch Bench（RACE）或仅算知识覆盖树的 DRBench Pro，CompareDR 先为每份报告抽取段落关联的论点–支持关系图，定位两份报告的实质差异，并对关键争议主张触发 URL 查验与有界补充搜索；在 119 组可控修订检测中，完整框架的宏平均 F1 达 64.2%，远超同等覆盖逐篇评分（37.8%）与 RACE（40.8%）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评估结合 1–5 分逐篇评分（映射到 0–100）与双向互换顺序的有序成对比较（累积 logit Bradley–Terry 聚合），在统一冻结标准与裁判下运行。

- **评测协议与控制**：系统评测与元评测均以 GPT-5.5 medium 为默认裁判，每对报告双向互换顺序各评一次以抵消位置偏置；选择性核查仅向裁判返回查证结论，不单独加分。在 80 对人工盲评上，混合框架实现 86.25% 三分类一致率（69/80，Cohen's κ=0.746），高于 Direct（83.75%）、OpenRS（78.75%）与各源基准原生协议（63.75%）。
- **比较边界与裁判敏感度**：9 套商业与开源深度研究系统在搜索索引、抓取深度和单题算力上并不对齐；表 7 的 20 题跨裁判实验显示，DeepSeek-v4.1-flash 与 GPT-5.5 的系统排序完全一致（ρ=1.000），但 Gemini 2.5 Pro 仅达 ρ=0.400（逆转率 15.29%），表明裁判选择对系统排名影响显著。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3：CompareDR 全部 40 道中英任务（DRB-I 6 题、DRB-II 22 题、ResearchRubrics 12 题；9 个深度研究系统共 360 份报告、1,099 条冻结人工复核标准），使用 GPT-5.5 medium 混合裁判（逐篇审计 + 双向顺序互换的段落图成对比较 + 选择性证据核查）；指标为五维度得分及综合总分 Total（0–100）。

| 系统 / 模型 | Responsiveness | Evidence | Reasoning | Synthesis | Readability | Total |
|---|---|---|---|---|---|---|
| ChatGPT Deep Research · GPT-6 | 93.07 | 86.09 | 74.83 | 73.74 | 72.35 | 83.08 |
| LongCat-DeepResearch · LongCat | 93.59 | 83.60 | 82.64 | 78.79 | 66.61 | 82.62 |
| Kimi Researcher · Kimi K3 | 90.88 | 76.55 | 70.19 | 67.04 | 74.52 | 78.86 |
| Claude Research · Claude Opus 5 | 86.74 | 69.58 | 52.03 | 57.61 | 45.33 | 66.93 |
| MiniMax Agent · MiniMax M3 | 84.41 | 60.85 | 47.33 | 46.19 | 57.63 | 64.46 |
| GPT Researcher · GPT-5.5 | 78.86 | 59.11 | 36.35 | 46.75 | 46.30 | 58.96 |
| DuMate Deep Research | 82.92 | 50.24 | 35.08 | 37.93 | 44.05 | 56.06 |
| Gemini Deep Research · Gemini 3.7 Flash | 81.25 | 46.11 | 35.51 | 27.73 | 33.42 | 51.22 |
| Qwen Deep Research · Qwen 3.8 Max | 70.18 | 39.60 | 16.05 | 14.22 | 12.44 | 38.45 |

ChatGPT Deep Research（GPT-6）以 83.08 总分与 86.09 Evidence 居首，LongCat-DeepResearch（82.62）紧随其后并在 Reasoning（82.64）与 Synthesis（78.79）显著领先；Kimi Researcher（78.86）在 Readability（74.52）最高但推理与综合落后于 LongCat，说明高可读性并不等同于更强的研究深度。

[arXiv:2611.29549v1](https://arxiv.org/html/2611.29549v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

CompareDR 证明了“逐篇审计 + 段落图成对比较”在捕捉报告实质改进上的明显优势，但任务规模、二次方成对开销与裁判稳定性限制了直接外推。

- **边界与混杂**：仅覆盖 40 道任务与 80 对人工盲评，跨领域与长尾文体统计功效有限；可控修订实验的平局阈值在评估集上校准且各维度分布不均（Responsiveness 仅 2 例）；表 6 显示关闭选择性证据核查后 80 对盲评总体一致率仍为 86.25%（Δ=0.00），且审计发现核查模块会因网页不可访问或年份错配产生误判；成对比较随受测系统数呈 O(N²) 增长，计算成本高昂。
- **未覆盖缺口与下一步**：选择性核查只检验关键主张而非全报告逐句事实审计，也未控制各深度研究系统的搜索调用与美元成本；下一步应扩大双语与多语种任务规模、采用锚点锦标赛降低成对开销，并在多裁判集成下验证排序稳定性。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.29549v1](https://arxiv.org/html/2611.29549v1) · [Official repository](https://github.com/CompareDR/CompareDR)
