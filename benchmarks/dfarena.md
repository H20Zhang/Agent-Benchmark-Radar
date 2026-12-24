# dfArena：面向跨后端 DataFrame 编程与多轮澄清的智能体评测框架

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-02` · [原始来源](https://arxiv.org/pdf/2612.04701v1)<br>
> **Codex / GPT-6 Astra — DAB Interactive 4-backend Avg: 76.2%** (Clarified 4-backend Avg 84.1%, Direct Avg 76.7%)；**Codex / GPT-6 Astra — PrepBench Interactive 4-backend Avg: 94.9%** (Clarified Avg 96.0%, PWM 代码转译 3-backend Avg 94.5%)<br>
> <sub>表 IV 与表 V，dfArena 472 项精选工作负载（DAB 104 题、PrepBench 295 题、PandasBench 73 题）跨 pandas/Polars/Ibis/PySpark 四个后端的 Pass@1（%）。<em>受 API 额度限制未纳入 Anthropic Claude 系列与 Gemini 模型，所有模型均在 low 推理强度下评测，且交互模式依赖 GPT-6 Astra 驱动的用户模拟器。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dfarena.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dfarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-02` |
| **核心考察** | 跨四个 DataFrame 后端（pandas、Polars、Ibis、PySpark）与三种需求澄清模式（Direct、Interactive、Clarified）的容器化数据编程智能体评测框架。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `数据工程与 Warehouse` · `数据库与表格` · `代码与研究仓库` · `执行成功` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.04701v1) · [💻 代码](https://github.com/luweizheng/dfArena) · [📊 结构化结果 JSON](../data/results/dfarena.json) · [📚 引用 0](https://www.semanticscholar.org/paper/e6ffe1e77d7ed1ad5fa2598ae45030d0447cccf7) |
| **相关评测** | [Data Agent Benchmark (DAB)](data-agent-benchmark.md) · [FDABench2](fdabench2.md) · [AI4Sci-Bench](ai4sci-bench.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dfarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dfarena-light.svg" />
  <img alt="dfArena 主轨道成绩对比图（Pass@1 (%)）" src="../assets/charts/dfarena-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 18 条已记录结果 · 5 个骨干模型 · 已记录最佳：76.2%（Codex (Interactive) / GPT-6 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dfarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 PDF/LaTeX 源码（摘要、引言、问题定义、472 项工作负载筛选与人工核验、RQ1–RQ3 全部实验表格与失败分类、讨论及附录结构），并核验官方 GitHub 仓库可访问（arXiv HTML 渲染在表 III 处截断，已通过原始 PDF 与 LaTeX 源码补全全量数值）；未复现实验。

[arXiv:2612.04701v1](https://arxiv.org/pdf/2612.04701v1) · [Official code](https://github.com/luweizheng/dfArena)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

dfArena 将数据智能体编程评测从“单后端（pandas）单轮静态代码生成”重构为**跨四个异构 DataFrame 后端 × 三种需求信息条件 × 两种工作流场景**的受控实验框架，使“代码实现错误（NA）”与“需求规格/多轮澄清偏差（NH）”得以明确解耦。

- **双场景与人工核验语料**：语料库从 DataAgentBench（104 题，数据库表导出为 Parquet 并移除库专有提示）、PrepBench（295 题，将 Tableau Prep 指令改写为 DataFrame 任务并保留真实业务歧义）与 PandasBench（73 项 Kaggle 真实 notebook 工作流）精选并经人工逐题核验题目描述、业务规则与参考答案，共 472 项工作负载覆盖 12 个应用领域。两类核心场景为：（1）**自然语言驱动的 DataFrame 生成（NLDG）**，对照初始直给（`Direct`）、允许向用户模拟器多轮提问（`Interactive`）与前置完整业务规则（`Clarified`）三种模式，并跨 pandas 2.3.3、Polars 1.39.3、Ibis 12.0.0（DuckDB 1.5.1）与 PySpark 4.2.0 四个后端执行；（2）**Pandas 工作流迁移（PWM）**，对比直接代码转译与先恢复自然语言规格再生成的语义重建。
- **双轨失败归因体系**：对 NLDG 区分智能体侧 6 类失败（`NA1–NA6`：规划、数据理解、算子逻辑、流程编排、输出交付、未完成）与人类/规格侧 3 类失败（`NH1–NH3`：任务规则不清、输出约定不清、澄清回复偏差）；对 PWM 区分 `P1–P7`（隐含 pandas 默认语义差异、数据解析、算子错误、流程错误、未完成、延迟求值未物化、规格失真）。
- **相比既有基准的演化**：相比仅测单步代码片段的 DS-1000 或聚焦单后端 pandas 执行的 DataAgentBench 与 DA-Code，dfArena 首次将多后端 API/执行语义迁移一致性（`All 4` / `All 3` 跨后端全通率）、多轮用户澄清净收益（`G_rel`）与多框架（Codex、OpenCode、Claude Code）成本帕累托前沿纳入同一可执行容器评测体系。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

全部运行在隔离 Docker 环境（Python 3.11.15）内执行，生成程序冻结后相对私有参考输出做确定性验证（DAB 使用任务验证器，PrepBench 使用检查文件/列/行数/键值/类型与排序契约的可配置表比较器，PandasBench 对齐源 notebook 单元输出），不向智能体回传评测反馈。

- **模型、框架与运行规模**：主 NLDG 评测共执行 20,400 次运行（DAB 104 题涵盖 5 款模型 × 3 模式 × 4 后端 = 6,240 次；PrepBench 295 题涵盖除 GPT-5.5 外的 4 款模型 = 14,160 次），另含 876 次 PWM 转译运行（73 题 × 4 模型 × 3 目标后端）与 5,760 次三框架匹配对照（Codex、OpenCode、Claude Code）。所有模型均固定 `reasoning effort = low`；Interactive 模式统一由 `GPT-6 Astra` 充当用户模拟器依据隐藏的业务规则库作答。
- **受控技能与成本口径**：在 15 题 DAB 缺规则子集（720 条记录）上检验复用澄清技能（`A2` 对比无技能 `A1`）；API 成本按 2026-11-26 公开定价统计全部保留运行（含失败尝试），计算单正确结果摊薄成本 `C_correct`，但不含模拟器与人工规格编写成本。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表IV（NLDG，DAB n=104 题，跨 pandas / Polars / Ibis / PySpark 四个后端）：5款模型在 low 推理强度下于 Direct、Interactive 与 Clarified 三种信息模式的四后端均值 Pass@1（%）及 Clarified 模式下四后端全通率 All 4（%）。

| 模型 | Direct 均值（%） | Interactive 均值（%） | Clarified 均值（%） | Clarified 四后端全通（%） |
|---|---|---|---|---|
| GPT-6 Astra | 76.7 | 76.2 | 84.1 | 80.8 |
| GPT-6.1 Sol | 68.3 | 70.4 | 79.8 | 72.1 |
| GPT-5.5 | 57.9 | 61.1 | 68.5 | 55.8 |
| Kimi K3 | 54.8 | 59.4 | 61.1 | 39.4 |
| GLM-5.3 | 51.4 | 55.3 | 60.6 | 33.7 |

来源：[表 IV；表 V–VII 与第 IV-B 至 IV-D 节](https://arxiv.org/pdf/2612.04701v1)。

- **结果支持的核心结论**：（1）**瓶颈从代码实现转向需求理解**：在 Clarified 模式下，`GPT-6 Astra` 的四后端均值达 DAB 84.1%（`All 4` 80.8%）与 PrepBench 96.0%（`All 4` 92.5%），其自身实现错误（NA）仅占 5.5%（DAB）和 1.8%（PrepBench），剩余失败中 65.2%（DAB）与 55.3%（PrepBench）来自规格歧义（NH）；相反，开源模型 `Kimi K3` 与 `GLM-5.3` 在 Clarified 模式下仍存在大量算子与语义实现错误（PrepBench 上 PySpark 较 pandas 分别低 11.9 与 10.8 pp，PWM 三后端全通率仅 31.5% 与 12.3%，对比 `GPT-6 Astra` 的 87.7%）；（2）**澄清的双刃剑效应与技能饱和**：在高度依赖隐含业务规则的 PrepBench 上，Interactive 将 `GPT-6 Astra` 从 54.8% 提升至 94.9%（相对净收益 `G_rel = 97.3%`），但在 DAB 上却从 76.7% 略降至 76.2%（`G_rel = -6.5%`，43 项变通却有 45 项退化），表明模糊的用户回复会干扰强模型独立探索；在 15 题缺规则受控实验中，澄清技能将 `Kimi K3` 提升 +10.0 pp（31→37/60，但每正确结果成本由 $0.477 升至 $0.522），而对 `GPT-6 Astra` 无额外精度收益（均 56/60）；（3）**框架汇总接近但任务分歧大**：在 5,760 次三框架匹配运行中，Codex、OpenCode 与 Claude Code 的汇总 Pass@1 极差仅 1.50–2.78 pp，但 DAB 上 `GLM-5.3` 与 `Kimi K3` 的逐配置分歧率高达 38.06%。
- **最强替代解释**：DAB 上 `Interactive` 相对 `Direct` 的退化部分由单一用户模拟器（`GPT-6 Astra`）的回复措辞引发，未必等价于真实领域专家的交互质量；且 `PWM` 语义重建与代码转译使用了经人工审查与资产修订后的保留运行，原文明确提示两者不构成严格因果对照。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

dfArena 清晰刻画了跨 DataFrame 后端的代码实现能力跃迁与多轮澄清的收益边界，但其模型覆盖、交互保真度与大规模分布式数据性能仍有明确边界。

- **边界与混杂因素**：第一，受 API 预算限制，全部实验缺失 Anthropic Claude 与 Google Gemini 家族模型（且 `GPT-5.5` 未在 PrepBench 上运行），并全部锁定 `reasoning effort = low`，高推理强度下的成本-精度前沿尚待补测；第二，`Interactive` 模式由 `GPT-6 Astra` 驱动的模拟用户作答，当 `GPT-6 Astra` 同时作为被测模型时存在同族语用偏好混杂；第三，472 项工作负载均源自公开基准（DAB、PrepBench、PandasBench）且在单机 Docker 小中等规模数据上运行，未能衡量真实 TB 级分布式集群上的 PySpark 执行优化与内存溢出鲁棒性，亦未覆盖简单 ReAct 等非成熟编程框架基线。
- **未覆盖缺口与下一步控制**：下一步应在统一高/中/低推理预算下纳入 Claude 与 Gemini 家族模型，引入跨模型异构用户模拟器与真实人类分析师对照以分离模拟偏差，并在多节点真实大数据规模下同步评测执行正确性与作业运行性能（延迟、Shuffle 开销与 OOM 率）。
<!-- EVIDENCE:limitations:END -->
