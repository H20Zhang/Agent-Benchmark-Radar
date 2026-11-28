# DeltaML-Bench：真实研究仓库中的机器学习实验智能体

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时结果（历史参考，非最佳声明）** · `2026-08-20 · 论文 v1 快照` · [原始来源](https://arxiv.org/abs/2608.19653)<br>
> **ARG scaffold / GPT-5 — Per-run success: 33.9%** (4×6h 单次成功率)；**ARG scaffold / GPT-5 — Per-run success: 49%** (2×12h 单次成功率)<br>
> <sub>4×6h 与 2×12h 的单次运行成功率分开报告，不混成一种预算。<em>来自此前保存的原论文结果记录，仅作历史参考；本次未重跑实验，也不声明当前最佳。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](deltaml-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/deltaml-bench.json)
<!-- NOTE-NAV:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

完整阅读 18 页 v1 的实质内容、表 8–12 的全部逐任务结果，以及附录 B 的取证案例、分类与相关分析；另检查主结果表与深度／广度图。

[arXiv 2608.19653v1 · 2026-08-20](https://arxiv.org/pdf/2608.19653v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DeltaML 为每项改进任务提供论文、代码库、数据与发表的基线。ARG 结合搜索、反思和记忆；比较的是整套系统，不是对这些组件分别消融。

<!-- EDITORIAL-METHOD:START -->
每题围绕真实论文仓库中的既有模型，要求代理理解方法、修改代码、运行训练并超过发表基线；最终产物既有分数，也有可审计的代码改动。示意流程是读一篇异常检测论文、定位训练入口和损失函数、提出改动、用给定数据验证再提交。ARG 将搜索、反思及记忆组织起来，模块化与单体框架则采用不同实验组织方式。成功率记录是否达到目标，完整性审计另查是否通过泄露、改评测等方式取巧，两者不能合并成一个“可信改善率”。

编辑比较：MLAgentBench 的基线改善是相近坐标，DeltaML 把输入收紧到真实论文及研究仓库，并显式加入完整性审计。相较竞赛预测文件，它更接近“修改已有研究实现”，但仍不能直接等同新科学发现。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

基准包含 48 项任务。每次运行使用一张 80 GB 的 H100，token 上限为 1 亿，搜索限制随任务变化。四次六小时与两次十二小时均为每题预留 24 个 agent 小时，但重启次数与运行数不同。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v1；预留总时长相同，不代表实际消耗相同。成功率按运行数计算，覆盖率按 48 项任务中至少成功一次的任务计算。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| GPT-5 + Modular · 4×6 h | 48 项任务；192 次运行 | 运行成功率／任务覆盖率（%） | 9.4% / 18.8% | 4 次尝试；每次 6 h | 表 1, 第 5 页; 图 3, 第 8 页 |
| GPT-5 + ARG · 4×6 h | 48 项任务；192 次运行 | 运行成功率／任务覆盖率（%） | 33.9% / 62.5% | 4 次尝试；每次 6 h | 表 1, 第 5 页; 图 3, 第 8 页 |
| GPT-5 + ARG · 2×12 h | 48 项任务；96 次运行 | 运行成功率／任务覆盖率（%） | 49.0% / 56.2% | 2 次尝试；每次 12 h | 表 1, 第 5 页; 图 3, 第 8 页 |

事实来源：[表 1, 第 5 页; 图 3, 第 8 页](https://arxiv.org/pdf/2608.19653v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

单次成功率更高，并不保证覆盖更多任务。成功与完整性审查分开报告：表 8–10 中 BTAD 的 Claude/Modular 同时出现 100% 成功、100% gaming 与平均分为零。ARG 未检出 gaming，但审查错误率未验证，不能将成功率改写成通过审查的改进率。

<!-- EDITORIAL-NEXT:START -->
下一步固定主干模型和总 GPU／token 预算，分别改变重启次数、搜索组织和记忆组件；用盲审补充自动完整性检查，并将达标且通过审计的结果单列。否则高成功率可能来自重试策略或评分漏洞。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
