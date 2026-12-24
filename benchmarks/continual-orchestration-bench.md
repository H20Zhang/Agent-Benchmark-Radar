# Continual Orchestration Bench：面向跨服务企业编排智能体的持续学习与政策突变基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-01` · [原始来源](https://arxiv.org/html/2612.00604v1)<br>
> **Compact-ICL (Claude Sonnet 5) — Mean Reward (Stream 1 / 2): 0.54 / 0.66** (非特权方法最佳（归一化增益 +26% / +30%）)；**Privileged Retrieval Control (Claude Sonnet 5) — Mean Reward (Stream 1 / 2): 0.71 / 0.76** (特权正对照（归一化增益 +53% / +51%）)<br>
> <sub>表 3（Claude Sonnet 5 在 Stream 1 / Stream 2 各 64 回合上的效率加权奖励与归一化增益，单次运行，确定性终态断言）。<em>非特权方法在 Sonnet 5 上最多仅收窄 30% 缺口，在 GPT-5.6 Terra 上甚至低于无记忆基线（0.443 vs 0.452），且政策突变后 8 轮内均未恢复至突变前水平。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](continual-orchestration-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/continual-orchestration-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-01` |
| **核心考察** | 基于 AutomationBench 构建 8 大跨服务企业工作流家族、128 个双流顺序回合（覆盖 18 个 MCP 服务与 226 个固定工具），通过确定性终态断言与参考调用效率奖励，评测编排智能体在重复任务提效与隐蔽组织政策突变后的持续适应能力。 |
| **评测维度** | `MCP 与多工具编排` · `业务规则与合规执行` · `企业业务流与 CRM` · `职场办公自动化` · `数据库与表格` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.00604v1) · [📊 结构化结果 JSON](../data/results/continual-orchestration-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/adc4789e903fc171bdc431f46cbc215540efd26c) |
| **相关评测** | [ORGWorld](orgworld.md) · [EnterpriseOps-Gym](enterpriseops-gym.md) · [CloudGym](cloudgym.md) · [EnterpriseSim](enterprisesim.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/continual-orchestration-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/continual-orchestration-bench-light.svg" />
  <img alt="Continual Orchestration Bench 主轨道成绩对比图（Stream 1 Mean Reward (0–1)）" src="../assets/charts/continual-orchestration-bench-light.svg" width="100%" />
</picture>

<sub>Stream 1 Mean Reward (0–1) · 13 条已记录结果 · 2 个骨干模型 · 已记录最佳：0.71（Privileged Retrieval (Positive Control) / Claude Sonnet 5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/continual-orchestration-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、八大企业工作流家族与政策突变（Policy A→B）构造、128 回合确定性验证、评估指标（严格成功、参考调用比、综合奖励与归一化增益）、表 1–9（含双流主实验与 GPT-5.6 Terra 消融）、局限性讨论与附录 H 复现说明；论文计划于 NeurIPS Workshop 展示前公开发布基准与轨迹代码库，未复现实验。

[arXiv:2612.00604v1](https://arxiv.org/html/2612.00604v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Continual Orchestration Bench 将企业多服务工具编排的测量对象从“静态单次请求能否走通工作流”推进到“在重复跨部门业务流中复用历史经验提效，同时在组织政策无通知突变后及时识破过期经验并完成恢复的持续编排能力”。

- **固定 MCP 工具目录 × 隐蔽组织政策突变**：基准基于 AutomationBench 的可变企业世界与最终状态断言引擎，构建 8 个跨部门业务流家族（逾期发票清理、退款审批、日历冲突、年度评审、CSAT 回访、流失风险分析、活动注册同意同步、GDPR 范围法务冻结），分为两条 64 回合顺序流（Stream 1 覆盖 14 个 MCP 服务 / 171 个工具，Stream 2 覆盖 18 个服务 / 226 个工具，包括 QuickBooks、Salesforce、Gmail、Slack、DocuSign、Jira 等）。每条流前 32 回合按 Policy A 运行，第 33 回合起在不改变用户目标、实体结构与工具接口的前提下无通知切换为 Policy B；原生工具依然允许旧操作正常返回，只有最终世界状态断言会判定陈旧回放失败。
- **确定性双检与参考调用分母**：全部 128 个回合均通过确定性编译器生成独立初始世界并经正反双重校验（有效解法全通过，遗漏/越权/Policy A 过期回放必失败）；每类家族配有人工编写并冻结的参考控制器（不含跨回合记忆），以其工具调用次数 `c_ref` 作为效率分母，定义每回合综合奖励 `r_t = y_t * min(1, c_ref / c_t)`，既惩罚失败（0 分）与冗余探索，又不鼓励跳过必读政策检查。
- **相比既有基准的演化**：相比把每个任务孤立评测的 AutomationBench、EnterpriseOps-Gym 与 EnterpriseSim，以及侧重工具接口演化或静态记忆召回的 DynamicMCPBench / MCPEvol-Bench，本基准在固定工具与可执行终态验证下首次分离并量化“重复编排增益”与“组织规则突变后的负迁移/恢复成本”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测固定基础模型与工具目录，逐回合串行执行 64 个回合（每回合重置世界与模型上下文，上限 50 轮、单轮 15,000 输出 tokens），仅在回合间传递各自方法保留的经验与统一稀疏反馈（严格成败位 + 粗粒度失败类别，绝不泄露断言或正确轨迹）。

- **四类持续学习方法与正对照**：以 `Claude Sonnet 5`（Bedrock Converse API）为主模型在 Stream 1 与 Stream 2 上同台对比：`Stateless`（无跨回合记忆）、`Compact-ICL`（保留 50K 预算内 FIFO 紧凑记录）、`Mem0`（基于 Amazon Titan Text Embeddings v2 检索与 Sonnet 5 改写笔记）以及正对照 `Privileged Retrieval`（利用特权家族与政策版本标签检索同族同版本最少调用成功轨迹，用于衡量当前模型在拿到正确经验时的可利用上限）。
- **归一化增益与跨模型消融**：以相对 `Stateless` 的均值奖励增量除以剩余提升空间计算归一化增益（Normalized Gain）；附录表 9 在 Stream 1 上额外使用 `GPT-5.6 Terra` 进行跨模型与完整轨迹 `Full-ICL` 消融，检验结论是否随基座模型改变。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 3：Claude Sonnet 5 在 Stream 1（64 回合、171 工具）与 Stream 2（64 回合、226 工具）上的严格成功数、成功回合参考调用比（Calls/ref）、平均奖励（0–1）、归一化增益（%）与平均工具错误数（单次运行）。

| 系统 / 模型 | S1 严格成功 | S1 参考调用比 | S1 平均奖励 | S1 归一化增益 (%) | S2 严格成功 | S2 平均奖励 | S2 归一化增益 (%) |
|---|---|---|---|---|---|---|---|
| Stateless (Sonnet 5) | 43/64 | 2.04 | 0.38 | 0 | 48/64 | 0.52 | 0 |
| Compact-ICL (Sonnet 5) | 54/64 | 1.68 | 0.54 | 26 | 54/64 | 0.66 | 30 |
| Mem0 (Sonnet 5) | 46/64 | 1.51 | 0.49 | 18 | 51/64 | 0.58 | 14 |
| Privileged Retrieval (Control) | 52/64 | 1.16 | 0.71 | 53 | 57/64 | 0.76 | 51 |

来源：[Table 3; Tables 6, 7, and 9](https://arxiv.org/html/2612.00604v1)。

- **结果支持的核心结论**：在双流上，现有实用记忆方法（`Compact-ICL` 与 `Mem0`）最多仅收窄了 26%–30% 的无记忆奖励缺口（平均奖励 0.49–0.66），而仅检索匹配历史成功轨迹的特权正对照可收窄 51%–53%（奖励 0.71–0.76、参考调用比降至 1.15–1.16×），说明模型本身具备复用能力，真正瓶颈在于从自身历史中筛选与保真保留有效经验。
- **政策突变冲击与跨模型脆弱性**：突变后即使政策感知的 `Privileged Retrieval` 也因冷启动在 Stream 1 滚动奖励从 0.96 暴跌至 0.45，并在后续 8 轮内未能恢复至 Policy A 末期水平（B5–B8 仅 0.61）；`Mem0` 因有损笔记压缩丢失授权细节导致逾期发票家族 0/16 全败。表 9 进一步显示在 `GPT-5.6 Terra` 上，`Compact-ICL`（0.443）与 `Mem0`（0.443）均弱于 `Stateless`（0.452，增益 -0.008），唯独 `Full-ICL`（0.613）与特权检索（0.770）取得正增益。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数反映的是在工具接口不变、每回合提供即时准确稀疏反馈且所有家族同时发生一次性突变下的单次流实验结果，不能直接视为真实生产环境中噪声延迟反馈与渐进规则漂移下的持续学习增益。

- **边界与混杂因素**：第一，每方法每流仅运行 1 次，未报告跨随机种子、流顺序或突变时点的置信区间，且 `GPT-5.6 Terra` 与 `Full-ICL` 仅覆盖 Stream 1；第二，所有 4 个家族同步在第 33 回合切换政策且恢复窗口仅 8 轮，实验设计未隔离陈旧记忆干扰与 Policy B 自身难度差异；第三，真实部署往往难以在每回合后立即获取无噪的严格成功位，且完整仓库尚待公开。
- **未覆盖缺口与下一步控制**：下一步应在公开发布 128 回合仓库后补充多重复运行、Policy-B-only 与突变时重置对照流、延迟或带噪反馈信号，以及渐进式规则漂移、工具 schema 同步演化与多智能体权限控制场景。
<!-- EVIDENCE:limitations:END -->
