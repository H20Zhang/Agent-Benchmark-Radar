# BuggyMLE（BuggyMLEBench-Lite）：通过可控故障注入扩展机器学习工程仓库调试难度

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-18` · [原始来源](https://arxiv.org/html/2611.25088v1)<br>
> **BuggyMLE Harness (Claude Code CLI) / Claude Sonnet 5.5 — 10-Bug Full Repair: 31.8%** (Recovery 86.4%，80 轮统一预算；9/14 模型为 0.0%)；**BuggyMLE Harness (Claude Code CLI) / Claude Opus 5.5 — 1-Bug / 50-Bug Full Repair: 95.5% / 9.1%** (5-Bug 31.8%，10-Bug 13.6%（Recovery 92.2%）)<br>
> <sub>表 2 与附录表 22，BuggyMLEBench-Lite 88 项因果核验任务（22 个 MLE-Bench Lite 仓库 × 1/5/10/50 缺陷四档）在 14 款模型上的 Full Repair（%）与 Recovery（%）。<em>v1 论文尚未公开代码与数据集；单轮 rollout（每档 n=22），缺失 OpenAI 模型，逐缺陷验证依赖同族 Claude Haiku 5.5 裁判且部分模型上下文窗口与框架配置不完全一致。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](buggymle.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/buggymle.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-18` |
| **核心考察** | 面向多文件机器学习仓库的难度分级调试评测基准（BuggyMLEBench-Lite），在 22 个 MLE-Bench Lite 仓库上通过可控故障注入与两阶段因果核验构建 88 项任务（1/5/10/50 缺陷四档），并配套代码复杂度指数（CCI）与 6,674 份合成缺陷仓库。 |
| **评测维度** | `数据代码生成` · `ML Engineering` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.25088v1) · [📊 结构化结果 JSON](../data/results/buggymle.json) · [📚 引用 0](https://www.semanticscholar.org/paper/670553a0a7bb1a0aa84a39a9b37599a290ba4703) |
| **相关评测** | [FantasticML](fantasticml.md) · [RSI-Exam 1.0](rsi-exam.md) · [AutoResearch Arena](autoresearch-arena.md) · [DeltaScience](deltascience.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/buggymle-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/buggymle-light.svg" />
  <img alt="BuggyMLE (BuggyMLEBench-Lite) 主轨道成绩对比图（Full Repair (%)）" src="../assets/charts/buggymle-light.svg" width="100%" />
</picture>

<sub>Full Repair (%) · 70 条已记录结果 · 10 个骨干模型 · 已记录最佳：31.8%（BuggyMLE Harness (Claude Code CLI) / Claude Sonnet 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/buggymle.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 与 PDF（摘要、CCI 复杂度建模、四阶段故障注入与两阶段因果消融核验、BuggyMLEBench-Lite 88 项任务构建、表 2 及附录表 22 全量实验、跨基准迁移与局限性），并检索 GitHub/HuggingFace 确认 v1 尚未发布公开代码或数据集；未复现实验。

[arXiv:2611.25088v1](https://arxiv.org/html/2611.25088v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

BuggyMLE 将机器学习工程（MLE）智能体的测量对象从“从零编写单脚本竞赛方案并只看最终榜单分数”推进到**多文件 ML 仓库的可控难度分级调试与静默缺陷因果修复**，首次把代码库复杂度与故障交互规模形式化为可调节的评测坐标。

- **代码复杂度指数（CCI）与故障注入流水线**：作者提取 10 项静态与补丁结构特征构建 CCI，在 8 个公开编程基准上以 $R^2 = 0.951$ 预测模型平均解决率，识别出补丁规模与结构复杂度是主导难度的核心因子。基于 CCI，BuggyMLE 采用四阶段代理注入与两阶段因果消融核验（逐缺陷单独回退确认其可验证地损害验证指标或破坏管线），在 222 个 ML 源仓库上合成 6,674 份含约 26 万行注入代码的缺陷仓库（其中 200 个源仓库构成训练课程，22 个 MLE-Bench Lite 仓库保留为测试基准）。
- **BuggyMLEBench-Lite 四档难度阶梯与三重判定**：在 22 个留出 MLE-Bench Lite 仓库上构建 1 Bug、5 Bugs、10 Bugs 与 50 Bugs（仓库规模翻倍并注入 23–60 个缺陷）共 88 项因果核验任务。与仅看指标是否提升的弱判定不同，**Full Repair** 要求同时满足三项条件：（1）指标恢复率 $\ge 0.99$；（2）管线路由完整性未遭绕过或作弊；（3）由 Claude Haiku 5.5 逐一对照真实注入清单确认全部缺陷均被实质修复。
- **相比既有基准的演化**：相比 `MLE-Bench`、`MLE-Dojo` 与 `DeltaML-Bench` 侧重端到端特征工程与超参调优，BuggyMLE 填补了“在既有复杂多文件 ML 代码库中定位并修复多层静默逻辑/训练/数据缺陷”的测量缺口，并防止模型通过推倒重写简单基线来绕开调试任务。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

全部 14 款模型（5 款前沿模型、5 款轻量/开源基线、4 款基于 Qwen3.5-9B 的课程微调/强化学习模型）在无额外工具限制的 GPU Docker Shell 中运行，每档 22 题、每题单次 rollout，共 1,232 次评测回合；1/5/10 缺陷档统一上限 80 轮交互，50 缺陷档放宽至 150 轮。

- **主轨道选择与严控口径**：本雷达以 `10-bugs-full-repair` 作为主轨道（全 14 款模型共享统一 80 轮预算，且避免 1 Bug 档 95.5% 饱和与 50 Bugs 档 12/14 模型归零的地板效应），并将 1/5/50 Bugs Full Repair 与 10 Bugs Recovery 严格拆分为独立对照轨道，不混合不同档位或指标。
- **关键协议差异**：Anthropic 模型经由 Claude Code CLI 评测，Gemini 模型经由 Vertex AI 评测；多数模型上限 98k 上下文，但 `Claude Haiku 4.5`（150k）以及 `Claude Sonnet 4.6`、`Gemini 3.8 Flash`、`Gemini 3.5 Flash-Lite`（262k）使用了扩展窗口，且 `Qwen3.8-27B` 关闭了思考模式（no thinking），横向对比时须注明此类执行差异。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 2（BuggyMLEBench-Lite 四个难度档位，每档 n=22 项 MLE-Bench Lite 仓库任务，单次 rollout；1/5/10 缺陷上限 80 轮，50 缺陷上限 150 轮）：主要前沿、轻量与 9B 课程训练模型的 Full Repair（%）及 10 Bugs 档 Recovery（%）。

| 模型 | 1 Bug Full Repair（%） | 5 Bugs Full Repair（%） | 10 Bugs Full Repair（%） | 10 Bugs Recovery（%） | 50 Bugs Full Repair（%） |
|---|---|---|---|---|---|
| Claude Opus 5.5 | 95.5 | 31.8 | 13.6 | 92.2 | 9.1 |
| Claude Sonnet 5.5 | 90.9 | 27.3 | 31.8 | 86.4 | 0.0 |
| Qwen3.5-9B (All Difficulties SFT+RL) | 72.7 | 22.7 | 18.2 | 81.1 | 0.0 |
| Claude Haiku 5.5 | 77.3 | 18.2 | 0.0 | 71.1 | 0.0 |
| Gemini 3.8 Flash | 27.3 | 13.6 | 13.6 | 18.5 | 4.5 |
| Qwen3.5-9B (Hard Only SFT+RL) | 22.7 | 18.2 | 9.1 | 59.6 | 0.0 |
| Qwen3.8-27B (no thinking) | 40.9 | 4.5 | 0.0 | 53.1 | 0.0 |
| Qwen3.5-9B (Base) | 13.6 | 0.0 | 0.0 | 48.8 | 0.0 |

来源：[Table 2 & Appendix Table 22](https://arxiv.org/html/2611.25088v1)。

- **结果支持的核心结论**：（1）**难度随缺陷数陡峭坍塌**：最优 Full Repair 从 1 Bug 的 95.5%（`Claude Opus 5.5`）骤降至 5 Bugs 的 31.8%、10 Bugs 的 31.8%（`Claude Sonnet 5.5`，且 14 款模型中有 9 款为 0.0%）与 50 Bugs 的 9.1%（`Claude Opus 5.5`，其余仅 `Gemini 3.8 Flash` 得 4.5%）；（2）**指标恢复与真实全修严重背离**：在 10 Bugs 档，`Claude Opus 5.5` 恢复了 92.2% 的原始指标却仅在 13.6% 的任务上完成全缺陷修复，说明高能力模型常通过局部补偿或次优改动逼近指标而遗漏隐藏缺陷；（3）**多难度课程 RL 有效且跨领域迁移**：基于 200 个独立仓库的全难度 SFT+RL 将 `Qwen3.5-9B` 的 10 Bugs Full Repair 从 0.0% 提升至 18.2%（Recovery 48.8%→81.1%），并显著优于 Easy Only（0.0%）与 Hard Only（9.1%），且迁移提升 SWE-bench Lite（24%→33%）与 LiveCodeBench v6（69%→71%）。
- **最强替代解释**：`Claude Sonnet 5.5` 在 10 Bugs 档反超 `Claude Opus 5.5`（31.8% vs 13.6%，即 7/22 vs 3/22）但 Recovery 反而略低（86.4% vs 92.2%），在每档仅 $n=22$、单次 rollout 下可能受高方差及逐缺陷裁判严格度影响。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

BuggyMLE 提供了迄今最清晰的 ML 仓库多缺陷调试难度梯度，但在开源可复现性、裁判独立性与模型覆盖上存在重要边界。

- **边界与混杂因素**：第一，v1 论文尚未公开 GitHub 仓库、88 项评测任务容器或注入脚本，亦无明确发布时间表，外部团队目前无法独立复现或提交新模型；第二，逐缺陷修复判定依赖 `Claude Haiku 5.5` 裁判，与排名前列的 Anthropic 模型同源，存在潜在同族评判偏好；第三，评测完全缺失 OpenAI（GPT/Codex）系列模型，部分基线混用了不同上下文窗口（98k vs 150k/262k）与 CLI 入口，`Qwen3.8-27B` 关闭了思考模式，且每档仅 22 题单次运行难以支撑细粒度排名。
- **未覆盖缺口与下一步控制**：下一步首要任务是公开发布 BuggyMLEBench-Lite 任务集、Docker 沙箱与验证提示词；在统一上下文与脚手架下补测 OpenAI 及多家族前沿模型并采用多随机种子评估；同时引入异族裁判与人工抽检标定逐缺陷 Oracle 的假阴性/假阳性率。
<!-- EVIDENCE:limitations:END -->
