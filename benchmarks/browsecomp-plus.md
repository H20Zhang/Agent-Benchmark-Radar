# BrowseComp-Plus：用固定语料区分检索与代理能力

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-08` · [原始来源](https://arxiv.org/abs/2508.06600)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](browsecomp-plus.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/browsecomp-plus.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · ↗ 过渡 (Transition) · `2025-08†` |
| **核心考察** | 在固定语料上进行深度研究，并分析检索贡献和答案准确率。 |
| **评测维度** | `相关性与召回` · `实时与变化语料` · `文档与语料库` · `网页与实时搜索` · `代码与研究仓库` · `回答质量` · `检索质量` · `确定性指标` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2508.06600) · [💻 代码](https://github.com/texttron/BrowseComp-Plus) · [📊 结构化结果 JSON](../data/results/browsecomp-plus.json) · [📚 引用 267](https://www.semanticscholar.org/paper/a1b1590452727b80805cf9c90d4a181856267794) |
| **相关评测** | [MERRIN](merrin.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) · [BrowseComp](browsecomp.md) · [EvoBrowseComp](evobrowsecomp.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/browsecomp-plus-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/browsecomp-plus-light.svg" />
  <img alt="BrowseComp-Plus 主轨道成绩对比图（Accuracy）" src="../assets/charts/browsecomp-plus-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 30 条已记录结果 · 15 个骨干模型 · 已记录最佳：95.66%（Sangfor multi-agent scaffold (Hybrid BM25 + Qwen3-Embed-8B) / DeepSeek-V4.1-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/browsecomp-plus.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：正文第 1–6 节及附录 A–H，包括证据挖掘、标注示例、排除案例、提示与 API 成本；未对照后续会议版本。
- **主来源版本**：[arXiv v1 (2025-08-08)；未宣称与 ACL 2026 版本相同](https://arxiv.org/pdf/2508.06600v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：BrowseComp-Plus 直接复用 BrowseComp 问题，但把开放动态网页替换为固定文档语料，并补齐文档级相关性标注。
- **测量坐标变化**：这一冻结接口使检索器、推理代理及二者交互更易拆解；后续 ClimbMix 投射则进一步检验围绕问题构造的小语料是否过于容易。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

BrowseComp-Plus 将固定语料上的多轮检索器与研究代理交互表现设为核心测量对象。

- **测量对象与构造**：从 1,266 道 BrowseComp 问答出发，由 o3 在已知答案下反寻各线索来源，剔除抓取失败或人工无法核验完整证据链的题目，经 14 名标注者标注原文支撑跨度后保留 830 题。
- **固定语料与双层 qrels**：用 GPT-4o 分解问题并通过 Google 挖掘难负例，去重构建 100,195 篇固定语料；将支撑线索的 `evidence` 文档与直接或隐含给出答案的 `gold` 文档分开评估。
- **代理交互界面**：智能体在固定语料内多轮调用检索工具（默认每次返回前 5 篇的前 512 token），最终输出答案、文档引用与置信度。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 1、表 4 与表 5 时，需保持检索工具实现、阅读截断接口以及成本口径的边界。

- **评测协议与检索器**：830 题共享 100,195 篇文档，BM25 使用 Pyserini、稠密检索使用 Tevatron，默认每次返回前 5 篇各前 512 token；主表中 GPT-5、o3 与 gpt-oss 使用高推理投入，Search-R1 沿用训练提示，其余共享工具提示，由 `gpt-4.1` 判定参考答案等价。
- **未明示控制项**：论文未统一披露全部模型的精确日期快照及绝对停止／token 上限。
- **Oracle 与费用口径**：oracle 直接提供全部标准文档（其中 Qwen3-32B 有 50 题上下文溢出）；API 费用统计的是 830 题智能体总账单，不含检索基础设施成本。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 固定智能体、更换检索器

830 题，GPT-5 high；准确率与证据召回率为百分数，调用次数为每题平均，费用为整次实验的智能体 API 美元，不含检索基础设施。

| GPT-5 检索器 | 答案准确率 | 证据召回率 | 搜索调用次数 | 智能体 API 总成本（美元） |
|---|---|---|---|---|
| BM25 | 55.9 | 61.7 | 23.23 | 400.36 |
| Qwen3-Embedding-8B | 70.12 | 78.98 | 21.74 | 360.71 |

事实来源：表 1；附录 H 表 8 · [论文](https://arxiv.org/pdf/2508.06600v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 读取全文的增益

830 题，均用 Qwen3-Embedding-8B；准确率为百分数，调用数为每题平均；预览仅含每篇前 512 token。

| GPT-4.1 接口 | 答案准确率 | 搜索调用次数 | 全文读取调用次数 |
|---|---|---|---|
| 仅预览 | 35.42 | 8.67 | — |
| 预览加全文读取 | 43.61 | 10.03 | 1.85 |

事实来源：表 5；节 4.8.3 · [论文](https://arxiv.org/pdf/2508.06600v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 增加推理投入也增加搜索

830 题，固定 Qwen3-Embedding-8B；准确率与召回率为百分数，搜索次数为每题平均；不是等搜索预算比较。

| gpt-oss-20B 推理投入 | 答案准确率 | 证据召回率 | 搜索调用次数 |
|---|---|---|---|
| 低 | 13.37 | 17.37 | 1.87 |
| 高 | 34.58 | 49.29 | 23.87 |

事实来源：表 4 · [论文](https://arxiv.org/pdf/2508.06600v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **固定代理下检索器贡献清晰**：固定 GPT-5 high 时，将 BM25 换为 `Qwen3-Embedding-8B` 使答案准确率由 55.90% 提至 70.12%、平均搜索调用由 23.23 降至 21.74；该增益限于本固定语料与接口，不能直接与实时 BrowseComp 混排，也不能将更少调用自动等同于更低总算力。
- **阅读接口与推理预算均是独立混杂项**：为 GPT-4.1 增加 `get-document` 全文读取后准确率从 35.42% 升至 43.61%，而提高 `gpt-oss-20B` 推理档位同时把搜索调用从 1.87 次放大至 23.87 次，说明工具接口与搜索预算必须显式控制。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：经可抓取性、证据可验证性与人工时长筛选后，830 题已不等同于原始 1,266 题（排除 42 道地图距离题与 13 道歧义题）；前 512 token 截断仅保证 86.5% 的题在至少一篇 gold 文档内保留答案，不保证全部线索可见；oracle 同时改变证据选择与可见长度，扩充语料中的未标文档也可能引入假负例。
- **来源内部差异**：正文第 4.8.4 节将 100,195 增至 9,771,311 篇称作“约 10 倍”，实际约 97.5 倍（本文保留精确文档数）；BM25 原始 `Recall@1000` 在表 2 为 13.7、在表 6 为 13.6；引用精度属于文档层指标且缺少零引用处理公式，不能写作逐主张蕴含率。
- **未覆盖缺口与下一步**：独立采样的大规模背景语料与等总预算交互实验仍属缺口；下一步应固定总 token、调用预算与全文读取接口，在独立采样大语料上补标新证据并交叉替换智能体与检索器。
<!-- EVIDENCE:limitations:END -->

相关基准：[browsecomp](browsecomp.md) · [browsecomp-plus-cm](browsecomp-plus-cm.md)
