# MERRIN：先识别所需模态，再到网页寻找证据

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-04-15` · [原始来源](https://arxiv.org/abs/2604.13418)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](merrin.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/merrin.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-04-15†` |
| **核心考察** | 考察智能体在嘈杂网络中自主选择模态、检索多模态证据并进行多跳推理。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `迭代式搜索` · `实时与变化语料` · `多模态检索` · `可靠性与鲁棒性` · `网页与实时搜索` · `代码与研究仓库` · `多模态与 GUI` · `回答质量` · `检索质量` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2604.13418) · [💻 代码](https://github.com/HanNight/MERRIN) · [📊 结构化结果 JSON](../data/results/merrin.json) · [📚 引用 7](https://www.semanticscholar.org/paper/13ae8d5aff5aa23ecc8b704711dbfe5e3120e2ba) |
| **相关评测** | [MC-Search](mc-search.md) · [VisDocAgentBench](visdocagentbench.md) · [EvoBrowseComp](evobrowsecomp.md) · [LiveBrowseComp](livebrowsecomp.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/merrin-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/merrin-light.svg" />
  <img alt="MERRIN 主轨道成绩对比图（Accuracy mean percent）" src="../assets/charts/merrin-light.svg" width="100%" />
</picture>

<sub>Accuracy mean percent (%) · 6 条已记录结果 · 1 个骨干模型 · 已记录最佳：40.1%（Agentic Multimodal Search / Gemini 3.1 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/merrin.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：19 页全文第 1–6 节及附录 A–E，包括所有标注、人工与裁判提示及视频工具消融；未重建人工样本与 URL 聚合分母。
- **主来源版本**：[arXiv v1, 2026-04-15](https://arxiv.org/pdf/2604.13418v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相较 BrowseComp 以网页文本线索为主的检索任务，MERRIN 要求系统自行判断何时需要图像、视频或音频证据并主动去网页获取。
- **测量坐标变化**：它将“隐式模态发现”纳入开放网络搜索评测，但共享的多模态辅助工具也会混入外部模型能力、复杂化底座归因。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

MERRIN 将无显式模态提示下的跨模态网页证据发现与多跳整合设为核心测量对象。

- **测量对象与构造**：162 道人工审核问题以纯自然语言提出，不直接附带或指明目标媒体类型，但要求至少一步依赖非文本证据且存在唯一短答案（120 题新建、37 题扩展 SealQA、5 题扩展 ChartMuseum）。
- **防文本捷径筛选**：独立复核者先做纯文本 Google 检索，再在已知答案下进行最多 20 次对抗式检索以排除文本捷径，并辅以带搜索的 ChatGPT 筛难；证据覆盖文本、图片、视频／音频与表格，其中 119 题兼具多跳推理与跨模态冲突。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 4 与表 7 时，需区分三类搜索配置、共享多模态辅助解释器以及三次运行标准差的口径。

- **评测协议与辅助工具**：实验对比无搜索、模型原生搜索与 `smolagents` 多模态代理；后者结合 Serper 搜索，并通过 `Gemini-3-Flash` 驱动的 `visit_webpage` 与 `watch_video` 代读网页和 YouTube 音视频，因此纯文本模型（如 Qwen）也经外部解释器获得多模态信息。
- **裁判与方差口径**：最终答案采用 BrowseComp 式语义等价提示评判（所读设置未明示具体裁判模型，50 例人工抽查全部一致）；主结果为 162 题三次运行均值 ± 标准差，而非置信区间。
- **预算不可比边界**：各系统原生工具覆盖、上下文上限与平台超时各异，不能当作等预算或单一检索器对照。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 视频工具与完整代理

162题、三次运行；均值与跨运行标准差均以百分点表示，标准差不是置信区间。工具与搜索编排不同。

| Gemini-3.1-Pro 设置 | 准确率均值（%） | 运行标准差 |
|---|---|---|
| 原生搜索 | 29.0 | 1.1 |
| 原生搜索加视频工具 | 37.5 | 2.0 |
| 完整多模态代理 | 40.1 | 2.8 |

事实来源：表 7 · [论文](https://arxiv.org/pdf/2604.13418v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 标准证据干预仍保留显著错误

162题、三次运行；单位百分数/百分点。注入仍含实时干扰，gold-only保留处理工具，直接提示改为单次原生多模态输入；不是仅改变检索召回。

| Gemini-3.1-Pro 干预 | 准确率均值（%） | 运行标准差 |
|---|---|---|
| 注入标准URL | 43.4 | 3.8 |
| 仅标准URL | 45.5 | 2.3 |
| 直接输入标准来源 | 47.7 | 2.0 |

事实来源：表 4；节 4.3 · [论文](https://arxiv.org/pdf/2604.13418v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **多模态工具可用性是关键条件**：`Gemini-3.1-Pro` 从原生搜索（29.0%）到加视频工具（37.5%）再到完整多模态代理（40.1%），表明工具形态与编排显著左右表现。
- **金标干预仍留大量错误且非纯搜索上界**：仅给标准 URL 得 45.5%、直接输入标准多模态来源得 47.7%，说明跨模态理解本身仍有明显瓶颈；但 40.1 → 47.7 同时改变了来源、噪声、工具链与推理形式，不能严格声称 7.6 个百分点是搜索误差的数学上界；人类加时收益与过度探索分析也属观察性关联。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：20 次对抗检索不能穷尽证明不存在文本捷径，实时网页漂移与 Google 排序波动影响复现；额外 Gemini 音视频工具混入了外部模型能力，平台超时也计入产品表现；标注 URL 并非穷尽真值，低重叠不自动代表来源错误。
- **来源内部冲突**：人工评测称 50 题，但 71.4% 与 59.2% 非 1/50 整数比例；表 3 代理 40.1% 与全集一致而原生 30.9% 异于表 2 的 29.0%，人工与代理同题分母不明；URL 重叠在“实际访问”（3.5 条）与“所有遇到 URL”（63.6 条）间存在口径混用；正文一处称文本为主模态，但所列图像占比 35.9% 高于文本 31.4%。
- **未覆盖缺口与下一步**：固定快照与独立解释器下的解耦干预仍属缺口；下一步应固定时间快照、公共题集、工具解释器与预算，分别干预检索选择与多模态理解，并公开超时处理与实际访问 URL 口径。
<!-- EVIDENCE:limitations:END -->

相关基准：[mc-search](mc-search.md) · [browsecomp](browsecomp.md)
