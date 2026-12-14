# DSGym：统一执行环境与无数据捷径过滤

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-01-22` · [原始来源](https://arxiv.org/abs/2601.16344)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dsgym.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dsgym.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-01-22†` |
| **核心考察** | 在统一、隔离、可执行环境中评测经捷径过滤的数据分析、预测与领域任务。 |
| **评测维度** | `端到端分析` · `ML Engineering` · `业务语义与交付` · `数据库与表格` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `轨迹质量` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2601.16344) · [💻 代码](https://github.com/fannie1208/DSGym) · [📦 数据](https://huggingface.co/DSGym) · [📊 结构化结果 JSON](../data/results/dsgym.json) · [📚 引用 17](https://www.semanticscholar.org/paper/0ec6429df3255e645bfadb7169a2a6baff6865df) |
| **相关评测** | [TML-Bench](tml-bench.md) · [FDABench2](fdabench2.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) · [DA-Code](da-code.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dsgym-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dsgym-light.svg" />
  <img alt="DSGym 主轨道成绩对比图（Accuracy (%)）" src="../assets/charts/dsgym-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 4 条已记录结果 · 3 个骨干模型 · 已记录最佳：43.33%（CodeAct / Kimi-K2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dsgym.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读所列主版本的实质正文与附录；未独立复现实验。

完整阅读 37 页 v1 的实质正文与附录 A–E，包括筛选、全部竞赛清单、案例、失败定义、训练设置与完整提示词；另检查表 3–5 和图 5。

[arXiv 2601.16344v1 · 2026-01-22](https://arxiv.org/pdf/2601.16344v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DSGym 统一了有状态 Docker / Jupyter 执行环境，通过无数据捷径过滤剔除“五个模型中至少三个不看数据即可答对”的任务，并利用 2,000 对经执行感知评审与语义多样性筛选的合成轨迹进行 SFT。

<!-- EDITORIAL-METHOD:START -->
- **测量对象与构造**：平台为数据分析与预测提供统一且持续的代码执行状态——分析题要求从实际文件计算答案，预测题要求建模并输出可评分产物（典型流程为查看列与分布、在 notebook 中清洗与计算、依执行反馈修正后提交）。
- **捷径过滤与合成训练**：无数据过滤先让多个模型在不读数据时答题以剔除易靠记忆或猜测解出的题目，再经执行与多样性筛选构建监督轨迹；这控制了一类捷径，但保留题集仍可能存在其他捷径。
- **相比既有基准**：相比将 DABStep 等题集分别接入不同执行器，DSGym 强调统一环境与无数据捷径审查；相比 DataSciBench 的任务级分项检查，它额外引入合成执行轨迹训练，但环境统一、题目筛选与训练收益须分开归因。
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 实验设置

评测固定使用 CodeAct 与温度 0，但关键资源预算与重复运行参数未在论文中完整写明。

- **协议与控制**：采用 CodeAct、温度 0、不启用额外工具，并以允许数值容差的完全匹配计分；SFT 训练 6 个 epoch、学习率 2e-5。
- **预算披露边界**：具体动作上限、时间、硬件限制、数值容差及重复次数均未写明。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## 精选定量证据

v1 统一框架。分析准确率以实际评测任务为分母；DSBio 为 90 题，论文未明确 DABStep-hard 的实际评测数量。

| 系统／比较项 | 数据集／分母 | 指标／单位 | 结果 | 条件 | 来源 |
| --- | --- | --- | --- | --- | --- |
| Kimi K2 Instruct · DSBio | DSBio；90 题 | 准确率（%） | 43.33% | Kimi-K2-Instruct-0905；T=0 | 表 3, 第 10 页 |
| Qwen3-4B-DSGym-SFT-2k · DSBio | DSBio；90 题 | 准确率（%） | 21.11% | 一般分析 SFT；T=0 | 表 5, 第 13 页 |
| Qwen3-4B-DSGym-SFT-2k · DABStep-hard | DABStep-hard；数量未明确 | 准确率（%） | 33.07% | 种子含 DABStep；T=0 | 表 5, 第 13 页 |
| GPT-4o · DABStep-hard | DABStep-hard；数量未明确 | 准确率（%） | 7.41% | gpt-4o-2024-08-06；T=0 | 表 5, 第 13 页 |

事实来源：[表 3, 第 10 页; 表 5, 第 13 页](https://arxiv.org/pdf/2601.16344v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## 局限与解释边界

训练后小模型的优势局限于特定子集，且多处分母、预算与种子独立性细节尚未完整披露。

- **边界与混杂**：训练后的 4B 模型仅在 DABStep 简单／困难子集上超过 GPT-4o，并未胜过所有分析赛道；无数据筛选不能证明无污染；DSPredict 报告比例的分母与语料规模关系不清，运行预算亦未明确，且同领域合成任务的种子与测试独立性未完整说明。

<!-- EDITORIAL-NEXT:START -->
- **未覆盖缺口与下一步**：使用未参与过滤的新模型复查捷径，并跨领域划分合成种子与测试题；在相同 CodeAct 与预算下对照未训练、随机轨迹训练与筛选轨迹训练，并同时报告原始与过滤后题集表现。
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
