# DeltaScience：面向真实科研与工业研发交付物的多学科智能体评测平台

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **历史论文结果（非首版参考）** · `v2：2026-12-01（首版 2026-11-26）` · [原始来源](https://arxiv.org/html/2611.35868v2)<br>
> **Codex / GPT-6.2 Astra — 5-Run Mean (0–100): 61.3** (95% CI [51.3, 70.6]，pass@1 55.7%，pass@5 60.0%，pass^5 49.2%)；**Codex / GPT-6.2 Sol — 5-Run Mean (0–100): 56.0** (Qwen4-Max + Qoder 44.0（Tool-Use 类以 41.8 领先）)<br>
> <sub>表 5，DeltaScience v1.0 全量 65 项私密科研任务 × 5 次独立运行（3,575 次运行）的 0–100 等权均分、pass@1 与 pass^5 可靠性指标。<em>首版 11 组配置未纳入 Anthropic Claude 与 Google Gemini 家族模型；除四组受控对照外多数模型与专属框架绑定，且 65 项评测集保持私密。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](deltascience.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/deltascience.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-11-26` |
| **核心考察** | 面向真实科研与工业研发交付物的多学科智能体评测平台，在隔离 Bohrium 沙箱中以连续物理验收指标与五次运行可靠性（pass@1/pass@5/pass^5）评测 65 项私密跨学科任务及版本化 Model + Harness 配置。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `ML Engineering` · `统计与因果` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.35868) · [💻 代码](https://github.com/deepmodeling/DeltaScience) · [🌐 项目](https://deltascience.bohrium.com/) · [📊 结构化结果 JSON](../data/results/deltascience.json) · [📚 引用 2](https://www.semanticscholar.org/paper/07b6224f439294a179e0b0a42fb041206c8990d9) |
| **相关评测** | [AI4Sci-Bench](ai4sci-bench.md) · [RSI-Exam 1.0](rsi-exam.md) · [AutoResearch Arena](autoresearch-arena.md) · [HEP-Ex-Bench](hep-ex-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/deltascience-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/deltascience-light.svg" />
  <img alt="DeltaScience 主轨道成绩对比图（5-Run Mean (0–100)）" src="../assets/charts/deltascience-light.svg" width="100%" />
</picture>

<sub>5-Run Mean (0–100) · 33 条已记录结果 · 10 个骨干模型 · 已记录最佳：61.3（Codex / GPT-6.2 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/deltascience.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 arXiv HTML 全文（摘要、引言、表 1–11、65 项私密任务四元组定义与跨学科分类、5 次独立运行可靠性指标与配对自助法统计、Bohrium 三层隔离沙箱与 10,000+ 并发调度架构、11 组版本化 Model + Harness 全量成绩、方差分解与控制变量对比、零分轨迹归因及三层解耦治理路线），并核验官方 GitHub 仓库与在线榜单可访问；未复现实验。

[arXiv:2611.35868v2](https://arxiv.org/html/2611.35868v2) · [Official code](https://github.com/deepmodeling/DeltaScience) · [Official leaderboard](https://deltascience.bohrium.com/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

DeltaScience 将科学智能体评测从“静态学科问答或单次跑通的代码片段”推进到**私密防污染真实科研任务 × 连续物理验收指标 × 5 次独立运行工程级可靠性（`pass@1` / `pass@5` / `pass^5`）× 版本化 Model + Harness 联合评测单元**，直接回答智能体交付的科学结果能否真正通过科研与工业研发验收。

- **65 项跨学科私密任务与四类互斥工作流**：v1.0 共收录 65 项源自一线高校课题组与工业研发团队（药物发现、材料、能源、工程等）的私密任务（另在 GitHub 开源 7 项代表性任务），以四元组 $\langle\mathcal{I},\mathcal{C},\mathcal{D},\mathcal{V}\rangle$ 明确输入数据、固定镜像与算力/时长约束、机器可检交付物及独立连续评分验收规则 $s\in[0,1]$。任务覆盖 7 大学科群与 35 个细分方向（化学 24、物理 22、生命科学 21、数学与计算机 11、材料科学 9、工程 6、地球科学 1，其中 29 题即 44.6% 跨越两个以上学科群），并划分为四类互斥任务：**开放设计与搜索**（23 题，如分子胶、仿星器边界、量子纠错码）、**多阶段数据分析**（16 题，如多队列与单细胞/肿瘤异质性多组学管线）、**数值仿真与计算**（15 题，如托卡马克平衡与超声速边界层）以及**领域工具链规划**（11 题，如开放路线逆合成）。
- **连续验收、工程可靠性与配对方差分解**：除 5 次运行等权均分（0–100）外，每题设有科学通过阈值以计算单次通过率 `pass@1`、五次任一通过 `pass@5` 与严格五次全通 `pass^5`，并以任务配对 5,000 次自助法检验消除任务难度跨度对排名的遮蔽。同时在 11 组配置中内置四组受控对照（如固定模型 `HY4` 切换 `DSH` 与 `CodeBuddy` 框架、固定框架切换不同模型），量化“模型 vs. 脚手架”各自贡献。
- **相比既有基准的演化**：相比仅测单步静态预测的 SPU、开源仓库易受污染的 Terminal-Bench-Science 或仅给二元通过/失败的容器测试集，DeltaScience 将私密防污染测试集、连续物理/统计验收指标、5 次全量工程可靠性、完整轨迹零分归因（区分执行崩溃与科学判断失误）以及非营利标准制定（DeltaScience Benchmark）/众包征题（Playground）/算力沙箱（Bohrium）三层解耦治理整合于同一平台。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

全部 3,575 次评测（11 组版本化 `Model + Harness` 配置 × 65 项私密任务 × 5 次独立运行）在 Bohrium 三层隔离容器沙箱中调度执行，并通过 Wenyon 不可变对象存储、Flywheel 版本资产锁定、Harbor LBG 运行器、EvalWheel 双瓶颈队列调度、统一 Model Gateway 与 Trisol GPU 平台完成全链路日志、延迟与 Token 审计。

- **配置矩阵与运行预算**：v1.0 评测涵盖 10 款模型与 8 套代码/科研智能体框架，包括 `GPT-6.2 Astra / Sol + Codex`、`Qwen4-Max + Qoder`、`Kimi K3.1 Pro + Kimi Code`、`HY4 + DSH / CodeBuddy`、`DeepSeek V4.1 Flash 1017 + DSH`、`GLM 5.3 + ZCode`、`HY4 Flash + CodeBuddy`、`MiMo V2.6 Pro + MiMo Code` 以及 `Doubao Seed 2.1 Pro + TRAE`。任务时间预算中位数为 8 小时（例如部分药物设计题 5 小时、逆合成规划题 8 小时），计分由独立验收容器针对提交交付物离线计算。
- **统计口径与公平性边界**：总榜主指标为 65 题上各题 5 次试验连续分的等权均值（0–100）；超时、拒答或框架崩溃按 0 分计入主均值，并单独汇报去除超时/报错后的按时条件均值（on-time conditional mean）以区分“底层能力”与“收敛效率衰退”。注意首版 11 组配置尚未纳入 Anthropic Claude 与 Google Gemini 家族模型。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 5（DeltaScience v1.0 全量 65 项私密科研任务 × 5 次独立运行 = 3,575 次运行）：11 组版本化 Model + Harness 配置的五次等权均分（0–100）、单次科学验收通过率 pass@1（%）、五次至少一次通过率 pass@5（%）、严格五次全通率 pass^5（%）与超时/错误率（%）。

| 配置（Model + Harness） | 五次均分（0–100） | pass@1（%） | pass@5（%） | pass^5（%） | 超时/错误率（%） |
|---|---|---|---|---|---|
| GPT-6.2 Astra + Codex | 61.3 | 55.7 | 60.0 | 49.2 | 4.9 |
| GPT-6.2 Sol + Codex | 56.0 | 46.2 | 53.8 | 36.9 | 3.1 |
| Qwen4-Max + Qoder | 44.0 | 33.2 | 49.2 | 20.0 | 12.4 |
| Kimi K3.1 Pro + Kimi Code | 40.5 | 29.5 | 50.8 | 15.4 | 8.6 |
| HY4 + DSH | 38.3 | 24.3 | 44.6 | 10.8 | 6.2 |
| DeepSeek V4.1 Flash 1017 + DSH | 32.3 | 17.8 | 40.0 | 4.6 | 8.2 |
| HY4 + CodeBuddy | 27.3 | 15.1 | 29.2 | 4.6 | 14.9 |
| GLM 5.3 + ZCode | 23.9 | 15.4 | 36.9 | 3.1 | 32.3 |
| HY4 Flash + CodeBuddy | 22.2 | 9.8 | 21.5 | 1.5 | 5.2 |
| MiMo V2.6 Pro + MiMo Code | 20.5 | 9.2 | 16.9 | 4.6 | 13.6 |
| Doubao Seed 2.1 Pro + TRAE | 19.8 | 10.8 | 24.6 | 1.5 | 37.5 |

来源：[Table 5、Table 7、Table 10 及第 4.1–5.1 节](https://arxiv.org/html/2611.35868v2)。

- **结果支持的核心结论**：（1）**近 40 分余量与显著工程可靠性衰减**：`GPT-6.2 Astra + Codex` 以 61.3 分（95% CI `[51.3, 70.6]`）领先，且 55 对两两比较中有 45 对统计显著分离；但即便榜首从 `pass@5` 60.0% 跌至 `pass^5` 49.2%，第二梯队 `Kimi K3.1 Pro + Kimi Code` 虽达 50.8% `pass@5` 却跌至 15.4% `pass^5`，全矩阵 61.1% 单元格从未通过验收，且有 6 题全部配置均为 0 分（共 18 题无一配置通过科学验收）；（2）**脚手架效应超过同档模型切换**：双因素方差分解显示任务难度占 52.3%、配置占 15.9%、交互与残差占 31.8%；在受控配对试验（表 10）中，固定 `HY4` 将框架由 `CodeBuddy` 换为 `DSH` 带来 `+11.0` 分（95% CI `[+6.7, +15.4]`，42 胜 10 负，剔除超时后仍领先 8.6 分），大于固定框架内切换模型（`DSH` 内 `HY4` 对比 `DeepSeek V4.1 Flash 1017` 为 `+6.0`；`CodeBuddy` 内 `HY4` 对比 `HY4 Flash` 为 `+5.1`）；（3）**任务互补性与“过度思考”负相关**：虽然跨智能体平均相关性达 `r = 0.60`，但 Best-of-11 Oracle 均值升至 69.6（`+8.4` 分），且 `Qwen4-Max + Qoder` 在工具链规划类任务以 41.8 分反超 `GPT-6.2 Sol`（36.4）与 `Astra`（34.5）；解题中位时长与得分呈显著负相关（Spearman $\rho = -0.56$），Tier-1 在 35–42 分钟内以 3.68–4.97 分/百万 Token 收敛，而 `GLM 5.3 + ZCode`（32.3% 超时，按时均值 35.6）与 `Doubao Seed 2.1 Pro + TRAE`（37.5% 超时，按时均值 31.6）因缺乏收敛判断损失近 12 分；（4）**科学判断而非代码执行是核心瓶颈**：全部零分运行中，68.4% 已成功跑完代码并输出合法文件却未通过科学验收，仅 28.2% 为超时、3.4% 为拒答或框架错误。
- **最强替代解释与分数边界**：11 组配置中多数模型与专属框架一一绑定（仅 `HY4`、`DSH`、`CodeBuddy` 构成局部交叉设计），因此 `Qwen4-Max + Qoder`、`Kimi K3.1 Pro + Kimi Code` 等名次不能直接解耦为纯模型差距；同时私密评测集导致外部第三方无法独立复现全量 65 题。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

DeltaScience 建立了高度贴近科研与工业交付标准的私密五次运行评测体系，但其模型覆盖面、学科分布偏斜与闭源验证边界仍清晰存在。

- **边界与混杂因素**：第一，首版 11 组配置缺失 Anthropic Claude（如 Claude Opus 5.5 / Fable 5.2）与 Google Gemini（如 Gemini 4 系列）等关键前沿模型，尚不能刻画完整跨厂商前沿；第二，65 题规模虽覆盖 7 大学科群，但分布高度不均（化学 24、物理 22、生命科学 21，而地球科学仅 1 题、工程仅 6 题），且全部为单步可机器验收的计算/分析任务，不能等同于含湿实验反馈闭环的实体科研成功；第三，虽然私密化与不可变版本号有效防范数据污染，但也带来可审计性与外部独立复现门槛（仅 7 项代表性任务开源）；第四，模型托管混合了 Trisol 自托管与官方第一方 API，KV-cache 并发调度差异与框架超时策略可能对长程任务造成隐性影响。
- **未覆盖缺口与下一步控制**：下一步应补齐 Claude 与 Gemini 家族并在统一公共框架（如 Codex / DSH）下扩展交叉对照矩阵以彻底分离模型与框架效应，扩充地球科学、临床转化医学与工程领域样本量，并在保持防污染前提下发布脱敏轨迹审计集与阶段性饱和任务开源版本，逐步延伸至多阶段仿真-实验闭环评测。
<!-- EVIDENCE:limitations:END -->
