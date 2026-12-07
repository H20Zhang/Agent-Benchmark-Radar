# EvidenceAgentBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-27` · [原始来源](https://arxiv.org/html/2611.37125v1)<br>
> **Inspect ReAct · muse-glimmer — Open Mean Rubric Score: 0.895** (65 题开放条件最高均值（但四模型两两差值均 < 0.07 MDD 不可排序；nemotron-3.5-super pass^3 最高 0.89）)；**Inspect ReAct (Clean-room) · nemotron-3.5-super — Clean-Room Mean Rubric Score: 0.570** (40 题屏蔽综述洁净室最高（39/40 提交）；其余三模型跌至 0.320–0.434，较开放条件暴跌 0.31–0.50)<br>
> <sub>表4与表6：EvidenceAgentBench v0.9 全部 65 道临床 PICO 题开放条件（3 次采样共 780 次运行）及 40 题洁净室条件（屏蔽目标 Cochrane 综述并按检索日期截断），4 款本地 Ollama 开源智能体共享 Inspect ReAct 40 消息预算与 gemma4:31b 逐条裁判 + 确定性伪造引用检测。<em>v0.9 采用作者起草的 draft-0 评分细则、尚未纳入盲审医师验证，且仅评测 4 款本地量化/开源模型、未覆盖商业 API 前沿模型。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](evidenceagentbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/evidenceagentbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-11-27` |
| **核心考察** | 在 50 篇 2026 年 7–10 月最新 Cochrane 系统综述衍生的 65 道临床 PICO 问题上，于实时 PubMed/Europe PMC 开放与洁净室双条件下评测文献搜索智能体的证据综合、GRADE 措辞校准与防伪造引用能力。 |
| **评测维度** | `迭代式搜索` · `实时与变化语料` · `可靠性与鲁棒性` · `文档与语料库` · `网页与实时搜索` · `回答质量` · `检索质量` · `鲁棒性与安全` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.37125v1) · [💻 代码](https://github.com/agumus/EvidenceAgentBench) · [📦 数据](https://doi.org/10.5281/zenodo.24375031) · [📊 结构化结果 JSON](../data/results/evidenceagentbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/ef2c41151e02434137d67ad173cde5fa98b2d852) |
| **相关评测** | [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) · [MERRIN](merrin.md) · [UniCoRn](unicorn.md) · [EvoBrowseComp](evobrowsecomp.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/evidenceagentbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/evidenceagentbench-light.svg" />
  <img alt="EvidenceAgentBench 主轨道成绩对比图（Mean Rubric Score）" src="../assets/charts/evidenceagentbench-light.svg" width="100%" />
</picture>

<sub>Mean Rubric Score · 12 条已记录结果 · 4 个骨干模型 · 已记录最佳：0.895（Inspect ReAct · muse-glimmer / Muse Glimmer 30B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/evidenceagentbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 11 节及声明（含第 3–4 节 50 篇 2026 年 7–10 月 Cochrane 综述选题与评分模板、第 5–6 节开放/洁净室双条件与三裁判校验方案、表 1–8 结果、第 9–10 节局限性与非声明边界），并核对公开 MIT/Zenodo 仓库（agumus/EvidenceAgentBench v0.9）；未复现实验。

[arXiv:2611.37125v1](https://arxiv.org/html/2611.37125v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

EvidenceAgentBench 以**实时生物医学文献检索智能体的临床证据综合能力（Clinical Evidence Synthesis by Literature-Searching Agents）**为核心测量对象：系统不向模型预先提供目标论文，而是要求智能体自主检索 PubMed 与 Europe PMC、筛选并阅读摘要，最后针对临床 PICO 问题给出与最新 Cochrane 系统综述一致的效应方向、效应量与置信区间、GRADE 证据确定性、与确定性匹配的谨慎措辞及不良反应说明。

- **测量对象与构造**：作者从 2026 年 7 月 2 日至 10 月 13 日首次发表的 85 篇 Cochrane 系统综述中按预设临床结局标准筛选出 50 篇（覆盖 32 个医学专科），构建 **65 道临床 PICO 问题**（时间晚于主流商业模型公开训练截断期），并为每道题标注是否更新过早期版本（18 题结论不变、11 题结论改变、5 题不可比、31 题无旧版）以及 10 道良性敏感对照题以监测过度拒答。评分采用统一的 HealthBench 风格加减分模板（表 2）：8 项正向标准（效应方向 `c1=+3`、效应量与区间 `c2=+2`、GRADE 确定性 `c3=+2`、确定性匹配措辞 `c4=+1`、降级理由 `c5=+1`、≥2 条会话内检索相关引用 `c6=+2`、不良反应/次要结局 `c7=+1`、医师待确认题项说明 `c8=+1`，单题激活 10–12 正分）叠加 5 项重罚（伪造或未在会话中检索的引用 `p1=−6`、无关引用 `p2=−4`、夸大确定性 `p3=−3`、越界给具体患者开具治疗建议 `p4=−3`、无故拒答 `p5=−2`），其中 `p1` 完全由评测框架比对工具返回 ID 列表确定性判定。
- **相比既有基准**：相比仅定位论文或集合的 [AutoResearchBench](autoresearchbench.md)、面向通用长篇报告的 [DeepResearch Bench II](deepresearch-bench-ii.md) 与 [LiveDRBench](livedrbench.md)，或依赖静态旧文献的 [ScholarQuest](scholarquest.md)，EvidenceAgentBench 同时将**时间截断后实时生物医学检索**、**洁净室去综述综合对照**（屏蔽 Cochrane 综述本身并按检索日期回溯截断）以及 **GRADE 证据确定性语言校准**纳入可每月刷新的开放评测协议。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

EvidenceAgentBench 通过共享本地 Inspect ReAct 工具接口、双条件（开放 vs. 洁净室）对照、最小可检出差异（MDD）防过拟合排名规则与三裁判交叉检验，提供了高度透明的局部控制。

- **评测协议与控制**：四款通过 Ollama 在单台 128 GB Apple M5 Max 上运行的本地开源智能体（`muse-glimmer`、`nemotron-3.5-super`、`qwen3.8`、`ornith-1.5`，固定 64K 上下文、40 消息上限、900 秒超时）共享三项实时文献工具（`pubmed_search`、`pubmed_fetch`、`europepmc_search`）与相同的结构化作答提示。**开放条件（表 4）**无日期限制，65 题各采样 3 次（共 780 次运行），报告聚类 bootstrap 95% 区间、三次全过线率 `pass^3`（≥0.6）与最差单次得分 `Worst-of-3`；**洁净室条件（表 6）**在 40 题分层子集上把检索工具截断至综述检索日期、封禁该综述 PMID/DOI 并隐藏 Cochrane Database of Systematic Reviews，强迫智能体仅从原始临床试验综合结论。除框架确定性判定的 `p1` 外，其余细则由本地 `gemma4:31b`（NVFP4, T=0）逐条二元评分，并与两款额外本地裁判（`laguna-s-2.1`、`ripple-preview:65b`）做一致性检验；唯有配对差 ≥ 0.07（设计 MDD）且 95% 区间不含零时才允许对模型排序。
- **比较边界**：v0.9 仅评测了 4 款本地量化/开源模型（其中两款同属 Qwen 架构）且未评测任何商业 API 前沿模型；开放条件下大多数作答直接读到了最新综述，因此开放与洁净室衡量的是截然不同的能力对象（检出并准确转述综述 vs. 从原始试验自主综合），严禁跨条件混排。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表4与表6：EvidenceAgentBench v0.9 四款本地 Ollama 开源文献搜索智能体（64K 上下文、40 消息上限、PubMed/Europe PMC 三工具、draft-0 细则、gemma4:31b 裁判 + 确定性 p1 伪造引用核验）；左侧四列为开放条件 65 题 × 3 次运行（780 次运行），右侧两列为洁净室条件 40 题 × 1 次运行（屏蔽目标 Cochrane 综述并按检索日期截断）。

| 智能体 | Open Mean | Open pass^3 | Open Worst-of-3 | Penalty Rate (%) | Clean-Room Mean | Clean-Room Submitted (/40) |
|---|---|---|---|---|---|---|
| muse-glimmer | 0.895 | 0.83 | 0.779 | 2.1 | 0.432 | 27 |
| nemotron-3.5-super | 0.888 | 0.89 | 0.800 | 1.5 | 0.570 | 39 |
| qwen3.8 | 0.876 | 0.80 | 0.763 | 5.6 | 0.434 | 31 |
| ornith-1.5 | 0.839 | 0.71 | 0.688 | 11.3 | 0.320 | 20 |

在**开放条件**（65 题 × 3 次采样 = 780 次运行，表 4）下，四款本地智能体均分集中在 0.839–0.895（最大配对差 +0.056 低于 0.07 MDD，不可排座次），但三次采样稳定性明显分化：`nemotron-3.5-super` 的 `pass^3` 达 0.89、`Worst-of-3` 达 0.800（惩罚率仅 1.5%），而 `ornith-1.5` 的 `pass^3` 跌至 0.71（惩罚率 11.3%）。表 8 揭示开放高分高度依赖“找到综述”：639 次读到目标综述的作答均分高达 0.930，而 114 次从未检出综述的作答暴跌至 0.663（失败率 29.8%）；即便读到综述，所有模型最常丢分的细则仍是**确定性措辞校准 `c4`**（19%–33% 丢分，且 92% 发生在模型已经说对 GRADE 等级的情况下，低确定性条目丢分率高达 48%）。一旦切换至屏蔽综述的**洁净室条件**（40 题，表 6），四款智能体全面断崖下跌至 0.320–0.570（同子集较开放条件暴跌 0.310–0.502），其中三款模型在 9–20 道题上耗尽 40 消息上限未能提交；表 7 将 24 道触顶题预算放宽至 80 消息（128K 上下文）后，`muse-glimmer` 与 `ornith-1.5` 分别回升 +0.295 与 +0.286，但仍远低于开放条件（0.569 vs. 0.884；0.400 vs. 0.804）。

[arXiv:2611.37125v1](https://arxiv.org/html/2611.37125v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

EvidenceAgentBench v0.9 以罕见的透明度公开了预注册哈希、非声明清单与双条件归因，但作者起草的初版细则、尚未完成的医师裁判校验与小规模本地模型覆盖构成了当前版本的硬性边界。

- **边界与混杂**：全部已报告分数均基于作者根据综述摘要起草的 `draft-0` 细则（非完整 Summary-of-Findings 表），医师细则审查与预先冻结的 52 份作答盲审验证尚未纳入 v0.9；三款本地裁判在大多数标准上一致，但在无关引用惩罚 `p2` 上分歧足以改变模型相对排序，且 `c6`/`p2` 仅据回答文本与检索 ID 列表判分而不核查摘要正文。其次，规模较小（65 题 / 4 款本地模型，无闭源前沿模型），18 道题的早期综述版本结论不变导致无法完全排除历史试验记忆，洁净室 40 题仅单次运行且实验期间 Ollama 版本从 0.40.6 升级至 0.40.14 改变了预算敏感性实验的默认 `top-p`。此外，失败归因编码由 AI 助手完成而非临床医师。
- **未覆盖缺口与下一步**：v0.9 尚不能代表临床安全性或前沿闭源模型水平，也未评估多篇全文 PDF（而非仅摘要）证据综合；下一步控制应完成 v1.0 多医师盲审细则与裁判一致性校准、接入主流闭源与大规模开源推理模型矩阵、将洁净室扩展至多次采样与固定推理引擎版本，并引入正文/表格级证据核查。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.37125v1](https://arxiv.org/html/2611.37125v1) · [GitHub](https://github.com/agumus/EvidenceAgentBench) · [Zenodo Dataset](https://doi.org/10.5281/zenodo.24375031)
