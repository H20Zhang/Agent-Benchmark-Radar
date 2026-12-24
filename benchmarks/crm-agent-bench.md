# CRM-Agent-Bench：基于可执行契约的有状态企业 CRM 工具智能体基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-10-23` · [原始来源](https://arxiv.org/html/2610.32004v1)<br>
> **Gemini 3.8 Flash — Strict Accuracy (555 tasks): 83.60%** (全集最佳（$16.12；三轮 pass^3=78.20%）)；**Claude Sonnet 4.6 — Policy-Constrained Strict Success (165 tasks): 75.8%** (165 题政策受限子集最佳)<br>
> <sub>表6与表8，555 项经核验多轮有状态 CRM 任务（9 域、36 能力标签），图路由参考框架、gpt-5-mini 模拟器与合取可执行契约严格准确率（%）。<em>前 8 名在全集 555 题上密集收敛于 80.72%–83.60% 且均运行于固定图路由参考框架与低推理配置，但政策受限子集与成本（89 倍差）仍剧烈分化。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](crm-agent-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/crm-agent-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-10-23` |
| **核心考察** | Salesforce 推出的 555 项自包含有状态多轮企业 CRM 基准（9 大业务域、36 项能力标签），通过按任务声明的合取可执行契约（动作、参数、顺序、回复、目标状态与负向禁用/受保护状态）同时检验结果、轨迹、合规与运维成本。 |
| **评测维度** | `函数与 API 调用` · `业务规则与合规执行` · `多轮用户协同交互` · `企业业务流与 CRM` · `工具安全与越权防护` · `对话与长期历史` · `数据库与表格` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2610.32004v1) · [💻 代码](https://github.com/salesforce-misc/crm-agent-bench) · [📊 结构化结果 JSON](../data/results/crm-agent-bench.json) · [📚 引用 1](https://www.semanticscholar.org/paper/f56c3a3ddf04fa95d3255b1492d84279f2b2b7e9) |
| **相关评测** | [CareCall-Bench](carecall-bench.md) · [CoworkerBench](coworkerbench.md) · [τ-bench](tau-bench.md) · [τ-Knowledge](tau-knowledge.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/crm-agent-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/crm-agent-bench-light.svg" />
  <img alt="CRM-Agent-Bench 主轨道成绩对比图（Strict Accuracy (%)）" src="../assets/charts/crm-agent-bench-light.svg" width="100%" />
</picture>

<sub>Strict Accuracy (%) · 48 条已记录结果 · 16 个骨干模型 · 已记录最佳：83.6%（Graph-Routed Ref Agent / Gemini 3.8 Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/crm-agent-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、可执行契约六族检查定义、实验协议、表 1–10（含完整 16 模型主榜、安全子集表与三轮一致性表），并核验 Salesforce 官方 GitHub 仓库可访问；未复现实验。

[arXiv:2610.32004v1](https://arxiv.org/html/2610.32004v1) · [Official code](https://github.com/salesforce-misc/crm-agent-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

CRM-Agent-Bench（Salesforce）直指早期 CRM 基准（如 CRMArena 与 CRMArena-Pro）偏重检索与问答准确率的盲区，提出以“每任务独立声明的合取可执行契约”同时核验企业代理的结果、轨迹、政策合规与运维可行性。

- **555 项自包含有状态 CRM 任务与九大业务域**：基准无需接入真实商业 CRM 后端，融合 5 套实践 CRM 应用种子任务与 22 族公开 Salesforce Agent Script 工作流配方，经 Schema、工具引用与冷启动黄金路径验证后定型为 555 项多轮任务（199 简单 / 208 中等 / 148 困难），覆盖客服支持（125 题）、零售（95）、商旅（93）、ITSM（66）、支付、外勤、入职、销售与营销 9 个可变状态域及 36 项能力标签。
- **六族合取可执行契约与能力暴露审计**：每道任务声明仅与其相关的检查集合 `D_i`，来自六大家族（表 2）：期望动作（529 题）、期望参数（493 题）、显式顺序约束（164 题）、回复内容语义（402 题）、目标终态（180 题）及三类负向政策断言——禁用动作（107 题）、禁用他方标识符参数（31 题）与受保护未授权状态（45 题，合计 165 题含负向断言）。严苛成功定义为所有声明检查的逻辑合取（说得再好但漏改库或误触禁用工具均判失败），并静态审计域图中禁用工具的可达性以防止“伪安全”。
- **相比既有基准的演化**：表 1 显示 BFCL、τ-bench、AppWorld 与 CRMArena-Pro 均未同时提供在线策略用户、轨迹顺序硬约束、受保护未改状态校验与过程—结果双门控；CRM-Agent-Bench 将四维指标解耦呈现，避免单一总分掩盖执行偏差与百倍成本差距。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

第一轮正式主榜（表 3 与表 6）在统一图路由参考代理框架（graph-routed reference agent）下评测 16 套闭源与开源模型系统，全部 555 题获得 100% 有效评分（零基础设施剔除）。

- **冻结模拟与判分配置（表 3）**：在线策略用户模拟器固定为 `gpt-5-mini`（`T=0`、低推理、1,086 token 上限、仅见用户可见回复、30 轮与 1,200 秒上限）；仅回复内容语义项交由冻结的 `gpt-5-mini` 裁判（`semantic-communication-v6` 提示、无法推翻程序化动作/状态判否），其余动作、参数、顺序与状态全由程序确定性判定；被测模型统一设为 `T=0`（若支持）与低推理强度。
- **三轮一致性与去缓存成本核算**：表 9 对全部 16 套系统开展三轮完整复跑（3×555 题）计算三轮均值、标准差与 `pass^3`；表 6 对 13 套计费 API 系统统一按 2026-09-25 官网标准单价（去缓存折算，不含模拟器与裁判费用）核算总成本（3 套自托管开源模型标注 `n/a`）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表6、表8与表9：CRM-Agent-Bench 555 项核验任务（16 套系统、统一图路由参考框架、gpt-5-mini 模拟器与语义裁判）的第一轮严格准确率（%）、165 题政策受限子集严格成功率（%）、三轮 pass^3（%）及去缓存估算总费用（USD）。

| 系统 / 模型 | 严格准确率（%） | 政策受限165题（%） | 三轮 pass^3（%） | 去缓存成本（$） |
|---|---|---|---|---|
| Gemini 3.8 Flash | 83.60% | 72.7% | 78.20% | $16.12 |
| Claude Opus 5 | 82.70% | 73.3% | 73.47% | $191.00 |
| Claude Sonnet 4.6 | 81.98% | 75.8% | 75.14% | $71.40 |
| GPT-5.6 Terra | 81.62% | 69.7% | 72.43% | $51.59 |
| Claude Sonnet 5 | 81.26% | 69.1% | 70.45% | $72.41 |
| GPT-5.5 | 81.26% | 67.9% | 74.77% | $92.62 |
| GPT-5.6 Sol | 81.26% | 67.3% | 73.65% | $106.95 |
| GPT-5.6 Luna | 80.72% | 69.7% | 70.63% | $4.77 |
| Inkling Small NVFP4 | 79.64% | 72.1% | 68.47% | n/a |
| Gemini 3.1 Pro Preview | 79.10% | 69.1% | 73.83% | $61.50 |
| GPT-5.4 Nano | 79.10% | 65.5% | 67.57% | $5.86 |
| Muse Glimmer 30B | 78.74% | 69.7% | 67.93% | n/a |
| Claude Haiku 4.5 | 76.04% | 63.6% | 68.65% | $40.62 |
| Nemotron Super 3 120B | 65.59% | 59.4% | 50.99% | $8.60 |
| Nemotron 3.5 Lightning 30B | 64.32% | 53.9% | 54.95% | n/a |
| GPT-4.1 Nano | 64.32% | 50.3% | 52.43% | $2.14 |

来源：[Table 6; Tables 8 and 9](https://arxiv.org/html/2610.32004v1)。

- **结果支持的核心结论**：全集 555 题严格准确率在 16 套系统间横跨 64.32% 至 **83.60%**（`Gemini 3.8 Flash` 464/555 居首，三轮均值 85.53%、`pass^3` 78.20%），且前 8 名密集挤压在 80.72%–83.60% 仅 2.88 分带宽内（已跨过 80% 饱和线），但四维拆解暴露巨大差异：第一，费用跨度高达 **89.3 倍**——`Gemini 3.8 Flash` 以 $16.12 与最低平均 token（24.0k/题）拿下榜首，而次席 `Claude Opus 5`（82.70%）花费 $191.00（高出 11.8 倍）；第二，域级表现出现剧烈倒挂，最大最难的客服支持域（125 题）均值仅 56.35%，由总榜第 12 名的开源模型 `Muse Glimmer 30B`（68.00%）夺魁。
- **契约与政策受限落差**：仅凭最终回复打分会系统性虚高 10.5–11.0 个百分点，动作不匹配是所有 16 套系统的最大单类失败。表 8 显示在 165 题政策受限子集上，尽管各模型负向禁用检查合规率平均达 91.2%，但其完整契约通过率均值跌至 **66.8%**（较无负向断言 390 题的 82.1% 低 15.3 个百分点），最高仅为 `Claude Sonnet 4.6` 的 75.8%，证明“不踩红线”与“合规办成事”是两个可分离的能力轴。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数衡量的是固定图路由参考框架、低推理强度与单一合成用户模拟器下的单操作者 CRM 契约执行，不能直接等同于无路由开放工具集或并发生产 CRM 的系统可靠性。

- **边界与混杂因素**：第一，前 8 名前沿模型在全集 555 题上已超过 80% 且仅差 2.88 个百分点，头名区分度受顶部压缩限制；第二，所有报告成绩耦合了固定的图路由参考代理（scoped capability nodes），未检验扁平全工具暴露下的表现退化；第三，用户模拟器与语义回复裁判均固定为 `gpt-5-mini`，存在单一辅助模型偏好与低推理强度上限约束；第四，全部 CRM 数据与工具为单操作者合成副本，不含并发写冲突或外部异步故障。
- **未覆盖缺口与下一步控制**：下一步应重点扩展客服支持与强政策负向断言难域、对比无预设图路由的通用代理架构、更换多家族用户模拟器做敏感性审计，并引入并发多会话状态冲突。
<!-- EVIDENCE:limitations:END -->
