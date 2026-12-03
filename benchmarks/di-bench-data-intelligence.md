# DI-Bench：业务规则检索与计算结合的基准生成

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-09-04` · [原始来源](https://arxiv.org/abs/2609.05776)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](di-bench-data-intelligence.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/di-bench-data-intelligence.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-09-04` |
| **核心考察** | 以可执行标准答案和关联图生成协议，测数据智能体能否把检索到的业务规则正确用于分析计算。 |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.05776) · [📊 结构化结果 JSON](../data/results/di-bench-data-intelligence.json) · [📚 引用 0](https://www.semanticscholar.org/paper/0084cc83e9952d6943a963e780e949f90821bb3f) |
| **相关评测** | [MLE-bench](mle-bench.md) · [Spider](spider.md) · [BIRD](bird.md) · [MLAgentBench](mlagentbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/di-bench-data-intelligence-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/di-bench-data-intelligence-light.svg" />
  <img alt="DI-Bench (Data Intelligence) 主轨道成绩对比图（Overall accuracy (%)）" src="../assets/charts/di-bench-data-intelligence-light.svg" width="100%" />
</picture>

<sub>Overall accuracy (%) · 9 条已记录结果 · 3 个骨干模型 · 已记录最佳：57.9%（Bedrock Converse tool-use / Claude Opus 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/di-bench-data-intelligence.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

- **核对范围**：完整阅读 v1 共 19 页正文、局限与附录 A–L，涵盖规则生成、图采样、验证提示、人工抽查、消融、全部案例与流水线伪代码，并核对图 2 与表 5、11、13。

[arXiv 2609.05776v1 · 2026-09-04](https://arxiv.org/pdf/2609.05776v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DI-Bench 兼具基准生成流水线与固定题集两种角色，测度从独立规则库检索业务规则并将其准确编译到数据计算中的能力。

- **依赖图与题集生成**：将表、指标、规则文档与维度组织为有类型依赖图（模式与指标边直接抽取，规则影响由 DeepSeek V3.2 识别）；围绕指标枚举子图并按质量与 Jaccard 距离做 MMR 选择与稀少题型补足。参考答案由模板 SQL、经人工核查的规则改写与分析后处理生成，再反向构造问题并通过程序过滤与 8 维 LLM 质量审核。
- **数据规模与合成限定**：固定题集共 731 题（巴西电商 449 题、捷克银行 282 题，覆盖 9 类分析任务）；底层关系数据公开，但每域 29 个指标与 17 份规则文档均为合成产物，不能等同于真实企业政策。

[来源](https://arxiv.org/pdf/2609.05776v1)

<!-- EDITORIAL-METHOD:START -->
- **相比既有基准**：相比 BIRD 提供的辅助 SQL 外部知识，DI-Bench 更明确要求从独立规则库中检索并应用会改变计算口径的业务规则，并附带可重新生成题目的依赖图流水线；但合成规则以及下文所述的必要性校验冲突限制了向真实企业知识治理的直接外推。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与评测协议

- **接口与解码预算**：代理经 Amazon Bedrock Converse 原生工具调用访问 SQL 与知识库，系统提示内提供数据库模式；每题最多 20 轮、temperature = 0、最大输出 4,096 token。
- **判分口径**：答案与执行得到的参考结果在任务相关容差下比对，不给部分推理分；知识题比对预期文本或必要信息，排名与多行结果要求完整匹配。DeepSeek V3.2 仅担任题目质量筛选裁判，而非主模型成绩的答案裁判。
- **分组与匹配消融**：知识（137 题）、知识加分析（419 题）与知识加分析加规则（175 题）三组结构不同；匹配消融固定指标、维度、时间窗、分析类型与答案格式，对照检索规则、直接提供规则与取消规则调整三种条件。论文未提供重复运行置信区间与完整数值容差清单。

[来源](https://arxiv.org/pdf/2609.05776v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取模型的全量准确率与调用量

电商 449 题、银行 282 题、合计 731 题；四模型实验选取三行。相同工具协议，最多 20 轮、temperature=0、最大输出 4,096 token；调用量不是耗时或货币成本。

| 模型 | 电商准确率（%） | 银行准确率（%） | 全部准确率（%） | 每题模型调用均值 |
| --- | --- | --- | --- | --- |
| Claude Opus 4.6 | 59.2 | 55.7 | 57.9 | 5.5 |
| DeepSeek V3.2 | 56.1 | 42.6 | 50.9 | 11.5 |
| Qwen3-80B | 53.0 | 39.7 | 47.9 | 5.2 |

事实位置：表 3 与第 4.1 节，第 6 页 · [来源](https://arxiv.org/pdf/2609.05776v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## 匹配规则消融：直接提供规则与取消规则调整不同

相同 175 个规则任务的匹配变体，固定指标／切片／时间窗／分析类型／答案格式；汇总为四模型均值。取消规则条件使用相应标准指标及其参考答案，不能称为在同一目标答案上的检索消融。保留原文百分比，不倒推出正确题数。

| 模型或汇总 | 检索并应用规则（%） | 直接提供规则（%） | 不作规则调整（%） |
| --- | --- | --- | --- |
| Claude Opus 4.6 | 35.0 | 37.3 | 53.6 |
| DeepSeek V3.2 | 34.0 | 31.4 | 54.3 |
| 四模型均值 | 32.5 | 32.7 | 52.9 |

事实位置：表 5 与第 5 节，第 7 页 · [来源](https://arxiv.org/pdf/2609.05776v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 规则配对是否实际改变计算结果

175 个规则任务，两域合并；保持题目骨架不变，改配规则并重新执行。Semantic 与 Random 从其他规则中选择；此指标测配对有效性，不是代理答题准确率。与图 3 严格筛选声明的差异仍未解释。

| 配对方式 | 改变答案的配对比例（%） |
| --- | --- |
| 依赖图配对 | 82 |
| 语义相似度配对 | 29 |
| 随机配对 | 22 |

事实位置：附录 C 表 8，第 11–12 页；对照图 3，第 19 页 · [来源](https://arxiv.org/pdf/2609.05776v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

- **边界与混杂**：跨组约 82% → 50% → 32% 的下降混杂了题型难度，不能单作检索因果损失；匹配消融中四模型均值从检索规则的 32.5% 到直接提供规则的 32.7%、而取消规则调整升至 52.9%，说明瓶颈远不止检索命中。程序执行仅保证与指定 SQL 一致，不自动保证规则编码正确；生成器兼任质量裁判可能带来偏好（换生成器与四裁判敏感性检查缩小但未消除该风险）。2 位专家在 15 题上答对 13 题属小样本参照，人工构建从约 420 小时降至约 22 小时为作者估算而非对照计时试验。
- **内部核对冲突**：表 8 显示同一 175 个规则任务中图选规则仅 82% 改变答案，但图 3 伪代码宣称剔除全部答案未变的任务，该矛盾未获解释，故不能宣称每题均已证明规则必要。图 2 与表 5 中 DeepSeek / Qwen 规则组数值存在细微出入（33 / 30% vs. 34.0 / 31.0%，本页以表 5 匹配消融为准）；表 11 的 99% 是 25 个入选任务的跨维度平均审核值而非 731 题正确率，且 Scope = 99% 无法直接还原为 25 题二元计数；案例 2 对“少于 3 个卖家应抑制”与多个 HHI = 1 期望结果亦存在待查矛盾。
- **未覆盖缺口与下一步**：下一步应先核对 175 个规则任务的 base / rule SQL、答案变化与标签，厘清 82% 与强过滤声明的冲突；随后在获授权的真实业务文档上冻结任务、独立核验规则编译，匹配检索与 SQL 预算并重复运行，分开报告检索召回、规则正确应用率与最终答案正确率及完整容差。

[来源](https://arxiv.org/pdf/2609.05776v1)
<!-- EVIDENCE:limitations:END -->
