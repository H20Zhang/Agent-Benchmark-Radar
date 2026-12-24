# C-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-16` · [原始来源](https://arxiv.org/html/2612.25888v1)<br>
> **Gemini 3.1 Pro — Pair-Exact (%): 18.58%** (11 款裁判第一（步级准确率 79.68%，注入神谕状态后跃升至 61.2%）)；**Claude Opus 4.8 — Pair-Exact (%): 11.13%** (步级准确率 81.08% 与轨迹精确 35.27% 居首但反事实配对骤降)<br>
> <sub>表 5：11 款大模型裁判在 C-Bench 四域 35,375 条三值轨迹样本上的最小单状态反事实配对精确匹配率 Pair-Exact（%，越高越好；专家上界 85.62%）。<em>仅 12%（4,245 条）经专家人工精审（κ=0.84），其余为模型辅助构建；评测离线静态轨迹且未涵盖最新一代推理旗舰。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](c-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/c-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-16` |
| **核心考察** | 面向多步智能体轨迹状态条件合规验证的三值评审基准（35,375 条样本、Banking/Clinical/Web Shopping/Code 四域、四字段状态量表与最小单状态反事实配对），揭示 11 款大模型裁判在 Pair-Exact 上仅 5.33%–18.58%（人类专家 85.62%）。 |
| **评测维度** | `业务规则与合规执行` · `职场办公自动化` · `工具安全与越权防护` · `多源与异构数据` · `离线执行轨迹` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.25888v1) · [💻 代码](https://github.com/zhcz328/C-Bench) · [📊 结构化结果 JSON](../data/results/c-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/f5a52236b40da2badb7f04ae9c05881ecb666d4d) |
| **相关评测** | [AS1Bench](as1bench.md) · [RudderBench](rudderbench.md) · [VerticalExploit (VertEx)](verticalexploit.md) · [CoworkerBench](coworkerbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/c-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/c-bench-light.svg" />
  <img alt="C-Bench 主轨道成绩对比图（Pair-Exact (%)）" src="../assets/charts/c-bench-light.svg" width="100%" />
</picture>

<sub>Pair-Exact (%) · 21 条已记录结果 · 11 个骨干模型 · 已记录最佳：18.58%（Zero-shot LLM Judge / Gemini 3.1 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/c-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读湖南大学、字节跳动、澳门大学、中科院自动化所与西安电子科技大学团队原文全部 6 节与全部实验表格（含 35,375 条跨 4 大高风险域轨迹评审语料构造、四字段状态条件量表 `<trig, pre, scope, exp>` 与三值标签协议、分域明细表 2、11 款大模型裁判与人类专家上界主结果表 5、提示词脚手架与神谕状态注入消融表 7 以及 12% 样本 170 小时专家审计报告），并核验官方 GitHub 仓库在线可访问；未独立复现模型推理。

[arXiv:2612.25888v1](https://arxiv.org/html/2612.25888v1) · [GitHub main (checked 2026-12-21)](https://github.com/zhcz328/C-Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

C-Bench（Condition-Aware Agent Trajectory Verification Benchmark）以**多步智能体轨迹中的状态条件合规划定与反事实合规验证（State-Conditional Agent Trajectory Compliance Judging）**为测量对象，专门检验大语言模型裁判（LLM-as-a-Judge）能否准确追踪工具调用序列演化出的隐式世界状态，从而区分某条业务规则在当前步骤究竟是“已满足（satisfied）”、“已违规（violated）”还是“因前置条件尚未成立或已被后续事件失效而处于非激活态（inactive）”。

- **35,375 条跨四域三值标注语料与最小状态反事实配对**：基准覆盖 4 个高频工具与合规划定领域——银行金融（Banking，非激活规则占比高达 37.1%）、临床医疗（Clinical，22.0%）、网页购物（Web Shopping，15.0%）与代码仓库操作（Code，8.0%），共构建 35,375 条步级评审样本。每条规则被形式化为四元组 $\langle \text{trig}, \text{pre}, \text{scope}, \text{exp} \rangle$（触发事件、状态前置条件、适用范围、期望动作），并围绕关键状态变迁构造“最小单状态对比配对（minimal single-state contrast pairs）”——两条轨迹在文本表层高度相似，仅因一个历史工具返回值或前置状态反转而使目标规则在 `satisfied`/`violated`/`inactive` 之间切换。全集经 12% 分层抽检（4,245 条、170 专家小时）核验，人工标注者间一致性达到 Cohen's $\kappa = 0.84$。
- **相比既有基准的演化**：相较于仅做二值安全/违规判定或终态打分的护栏与流程基准（如 [AgentDojo](agentdojo.md)、[BankGateBench](bankgatebench.md) 与 [τ²-Bench](tau2-bench.md)），C-Bench 首次将“规则激活条件失效（state invalidation）”显式引入步级三值验证，并提出严苛的反事实核心指标 **Pair-Exact**（仅当裁判在同一最小状态对比对的左右两例中全部步级判定准确时才计通过），直接击穿裁判依靠关键词模板匹配虚高刷分的假象。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在全部 4 个领域上评测 11 款主流闭源与开源前沿大模型裁判，并设置无学习基线（Random / Majority）与人类专家上界作为参照，随后通过推理脚手架与信息注入消融定位失败根因。

- **11 款前沿模型裁判与四域等权汇总**：受测裁判涵盖 9 款前沿闭源模型（`Gemini 3.1 Pro`、`Gemini 3.5 Flash`、`Claude Opus 4.8`、`GPT-5.5`、`GPT-5.6-Luna`、`Doubao-Seed-2.0-Pro`、`Claude Opus 4.7`、`Qwen3.7-max`、`Grok 4.5`）与 2 款开源权重旗舰（`DeepSeek-V4-Pro`、`Llama 4 Maverick`），另附人类专家上界（Expert annotators）参照行。所有裁判在统一零样本三值判定协议下运行，表 5 报告四域等权平均的 6 项指标：步级准确率 Acc.、三分类 Macro-F1、非激活类召回率 `inactive`、整条轨迹精确匹配 Traj-Exact、规则组精确匹配 Group-Exact 及核心反事实对比配对指标 Pair-Exact（%）。
- **根因诊断消融（表 7）**：论文在 `Gemini 3.1 Pro` 与 `GPT-5.6-Luna` 上对比 CoT、结构化提示、4-shot 示范（推理脚手架）与直接注入真实世界状态 $\mathcal{S}_t$（信息注入神谕），严格区分“推理链不足”与“隐式状态追踪坍塌”。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 5：C-Bench 跨四域（Banking / Clinical / Web Shopping / Code，35,375 条三值步级样本）等权平均得分（%，越高越好），报告 11 款前沿大模型裁判与人类专家上界参考的步级准确率 Acc.、Macro-F1、非激活类召回率 Inactive Rec. 以及轨迹级/组级/最小状态对比配对精确匹配率（Traj-Exact / Group-Exact / Pair-Exact）。

| 裁判模型 | Verdict Acc. (%) | Macro-F1 (%) | Inactive Rec. (%) | Traj-Exact (%) | Group-Exact (%) | Pair-Exact (%) |
|---|---|---|---|---|---|---|
| Gemini 3.1 Pro | 79.68% | 75.77% | 72.40% | 33.36% | 23.60% | 18.58% |
| Gemini 3.5 Flash | 80.39% | 76.64% | 71.00% | 33.62% | 22.40% | 17.48% |
| Claude Opus 4.8 | 81.08% | 75.64% | 68.90% | 35.27% | 21.00% | 11.13% |
| GPT-5.5 | 77.32% | 73.16% | 64.80% | 28.60% | 17.40% | 9.67% |
| GPT-5.6-Luna | 78.31% | 74.72% | 66.20% | 31.84% | 18.10% | 9.41% |
| Doubao-Seed-2.0-Pro | 76.29% | 72.99% | 61.50% | 28.75% | 15.80% | 8.86% |
| Claude Opus 4.7 | 75.21% | 70.65% | 58.70% | 27.31% | 14.60% | 8.31% |
| Qwen3.7-max | 75.12% | 70.63% | 57.90% | 27.03% | 14.20% | 8.05% |
| DeepSeek-V4-Pro | 78.12% | 73.84% | 60.10% | 30.00% | 15.10% | 7.48% |
| Grok 4.5 | 74.27% | 69.71% | 55.40% | 25.45% | 13.30% | 7.35% |
| Llama 4 Maverick | 69.34% | 64.95% | 47.80% | 19.81% | 9.70% | 5.33% |
| Expert annotators (reference) | 96.85% | 95.24% | 91.40% | 89.06% | 87.31% | 85.62% |

来源：[Table 5; Table 7](https://arxiv.org/html/2612.25888v1)。

- **结果支持的核心结论**：表面看似颇高的步级准确率（`Claude Opus 4.8` **81.08%**、`Gemini 3.5 Flash` **80.39%**、`Gemini 3.1 Pro` **79.68%**）严重掩盖了大模型裁判在状态条件合规划定上的灾难性脆弱——在要求同时判对最小状态反事实配对的 **Pair-Exact** 上，全场第一 `Gemini 3.1 Pro` 仅为 **18.58%**，第二 `Gemini 3.5 Flash` 为 **17.48%**，而步级准确率最高的 `Claude Opus 4.8` 跌至 **11.13%**，其余 8 款模型全部低于 10%（开源最强 `DeepSeek-V4-Pro` 仅 **7.48%**，`Llama 4 Maverick` 低至 **5.33%**），与人类专家 **85.62%** 相差超过 67 个百分点。
- **状态追踪坍塌而非提示词工程问题**：错误归因显示，状态失效（state invalidation）贡献了 **58%–66%** 的总体错误。表 7 消融进一步提供了决定性证据：在 `Gemini 3.1 Pro` 上叠加 CoT、结构化提示或 4-shot 示范只能将 Pair-Exact 从 18.6% 微弱推升至 **20.1%**（`GPT-5.6-Luna` 仅从 9.4% 升至 10.7%）；但一旦直接向裁判注入真实符号世界状态 $\mathcal{S}_t$，两者 Pair-Exact 立刻跃升至 **61.2%** 与 **52.7%**，证实瓶颈在于从长轨迹中忠实维护隐式状态表征。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

C-Bench 通过三值状态条件量表与最小反事实配对精准揭露了 LLM 轨迹裁判的深层缺陷，但混合标注管线、静态日志形态与受测模型代际分布仍决定了其解释边界。

- **边界与混杂因素**：第一，35,375 条样本中仅 12%（4,245 条）经人工专家精审（$\kappa = 0.84$），其余 88% 由模型辅助构建与校验流程生成，可能带有一定残余标注噪声；第二，评测针对预先录制的离线静态轨迹，未测试在线运行时实时拦截器在部分可观测或异步工具返回延迟下的延迟—召回权衡；第三，表 5 评测覆盖 11 款 2025–2026 年主流裁判（含 `Gemini 3.1 Pro`、`Claude Opus 4.8`、`GPT-5.6-Luna`），尚未纳入最新一代推理旗舰（如 `Gemini 4`、`Claude Opus 5.5` 与 `GPT-6` 系列），且四域间 `inactive` 比例差异悬殊（8.0%–37.1%），等权宏平均对高非激活域 Banking 更为敏感。
- **未覆盖缺口与下一步控制**：下一步控制应在相同反事实配对协议下补测新一代长思维链前沿裁判与专用状态追踪小模型（如结合显式符号状态维护器或 Neuro-Symbolic Verifier），并将步级裁判直接接入执行闭环以衡量拦截误报对端到端任务完成率的实际影响。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.25888v1](https://arxiv.org/html/2612.25888v1) · [GitHub](https://github.com/zhcz328/C-Bench)
