# RAG Collapse：检索自写文章时的回答多样性反馈

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-08-22` · [原始来源](https://arxiv.org/abs/2608.22118)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](rag-collapse.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/rag-collapse.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-08-22` |
| **核心考察** | 在递归检索中，系统自产来源是否挤出独立证据，并形成自我强化的反馈。 |
| **评测维度** | `相关性与召回` · `语料状态与反馈` · `代码与研究仓库` · `回答质量` · `检索质量` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.22118) · [📊 结构化结果 JSON](../data/results/rag-collapse.json) · [📚 引用 1](https://www.semanticscholar.org/paper/eba9ce0d2a0c0accc93c7518ead27c857f6ee44a) |
| **相关评测** | [Snapshot Compatibility Audit](snapshot-compatibility-audit.md) · [KBGym / Training a Knowledge Base](kbgym.md) · [MC-Search](mc-search.md) · [MultiHop-RAG](multihop-rag.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/rag-collapse-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/rag-collapse-light.svg" />
  <img alt="RAG Collapse 主轨道成绩对比图（Collapsed at end (%)）" src="../assets/charts/rag-collapse-light.svg" width="100%" />
</picture>

<sub>Collapsed at end (%) ↓ · 10 条已记录结果 · 1 个骨干模型 · 已记录最佳：75.44%（Search (editorial, n=57) / GPT-5.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/rag-collapse.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

36 页正文第 1–17 节及附录 A.1–A.3 全部阅读；附录图 29–31 另查看渲染页，其余图结合完整正文和图注解释。未复现原始数据，未作人工裁判验证或真实网页部署测量。

[arXiv 2608.22118v1；页边日期 2026-08-22，标题页日期 2026-08-25](https://arxiv.org/pdf/2608.22118v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：相比通过递归训练触发模型退化的研究，本工作固定模型权重、仅令回答衍生文章反复进入检索上下文，将评测从单次答案质量扩展至跨轮次多样性反馈，但不将模拟坍缩等同于真实网络或事实正确性退化。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

RAG Collapse 检验权重冻结的模型在反复检索自己扩写的文章时是否发生回答多样性坍缩。

- **测量对象与三种反馈**：每轮对同题生成 10 个答案，去引用后由同模型扩写为不改原意的文章。Replace All 每轮替换全部参考；Replace One 每轮替换 1 篇原参考；Search 将自写文章逐篇加入保留原材料的池中并检索前 10 块。
- **种子来源与规模**：原材料取自 2026 年 1 月 ChatGPT 或 Google AI Overview 引用并抓取正文，隐藏 URL 并随机排序以削弱来源／位置线索；总计 1,019 道独立问题、1,528 次模拟，以实体比较与开放建议为主。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

三种机制的轮数上限、上下文单位与模型覆盖各异，且坍缩判定依赖抽样成对 LLM 裁判。

- **评测协议与模型分工**：Replace All 上限 10 轮（每轮 10 篇）、Replace One 20 轮（1 篇）、Search 30 轮（1 篇）。每题至少 5 参考；替换机制最多留 10 篇最长参考并用 LLM 抽相关段落，Search 索引全文并沿用 OpenAI vector stores 默认分块（精确分块／嵌入版本未写）。温度默认 1.0，GPT-5.2 Chat 作主比较、GPT-5.2 跑大样本，Gemini 3 Pro 与 Claude Sonnet 4.5 仅跑 Replace One，每题多仅 1 次模拟。
- **坍缩定义与早停**：GPT-5.2 负责改写等价判定、实体抽取与质量评分，每轮从 45 对答案中仅抽 10 对。实体坍缩要求 10 答实体集合完全相同，开放建议坍缩要求抽样 10 对全等价；大样本连续 4 轮同答率 100% 即提前停止。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 同模型下三种反馈机制

GPT-5.2 Chat，每轮10答；实体为集合相同，开放建议为10个抽样答案对全等价。各机制轮数和上下文单位不同，不能解释为单一等预算干预；起始时无新增自写材料。

| 机制／题型 | 题数 | 起始坍缩（%） | 终止坍缩（%） |
|---|---|---|---|
| 全部替换／实体 | 101 | 2.97 | 88.12 |
| 逐个替换／实体 | 101 | 2.97 | 88.12 |
| 搜索／实体 | 101 | 1.98 | 77.23 |
| 搜索／开放建议 | 57 | 31.58 | 75.44 |

事实来源：表 3; 节 8–9.2 · [论文](https://arxiv.org/pdf/2608.22118v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 额外问题的大样本搜索模拟

GPT-5.2而非Chat版本；最多30轮，连续4轮同答率100%提前停止。每题一次模拟，定义同上；不是同题模型版本配对实验。

| 题型 | 题数 | 起始坍缩（%） | 终止坍缩（%） |
|---|---|---|---|
| 实体比较 | 742 | 7.01 | 73.85 |
| 开放建议 | 102 | 7.84 | 83.33 |

事实来源：表 3; 节 9.4 · [论文](https://arxiv.org/pdf/2608.22118v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

高终止坍缩率与自写文章偏好展示了闭环反馈风险，但并不直接等价于真实互联网概率或因果机制证明。

- **汇总与单篇风险口径**：79.6%（1,216/1,528）是异质模拟的终止坍缩占比，既非独立问题占比，也非扣除起始后的新增率或真实网页概率。实体题 Replace One 在第 2 轮仅 1 篇自写材料后即达 22.8% 坍缩，反映该设定下风险而非任意单篇必然坍缩。
- **自写偏好归因边界**：在 193 篇质量匹配文章中，自写引用率为 38.2% 对原文 13.3%；八维回归的自写系数 +0.26 仍是条件关联，未能排除答案直接性、风格或未测质量混杂。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

封闭语料注入、营销词选题偏差与抽样指标定义限制了向真实开放检索系统的外推。

- **边界与混杂**：模拟持续注入同题衍生文而缺乏新的人类／独立信息流入（替换机制更强制自写进上下文，Search 亦局限于有限池）；题目源于营销检索词并剔除少参考题，且确定事实本就可能合理低多样性。真实多轮自主搜索、跨模型递归与去重／多样性干预尚未测试，多数实验亦缺重复种子。
- **定义与口径注意**：v1 页边日期（8 月 22 日）与标题页日期（8 月 25 日）不同。所谓 100% 同答率仅针对 45 对中抽出的 10 对，不证全分布退化；第 9.3 节跨模型仅用 41 实体／45 开放建议交集（与表 3 全分母及初始材料来源均异）；“种子已有自写只会令效应保守”未经实验验证，且 AI 来源占比依赖 GPTZero 预测而非确认作者身份。
- **未覆盖缺口与下一步**：引入持续外源人类信息流入、分离文章风格与答案内容控制，由盲审人工复核等价性与事实质量，跨多检索器与随机种子联合报告多样性与正确性。
<!-- EVIDENCE:limitations:END -->

相关基准：[snapshot-compatibility-audit](snapshot-compatibility-audit.md) · [kbgym](kbgym.md)
