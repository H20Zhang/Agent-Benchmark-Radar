# LiveBrowseComp：近期长尾事实与搜索依赖诊断

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2026-05 · 论文 v1` · [原始来源](https://arxiv.org/html/2605.28721v1)<br>
> **GPT-5.4 / search-augmented agent — LiveBrowseComp avg@4: 43.2%**<br>
> <sub>表 3/5 的 LiveBrowseComp 平均正确率最佳；avg@4 不是四次中任选一次成功的 pass@4。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](livebrowsecomp.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/livebrowsecomp.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-05-27†` |
| **核心考察** | 考察智能体能否检索近期、低显著性的网络事实，而非只验证模型已有知识。 |
| **评测维度** | `相关性与召回` · `迭代式搜索` · `实时与变化语料` · `网页与实时搜索` · `代码与研究仓库` · `多模态与 GUI` · `回答质量` · `检索质量` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.28721) · [📦 数据](https://huggingface.co/datasets/Forival/LiveBrowseComp) · [📊 结构化结果 JSON](../data/results/livebrowsecomp.json) · [📚 引用 10](https://www.semanticscholar.org/paper/53fe805d0553478978e6d1cfc71ca904258b27bc) |
| **相关评测** | [LoHoSearch](lohosearch.md) · [BrowseComp](browsecomp.md) · [MERRIN](merrin.md) · [EvoBrowseComp](evobrowsecomp.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/livebrowsecomp-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/livebrowsecomp-light.svg" />
  <img alt="LiveBrowseComp 主轨道成绩对比图（avg@4）" src="../assets/charts/livebrowsecomp-light.svg" width="100%" />
</picture>

<sub>avg@4 (%) · 6 条已记录结果 · 6 个骨干模型 · 已记录最佳：43.2%（直连 · GPT-5.4） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/livebrowsecomp.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

- **核对范围**：正文第 1–6 节及附录 A–G，涵盖三项诊断、过滤阈值、判分提示、运行与闭卷配置、人工审核和分领域结果；核对表 3 与图 7。
- **主来源版本**：[arXiv 2605.28721v1 · 2026-05-27](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

LiveBrowseComp 将近期长尾事实上的真实搜索依赖性——以及参数知识与证据发现的分离诊断——设为核心测量对象。

- **测量对象与构造**：335 道人工编写的短答案题取材自新闻、影视、游戏、漏洞、体育与地震六类更新源，要求至少一条不可由较早信息替代的关键线索来自构造前 90 天内，并剔除易直搜题、答案不稳定题以及 3 名解题者任一在 30 分钟内解出的题目；拟题者记录完整证据链，再由独立评审检查正确性、唯一性、难度与时间依赖。
- **搜索依赖诊断**：论文在旧基准上额外执行禁用工具（闭卷）、屏蔽答案证据与查询线索来源追踪三类诊断；需注意闭卷答对只证明当次无需检索，不等同于训练集泄露证明。
- **相比既有基准**：编辑比较下，BrowseComp 是直接参照，LiveBrowseComp 通过近期长尾事实与闭卷／屏蔽证据诊断试图区分已有知识与新证据发现（例如结合近期短片与制作公司特征定位唯一片名）；这与 LoHoSearch 的大候选空间结构难度互补，近期本身既不自动更难也不代表永久无污染。

[来源](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

复现或解释表 1 与表 3 时，需严格区分主实时搜索协议与旧语料屏蔽证据先导实验。

- **评测协议与主框架**：主搜索采用 RedSearcher 风格框架，Serper 每次返回最多 10 条、Jina 目标化读取网页并允许辅助工具；`temperature = 0.7`、`top-p = 0.9`、256K 上下文、250 步上限，不做历史摘要压缩，超限强制输出最终答案。每题 4 次独立采样，`avg@4` 为平均正确率，`pass@4` 为四次至少一次正确率。
- **答案裁判边界**：GPT-OSS 裁判比较最终短答案与参考（允许别名与表面形式变化），不评估完整推理或引用质量，且精确裁判规模未披露。
- **证据屏蔽先导实验**：改用 `Qwen3-8B-Embedding` 索引（基于 BrowseComp-Plus 语料），移除 `evidence`/`gold` 文档，仅保留无关与困难负例并禁用外部互联网访问。

[来源](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同一论文中的搜索增强平均正确率

各题四次采样；LiveBrowseComp 为全部 335 题，BrowseComp 对照不是同题干预；两列均保留表 3 的 avg@4 标签。最多 250 步／256K 上下文，GPT-OSS 判分，实际辅助工具存在上述未配平。

| 模型 | BrowseComp avg@4（%） | LiveBrowseComp avg@4（%） |
| --- | --- | --- |
| GPT 5.4 | 72.1 | 43.2 |
| GLM 5.1 | 68.0 | 33.9 |
| DeepSeek v3.2 | 51.4 | 37.6 |

事实位置：表 3，第 9 页；附录 B–C，第 17–18 页 · [来源](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 旧题库中屏蔽支持证据的先导实验

BrowseComp-Plus 的文档索引干预，四次至少一次成功；原文未明确本实验精确题数，不能用 335 作分母。只保留无关和困难负例，不代表一般搜索失败情形；与上一表的 avg@4 不可混用。

| 模型 | 闭卷 pass@4（%） | 屏蔽证据 pass@4（%） |
| --- | --- | --- |
| MiniMax M2.5 | 44.5 | 8.0 |
| Kimi-K2.6 | 25.5 | 2.3 |

事实位置：表 1，第 4 页；附录 C.2，第 18–19 页 · [来源](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

- **核心结论与边界**：近期题确实压低了所测模型的闭卷得分，但无法保证未来模型永远不认识；跨基准分数下滑同时混杂了领域（约一半来自影视娱乐）、题型与工具差异，相近的人类解题率（图 6 为 60/200 与 62/200 观测）仅作参考而非随机化因果证明；屏蔽证据后掉分（如 MiniMax M2.5 从 44.5% 降至 8.0%）也可能源于困难负例误导或拒答失效，不能推论检索无价值。
- **局限与来源冲突**：正文称工具统一，但附录 C 显示 Python、Google Scholar 与 Maps 随模型而异，闭卷推理开关与输出预算也未配平；图 7 标 `avg@4` 却复用部分旧 `pass@4` 数值并出现两个 2.0%（与“全部低于 2%”矛盾）；附录 B 提示要求结构化 yes/no 但解析说明按首字符 A/B 判分；证据屏蔽实验精确题数未披露且在 BrowseComp-Plus 索引而非实时网页上进行；90 天仅是启发式窗口而非精确训练截止日。
- **未覆盖缺口与下一步**：固定网页快照下的同题四态对照与跨期锚题校准仍属缺口；下一步应留存每题事实日期、来源与快照，统一真实工具、推理预算与评分代码，在同题的支持、无证据、无关与对抗负例四种环境下解耦事实发现、证据消费与拒答，并用锚题和共同模型校准跨期更新难度。

[来源](https://arxiv.org/pdf/2605.28721v1)
<!-- EVIDENCE:limitations:END -->
