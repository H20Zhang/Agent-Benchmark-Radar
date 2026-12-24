# DataTrace：面向证据支撑根因定位的数据代理基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-13` · [原始来源](https://arxiv.org/html/2611.18926v1)<br>
> **ReAct-DS / GPT-5.6 Sol — Grounded RC@1^g: 0.586** (闭源最佳（RC@1 0.688，CUR 0.148）)；**ReAct-DS / Qwen3.6-27B — Grounded RC@1^g: 0.508** (开源基座最佳（RC@1 0.586，CUR 0.133）)<br>
> <sub>表6，DataTrace-Eval-v1 冻结榜单（64任务×2次=128回合，13环境、9算子，ReAct-DS框架）上的证据门控根因准确率 RC@1^g 与结果准确率 RC@1。<em>冻结榜单13环境按环境聚类95%置信区间在相邻中段模型间重叠，且 ER≥0.5 仅检验单条机械路径访问而非因果证据使用。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](datatrace.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/datatrace.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-13` |
| **核心考察** | 在类型化数据血缘图上评测数据代理的证据支撑根因定位，分离根因准确率与证据路径覆盖度以识别无依据的侥幸猜中。 |
| **评测维度** | `端到端分析` · `数据理解与探索` · `数据工程与 Warehouse` · `数据库与表格` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.18926v1) · [🌐 项目](https://hkustdial.github.io/datatrace/) · [📊 结构化结果 JSON](../data/results/datatrace.json) · [📚 引用 0](https://www.semanticscholar.org/paper/c1ebe56947e1f7e5d4971aff3eefb806679c2127) |
| **相关评测** | [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) · [FDABench2](fdabench2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/datatrace-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/datatrace-light.svg" />
  <img alt="DataTrace 主轨道成绩对比图（Grounded RC@1^g）" src="../assets/charts/datatrace-light.svg" width="100%" />
</picture>

<sub>Grounded RC@1^g · 34 条已记录结果 · 17 个骨干模型 · 已记录最佳：0.586（ReAct-DS / GPT-5.6 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/datatrace.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文问题定义、血缘图构造、CoSE与GRPO训练、冻结榜单及附录A–O（含K/M/N/O统计与消融分析），并核验官方项目页可访问；未复现实验，也未独立检查图表像素。

[arXiv:2611.18926v1](https://arxiv.org/html/2611.18926v1) · [Official project](https://hkustdial.github.io/datatrace/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

DataTrace（已被 KDD 2027 Datasets and Benchmarks Track 录用）将数据库与数据管道代理的评测对象从“最终 SQL 或修复结果是否正确”推进为“证据支撑的根因定位（evidence-grounded root-cause localization）”，显式区分经由检查证据链得出的可靠诊断与仅靠错误文本猜中的无依据答案。

- **类型化血缘图与零人工标注真值**：每个可运行的数据工程工作区被解析为包含 13 类节点（表、列、视图、CTE、约束、执行计划、测试、日志、故障单等）与 6 类边（depends、references、derives、produces、validates、mentions）的血缘图。基准汇总来自 BIRD-CRITIC、Spider2、开源/企业 dbt 仓库、挖掘生产故障与合成场景的 83 个可构建环境（跨 9 个行业）及 21 种故障算子（源数据 6、代码/视图 6、模式 5、约束 3、计划/配置 1）。向健康管道注入受控故障并重跑，即可无需人工标注地机械推导唯一根因节点 `v*`、接受证据路径 `π*` 与推理链 `C*`。例如在表 1 汇率过期案例中，下游收入看板静默偏差 300 万美元（`$124M vs. $127M`），两代理都提交正确根因 `stg_fx_rates`，但仅追踪 `stg_fx_rates → stg_payments → fct_revenue`（`ER=1.0 ≥ 0.5`）的代理获判证据支撑正确（`RC@1^g`），而仅看 KPI 与构建日志直接猜测（`ER=1/3 < 0.5`）的代理被标为侥幸猜中（Lucky Guess, `LG`）。
- **CoSE 协议与过程信号**：论文同时提出生成器-求解器协同协议 CoSE 与基于 Glicko-2 的 `EG-Elo` 评分（仅当 `RC@1=1` 且 `ER ≥ 0.5` 时判求解器胜），并将条件无依据率 `CUR = P(ER < 0.5 | RC@1 = 1)` 用作任务筛选与在线 GRPO 训练信号。
- **相比既有基准的演化**：相比仅判单条 SQL 或终态修复的 BIRD、Spider 2.0、NL2SQL-Bugs、ELT-Bench 与 DSBench，DataTrace 将评测抬升至多工件数据管道系统级诊断；相比面向微服务遥测的 OpenRCA 2.0，它基于确定性数据库血缘图实现可重算、免人工标注的证据路径校验并打通在线策略优化。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

冻结榜单 `DataTrace-Eval-v1` 从 83 环境库中抽取平衡核心子集，严格区分“可用环境构造库规模”与“统一榜单实际评测口径”。

- **冻结榜单配置与模型范围**：表 6 主榜包含 13 个环境（3 个本地 DuckDB 项目与 10 个 BIRD 派生数据仓库）与 9 类故障算子，共 64 个唯一任务 × 2 次重复 = 128 回合/模型（7 款闭源模型共 896 回合，且附录 B.6 明确记录全部 896 回合均设 `n_decoys = 0`）。所有模型共享同一 `ReAct-DS` 工具框架（14 类类型化动作涵盖模式、约束、采样、文档/故障单、SQL、执行计划、构建日志与 `trace_lineage`）、22 步工具预算、温度 0.3（不支持自定义温度的推理端点用默认值）与 1,024 token/轮上限；开源模型在单卡 H200 NVL 上以 vLLM bfloat16 部署。
- **指标体系与独立训练对比**：确定性重算指标包括结果准确率 `RC@1`、证据门控准确率 `RC@1^g`（要求 `RC@1=1` 且 `ER ≥ 0.5`）、证据召回 `ER`、无条件侥幸率 `LG = RC@1 - RC@1^g`、条件无依据率 `CUR = LG / RC@1` 与 `EG-Elo`。需注意：表 6 底部 `qwen3-30b` 的在线 GRPO 行（`n ≈ 500` 匹配留出批）及表 2 自博弈批次采用不同任务分布，不可与冻结 128 回合主榜直接混排；主榜相邻模型的统计检验采用 13 环境聚类 4,000 次 bootstrap 95% 区间（附录 O.1）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表6（DataTrace-Eval-v1 冻结榜单）：64项任务×2次重复=128回合（13环境、9类故障算子，n_decoys=0），统一 ReAct-DS 框架（22步预算、温度0.3或推理默认）；报告结果准确率 RC@1、证据门控准确率 RC@1^g（ER≥0.5）、证据召回 ER、条件无依据率 CUR 与 EG-Elo。

| 模型 | 结果准确率 RC@1 | 证据门控准确率 RC@1^g | 证据召回 ER | 条件无依据率 CUR | EG-Elo |
|---|---|---|---|---|---|
| gpt-5.6-sol | 0.688 | 0.586 | 0.816 | 0.148 | 1588 |
| kimi-k3 | 0.641 | 0.531 | 0.741 | 0.171 | 1532 |
| claude-sonnet-5 | 0.633 | 0.523 | 0.686 | 0.173 | 1524 |
| Qwen3.6-27B | 0.586 | 0.508 | 0.832 | 0.133 | 1508 |
| glm-5.2 | 0.492 | 0.398 | 0.804 | 0.190 | 1396 |
| deepseek-v4-flash | 0.414 | 0.344 | 0.841 | 0.170 | 1340 |
| Qwen3.6-35B-A3B | 0.328 | 0.281 | 0.801 | 0.143 | 1277 |
| qwen3.5-9b | 0.276 | 0.260 | 0.764 | 0.057 | 1255 |
| grok-4.5 | 0.305 | 0.234 | 0.821 | 0.231 | 1229 |
| qwen3.5-35b | 0.242 | 0.219 | 0.774 | 0.097 | 1213 |
| qwen2.5-14b | 0.273 | 0.203 | 0.535 | 0.257 | 1197 |
| gemini-3.5-flash | 0.195 | 0.164 | 0.840 | 0.160 | 1157 |
| qwen3-32b | 0.195 | 0.148 | 0.628 | 0.240 | 1141 |
| qwen3-4b | 0.141 | 0.109 | 0.685 | 0.222 | 1101 |
| qwen2.5-7b | 0.047 | 0.039 | 0.502 | 0.167 | 1029 |
| qwen3-8b | 0.062 | 0.023 | 0.665 | 0.625 | 1013 |
| qwen3-30b | 0.039 | 0.016 | 0.682 | 0.600 | 1005 |

来源：[表 6；表 4 与附录 M/O](https://arxiv.org/html/2611.18926v1)。

- **结果支持的核心结论**：在全部 17 个冻结榜单模型上，结果准确率 `RC@1` 一致高于证据门控准确率 `RC@1^g`；7 款闭源模型平均 `RC@1` 为 0.48，但每模型平均条件无依据率 `CUR` 仍达 0.18（区间 0.148–0.231），说明单纯提升模型能力并未消除无依据猜中。开源模型中 `Qwen3.6-27B`（`RC@1^g = 0.508`，协同演化后在 127 回合达 0.528）已逼近顶级闭源梯队。另在独立留出训练批（表 4，`n ≈ 500`）上，离线 SFT/RWR 反使 `Qwen3-30B-A3B` 的 CUR 从 0.163 恶化至 0.521/0.465，而在环 GRPO 则将 CUR 压低至 0.054（有依据正确占比由 83.7% 升至 94.6%），同时将 `RC@1` 从 0.292 提至 0.367。
- **结构性失败与替代解释**：跨 7 款闭源模型全部 75 例无依据正确均发生在显式报错案例中（`CUR = 75/326 = 0.230`），而 105 例静默漂移正确全部满足证据阈值（`CUR = 0`），说明错误文本线索捷径是无依据猜中的直接成因；同时代理普遍忽视执行计划（最多仅 12% 回合调用 `explain_plan`）与故障单（在默认提示下近乎 0%，经显著性提示后 `gpt-5-mini` 可恢复至 100%，表明部分模态忽视属提示/框架条件效应而非绝对预训练缺陷）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

冻结 128 回合榜单有效区分了能力梯队并揭示了显式报错下的证据捷径，但当前指标度量的是“单条机械路径访问覆盖”，尚不等同于因果推理忠实性。

- **边界与混杂因素**：第一，`ER ≥ 0.5` 仅验证代理访问了预设证据路径节点，不证明决策因果依赖这些观测——附录 O.6 对 `deepseek-v4-flash` 的 55 任务反事实遮蔽试点中，遮蔽黄金证据后仅 2/17（12%）原“有依据正确”回合改变根因提交；第二，当前评分仅承认单条机械接受路径 `π*`，图重构分析（附录 O.8）发现 7/64 任务存在合法最短路径覆盖低于 0.5 的情况；第三，人工专家审计工具（附录 O.7）仅用模拟评分者跑通，尚未完成真实数据工程师标注校验；第四，冻结 13 环境规模下中段相邻模型（如 `kimi-k3` 与 `claude-sonnet-5`、`glm-5.2` 与 `deepseek-v4-flash`）的聚类 95% 区间重叠，且统一 7 模型主榜未启用干扰项（`n_decoys=0`）。
- **未覆盖缺口与下一步控制**：后续版本应将单路径校验扩展为多合法调查路径集合，引入反事实证据扰动作为因果验证控制，补齐数据库专家人工审计以标定 `ER` 高分但证据不足的假阳性，并在冻结榜单中纳入带干扰项任务与更大规模的真实有机生产故障集合。
<!-- EVIDENCE:limitations:END -->
