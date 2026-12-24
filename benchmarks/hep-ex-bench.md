# HEP-Ex-Bench：基于封闭世界与盲分析信号注入的高能物理实验数据分析基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-20` · [原始来源](https://hep-ex-bench.github.io/)<br>
> **Antigravity (medium) / Gemini 4 Argon — Overall 4-Task Mean (% of Ref): 59.9%** (±7.9% SE（36 会话）；HLM 31.2%, HW 56.8%, LC 20.1%, JC 131.6%，均价 $32.1)；**Codex (medium) / GPT-6 Astra — Overall 4-Task Mean (% of Ref): 37.8%** (±3.5% SE（36 会话）；HLM 52.6%, HW 47.0%, LC 13.2%, JC 38.5%，均价 $107.1)<br>
> <sub>图 5 与官方榜单 DATA v2，11 款前沿模型在 4 项 CMS 物理分析任务 × 3 档提示脚手架（P0/P1/P2）× 3 次运行（共 396 次标准会话）上的四任务均值相对专家参考分（% of Ref）。<em>仅含 4 项单一 CMS 物理实验任务且单次会话方差大；不同模型家族使用各自原生框架与默认推理预算（Antigravity/Codex/Claude Code medium vs OpenCode max/xhigh），且封闭测试世界不公开。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](hep-ex-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/hep-ex-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-20` |
| **核心考察** | 基于 CMS 开放数据的高能物理盲分析与统计建模评测基准：智能体构建端到端数据分析管线（run.sh），冻结后在 10–40 个含隐藏真值的封闭世界（sealed worlds）上以严格恰当的对数与不确定度校准规则客观计分。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `统计与因果` · `代码与研究仓库` · `回答质量` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.28194v1) · [💻 代码](https://github.com/hep-ex-bench/hep-ex-bench) · [📦 数据](https://huggingface.co/hep-ex-bench) · [🏆 榜单](https://hep-ex-bench.github.io/) · [📊 结构化结果 JSON](../data/results/hep-ex-bench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/e3382365eef9391c85d59f3a2144f859300702c0) |
| **相关评测** | [AI4Sci-Bench](ai4sci-bench.md) · [DeltaScience](deltascience.md) · [StatValidBench](statvalidbench.md) · [FDABench2](fdabench2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/hep-ex-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/hep-ex-bench-light.svg" />
  <img alt="HEP-Ex-Bench 主轨道成绩对比图（Score vs. Expert Reference (% of ref)）" src="../assets/charts/hep-ex-bench-light.svg" width="100%" />
</picture>

<sub>Score vs. Expert Reference (% of ref) · 55 条已记录结果 · 11 个骨干模型 · 已记录最佳：59.9% of ref（Antigravity (medium) / Gemini 4 Argon） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/hep-ex-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 与 PDF（摘要、表 1 方法对比、4 项 CMS 物理分析任务设计、封闭世界信号注入与严格恰当评分规则、图 5 及误差/成本分析），并核验官方 GitHub 评测框架、HuggingFace 公开数据集（HiggsLepMass/HiggsWidth/LepCalib 3/4 在线，JetCalib 暂未上架）及官方榜单 DATA v2 全量 396 次标准会话原始记录；未复现实验。

[arXiv:2611.28194v1](https://arxiv.org/html/2611.28194v1) · [Official harness (Apache-2.0)](https://github.com/hep-ex-bench/hep-ex-bench) · [Official Leaderboard DATA v2](https://hep-ex-bench.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

HEP-Ex-Bench 将科研数据分析智能体的测量对象从“在静态公开数据上输出可被记忆或 LLM 裁判打分的点估计”彻底推进到**封闭世界盲分析（blind analysis）、冻结管线跨真值重跑与严格恰当的不确定度校准评分**。

- **四项完整探测器级 CMS 物理分析任务**：智能体基于真实 CMS Open Data 完整探测器模拟（`MiniAOD`/`NanoAOD` 重建对象）编写端到端分析管线 `run.sh`，覆盖四项核心统计与校准问题：`HiggsLepMass`（希格斯四轻子质量测量，40 个封闭世界）、`HiggsWidth`（离壳/在壳宽度限制，30 个世界）、`LepCalib`（轻子能量刻度与分辨率校准，10 个世界）与 `JetCalib`（喷注响应校准，32 个世界），并跨越 13 组探测器响应剖面。
- **封闭世界信号注入与严格恰当评分规则**：开发阶段智能体绝不接触测试真值；提交的 `run.sh` 冻结后由评估器在 10–40 个重新抽取并注入隐藏真值的封闭世界数据集上离线重跑。评分采用无 LLM 裁判的严格恰当对数与质量规则 $S = e^{-2\Delta_{\text{total}}}$，并除以物理专家参考管线得分得 $R = S/S_{\text{ref}}$（超过 100% 即在统计精度与校准上超越人类专家参考），同时惩罚点估计偏差、过小（过度自信）和过大（过度保守）的不确定度区间。
- **相比既有基准的演化**：相比 `StatFormBench`、`StataBench`、`CausalDS` 或静态 Kaggle 数据挑战，HEP-Ex-Bench 首次在高维带噪声物理事件流上把“抗数据泄露的盲管线泛化”与“系统误差/不确定度覆盖校准”做成端到端可执行客观指标。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

标准评测活动涵盖 11 款模型 × 4 项任务 × 3 档提示脚手架（`P0` 开放科研目标、`P1` 中度方法提示、`P2` 详细步骤引导）× 3 次独立重复运行，共 396 次标准会话（每模型 36 次；`Qwen3.8-Flash-Next` 在 `HiggsWidth` 有 1 次规则违规未计分，有效 $n=35$；另含 9 次 `Claude Opus 5.5` 在 `HiggsLepMass` 上的推理预算消融，已按协议隔离不并入主轨道）。

- **主轨道与任务分轨**：本雷达以 `overall-relative-score`（四任务均值 `% of Ref`，等权平均四项任务得分）为主轨道，严格对齐官网 `buildGroups` 聚合逻辑与论文图 5；四个单任务轨道独立记录，清晰呈现能力结构差异。
- **跨框架与预算混杂提示**：每家模型使用其原生智能体脚手架与默认推理档位——Gemini 家族用 Antigravity（`medium`，含 30 分钟超时自动续跑）、OpenAI 用 Codex（`medium`）、Anthropic 用 Claude Code（`medium`）、开源模型用 OpenCode（`max` 或 `xhigh`），因此榜单分数反映的是“模型 + 原生智能体框架”组合实力而非纯底座单变量对照。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方榜单 DATA v2（对应论文图 5；11 款模型 × 4 项 CMS 封闭世界任务 × P0/P1/P2 三档提示 × 3 次运行 = 396 次标准会话，排除 9 次 Opus 5.5 推理预算消融；Qwen3.8-Flash-Next 在 HiggsWidth 含 1 次规则违规未计分，n=35）：相对专家参考的标准化得分（% of Ref）与单会话均价（USD）。

| 模型与原生框架 | 总均分（% of Ref） | HiggsLepMass（%） | HiggsWidth（%） | LepCalib（%） | JetCalib（%） | 均价（USD） |
|---|---|---|---|---|---|---|
| Gemini 4 Argon (Antigravity, medium) | 59.9 | 31.2 | 56.8 | 20.1 | 131.6 | 32.1 |
| GPT-6 Astra (Codex, medium) | 37.8 | 52.6 | 47.0 | 13.2 | 38.5 | 107.1 |
| Gemini 4 Hydrogen (Antigravity, medium) | 35.8 | 27.1 | 46.5 | 0.7 | 68.9 | 3.6 |
| Claude Opus 5.5 (Claude Code, medium) | 30.5 | 48.9 | 49.8 | 11.1 | 12.2 | 35.3 |
| GPT-6.1 Sol (Codex, medium) | 27.7 | 21.7 | 48.2 | 11.2 | 29.6 | 18.1 |
| Claude Sonnet 5.5 (Claude Code, medium) | 25.3 | 27.5 | 40.3 | 4.2 | 29.1 | 20.4 |
| DeepSeek V4.1 Flash (OpenCode, max) | 5.8 | 10.2 | 6.8 | 1.2 | 5.0 | 13.4 |
| GLM-5.3 (OpenCode, max) | 3.1 | 1.1 | 0.6 | 0.1 | 10.6 | 68.4 |
| Qwen3.8-Flash-Next (OpenCode, xhigh) | 2.8 | 0.2 | 1.8 | 0.2 | 9.0 | 10.8 |
| GPT-6 Luna (Codex, medium) | 2.6 | 0.7 | 7.6 | 0.1 | 2.1 | 1.9 |
| Gemini 3.8 Flash (Antigravity, medium) | 1.6 | 1.7 | 2.6 | 0.2 | 2.0 | 2.9 |

来源：[Official Leaderboard DATA v2 (matching arXiv:2611.28194v1 Fig. 5)](https://hep-ex-bench.github.io/)。

- **结果支持的核心结论**：（1）**任务级强弱极度分化与专家级局部突破**：`Gemini 4 Argon` 以 59.9%（$\pm 7.9\%$）居首并在 `JetCalib` 上以 131.6% 超越人类专家参考，但在 `HiggsLepMass` 上反由 `GPT-6 Astra`（52.6%）与 `Claude Opus 5.5`（48.9%）领先；而 `LepCalib` 对所有系统仍是硬骨头（最高仅 20.1%）；（2）**前沿闭源与开源/轻量梯队鸿沟悬殊**：六款顶级闭源模型均在 25.3%–59.9%，而三款开源模型（`DeepSeek V4.1 Flash` 5.8%、`GLM-5.3` 3.1%、`Qwen3.8-Flash-Next` 2.8%）即便在 OpenCode `max`/`xhigh` 下仍难以构建可靠的不确定度校准管线；（3）**成本效率跨两个数量级**：`Gemini 4 Hydrogen` 以每会话 $3.6 拿到 35.8%，接近花费 $107.1 的 `GPT-6 Astra`（37.8%），但其在 `LepCalib` 上几乎归零（0.7%）。
- **最强替代解释**：`Gemini 4 Argon` 59.9% 的总均分高度受单项 `JetCalib`（131.6%）拉动（其余三项均值仅 36.0%），且 Antigravity 的 30 分钟超时自动续跑机制允许更长墙钟迭代，与 Codex/Claude Code 并非严格等价的脚手架条件。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

HEP-Ex-Bench 树立了防记忆、不确定度校准的科学数据分析评测标杆，但其任务广度、数据完整性与脚手架耦合同样带来清晰局限。

- **边界与混杂因素**：第一，全部 4 项任务均来自单一高能物理实验（LHC CMS）与单一物理分析生态，样本量仅 4 题且单会话方差极大（如 `Claude Opus 5.5` 在 `HiggsLepMass` 上跨会话波动于 8%–89%）；第二，各家族模型绑定不同原生智能体框架与默认推理预算，无法严格归因于底层模型 vs. 脚手架贡献；第三，核验 HuggingFace 组织时 `JetCalib` 的公开开发集尚未上架（仅其余 3 题在线），且封闭测试世界出于防泄密设计不对外公开，外部评测需提交代码由作者代跑。
- **未覆盖缺口与下一步控制**：下一步应补齐 `JetCalib` 公开开发集，开展“同框架跨模型 / 同模型跨框架”受控消融以解耦脚手架效应，搭建自动化远程封闭世界评测服务，并将盲分析信号注入范式扩展至天体物理、气候与生物统计等更多实验科学领域。
<!-- EVIDENCE:limitations:END -->
