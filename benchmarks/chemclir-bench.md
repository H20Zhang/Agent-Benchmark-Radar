# ChemCLIR-Bench：区分化学专利的同语与跨语检索

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-19` · [原始来源](https://arxiv.org/abs/2609.23231)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](chemclir-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/chemclir-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-09-19` |
| **核心考察** | 在化学专利中，按查询与目标语言、原生或翻译查询及排名深度，诊断跨语言检索。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.23231) · [💻 代码](https://github.com/MohammadKhodadad/Multi-Lingual-QAC) · [📦 数据](https://huggingface.co/datasets/MehdiAstaraki/multilingual_GP) · [📊 结构化结果 JSON](../data/results/chemclir-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/9effcd489f6077088846a56dd3d6621e5585c70a) |
| **相关评测** | [BEIR](beir.md) · [KILT](kilt.md) · [RGB](rgb.md) · [BRIGHT](bright.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/chemclir-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/chemclir-bench-light.svg" />
  <img alt="ChemCLIR-Bench 主轨道成绩对比图（Google cross R@10）" src="../assets/charts/chemclir-bench-light.svg" width="100%" />
</picture>

<sub>Google cross R@10 · 9 条已记录结果 · 已记录最佳：0.54 R@10（EmbeddingGemma） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/chemclir-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

官方 HTML 正文第 1–5 节及附录 A.1–A.4 全部阅读；HTML 漏掉的 S.5–S.9 提示正文已从同版 PDF 补齐，图 2–3 经渲染核验。未复现或独立审查专利语言版本等价性。

[arXiv v1, 2026-09-19](https://arxiv.org/pdf/2609.23231v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相比各语言内检索的 MIRACL 与英文领域表示的 ChemTEB，ChemCLIR-Bench 借同一专利的平行语言版本固定目标身份，单独诊断跨语路线与候选深度；它属于平行文档检索诊断，尚非完整专利查新或科研问答。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

ChemCLIR-Bench 将同一化学专利的不同语言版本设为相关文档，分开检验同语与跨语召回。

- **测量对象与语料**：Google Patents 含 23,787 份标题／摘要语言版本与 524 条查询（原缺中文，另由 GPT-5.5 翻译 400 份）；EPO 含 11,315 份标题／摘要／首条权利要求版本与 198 条查询（仅覆盖英、德、法三语）。
- **查询生成与标签边界**：gpt-5-mini 每文档生成 3 问，Sonnet 4.6 按支持性与技术／概念查询质量择优；查询按已有语言、缺失语言或全语言模式生成（故部分无同语金标）。金标仅覆盖源专利版本，并非全部主题相关专利的穷尽标注。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

评测对比 8 个十亿参数以下嵌入器，区分单路由宏平均与双金标题深度诊断，但多项模型参数披露不完整。

- **评测协议与路由分母**：8 个 <1B 嵌入模型未完整列出精确检查点、输入前缀、最大长度与近邻索引参数。R@10 在具备同语或跨语金标的查询上先语言内再语言间平均（Google 同语 261 与跨语 524 并非完全配对），配对检验合并 Google 261 + EPO 198 共 459 道双金标题。
- **深度诊断口径**：基于 459 题计算首个同语、首个跨语及两者较深秩的 80 百分位（超 1,000 右删失，± 为 2,000 次 bootstrap 标准误而非 95% 区间）；XRC 为等覆盖率跨语／同语深度比，RRC@K 为前 K 至少命中 1 跨语金标比例，ARI 为前 K 缺口中前 1,000 仍缺失占比。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同语强不代表跨语强

0–1语言宏平均；Google同语261、跨语524查询，EPO198双金标题；相关对象为源专利语言版本。不同路由分母须保留，不能把差值直接当同题效应。

| 模型 | Google同语R@10 | Google跨语R@10 | EPO同语R@10 | EPO跨语R@10 |
|---|---|---|---|---|
| embeddinggemma | 0.74 | 0.54 | 0.7 | 0.52 |
| bge-m3 | 0.64 | 0.47 | 0.71 | 0.47 |
| e5-large-instruct | 0.73 | 0.09 | 0.63 | 0.12 |

事实来源：表 2 · [论文](https://arxiv.org/pdf/2609.23231v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

同语表现优异无法预测跨语能力，但“前 1,000 漏检”仅刻画固定截断下的重排上限，而非唯一对齐病因。

- **同语与跨语落差**：embeddinggemma 跨语 R@10 达 Google 0.54／EPO 0.52，而 e5-large-instruct 同语接近前列却跨语跌至 0.09／0.12，证明不可用同语榜单替代跨语验证。
- **漏检归因边界**：前 1,000 找不到的 7% 仅指固定截断下重排救不回，不证明永久不可检索或唯一病因是对齐——加深首阶段召回、翻译查询、混合检索与核验版本等价性均可能改变该余量。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

版本等价性假设、小规模单人审核与正文多处计数冲突限制了因果归因与外推。

- **边界与混杂**：专利各语版本未必逐权利要求等价，Google 语言标签不证母语原作（仅 400 篇中文为作者新译，40 篇抽审仅 34 篇接受）；97 例单人评分集中于高质量区，96.9% 一致／AC1=0.97 不证能识别差题。深度比非实际耗时、token 或费用，且未实测真实重排器。
- **文本与图表冲突**：人工质量审核在正文为 106 例／均分 8.40、图 S.2 为 106 例／8.33、一致性与局限写 97 例，队列差异未说明；“五语言平均”不适用于仅 72 英／58 德／68 法的 EPO；EPO 正文将 11,315 误混为三语专利数（表 1 实为单语言文档数，不应乘 3）；e5 因跨语 <0.10 被剔除却在 EPO 达 0.12，聚合口径不明，且“对齐不可救余量”操作上仅是前 1,000 漏检率。
- **未覆盖缺口与下一步**：公布精确配置与语言／专利族分母，核验同族平行等价性、构造同内容配对查询，并对照翻译、稀疏／混合检索与更深候选曲线。
<!-- EVIDENCE:limitations:END -->

相关基准：[beir](beir.md) · [ontologybench](ontologybench.md) · [commercial-tax](commercial-tax.md)
