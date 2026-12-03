# CrossModalQA：从文字描述检索跨模态多跳证据

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-31` · [原始来源](https://arxiv.org/abs/2609.05518)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](crossmodalqa.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/crossmodalqa.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-31` |
| **核心考察** | 测文本问题能否通过文字与图像证据间的多跳衔接作答，同时区分检索与答案指标。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.05518) · [📊 结构化结果 JSON](../data/results/crossmodalqa.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d6291c51fdc7df3438da4484359fca7779b5157a) |
| **相关评测** | [HotpotQA](hotpotqa.md) · [AgenticRAGTracer](agenticragtracer.md) · [BEIR](beir.md) · [KILT](kilt.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/crossmodalqa-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/crossmodalqa-light.svg" />
  <img alt="CrossModalQA 主轨道成绩对比图（Overall atom EM percent）" src="../assets/charts/crossmodalqa-light.svg" width="100%" />
</picture>

<sub>Overall atom EM percent (%) · 7 条已记录结果 · 1 个骨干模型 · 已记录最佳：66.1%（gold text and images / GPT-4o） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/crossmodalqa.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

20 页正文第 1–5 节与附录 A–D 全部阅读，包括采样算法、微平均公式、按跳结果、mini 模型 oracle 和所有生成提示；精确裁判／生成设置缺口未解，未复现。

[arXiv 2609.05518v1；PDF 页边日期 2026-08-31](https://arxiv.org/pdf/2609.05518v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相比 MultiModalQA 的给定候选设置与 MC-Search 的跨模态路径，CrossModalQA 统一使用纯文本输入并覆盖多图交集与图像集合，要求先将文字视觉线索转为检索对象再组合图文关系；但语料规模与 oracle 捷径仍限制开放搜索外推。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

CrossModalQA 以 1,863 道纯文本问题要求模型跨图文子图检索并组合多跳证据。

- **测量对象与五类题型**：V／T 指推理经过的证据模态而非输入类型；五类包括 366 道视觉→文本、383 道文本→视觉、411 道视觉→文本→视觉、391 道多图交集与 312 道图像集合。
- **子图构造与跳数口径**：从 2025 年 8 月 FineWiki 选视觉丰富主题，由 GPT-5.1 抽事实、Wikidata 连图并视觉核验，再由 GPT-5.4 依连通多模态子图生成并筛选问答；最终语料仅保留被引用的 4,987 篇文章与 4,431 张图像。跳数取子图任一节点到答案的最远最短路径（含图像—实体边），均值 3.50 并非实际工具调用数。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

检索与生成主对照共享 GPT-4o，但多项模型日期、解码参数与检索预算未充分公开。

- **评测协议与检索分母**：M2RAG 与适配 mKG-RAG 共用 GPT-4o（后者因无输入图像仅用文本→图像／文本→文本变体）。检索 Recall 计对应模态标准证据找回率，Hit 仅计至少 1 项命中，且图像专用与图文联合金标分母不同；oracle 直接提供标准文本、图像或两者，可能提前泄露本应推得的目标实体。
- **原子评分与配置留白**：回答拆成原子事实后由未具名裁判计 TP／FP／FN；EM 要求无多报且无漏报，F1 按全部原子微平均而非逐题平均。日期模型、温度、生成长度、主检索器配置与上下文预算未完整披露，不能因“共享底座”视为全因素匹配。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 检索系统与标准证据对照

全部1863题；EM逐题平均，F1汇总原子TP/FP/FN后计算。oracle直接供标准证据，检索上下文预算未完全披露，因此不是等信息/等资源干预。

| 设置 | 总体原子EM（%） | 总体原子微平均F1（%） |
|---|---|---|
| GPT-4o闭卷 | 24.3 | 27.6 |
| M2RAG + GPT-4o | 14.2 | 27.5 |
| mKG-RAG T2I + GPT-4o | 19.0 | 20.1 |
| GPT-4o＋标准文本和图像 | 66.1 | 70.3 |

事实来源：表 2–3 · [论文](https://arxiv.org/pdf/2609.05518v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 视觉 oracle 的捷径与集合难题

同GPT-4o，原子集合完全正确的题目比例×100。不同模态oracle提供的信息和目标实体暴露程度不同；并非图像检索器优于联合检索器的成绩。

| 题型 | 题数 | 仅标准图像EM（%） | 标准图文EM（%） |
|---|---|---|---|
| 文本→视觉 | 383 | 66.6 | 64.2 |
| 视觉→文本→视觉 | 411 | 74.7 | 70.1 |
| 图像集合 | 312 | 29.2 | 29.2 |

事实来源：表 2 · [论文](https://arxiv.org/pdf/2609.05518v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

现有检索管线低于闭卷而 oracle 大幅领先，同时仅图像 oracle 反超图文联合暴露了实体捷径与集合推理瓶颈。

- **检索落差与非单调性**：GPT-4o 闭卷 EM 为 24.3%，M2RAG 为 14.2%、mKG 两变体为 19.0／19.2%，而完整 oracle 达 66.1%，说明本协议下检索与上下文处理空间巨大（不证一切检索皆有害）。仅标准图像 EM 在文本→视觉（66.6 对 64.2）与视觉→文本→视觉（74.7 对 70.1）均高于图文联合，证明更多证据未必单调提升。
- **残余集合瓶颈**：图像集合题即便给足完整 oracle，EM 仍仅 29.2%，表明定位证据后仍存在显著的集合级视觉推理障碍。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

围绕问题裁剪的小规模语料、模态捷径与正文图表指针偏差制约了开放域解释力。

- **边界与混杂**：最终语料不足万条且围绕保留问题筛选，不能等同开放网页规模；模型构造与验证缺独立人工一致性，非零闭卷分提示文本线索或参数知识可绕过视觉必要性。图像 oracle 提前暴露目标实体，因此将“检索收益”对比“模型扩容”同时改变了信息与推理难度，非等资源因果结论。
- **来源细节核对**：图 2 含 1.4% 单跳题，不宜泛称“每题皆多跳”，图路径亦不等同最少必要认知步骤；附录 FineWiki“超 6,100 万篇”范围未核验（本页仅用最终语料数），正文将跳数统计误指表 2（实为图 2）。图像专用与图文联合 Recall 分母不同，微平均 F1 与逐题 EM 权重有别，F1 略低于 EM 并非计算错误。
- **未覆盖缺口与下一步**：公开裁判与上下文配置，开展图像删除与实体匿名化人工复核、独立干扰池与等 token 检索对照，并单独报告必要跳完整覆盖。
<!-- EVIDENCE:limitations:END -->
