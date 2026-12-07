# BrowseComp：持续搜索难以定位的事实

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2025-04-10 · 官方首发` · [原始来源](https://openai.com/index/browsecomp/)<br>
> **OpenAI deep research — Accuracy: 51.5%**<br>
> <sub>首发官方文章的最佳模型成绩；原始 1,266 题。作者说明 deep research 的训练专门覆盖此类任务。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](browsecomp.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/browsecomp.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · ↗ 过渡 (Transition) · `2025-04†` |
| **核心考察** | 为寻找隐蔽答案持续浏览实时网页、改写查询并导航。 |
| **评测维度** | `迭代式搜索` · `实时与变化语料` · `网页与实时搜索` · `代码与研究仓库` · `回答质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2504.12516) · [💻 代码](https://github.com/openai/simple-evals) · [📊 结构化结果 JSON](../data/results/browsecomp.json) · [📚 引用 744](https://www.semanticscholar.org/paper/41d1ea36a9af136efc42f3c85516d00cc1d13458) |
| **相关评测** | [LiveBrowseComp](livebrowsecomp.md) · [LoHoSearch](lohosearch.md) · [BrowseComp-Plus](browsecomp-plus.md) · [EvoBrowseComp](evobrowsecomp.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/browsecomp-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/browsecomp-light.svg" />
  <img alt="BrowseComp 主轨道成绩对比图（Accuracy）" src="../assets/charts/browsecomp-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 36 条已记录结果 · 29 个骨干模型 · 已记录最佳：93.8%（ReAct search harness / DeepSeek-V4.1-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/browsecomp.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：全文第 1–5 节及附录 A–B 的预测与评分提示，全部表 1–3 和图 1–5。
- **主来源版本**：[arXiv v1 (2025-04-16)，与 2025-04-10 发布文章分开](https://arxiv.org/pdf/2504.12516v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相较 HotpotQA 的固定百科证据，BrowseComp 将挑战核心转向开放网页上的隐蔽事实定位与持续多轮搜索。
- **测量坐标变化**：简短答案虽然简化了自动判分，但并未冻结候选语料，也不检查逐步证据使用的可归因性；后续的 BrowseComp-Plus 专门针对这一界面缺口冻结了语料。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

BrowseComp 以开放网络环境中持续检索难定位、多约束事实的能力为核心测量对象。

- **测量对象与构造**：由人工先选定稳定事实，再逆向构造多约束难题，并通过模型、5 次简单搜索以及部分人类尝试进行难度筛选。
- **判分机制**：评分器仅判定最终短答案与参考答案的语义等价性，不核验中间搜索轨迹或证据链。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 2 与表 3 时，需固定题目总数、具体模型快照，并区分单次运行与并行投票预算。

- **评测协议与模型版本**：全集共 1,266 道题；表中模型快照依次为 `GPT-4o-2024-08-06`、`gpt-4o-search-preview-2025-03-11` 以及 `o1-2024-12-17`（medium 设置）。
- **预算与裁判披露缺口**：Deep Research 专门在相似任务上训练过，论文未公开可对齐的绝对工具或 token 预算，也未明确说明最终裁判的精确模型版本。
- **并行采样口径**：并行实验每题最多采样 64 次并按置信度选择 best-of-N，不能当作 oracle pass@N 解释。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 历史系统结果

1266 道题的参考答案等价准确率，单位百分数；模型版本见条件表，Deep Research 的绝对工具／token 预算未公开。

| 系统 | 准确率 |
|---|---|
| GPT-4o | 0.6 |
| GPT-4o browsing | 1.9 |
| o1 medium | 9.9 |
| Deep Research | 51.5 |

事实来源：表 3 · [论文](https://arxiv.org/pdf/2504.12516v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 人类尝试的不同分母

计数表；367/1255 为自报解出，317/367 为已解出子集的参考答案一致，不能把 29.2% 当作参考答案准确率。

| 结果 | 分子 | 分母 |
|---|---|---|
| 自报解出 | 367 | 1255 |
| 已解出子集内参考答案一致 | 317 | 367 |
| 尝试至少 2 小时后放弃 | 888 | 1255 |

事实来源：表 2 · [论文](https://arxiv.org/pdf/2504.12516v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **区分人类自报率与参考一致率**：29.2%（367/1,255）是人类自报解出比例，而非全体题目上的参考答案通过率；在已解出子集内与参考答案一致的为 317/367。
- **不能孤立归因于浏览工具**：表 3 中各系统的模型版本、专项训练与浏览工具同时变化，不能据此隔离出浏览工具本身的因果贡献。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：参考答案的唯一性未经穷举证明，难度筛选也依赖当时被测模型；并行投票显著放大推理资源，不等同于单次搜索能力。
- **来源内部冲突**：第 4.5 节称 14% 题目零成功，后文又提及删除 21 题前的 1,287 题中有 118 题零成功，样本版本与分母未对齐；此外精确校准误差定义与绝对浏览预算均未充分披露。
- **未覆盖缺口与下一步**：固定语料可复现性与逐步证据归因尚未覆盖；下一步应固定模型版本与搜索预算，并对完整证据轨迹做核验。
<!-- EVIDENCE:limitations:END -->

相关基准：[browsecomp-plus](browsecomp-plus.md) · [livebrowsecomp](livebrowsecomp.md)
