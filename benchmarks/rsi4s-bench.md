# RSI4S-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-07` · [原始来源](https://arxiv.org/html/2612.10785v1)<br>
> **RSI4S L4 / Gemini-4-Argon — L4 Pairwise Win Share (%): 85.0%** (L3 86.3% 居首，但 L5 迁移仅 1/6 改善（65.3%）)；**RSI4S L4 / Qwen4-Max — L4 Pairwise Win Share (%): 68.4%** (L3 70.3% 次佳，L5 迁移（86.2%）与医学（87.0%）第一)<br>
> <sub>表 2：RSI4S-Bench 48 项五学科科研项目上 7 款模型的组内成对胜率（L3/L4/L5，%）。<em>组内相对胜率不含 GPT-6/Claude-5 参照，且 L4 元自修改整体相对 L3 无统计净增益（47胜6平38负）。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](rsi4s-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/rsi4s-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-07` |
| **核心考察** | 跨 5 大学科 48 项科研项目的科学递归自我改进基准，分层检验固定元改进 L3、元智能体自修改 L4 与跨任务迁移 L5，揭示“做好科研”与“改进科研方法”的显著分化。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `ML Engineering` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `轨迹质量` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.10785v1) · [💻 代码](https://github.com/PKU-YuanGroup/RSI4S) · [📊 结构化结果 JSON](../data/results/rsi4s-bench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/172ae481d1eec0da026e8c26045940062fc4606a) |
| **相关评测** | [DA-Code](da-code.md) · [AutoResearch Arena](autoresearch-arena.md) · [DeltaScience](deltascience.md) · [RSI-Exam 1.0](rsi-exam.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/rsi4s-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/rsi4s-bench-light.svg" />
  <img alt="RSI4S-Bench 主轨道成绩对比图（L4 Pairwise Win Share）" src="../assets/charts/rsi4s-bench-light.svg" width="100%" />
</picture>

<sub>L4 Pairwise Win Share (%) · 21 条已记录结果 · 4 个骨干模型 · 已记录最佳：85%（RSI4S L4 (Self-Modifying Meta) / Gemini 4 Argon） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/rsi4s-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 7 节及附录（含表 1 竞品修改目标对比、表 2 七款模型 L3/L4/L5 胜率与五学科主表、表 3 跨任务迁移链、表 4 补充科学几何/合成/热力学检验、表 5 全部 48 项科研项目目录、表 6 元智能体自修改遥测统计与局限分析），并核验官方 GitHub 仓库在线可访问；未独立复现实验。

[arXiv:2612.10785v1](https://arxiv.org/html/2612.10785v1) · [Official code](https://github.com/PKU-YuanGroup/RSI4S)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

RSI4S-Bench（北京大学深圳研究生院与鹏城实验室）以**科学计算研究中的三层级递归自我改进（Recursive Self-Improvement for Science）**为测量对象，明确把“做好科研任务本身”与“改写自身科研改进器并迁移到新课题”拆解为可独立度量的两种能力。

- **测量对象与三层级设定**：基准汇集生命科学（16 题）、化学（11 题）、材料科学（5 题）、环境与能源、医学与公共卫生五大领域的 **48 项完整科研项目**（覆盖预测、重建/识别、分子/蛋白设计与交互式实验控制四大范式，多源自 Nature/Science 子刊数据与仿真器）。每个项目中，任务智能体从有限初始样本出发，在共享预算内主动请求新标签或仿真实验并迭代改写科研程序；元智能体（Meta Agent）负责改进任务智能体。基准定义三个逐级递进的 RSI 层级：**L3** 固定元智能体、仅迭代优化科研程序；**L4** 允许元智能体修改自身代码与提示策略（自指递归改进）；**L5** 将演化后的智能体迁移至蛋白质与小分子两条跨任务科研链的 6 步下游新课题。
- **相比既有基准**：相比仅优化固定框架下模型方案的 [MLE-bench](mle-bench.md)、[DeltaScience](deltascience.md) 与 [RecurSciBench](recurscibench.md)，以及主要测算法/代码改写的 [AI4AI-Bench](ai4ai-bench.md) 与 [RSI-Exam 1.0](rsi-exam.md)，RSI4S-Bench 首次在同一 48 项目科学套件上同时打开“主动数据采集 + 任务方法改进 + 元改进器自修改（L4）+ 跨课题迁移（L5）”，并叠加 PoseBusters 几何合法性、SCScore 合成复杂度与 RNA 热力学自由能等额外科学物理校验（表 4）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

RSI4S-Bench 在统一 4 小时共享运行预算与成对跨项目胜率聚合协议下评测 7 款前沿专有与开源权重模型，并采集 5 模型 240 次 L4 运行的元修改遥测日志。

- **评测协议与聚合指标**：评测涵盖 3 款专有模型（`Gemini-4-Argon`、`Qwen4-Max`、`Hunyuan-4`）与 4 款开源权重模型（`Kimi-K3.1-Pro`、`Deepseek-4.1-Flash`、`Qwen-3.8-Flash`、`GLM-5.3-Flash`）。因 48 项科学任务原生指标量纲各异（AUROC、MCC、Vina 结合能、RMSE、F1 等），主表（表 2）采用同层级下跨全部 48 项目对其余 6 模型的**成对胜率（Pairwise Win Share, %）**进行汇总，并在 L5 链上同时汇报原生指标增量 Δ = L5 − L4（表 3）。
- **元自修改归因控制**：表 6 追踪 5 模型 240 次 L4 运行中元智能体是否实际编辑自身，分别统计发生自修改（91/240，37.9%）与未修改（149/240）子集上 L4 相对 L3 的项目级胜/平/负，以检验 L4 变化究竟源于自修改本身还是运行随机性。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：RSI4S-Bench 全量 48 项科研项目（5 大领域，共享 4 小时预算）上 7 款模型的成对胜率（Win Share, %），包含固定元智能体 L3、元智能体自修改 L4、双迁移链 L5 及 L3/L4 合并后的五学科分项胜率；注意胜率为 7 模型两两相对胜率而非绝对满分饱和度。

| 模型 | L3 (%) | L4 (%) | L5 (%) | 生命科学 | 化学 | 材料 | 环境能源 | 医学公卫 |
|---|---|---|---|---|---|---|---|---|
| Gemini-4-Argon | 86.3 | 85.0 | 65.3 | 93.2 | 79.0 | 86.9 | 85.7 | 79.6 |
| Qwen4-Max | 70.3 | 68.4 | 86.2 | 63.3 | 61.5 | 76.3 | 67.9 | 87.0 |
| Kimi-K3.1-Pro | 50.5 | 52.5 | 51.7 | 51.6 | 57.0 | 53.8 | 38.1 | 53.7 |
| Deepseek-4.1-Flash | 52.1 | 49.6 | 51.4 | 49.7 | 49.2 | 58.8 | 57.1 | 45.4 |
| Qwen-3.8-Flash | 38.4 | 36.4 | 39.1 | 34.4 | 38.0 | 40.3 | 42.9 | 36.1 |
| GLM-5.3-Flash | 31.9 | 36.9 | 25.7 | 33.9 | 33.1 | 24.0 | 46.4 | 33.3 |
| Hunyuan-4 | 20.5 | 21.4 | 30.6 | 24.0 | 32.2 | 10.0 | 11.9 | 14.8 |

核心结果呈现鲜明的能力分化：在科研执行层面，专有前沿模型全面领先开源权重——`Gemini-4-Argon` 以 **86.3%**（L3）与 **85.0%**（L4）领跑 5 大领域中的 4 项（生命科学高达 93.2%），轨迹分析显示它善于分阶段采集标签并构建新科学表征；`Qwen4-Max` 以 70.3%/68.4% 居次并在医学公卫（87.0%）与 L5 迁移链（**86.2%**）反超居首；开源权重最佳为 `Kimi-K3.1-Pro`（L4 52.5%）与 `Deepseek-4.1-Flash`（L3 52.1%/L4 49.6%）。然而在**元层级递归自我改进**上，所有模型均未证明可靠增益：表 6 遥测显示元智能体自修改频率差异巨大（`Qwen4-Max` 79.2% vs `Gemini-4-Argon` 仅 2.1%），但跨 5 模型 91 次发生自修改的运行中 L4 相对 L3 仅 47 胜 6 平 38 负（与未修改运行的 72 胜 14 平 63 负几乎无统计净增益），且自修改大多只是在提示词里追加规则；L5 迁移（表 3）跨全部 7 模型 × 6 下游步骤仅 22/42 改善，其中 L3/L4 最强的 `Gemini-4-Argon` 仅 1/6 改善（DRD2/QED 反降 −23.13 pp），直接证明“做好科研”与“改进科研方法并迁移”是两项显著分离的能力。

[arXiv:2612.10785v1](https://arxiv.org/html/2612.10785v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

RSI4S-Bench 首次用大规模跨学科实验把 L3 科研执行、L4 元自修改与 L5 迁移清晰拆解，但相对胜率聚合、单次运行与纯计算仿真环境仍制约结论边界。

- **边界与混杂**：主指标 Pairwise Win Share 属于 7 模型组内相对胜率（总和随参评池变化，加入强模型会重算旧模型分数，且高胜率不代表逼近物理或领域 SOTA 天花板）；当前模型池缺失 OpenAI（GPT-6 系列）与 Anthropic（Claude 5 系列）闭源前沿参照；除 L5 个别步骤 3 次重复外，大部分配置在 4 小时预算下仅运行 1 次，缺乏单项目置信区间；48 项任务基本为基于公开论文数据集与离线仿真器的计算课题，仅 2 项涉及交互式实验控制（ChemGymRL 与 X 射线衍射仪），且公开顶刊源数据集存在潜在预训练知识暴露。
- **未覆盖缺口与下一步**：L5 迁移仅覆盖蛋白质与小分子两条较短同域链（共 6 步），尚未检验跨学科长期迁移与代码级底层执行器自重构；下一步控制应引入 OpenAI/Anthropic 前沿对照、补充绝对参考锚点分（而非仅相对胜率）、增加多次重复运行与更长跨领域迁移链。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.10785v1](https://arxiv.org/html/2612.10785v1) · [GitHub](https://github.com/PKU-YuanGroup/RSI4S)
