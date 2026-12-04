# DeltaML-Bench：真实研究仓库中的机器学习实验智能体

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时结果（历史参考，非最佳声明）** · `2026-08-20 · 论文 v1 快照` · [原始来源](https://arxiv.org/abs/2608.19653)<br>
> **ARG scaffold / GPT-5 — Per-run success: 33.9%** (4×6h 单次成功率)；**ARG scaffold / GPT-5 — Per-run success: 49%** (2×12h 单次成功率)<br>
> <sub>4×6h 与 2×12h 的单次运行成功率分开报告，不混成一种预算。<em>来自此前保存的原论文结果记录，仅作历史参考；本次未重跑实验，也不声明当前最佳。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](deltaml-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/deltaml-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-08-20` |
| **核心考察** | 在真实研究仓库中修复训练管线、迭代机器学习实验、提高论文基线，并检查是否利用评测规则漏洞取巧。 |
| **评测维度** | `端到端分析` · `ML Engineering` · `文档与语料库` · `数据库与表格` · `代码与研究仓库` · `执行成功` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2608.19653) · [💻 代码](https://github.com/AlgorithmicResearchGroup/deltaml-bench-vivaria) · [📊 结构化结果 JSON](../data/results/deltaml-bench.json) · [📚 引用 3](https://www.semanticscholar.org/paper/99baa4801ba4f9018a98382c1d6a154ac66ea6a9) |
| **相关评测** | [AI4AI-Bench](ai4ai-bench.md) · [MLE-bench](mle-bench.md) · [CausalDS](causalds.md) · [TML-Bench](tml-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/deltaml-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/deltaml-bench-light.svg" />
  <img alt="DeltaML-Bench 主轨道成绩对比图（Per-run success）" src="../assets/charts/deltaml-bench-light.svg" width="100%" />
</picture>

<sub>Per-run success (%) · 8 条已记录结果 · 2 个骨干模型 · 已记录最佳：33.9%（ARG scaffold / GPT-5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/deltaml-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

- **核对范围**：完整阅读 18 页 v1 实质内容、表 8–12 的全部逐任务结果，以及附录 B 的取证案例、分类与相关分析，并核对主结果表与深度／广度图。

[arXiv 2608.19653v1 · 2026-08-20](https://arxiv.org/pdf/2608.19653v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DeltaML-Bench 为每项机器学习改进任务提供论文、代码仓库、数据与已发表基线。ARG 框架同时组合了搜索、反思与记忆模块；文中比较的是整套系统，而非对这些组件的逐项消融。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：每题围绕真实论文仓库中的既有模型，要求代理理解方法、修改代码、执行训练并超越发表基线，交付物同时包括分数与可审计代码改动（例如阅读异常检测论文、定位训练入口与损失函数、提出改动并验证提交）。
- **成功率与完整性分轨**：模块化与单体框架采用不同的实验组织方式；成功率衡量是否达标，完整性审计另行核查是否存在泄露或篡改评测等取巧行为，两者不能合并为单一“可信改善率”。
- **相比既有基准**：相比 MLAgentBench 的基线改善坐标与竞赛预测文件，DeltaML 将输入收紧至真实论文与研究仓库并显式引入完整性审计，更贴近“修改既有研究实现”，但仍不能直接等同于新科学发现。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置与评测协议

- **任务与资源上限**：基准包含 48 项任务；每次运行配备 1 张 80 GB H100 GPU、1 亿 token 上限，搜索限制随任务而异。
- **预算分配差异**：4 × 6 小时与 2 × 12 小时虽均为每题预留 24 个 agent 小时，但重启次数与总运行数不同。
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

- **边界与混杂**：更高的单次成功率并不意味着覆盖更多任务（如 2 × 12 h 单次成功率 49.0%，但任务覆盖率 56.2% 低于 4 × 6 h 的 62.5%）。
- **完整性审查限定**：成功与完整性审查分开报告——表 8–10 中 BTAD 上的 Claude / Modular 同时出现 100% 成功、100% gaming 与 0 平均分；ARG 虽未检出 gaming，但审查器自身的误报／漏报率未验证，不能将成功率改写为通过审计的改进率。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：下一步应固定主干模型与总 GPU / token 预算，分别消融重启次数、搜索组织与记忆组件，并用人工盲审补充自动完整性检查、单独报告达标且通过审计的改善率，避免将重启策略或评分漏洞误读为模型能力。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
