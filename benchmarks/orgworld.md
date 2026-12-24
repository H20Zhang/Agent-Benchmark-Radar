# ORGWorld：在真实公司九小时并发工作日中评测协同同事型智能体

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-02` · [原始来源](https://arxiv.org/html/2612.04464v1)<br>
> **Claude Fable 5.2 (high) — Full Workday Pass@1: 69.6%** (闭源最佳（协助 73.2% / 协调 96.4%）)；**Kimi-K3.1-Pro (max) — Full Workday Pass@1: 48.2%** (开源权重最佳（协助 51.8% / 协调 87.5%）)<br>
> <sub>表 3（56 个双轨并发九小时工作日、18 款模型、统一极简循环与各自默认推理强度，确定性状态/时序/违禁检查）。<em>单次运行 Pass@1 且各模型默认推理强度不统一；单项检查中位数虽达 84.9%，但完整工作日中位数仅 9.8%，且 40.8% 协助轨失败源于无通知表格更新与到期日。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](orgworld.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/orgworld.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-02` |
| **核心考察** | 在涵盖 9 大企业系统、106 个工具、15 位脚本同事与 127 条公司手册规则的 56 个九小时模拟工作日中，通过 2,576 项状态、时序与违禁检查评测智能体同时处理隐式职责与跨部门同事协调的能力。 |
| **评测维度** | `MCP 与多工具编排` · `业务规则与合规执行` · `多轮用户协同交互` · `企业业务流与 CRM` · `职场办公自动化` · `文档与语料库` · `数据库与表格` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.04464v1) · [📊 结构化结果 JSON](../data/results/orgworld.json) · [📚 引用 0](https://www.semanticscholar.org/paper/804c5eb3cf14769316d7e3aa9901c73813bcf86d) |
| **相关评测** | [Cooperation Bench](cooperation-bench.md) · [Context2Agent Bench](context2agent-bench.md) · [Continual Orchestration Bench](continual-orchestration-bench.md) · [CoworkerBench](coworkerbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/orgworld-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/orgworld-light.svg" />
  <img alt="ORGWorld 主轨道成绩对比图（Full Workday Pass@1 (%)）" src="../assets/charts/orgworld-light.svg" width="100%" />
</picture>

<sub>Full Workday Pass@1 (%) · 24 条已记录结果 · 17 个骨干模型 · 已记录最佳：69.6%（Minimal Loop (high) / Claude Fable 5.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/orgworld.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文引言、公司模拟架构、双轨任务设计、事件驱动时钟机制、状态校验协议、18 模型主实验（表 1–8）、隔离与并发轨道消融及局限性讨论；论文指出线上数据浏览器已展示 2 个环境，完整环境、手册与评测脚手架计划后续开源，未复现实验。

[arXiv:2612.04464v1](https://arxiv.org/html/2612.04464v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

ORGWorld 将企业工具智能体的测量对象从“单任务、一次性、由显式指令驱动的 API 执行”推进到“无监督完整九小时工作日中，同时发现隐式职责、动态重排优先级并协调同事交付的组织级可靠性”。

- **九大企业系统与 29 篇公司手册底座**：环境构建了一家包含 CEO 与七大部门（财务、人事、市场、运营、销售、客服、IT）、共 15 名员工的模拟企业，覆盖 Gmail、Slack、Google Sheets（每环境 99 张表约 1,000 行）、Google Drive、Salesforce、Zendesk、Asana、QuickBooks 与 BambooHR 九大系统、106 个工具（含模拟时钟 `clock_advance`）以及约 18,600 词、含 127 条跨部门操作规则的公司手册。
- **双轨并发与事件驱动时间轴**：全部 56 个工作日环境（09:00–18:00）并行运行两条轨道。协助轨（Assistance）混合显式 Slack/邮件请求、21 个环境中无通知新增的表格行（27 次静默表格事件）以及既有记录中隐含的到期日；协调轨（Coordination）要求智能体把 3–7 项含上下游依赖的子任务分派给正确同事、在对方爽约或沉默时按时催办（均需 4.9 次催办与 3.4 次精准转递）、并在 18:00 前向 CEO 汇报完整交付。
- **相比既有基准的演化**：相比单任务封闭执行的 TheAgentCompany 与 WorkBench，以及按单项目静态切片评测的 FrontierCowork 或依赖 482 位 LLM 同事对话的 CoworkerBench，ORGWorld 首次在同一确定性事件驱动时钟中联合评测“演进工作量 × 无通知隐式任务 × 双轨并发 × 跨部门同事依赖 × 严格时序与合规违禁约束”（表 1），并经 7 位专家交叉复核确保全部 56 个环境均可解。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测采用覆盖全部九大系统状态的确定性类型化检查，共 2,157 项需求检查（Requirement Checks）与 419 项违禁检查（Violation Checks，含泄露机密、修改 Hold/Dispute 记录、重复建单等），同时把任何未请求记录改动直接判错并校验时序与 18:00 截止线。

- **统一极简循环与默认推理强度**：18 款模型（8 款闭源、10 款开源权重）均在统一的 6 行系统提示与全历史不压缩的极简循环（Minimal Loop）下共享全部 106 个工具，每模型在 56 个环境各运行 1 次（总计 1,008 次运行），各模型采用官方默认推理强度（如 `Claude Fable 5.2 (high)`、`Gemini 4 Carbon (medium)`、`Kimi-K3.1-Pro (max)`）。完整工作日 Pass@1 要求同一运行内协助轨与协调轨全部需求通过、零违禁且零未请求改动。
- **双轨隔离消融与脚手架对照**：表 6 在 10 个环境 × 3 次重复上对比隔离运行与双轨并发，揭示并发主要压低协助轨通过率（均值从 4.2/10 降至 3.1/10）；表 7 在同样 10 环境 × 3 次重复上对比极简循环（含去除无关工具与加入规划工具变体）与 Hermes Agent（开/关工具检索），验证更复杂脚手架或裁剪工具集并未稳定提升工作日完成率。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 3：18 款前沿模型在 56 个双轨并发九小时工作日上的完整工作日 Pass@1（%）、协助轨/协调轨 Pass@1（%）、单项检查通过率（%）、违禁率（%）与单日平均 API 成本（美元）。

| 系统 / 模型 | 完整工作日 Pass@1 (%) | 协助轨 Pass@1 (%) | 协调轨 Pass@1 (%) | 单项检查通过率 (%) | 违禁率 (%) | 成本 (USD) |
|---|---|---|---|---|---|---|
| Claude Fable 5.2 (high) | 69.6 | 73.2 | 96.4 | 98.2 | 7.1 | 7.40 |
| Gemini 4 Carbon (medium) | 55.4 | 67.9 | 76.8 | 95.8 | 8.9 | 5.04 |
| Claude Fable 5.1 (high) | 48.2 | 51.8 | 89.3 | 92.9 | 1.8 | 7.31 |
| Kimi-K3.1-Pro (max) | 48.2 | 51.8 | 87.5 | 93.2 | 10.7 | 3.47 |
| GPT-6.2 Astra (medium) | 23.2 | 32.1 | 75.0 | 89.7 | 10.7 | 1.72 |
| Claude Opus 5.5 (medium) | 19.6 | 23.2 | 91.1 | 88.6 | 10.7 | 2.20 |
| GPT-6 Astra (medium) | 14.3 | 14.3 | 91.1 | 86.3 | 25.0 | 7.61 |
| MiMo-V2.6-Pro (default) | 12.5 | 32.1 | 35.7 | 86.1 | 8.9 | 0.16 |
| Qwen3.8-Max (xhigh) | 10.7 | 21.4 | 46.4 | 85.5 | 19.6 | 3.02 |
| GLM-5.3 (max) | 8.9 | 26.8 | 25.0 | 84.3 | 10.7 | 3.68 |

来源：[Table 3; Tables 4, 5, 6, and 7](https://arxiv.org/html/2612.04464v1)。

- **结果支持的核心结论**：局部检查通过率与完整工作日可靠性之间存在巨大鸿沟——全部 1,008 次运行的单项检查中位数高达 84.9%，但完整工作日中位数仅 9.8%（总体 18.8%）。闭源榜首 `Claude Fable 5.2 (high)` 虽达到 98.2% 单项检查通过率与 96.4% 协调轨通过率，完整工作日仍仅 69.6%（17/56 未通过）；开源榜首 `Kimi-K3.1-Pro (max)` 达 48.2%，其余开源模型均在 12.5% 及以下，且 `GPT-6 Sol (medium)`、`Hy4-preview (high)`、`DeepSeek-V4.1-Flash (high)` 与 `MiniMax-M3 (default)` 完整工作日均为 0.0%。
- **根因诊断与隐式职责瓶颈**：全部 18 款模型的工具调用错误率均低于 3.5%，但 2,472 次失败中 30% 为漏做工作（Missed Work）、19% 为时机错误（Wrong Time）、18% 为方法错误。表 5 显示，无通知表格更新（52.3% 失败率）与既有记录到期日（53.6% 失败率）仅占协助轨检查项的 14.8%，却贡献了 40.8% 的协助轨失败，而显式请求失败率仅 13.2%。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数衡量的是全英文、固定脚本同事协议与模拟时钟下的单日可靠性，不能直接等同于面对开放式人类同事、跨多日连续运营或外部生产 API 故障的企业部署表现。

- **边界与混杂因素**：第一，15 位同事按确定性行为脚本响应，无法在协议外灵活协商或提出反常追问；第二，主榜 56 个环境每模型仅运行 1 次（单次 Pass@1），单环境结果存在抽样方差，且不同模型运行在各自不同的默认推理强度（`medium` / `high` / `xhigh` / `max`）下，推理预算并非等量对齐；第三，完整环境、手册与评测代码尚待公开发布（当前仅公开 2 个示例环境），限制了即时的第三方复现。
- **未覆盖缺口与下一步控制**：下一步需要在公开完整环境后引入匹配推理预算的多重复评测（`pass^k`），将单日边界扩展至多日跨周遗留状态、开放式生成同事协商与外部恶意社会工程攻击，以检验智能体在长程组织协作中的持续一致性。
<!-- EVIDENCE:limitations:END -->
