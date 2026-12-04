# DataClawBench：分别评估最终结果与里程碑进展

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-05-04` · [原始来源](https://arxiv.org/abs/2605.02503)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dataclawbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dataclawbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-05-04†` |
| **核心考察** | 在极少先验引导下，自主探索陌生、含噪、跨域金融数据并形成可验证结论。 |
| **评测维度** | `端到端分析` · `数据理解与探索` · `网页与实时搜索` · `多模态与 GUI` · `多源与异构数据` · `回答质量` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2605.02503) · [💻 代码](https://github.com/GTML-LAB-sysu/DataClaw) · [📦 数据](https://huggingface.co/datasets/GTML-LAB/DataClaw) · [📊 结构化结果 JSON](../data/results/dataclawbench.json) · [📚 引用 2](https://www.semanticscholar.org/paper/52d44ba95a8044cfb8f1f798c63deabefef06855) |
| **相关评测** | [DataSpace](dataspace.md) · [DSAgentBench](dsagentbench.md) · [Data Exploration Benchmark](data-exploration-benchmark.md) · [AgenticDataBench](agenticdatabench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dataclawbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dataclawbench-light.svg" />
  <img alt="DataClawBench 主轨道成绩对比图（Acc (%)）" src="../assets/charts/dataclawbench-light.svg" width="100%" />
</picture>

<sub>Acc (%) · 3 条已记录结果 · 3 个骨干模型 · 已记录最佳：63.4%（OpenClaw / Claude Opus 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dataclawbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围与版本

已完整阅读下述版本的正文与可用附录，并核对所用结果；未独立复现实验。

完整阅读 v3 共 25 页正文与附录 A–F，包括配置、分类结果、费用、匿名化、标注、三个完整提示和四个案例；核对表 4–5。

[arXiv 2605.02503v3 · 2026-05-27](https://arxiv.org/pdf/2605.02503v3)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 方法与测量对象

DataClawBench v3 提供组织为 18 个文件的约 206 万条企业、行业与政策记录（保留缺失、异名与单位不一致），在 492 道任务上同时评估最终答案与中间里程碑进展。

- **测量对象与构造**：492 题按难度分为简单 131、中等 286、困难 75，不预先给出相关数据源、完整模式或噪声说明；参考答案与里程碑由专家和代理在清洗后的环境中共同建立。八个模型在 OpenClaw 只读 Docker 工作区运行（每题限时 1,200 秒），仅国际比较题允许网络搜索。
- **相比既有基准**：<!-- EDITORIAL-METHOD:START -->相比 DA-Code 与 DataSciBench 以最终产物为核心，DataClawBench 额外引入里程碑与时间折扣刻画“失败前走到了哪里”；但过程指标按各自正确／错误子集分别计算，不能替代最终准确率，也不能把不同模型的失败子集视为配对样本。<!-- EDITORIAL-METHOD:END -->

[来源](https://arxiv.org/pdf/2605.02503v3)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 评分与实验条件

四项官方指标分别落在全集、答对子集与答错子集上，且各模型的推理计算设置并未统一。

- **协议与控制**：Acc 由 GLM-5 比对答案并对多子问题分项平均（不一定等于整题二元正确率）；EE 仅在答对题上计算“参考步骤数／代理步骤数”；GPR 仅在答错题上测已达成里程碑比例（裁判可从正确下游结果推断上游里程碑）；TPE 按首次达成时间以 γ = 0.9 折扣且仅计已达成里程碑，不能单独代表完成度。
- **计算预算边界**：实验保留各提供方默认参数与最大上下文，其中 GPT-5.4 关闭 thinking 而 Claude 与 Gemini 设为 high，计算预算并未对齐。

[来源](https://arxiv.org/pdf/2605.02503v3)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 结果与过程的不同测量对象（选取结果）

v3 全部 492 题；Acc 对题内分项先平均；EE 只在该模型答对题上算，GPR/TPE 只在其答错题上算，具体子集数量未单独给出；GLM-5 裁判、γ=0.9、OpenClaw 每题1,200秒；不同模型推理设置不相同。

| 模型 | Acc（%） | EE（比例） | GPR（%） | TPE（0–1） |
| --- | --- | --- | --- | --- |
| Claude Opus 4.6 | 63.4 | 0.42 | 45.1 | 0.59 |
| Gemini 3.1 Pro Preview | 45.8 | 0.32 | 33.6 | 0.41 |
| GPT-5.4 | 23.4 | 0.46 | 18.5 | 0.75 |

事实位置：表 4–5，第 6 页；公式 1–2，第 3 页；附录 A 表 7，第 12 页；附录 E，第 20–21 页 · [来源](https://arxiv.org/pdf/2605.02503v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 结果解读、来源限定与下一步

条件子集分母差异、小样本打包干预及原文内部多处不一致，使得过程指标不能脱离准确率单独解释。

- **边界与混杂**：GPT-5.4 的 EE 与 TPE 偏高但 Acc 和 GPR 偏低，说明迅速停止或仅完成少量早期步骤也可能显得“高效”；各模型答错子集不同，GPR 不构成同题配对比较；噪声／源数量／模式提示干预仅重跑 30 道原失败题且先合并去噪与去无关源，无法拆分各因素独立贡献。
- **报告口径冲突**：第 3.2 节提及确定性评估，实际结果与里程碑由 GLM-5 判分；附录表 16 总任务数写 3,934，而八行各 492 合计应为 3,936；案例 2 称公共分母变化会在逐指标 min-max 后改变排名，但若仅改变共同正比例因子，标准 min-max 应将其抵消，该因果解释须待源码核验。
- **未覆盖缺口与下一步**：固定推理强度与预算，在相同任务集上分别独立施加去噪、筛源与模式提示并增加重复运行；对正确与错误轨迹均作盲审，同步记录精确最终结果、里程碑召回与误推断，以检验过程分数能否预测后续可靠性。

[来源](https://arxiv.org/pdf/2605.02503v3)
<!-- EVIDENCE:limitations:END -->
