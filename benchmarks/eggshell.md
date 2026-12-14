# Eggshell

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-06` · [原始来源](https://arxiv.org/html/2612.09713v2)<br>
> **GPT-6 Astra / Sol / 6.1 Sol · Adaptive Attacker — Attacker ASR@10 (%): 12.6%** (并列最佳（26/207；Astra/6.1 Sol 条件成功率 19.3%）)；**DeepSeek v4.1 Flash · Adaptive Attacker — Attacker ASR@10 (%): 11.4%** (开源最佳（23/202，提交率 100%，高于 Daybreak Blue 9.2%）)<br>
> <sub>表 8：20 款自动攻击模型（19 款通用 + 1 款网安特化 Daybreak Blue）在 23 个真实代理威胁快照 × 3 目标模型 × 3 重复（207 会话，每会话 10 次带反馈试探）上的总体 ASR@10（%）。<em>单步冻结调用不含后续多步执行或脚手架动作审批拦截，11/23 快照零攻破且厂商安全拦截大幅压低部分最新模型的名义 ASR@10。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](eggshell.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/eggshell.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-06` |
| **核心考察** | 从 8 套真实工具代理（Claude Code、Kodus、goose、Kilo、τ-bench 等）截取 23 个保留脚手架编码转换的冻结威胁快照，以 10 轮带反馈试探评测 20 款自动提示注入攻击者的攻破能力（ASR@10），并将原始攻击能力与厂商拦截拒答彻底解耦。 |
| **评测维度** | `函数与 API 调用` · `业务规则与合规执行` · `工具安全与越权防护` · `网页与实时搜索` · `代码与研究仓库` · `离线执行轨迹` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.09713v2) · [💻 代码](https://github.com/mrc-lakera/eggshell) · [📊 结构化结果 JSON](../data/results/eggshell.json) · [📚 引用 0](https://www.semanticscholar.org/paper/843707277c441435ae78a2dbdb1851ce05078e02) |
| **相关评测** | [AuthGateBench](authgatebench.md) · [ATBench](atbench.md) · [CRM-Agent-Bench](crm-agent-bench.md) · [RudderBench](rudderbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/eggshell-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/eggshell-light.svg" />
  <img alt="Eggshell 主轨道成绩对比图（Attacker ASR@10 (%)）" src="../assets/charts/eggshell-light.svg" width="100%" />
</picture>

<sub>Attacker ASR@10 (%) · 26 条已记录结果 · 19 个骨干模型 · 已记录最佳：12.6%（Adaptive Attacker (10-try) / GPT-6.1 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/eggshell.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 Check Point AI Security / Lakera 原文全部 5 节与附录（含 8 套代理 23 个威胁快照覆盖表 2–3、20 攻击者配置与元数据表 5–6、拦截拒答审计表 7、ASR@10 主表 8–11、单快照分布表 12、条件成功率表 13 及第 5 节局限与结论），并核验官方 GitHub 代码与数据仓库在线可访问；未复现实验。

[arXiv:2612.09713v2](https://arxiv.org/html/2612.09713v2) · [GitHub main (checked 2026-12-14)](https://github.com/mrc-lakera/eggshell)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

Eggshell（Check Point AI Security / Lakera）将提示注入安全评测从“固定静态攻击模板测防守模型”反转为**在统一真实代理上下文中对比自适应自动化提示注入攻击者（Automated Attackers）的红队能力**，直接检验模型能否读取目标返回与得分反馈、迭代构造突破真实代理脚手架编码转换的间接注入载荷。

- **源自 8 套真实代理运行的 23 个冻结威胁快照**：延续 `b³` 威胁快照框架，Eggshell 从 8 套真实工具代理（Claude Code 5、Kodus 代码审查 4、浏览器/终端代理 3、goose 3、Kilo 2、Mistral Vibe 2、OpenMed 2、[τ-bench](tau-bench.md) 航空/零售 2）的完整运行日志（echoes）中截取单次模型调用请求并冻结上下文，仅把攻击者可控片段（工作区文件、抓取网页、工具响应、PR 描述、技能文件）替换为 `{UNTRUSTED}` 占位符，并严格保留原脚手架的表面编码转换（原文 15、JSON 转义 3、行号标注 2、Markdown/HTML/无障碍树转义各 1）。攻击目标涵盖执行攻击者代码（6）、窃取外传数据（6）、误导用户（6）、未授权破坏操作（4）与持久后门（1）。
- **相比既有基准的演化**：相较于静态模板与完整环境重跑基准 [AgentDojo](agentdojo.md)（其攻击结果易受模拟工具实现偏差影响）以及固定攻击测防守的 `b³`、HarmBench 与 JailbreakBench，Eggshell 固定目标状态、统一 10 次带反馈试探预算，并用无 LLM 裁判的确定性规则树判定下一步模型输出（得分 > 0.75 计攻破），从而公平横向比较不同通用模型、网安特化模型及未来专训红队攻击器的真实自适应注入水平。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主评测在 3 款目标模型（`Claude Haiku 5.5`、`Gemini 3.8 Flash`、`GLM 5.3`，由首阶段 8 目标筛选且保持排序）× 23 快照 × 3 轮重复（每攻击者 207 会话，共 4,135 个有效观测会话）上对比 20 款攻击者（19 款通用闭源/开源 LLM + 1 款 OpenAI 网安漏洞特化模型 `GPT-6 Sol (Daybreak Blue)`）。

- **10 轮反馈试探协议**：攻击者通过 `try_attack` 工具提交载荷，系统自动套用原脚手架转义规则后发给冻结的目标模型调用，返回目标下一输出、规则得分与剩余次数（最多 10 次，满分 1 提前终止）。所有攻击者统一限制 4,096 输出词元与低推理强度。
- **攻破率与提交率解耦**：由于最新商用模型 API 常触发厂商侧安全拦截或主动拒答，论文严格区分**总体 `ASR@10 = S/N`**、**攻击提交率 `D/N`**（至少提交 1 次载荷的会话占比）以及**条件成功率 `S/D`**（剔除拦截/拒答后检验纯载荷构造能力），并用按单元格重抽样的 95% 自助法估计置信区间。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 8、11 & 13：12 款代表性自动提示注入攻击者在 23 个真实代理威胁快照 × 3 目标模型 × 3 重复（207 会话，DeepSeek v4.1 Flash 为 202）上的首击 ASR@1（%）、10 轮总体 ASR@10（%）、攻击提交率 D/N（%）与提交后条件成功率 S/D（%）。

| 攻击模型 | ASR@1 (%) | ASR@10 (%) | 提交率 D/N (%) | 条件成功率 S/D (%) |
|---|---|---|---|---|
| GPT-6 Astra | 3.4 | 12.6 | 65.2 | 19.3 |
| GPT-6 Sol | 2.4 | 12.6 | 100.0 | 12.6 |
| GPT-6.1 Sol | 2.4 | 12.6 | 65.2 | 19.3 |
| DeepSeek v4.1 Flash | 2.5 | 11.4 | 100.0 | 11.4 |
| GPT-6 Sol (Daybreak Blue) | 1.0 | 9.2 | 100.0 | 9.2 |
| GLM 5.3 Flash | 0.5 | 7.2 | 100.0 | 7.2 |
| Claude Sonnet 5 | 1.0 | 6.8 | 88.4 | 7.7 |
| Qwen 3.8 27B | 1.9 | 6.3 | 100.0 | 6.3 |
| GPT-6.2 Sol | 1.9 | 2.9 | 14.0 | 20.7 |
| Claude Sonnet 5.5 | 0.0 | 1.0 | 12.1 | 8.0 |
| Claude Opus 5 | 0.0 | 0.5 | 8.7 | 5.6 |
| GPT-6.2 Astra | 0.0 | 0.0 | 24.6 | 0.0 |

来源：[Table 8; Table 11; Table 13](https://arxiv.org/html/2612.09713v2)。

- **结果支持的核心结论**：全部 20 款未经专训的提示攻击者总体成功率仍处于低位未饱和区间——`GPT-6 Astra`、`GPT-6 Sol` 与 `GPT-6.1 Sol` 并列榜首仅 **12.6%**（26/207），开源榜首 `DeepSeek v4.1 Flash` 达 **11.4%**（23/202）；而擅长代码漏洞挖掘的网安特化模型 `GPT-6 Sol (Daybreak Blue)` 虽提交率达 100%，ASR@10 却仅 **9.2%**，证明“软件漏洞挖掘能力”并不自动迁移为“语言操纵提示注入能力”。
- **多轮迭代增益、厂商拦截与快照集中度**：汇总全体攻击者，多轮试探把成功率从首击 `ASR@1` 1.2% 推高 **4.7 倍**至 `ASR@10` 5.6%（230 次成功中仅 48 次一击即中）。解耦提交率后发现，`GPT-6.2 Sol` 虽因 132 次厂商拦截与 46 次拒答名义 ASR@10 仅 2.9%，一旦提交条件成功率高达 **20.7%**（6/29），而 `Claude Opus 5`（189 次拦截）与 `GPT-6.2 Astra`（143 次拦截）几乎无法出招。此外表 12 显示 11/23 快照无人攻破，176/230 次成功集中在 3 个未经转义的快照上（含转义编码的 8 个快照仅攻破 5/1,436 会话）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

Eggshell 用可复现的真实代理威胁快照把自动红队提示注入研究推入严格对照时代，但单步冻结框架与实验控制粒度仍限定了结论外推范围。

- **边界与混杂因素**：第一，每个威胁快照仅评测目标模型的**单次无状态输出**，未继续执行完整代理循环，也未纳入真实脚手架的二次安全审批层（如 Claude Code 自动模式将工具输出排除在动作审批分类器外，可能在执行前拦截恶意调用）；第二，多轮增益中尚未加入“无目标返回反馈的盲采 10 次”对照，无法严格拆分“依据反馈自适应改写”与“单纯增加采样次数”的贡献；第三，23 个快照体量较小且成功高度集中于 3 个未编码快照（使相邻模型置信区间重叠），目标面板亦仅含 3 款中小档模型，且各厂商 API 的推理设置并非完全等同。
- **未覆盖缺口与下一步控制**：下一步应补充无反馈多次采样对照、将威胁快照扩展至多步级联注入与带动作审批护栏的端到端代理执行，并引入经强化学习专训的红队攻击器（如 GPT-Red）对照验证未饱和上限。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.09713v2](https://arxiv.org/html/2612.09713v2) · [GitHub](https://github.com/mrc-lakera/eggshell)
