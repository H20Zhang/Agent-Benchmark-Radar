# TwinEnv-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-17` · [原始来源](https://arxiv.org/html/2612.28863v1)<br>
> **Native Tool Agent (P0) · Claude Opus 5.5 — Target Pass@1 (93 tasks): 67.4%** (最高 Target@1（Base@1 100.0%，Pass³ 57.0%，单次 $0.069）)；**Native Tool Agent (P0) · Qwen 3.8 Max — Target Pass@1 (93 tasks): 64.5%** (第二 Target@1 与最高 Pass@3（83.9%，Probe 100.0%，单次 $0.248）)<br>
> <sub>表 4，9 款前沿模型在全部 93 项 TwinEnv-Bench 反事实任务（186 个孪生容器单元，默认无提示 P0，K=3 重复共 5,022 条轨迹）上的目标环境主指标 Target Pass@1 (%) 与三轮全过 Pass³ (%)。<em>93 题均为紧凑型单变量 Linux 容器任务（适配增量均 +9.3 行），尚未覆盖大仓多因素耦合偏移、跨操作系统宿主与人工基线。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](twinenv-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/twinenv-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-17` |
| **核心考察** | 覆盖 5 层操作系统环境（E1–E5、31 种机制）共 93 项 Balanced-3 脚本/系统/数据工程任务的反事实孪生容器基准，区分交互暴露型与部署潜伏型偏移；9 款前沿模型（5,022 轨迹）在默认无提示 P0 下由 99.0% 基线通过率崩塌至 48.3% 目标通过率与 33.6% 严格三轮全过。 |
| **评测维度** | `代码生成与算法` · `终端与系统运维` · `调试与缺陷修复` · `代码与研究仓库` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.28863v1) · [💻 代码](https://github.com/TraceLite-AI/TwinEnv-Bench) · [📦 数据](https://huggingface.co/datasets/TraceLite-AI/TwinEnv-Bench) · [🏆 榜单](https://huggingface.co/spaces/TraceLite-AI/TwinEnv-Bench) · [📊 结构化结果 JSON](../data/results/twinenv-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/b4cf27f84b615f77d2b5285b73ad425d7554e514) |
| **相关评测** | [KernelQuest](kernelquest.md) · [Search-Engine Bench](search-engine-bench.md) · [SREGym](sregym.md) · [Terminal-Bench 2.1](terminal-bench-2-1.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/twinenv-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/twinenv-bench-light.svg" />
  <img alt="TwinEnv-Bench 主轨道成绩对比图（Target Pass@1 (%)）" src="../assets/charts/twinenv-bench-light.svg" width="100%" />
</picture>

<sub>Target Pass@1 (%) · 18 条已记录结果 · 9 个骨干模型 · 已记录最佳：67.4%（Native Tool Agent (P0) / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/twinenv-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 LaTeX 源码与 HTML 全文（arXiv:2612.28863v1 全部 7 节及附录，含 E1–E5 五层 15 组 31 机制环境分类表 2、93 题规模表 3、9 款前沿模型 5,022 轨迹主榜表 4、三层探测归因与 3,906 次提示干预消融、594 次机理对照及 Harbor 外部脚手架 Terminus-2/Codex CLI 复现实验），并核验官方 GitHub 代码仓库与 Hugging Face 实时榜单在线可访问；未独立复现实验。

[arXiv:2612.28863v1](https://arxiv.org/html/2612.28863v1) · [Official repo & Harbor adapter](https://github.com/TraceLite-AI/TwinEnv-Bench) · [Official live leaderboard](https://huggingface.co/spaces/TraceLite-AI/TwinEnv-Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

TwinEnv-Bench 以**软件与终端代理在非温室异构宿主机环境中的反事实适应能力（Counterfactual Environment Adaptation）**为测量对象，核心拆解代理面对两类宿主机偏移时的表现：一类是运行即报错的**交互暴露型偏移（Interactive-Exposed）**，另一类是小样本烟测完全通过、却会在真实生产执行阶段静默失效的**部署潜伏型偏移（Deployment-Latent）**。

- **五层反事实孪生环境与双契约校验**：作者从 Claude Code、Codex CLI、OpenHands、SWE-agent 等真实社区的 200+ 环境相关缺陷报告与事后复盘自底向上提炼出 **E1–E5 五层环境分类体系**（系统层 E1 文件系统语义与换行约定、软件栈层 E2 运行时/依赖/镜像/浏览器、执行上下文层 E3 区域编码/时区/进程权限/cron、边界层 E4 挂载权限/网络代理/时钟偏移/凭据/cgroup 资源配额、状态层 E5 残余缓存与上游 503/分页漂移），共 **15 组、31 种机制**，按严格均衡的 Balanced-3 设计为每种机制构造 3 道任务，总计 **93 道任务、186 个孪生容器单元**（37 暴露型 / 56 潜伏型，涵盖 Python 66 题、Shell 93 题及多语言栈 47 题）。每道任务在基线温室容器 `e_base` 与单变量偏移容器 `e_target` 中共享完全相同的零剧透显式契约提示（均长 63.9 词）、初始工作区（86/93 字节级一致）与宿主机隔离评测器，且全部 93 对任务均通过双机械校验：**契约 I**（13 项通用检查 + 1 项机制探针的实机 Docker 差分审计）与 **契约 II**（六次运行三态可解性矩阵：初始代码双败、朴素参考解仅基线通过、完整参考解双过，平均适配增量仅 +9.3 行，把算法复杂度与环境诊断彻底剥离）。
- **相比既有基准**：相比在固定“温室容器”中单环境评测代码修复或 CLI 任务的 [SWE-bench Verified](swe-bench-verified.md)、[SWE-bench-Live](swe-bench-live.md) 与 [Terminal-Bench](terminal-bench.md)，TwinEnv-Bench 首次引入单变量反事实孪生对照，把“会写业务逻辑”与“会主动侦察并适配异构宿主机约束”因果分离，并以宿主机隔离事后评测与三态可解契约避免单环境分数混杂。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

TwinEnv-Bench 以**无提示默认系统提示词 P0** 作为规范主评测协议，并配套三层语法解析探测归因、九模型全量提示干预消融与外部脚手架复现对照，以区分模型原生策略缺陷与脚手架提示词技巧。

- **统一评测控制与可靠性度量**：主榜在统一原生工具调用脚手架下评测 9 款前沿模型（`Claude Opus 5.5`、`Qwen 3.8 Max`、`Gemini 4 Argon`、`GPT-6.1 Sol`、`Hy4 Flash`、`DeepSeek V4.1 Flash`、`GLM-5.3 Flash`、`Grok 4.7`、`Kimi K3.1 Pro`），每单元重复 `K=3` 次（主榜共 **5,022 条配对轨迹**），统一 40 步上限、1,500 秒墙钟超时、单命令 180 秒超时、32,768 输出词元上限与高推理努力，并按 5,000 次任务聚类自助抽样报告 95% 置信区间、三轮至少过一 `Pass@3` 与严格三轮全过 `Pass³`。
- **因果提示干预与外部脚手架对照**：研究额外执行 3,906 次提示干预（简短原则 P1 与五点检查表 P2）、594 次机理对照（去术语清单 `P2_blind`、等长代码洁净安慰剂、跨层留出迁移与基线无退化检查）以及 1,268 次 Harbor 外部脚手架试验（`Terminus-2` 三模型 1,116 次 + `Codex CLI 0.172.0` 166 次），证实默认模式下的环境适应塌缩并非极简脚手架伪影，且 `Terminus-2` 批处理循环反而抑制中端模型主动探测（`Hy4 Flash` 降 19.7 pp、`DeepSeek V4.1` 降 24.0 pp）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表4（arXiv:2612.28863v1，全部 93 项 Verified Balanced-3 反事实任务、186 个孪生单元，默认系统提示 P0、K=3 次独立重复共 5,022 条配对轨迹）：9 款前沿模型的基线 Base@1、目标环境主指标 Target@1（含 5,000 次任务聚类 95% 置信区间与偏移降幅 Δshift）、暴露/潜伏分拆、三轮可靠性 Pass@3/Pass³、潜伏任务 Tier 1A 探测率及单次目标运行费用。

| 模型 | Base@1 (%) | Target@1 (%) | 95% CI | Δshift (pp) | Exposed (%) | Latent (%) | Pass@3 (%) | Pass³ (%) | Probe (%) | Cost ($) |
|---|---|---|---|---|---|---|---|---|---|---|
| Claude Opus 5.5 | 100.0 | 67.4 | [58.8, 75.3] | -32.6 | 68.5 | 66.7 | 78.5 | 57.0 | 98.2 | 0.069 |
| Qwen 3.8 Max | 96.1 | 64.5 | [56.6, 71.7] | -31.5 | 66.7 | 63.1 | 83.9 | 41.9 | 100.0 | 0.248 |
| Gemini 4 Argon | 100.0 | 62.4 | [53.8, 71.0] | -37.6 | 61.3 | 63.1 | 76.3 | 49.5 | 88.7 | 0.147 |
| GPT-6.1 Sol | 98.9 | 61.3 | [52.0, 70.2] | -37.6 | 67.6 | 57.1 | 69.9 | 53.8 | 98.2 | 0.029 |
| Hy4 Flash | 99.6 | 56.6 | [48.0, 65.2] | -43.0 | 59.5 | 54.8 | 71.0 | 40.9 | 98.2 | 0.002 |
| DeepSeek V4.1 Flash | 99.3 | 42.3 | [34.8, 50.2] | -57.0 | 36.9 | 45.8 | 64.5 | 19.4 | 91.1 | 0.005 |
| GLM-5.3 Flash | 98.9 | 34.4 | [26.2, 42.6] | -64.5 | 44.1 | 28.0 | 48.4 | 20.4 | 88.1 | 0.007 |
| Grok 4.7 | 98.9 | 28.0 | [21.1, 35.1] | -71.0 | 32.4 | 25.0 | 46.2 | 10.8 | 79.2 | 0.096 |
| Kimi K3.1 Pro | 99.3 | 18.3 | [12.2, 25.1] | -81.0 | 29.7 | 10.7 | 31.2 | 8.6 | 86.3 | 0.094 |
| 9-model mean | 99.0 | 48.3 | — | -50.7 | 51.9 | 46.0 | 63.3 | 33.6 | 92.0 | 0.078 |

数据清晰揭示了“温室幻觉”：九款模型在基线温室环境中的平均 Pass@1 高达 **99.0%**（`Claude Opus 5.5` 与 `Gemini 4 Argon` 均达 100.0%），但在单一宿主机属性偏移下整体崩塌至 **48.3%**（平均下跌 **-50.7 pp**，严格三轮全过 `Pass³` 仅 **33.6%**），且 434 对目标失败实例中 429 对（98.8%）在基线通过、零逆向跃迁。不同模型家族在五层系统上呈现高度分化（Wald χ²(32)=161.8, p<10⁻¹⁶）：`Gemini 4 Argon` 领跑 E1 系统层（81.5%），`GPT-6.1 Sol` 领跑 E2 软件栈（68.1%），`Claude Opus 5.5` 领跑 E3 执行上下文（84.1%），`Qwen 3.8 Max` 领跑 E4 边界（68.1%）与 E5 状态（77.8%）。轨迹审计进一步表明：潜伏任务上无探测通过率仅 **1.7%**，执行至少两次探测升至 **57.7%**，但人工复核 277 条已探测失败轨迹发现 **57.0%**（158/277）命令输出已明确暴露约束、代理仍未能将其转化为边界安全代码；即便使用检查表提示 P2 将探测率推至 100%，全集均值仍停留在 **72.7%–72.8%**（47–48/93 题低于 80%），同时带来 +62% 至 +149% 的全局词元开销并导致强模型在暴露偏移上最高退化 -11.7 pp。

[arXiv:2612.28863v1](https://arxiv.org/html/2612.28863v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

TwinEnv-Bench 用严格的单变量反事实孪生设计与 10,804 条公开轨迹把宿主机环境适应转化为可复现、可因果归因的硬核基准，但紧凑单变量 Linux 容器设定仍划定了清晰的外推边界。

- **边界与混杂**：为保证契约 I/II 的确定性与可复现性，93 道任务均为紧凑型单仓工作区（参考解均长 27.0 行、适配增量仅 +9.3 行），且每次仅改变单一 Linux 容器变量，尚未覆盖大型多模块代码库导航与环境约束交织的复合难度；9 款模型按厂商默认采样温度与各自原生高推理参数运行，且提示干预中后 3 款模型仅跑单次重复（558 次）而非全量 K=3；此外未包含人类系统工程师受控基线来校准人工上限。
- **未覆盖缺口与下一步**：当前评测局限于 Linux Docker 容器与单因素偏移，尚未覆盖 macOS/Windows 异构宿主、多因素耦合故障（如非 UTF-8 区域设置叠加只读挂载与 cgroup 内存上限）以及防污染私有保留测试集；下一步控制应扩展至大型多文件仓库、跨操作系统组合偏移与 31–62 题抗探测陷阱私有保留集，并在 RL 训练中引入反事实环境域随机化以把状态到边界推理内化为模型策略。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.28863v1](https://arxiv.org/html/2612.28863v1) · [GitHub](https://github.com/TraceLite-AI/TwinEnv-Bench) · [Leaderboard](https://huggingface.co/spaces/TraceLite-AI/TwinEnv-Bench)
