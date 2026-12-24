# MoL-SQL：面向混合语言 Text-to-SQL 的可控因子基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-17` · [原始来源](https://arxiv.org/html/2611.22333v1)<br>
> **DeepEye-L+DFS / Qwen3.6-35B-A3B — MoL-Cube EX: 55.4%** (数据库接地流水线最高（Δ_V +1.0）)；**FS / Gemini 3.1 Pro — MoL-Cube EX: 49.1%** (Few-Shot 模型最高（Δ_V +10.4）)<br>
> <sub>表IV与表V，MoL-Cube 因子划分（480逻辑题×8种语言组合=3,840实现）上的执行准确率 EX（%）：匹配 Few-Shot 下8款模型与数据库接地流水线对比。<em>仅覆盖英汉双语与 SQLite 且 MoL-Cube 人为富集含值映射（69%），诊断幅度不代表真实生产流量均值。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mol-sql.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mol-sql.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-17` |
| **核心考察** | 在固定逻辑任务下独立切换问题、模式与存储值语言，通过执行等价迁移构建可控的混合语言 Text-to-SQL 诊断基准。 |
| **评测维度** | `Text-to-SQL` · `数据理解与探索` · `数据库与表格` · `执行成功` · `鲁棒性与安全` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.22333v1) · [💻 代码](https://github.com/MoL-SQL/MoL-SQL) · [📊 结构化结果 JSON](../data/results/mol-sql.json) · [📚 引用 0](https://www.semanticscholar.org/paper/18bcb8e27c8ce23a57cbdc8e461b8befa203df72) |
| **相关评测** | [BIRD-FanOut & GrainTraps](bird-fanout-graintraps.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [BIRD](bird.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mol-sql-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mol-sql-light.svg" />
  <img alt="MoL-SQL 主轨道成绩对比图（Execution Accuracy EX (%)）" src="../assets/charts/mol-sql-light.svg" width="100%" />
</picture>

<sub>Execution Accuracy EX (%) · 22 条已记录结果 · 8 个骨干模型 · 已记录最佳：55.4%（DeepEye-L+DFS / Qwen3.6-35B-A3B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mol-sql.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文问题定义、MoL-Migration 构造流水线、人工质量评估、模型与方法实验及局限性讨论，并核验官方 GitHub 仓库可访问；未复现实验，也未独立检查图表像素。

[arXiv:2611.22333v1](https://arxiv.org/html/2611.22333v1) · [Official code](https://github.com/MoL-SQL/MoL-SQL)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

MoL-SQL 将多语言 Text-to-SQL 的测量对象从“仅翻译用户问题”重构为可控的混合语言因子设计 `L = (ℓ_Q, ℓ_S, ℓ_V)`，在保持逻辑意图、数据库语义与黄金查询结果完全不变的前提下，独立切换问题（Q）、模式标识符（S）与存储值（V）的语言，以精确定位跨语言掉分根源。

- **MoL-Migration 执行等价迁移与四级实体难度**：流水线迁移五套互补源基准的留出集——Spider、KaggleDBQA、BIRD mini-dev、EHRSQL（可回答子集）与中文金融基准 BULL（共 44 个逻辑 SQLite 库，产出 176 个语言变体）。系统先通过显式外键与 ≥30% 重叠度隐式边聚合列簇，由 `Qwen3-Plus` 在表列上下文中构建统一实体映射表 `M = M_S ∪ M_V`（200 张表、1,600 列、11,929 个值与 312 个保持不变的代码/ID 固定字面量）；随后同步迁移表列、CHECK 约束、视图并基于 AST 作用域重写黄金 SQL，强制每条实现通过 `Exec(Y', D') ≅ M(Exec(Y, D))` 执行等价检验，再依据校验后的 SQL 反向生成目标语言问题。每个跨语言实体映射被划分为 4 个难度层级（表 I）：Level 0 不变项（日期/编号）、Level 1 词典直译、Level 2 外部惯例（如音译/专名 `JetBlue Airways` ↔ `捷蓝航空`、医学缩写 `HGB`）、Level 3 库内特定编码与隐含约定（如 `Admission = '+'`）。
- **双划分设计与质量检验**：`MoL-Full` 保留全部 4,223 逻辑题在 4 种耦合配置下的 16,892 条实现；`MoL-Cube` 从五源各均衡抽取 96 题（480 逻辑题）展开全部 `2×2×2` 共 3,840 条实现（含 69% 含值变体与 117 条纯模式对照题）。3 名双语 SQL 标注者对 100 条抽样实现的 1–5 分人工评测达到语义保真 4.57、自然度 4.60、实体接地 4.27。
- **相比既有基准的演化**：相比仅译问题的 CSpider（近 1/5 黄金 SQL 因库值未同步迁移返回空集）与 MultiSpider（保留英文实体规避跨语值匹配），以及跨不同题集测中英文的 FinSQL 与 TACO，MoL-SQL 消除翻译伪影并在同题配对上分离 `Δ_Q`、`Δ_S` 与 `Δ_V`。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主模型比较在 `MoL-Cube`（3,840 实现）上对 8 款模型统一施加相同的 5-shot Spider 英文示例提示（FS），以隔离纯模型能力；方法族比较选取两个小激活参数开源骨干 `Qwen3.6-35B-A3B`（35B/3B）与 `DeepSeek-V4-Flash`（284B/13B）保证全套方法评测可复现。

- **四类方法族与指标口径**：（1）纯生成：零样本 `ZS`、固定示例 `FS`、零样本思维链 `ZS-CoT`、检索示例思维链 `DFS-CoT`；（2）语言对齐：`QTrans`（同调用内先将问题译为数据库语言再生成 SQL）；（3）值访问：`DFS-CoT+VR`（加入 DeepEye-SQL 的目标库值检索结果）；（4）数据库接地流水线：`DeepEye-L` 与 `DeepEye-L+DFS`（含模式链接、值检索、三生成器、修订与选择，受算力预算限制仅在 `Qwen3.6-35B-A3B` 上运行）。主指标为执行准确率 `EX (%)`，配合组件主效应落差 `Δ_Q / Δ_S / Δ_V`、定向跨接代价 `B^c_{d,t}` 与字面接地准确率 `LGA`（下界）。
- **零跨接控制校验**：在无需跨语言值桥接的配对单元格及 117 条纯模式对照题上，20 组运行的 `Δ_V` 落于 `-1.6` 至 `+3.1` 百分点之间且逼近零，验证观测量差来自跨语言实体桥接而非迁移错误。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表IV（MoL-Cube，480逻辑任务×8种Q/S/V语言组合=3,840实现）：8款模型使用完全相同的5条英文Spider示例Few-Shot提示（FS），报告执行准确率 EX（%）及问题、模式、存储值三项主效应语言落差 Δ_Q / Δ_S / Δ_V（百分点，正值表示英文更易）。

| 模型 | EX（%） | Δ_Q（pp） | Δ_S（pp） | Δ_V（pp） |
|---|---|---|---|---|
| Gemini 3.1 Pro | 49.1 | +0.4 | +2.2 | +10.4 |
| Claude Sonnet 4.6 | 44.4 | +0.2 | +4.2 | +7.1 |
| GPT-5.5 | 44.1 | +1.8 | +1.4 | +7.0 |
| DeepSeek-V4-Pro | 42.7 | +1.9 | +4.5 | +6.5 |
| Qwen3.6-27B | 42.4 | -0.4 | +2.4 | +6.1 |
| Qwen3.5-397B-A17B | 41.5 | +1.2 | +3.0 | +5.4 |
| DeepSeek-V4-Flash | 40.4 | +0.1 | +4.8 | +6.0 |
| Qwen3.6-35B-A3B | 39.8 | +0.9 | +1.8 | +4.5 |

来源：[表 IV；表 V–VI 与第 V-B 至 V-G 节](https://arxiv.org/html/2611.22333v1)。

- **结果支持的核心结论**：（1）更强模型反而拉大值语言落差——8 款模型的总 EX 与 `Δ_V` 呈极强正相关（Spearman `ρ = 0.98`，剔除语码混用题仍为 `0.85`），因规模提升在英文值单元带来 +12 点增益而在中文值单元仅 +6 点；（2）模式落差 `Δ_S` 不依赖问题语言（即便中文提问，英文模式在全部 8 款模型上仍优于中文模式），而值落差呈强不对称性（英文提及匹配中文库值掉分 10.1–23.3 点，反向仅 -1.6 至 +4.5 点）；（3）数据库值接地胜过模型规模与问题翻译（表 V）：`QTrans`（39.0% / 41.4%）无法提升总 EX，`DFS-CoT`（45.6% / 46.4%）未缩小 `Δ_V`，而加入目标库值检索的 `DFS-CoT+VR` 在 `DeepSeek-V4-Flash` 上达 51.2%（超过 FS 下的 `Gemini 3.1 Pro` 49.1%），完整接地流水线 `DeepEye-L+DFS` 在 `Qwen3.6-35B-A3B` 上达到 55.4% 并将 `Δ_V` 压至 `+1.0`（错语字面量由 33%–34% 降至 7%）。
- **最强替代解释**：52 条在中文问题中保留英文原名（如“JetBlue Airways”）的语码混用题显著放大了汇总 `Δ_V`（该子集 `Δ_V` 达 +23.6 至 +54.3 点，剔除后总 `Δ_V` 降至 +1.8 至 +5.1 点）；此外 `MoL-Cube` 刻意富集了含值题（69% 对比 `MoL-Full` 的 21%），其绝对 EX 偏低（`MoL-Full` 下 `DFS-CoT` 为 52.3% 对比 `MoL-Cube` 的 45.6%–46.4%）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

MoL-SQL 精准拆解了英汉双语 SQLite 场景下的模式与值跨语言落差，但尚不能直接推广至全部语种、企业级多方言数据库或真实未见业务库分布。

- **边界与混杂因素**：第一，基准仅覆盖英汉双语与 SQLite 单一数据库方言，执行等价性仅在单一静态数据库状态下核验，不保证所有数据库状态下的通用等价；第二，底层 44 个数据库均源自公开基准（Spider/BIRD/KaggleDBQA/EHRSQL/BULL），模型预训练曝光可能抬升英文单元基线从而间接放大 `Δ_V`；第三，实体映射表、目标问题与初始难度标注由 `Qwen3-Plus` 辅助生成（虽经确定性检查与人工抽检/复核），且 `DeepEye-L` 仅在单一骨干 `Qwen3.6-35B-A3B` 上完成测试，缺乏组件级精细消融；第四，Level 3 英译中值映射仅 32 题，样本量偏小尚不足以得出稳健估计。
- **未覆盖缺口与下一步控制**：下一步应将独立 `Q/S/V` 因子设计拓展至更多非汉英语对及 PostgreSQL/DuckDB 等复杂方言，在防污染的全新私有数据库上构建更大规模的 Level 3 数据库专有编码测试集，并在多骨干上对模式链接、跨语值检索与修订模块做逐项对齐消融。
<!-- EVIDENCE:limitations:END -->
