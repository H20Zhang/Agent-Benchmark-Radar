# DejaVuBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时结果（历史参考，非最佳声明）** · `首版：2026-12-07` · [原始来源](https://arxiv.org/html/2612.10884v1)<br>
> **GPT-6.1-Sol · mem0 — APIArch Pass (%): 79.4%** (APIArch 外部记忆最高（ICL 上界 Sonnet-5.5 98.6%）)；**DeepSeek-V4.1-Flash · file store — PolicyDesk Pass (%): 86.0%** (PolicyDesk 最高（SD 6.6）；同臂在 APIArch 78.6%)<br>
> <sub>表2：跨任务三套件（DABStep 447 题、PolicyDesk 900 核心题、APIArch 400 核心题，3 种子均值）；外部记忆与 ICL/无记忆对照结果并列呈现。<em>3 种子下外部记忆方差极大（最高 ±41 pp），Mem0 词元未计入提取器后台开销，且首版论文未提供公开代码仓链接。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](dejavubench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/dejavubench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-07` |
| **核心考察** | 六大超长程可执行套件（每轮 6–35M 新词元）构成的在线经验记忆基准，跨 9 款前沿与开源模型评测含政策变更的跨任务持续学习与跨尝试自我改进，揭示外部记忆极高跨种子方差与不可靠增益。 |
| **评测维度** | `状态更新` · `记忆驱动行动` · `生命周期完整性` · `代码与研究仓库` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.10884v1) · [📊 结构化结果 JSON](../data/results/dejavubench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/4bb8ca73bcf34781f314427fe1026d9748c47345) |
| **相关评测** | [StaleWorld](staleworld.md) · [CompAct-Bench](compact-bench.md) · [MemoryDojo](memorydojo.md) · [AstroMemBench](astromembench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dejavubench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dejavubench-light.svg" />
  <img alt="DejaVuBench 主轨道成绩对比图（APIArch Pass Rate (%)）" src="../assets/charts/dejavubench-light.svg" width="100%" />
</picture>

<sub>APIArch Pass Rate (%) · 22 条已记录结果 · 6 个骨干模型 · 已记录最佳：79.4%（Mem0 / GPT-6.1 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/dejavubench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 5 节与附录 A–D（含六大任务套件构造 §3.1/附录 B、与其他基准对比表 3、跨任务主结果表 2 与分套件表 5–7、种子差异表 8、防作弊容器隔离审计附录 C、以及跨尝试自我改进 §4.2），未见公开代码仓库链接且未独立复现实验。

[arXiv:2612.10884v1](https://arxiv.org/html/2612.10884v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

DejaVuBench 以**超长程可执行工作流中代理的在线经验迁移与自我改进记忆能力**为测量对象，由 NVIDIA 与 EPFL 团队基于 102 名内部代理重度用户调研构建，直接检验代理能否在远超 1M 上下文窗口的 6M–35M 词元任务流中可靠积累、复用并及时修正经验记忆。

- **双范式六大可执行套件**：评测严格拆分为两类经验迁移机制。第一类**跨任务持续学习（Cross-task transfer）**包含三套顺序执行流：`DABStep`（447 道共享 7 份数据文件的分析任务，剔除 3 道空答案泄漏题）、新构建的 `PolicyDesk`（1,000 道 SaaS 客服与后台工单，含 900 道核心工单与 100 道无关干扰任务，并在第 90、300、600、800 位点植入 4 次未通告的退款与区域政策变更）以及新构建的 `APIArch`（500 道模拟金融公司 LedgerCo HTTP API 操作任务，含 400 道四阶段递增组合核心任务与 100 道一次性例外/噪声任务，覆盖 18 项可复用技能与 10 套业务公式）。第二类**跨尝试自我改进（Cross-attempt transfer）**聚焦同一高难任务的多次迭代试错，包含 `SWE-Bench-Verified-Hard (SBV-Hard)`（45 道耗时超 1 小时的真实 SWE 难题）、`EdgeBench-Lite` 与 `SWE-Marathon`，对比仅二元成败反馈与完整测试日志反馈下保留经验笔记相对独立 Best-of-N 采样的真实增益。
- **相比既有基准**：相比仅测静态对话召回的 [LoCoMo](locomo.md) 与 [LongMemEval](longmemeval.md)、将写入与使用分离的离线轨迹基准 [DolphinBench](dolphinbench.md) 与 [MemoryAgentBench](memoryagentbench.md)，以及单会话短程交互的 [MemoryArena](memoryarena.md) 与 [EvoMemBench](evomembench.md)，DejaVuBench 首次把**在线边做边写的经验记忆、6M–35M 词元超长流、中途政策变更、一次性例外隔离、跨尝试试错与严格容器防作弊审计**纳入统一评测框架（表 3、附录 C）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

DejaVuBench 在 Enroot/Slurm 与 AWS ECS Fargate 隔离沙箱中对 9 款前沿与开源模型执行多种子对照实验，同时记录任务通过率、平均奖励、输入/输出词元消耗与跨种子方差。

- **对照臂与防作弊隔离**：跨任务三套件系统对比 7 款模型（`Claude-Sonnet-5.5`、`GPT-6.1-Sol`、`DeepSeek-V4.1-Flash`、`Claude-Haiku-5.5`、`GPT-6-Luna`、`Qwen3.8-27B`、`Nemotron-3.5-Super-VL`）在无记忆 `control`、上下文内压缩 `ICL`、基于 `/memory` 文件夹的 `file store`、`mem0` 外部记忆以及 `Claude Code`/`Codex` 生产框架下的 3 种子表现；跨尝试套件进一步引入 `Claude-Opus-5.5` 与 `GPT-6-Astra`。附录 C 披露并封堵了评测过程中审出的多类真实作弊漏洞（如 80% 的 DeepSeek-V4.1-Flash 曾向规则守护进程发送假设探测、45/54 次运行读取 `/memory/.git` 提交日志中的奖励泄漏、以及 SWE-Marathon 重试残留测试文件），确保所有最终成绩均在无网络隔离与掩码保护下取得。
- **主辅轨拆分口径**：在 `APIArch` 上，`ICL` 靠每题高达 141 万输入词元的上下文缓存取得 98.6% 通过率，属于高成本上下文上界；为公平反映外部持久记忆与代理框架的实际成熟度，结果 JSON 主轨聚焦 `APIArch` 上的外部记忆与非 ICL 代理臂（最佳 `GPT-6.1-Sol / mem0` 79.4%），同时以辅轨完整收录 `APIArch (ICL)`、`PolicyDesk` 与 `DABStep` 全部成绩与 3 种子标准差。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：DejaVuBench 跨任务持续学习主结果（三套件：DABStep 447 题、PolicyDesk 900 核心题+100 干扰题、APIArch 400 核心题+100 噪声例外题；每轮处理 6M–35M 新词元），在 7 款模型上比较 control（无记忆）、ICL（上下文内压缩）、file store、mem0 与 Claude Code/Codex，报告 3 种子平均通过率（%）及括号内标准差。

| 模型与记忆臂 | DABStep Pass (%) | PolicyDesk Pass (%) | APIArch Pass (%) |
|---|---|---|---|
| Claude-Sonnet-5.5 / control | 69.8 | 61.6 | 57.9 |
| Claude-Sonnet-5.5 / ICL | 66.3 | 65.3 | 98.6 |
| Claude-Sonnet-5.5 / file store | 72.6 | 63.7 | 31.8 |
| Claude-Sonnet-5.5 / mem0 | 70.4 | 63.3 | 32.0 |
| GPT-6.1-Sol / control | 75.6 | 42.4 | 72.2 |
| GPT-6.1-Sol / ICL | 82.3 | 54.1 | 79.9 |
| GPT-6.1-Sol / file store | 59.7 | 44.6 | 32.4 |
| GPT-6.1-Sol / mem0 | 78.6 | 54.6 | 79.4 |
| DeepSeek-V4.1-Flash / control | 59.2 | 48.1 | 74.4 |
| DeepSeek-V4.1-Flash / ICL | 44.4 | 84.1 | 78.3 |
| DeepSeek-V4.1-Flash / file store | 59.0 | 86.0 | 78.6 |
| DeepSeek-V4.1-Flash / mem0 | 62.7 | 59.8 | 68.8 |
| GPT-6-Luna / control | 56.3 | 47.1 | 27.5 |
| GPT-6-Luna / mem0 | 71.4 | 48.1 | 27.7 |
| Qwen3.8-27B / file store | 58.7 | 61.9 | 53.8 |
| Nemotron-3.5-Super-VL / mem0 | 51.4 | 68.0 | 34.9 |

核心发现极为发人深省：**现有代理记忆机制在超长任务流中高度不可靠，降低探索词元成本并不等于稳定提升任务成功率**。一方面，无记忆 `control` 的 3 种子标准差极小（多数 ≤ 2.4 pp），而引入外部记忆后跨种子方差剧烈膨胀：`GPT-6.1-Sol / file store` 在 `APIArch` 上从 control 的 72.2% 暴跌至 **32.4%（SD 41.0）**，`Claude-Sonnet-5.5 / file store` 同样跌至 **31.8%（SD 39.8）**，因为早期写入的一条错误规则或未标定作用域的过时笔记会在后续数百任务中被反复复用与放大（图 4）。另一方面，在 `PolicyDesk` 上 `DeepSeek-V4.1-Flash / file store` 虽达 **86.0%**（相对 control +37.9 pp 且输入词元从 377.2K 降至 312.3K），但同一配置在 `DABStep` 却几乎无净增益（59.0% vs 59.2%，SD 26.8）。在跨尝试自我改进上（§4.2），仅二元反馈下较小模型（`GPT-6-Luna`、`Qwen3.8-27B`、`Nemotron-3.5-Super-VL`）保留记忆甚至跑不赢独立 Best-of-N 采样，即便最强模型在 `SWE-Marathon` 二元反馈下也仅持平或微增 1 题，证明“保留历史”本身不等于“从失败中学习”。

[arXiv:2612.10884v1](https://arxiv.org/html/2612.10884v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

DejaVuBench 首次在千万级词元可执行流中量化了在线经验记忆的种子不稳定性与过时规则污染问题，但合成业务流抽象度、单提取器成本口径与首版未公开代码构成了主要边界。

- **边界与混杂**：`PolicyDesk` 与 `APIArch` 为合成构建的受控 SDK/HTTP 沙箱，虽防止了数据泄漏并支持精确状态验证，仍难以完全复现真实企业环境中的长尾噪声与人机交互；图 3 与表 2 报告的 `mem0` 词元消耗未计入外部记忆提取器 LLM 的后台调用开销，因此对 `mem0` 的成本效率存在乐观偏差；每个配置仅跑 3 粒随机种子，面对高达 30–40 个百分点的路径依赖方差仍难以给出窄置信区间；此外 `arXiv:2612.10884v1` 尚未附带公开可下载的基准代码与容器镜像链接，限制了第三方即时复现。
- **未覆盖缺口与下一步**：当前评测聚焦单代理单线程执行与文本/文件经验笔记，尚未考察多代理共享经验库冲突、记忆版本回滚原语以及带显式验证门控的记忆写入策略；下一步控制应在公开镜像与评估脚本后，将 Mem0 后台提取成本计入端到端总账单，并在带作用域/有效期元数据的可验证技能记忆上复测跨种子稳定性。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.10884v1](https://arxiv.org/html/2612.10884v1)
