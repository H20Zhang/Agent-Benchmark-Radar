# EvoBrowseComp：可再生成的双语网页搜索题与版本边界

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2026-06 · 论文 v1` · [原始来源](https://arxiv.org/html/2606.13120v1)<br>
> **Claude-Opus-4.6 + tools — English accuracy: 44.8%**；**Claude-Opus-4.6 + tools — Chinese accuracy: 36.8%**<br>
> <sub>表 2 的有工具设置，按语言分别比较；保留原版搜索预算，不与无工具或当前榜单混比。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](evobrowsecomp.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/evobrowsecomp.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-06-11†` |
| **核心考察** | 考察英语和中文智能体对持续变化网络知识的广度搜索与多步推理。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `迭代式搜索` · `实时与变化语料` · `网页与实时搜索` · `代码与研究仓库` · `回答质量` · `检索质量` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.13120) · [📦 数据](https://huggingface.co/datasets/Krystalan/EvoBrowseComp) · [📊 结构化结果 JSON](../data/results/evobrowsecomp.json) · [📚 引用 6](https://www.semanticscholar.org/paper/8124c517b2796aa05341ba452e8964cd9c5e274d) |
| **相关评测** | [MERRIN](merrin.md) · [LiveBrowseComp](livebrowsecomp.md) · [MC-Search](mc-search.md) · [DeepResearch Bench II](deepresearch-bench-ii.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/evobrowsecomp-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/evobrowsecomp-light.svg" />
  <img alt="EvoBrowseComp 主轨道成绩对比图（Accuracy）" src="../assets/charts/evobrowsecomp-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 50 条已记录结果 · 12 个骨干模型 · 已记录最佳：46.2%（直连 · Claude Opus 4.8） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/evobrowsecomp.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 v2 正文、局限和附录 A–F，包括全部生成／过滤／评判提示、人工验证、年度更新计划和推理强度对照；核对表 3、5–7。

[arXiv 2606.13120v2 · 2026-08-30](https://arxiv.org/pdf/2606.13120v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

EvoBrowseComp 将网页搜索基准的生成本身做成三代理流程，面向 9 大领域、50 个细域输出中英文各 400 题。

- **测量对象与构造**：从约 5 万个网页种子出发，由三个 DeepSeek-V3.2 代理分别负责收集与合成问答、核查证据可靠性与旧事实流行度、将问题解析为投影／交集／补集推理图并建议扩展；每题需至少 5 轮迭代与 5 条边，且最终答案依赖新事实。
- **问题形态与筛选边界**：示意题通过软件厂商、合作机构及云平台的关联与排除条件定位某次新版本发布，要求多来源线索共同约束最终实体。六个模型各答三次辅助筛选，但多数模型错误答案收敛仅是启发式，不能穷尽所有有效替代答案。
- **相比既有基准**：相比 BrowseComp／BrowseComp-ZH 的固定人工题集，EvoBrowseComp 以三代理自动生成中英文双语题；相较 LiveBrowseComp 的人工近期事实验证，它新增自动再生成坐标，但尚未证明跨年度难度稳定或长期无污染。

[来源](https://arxiv.org/pdf/2606.13120v2)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

主实验固定网页工具接口与推理额度，并采用自动化最终答案裁判。

- **评测协议与控制**：配置 Search／Visit 网页工具、128K 上下文与最多 40 次工具调用，解码采用 temperature=0.6、top-p=0.95，默认测试最大推理模式；每模型三次独立评测取平均正确率。
- **裁判与质量抽查**：GLM-5-Chat 在温度 0 下仅判最终答案是否匹配参考，不检查完整推理链；两位作者专家审核 800 个模型预测后，裁判 Spearman 相关为 0.864，不等于完全一致率。400 道题的质量抽查中 87.8% 同时通过证据正确、问题一致且无歧义、答案可推出三项，但这不同于独立解题的人类基线。

[来源](https://arxiv.org/pdf/2606.13120v2)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## v2 中选取模型的分语言、有无工具结果

每语言 400 题，三次独立评测均值；128K 上下文、40 次工具调用上限、最大推理、GLM-5-Chat 最终答案裁判。不是三次至少一次成功的比例，中英文不能合并成相同题的语言对照。

| 模型 | 英文有工具（%） | 英文无工具（%） | 中文有工具（%） | 中文无工具（%） |
| --- | --- | --- | --- | --- |
| Claude-Opus-4.8 | 46.2 | 9.0 | 38.3 | 14.0 |
| Claude-Opus-4.6 | 44.8 | 6.0 | 36.8 | 8.8 |
| DeepSeek-V3.2 | 23.0 | 6.3 | 30.5 | 10.3 |

事实位置：表 3，第 8 页；第 3.1 节，第 7 页 · [来源](https://arxiv.org/pdf/2606.13120v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 同一 DeepSeek-V4-Flash 的推理强度对照

每语言 400 题、40 次调用上限；ER 为原文报告的超出允许调用数的样本比例，不是错误率或时间超时率。原文未详述上限处强制终止与最终答案提取的全部行为；保留该限定。

| 配置 | 英文正确率（%） | 英文超调用上限比例（%） | 中文正确率（%） | 中文超调用上限比例（%） |
| --- | --- | --- | --- | --- |
| DS-V4-High | 34.5 | 38.8 | 24.8 | 54.5 |
| DS-V4-Max | 16.5 | 75.5 | 10.8 | 82.5 |

事实位置：表 5 及推理强度讨论，第 8 页 · [来源](https://arxiv.org/pdf/2606.13120v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 解读、局限与下一步

现有对照证实了网页检索在当前快照上的贡献，但仍存在跨语言对齐、版本文本不一致与更新成本等边界。

- **边界与混杂**：有工具优于无工具仅说明检索在当前快照上有效，不证明不存在参数知识、提示或生成偏好；中英文题集不保证逐题等价，不能直接用来衡量跨语言迁移。DeepSeek-V4-Flash 的 high 模式优于 max 且超限比例更低，说明同一调用上限下推理策略会改变有效探索，但不能推断所有任务越少推理越好。旧 BrowseComp 分数引自其他技术报告而非统一重跑；自动构造仍含不正确证据，参考答案可从证据推出也不保证证据本身真实。
- **版本与声明差异**：本页正文依据 8 月 30 日 v2，页首保留 v1 历史参考。v2 正文仍称无工具成绩低于 11%，但表 3 中 Claude-Opus-4.8 中文达到 14.0%，不能照搬绝对声明。引言称连续低成本更新，而第 2.4 节受限于新知识稀缺与高成本计划每年更新，且构造报告约 40,000 GPU 小时，尚非已验证的频繁运行服务；所选新鲜时间 2026-01-01 亦非所有模型的真实训练截止日。
- **未覆盖缺口与下一步**：独立人工复核参考证据与替代答案，保留时间戳与可访问快照，并在每次再生成中保留共同锚题与共同模型；在同题上评测推理强度与工具额度的二维网格，同时报告正确率、截停比例、费用与置信区间，避免把题集刷新或预算变化误作模型进步。

[来源](https://arxiv.org/pdf/2606.13120v2)
<!-- EVIDENCE:limitations:END -->
