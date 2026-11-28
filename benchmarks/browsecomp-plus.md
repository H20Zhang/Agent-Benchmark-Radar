# BrowseComp-Plus：用固定语料区分检索与代理能力

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-08` · [原始来源](https://arxiv.org/abs/2508.06600)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](browsecomp-plus.en.md) &nbsp;|&nbsp; [🏠 主页](../README.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/browsecomp-plus.json)
<!-- NOTE-NAV:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

正文第1–6节及附录A–H，包含证据挖掘、标注示例、排除案例、提示和API成本；未对照后续版本。

[arXiv v1 (2025-08-08)；未宣称与 ACL 2026 版本相同](https://arxiv.org/pdf/2508.06600v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

它直接继承BrowseComp问题，但把开放网页换成固定文档集并补充相关文档标注。变化是让检索器、代理和二者交互更可分离；后来ClimbMix投射又追问围绕问题构造的小语料是否过于容易。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

从 BrowseComp 的 1266 个问答对出发，o3 在知道答案的情况下寻找每条线索的来源；抓取失败或人工不能验证完整证据链的问题被移除。14 名标注者标出支持线索的原文跨度，最终留下 830 题；另用 GPT-4o 分解原问题、经 Google 搜索挖掘干扰文档，去重后语料共 100195 篇。evidence 文档支持问题线索，gold 文档直接或隐含地给出最终答案，两类 qrels 分开评估。智能体在固定语料内多轮调用检索工具，默认每次返回前 5 篇的前 512 token，再生成答案、文档引用和置信度。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

830题共享100195篇固定文档；BM25 用 Pyserini，稠密检索用 Tevatron。默认每次前5篇、每篇前512 token。主表 GPT-5/o3/gpt-oss 为高推理投入；Search-R1 使用训练时提示，其余共享工具提示。gpt-4.1 按参考答案等价判分。论文未统一给出各模型精确日期版本及绝对停止/token上限。oracle直接提供全部标准文档，Qwen3-32B 有50题上下文溢出。API费用是830题总智能体费用，不含检索基础设施。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 固定智能体、更换检索器

830 题，GPT-5 high；准确率与证据召回率为百分数，调用次数为每题平均，费用为整次实验的智能体 API 美元，不含检索基础设施。

| GPT-5 检索器 | 答案准确率 | 证据召回率 | 搜索调用次数 | 智能体 API 总成本（美元） |
|---|---|---|---|---|
| BM25 | 55.9 | 61.7 | 23.23 | 400.36 |
| Qwen3-Embedding-8B | 70.12 | 78.98 | 21.74 | 360.71 |

事实来源：表 1; 附录 H 表 8 · [论文](https://arxiv.org/pdf/2508.06600v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 读取全文的增益

830 题，均用 Qwen3-Embedding-8B；准确率为百分数，调用数为每题平均；预览仅含每篇前 512 token。

| GPT-4.1 接口 | 答案准确率 | 搜索调用次数 | 全文读取调用次数 |
|---|---|---|---|
| 仅预览 | 35.42 | 8.67 | — |
| 预览加全文读取 | 43.61 | 10.03 | 1.85 |

事实来源：表 5; 节 4.8.3 · [论文](https://arxiv.org/pdf/2508.06600v1)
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

固定同一 GPT-5 后，BM25 换成 Qwen3-Embedding-8B，使答案准确率由 55.90% 提高到 70.12%，平均搜索调用由 23.23 降到 21.74。该结果支持此语料与接口下的检索器作用；不能与实时 BrowseComp 直接排名，也不能把较少调用自动等同于更低总算力成本。全文读取实验已存在：GPT-4.1 加 get-document 后从 35.42% 提高到 43.61%，因此阅读接口应作为独立控制项。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

样本经过可抓取性、答案可验证性及人工时间筛选，不等同于原始 1266 题；42 个地图距离问题及 13 个歧义问题被排除。前 512 token 仅保证 86.5% 的题在至少一个 gold 文档中仍可见答案，不保证全部线索可见。全量标准文档条件同时改变证据选择和可见长度，不能把全部差距归因于检索排序。扩充语料中的新文档未标注，假负例会影响检索分数。下一步固定总 token／调用预算与全文接口，使用独立采样大语料并补标新证据，再交叉替换智能体与检索器。

所选成绩可直接追溯到arXiv v1，无需借未核验的ACL版本归属。论文把100195→9771311篇称约10倍，实际约97.5倍；保留精确数量。BM25原始Recall@1000在表2为13.7、表6为13.6。引用精度是文档层指标，不能写成逐主张蕴含率。
<!-- EVIDENCE:limitations:END -->

相关基准：[browsecomp](browsecomp.md) · [browsecomp-plus-cm](browsecomp-plus-cm.md)
