# StatValidBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-16` · [原始来源](https://arxiv.org/html/2612.26972v1)<br>
> **StatValidAgent · GPT-5 mini — Simulation Supported Rate (%): 97.2%** (70/72（Generic 66/72 = 91.7%；6 模型均值 74.1%→85.4%）)；**StatValidAgent · Claude Opus 4.7 — Public-Data Supported Rate (%): 95.0%** (19/20（Generic 17/20 = 85.0%；4 模型均值 73.8%→86.3%）)<br>
> <sub>第 5.2 节与附录表 A1：72 道六类统计陷阱受控模拟题及 20 道公开数据迁移题的结论支撑率（确定性答案键，单次运行）。<em>主分仅核验最终分类选项而不检查中间分析轨迹，每条件单次运行且对比脚手架为作者适配版。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](statvalidbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/statvalidbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-16` |
| **核心考察** | 评测数据分析代理在 72 道六类统计陷阱模拟题（可执行参考答案）与 20 道统计专家复核公开数据题上的统计结论支撑度，区分代码跑通与统计推断有效。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `统计与因果` · `代码与研究仓库` · `回答质量` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.26972v1) · [💻 代码](https://github.com/liangyou03/StatValidBench) · [📊 结构化结果 JSON](../data/results/statvalidbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/bad967a4fc6dce3dfc5a738a4166f3117e9b260d) |
| **相关评测** | [AI4Sci-Bench](ai4sci-bench.md) · [DeltaScience](deltascience.md) · [HEP-Ex-Bench](hep-ex-bench.md) · [StructReveal-Bench](structreveal-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/statvalidbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/statvalidbench-light.svg" />
  <img alt="StatValidBench 主轨道成绩对比图（Supported-Answer Rate (%)）" src="../assets/charts/statvalidbench-light.svg" width="100%" />
</picture>

<sub>Supported-Answer Rate (%) · 36 条已记录结果 · 5 个骨干模型 · 已记录最佳：97.2%（StatValidAgent / GPT-5-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/statvalidbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 7 节与附录 A.1–A.7（含表 1 六类统计陷阱与可执行参考分析、第 5.1–5.3 节六模型 72 题模拟配对结果与四框架对比、附录表 A1 四模型×四框架在 72 模拟题与 20 公开数据题上的完整支撑计数、表 A2 案例对照及人工审计流程），并核验官方 GitHub 代码与数据仓库在线可访问；未独立复现实验。

[arXiv:2612.26972v1](https://arxiv.org/html/2612.26972v1) · [Official code & data](https://github.com/liangyou03/StatValidBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

StatValidBench 以**数据分析代理的统计结论支撑度（Statistical Conclusion Support）**为测量对象，直接检验代理能否打通“研究设计上下文 → 统计方法选择与执行 → 决策相关数值证据 → 最终分类结论”的完整推断链，而不仅仅关注代码能否跑通或流程是否完成。

- **两轨构造与六类统计陷阱**：每道任务包包含原始 CSV 数据 `D_t`、科学问题 `Q_t`、变量与研究设计说明 `M_t`（定义独立分析单元、目标估计量、分组/重复测量、调整变量或确认样本划分，但不点名陷阱类型或指定统计方法）及固定选项 `A_t`（方向题为 `positive`/`negative`/`none`，统一采用双侧 `α=0.05` 决策阈；预测题为 `target met`/`target not met`）。基准分为两个不混池的子集：（1）**72 道受控模拟题**，覆盖六类经典统计有效性陷阱（表 1）：多重检验校正（Benjamini–Hochberg）、混杂调整（基线严重度回归调整）、分组交叉验证（按 `participant_id` 防泄露 AUC）、暴露率归一化（`count/exposure` 率差）、目标总体加权标准化（等权分层方差传播）与选择后推断（独立确认样本检验），每类 12 题（6 标准 + 6 困难）且答案键由预设可执行参考代码直接重算；（2）**20 道公开数据迁移题**，复用 12 份 BLADE 公开表格（58–2,568 行）重写问题与研究背景并隐藏原始论文/数据集名，每题结合两套预设统计规范与统计专家人工复核确认答案键（9 正、2 负、9 无方向支撑）。
- **相比既有基准**：相比侧重代码执行或工作流完成的 [DSGym](dsgym.md) 与 [DA-Code](da-code.md)、对比分析选择一致性的 BLADE、以及聚焦抽象规则或静态因果问答的 [StatABench](statabench.md)、[StatFormBench](statformbench.md) 与 [CausalDS](causalds.md)，StatValidBench 将多重比较、分层加权、分组验证与选择后确认嵌入可执行表格分析闭环，以确定性结论匹配替代 LLM 裁判。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

StatValidBench 通过“六模型主对照 + 四模型×四框架迁移对照”两套受控协议，把基础模型能力与统计工作流脚手架的贡献清晰分离。

- **受控实验协议**：主对照在 6 款模型（`Claude Opus 4.7`、`DeepSeek V4 Pro`、`Gemini 2.5 Flash`、`GPT-4o mini`、`GPT-5 mini`、`Qwen3 Coder Next`）上对比共享同一基础模型、任务包与本地代码执行工具的 `Generic Agent` 与四阶段结构化 `StatValidAgent`（Task Interpreter → Design Auditor → Analysis Engine → Evidence Record & Answer-Support Check），共 864 次运行（432 组配对），以 6 个模型配对差值的双侧 95% t 区间评估整体增益。次对照在 4 款模型上横向比较 `Generic Agent`、`StatValidAgent`、`CodeAct` 与 `ScienceAgent Self-Debug` 在全部 72 模拟题与 20 公开数据题上的表现（1,472 次运行）。
- **确定性评分与审计**：主分数仅比对代理选出的最终分类答案 `a_t` 与隐藏固定答案键 `y_t`（避免 LLM 裁判偏置），同时保存声明句、数值证据与执行轨迹供两名统计评审在本地离线工具中进行人工抽查与分歧裁决（附录 A.4）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

附录表 A1：四款模型在 Generic Agent (G)、StatValidAgent (S)、CodeAct (C) 与 ScienceAgent Self-Debug (D) 四种脚手架下，于 72 道受控模拟题（六类统计陷阱各 12 题，可执行参考答案）与 20 道公开数据迁移题（12 份 BLADE 数据集，统计专家复核答案）上的结论支撑题数（单次运行，共享任务包与评分规则）。

| 模型 | Sim Generic (/72) | Sim StatValidAgent (/72) | Sim CodeAct (/72) | Sim Self-Debug (/72) | Pub Generic (/20) | Pub StatValidAgent (/20) | Pub CodeAct (/20) | Pub Self-Debug (/20) |
|---|---|---|---|---|---|---|---|---|
| Gemini 2.5 Flash | 54 | 66 | 57 | 61 | 12 | 15 | 12 | 13 |
| GPT-5 mini | 66 | 70 | 67 | 68 | 14 | 17 | 14 | 15 |
| DeepSeek V4 Pro | 63 | 69 | 65 | 67 | 16 | 18 | 15 | 16 |
| Claude Opus 4.7 | 65 | 69 | 66 | 67 | 17 | 19 | 16 | 17 |
| Total | 248 | 274 | 255 | 263 | 59 | 69 | 57 | 61 |

在全部六款模型的 432 组模拟题配对中（第 5.1–5.2 节），`StatValidAgent` 将结论支撑率从 `Generic Agent` 的 **320/432 (74.1%)** 提升至 **369/432 (85.4%)**（减少 43.8% 无支撑结论，六模型平均配对增益 **+11.3 pp**，95% t 区间 `[2.4, 20.3] pp`），其中未入表 A1 的两款模型 `Qwen3 Coder Next` 从 42/72 (58.3%) 跃升至 61/72 (84.7%, +26.4 pp)，`GPT-4o mini` 从 30/72 (41.7%) 升至 34/72 (47.2%, +5.6 pp)。分陷阱看，增益集中在总体加权（44→61/72, +23.6 pp）、选择后推断（49→61/72, +16.7 pp）、混杂调整（57→65/72, +11.1 pp）与率归一化（52→60/72, +11.1 pp），而多重检验几乎持平（57→58/72）。在四框架对照（表 A1）中，面向统计决策链的 `StatValidAgent` 在模拟题（274/288 = 95.1% vs Self-Debug 91.3%、CodeAct 88.5%、Generic 86.1%）与公开数据题（69/80 = 86.3% vs 76.3% / 71.3% / 73.8%）上对每款模型均取得最高支撑率，说明单纯增加代码迭代或报错修复并不等价于统计设计纠偏。

[arXiv:2612.26972v1](https://arxiv.org/html/2612.26972v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

StatValidBench 把数据分析代理的评测终点从“代码成功执行”推进到“统计结论受证据支撑”，但小规模任务量、单次运行协议与纯选项计分构成了主要有效性与混杂边界。

- **边界与混杂**：主分仅核验最终二元或三元分类选项，不自动验证中间代码与数值证据，因此存在“方法错误却碰巧选对答案（右答案错路径）”的风险，同时公开数据中合理的替代统计模型也可能给出不同定性结论；每组条件仅执行单次采样，未量化随机波动方差；`CodeAct` 与 `ScienceAgent Self-Debug` 为作者统一协议下的适配版本而非官方原系统完整部署；20 道公开数据题复用自 12 份 BLADE CSV，同源数据题之间存在相关性，且隐藏数据集名称无法完全排除模型预训练记忆污染；前沿模型（GPT-5 mini、Claude Opus 4.7、DeepSeek V4 Pro）在 72 题模拟集上经脚手架辅助后已达 95.8%–97.2%，在当前六类陷阱上已接近饱和。
- **未覆盖缺口与下一步**：基准尚未覆盖多表联结数据清洗、缺失机制（MNAR/MAR）、生存分析/时间序列自相关与动态 α/单双侧阈决策（附录 A.7 指出阈值与单双侧理解未被独立拆解），也未对轨迹和中间证据进行自动打分；下一步控制应引入轨迹-证据联合自动化核验、多次重复运行、官方原生对比代理及更难的未公开真实研究数据集。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.26972v1](https://arxiv.org/html/2612.26972v1) · [GitHub](https://github.com/liangyou03/StatValidBench)
