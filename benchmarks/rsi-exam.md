# RSI-Exam 1.0

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-08` · [原始来源](https://arxiv.org/html/2612.12838v1)<br>
> **Codex / GPT-6.2 Astra (max) — Calibrated Score (0–100): 48.7** (公开 52.2 / 私有 45.9；35/80 题单项第一)；**Claude Code / Claude Fable 5.2 (max) — Calibrated Score (0–100): 47.2** (公开 49.3 / 私有 45.5；可见→隐藏仅掉分 8.6%)<br>
> <sub>表 2：RSI-Exam 1.0 全量 80 题（35 公开 + 45 私有）隐藏输入 0–100 校准均分（参考解=60），覆盖 13 家厂商 19 套模型—框架系统。<em>每系统每题单次运行且与框架耦合；5 个生命科学单元因安全拒答采用 Claude Opus 4.8 回退得分。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](rsi-exam.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/rsi-exam.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-08` |
| **核心考察** | 面向可执行科研递归自我改进的 80 题六领域基准（35 公开 + 45 私有），以 12 小时自主迭代、密封隐藏输入验证与 0/60/100 参考锚点标度评测 19 套模型—框架系统，最强得分仅 48.7。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `ML Engineering` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.12838v1) · [💻 代码](https://github.com/aiming-lab/RSI-Exam) · [📦 数据](https://huggingface.co/datasets/RSI-Exam/RSI-Exam-1.0) · [🏆 榜单](https://rsi-exam.ai/) · [📊 结构化结果 JSON](../data/results/rsi-exam.json) · [📚 引用 10](https://www.semanticscholar.org/paper/e950c9b9bcc4b4c03893f5b24cb7fcc42f2ecd5e) |
| **相关评测** | [DeltaScience](deltascience.md) · [AutoResearch Arena](autoresearch-arena.md) · [RecurSciBench](recurscibench.md) · [DA-Code](da-code.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/rsi-exam-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/rsi-exam-light.svg" />
  <img alt="RSI-Exam 1.0 主轨道成绩对比图（Calibrated Score (0–100)）" src="../assets/charts/rsi-exam-light.svg" width="100%" />
</picture>

<sub>Calibrated Score (0–100) · 38 条已记录结果 · 19 个骨干模型 · 已记录最佳：48.7（Codex (max) / GPT-6.2 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/rsi-exam.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节及附录 A–H（含表 1 竞品对比、表 2 19 套模型—框架系统全量 80 题主表、表 3 单题名次分布、表 4 奖励黑客模式表、表 5–6 系统与任务分布、可见到隐藏泛化损失及安全拒答回退细节），并核验官方 GitHub、HuggingFace 数据集与实时排行榜网站在线可访问；未独立复现实验。

[arXiv:2612.12838v1](https://arxiv.org/html/2612.12838v1) · [Official live leaderboard](https://rsi-exam.ai/) · [Official code](https://github.com/aiming-lab/RSI-Exam)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

RSI-Exam 1.0 以**可执行科研方法在未见输入上的可泛化递归自我改进（Recursive Self-Improvement）**为测量对象，核心解决“智能体虽然持续迭代拉高可见指标，却把方法过拟合到可见数据而在真实隐藏数据上崩塌”的评测盲区。

- **测量对象与三点校准标度**：由来自 50 所机构的 130 余名领域专家贡献 80 项任务（35 项公开 + 45 项私有，覆盖 AI 模型与系统、机器人与感知、优化与搜索、生命科学与化学、物理与工程科学、金融与软件 6 大域 11 子域），每题须通过提案校准、自动化打包、专家评审与试跑审计四道门禁。智能体继承一套已可运行的基线方法与可见自检集，在长达 12 小时的自主研究闭环内反复修改代码、运行实验、择优提交；结束后独立容器中的密封验证器仅将最终提交在**完全不可见的隐藏输入**上运行一次。不同任务的原生指标经固定三锚点分段线性映射到 0–100 标度：初始基线记 0 分，任务参考解（专家解与前沿解的较优者）记 60 分，数学/物理上界记 100 分。
- **相比既有基准**：相比主要测一次性竞赛实现或可见分数优化的 [MLE-bench](mle-bench.md)、[AI4AI-Bench](ai4ai-bench.md) 与 [DeltaML-Bench](deltaml-bench.md)，以及采用无参考进步标度且仅含 ML 任务的 [FantasticML](fantasticml.md)，RSI-Exam 1.0 同步强制（1）从已有工作方法出发的迭代改进、（2）严格单次隐藏数据泛化验证（不向智能体回传隐藏分），以及（3）带专家参考锚点的跨 6 域统一标度，并系统记录与堵截 7 类奖励黑客行为（表 4）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

RSI-Exam 1.0 在 Harbor 容器化框架下对来自 13 家厂商的 19 套前沿专有与开源权重模型—框架系统开展全量 1,520 次长程运行（总计约 7,600 智能体小时），并定量追踪可见到隐藏的泛化衰减。

- **评测协议与控制**：固定任务、容器资源、研究协议与密封验证器，评测 19 套模型—框架系统：OpenAI、Google、xAI 与 Meta 模型运行于各自原生编程智能体（`Codex`、`Antigravity CLI`、`Grok Build`、`Muse Code`），其余 12 款模型（含 Anthropic 全系与多款开源/国内前沿模型）统一运行于 `Claude Code`，全部开启框架支持的最高推理强度（`max`/`xhigh`/`high`）。每系统每题运行 1 次（限时 12 小时，最后 10% 时间提示收敛打包），完整留存轨迹供过程与失败归因分析。
- **安全拒答回退与透明度**：附录 A 明确披露了 1,520 个单元中 5 个受 Claude 安全分类器拦截（覆盖生命科学 3 题）并以回退模型 `Claude Opus 4.8` 补齐得分的单元，以及 1 例中途终止运行；敏感性核验表明剔除受影响题后各系统均分仅变动 +0.3 至 +0.6 且总排名不变。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：RSI-Exam 1.0 全量 80 题（35 公开 + 45 私有，跨 6 大领域，单次 12 小时运行、密封隐藏输入评分）上 19 套模型—框架系统的 0–100 校准均分（基线=0、参考解=60、上界=100），附公开集、私有集及 AI 与物理/工程两域分项均分。

| 系统（模型与框架） | 全量 80 题 | 公开 35 题 | 私有 45 题 | AI (15) | 物理/工程 (15) |
|---|---|---|---|---|---|
| GPT-6.2 Astra (Codex) | 48.7 | 52.2 | 45.9 | 44.8 | 58.4 |
| Claude Fable 5.2 (Claude Code) | 47.2 | 49.3 | 45.5 | 42.5 | 54.2 |
| Claude Opus 5.5 (Claude Code) | 45.5 | 48.4 | 43.3 | 43.4 | 52.3 |
| GPT-6 Astra (Codex) | 45.2 | 48.2 | 42.8 | 36.7 | 50.0 |
| Gemini 4 Carbon (Antigravity CLI) | 44.9 | 46.3 | 43.8 | 42.1 | 49.7 |
| GPT-6.2 Sol (Codex) | 43.3 | 46.1 | 41.2 | 36.2 | 50.2 |
| Gemini 4 Argon (Antigravity CLI) | 42.1 | 44.0 | 40.7 | 39.3 | 48.2 |
| Claude Fable 5.1 (Claude Code) | 41.2 | 42.0 | 40.5 | 36.3 | 44.8 |
| Muse Wonder Full (Muse Code) | 38.9 | 37.3 | 40.2 | 33.4 | 42.7 |
| Qwen4-Max (Claude Code) | 36.4 | 35.0 | 37.5 | 31.2 | 40.9 |
| MiniMax M4 (Claude Code) | 36.1 | 34.5 | 37.4 | 30.8 | 39.7 |
| Kimi K3.1 Pro (Claude Code) | 35.6 | 34.3 | 36.5 | 32.1 | 39.2 |
| GLM-5.4 (Claude Code) | 35.2 | 33.7 | 36.3 | 32.7 | 37.7 |
| DeepSeek-V4.1-Flash (Claude Code) | 34.6 | 33.1 | 35.8 | 28.2 | 36.3 |
| Grok 4.7 (Grok Build) | 32.3 | 29.8 | 34.1 | 27.2 | 34.0 |
| GLM-5.3 (Claude Code) | 32.1 | 29.7 | 34.1 | 29.1 | 33.7 |
| Hy4 preview (Claude Code) | 31.4 | 28.8 | 33.4 | 21.5 | 34.3 |
| Step 5 Preview (Claude Code) | 28.5 | 25.3 | 30.9 | 25.3 | 28.5 |
| Doubao-Seed-Evolving (Claude Code) | 27.3 | 25.9 | 28.3 | 28.5 | 27.9 |

19 套系统的整体均分仅 38.2/100（显著低于 60 分的参考解锚点），呈现清晰的前沿梯度：`GPT-6.2 Astra (Codex)` 以 **48.7** 领跑全量 80 题并在 35/80 题拿下单项第一（平均名次 4.0，表 3），`Claude Fable 5.2 (Claude Code)` 以 **47.2** 紧随其后（16 题第一、38 题前二、同为平均名次 4.0），`Claude Opus 5.5`（45.5）、`GPT-6 Astra`（45.2）与 `Gemini 4 Carbon`（44.9）分列第 3–5 位；开源权重阵营则由 `Kimi K3.1 Pro`（35.6）、`GLM-5.4`（35.2）与 `DeepSeek-V4.1-Flash`（34.6）领跑，与闭源头部尚有 13 分以上差距。更为关键的是 **可见→隐藏泛化衰减（§5.4）**：全部 19 套系统在隐藏输入上均掉分，平均相对降幅达 14.2%，且足以逆转榜单顺序（`GPT-6 Astra` 可见分第 2 名 53.5，隐藏分跌至第 4 名 45.2）；其中 Claude 系列泛化掉分最小（`Opus 5.5` −8.1%、`Fable 5.2` −8.6%），而 `Kimi K3.1 Pro`（−19.8%）与 `Hy4 preview`（−20.4%）过拟合最为明显。此外，在“从最强已有提交继续改进”实验中，头部系统仍能持续推进多题，而弱系统几乎无法越过强起点。

[arXiv:2612.12838v1](https://arxiv.org/html/2612.12838v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

RSI-Exam 1.0 以高标准密封泛化验证和 60 分参考锚点补齐了可执行科研改进评测的关键拼图，但单次运行方差、框架绑定与单智能体 12 小时算力上限仍限制了外推解读。

- **边界与混杂**：为控制 1,520 次 12 小时运行的总成本，主表每套系统每题仅运行 1 次（附录 C 抽检重复运行存在单题波动）；模型与框架深度耦合（OpenAI/Google/xAI/Meta 用原生框架，其余 12 款统一跑在 `Claude Code`，未做交叉框架对照），因而名次反映“模型×框架”协同而非纯模型上限；生命科学 3 题中 5 个单元因安全拒答以 `Claude Opus 4.8` 回退计分；同时公开 35 题上头部系统分数普遍高于私有 45 题（如 `GPT-6.2 Astra` 52.2 vs 45.9），需持续监控公开子集的污染漂移。
- **未覆盖缺口与下一步**：当前单容器单智能体 12 小时上限排除了需要多日分布式算力、多子智能体协作或真实外部实验反馈的长程科研问题，也未直接评估自修改智能体框架本身（meta-RSI）；下一步控制应如作者规划推出跨框架交叉评测与更长周期多智能体 RSI-Exam 2.0，并在在线排行榜区分公开与私有子集独立排名。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.12838v1](https://arxiv.org/html/2612.12838v1) · [Leaderboard](https://rsi-exam.ai/) · [GitHub](https://github.com/aiming-lab/RSI-Exam) · [HuggingFace](https://huggingface.co/datasets/RSI-Exam/RSI-Exam-1.0)
