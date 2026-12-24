# LifeArcBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-16` · [原始来源](https://arxiv.org/html/2612.26010v1)<br>
> **Gemini-4-Neon — Task Success Rate (%): 78.00%** (12 款模型第一（Test-200 78.50%，单剧集 $0.31）)；**gpt-6.2-astra — Task Success Rate (%): 74.50%** (交互与主动性维度 81.5% 全场第一（仅次于 Gemini-4-Carbon 76.50%）)<br>
> <sub>表 2 与表 10：12 款前沿模型在 LifeArcBench 全部 600 段连续日常委派剧集（及 200 段裁判零重叠测试集）上的任务成功率（%，越高越好）。<em>v1 暂未放出公开代码仓库，全部人物位于中国 8 城消费生态，二阶段裁判采用 4B 微调模型（Set A 86.33%）且未测 Claude 系列。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](lifearcbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/lifearcbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-16` |
| **核心考察** | 蚂蚁集团推出的跨 825 天长周期日常生活委派个人智能体基准（10 位人物、5 人家庭记忆膨胀至 166.8K Token、600 段连续剧集、5 交易账本与 9,459 项服务目录、双层代码+冻结选项裁判），评测 12 款前沿模型，最高成功率为 Gemini-4-Neon 的 78.00%。 |
| **评测维度** | `业务规则与合规执行` · `多轮用户协同交互` · `职场办公自动化` · `多步 API 组合编程` · `对话与长期历史` · `数据库与表格` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.26010v1) · [📊 结构化结果 JSON](../data/results/lifearcbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/61e51d2ca6e27a69e2a9c3a6d88e17b057fec19c) |
| **相关评测** | [Context2Agent Bench](context2agent-bench.md) · [AτA](ataua.md) · [MultiVerse](multiverse.md) · [Thinkingbox](thinkingbox.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lifearcbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lifearcbench-light.svg" />
  <img alt="LifeArcBench 主轨道成绩对比图（Task Success Rate (%)）" src="../assets/charts/lifearcbench-light.svg" width="100%" />
</picture>

<sub>Task Success Rate (%) · 24 条已记录结果 · 12 个骨干模型 · 已记录最佳：78%（LifeArcBench Harness (full memory + tools) / Gemini 4 Neon） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/lifearcbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读蚂蚁集团（Ant Group）团队原文全部 7 节与附录全部表格（含表 1 与既有长记忆/个人代理基准能力对比、825 天 10 位人物 600 段连续日程事务构造、5 大交易账本与 9,459 项生活服务目录、两阶段确定性代码与冻结裁判验证器校准、12 款前沿模型主结果表 2 以及 200 段裁判零重叠测试集稳健性检验表 10）；论文声称代码与数据将开源但当前尚未放出公开仓库，未独立复现实验。

[arXiv:2612.26010v1](https://arxiv.org/html/2612.26010v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

LifeArcBench 以**长周期、跨家庭成员的日常生活代理委派（Long-Horizon Everyday Life Delegation）**为测量对象，检验个人智能体在数月乃至跨年的连续时间流中，能否同时兼顾跨事件隐式记忆召回、带物理权限边界的多账本事务执行、双向授权确认以及异步时钟触发的主动服务。

- **600 段连续生活剧集、825 天跨度与 5 账本沙箱**：基准在中国 8 座城市中构建了 10 位完整虚拟主角及其 5 人家庭关系网，沿长达 825 天的虚拟日历串联出 600 段连续事务剧集（290 段单轮、234 段多轮、76 段时钟触发异步主动事务），覆盖 9 大日常消费与生活服务域。其中特别嵌入 60 项未显式提醒的长距离记忆调用、38 项中途高风险二次确认与 11 项常设预授权规则。底层沙箱配备 5 个持久化交易账本、9,459 项本地生活服务目录以及 7 个物理只读外部连接器（防止越权写入），家庭共享记忆上下文随时间从 9.2K 持续膨胀至 **166.8K Token**。
- **相比既有基准的演化**：相较于无可执行工具的长记忆问答集（如 [LoCoMo](locomo.md)、[LongMemEval](longmemeval.md)）或缺乏跨月持久化个人状态与双向授权边界的短周期任务基准（如 [AppWorld](appworld.md)、[τ-bench](tau-bench.md) 与 [GAIA](gaia.md)），LifeArcBench 首次将“时钟驱动异步主动事件 + 跨月增长的家庭记忆 + 可执行多账本工具 + 物理权限与预授权合规”整合在统一连续时间线上，并以“第一阶段确定性代码校验 + 第二阶段冻结 `Qwen3.5-4B` 选项裁判”的双层验证器平衡精度与评测成本。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在全部 600 段连续剧集上评测 12 款前沿闭源与开源模型，系统计量任务成功率、三大能力维度分项得分、平均工具步数、单剧集推理成本以及裁判零重叠测试集上的排位稳定性。

- **12 款前沿模型与统一两阶段验证器**：受测模型涵盖 `Gemini-4-Neon`、`Gemini-4-Carbon`、`gpt-6.2-astra`、`Gemini-4-Hydrogen`、`MiniMax-M4`、`gpt-6.2-sol`、`gpt-6-astra`、`Kimi-K3.1-Pro`、`Qwen4-Max`、`DeepSeek-V4.1-Flash-1017`、`GLM-5.3` 与 `Ling-3.2-Flash`。所有模型共享完全相同的工具接口、家庭记忆演进规则与时钟事件流；验证器第一阶段检查所有确定性账本终态与权限约束，第二阶段针对开放语言沟通与隐式偏好项调用冻结 `Qwen3.5-4B` 选项裁判（在人工盲审集 Set A 上一致率 86.33%、$\kappa=0.6474$；Set B 达 93.33%、$\kappa=0.8334$）。
- **零重叠测试集防泄漏审计（表 10）**：为验证轻量化冻结裁判是否存在针对已知训练模型或剧集的过拟合，表 10 将全集切分为 400 段裁判训练/验证剧集与 200 段裁判完全零重叠的测试剧集（同时标注各模型对裁判而言属 `seen` 还是 `unseen`），录得全集 600 段与零重叠 200 段排名之间的高一致性（Kendall $\tau = 0.8485$）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 2 与表 10：LifeArcBench 全部 600 段连续日常委派剧集（10 人物、825 天、9 大生活域）上 12 款前沿模型的总体任务成功率 All（%）、200 段裁判零重叠测试集成功率 Test-200（%）、三大能力维度均分（需求与记忆、执行与权限、交互与主动性，%）、平均工具调用步数及单剧集标价推理成本（美元）。

| 模型 | All (600) (%) | Test-200 (%) | Demand & Mem (%) | Exec & Perm (%) | Interact & Proact (%) | Tool Steps | Std Cost ($) |
|---|---|---|---|---|---|---|---|
| Gemini-4-Neon | 78.00% | 78.50% | 64.1% | 85.6% | 72.3% | 30.0 | $0.31 |
| Gemini-4-Carbon | 76.50% | 76.00% | 64.7% | 84.7% | 69.6% | 32.1 | $0.63 |
| gpt-6.2-astra | 74.50% | 72.00% | 56.9% | 83.8% | 81.5% | 20.9 | $0.84 |
| Gemini-4-Hydrogen | 70.67% | 73.00% | 51.9% | 81.5% | 66.6% | 26.8 | $0.16 |
| MiniMax-M4 | 69.00% | 69.50% | 46.5% | 80.8% | 65.3% | 28.3 | $0.15 |
| gpt-6.2-sol | 64.00% | 64.50% | 51.1% | 70.2% | 64.6% | 26.8 | $0.28 |
| gpt-6-astra | 63.50% | 63.50% | 46.4% | 73.8% | 67.6% | 18.1 | $1.20 |
| Kimi-K3.1-Pro | 62.83% | 63.00% | 47.5% | 76.0% | 66.7% | 28.3 | $0.38 |
| Qwen4-Max | 61.67% | 66.00% | 40.2% | 74.4% | 66.7% | 21.8 | $0.24 |
| DeepSeek-V4.1-Flash-1017 | 59.17% | 57.00% | 38.8% | 70.5% | 63.3% | 26.3 | $0.06 |
| GLM-5.3 | 58.83% | 61.00% | 35.6% | 70.5% | 61.7% | 26.9 | $0.27 |
| Ling-3.2-Flash | 55.17% | 52.00% | 32.9% | 68.9% | 55.8% | 22.2 | $0.04 |

来源：[Table 2; Table 10](https://arxiv.org/html/2612.26010v1)。

- **结果支持的核心结论**：在跨月长周期个人生活委派任务上，顶级模型已跨越 75% 门槛但仍距可靠全自动托管存在逾 20 个百分点缺口——`Gemini-4-Neon` 以 **78.00%** 登顶（零重叠测试集 **78.50%**，单剧集标准成本仅 **$0.31**），`Gemini-4-Carbon` 以 **76.50%** 紧随其后（需求与记忆维度全场最高 **64.7%**），`gpt-6.2-astra` 位居第三（**74.50%**，并在交互与主动性维度以 **81.5%** 大幅领先全场，步数仅 20.9 步）。轻量与高性价比梯队中，`Gemini-4-Hydrogen`（**70.67%**，**$0.16**）与 `MiniMax-M4`（**69.00%**，**$0.15**）展现了突出的成本效益。
- **长程隐式需求与记忆召回成为决定性短板**：跨全部 12 款模型观察，执行与权限维度得分普遍较高（68.9%–85.6%），但“需求与记忆（Demand & Mem）”成为全场最陡峭的拉分项——从底部 `Ling-3.2-Flash` 的 **32.9%** 一路跨越到 `Gemini-4-Carbon` 的 **64.7%**，相差逾 31 个百分点；哪怕排名前二的旗舰模型仍有超过三分之一的跨月隐式记忆与需求约束漏检，直接拖累了长周期委派的端到端可靠性。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

LifeArcBench 首次以跨年连续生活时间线和双层验证器系统评估个人助理的长期委派能力，但公开代码暂缺、合成中文城市语境及轻量微调裁判的残余误差构成必须关注的边界。

- **边界与混杂因素**：第一，论文虽声明将开源环境与数据集，但截至 2026-12-21 v1 预印本尚未公开可下载仓库链接，外部研究者暂无法独立复现或提交新模型；第二，第二阶段裁判采用微调后的轻量 `Qwen3.5-4B`，其在 Set A 人工审查上一致率为 86.33%（$\kappa = 0.6474$），且表 10 中 400 段剧集曾用于裁判训练/验证，尽管 200 段零重叠子集保持 Kendall $\tau = 0.8485$，但个别模型（如 `Qwen4-Max` +6.50 pp、`Ling-3.2-Flash` −4.75 pp）仍存在可见偏移；第三，全部 10 位人物与 9,459 项生活服务均构建于中国 8 城中文消费生态中，文化与语言地域分布高度集中，且表 1 明确指出沙箱暂未支持历史动作覆写（action rewrites）与真实外部多用户并发扰动；第四，未纳入 Claude 系列前沿模型作为对照。
- **未覆盖缺口与下一步控制**：下一步控制应尽快公开可执行的沙箱与 200 段零重叠盲测集，补测 Claude 系列及多语种跨地域生活生态，在沙箱中引入真实外部服务取消、中途订单改写与跨家庭成员冲突指令，并对比显式长期记忆模块（如结构化记忆库 vs. 纯长上下文）在 166.8K Token 膨胀下的真实收益。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.26010v1](https://arxiv.org/html/2612.26010v1)
