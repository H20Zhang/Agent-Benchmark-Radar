# OS-Marathon：超长程重复性桌面工作流计算机操控代理基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-01-28` · [原始来源](https://arxiv.org/html/2601.20650v1)<br>
> **AgentS2.5 + GPT-5 w/ FCWD — Expense Web SWA @ 200 steps: 37.50%** (含人工浓缩示教最佳（终态 SR 0.00%；人类 SWA 95.00%）)；**AgentS2.5 + GPT-5 — Expense Web SWA @ 200 steps: 5.00%** (无示教最佳（电子表格 SWA 12.50%）)<br>
> <sub>表2与表3，24 项 L1–L2 代表性子集（报销 16 题、成绩单 8 题），200 步上限，对比 3 个无示教基线、FCWD 示教代理与人类操作员。<em>论文实验仅评估 242 题中的 24 道 L1–L2 题（L3–L4 留作远期挑战），且最佳配置引入了人工少样本浓缩示教（FCWD），不可与零示教代理直接等同。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](os-marathon.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/os-marathon.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-01-28` |
| **核心考察** | 基于 OSWorld Ubuntu 底座构建 242 项超长程重复性桌面业务任务（报销单与成绩单录入、7 级难度与 7 类环境），通过子工作流准确率（SWA）与终态成功率（SR）量化代理在百步循环中的一致性退化。 |
| **评测维度** | `桌面操作系统操控` · `网页交互执行` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `文档与语料库` · `网页与实时搜索` · `多模态与 GUI` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2601.20650v1) · [🌐 项目](https://os-marathon.github.io/) · [📊 结构化结果 JSON](../data/results/os-marathon.json) · [📚 引用 1](https://www.semanticscholar.org/paper/ad1267fd3d2b4c63bc42f15ba48ceb7df2422581) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [OS-Omni](os-omni.md) · [HealthOpsBench](healthopsbench.md) · [MyPCBench](mypcbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/os-marathon-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/os-marathon-light.svg" />
  <img alt="OS-Marathon 主轨道成绩对比图（Sub-Workflow Accuracy SWA@200 (%)）" src="../assets/charts/os-marathon-light.svg" width="100%" />
</picture>

<sub>Sub-Workflow Accuracy SWA@200 (%) · 12 条已记录结果 · 3 个骨干模型 · 已记录最佳：37.5%（AgentS2.5 w/ FCWD / GPT-5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/os-marathon.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 POMDP 重复子工作流形式化、242 项任务统计、FCWD 浓缩示教方法、实验设置、表 1–6 及局限性章节，并核验官方项目页可访问；未复现实验。

[arXiv:2601.20650v1](https://arxiv.org/html/2601.20650v1) · [Official project page](https://os-marathon.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比 OSWorld 等短程桌面基准，OS-Marathon 聚焦于长期被忽视的“结构化重复型超长程办公工作流”：同一套固定操作逻辑需对 5 至 30 份异构收据或复杂多页成绩单连续循环执行，以此专门检验代理在百步以上重复任务中的规划连贯性与抗漂移耐力。

- **形式化与 242 项 7 级任务规模**：论文将此类任务定义为对数据集合 `D = {d_1, …, d_N}` 顺序执行同构 POMDP 子工作流 `m_1, …, m_N`，构建在 OSWorld Ubuntu 虚拟机基础设施之上，涵盖 **报销单处理**（L1–L4 共 160 题、5 类执行环境，含企业/高校 Web 报销系统与 3 种电子表格模板，从 5 张单页收据扩展至约 30 张含多页 PDF 的收据）与 **成绩单录入**（L1–L3 共 82 题、2 类 Web 系统，从单栏单页扩展至多栏多页文档），且支持按数据量继续扩展。
- **细粒度过程指标与失败三联征**：除严格全流程终态成功率（SR）外，OS-Marathon 引入子工作流准确率（SWA）、字段级准确率（日期/类别/支付方式/币种/金额）、表格样式保留度以及子工作流尝试率/完成率，将长程崩溃分解为三类具体缺陷：逻辑失序、脱离当前状态盲填幻觉以及仅完成前几轮便提前终止。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

鉴于前沿代理在最简级别即普遍耗尽步数，作者从 242 项任务中按环境与难度分层抽取 24 道 L1–L2 任务作为主评测子集（报销 Web 8 题、报销电子表格 8 题、成绩单 Web L1 4 题 + L2 4 题），保留 L3–L4 作为未来挑战。

- **步数预算与基线对照**：参照人类操作员步数基线（L1–L2 报销约 150 步内完成），报销与成绩单 L2 均在 50/100/150/200 步四个检查点记录成绩，成绩单 L1 在 50/100 步记录，每题单次运行。对比对象包括两款 7B 开源专用 CUA 模型（OpenCUA-7B、UI-TARS-1.5-7B）、模块化框架 `AgentS2.5 + GPT-5` 以及接入作者提出的少样本浓缩工作流示教（FCWD，仅用极少样本提取环境理解/全局规划/数据抽取/执行四阶段语义关键步）的 `AgentS2.5 + GPT-5 w/ FCWD`。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2与表3（24 项 L1–L2 代表性子集，每题单次运行）：报告报销单 Web 与电子表格环境在 200 步时的子工作流准确率 SWA（所有代理终态 SR 均为 0%），以及成绩单 L1（100 步）与 L2（200 步）的 SWA。

| 代理配置 | 报销Web SWA@200（%） | 报销表格 SWA@200（%） | 成绩单L1 SWA@100（%） | 成绩单L2 SWA@200（%） |
|---|---|---|---|---|
| Human | 95.00 | 97.50 | 100.00 | 86.10 |
| AgentS2.5 + GPT-5 w/ FCWD | 37.50 | 25.00 | 91.74 | 42.05 |
| AgentS2.5 + GPT-5 | 5.00 | 12.50 | 27.08 | 23.53 |
| UI-TARS-1.5-7B | 0.00 | 0.00 | 0.00 | 0.00 |
| OpenCUA-7B | 0.00 | 0.00 | 0.00 | 0.00 |

来源：[表 2、表 3 及表 4–6](https://arxiv.org/html/2601.20650v1)。

- **结果支持的核心结论**：在报销领域 L1–L2（哪怕仅 5 张收据），全部四组代理配置在 200 步上限下终态成功率（SR）均为 **0.00%**（人类达 75.00%）。两款 7B 专用开源模型在全部 24 题上 SWA 与 SR 均彻底归零；无示教 `AgentS2.5 + GPT-5` 在报销 Web 上 SWA 仅 5.00%（表格 12.50%）。加入少样本浓缩示教 FCWD 后，报销 Web SWA 提升至 37.50%（+32.5 点），成绩单 L1 SWA 从 27.08% 跃升至 91.74%（SR 从 25% 升至 50%），但成绩单 L2 与全部报销任务仍无一能完整收尾。
- **过程指标诊断**：表 4–5 进一步揭示，无示教 `AgentS2.5 + GPT-5` 在报销 Web 上尝试了 62.50% 的子工作流却仅 5.00% 完全准确（日期字段 5.00%、金额 20.00%），在电子表格上元信息准确率为 0.00%，证明代理在重复循环中极易遗漏字段校验与收尾元信息。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

OS-Marathon 清晰量化了重复长程办公流程的耐力缺口，但当前实验规模与评测基线仍处于早期诊断阶段。

- **边界与混杂因素**：第一，论文仅在 242 题中的 24 道 L1–L2 题上完成实测（且每题单次运行），对 L3（15 份单据）与 L4（30 份单据）尚无基线数据；第二，评测仅覆盖两类开源 7B 模型与一套 GPT-5 代理，未纳入 Claude Opus、Gemini 3/4 等多家族强模型；第三，表现最佳的 FCWD 引入了人工构建的语义关键步示教，且仍属于上下文软提示，缺乏对循环计数与完成条件的硬约束机制，且公开仓库代码尚未与项目页同步完全打包。
- **未覆盖缺口与下一步控制**：后续评测应扩大至完整 242 题及多家族前沿模型，严格区分零示教与人机示教两条轨道，并考察带外部进度账本/显式循环状态机约束的代理架构在 15–30 份单据长程负载下的衰减斜率。
<!-- EVIDENCE:limitations:END -->
