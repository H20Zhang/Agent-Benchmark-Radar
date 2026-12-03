# MuDABench：跨文档集合提取与汇总证据

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-04-19` · [原始来源](https://aclanthology.org/2026.findings-acl.341/)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mudabench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mudabench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-04-19†` |
| **核心考察** | 考察大规模财务文档集合中的信息抽取、跨文档聚合和定量分析。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `多模态检索` · `文档与语料库` · `代码与研究仓库` · `回答质量` · `检索质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://aclanthology.org/2026.findings-acl.341/) · [💻 代码](https://github.com/Zhanli-Li/MuDABench) · [📦 数据](https://huggingface.co/datasets/Zhanli-Li/MuDABench) · [📊 结构化结果 JSON](../data/results/mudabench.json) · [📚 引用 2](https://www.semanticscholar.org/paper/3f1e7620f1c192a1c730660100634772e59cfa54) |
| **相关评测** | [MC-Search](mc-search.md) · [MERRIN](merrin.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [Bright-Pro](bright-pro.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mudabench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mudabench-light.svg" />
  <img alt="MuDABench 主轨道成绩对比图（Process score）" src="../assets/charts/mudabench-light.svg" width="100%" />
</picture>

<sub>Process score · 9 条已记录结果 · 3 个骨干模型 · 已记录最佳：0.2623（OpenAI File Search RAG (2.5× doc chunks) / GPT-4o） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mudabench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已阅读下述主论文全文的方法、实验设置、结果与局限；未独立复现实验。

- **核对范围**：22 页全文第 1–6 节及附录 A.1–A.8，包含同子集人工对照、数据与模型来源、合并策略及全部提示与样例；未重建精确运行分母。
- **主来源版本**：[ACL 2026 Findings, pp. 6877–6898](https://aclanthology.org/2026.findings-acl.341.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## 与相邻评测相比改变了什么

以下为基于所读协议的编辑比较，不表示论文宣称直接继承。

- **相比既有基准**：与只需定位少量支持段落的多跳问答相比，MuDABench 要求遍历给定文档集合并完成结构化提取、跨年计算与汇总。
- **测量坐标变化**：评测重心从“找到一条证据链”转向“集合覆盖度与计算完整性”；由于单题已给出文件集合，它仍不等同于全企业档案发现。
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## 任务与证据如何构造

MuDABench 将限定多文档集合上的全量事实抽取、模式归一化与代码聚合计算设为测量对象。

- **测量对象与构造**：589 份中美上市公司年报、ESG 报告与公告组成超 8 万页语料，每道分析题配 5–38 份 PDF（平均 14.8 份）；文档元数据记录股票代码、财年与类型，专家将金融结构库指标转为自然语言中间事实，再由模板生成 332 道简单与复杂分析题。
- **多阶段工作流**：论文提出的工作流先依元数据生成单文档问题模板，逐文档 RAG 抽取，分批归一为统一扁平 JSON，最后由代码代理对全量记录执行筛选、聚合与跨年计算。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 复现时必须保留的条件

解释表 2、表 4 与附录表 5 时，需区分标准 RAG 与多模型工作流各自的底座、块预算及过程分定义。

- **标准 RAG 与工作流设置**：标准 RAG 使用 OpenAI File Search 与 `GPT-4o-2024-11-20`，块预算为文档数 `|D|` 的 1 / 1.5 / 2 / 2.5 倍（API 上限 50 块）；工作流以 `DeepSeek-R1-0528` 做规划与代码、`V3-0324` 做归一、`GPT-4.1-mini-2025-04-14` 做单文档 QA（每文档 3 或 5 块），另有 GPT-4o 大块设置（非同底座等预算比较）。全部温度设 0。
- **评测协议与裁判分工**：`Kimi K2` 负责最终答案及其他判定，`DeepSeek-V3.2` 评判对齐单元格。
- **两套过程分口径**：标准 RAG 过程分取覆盖率与 `1 − 漏错率` 的较小值，工作流过程分则是对齐行中正确指标单元格的比例；`Full` 要求过程全对且答案正确，数值容差通常只要求整数部分与第一位小数一致。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 更多片段不保证更好最终答案

0–1，复杂题标准RAG；块预算按每题文档数倍数、最多50块。本文不从小数反推未明列的有效运行分母。

| GPT-4o 检索预算 | 过程分 | 最终准确率 | Full准确率 |
|---|---|---|---|
| 1倍文档数 | 0.1459 | 0.0482 | 0.0181 |
| 2.5倍文档数 | 0.2623 | 0.0482 | 0.012 |

事实来源：表 2，无元数据的标准 RAG，复杂题 · [论文](https://aclanthology.org/2026.findings-acl.341.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 同一人工子集的最终答案比较

0–1，仅表5同一选定人工评测子集；两名志愿者，原文未清楚报告该子集及各行有效任务数。不可当作全332题的人类准确率。

| 系统 | 简单题最终准确率 | 复杂题最终准确率 |
|---|---|---|
| 工作流 GPT-4.1-mini 每文档5块 | 0.2 | 0.3333 |
| 人工志愿者 | 0.8334 | 0.7334 |

事实来源：附录 A.1 表 5 · [论文](https://aclanthology.org/2026.findings-acl.341.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 抽取是小样本诊断中的主要弱项

5块工作流随机30例，独立检查每个阶段；此列不是“此前步骤全对”条件下的准确率。

| 阶段 | 独立准确率（%） |
|---|---|
| 规划 | 90.0 |
| 抽取 | 30.0 |
| 代码 | 93.3 |

事实来源：表 4；节 5.3 · [论文](https://aclanthology.org/2026.findings-acl.341.pdf)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## 这些比较支持什么结论

- **增加检索块未能转化成答案增益**：在复杂题标准 RAG 中，将块预算从 `|D|` 增至 `2.5|D|` 虽把过程分从 0.1459 推高至 0.2623，但最终准确率停在 0.0482，Full 反而从 0.0181 降至 0.0120。
- **配对人工对照与小样本瓶颈信号**：工作流与人工比较应依据同子集的附录表 5，而非直接跨范围相减；30 例独立诊断中抽取准确率仅 30.0%（远低于规划 90.0% 与代码 93.3%），提供了明确瓶颈信号，但样本量小，不足以证明全部错误皆源于检索。
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## 局限、来源冲突与下一步

- **局限与混杂**：事实表达颗粒度会影响过程分（如增长率与两年原值等价却计数不同），数值容差也不等于精确金融核算；语言、文档类型与长度共同变化，长度相关性非纯因果效应；每题已给文件集合，未测试从全企业档案检索选出文件的能力。
- **来源内部差异**：标准 RAG 与工作流的过程分采用不同原子单位与裁判协议，不能视作同口径检索召回；各配置实际完成的简单／复杂题分母未明示，不可一律按 332 题解释；附录表 6 数据源含商业 WIND／CSMAR，需区分公开财报与结构化金标来源；图 8 案例除 schema 问题外还存在 2023 年提问与 2021 年过滤条件冲突，非单一因素反例。
- **未覆盖缺口与下一步**：逐运行有效分母、统一底座成本对照与程序化数值校验仍属缺口；下一步应公开各配置有效分母与成本，统一底座与抽取预算，配对替换规划和抽取模块，并用确定性程序核验关键数值与完整列表。
<!-- EVIDENCE:limitations:END -->

相关基准：[t2-ragbench](t2-ragbench.md) · [dataspace](dataspace.md)
