# DataAmbigBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-15` · [原始来源](https://arxiv.org/html/2612.24662v1)<br>
> **Claude Haiku 5.5 — Hinted E2E Accuracy (%): 64.88%** (8 子集均值最高（Given 94.59%、Open SR 62.94%、Open AR 61.48%）)；**Gemini 3.5 Flash-Lite — Hinted E2E Accuracy (%): 61.95%** (Type F1 86.26% 最高，但 Open SR 仅 27.19% / Open AR 41.64%)<br>
> <sub>表 II：DataAmbigBench 全量 1,600 题（8 子集等权均值、4,462 解释—答案对），确定性规则计分对比五款模型。<em>主测仅覆盖轻量级模型且采用单轮直接提示（无工具循环），缺少无歧义负样本且早期人工审计未覆盖 NYC311。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dataambigbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dataambigbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-15` |
| **核心考察** | 跨 8 类真实数据源与 8 维分析歧义构造 1,600 道欠规范查询（4,462 组解释—答案对），系统对比给定条件、带提示端到端与无提示开放解析，揭示无提示答案召回率暴跌 28.6 个百分点。 |
| **评测维度** | `端到端分析` · `数据理解与探索` · `业务语义与交付` · `文档与语料库` · `多源与异构数据` · `回答质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.24662v1) · [💻 代码](https://github.com/Ruyu-Li/DataAmbigBench) · [📊 结构化结果 JSON](../data/results/dataambigbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/ab43a4a464f089e965f8c8089ad084955238d998) |
| **相关评测** | [FDABench2](fdabench2.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) · [DSArena](dsarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dataambigbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dataambigbench-light.svg" />
  <img alt="DataAmbigBench 主轨道成绩对比图（Hinted E2E Accuracy (%)）" src="../assets/charts/dataambigbench-light.svg" width="100%" />
</picture>

<sub>Hinted E2E Accuracy (%) · 20 条已记录结果 · 5 个骨干模型 · 已记录最佳：64.88%（直连 · Claude Haiku 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dataambigbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 11 节（含表 I 八数据源与 4,462 解释—答案对统计、表 II 五款主测模型跨全部八子集六指标主表、表 III token 与延迟开销、表 IV 表规模扩展实验、表 V 160 例人工审计、表 VI–VII 构造控制与典型错例、第 VIII–X 节提示模板与规则归一化细节），并核验官方 GitHub ICDE 2027 复现包及主结果 CSV 在线可访问；未独立复现实验。

[arXiv:2612.24662v1](https://arxiv.org/html/2612.24662v1) · [Official code & ICDE 2027 data](https://github.com/Ruyu-Li/DataAmbigBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

DataAmbigBench 以**数据分析场景下的歧义感知与多解释推理（Ambiguity-Aware Reasoning in Data Analytics）**为测量对象，系统检验大模型在自然语言分析查询欠规范（underspecified）时，能否避免“静默假设单一口径并输出看似精确却可能正负号反转的错误数值”，转而识别歧义维度、枚举合法解析条件并给出条件对应的全部答案。

- **八源真实数据与八维分析歧义构造**：主评测集包含 **1,600 道歧义查询**与 **4,462 组解释—答案对**（表 I，每源 200 题、平均 2.79 组/题），覆盖八个真实结构化与半结构化数据源，分别对应八类影响可执行计算的分析歧义维度：**指标定义**（SEC 财报中 “profit” 对应 gross profit 与 net income，甚至一正一负）、**时间范围**（TAT-QA 多年份财务表省略目标年份）、**聚合粒度单位**（Online Retail II 交易明细按日/ISO 周/月/季/年聚合得出不同冠军时段）、**同名实体**（AmbigDocs 维基百科）、**受访者视角**（OpinionQA 皮尤加权调查）、**法律条款适用域**（U.S. Code 不同法条对 “Commission” 的定义）、**事件状态口径**（SF311 中 “pending” 对应未关闭与工单开放两套计数）及**地理范围**（NYC311 跨行政区同名社区委员会与街道）。所有实例要求同一数据上下文中至少存在两组产出不同答案的合法解释（表 VI 给出八套针对性清洗与重算控制）。
- **相比既有基准**：相比面向通用文本实体消歧的 AmbigQA/ASQA/CLAMBER、假设问题无歧义的表格问答（TAT-QA/FinQA）以及侧重单库 SQL 语义歧义的 [WarehouseReliabilityBench](warehouse-reliability-bench.md) 与 [BIRD-Persona](bird-persona.md)，DataAmbigBench 把跨财务、交易、法规、调查与市政数据的多解释数值计算拆解为四个渐进任务，并首次在大规模受控对比中同步测量“带提示解析（Hinted E2E）”与“无提示主动揭示（E2E-open）”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

DataAmbigBench 通过四类渐进式任务设置与纯确定性归一化评分，把“算得对不对”与“能不能主动发现欠规范条件”彻底解耦。

- **四套评测设置与五款主测模型**：在全部 1,600 题上同步评测 `GPT-5 mini`、`Gemini 3.1 Flash-Lite`、`Gemini 3.5 Flash-Lite`、`Claude Haiku 4.5` 与 `Claude Haiku 5.5`（效率与扩展实验增测 `GPT-4.1 mini`，NYC311 增测 `DeepSeek-V4-Flash`）。四套设置涵盖：歧义检测（报告维度分类 `Type F1` 与归一化条件集合 `Interp. F1`）、给定条件作答（`Given`，提供单一真值条件测试纯计算上限）、带提示端到端解析（`Hinted E2E`，提示可能存在歧义并列出九个候选维度，要求枚举全部合法解释与答案，漏解即算错）以及开放端到端（`E2E-open`，完全不提及“歧义”或多解释，测量模型主动给出 ≥2 种解释的揭示率 `Open SR` 与答案级召回率 `Open AR`）。
- **确定性评分与审计控制**：全流程零 LLM 裁判——采用文本清洗、数值等价容差、周期规范形式（如 `2011Q3`）与关键词一对一指派匹配预测条件（真值自测全部 100%）。表 V 在早期版本 160 例分层抽样上的人工审计显示：真实歧义率 100.0%、维度正确率 100.0%、解释覆盖率 100.0%、对级答案正确率 96.5%（437/453）、自然度 85.6%、六项全通过 80.6%。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 II 八子集等权宏观均值（1,600 道歧义分析查询、4,462 组解释—答案对，每源 200 题，跨 SEC、TAT-QA、Online Retail II、AmbigDocs、OpinionQA、U.S. Code、SF311、NYC311 八类真实数据源与八维歧义）；全部指标为百分比（%）且由确定性文本/数值/条件归一化规则计分（无 LLM 裁判）；由表 II 及官方主表 CSV 中各模型全部八子集行直接求均（另测 DeepSeek-V4-Flash 仅覆盖 NYC311）。

| 模型 | Type F1 (%) | Interp. F1 (%) | Given (%) | Hinted E2E (%) | Open SR (%) | Open AR (%) |
|---|---|---|---|---|---|---|
| Claude Haiku 5.5 | 80.94 | 59.71 | 94.59 | 64.88 | 62.94 | 61.48 |
| Gemini 3.5 Flash-Lite | 86.26 | 67.12 | 88.90 | 61.95 | 27.19 | 41.64 |
| Gemini 3.1 Flash-Lite | 81.51 | 65.59 | 89.10 | 59.86 | 23.69 | 45.40 |
| Claude Haiku 4.5 | 71.01 | 63.31 | 84.42 | 58.21 | 22.38 | 41.92 |
| GPT-5 mini | 34.44 | 35.11 | 83.36 | 53.54 | 18.00 | 41.06 |

实验结果揭示了“会计算”与“会发现歧义”之间的巨大断层：一旦给定解析条件，五款模型的八子集平均 `Given` 准确率高达 **83.36%–94.59%**（原文四舍五入报 83.4%–94.6%）；但需要自行识别并枚举所有解释时，`Hinted E2E` 骤降至 **53.54%–64.88%**，在表结构驱动的聚合与地理子集上尤甚——`Online Retail II` 的 `Hinted E2E` 仅 **6.1%–15.0%**，`NYC311` 在五款主测模型上仅 **0.0%–24.4%**（尽管 `Given` 高达 92.1%–100.0%，且 `DeepSeek-V4-Flash` 虽在 NYC311 提示下达 71.1%，开放设定 `Open SR` 仍为 0.0%）。移除歧义提示后，五模型在 8,000 组配对上的平均答案召回率从 `Hinted` 的 **74.86%** 暴跌 28.56 个百分点至 `E2E-open` 的 **46.30%**；除 `Claude Haiku 5.5`（Open SR 62.94%，代价是输出长度达 652–1,343 token）外，其余四款模型在 72.8%–82.0% 的真实欠规范查询中都只静默返回单一解读。此外表 IV 显示，随着 Retail（1k→8k 行）与 SF311（500→3k 行）表规模增大，端到端准确率显著下滑（如 Haiku 5.5 在 Retail 上从 37.56% 跌至 7.80%）。

[arXiv:2612.24662v1](https://arxiv.org/html/2612.24662v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

DataAmbigBench 首次在多行业真实分析数据上把“静默假设风险”量化为可复现的跨维度基准，但受测模型档位、纯提示上下文范式与部分子集审计缺口限定了推论边界。

- **边界与混杂**：主评测五款模型均为轻量/迷你档位（`GPT-5 mini`、`Gemini Flash-Lite`、`Claude Haiku`），且解码温度未完全对齐（Gemini 与 Haiku 4.5 设 `T=0`，GPT-5 mini 与 Haiku 5.5 未指定），尚未评测具备代码执行或 SQL 工具循环的旗舰推理代理；`Hinted` 与 `E2E-open` 同时改变了提示与输出 JSON 架构，二者 28.56 pp 差值混杂了格式诱导效应；人工审计（表 V）完成于早期版本，未包含后来加入的 `NYC311` 地理子集，且自然度审查通过率为 85.6%、六项全通过为 80.6%；在表规模扩展实验（表 IV）中，`Haiku 5.5` 出现大比例无效/未完成响应（如 SF311 仅 99–100/200 有效），导致扩展曲线仅具描述性；条件匹配依赖启发式规则（如半数关键词覆盖），对极细微条件表述存在边界误差。
- **未覆盖缺口与下一步**：基准假设所有上下文直接塞入单轮提示，未评测“多轮澄清提问（clarification dialogue）”或“工具调用写 SQL/Python 探索大型数据库”的代理策略，也未包含“无歧义对照查询”以测量模型过度拆解（假阳性歧义报警）的代价；下一步控制应加入无歧义负样本、统一工具执行沙箱与旗舰推理模型矩阵，并补齐对 NYC311 的独立人工质量审计。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.24662v1](https://arxiv.org/html/2612.24662v1) · [GitHub](https://github.com/Ruyu-Li/DataAmbigBench)
