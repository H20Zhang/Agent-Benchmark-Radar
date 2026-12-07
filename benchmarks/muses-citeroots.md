# MUSES 与 CiteRoots：从作者历史预测未来引用与思想来源

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-31` · [原始来源](https://arxiv.org/abs/2609.00313)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](muses-citeroots.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/muses-citeroots.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-31` |
| **核心考察** | 从作者已有工作出发检索未来可能引用或受启发的文献，并区分引用、陌生来源、修辞性根源与作者认可的启发。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.00313) · [📊 结构化结果 JSON](../data/results/muses-citeroots.json) · [📚 引用 1](https://www.semanticscholar.org/paper/48db3a0d3112b6bca44d34bf2659d221c8da530d) |
| **相关评测** | [BEIR](beir.md) · [KILT](kilt.md) · [RGB](rgb.md) · [BRIGHT](bright.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/muses-citeroots-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/muses-citeroots-light.svg" />
  <img alt="MUSES / CiteRoots 主轨道成绩对比图（CiteNext Hit@100）" src="../assets/charts/muses-citeroots-light.svg" width="100%" />
</picture>

<sub>CiteNext Hit@100 · 6 条已记录结果 · 已记录最佳：0.534 Hit@100（MC-SPECTER2 K=16 / specter2_base） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/muses-citeroots.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

22 页正文第 1–5 节及附录 A–D 全部阅读，含构造漏斗、修辞提示／人工指南／蒸馏、作者确认流程与训练重排设置；队列和难度上限冲突未解决，未审计代码。

[arXiv 2609.00313v1；PDF 页边日期 2026-08-31](https://arxiv.org/pdf/2609.00313v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相比 SAGE／AutoResearchBench 从当前明确问题找论文，MUSES 仅依据作者此前轨迹预测尚未写出的未来引用，并将引用行为、局部修辞与作者确认分层；新增前瞻发现与熟悉度控制坐标，而非一般相关性，且跨层队列变化须单独解释。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

MUSES 与 CiteRoots 以作者历史轨迹构建前瞻性引用预测任务，并按熟悉度与引文功能分层。

- **测量对象与规模**：从 S2ORC 2026-03-10 版构造末位作者历史轨迹，给定时间 t 前论文预测后续会引用哪些已存作品。固定可检索池 2,330,779 篇并逐例施发布时间 ≤ t 过滤；1,038,780 实例按作者互斥职业中点划分为 687,624 训练／182,543 验证／168,613 测试。
- **熟悉度与功能分层**：CiteNext 含全部后续引用，CiteNew 剔除作者此前已引，CiteNew-Isolated 再去 5 年共同作者接触可解释的引用。CiteRoots 区分局部引文修辞角色（六类中仅理论基础／方法扩展／生成动机算根，至少一段为根则边标正）与作者事后确认启发来源，二者不可等同。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

实验仅向检索器暴露历史标题与摘要，并区分任意命中率、蒸馏修辞标注与缩小后的作者确认队列。

- **评测协议与检索模型**：输入限历史标题／摘要，不含未来论文、书目或作者答复。MC-SPECTER2 用未微调 `specter2_base` 编码历史并作 K=16 聚类（按各中心最大余弦打分，候选编码约 48 A100-80GB 小时）；BM25 用 Pyserini（k1=0.9、b=0.4）。BGE 训练 3 轮、序列模型 5 轮；两重排器均起自 MC 前 1,000 候选，Qwen2.5-14B 贪心每页 20 并按页内秩合并。
- **指标与分层标注口径**：Hit@k 判是否命中至少 1 个目标，并非目标召回比例。修辞教师 GPT-5.4-mini（medium）经人工校准后蒸馏至 Qwen3-8B 发布标注（教师 κ=0.896 不能直接套用到全部学生标签）；作者层从 1,518 对／753 论文缩至 402 池内对／134 论文（含 145 熟悉、257 新颖对）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 熟悉度限制下的同类检索比较

分母依次168613/167568/166180作者—论文实例；0–1至少一命中率，固定2330779候选池再时间过滤。更严格层去空目标后题集略变；非引用数召回。

| 检索器 | CiteNext Hit@100 | CiteNew Hit@100 | 隔离新引用Hit@100 |
|---|---|---|---|
| BM25 | 0.307 | 0.248 | 0.217 |
| Single-centroid SPECTER2 | 0.447 | 0.347 | 0.296 |
| MC-SPECTER2 K=16 | 0.534 | 0.424 | 0.366 |

事实来源：表 1 · [论文](https://arxiv.org/pdf/2609.00313v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 作者确认队列的多中心收益并非全指标单调

402确认目标对、134篇论文，含145熟悉和257新颖对；均为0–1，不能与正文只取257新颖对的0.171混用。K16主Hit@100最好，但K8的Hit@1000更高、单中心MRR更高。

| 历史检索器 | Hit@10 | Hit@100 | Hit@1000 | MRR |
|---|---|---|---|---|
| 单中心 | 0.102 | 0.201 | 0.346 | 0.051 |
| 多中心K=8 | 0.109 | 0.234 | 0.376 | 0.044 |
| 多中心K=16 | 0.122 | 0.251 | 0.371 | 0.046 |

事实来源：表 14 · [论文](https://arxiv.org/pdf/2609.00313v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

三层下降同时改变了队列与计分单位，且局部修辞与作者确认在构念上几乎正交。

- **跨层落差限定**：多中心模型在广义新引用 Hit@100 为 0.424、修辞新引用为 0.205、作者确认新颖对为 0.171，但队列与计分单位随之切换，不能将 3.1 倍下降视为同题严格干预。
- **构念与负例边界**：末位作者历史仅代理公开引用经历而非真实阅读或全部灵感；教师局部修辞与人工角色 κ=0.896、与作者确认仅 κ=0.037，提示构念不同，且作者层未选项不算负例，恢复实验的负类来源与分母仍需交代。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

时间截断不自动消除编码器预训练泄露，且正文与附表在测试规模、联合上限与重排覆盖上存在多处冲突。

- **边界与混杂**：语料时间过滤不证预训练编码器未见未来引用结构（全局引用数／共著者图时间截边亦待核验）；职业中点分割异于简单年份切分且末位作者惯例因领域而异。自愿回应者样本非影响力普查且漏掉未引用灵感；人工审计 1,900 与模型选择 1,202 子集须分开，后者不可充当全新盲测。
- **队列与上限冲突**：摘要约 14 万与明确测试 168,613／167,568／166,180 不一致；功能难度链实从约 16.7 万广义实例换为 5,702／4,483 修辞实例与 257／402 作者对，不可称实例不变。表 10 称 CiteNext 前 1,000“47.8% 全未解”（并集命中 52.2%），却低于表 15 单 MC 的 67.6%；13.8 均目标与 0.0405 分母不一致；重排 Hit@1000 远低于 MC 前 1,000 却缺输出过滤说明，作者层 focal 时间命名亦待代码对齐。
- **未覆盖缺口与下一步**：在同题、同目标数下开展嵌套比较，公开八方法审计范围、重排输出长度与时间边过滤，并在独立作者确认集上验证。
<!-- EVIDENCE:limitations:END -->
