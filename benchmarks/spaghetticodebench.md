# SpaghettiCodeBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-13` · [原始来源](https://arxiv.org/html/2612.25624v1)<br>
> **Codex 0.172.0 · Hy4-Flash — Future Pass@20 (150 tasks): 74.7%** (维护成功率最高（Round41 30/30，Token Tax 1.235×，Structural Burden 1.787）)；**Codex 0.172.0 · GPT-6.2-Sol — Token Tax & Future Pass@20: 1.089× / 72.0%** (最低维护词元税与最低结构负担（1.216），Future Pass@20 第二)<br>
> <sub>表 2，10 款构建模型经 41 轮从零构建后由固定双维护者面板在 150 项保留未来任务（20 轮上限、Codex 0.172.0）上测得的 Future Pass@20 与 Token Tax（对照干净参考 ref41 93.3% / 1.000×）。<em>30 项目均为标准库紧凑工程且单脚手架单次采样，两位固定维护者亦位列构建者名单存在同源风格混杂。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](spaghetticodebench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/spaghetticodebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-13` |
| **核心考察** | 将 41 轮从零构建仓库（30 个任务族、Python/C/Go/Bash、1,230 构建轮）与独立维护者 20 轮预算下完成 150 项未来维护任务解耦的可维护性基准；10 款构建模型 Future Pass@20 仅 50.3%–74.7%（显著低于干净参考 ref41 的 93.3%），且伴随 1.09×–1.95× 词元税。 |
| **评测维度** | `代码生成与算法` · `仓库级工程与特性` · `多语言代码工程` · `架构重构与审查` · `代码与研究仓库` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.25624v1) · [💻 代码](https://github.com/COOLPKU/SpaghettiCodeBench) · [📊 结构化结果 JSON](../data/results/spaghetticodebench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d2c84fc5cdc937760e105dfff74bc83ea148fca6) |
| **相关评测** | [Spec2Repo](spec2repo.md) · [NL2Repo-Pro](nl2repo-pro.md) · [E2E-SWE](e2e-swe.md) · [Search-Engine Bench](search-engine-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/spaghetticodebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/spaghetticodebench-light.svg" />
  <img alt="SpaghettiCodeBench 主轨道成绩对比图（Future Pass@20 (%)）" src="../assets/charts/spaghetticodebench-light.svg" width="100%" />
</picture>

<sub>Future Pass@20 (%) · 20 条已记录结果 · 10 个骨干模型 · 已记录最佳：74.7%（Codex 0.172.0 Builder / HY4 Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/spaghetticodebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（arXiv:2612.25624v1 全部 6 节、Limitations 及附录，含 30 个任务族来源表 1 与表 8、10 款构建模型主结果表 2、1,046 次维护失败归因表 3、周期性重构干预消融表 4 与基准谱系对比表 5），并核验官方 GitHub 代码仓库在线可访问；未独立复现实验。

[arXiv:2612.25624v1](https://arxiv.org/html/2612.25624v1) · [Official code & benchmark](https://github.com/COOLPKU/SpaghettiCodeBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

SpaghettiCodeBench 以**编码代理从零演化构建的代码库之长期可维护性（Repository Maintainability Beyond Task Completion）**为测量对象，把 ISO/IEC 25010 的可分析性与可修改性落地为两项可执行的下游后果：独立维护者在有限预算内完成未来需求的成功率（`Future Pass@20`），以及相对干净参考实现的理解与修改词元税（`Token Tax`）。

- **两阶段解耦设计与 41 轮累计演化**：为把“仓库结构质量”与“维护者自身能力”彻底分离，基准将每个项目族拆为两个严格解耦的阶段。**阶段 1（从零构建）**：构建代理从空工作区 `R_0` 出发，在 **41 轮累计需求**（第 1 轮基线 + 40 轮增量扩展，每轮开启全新上下文，仅凭代码库自身传递跨轮记忆与公开前缀测试）中独立演化出候选仓库，若第 41 轮终检未过则允许最多 3 轮有界修复。**阶段 2（独立维护）**：冻结通过阶段 1 的候选仓库与同一规格的干净参考仓库 `ref41`，交由**固定独立维护者面板**在全新会话（无构建历史）及严格 **20 轮上限** 下解决 5 项保留的跨模块未来维护任务，并由隐藏测试套件判定成败。全集涵盖 **30 个任务族**（26 个 Python 项目与 4 个 C/Go/Bash 主题项目，源自 EvoCode-Bench 与 20 个真实开源库如 Alembic、Tornado、Starlette、Flask、InfluxDB、DVC 等），共 **1,230 轮构建**与 **150 项未来维护任务**。
- **相比既有基准**：相比仅评单次补丁的 [SWE-bench](swe-bench.md)、[SWE-bench Pro](swe-bench-pro.md) 与单次从零构建库的 [Commit0](commit0.md)、[NL2Repo-Pro](nl2repo-pro.md)，以及让同一代理在既有仓库或自身工作区持续修改的 [SWE-Refactor-Bench](swe-refactor-bench.md) 与 [RepoClean](repoclean.md)，SpaghettiCodeBench 首次实现“从空仓库 41 轮累计建造 → 冻结移交固定独立维护者面板 → 对比干净 `ref41` 配对计税”的闭环解耦评测。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

SpaghettiCodeBench 通过统一脚手架、固定跨厂商双维护者面板与 `ref41` 配对控制，把构建期遗留的架构债务转化为可跨模型横向对比的下游可维护性指标。

- **评测协议与双维护者控制**：主实验在 **Codex 0.172.0** 统一脚手架下评测 **10 款构建模型**（`Hy4-Flash`、`GPT-6.2-Sol`、`MiniMax-M4`、`DeepSeek-V4.1-Flash-1017`、`ERNIE-5.5-Flash-Preview`、`Step-5`、`GLM-5.3-Flash`、`MiMo-V2.6-Flash`、`Xing4.1-Preview`、`Qwen3.8-Flash`），阶段 2 固定由 `DeepSeek-V4.1-Flash-1017` 与 `GLM-5.3-Flash` 两位独立维护者在全部 150 项未来任务上各跑一次（共 **3,000 次候选维护试验**；唯一经有界修复仍未过阶段 1 终检的仓库，其 10 次未执行试验计入分母作失败）。
- **主指标与诊断指标**：两项主指标为 **Future Pass@20**（20 轮预算内的跨维护者通过率，越高越好）与 **Token Tax**（在候选与 `ref41` 配对均成功的子集上，总词元消耗相对 `ref41` 的倍数，越低越好）；三项辅助诊断指标为阶段 1 修复前通过率 **Round41 Pass**、静态复杂度与重复度综合指标 **Structural Burden**（相对 `ref41`）及轮次倍数 **Turn Tax**。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2（arXiv:2612.25624v1，全部 30 个任务族、1,230 轮构建、150 项保留未来维护任务 × 2 名固定独立维护者共 3,000 次候选维护试验，统一 Codex 0.172.0 脚手架与 20 轮预算）：10 款构建模型与共享干净参考仓库 ref41 的两项主指标（Future Pass@20 与 Token Tax）及三项诊断指标（Round41 Pass、Structural Burden、Turn Tax）。

| 构建模型 | Future Pass@20 (%) | Token Tax (×) | Round41 Pass | Structural Burden | Turn Tax (×) |
|---|---|---|---|---|---|
| ref41 (shared) | 93.3% | 1.000× | n/a | 1.000 | 1.000× |
| Hy4-Flash | 74.7% | 1.235× | 30/30 | 1.787 | 1.083× |
| GPT-6.2-Sol | 72.0% | 1.089× | 30/30 | 1.216 | 1.000× |
| MiniMax-M4 | 69.3% | 1.393× | 23/30 | 2.303 | 1.125× |
| DeepSeek-V4.1-Flash-1017 | 69.0% | 1.151× | 29/30 | 1.711 | 1.000× |
| ERNIE-5.5-Flash-Preview | 67.3% | 1.149× | 29/30 | 1.589 | 1.054× |
| Step-5 | 66.0% | 1.092× | 23/30 | 1.460 | 1.000× |
| GLM-5.3-Flash | 62.0% | 1.132× | 28/30 | 1.515 | 1.000× |
| MiMo-V2.6-Flash | 60.0% | 1.220× | 30/30 | 2.171 | 1.111× |
| Xing4.1-Preview | 57.3% | 1.218× | 28/30 | 1.755 | 1.072× |
| Qwen3.8-Flash | 50.3% | 1.950× | 27/30 | 2.800 | 1.333× |

所有 10 款前沿构建模型生成的代码库在可维护性上均显著落后于干净参考 `ref41`（**93.3%**）：`Future Pass@20` 仅介于 **50.3%（Qwen3.8-Flash）至 74.7%（Hy4-Flash）**，配对成功修改的 `Token Tax` 高达 **1.089×（GPT-6.2-Sol）至 1.950×（Qwen3.8-Flash）**，且 99.0% 的超额词元来自输入上下文读取膨胀。更重要的是，**通过阶段 1 全部测试并不能预测下游可维护性**：`MiMo-V2.6-Flash` 与 `Hy4-Flash`、`GPT-6.2-Sol` 同样拿到 `30/30` 的 Round41 Pass，但其 Future Pass@20 却跌至 **60.0%**，甚至低于修复前仅过 23/30 的 `MiniMax-M4`（69.3%）；`Future Pass@20` 与 `Token Tax` 相关性也很弱（Spearman ρ=-0.21）。对 1,046 次已执行维护失败的归因（表 3）显示，**82.1%（859/1,046）源于跨模块契约违背**，8.7% 为回归错误，仅 0.5% 为纯预算耗尽；表 4 干预表明，对 `Qwen3.8-Flash` 施加周期性阶段 1 重构虽将 `Structural Burden` 从 2.80 降至 1.97、并将 `Future Pass@20` 从 50.3% 提至 59.3%，但仍远不及 `ref41` 且 `Token Tax` 几乎不变（1.95× → 1.92×）。

[arXiv:2612.25624v1](https://arxiv.org/html/2612.25624v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

SpaghettiCodeBench 首次将编码代理的技术债务与面条代码现象转化为可复现的两阶段独立维护指标，但紧凑单标准库规模、单一脚手架与有限维护者面板构成当前主要边界。

- **边界与混杂**：30 个任务族均为仅依赖标准库的紧凑项目（26 个为 Python，参考代码大多 100–600 行、4 个 C/Go/Bash 项目 1.3k–2.0k 行），尚未涵盖超出单上下文窗口的超大型多仓工程与复杂外部依赖生态；主评测固定单一脚手架（Codex）、单次采样、20 轮预算与两位 Flash 级维护者（`DeepSeek-V4.1-Flash-1017` 与 `GLM-5.3-Flash` 本身亦位列构建者名单，存在同源风格偏好潜在混杂）；Token Tax 与 Turn Tax 仅在配对成功子集上计算，且周期性重构与预算翻倍等干预实验仅在 `Qwen3.8-Flash` 单个模型上验证；静态 `Structural Burden` 与 `Token Tax` 仅在模型均值层面高度相关（ρ=0.988），而在任务-维护者内部仅弱相关（ρ=0.231）。
- **未覆盖缺口与下一步**：当前评测聚焦代理视角的可修改性与交互成本，尚未纳入人类工程师可读性评估、安全性退化或运行时性能指标，也未评测 Claude Opus/Fable、Gemini 4 等更多闭源主力模型作为构建者或维护者；下一步控制应扩展至超上下文大仓、引入无交集的跨家族维护者面板，并探索将下游维护测试纳入 RLVR 训练奖励以根治面条代码激励失配。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.25624v1](https://arxiv.org/html/2612.25624v1) · [GitHub](https://github.com/COOLPKU/SpaghettiCodeBench)
