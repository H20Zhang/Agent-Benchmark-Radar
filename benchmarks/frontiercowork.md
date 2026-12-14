# FrontierCowork：真实跨领域专业协同工作前沿基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-30` · [原始来源](https://arxiv.org/html/2611.41685v1)<br>
> **GPT-6.2 Astra / Codex — Overall score (0–100): 58.2** (十系统最佳（Codex 框架）)；**Claude Opus 5.5 / Claude Code — Overall score (0–100): 49.5** (Claude Code 框架最佳)<br>
> <sub>表2，全部 120 项跨领域专业任务（六大领域等权平均 0–100），10 套前沿模型—框架系统均以最高推理强度单次运行。<em>系统级结果耦合了 Codex 与 Claude Code 框架差异且每题仅单次运行，媒体域（20 题）由单一评审模型 GPT-6.1 Sol 打分。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](frontiercowork.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/frontiercowork.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | 涵盖办公文档、邮件沟通、研究分析、工程修复、业务运营与媒体设计六大领域的 120 项容器化专业任务，围绕时间与空间六类协同挑战，通过隐藏程序化验证器评估真实原生工作交付物。 |
| **评测维度** | `业务规则与合规执行` · `企业业务流与 CRM` · `职场办公自动化` · `多步 API 组合编程` · `文档与语料库` · `数据库与表格` · `代码与研究仓库` · `多模态与 GUI` · `多源与异构数据` · `回答质量` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.41685v1) · [💻 代码](https://github.com/nf202/FrontierCowork) · [📊 结构化结果 JSON](../data/results/frontiercowork.json) · [📚 引用 0](https://www.semanticscholar.org/paper/9106d1380df08ba3dcebca566896089321a4e312) |
| **相关评测** | [Context2Agent Bench](context2agent-bench.md) · [EnterpriseOps-Gym](enterpriseops-gym.md) · [MS-Eval](ms-eval.md) · [TheAgentCompany](theagentcompany.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/frontiercowork-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/frontiercowork-light.svg" />
  <img alt="FrontierCowork 主轨道成绩对比图（Overall Score (0–100)）" src="../assets/charts/frontiercowork-light.svg" width="100%" />
</picture>

<sub>Overall Score (0–100) · 10 条已记录结果 · 9 个骨干模型 · 已记录最佳：58.2（Codex / GPT-6.2 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/frontiercowork.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、六类协同挑战定义、六道构造门禁、实验协议、表 1–7 及案例研究，并核验官方 GitHub 仓库可访问；未复现容器运行，也未独立检查附录案例图像。

[arXiv:2611.41685v1](https://arxiv.org/html/2611.41685v1) · [Official code](https://github.com/nf202/FrontierCowork)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

FrontierCowork 将知识工作智能体的评测对象从“从零开始的单一工具指令或问答”推进到“在持续演进的真实项目与多源异构文件间交付可直接交接的专业原生工作成果”。

- **时间 × 空间六类协同挑战**：论文系统定义六大协同挑战并仅在“移除该挑战会显著降低难度”时才标记：时间轴包含工作续接（55% 任务要求在已有半成品上修补而不破坏原内容）、长程执行（95% 任务需在多阶段维持中间状态，如业务任务多达 16 阶段）与动态适配（46% 任务中途引入政策或审批变更）；空间轴包含需求发现（58% 任务须从模糊委托与冲突邮件中推断有效规则）、跨资源依赖（97% 任务要求 ERP、表格与文档多文件一致）与多模态落地（38% 任务须检查渲染图与视觉版面），每任务平均组合 3.9 项挑战。
- **六大领域、Harbor 容器与六道质检门禁**：120 项任务分布于办公文档（22）、邮件沟通（26，5–9 轮 Enron 风格往来）、研究分析（16）、工程修复（16）、业务运营（20，3–16 阶段 ERP/账本）与媒体设计（20）共 21 种任务形态，基于真实公开统计、财报、邮件归档与开源设计素材打包为 Harbor 格式隔离容器，隐藏参考解与验证容器。每道任务发布前须全部通过真实性、挑战存在性、完备性、可解性、验证器有效性（参考解满分、空提交零分、蓄意损坏样本拒收）与可复现性六道专家门禁。
- **相比既有基准的演化**：表 1 对比显示，GDPval、APEX-Agents、Agents' Last Exam、OfficeEditBench、Workspace-Bench、EvoCowork 与 Claw 系列基准普遍缺少工作续接、中途动态变更或经空提交/参考解双重校准的隐藏程序化验证器；FrontierCowork 首次在同一容器框架内完整覆盖六大挑战并仅将无法程序验证的媒体视觉质量留给盲审模型。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

十个前沿“模型 + 运行框架”完整系统在 Harbor 平台上对全部 120 项任务各执行 1 次评测，所有系统均开启所支持的最高推理强度（highest reasoning effort）；基础设施容器故障重跑后不计入失败，超时无交付或产物无法解析得 0 分。

- **模型—框架耦合与时间预算**：`GPT-6.2 Astra` 运行在原生 `Codex` 框架中，其余九个模型（`Claude Opus 5.5`、`Claude Fable 5.1`、`Claude Sonnet 5.5`、`DeepSeek V4.1 Flash`、`Tencent Hy4`、`Kimi K3.1 Pro`、`GLM-5.3 Flash`、`Doubao Seed Evolving`、`Qwen3.8 Max`）统一运行在 `Claude Code` 框架中；单任务时限 20–180 分钟（业务域由多阶段结构界定）。除通信域本地邮件服务外，外部网络均限制为仅访问模型接口。
- **领域异构评分与等权汇总**：办公（程序化 pass/fail，原生软件重算公式）、工程（程序化 pass/fail）、研究（程序化多为 pass/fail，多阶段取终阶段）与业务（程序化逐阶段 pass/fail 取均值）均由隐藏脚本确定性评分；通信域逐行匹配参考记录并奖励未知字段留空而非瞎猜；媒体域由独立盲审模型 `GPT-6.1 Sol`（高推理强度、隐藏被测系统身份）按 5 维 0–3 分量表评判。总分为六大领域均分的等权算术平均（0–100）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：十个前沿模型—框架系统在 FrontierCowork 全部 120 项任务（6 大领域等权平均，0–100）上的主结果，均启用最高推理强度，单次运行；括号外为完整系统成绩。

| 系统 / 模型 | 综合均分（0–100） | 办公 | 沟通 | 研究 | 工程 | 业务 | 媒体 |
|---|---|---|---|---|---|---|---|
| GPT-6.2 Astra (Codex) | 58.2 | 59.1 | 44.4 | 73.3 | 62.5 | 57.0 | 53.0 |
| Claude Opus 5.5 (Claude Code) | 49.5 | 54.5 | 33.0 | 67.0 | 62.5 | 49.4 | 30.3 |
| Claude Fable 5.1 (Claude Code) | 44.9 | 36.4 | 28.8 | 62.0 | 50.0 | 46.9 | 45.3 |
| Claude Sonnet 5.5 (Claude Code) | 41.8 | 36.4 | 31.6 | 61.8 | 62.5 | 33.9 | 24.3 |
| DeepSeek V4.1 Flash (Claude Code) | 39.7 | 31.8 | 24.0 | 56.2 | 56.2 | 30.4 | 39.3 |
| Tencent Hy4 (Claude Code) | 30.5 | 22.7 | 10.0 | 49.0 | 50.0 | 30.9 | 20.0 |
| Kimi K3.1 Pro (Claude Code) | 30.2 | 18.2 | 27.3 | 55.2 | 37.5 | 25.1 | 17.7 |
| GLM-5.3 Flash (Claude Code) | 27.6 | 18.2 | 21.4 | 47.4 | 25.0 | 30.9 | 22.7 |
| Doubao Seed Evolving (Claude Code) | 25.4 | 18.2 | 13.8 | 19.9 | 50.0 | 30.9 | 19.3 |
| Qwen3.8 Max (Claude Code) | 18.1 | 9.1 | 10.6 | 25.0 | 25.0 | 23.7 | 15.3 |

来源：[Table 2; Tables 6 and 7](https://arxiv.org/html/2611.41685v1)。

- **结果支持的核心结论**：最强完整系统 `GPT-6.2 Astra (Codex)` 综合得分仅 58.2/100，在六个领域中有四个低于 60 分，且没有任何系统在任一领域超过 74 分，证明真实专业协同工作远未饱和。沟通协调是最困难领域（十系统均值仅 24.5，最高 44.4），典型失败如案例 `cd036` 中 Opus 与 Sonnet 在笔记中记录了第 9 轮新邮件证据却未回写更新已冻结的结构化状态字段（37 次状态修订中分别遗留 5 处与 9 处陈旧值）。
- **挑战分化与成本前沿**：按六大挑战拆解（表 6），需求发现（Astra 55.1 领先次席 Opus 40.8 达 +14.3 分）是拉开差距的关键维度，而媒体设计中 8/10 系统因未将渲染页与原稿逐页视觉比对导致事实保真得 0 分。推理成本呈现陡峭帕累托前沿（表 7）：`DeepSeek V4.1 Flash` 以单任务 $0.34 取得 39.7 分，`Claude Sonnet 5.5` 为 $2.13 / 41.8 分，`Claude Opus 5.5` 为 $3.78 / 49.5 分，`GPT-6.2 Astra` 为 $8.58 / 58.2 分，而 `Claude Fable 5.1` 单任务 $8.60 却比 Astra 低 13.3 分。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数反映的是“完整模型 + 特定框架”单次执行的系统级得分，不能分离模型本体与运行框架贡献，也不衡量跨多次重复运行的稳定性。

- **边界与混杂因素**：第一，框架不对称构成最直接混杂：`GPT-6.2 Astra` 运行在 `Codex` 而其余 9 个模型运行在 `Claude Code`，领跑 8.7 分的差距包含框架与模型两重效应；第二，全部 120 题仅单次运行（无 `pass^k` 或区间估计），各领域题量较小（研究与工程仅 16 题）导致单题波动幅度超过 6 分；第三，六大领域采用不同评分制（四领域二值 pass/fail、沟通连续记录匹配、媒体单模型 `GPT-6.1 Sol` 盲审打分），跨领域直接对比分差受评分粒度影响，且 GPT-6.1 Sol 评审同家族 Astra 媒体稿件存在潜在家族偏好；第四，成本估算不含各厂商上报不统一的缓存写入费。
- **未覆盖缺口与下一步控制**：下一阶段应在对齐的共享运行框架下交叉测试不同前沿模型以剥离框架混杂，引入至少 `k=3` 重复试验报告一致性区间，并对媒体域引入多家族评审与人类专家抽检校准。
<!-- EVIDENCE:limitations:END -->
