# Data Agent Benchmark（DAB）：异构数据库上的企业数据问答

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `2026-03-21 · 论文 v1` · [原始来源](https://arxiv.org/html/2603.20576v1)<br>
> **Gemini-3-Pro / paper ReAct agent — Pass@1: 38%**<br>
> <sub>表 3 五个通用模型基线最佳，每题 50 次、跨 12 数据集平均；不含 PromptQL 个案或后续验证器重算榜单。<em>仅为原论文口径的历史参考。后续验证器、hints 和专用提示变化后的成绩不直接对比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](data-agent-benchmark.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/data-agent-benchmark.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-03†` |
| **核心考察** | 跨多个 DBMS 完成数据集成、转换、分析和可执行核验。 |
| **评测维度** | `Text-to-SQL` · `数据代码生成` · `端到端分析` · `数据理解与探索` · `数据工程与 Warehouse` · `数据库与表格` · `多源与异构数据` · `回答质量` · `执行成功` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2603.20576) · [💻 代码](https://github.com/ucbepic/DataAgentBench) · [📊 结构化结果 JSON](../data/results/data-agent-benchmark.json) · [📚 引用 29](https://www.semanticscholar.org/paper/69ddb757f0bd296a99c4cb121780873a174a5377) |
| **相关评测** | [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [KramaBench](kramabench.md) · [FDABench2](fdabench2.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/data-agent-benchmark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/data-agent-benchmark-light.svg" />
  <img alt="Data Agent Benchmark (DAB) 主轨道成绩对比图（Pass@1）" src="../assets/charts/data-agent-benchmark-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 67 条已记录结果 · 28 个骨干模型 · 已记录最佳：99.17%（DataGallery + semantic layer · tuned · hints · n=5 / Qwen3.8-Max） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/data-agent-benchmark.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 22 页正文和附录 A–C，包括全部 54 个问题、系统与裁判提示和失败案例；另完整读取官方当前 README，核对重新评分事件。未下载外链的全部原始轨迹。

[arXiv 2603.20576v1 · 2026-03-21](https://arxiv.org/pdf/2603.20576v1)
[官方仓库文档 · 2026-09-30](https://github.com/ucbepic/DataAgentBench/blob/main/README.md)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DAB 依据六个行业的企业访谈凝练出跨数据库整合、错配连接键、文本字段提取与领域规则四类核心困难，并在公开数据上施加受控扰动构造可确定验证的企业数据问答任务。

- **测量对象与构造**：共 54 个查询、12 个数据集、9 个领域与 4 种数据库，每道查询至少跨越两个数据库；受控公开扰动用于模拟业务数据（原始企业数据未公开），且为保证确定真值主动排除了开放式分析问题与动态外部 API。
- **相比既有基准**：<!-- EDITORIAL-METHOD:START -->相比 Spider 与 BIRD 主要围绕给定关系数据库，DAB 将跨数据库整合、连接键错配、文本提取和领域规则纳入同一道查询，新增异构数据访问与整合坐标；但排除开放式分析意味着它不能替代 InsightBench 的主动发现或 DSAgentBench 的桌面操作。<!-- EDITORIAL-METHOD:END -->

[来源](https://arxiv.org/pdf/2603.20576v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

主实验以统一 ReAct 工具框架对五种模型执行多次采样，采用按数据集等权的宏平均口径。

- **协议与控制**：五种模型各跑每题 50 次（共 13,500 次）；ReAct 提供数据库列举、只读查询、Python 执行与答案提交工具，单次上限 100 轮、1 小时、单工具 600 秒，提供数据集说明与 hints，温度与推理强度取提供方默认值；超过 10,000 字符的工具输出落盘并在上下文保留预览。
- **汇总口径与验证器边界**：pass@1 先按题计算、再按数据集平均，最后对 12 个数据集等权宏平均（不是 54 题微平均，也不是 best-of-50）；原版答案检查偏向召回，容许答案中夹带额外错误值。

[来源](https://arxiv.org/pdf/2603.20576v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 原始论文 ReAct 主实验（选取）

v1 原始验证器；54 题×50 次／模型，按 12 数据集等权宏平均；有 hints；ReAct；100 轮／1 小时／单工具 600 秒；费用是 2,700 次总和，不是单题价格。

| 模型 | pass@1（0–1） | 全部 2,700 次运行费用（美元） |
| --- | --- | --- |
| Gemini-3-Pro | 0.38 | 1355 |
| GPT-5-mini | 0.30 | 67 |
| GPT-5.2 | 0.25 | 283 |

事实位置：表 3–4，PDF 第 9 页；第 3.1 节，第 6–7 页 · [来源](https://arxiv.org/pdf/2603.20576v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 相同 Claude-Opus-4.6 的独立系统对照

表 7；54 题，每题五次，按数据集宏平均；同一 Claude-Opus-4.6；与上表五模型主实验不同；私有框架与语义层共同变化。

| 系统 | pass@1（0–1） |
| --- | --- |
| PromptQL | 0.51 |
| ReAct | 0.44 |

事实位置：第 3.4 节与表 7，PDF 第 11 页 · [来源](https://arxiv.org/pdf/2603.20576v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

独立系统对照与官方后续重评分均改变了比较前提，解读 v1 数值与实时榜单时必须严格区分协议边界。

- **边界与混杂**：PromptQL 对照使用同一 Claude-Opus-4.6、每题 5 次，但语义层、私有提示与编排同时变化，0.44→0.51 不能单归因于共享表示；错误分析中的 85% 来自 GPT-5 对 1,147 条“已提交但错误”抽样轨迹的分类，排除了不提交与运行错误，并非全部失败占比。
- **验证器演进与历史边界**：2026 年 6 月 12 日官方启用新验证器并重生成 PATENTS 真值重新评分，8 月 18 日又允许 DEPS_DEV_V1 并列第五名的任一合法包；上表 v1 数字仅代表历史协议（不能继续将 patents 旧零分视为当前不可解），而当前榜区分提示定制、hints、缺失与污染运行，新版高分同样不能推出单组件因果结论。
- **未覆盖缺口与下一步**：固定当前验证器、提示、模型与预算，对比无 hints 与固定 hints，并单独加入有类型的文本提取或可复用数据概要；同时报告精确完整答案、旧召回式检查、费用与跨数据集宏平均，防止评分器改动被误认为代理进步。

[来源](https://arxiv.org/pdf/2603.20576v1)
<!-- EVIDENCE:limitations:END -->
