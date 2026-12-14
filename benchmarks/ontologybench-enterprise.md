# OntologyBench (Enterprise Data)

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-07` · [原始来源](https://arxiv.org/html/2612.10226v1)<br>
> **Claude Code / Claude Opus 5.5 — T1 Objective Score (0–1): 0.588** (12组构建配置最佳（主观 0.644；T2 self 88.0% vs gold 96.5%）)；**Codex / GPT-6.1-sol — T1 Objective Score (0–1): 0.571** (次佳（主观 0.638；T2 self 84.6% 较无本体 86.9% 呈负迁移）)<br>
> <sub>表 7 与表 8：109 个企业数据单元四源等权 T1 11 项客观均分（0–1），以及 311 道下游问答 T2 准确率（%）。<em>数据源复用四个公开基准（83/109 来自 BI-Bench），且未交叉评测全模型×框架矩阵或动态模式演进。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](ontologybench-enterprise.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/ontologybench-enterprise.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-07` |
| **核心考察** | 覆盖 109 个异构企业数据单元与 311 道分析问答的语义层本体闭环评测基准，以物理列锚定的 11 项客观指标贯通本体构建 T1、下游利用 T2 与失败修复 T3。 |
| **评测维度** | `端到端分析` · `数据理解与探索` · `数据工程与 Warehouse` · `业务语义与交付` · `数据库与表格` · `代码与研究仓库` · `多源与异构数据` · `回答质量` · `执行成功` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.10226v1) · [💻 代码](https://github.com/HKUST-KnowComp/OntologyBench) · [📦 数据](https://huggingface.co/datasets/Eason-nuo/OntologyBench) · [📊 结构化结果 JSON](../data/results/ontologybench-enterprise.json) · [📚 引用 0](https://www.semanticscholar.org/paper/084e33cc22ea6567448f08d4a9290b292fd91f28) |
| **相关评测** | [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [FDABench2](fdabench2.md) · [DAComp](dacomp.md) · [DataTrace](datatrace.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ontologybench-enterprise-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ontologybench-enterprise-light.svg" />
  <img alt="OntologyBench (Enterprise Data) 主轨道成绩对比图（T1 Objective Score）" src="../assets/charts/ontologybench-enterprise-light.svg" width="100%" />
</picture>

<sub>T1 Objective Score · 17 条已记录结果 · 4 个骨干模型 · 已记录最佳：0.588（Claude Code / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/ontologybench-enterprise.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 8 节与关键附录（含表 1–2 四源数据与三层金标准本体规模、表 4–5 T3 划分与十一项物理列锚定客观指标、表 6–7 T1 内在构建主表、表 8–10 T2 下游利用与跨构建器/跨模型迁移、表 12–13 T3 反馈修复结果），并核验官方 GitHub 与 HuggingFace 仓库在线可访问；未独立复现实验。

[arXiv:2612.10226v1](https://arxiv.org/html/2612.10226v1) · [Official code](https://github.com/HKUST-KnowComp/OntologyBench) · [Official dataset](https://huggingface.co/datasets/Eason-nuo/OntologyBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

OntologyBench 以企业数据智能体的**语义层与三层可执行本体全生命周期（构建 T1 → 下游利用 T2 → 失败反馈修复 T3）**为测量对象，直接验证自动构建的本体是否既在物理数据上可验证为真，又能真正提升下游分析问答准确率。

- **测量对象与三层金标准构造**：基准汇聚来自 BI-Bench（83 个 Power BI/CSV 单元）、[FDABench](fdabench.md)（10 个 SQLite/Parquet 单元）、RelBench（10 个关系数据库单元）与 [KramaBench](kramabench.md)（6 个多模态/异构文件数据湖单元）的 109 个企业数据单元、2,748 份原始文件与 311 道经审计的分析问答。每个数据单元配备一套经人工核验、采用 Apache Ossie 三层格式的可执行金标准本体：**语义层 S**（1,157 张表、9,235 字段、1,227 条物理连接、533 项衍生指标及解析/粒度规则）、**映射层 M**（1,115 个概念映射及条件多义列绑定）与**本体层 O**（1,303 个实体类型、7,229 条概念关系、2,275 条可在 DuckDB 中验证的执行约束）。任务构成闭环：T1 仅从无链接原始文件构建三层本体；T2 检验给定无本体/自建本体/金标准本体时的下游 311 题问答；T3 基于训练集 118 题失败反馈修复本体，并在同单元（86 题）与跨单元未见库（107 题）上检验泛化。
- **相比既有基准**：相比仅假设现成数据库模式或人工语义层的 [Data Agent Benchmark](data-agent-benchmark.md)、[FDABench](fdabench.md) 与 [KramaBench](kramabench.md)，OntologyBench 首次用**物理列锚定（`(lake_file, source_column)`）**替代脆弱的名称字符串匹配，设计 11 项可执行的客观结构与语义指标，并把“本体静态打分”与“下游问答净收益及负迁移风险”放在同一套防泄露沙箱中闭环评测。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

OntologyBench 在 1,308 次本体构建运行、9,641 次下游问答尝试与 9 组修复配置上横向对比通用编程智能体与专用本体构建框架，严格控制信息泄露与工作区隔离。

- **评测协议与系统矩阵**：T1 覆盖 4 套框架（通用编程智能体 `Claude Code`、`Codex` 与专用构建器 `Auto Ontology`、`OGDA`）× 4 款骨干模型（`Claude Opus 5.5`、`GPT-6.1-sol`、`DeepSeek-V4.1-Flash`、`GLM-5.3-Flash`，形成表 7 共 12 组组合），以跨 4 个数据源等权平均的 11 项客观指标（S 5 项、M 3 项、O 3 项，均在 0–1 范围）为主评价，辅以双裁判主观评分。T2 每次运行在干净只读沙箱中暴露原始文件与脱敏清洗后的 `ontology/` 目录（剔除所有可能泄露考题的审校备注），使用源基准官方指标（BI-Bench/FDABench 为精确表执行准确率 EX，KramaBench 为连续 0–1 分）并以配对显著性检验对比 `none`、`self` 与 `gold`。
- **T3 防泄露边界**：修复阶段仅向修复智能体提供训练集 118 题中求解器答错案例的题面、求解轨迹、参考答案与不匹配细节，严格隐藏 193 道留出题及全部金标准本体，以 McNemar 检验核查修复前后显著性。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表7：OntologyBench T1 本体构建任务跨四个数据源（109 个企业数据单元、2,748 份原始文件）的 11 项物理列锚定客观指标（语义层 S、映射层 M、本体层 O 及总均值 Obj. Avg.）与双裁判主观均值（Subj. Avg.），按客观总均值降序排列。

| 构建器与模型 | S (客观) | M (客观) | O (客观) | Obj. Avg. | Subj. Avg. |
|---|---|---|---|---|---|
| Claude Code + Claude Opus 5.5 | 0.640 | 0.598 | 0.527 | 0.588 | 0.644 |
| Codex + GPT-6.1-sol | 0.561 | 0.597 | 0.555 | 0.571 | 0.638 |
| Claude Code + DeepSeek-V4.1-Flash | 0.567 | 0.562 | 0.474 | 0.535 | 0.592 |
| Codex + DeepSeek-V4.1-Flash | 0.504 | 0.586 | 0.434 | 0.508 | 0.564 |
| Claude Code + GLM-5.3-Flash | 0.509 | 0.534 | 0.454 | 0.499 | 0.584 |
| Codex + GLM-5.3-Flash | 0.338 | 0.393 | 0.275 | 0.335 | 0.359 |
| OGDA + GLM-5.3-Flash | 0.354 | 0.503 | 0.114 | 0.324 | 0.524 |
| OGDA + DeepSeek-V4.1-Flash | 0.343 | 0.489 | 0.097 | 0.310 | 0.495 |
| OGDA + GPT-6.1-sol | 0.342 | 0.477 | 0.091 | 0.303 | 0.501 |
| Auto Ontology + GPT-6.1-sol | 0.233 | 0.455 | 0.086 | 0.258 | 0.434 |
| Auto Ontology + GLM-5.3-Flash | 0.226 | 0.456 | 0.084 | 0.255 | 0.413 |
| Auto Ontology + DeepSeek-V4.1-Flash | 0.220 | 0.455 | 0.079 | 0.252 | 0.396 |

实验给出四项极具冲击力的定量结论：（1）**自动本体构建远未饱和且通用编程智能体完胜专用构建器**：最强组合 `Claude Code + Claude Opus 5.5` 在 11 项客观指标上仅达 **0.588**（主观 0.644），次佳 `Codex + GPT-6.1-sol` 为 **0.571**；而专用构建器 `OGDA`（0.303–0.324）与 `Auto Ontology`（0.252–0.258）全面落后，尤其在异构多文件数据湖 KramaBench 上客观分暴跌至 0.048–0.270（表 6），凸显通用编程智能体灵活编写解析与校验脚本的结构性优势。（2）**金标准本体稳健提分，而自建本体无显著收益甚至负迁移**：表 8 显示人工金标准本体在全部 5 组求解器上显著提升 +8.2 至 +13.2 个百分点（`Claude Code + Opus 5.5` 从 86.5% 升至 96.5%，`Codex + GPT-6.1-sol` 从 86.9% 升至 95.2%），但自建本体无一通过显著性检验，且在 `Codex + GPT-6.1-sol`（86.9% → 84.6%，−2.4 pp）与 `Codex + DeepSeek-V4.1-Flash`（−0.3 pp）上引发负迁移，主因在于错误的解析与连接声明误导下游求解。（3）**T3 反馈修复难以泛化**：表 12–13 表明修复虽能将训练集准确率显著提升多达 +9.3 pp（如 `Codex + GPT` 83.9% → 93.2%），但在 193 道留出题上均无显著正向增益（变化 −2.6 至 +3.1 pp）。

[arXiv:2612.10226v1](https://arxiv.org/html/2612.10226v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

OntologyBench 首次将企业语义层/本体工程的可验证客观质量与下游分析价值打通，但底层数据集复用、模型—框架覆盖不对称与静态快照假设仍构成解释边界。

- **边界与混杂**：109 个数据单元与 311 道 T2 问答全部衍生自四个既有公开基准（BI-Bench、FDABench、RelBench、KramaBench），其中 83/109 单元来自 BI-Bench（仅 6 个数据湖单元来自 KramaBench，需通过等权源平均缓解规模偏斜），难以完全排除前沿模型对原始公开表的预训练记忆；T1 与 T2 的 12 组组合中 `Claude Opus 5.5` 仅与 `Claude Code` 配对、`GPT-6.1-sol` 仅与 `Codex`/专用构建器配对（未交叉测试 `Claude Code + GPT-6.1-sol` 与 `Codex + Opus 5.5`），也未纳入 Gemini 家族模型；此外部分 T1 客观指标依赖 90% 值多重集恢复率或 ≥0.5 Jaccard 等固定阈值，对边界近似方案较敏感。
- **未覆盖缺口与下一步**：当前本体评测面向静态只读文件快照，未覆盖模式漂移下的增量本体演进、多团队权限与口径冲突治理，以及本体置信度标注如何引导下游求解器选择性采信；下一步控制应补充全交叉模型×框架矩阵（含 Gemini/Qwen 家族）、全新私有企业数据湖单元，以及带动态模式变更的在线本体维护轨道。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.10226v1](https://arxiv.org/html/2612.10226v1) · [GitHub](https://github.com/HKUST-KnowComp/OntologyBench) · [HuggingFace](https://huggingface.co/datasets/Eason-nuo/OntologyBench)
