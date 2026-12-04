# BIRD-Persona：面向用户画像措辞与 SQL/pandas 跨范式分析代码生成的诊断基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-21` · [原始来源](https://arxiv.org/html/2611.28542v1)<br>
> **Gemini-2.5-Pro — Pooled SQL Execution Accuracy: 0.765** (SE 0.004，汇总 pandas 0.714)；**All-Model Mean (Expert Persona) — SQL / pandas Execution Accuracy: 0.889 / 0.766** (对比 Novice 画像 SQL 0.561 / pandas 0.494)<br>
> <sub>表 5 与表 6，BIRD-Persona 1,517 项有效任务 × 3 类用户画像 × 3 种 Schema 变体 × 2 种代码范式 × 9 款 LLM（共 245,592 次评测）。<em>Expert 与 Novice 改写同时改变措辞长度与信息显式度（均值 57.6 词 vs 14.3 词），且基础任务继承自公开 BIRD-Python 开发集。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](bird-persona.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/bird-persona.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-21` |
| **核心考察** | 在 1,534 项对齐 SQL 与 pandas 参考实现的 BIRD-Python 任务上扩展新手/专家用户画像改写、三类 Schema 表示与 8 维查询结构复杂度的跨范式分析代码诊断基准。 |
| **评测维度** | `Text-to-SQL` · `数据代码生成` · `业务语义与交付` · `数据库与表格` · `执行成功` · `鲁棒性与安全` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.28542v1) · [📊 结构化结果 JSON](../data/results/bird-persona.json) · [📚 引用 0](https://www.semanticscholar.org/paper/4e2895548b3aea2b06dc48facd812f63a3fdcd63) |
| **相关评测** | [BIRD-FanOut & GrainTraps](bird-fanout-graintraps.md) · [WarehouseReliabilityBench](warehouse-reliability-bench.md) · [DDR-Bench](ddr-bench.md) · [Data Agent Benchmark (DAB)](data-agent-benchmark.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bird-persona-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bird-persona-light.svg" />
  <img alt="BIRD-Persona 主轨道成绩对比图（Execution Accuracy）" src="../assets/charts/bird-persona-light.svg" width="100%" />
</picture>

<sub>Execution Accuracy · 18 条已记录结果 · 9 个骨干模型 · 已记录最佳：0.765（Zero-Shot SQL (Pooled) / Gemini 2.5 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/bird-persona.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（摘要、引言、BIRD-Persona 改写与 Persona Score 定义、8 维 SQLGlot 结构复杂度特征、3 种 Schema 表示、混合效应逻辑回归建模、表 1–8 实验结果及附录盲审与局限性说明），并核验 Hugging Face 官方数据集页面可访问；未复现实验。

[arXiv:2611.28542v1](https://arxiv.org/html/2611.28542v1) · [HuggingFace Dataset](https://huggingface.co/datasets/optum-cognition-lab/BIRD-Persona)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

BIRD-Persona 在对齐 SQL 与 pandas 参考实现的 BIRD-Python 基础上，首次将**用户画像措辞显式度**设为受控实验轴，并联合 Schema 丰富度与算子级 AST 结构特征，把评测焦点从单一聚合准确率转向“何时 SQL 明显优于 pandas、何时差距反转”的归因诊断。

- **三类受控用户画像与 Persona Score（PS）**：基于 1,534 项 BIRD-Python 任务（跨 11 个数据库、75 张表、798 列；剔除 17 条缺金标 SQL 与 1 条缺问题后，分析有效样本为 1,517 项），为每题保留 `Original` 并由未参测的 `GPT-5.2` 生成 `Novice`（业务口吻、隐含粒度与空值处理）和 `Expert`（显式点名表列、常量格式、排序与输出约定）两版等价改写。通过基于 SQL token 贪心字符匹配的 `Persona Score` 量化显式度：`Novice` 均值 0.567（14.3 词）、`Original` 0.635（14.5 词）、`Expert` 0.960（57.6 词），并对 250 组三元组（150 随机 + 100 定向）做了盲态人工质量审计。
- **三类 Schema 表示与 8 维结构复杂度（SCS）**：每个数据库提供 `Original DDL`、带行列统计与采样值的数据画像目录 `Schema`、以及由 GPT-5.2 补全列/表摘要的 `SchemaLLM`；同时利用 SQLGlot 将每条金标 SQL 解析为 8 维特征（不同列数、表数、WHERE 谓词、连接数、聚合、标量函数、CTE、嵌套子查询），等权求和得 `SCS`（范围 2–50，中位数 11）并附带算子标签。
- **相比既有基准的演化**：区别于仅评单一语言范式的 BIRD、Spider 2.0 或 DS-1000，以及尚未拆分用户提问风格的 BIRD-Python，BIRD-Persona 借助按任务和数据库设随机效应的分模型混合效应逻辑回归，得以剥离任务固有难度与库级相关性，精确估计画像、Schema 与算子结构对 SQL–pandas 范式差距的交互作用。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测在 9 款闭源与开源 LLM 上运行完整笛卡尔积：2 种代码目标（SQLite 执行 SQL vs CSV 表执行 pandas）× 3 类画像（Original、Novice、Expert）× 3 种 Schema 表示（Original DDL、Schema、SchemaLLM），共计 `245,592` 次评估（每模型 27,288 次，每模型-范式对 13,644 次）。

- **模型覆盖与判分口径**：覆盖 `Gemini-2.5-Pro`、`Gemini-2.5-Flash`、`GPT-5.1`、`GPT-5-Mini`、`Qwen3-14B`、`Qwen3-8B`、`Qwen3-Coder-30B`、`Gemma-4-26B` 与 `GLM-4-32B` 共 9 款系统，在支持处统一启用确定性解码，使用 BIRD-Python 语义等价执行协议判定二元 `is_correct`，并全量留存生成代码、执行输出、错误类型与耗时元数据。
- **统计建模控制**：对每款模型单独拟合主混合效应模型（含 `pandas`、`PS`、`SCS`、`Schema`/`SchemaLLM` 及其与 `pandas` 交互项，附题目随机截距/范式随机斜率及数据库随机截距）与聚焦结构分解模型（拆分子查询、选中列对数计数、标量函数与连接数四项交互），所有显著性经 FDR 校正并补充原始命名 token 数量控制检验。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表5与表7（BIRD-Persona 1,517 项有效任务 × 3 画像 × 3 Schema = 13,644 次/模型-范式）：9款 LLM 的汇总 SQL 执行准确率、汇总 pandas 执行准确率（括号内二项标准误均为 0.004）以及主混合效应逻辑回归中 pandas 相对 SQL 的主效应对数优势比（pandas log-odds）。

| 模型 | SQL 执行准确率 | pandas 执行准确率 | pandas 对数优势比 |
|---|---|---|---|
| Gemini-2.5-Pro | 0.765 | 0.714 | -1.39 |
| Gemini-2.5-Flash | 0.741 | 0.674 | -1.10 |
| GPT-5.1 | 0.721 | 0.634 | -1.51 |
| GPT-5-Mini | 0.714 | 0.612 | -1.34 |
| Qwen3-14B | 0.690 | 0.500 | -1.82 |
| Qwen3-8B | 0.690 | 0.574 | -1.23 |
| Qwen3-Coder-30B | 0.688 | 0.477 | -2.25 |
| Gemma-4-26B | 0.623 | 0.666 | 0.02 |
| GLM-4-32B | 0.621 | 0.587 | -0.65 |

来源：[表 5 与表 7；表 6、表 8 及第 3.5 节](https://arxiv.org/html/2611.28542v1)。

- **结果支持的核心结论**：（1）**SQL 领先 pandas 的范式差距在 8/9 款模型上稳健成立**：SQL 较 pandas 高出 0.034（`GLM-4-32B`）至 0.210（`Qwen3-Coder-30B`），经混合效应控制后 8 款模型的 `pandas` 主效应仍显著为负（-0.65 至 -2.25）；唯独 `Gemma-4-26B` 反向出现 pandas 高于 SQL（0.666 vs 0.623，交互调整后 +0.02），主要源于其 SQL 执行报错率高达 16.4%（对比 pandas 9.8%）；（2）**用户画像带来最大幅度跃迁且更利于 SQL**：跨模型汇总（表 6），`Expert` 达 0.889 SQL / 0.766 pandas，远高于 `Original`（0.634 / 0.553）与 `Novice`（0.561 / 0.494），且 `pandas × PS` 交互在 8/9 款模型上为负（-0.52 至 -0.96），表明显式 schema 信息更容易直接映射为声明式 SQL 子句；（3）**Schema 扩充收益微弱且结构复杂度分维度分化**：三种 Schema 变体总体几乎无差别（SQL 0.704 / 0.691 / 0.689；pandas 0.608 / 0.602 / 0.604）；算子分解（表 8）揭示选中列数负担（`pandas × COLUMN`）在 8/9 款模型上拉大 pandas 劣势，而嵌套子查询（`pandas × SUBQUERY`）在全部 9 款模型上呈正交互（+0.18 至 +2.39），因过程式 DataFrame 流水线天然适合分步拆解嵌套查询。
- **最强替代解释**：表 6 中 `Expert` 相对 `Novice` 高出逾 32 个百分点的提升，不能归因于单纯的“语域风格”差异，因为 `Expert` 提示平均长约 57.6 词且显式给出了表列名、过滤常量与排序约定，而 `Novice` 仅 14.3 词且存在少量欠定样本（随机 150 题盲审中 8 条新手改写被裁定为欠定）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

BIRD-Persona 为用户画像敏感度与 SQL/pandas 范式选型提供了迄今最系统的因子化诊断数据集与回归框架，但改写信息量混杂、单生成器偏差与旧库污染风险构成明确边界。

- **边界与混杂因素**：第一，`Expert` 与 `Novice` 同时改变了语言风格、提示长度与显式信息量，尚未做等长、固定信息量的纯语域消融；第二，全部画像改写与 `SchemaLLM` 描述均由单一模型 `GPT-5.2` 生成，可能引入特定词法分布偏好，且与参测的 `GPT-5.1`、`GPT-5-Mini` 同属 OpenAI 家族（尽管实证中 `SchemaLLM` 对该两款模型未呈显著正向优势）；第三，底层任务全部继承自公开 BIRD 开发集（11 个数据库），预训练暴露既可能抬高绝对分数，也可能是 `Schema`/`SchemaLLM` 边际收益接近于零的原因之一；第四，全量评测为单轮离线代码生成（非多轮执行纠错智能体），且全部回归结论属观察性关联而非严格因果机制。
- **未覆盖缺口与下一步控制**：下一步应引入私有未见数据库（含不透明企业缩写字段）检验 `SchemaLLM` 真实价值，构造固定信息量与长度的纯语域对照集，采用多模型混合生成器降低风格偏差，并扩展至允许查看报错与数据探查的多轮 SQL/pandas 智能体比较。
<!-- EVIDENCE:limitations:END -->
