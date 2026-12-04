# DABstep：多步金融数据分析与最终答案评分

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2025-06-30 · 论文 v1` · [原始来源](https://arxiv.org/html/2506.23719v1)<br>
> **o4-mini — Hard accuracy: 14.55%**；**GPT-4.1 — Easy accuracy: 80.56%**<br>
> <sub>表 1 隐藏测试集；Hard 与 Easy 各自的最佳模型不同，不合成单一模型成绩。<em>仅供了解当时难度，不代表当前最佳；不同任务、版本和实验条件不能直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dabstep.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dabstep.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · ↗ 过渡 (Transition) · `2025-06-30†` |
| **核心考察** | 结合交易数据、业务文档与领域规则完成多步金融分析。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `文档与语料库` · `代码与研究仓库` · `多源与异构数据` · `回答质量` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2506.23719) · [📦 数据](https://huggingface.co/datasets/adyen/DABstep) · [🏆 榜单](https://huggingface.co/spaces/adyen/DABstep) · [📊 结构化结果 JSON](../data/results/dabstep.json) · [📚 引用 59](https://www.semanticscholar.org/paper/7706de6db48c21e19895fb2907359aeb2c450476) |
| **相关评测** | [Spider 2.0](spider-2.md) · [DataSciBench](datascibench.md) · [KramaBench](kramabench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dabstep-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dabstep-light.svg" />
  <img alt="DABstep 主轨道成绩对比图（Hard accuracy）" src="../assets/charts/dabstep-light.svg" width="100%" />
</picture>

<sub>Hard accuracy (%) · 54 条已记录结果 · 24 个骨干模型 · 已记录最佳：89.95%（NVIDIA KGMON (NeMo Agent Toolkit) Data Explorer / Claude Haiku 4.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dabstep.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

本次复核正文第 1–5 节及附录 A.1–A.4 的完整提取文本、表 1 和评分伪代码，并检查官方任务文件与基线代码。未重新目视检查十张执行轨迹图；此前 2026-09-30 的图示阅读记录不作为本次新增视觉核验。

[arXiv 2506.23719v1 · 2025-06-30](https://arxiv.org/pdf/2506.23719v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DABstep v1 将 Adyen 的匿名业务查询整理为 450 道多步金融数据分析任务（72 Easy、378 Hard），要求代理综合表格、JSON 与规则手册在隔离 Python 环境中算出短答案。

- **测量对象与构造**：450 题源自 95 种核心问题（其中 Hard 由 23 种核心问题参数化扩展），输入包含支付表、费率与商户 JSON、类别及国家映射与规则手册；评测采用轻量工具封装，常规模型使用 ReAct 提示，而 o4-mini、o3-mini、o1、R1 与 Gemini 2.5 Pro 使用另一套推理提示，表 1 上限十步且未统一 token、时间或重复运行预算。
- **相比既有基准**：<!-- EDITORIAL-METHOD:START -->相比 WikiSQL 与 Spider 主要输出查询，DABstep 要求在同一业务数据与规则文档中完成多步金融分析；相比 DA-Code 的异质产物评分，它保留更明确的最终答案核对目标，但最终答案正确并不等同于整条推理链已被验证。<!-- EDITORIAL-METHOD:END -->

[来源](https://arxiv.org/pdf/2506.23719v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

官方评测以隐藏测试集最终答案的确定性二元正确率计分，并将 Easy 与 Hard 分开统计。

- **协议与控制**：评分器执行类型相关的数字、列表与字符串规范化，不依赖 LLM 裁判；由于数字容差在正文与伪代码中存在差异，复现必须固定实际代码版本。
- **评分器验证边界**：两名标注者抽查的 75 个模型答案中，自动评分与最终人工标签全部一致，但这仅属于小规模评分器一致性检验，不能当作代理答题准确率。

[来源](https://arxiv.org/pdf/2506.23719v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 发布论文的选取基线结果

表1隐藏测试集，Hard与Easy分开评分；发布任务文件含378道Hard和72道Easy，但各模型实际评分及排除数量未独立核实。最终答案二元评分；最多十步；提示类型不同；未报告跨随机种子方差。

| 模型 | Hard 正确率（%） | Easy 正确率（%） | 提示类型 |
| --- | --- | --- | --- |
| o4-mini | 14.55 | 76.39 | 推理提示 |
| Claude 3.7 Sonnet | 13.76 | 75.00 | ReAct 提示 |
| GPT 4.1 | 12.43 | 80.56 | ReAct 提示 |

事实位置：表 1，PDF 第 3 页；第 3.1–4.1 节，第 5–7 页；附录 A.2，第 13–14 页 · [来源](https://arxiv.org/pdf/2506.23719v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

Easy 与 Hard 的领先模型不同，且参数化题集与规则遗漏案例均限制了对开放泛化能力的直接外推。

- **边界与混杂**：o4-mini 在 Hard 领先而 GPT 4.1 在 Easy 更强，不能拼为单一系统成绩；450 题并非 450 个独立工作流，按核心问题划分比随机实例划分更能检验泛化；附录中 Claude 3.7 Sonnet 能读手册、修复 JSON 结构并输出合规列表，却漏掉月度欺诈率等费率筛选条件，说明代码可运行不等于业务规则完整（该个案不构成量化归因）。
- **容差与费用口径**：数字容差在附录正文中示例为 1e-4、在算法 1 中写为 1e-2，复现必须锁定评分代码；表中历史费用时间标记不一致，本页不视作当前价格。
- **未覆盖缺口与下一步**：按核心问题分组划分任务，固定提示与十步预算，对照原手册、显式结构化规则与正确中间统计量，分别报告业务规则遗漏、数据处理错误、输出格式错误及执行成本。

[来源](https://arxiv.org/pdf/2506.23719v1)
<!-- EVIDENCE:limitations:END -->
