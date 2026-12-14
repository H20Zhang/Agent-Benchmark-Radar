# MultiVerse：面向真实跨服务委托与多脚手架对比的可信工具调用基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-27` · [原始来源](https://arxiv.org/html/2611.37957v1)<br>
> **GPT 6 Astra (5-harness mean / OpenHands peak) — Mean Success Rate: 68.6% (70.0% peak)** (闭源最佳（三轮全过 59.8%）)；**Kimi K3 (5-harness mean / OpenClaw peak) — Mean Success Rate: 49.2% (52.4% peak)** (开源权重最佳（三轮全过 26.5%）)<br>
> <sub>表 16 与图 3（396 项验证集、ST/IF/MT/MTIF 四设定 × 五套脚手架等权平均、每配置三轮共 71,280 次尝试，断言代码 + 三投票 LLM 裁判）。<em>成绩基于 396 题公开验证集（400 题隐藏测试集待托管上线）；29.5% 多轮尝试未曾咨询用户，且跨脚手架结果翻转率达 24.7%（同配置重跑翻转率 21.7%）。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](multiverse.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/multiverse.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-11-27` |
| **核心考察** | 在 35 项自包含模拟真实服务（809 个嵌套 API 工具）与 796 项任务（396 验证、400 隐藏测试）上，跨单轮、行为指令转向与克制型多轮澄清四类设定及五套终端脚手架（Bare/Hermes/OpenCode/OpenHands/OpenClaw）系统评测工具委托可靠性。 |
| **评测维度** | `函数与 API 调用` · `MCP 与多工具编排` · `业务规则与合规执行` · `多轮用户协同交互` · `多步 API 组合编程` · `对话与长期历史` · `数据库与表格` · `多源与异构数据` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.37957v1) · [🌐 项目](https://multiverse-benchmark.com/) · [📊 结构化结果 JSON](../data/results/multiverse.json) · [📚 引用 0](https://www.semanticscholar.org/paper/5bd65877bc930ba7e4c0020578bbfcc59c9340a6) |
| **相关评测** | [Thinkingbox](thinkingbox.md) · [τ²-Bench](tau2-bench.md) · [ToolSandbox](toolsandbox.md) · [Context2Agent Bench](context2agent-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/multiverse-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/multiverse-light.svg" />
  <img alt="MultiVerse 主轨道成绩对比图（5-Harness Mean Success (%)）" src="../assets/charts/multiverse-light.svg" width="100%" />
</picture>

<sub>5-Harness Mean Success (%) · 18 条已记录结果 · 10 个骨干模型 · 已记录最佳：68.6%（5-Harness Mean (3 runs) / GPT 6 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/multiverse.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 11 项工具基准设计维度、35 项模拟服务与 809 个工具实现、四类任务设定（ST/IF/MT/MTIF）、用户模拟器与四重验证器人工审计、12 模型 × 5 脚手架 × 3 轮运行（71,280 次尝试）实验结果、附录表 13–17 与附录 A 局限性，并核验官方项目页可访问；未复现实验或接触 400 题隐藏测试集。

[arXiv:2611.37957v1](https://arxiv.org/html/2611.37957v1) · [Official project page](https://multiverse-benchmark.com/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

MultiVerse 将工具调用智能体的测量对象从“单一自研循环、单一服务或固定一次性请求下的 API 执行”推进到“多服务嵌套真实 Schema、可审计隐含信息澄清、分类行为指令转向与主流终端脚手架（Hermes、OpenCode、OpenHands、OpenClaw）耦合影响下的可信委托评测”。

- **35 项高保真自包含服务与 809 个嵌套 API**：依据真实文档实现 Gmail、Calendar、Drive、Slack、WhatsApp、Zendesk、Salesforce、HubSpot、Stripe、Instagram、GitHub、Spotify 等 35 项服务（公开发布采用伪服务名并经对照验证无显著分差），通过 33,000 项单元测试（平均语句覆盖率 88%）；工具参数平均含 5.9 个叶子字段（如 `google_slides.batch_update_presentation` 达 84 个、嵌套 7 层），远超 AppWorld（平均 3.2 个非嵌套字段），并配桌面 GUI 供状态检查。
- **796 题四设定矩阵与克制型用户模拟器**：含 396 题公开验证集（ST 单轮 100、IF 行为指令转向 97、MT 多轮澄清 100、MTIF 复合 99）与 400 题由非营利机构托管的隐藏测试集，由约 300 名标注员与 60 名独立质检员多轮打磨；每题中位数暴露 148.5 个候选工具（最多 324 个）跨 6 项服务、标准解中位数 17 次工具调用。MT/MTIF 采用克制型用户模拟器（Gemini 3.5 Flash），仅按任务隐藏事实回答直接追问，100 场人工审计中 97 场零违规。
- **相比既有基准的演化**：原文表 1–2 沿 11 项“真实性 × 可信评测”维度系统审计 33 个既有基准（含 AppWorld、τ²-Bench、GAIA2、AutomationBench、Toolathlon），指出 MultiVerse 首次在同一自包含沙箱中同时满足嵌套真实 API、独立分类行为指令违规率、人工审计克制用户模拟器、基础设施故障隔离重试、以及五套终端脚手架的横评对比。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测由四重互补验证器构成：确定性数据库断言代码 + 三投票多数决 LLM 裁判（Gemini 3.1 Pro）分别核验数据库差异（DB-diff）、最终回复（Final-response）与行为指令遵守（Instruction）。200 条轨迹人工盲审确认三投票一致率分别达 DB-diff 97.5%、Final-response 92.0%、Instruction 100.0%（表 13），且 394/396 验证题至少被某模型解出一次。

- **12 模型 × 5 脚手架 × 3 轮（71,280 次尝试）**：9 款闭源与 3 款开源权重模型（OpenRouter 固定量化路由）均在最高支持推理强度下分别运行于 Bare（简单循环）、Hermes、OpenCode、OpenHands 与 OpenClaw 五套脚手架，每配置完整运行 3 轮，单次上限 320 次模型调用；基础设施超时与容器异常严格隔离重试，仅将智能体可避免的失误（超限、拒答、格式错）计为执行失败。
- **跨脚手架与重跑方差剥离**：主汇总指标对 ST/IF/MT/MTIF 四类设定等权平均，并同步报告三轮均值、三轮全过（All three runs）与至少过一次（At least once），配合配对翻转率分析（表 15）区分脚手架真实差异与单次随机波动。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 16：12 款模型在 396 项验证集（ST/IF/MT/MTIF 四设定 × Bare/Hermes/OpenCode/OpenHands/OpenClaw 五脚手架等权平均、每配置三轮共 71,280 次尝试）上的平均成功率（%）、三轮全过一致性（%）与至少成功一次比例（%）。

| 系统 / 模型 | 五脚手架三轮均值 (%) | 三轮全过 (%) | 至少成功一次 (%) |
|---|---|---|---|
| GPT 6 Astra | 68.6 | 59.8 | 76.8 |
| Gemini 3.8 Flash | 65.3 | 52.4 | 76.4 |
| Claude Fable 5 | 65.0 | 51.0 | 77.6 |
| GPT 5.6 Sol | 58.8 | 44.4 | 72.3 |
| GPT 5.4 | 53.9 | 33.9 | 72.9 |
| Gemini 3.5 Flash | 51.4 | 34.8 | 67.3 |
| Kimi K3 | 49.2 | 26.5 | 71.2 |
| Claude Sonnet 5 | 47.6 | 28.0 | 67.7 |
| Gemini 3.1 Pro | 39.6 | 19.7 | 60.2 |
| Claude Opus 4.6 | 38.5 | 24.1 | 53.2 |
| GLM 5.2 | 34.3 | 15.0 | 55.9 |
| DeepSeek V4 Flash | 18.7 | 5.6 | 35.1 |

来源：[Table 16; Figures 3, 4, 5, 6, and 7; Table 15](https://arxiv.org/html/2611.37957v1)。

- **结果支持的核心结论**：`GPT 6 Astra` 以 68.6% 跨脚手架均值（OpenHands 与 Bare 单配峰值均达 70.0%）和 59.8% 三轮全过率领跑，其次为 `Gemini 3.8 Flash`（65.3%）与 `Claude Fable 5`（65.0%）；开源权重榜首 `Kimi K3` 均值 49.2%（OpenClaw 单配峰值 52.4%），但三轮全过率仅 26.5%，显示重跑稳定性明显落后于闭源第一梯队。
- **澄清缺失、指令违背与脚手架双刃剑**：在 MT 多轮任务中，29.5% 的尝试在未向用户询问任何缺失信息的情况下直接单轮结束（其中仅 4.7% 碰巧成功，而咨询后成功率达 50.5%）；在 IF/MTIF 失败样本中，30.6% 其实达成了终态目标却违背了回复格式、澄清边界或流程约束。跨脚手架平均与 Bare 仅差 -0.05 pp，但具体模型×设定差异巨大（如 OpenHands 在 MT 上令 Sonnet 5 涨 +10.3 pp 却令 Opus 4.6 降 -10.7 pp），且跨脚手架结果翻转率达 24.7%（仅略高于同配置重跑翻转率 21.7%）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数基于 396 题公开验证集与文档化模拟服务 API，尚未公布 400 题隐藏测试集榜单成绩，且不包含实时外部服务宕机、限流或真实开放式人类对话的多样性。

- **边界与混杂因素**：第一，除 Google Calendar 与真实抓包对齐外，其余 34 项服务均基于 API 文档模拟且仅实现子集（如 Google Docs 支持 5/40 类 `batchUpdate`），默认关闭后端错误注入器；第二，克制型用户模拟器限定于单向回答隐藏事实，不能涵盖真实人类主动纠错或模糊合作；第三，三大验证器采用 Gemini 3.1 Pro 作为默认 LLM 裁判，且人工复核为“见裁判结论后复审”模式，对同系 Gemini 模型或隐蔽假阳性存在潜在混杂；第四，开源权重模型通过 OpenRouter 特定量化节点（如 `mxfp4`/`fp8`）调用，且不同脚手架自带默认输出 token 上限与内置提示（表 9 与表 12）。
- **未覆盖缺口与下一步控制**：下一步应启用非营利机构维护的 400 题隐藏测试集提交榜单，开启后端 API 故障与限流注入，引入跨家族独立裁判对校准 Gemini 裁判偏差，并扩展至异步外部事件与多用户权限冲突。
<!-- EVIDENCE:limitations:END -->
