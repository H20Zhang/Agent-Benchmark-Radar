# MLE-Dojo：带评分反馈的迭代机器学习环境

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2025-05-12` · [原始来源](https://arxiv.org/abs/2505.07782)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](mle-dojo.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/mle-dojo.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · ↗ 过渡 (Transition) · `2025-05-12` |
| **核心考察** | 在 Gym 风格环境中，利用代码执行、错误和 HumanRank 反馈迭代机器学习工程任务。 |
| **评测维度** | `ML Engineering` · `对话与长期历史` · `代码与研究仓库` · `执行成功` · `轨迹质量` · `效率与成本` · `可执行验证` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2505.07782) · [💻 代码](https://github.com/MLE-Dojo/MLE-Dojo) · [📊 结构化结果 JSON](../data/results/mle-dojo.json) · [📚 引用 44](https://www.semanticscholar.org/paper/13b3a820b0d8cf00d20ce647761e736db5c9876c) |
| **相关评测** | [FantasticML](fantasticml.md) · [AutoResearch Arena](autoresearch-arena.md) · [Lab-Games](lab-games.md) · [RSI-Exam 1.0](rsi-exam.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mle-dojo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mle-dojo-light.svg" />
  <img alt="MLE-Dojo 主轨道成绩对比图（Mean HumanRank (%)）" src="../assets/charts/mle-dojo-light.svg" width="100%" />
</picture>

<sub>Mean HumanRank (%) · 4 条已记录结果 · 3 个骨干模型 · 已记录最佳：42.64%（MLE Agent / Gemini 2.5 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/mle-dojo.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

- **核对范围**：完整阅读 36 页 v1 实质正文与附录 A–I，覆盖完整任务清单、指标定义、提示词、示例与两种 agent 集成方案。

[arXiv 2505.07782v1 · 2025-05-12](https://arxiv.org/pdf/2505.07782v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

MLE-Dojo 在可重置的迭代机器学习环境中显式提供竞赛评分反馈。HumanRank 平均公开榜与私有榜的相对排名百分位，并非任务成功率；AUP 汇总跨任务性能分布，而非单条轨迹随动作步数的提升曲线。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：将 200 项竞赛组织为可重置交互任务，代理提交预测后获取榜单映射反馈并继续迭代（例如训练基线、提交、依据反馈调优特征并选定最终版本），由此同时支持评测与后续策略训练接口。
- **指标含义边界**：该循环衡量带评分反馈条件下的优化能力，不同于不知晓测试分数的单次提交；HumanRank 仅反映相对历史参赛者的分位，不能解释为完成任务比例或击败的独立专家数。
- **相比既有基准**：相比直接参照对象 MLE-bench，MLE-Dojo 新增可迭代奖励信号与训练／评测任务划分，其演化定位在于把评测环境扩展为潜在学习环境；但提供训练接口本身不等于论文已证明训练后策略迁移。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评测协议

- **任务划分**：语料共包含 150 项训练任务与 50 项评测任务。
- **协议与资源上限**：主实验统一采用 MLE Agent、2 次运行取优（best-of-two），单次最多 15 步、限时 12 小时，GPU 显存上限 32 GB，输入上限 50k token、输出上限 8,192 token。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v1 表 2；同一 MLE Agent 与两次取优反馈协议。HumanRank 为平均排行榜百分位，越高越好。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Gemini-2.5-Pro · Tabular | 表格数据；10 项评测任务 | 平均 HumanRank（%） | 42.64% | exp-3-25；统一框架 | 表 2, 第 9 页; 表 4, 第 25–26 页 |
| DeepSeek-r1 · Tabular | 表格数据；10 项评测任务 | 平均 HumanRank（%） | 38.13% | 统一框架 | 表 2, 第 9 页; 表 4, 第 25–26 页 |
| Gemini-2.5-Pro · CV | 视觉；10 项评测任务 | 平均 HumanRank（%） | 42.83% | exp-3-25；统一框架 | 表 2, 第 9 页; 表 4, 第 25 页 |
| o3-mini · CV | 视觉；10 项评测任务 | 平均 HumanRank（%） | 35.02% | 2025-01-31；统一框架 | 表 2, 第 9 页; 表 4, 第 25 页 |

事实来源：[表 2, 第 9 页; 表 4, 第 25–26 页; 表 2, 第 9 页; 表 4, 第 25 页](https://arxiv.org/pdf/2505.07782v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

- **边界与混杂**：训练／评测划分为后续强化学习或策略训练提供了接口，但论文本身未展示学到策略的跨任务迁移；所选表格数据与视觉子集各自仅含 10 项任务。
- **文档与指标口径差异**：MLE-Lite 规模存在不一致——脚注写 22 项，评测清单列 21 项；AUP 的公式定义与实际报告口径亦存在差异，澄清前不宜用于精确横向比较。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：下一步应在同一任务与统一步数、硬件下对比无分数反馈、仅公开验证分与完整反馈三种条件，并用独立最终留出集检验；同时将 best-of-two 替换为预先规定的候选选择规则，以区分反馈过拟合与可迁移改进。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
