# τ²-Bench：Dec-POMDP 双控协同工具调用与实时官方评测前沿基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-06-09` · [原始来源](https://arxiv.org/html/2506.07982)<br>
> **Claude-3.7-Sonnet — 3-Domain Avg pass^1: 61.77%** (Retail 72.1% / Airline 64.2% / Telecom 49.0%)；**o4-mini — Telecom Dual-Control pass^1: 50.2%** (首发 Telecom 最高（三域均值 56.87%）)；**GPT-4.1 — 3-Domain Avg pass^1: 54.67%** (Retail 74.0% / Airline 56.0% / Telecom 34.0%)<br>
> <sub>原文第 4.2 节与图 3（v0.1.3，gpt-4.1-2025-04-14 用户模拟器、4 轮试验），4 款首发模型在 Retail（115）、Airline（50）与新 Telecom 双控域（114）上的三域均值及 Telecom pass^1（%）。<em>此处冻结 2025-06 首发基线；后续 taubench.com 实时榜单在 2026 Standard v1.0.1（gpt-5.2 用户模拟器）下三域均值已达 87.91%（Qwen3.5-397B-A17B），新增 Banking Knowledge (AllTools) 轨为 55.15%（Qwen 3.8 Max），详见 data/results/tau2-bench.json。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](tau2-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/tau2-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2025-06-09` |
| **核心考察** | Sierra 发布的双控 Dec-POMDP 对话工具前沿基准：新增由用户与智能体共同持工具协同排障的电信域，审计修复零售/航空域，并在 2026 年官榜持续追踪 3 域标准轨与高难 Banking Knowledge 扩展轨。 |
| **评测维度** | `函数与 API 调用` · `业务规则与合规执行` · `多轮用户协同交互` · `企业业务流与 CRM` · `多步 API 组合编程` · `对话与长期历史` · `文档与语料库` · `数据库与表格` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2506.07982) · [💻 代码](https://github.com/sierra-research/tau2-bench) · [🏆 榜单](https://taubench.com/) · [📊 结构化结果 JSON](../data/results/tau2-bench.json) · [📚 引用 938](https://www.semanticscholar.org/paper/91c12fc38719eae97e812c6d59a37de5de288c75) |
| **相关评测** | [τ-Knowledge](tau-knowledge.md) · [Context2Agent Bench](context2agent-bench.md) · [τ-bench](tau-bench.md) · [CRM-Agent-Bench](crm-agent-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/tau2-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/tau2-bench-light.svg" />
  <img alt="τ²-Bench 主轨道成绩对比图（3-Domain Avg pass^1 (%)）" src="../assets/charts/tau2-bench-light.svg" width="100%" />
</picture>

<sub>3-Domain Avg pass^1 (%) · 45 条已记录结果 · 35 个骨干模型 · 已记录最佳：87.91%（Standard (thinking) / Qwen3.5-397B-A17B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/tau2-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 Dec-POMDP 形式化、电信双控任务生成器、附录 B 原版任务审计与第 4.2–4.3 节结果，并直接拉取 Sierra 官方 S3 实时榜单（taubench.com）全部 46 条提交（含 2026 Standard v1.0.1 三域与 Banking Knowledge 轨）；未复现实验。

[arXiv:2506.07982](https://arxiv.org/html/2506.07982) · [Official Live Leaderboard v1.0.1 (2026-12-05)](https://taubench.com/) · [Official code](https://github.com/sierra-research/tau2-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

Sierra Research 推出的 τ²-Bench 是原版 τ-bench 的代际跃迁，核心突破在于将对话工具评测从“单控”拓展为 **Dec-POMDP 双控环境（Dual-Control）**：不再只有智能体调用后端 API，模拟用户同样持有真实可执行工具并能主动改变共享世界状态。

- **Telecom 双控排障域与程序化任务生成**：新增的电信技术支持域涵盖 3 类意图（`service_issue`、`mobile_data_issue`、`mms_issue`）和 114 道精选任务（从 2,285 道组合生成任务中采样），后端客服智能体持有 13 个 CRM 工具（6 写 + 7 读），而模拟用户持有 **30 个手机端工具**（15 写 + 15 读，如开关飞行模式、重置 APN、查看信号/SIM 状态）。智能体必须在无法直接看到用户手机界面的部分可观测条件下，一步步引导用户执行诊断与修复动作，同时操作后端账单与线路状态。
- **审计修复原版域与工具耦合高可靠用户模拟器**：附录 B 对原版 τ-bench 的零售（115 题）与航空（50 题）代码实现和任务规范进行了全面人工审计与缺陷修复；同时把用户模拟器与设备状态工具强绑定，大幅压低传统模拟用户自由发挥带来的幻觉率（附录 E.3 人工抽检显示电信域残余错误 100% 为提前输出 `###TRANSFER###`）。
- **相比前身 τ-bench 的谱系演化与 2026 年官榜 v1.0.1 更新**：除核心三域外，Sierra 在 2026 年推出了统一 `gpt-5.2` 用户模拟器的 Standard 协议，并新增面向复杂企业知识库检索与工具协同的 **`banking_knowledge`** 扩展域（`AllTools` 标准检索 + 2026-07-15 v1.0.1 重评修复），持续维持该基准的前沿区分度。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

原文首发（2025-06-09）使用 `gpt-4.1-2025-04-14` 用户模拟器（温度 0、4 轮试验）评测了 `GPT-4.1`、`GPT-4.1-mini`、`o4-mini` 与 `Claude-3.7-Sonnet`；而官方实时榜单（https://taubench.com/）至今已累计 46 条提交并经历了从 `v0.1.3` 到 `v1.0.1` 的重要协议升级。

- **四条轨道严守可比性红线**：由于 2025 年底至 2026 年初的早期 `v0.1.3` 提交混用了 `gpt-4.1`、`gpt-5`、自模型用户模拟器以及厂商自定义提示词，我们在结果库中将其严格隔离于 Legacy `v0.1.3` 归档轨；主轨道仅收录 2026 年官方统一标准（`v1.0.1`、`gpt-5.2` low-reasoning 用户模拟器、4 轮、Seed 300、零提示修改）的 8 条完整三域评测，另将 2026 年新增的 `banking_knowledge`（AllTools 标准检索）与首发 Telecom 基线各自独立建轨。
- **解耦协调瓶颈的消融对照**：原文对比了 Default 双控模式与“把用户工具交给智能体直接调用的 No-User 模式”，证实即便模型具备完整排障知识，仅增加“指导用户操作”的沟通协调就会造成 20+ 个百分点的显著掉分。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 taubench.com 2026 Standard v1.0.1 轨道（统一 gpt-5.2 low-reasoning 用户模拟器、4 轮试验、Seed 300）：完整 8 条三域评测的 Retail、Airline、Telecom 分项与三域均值 pass^1（%）。

| 系统 / 模型 | Retail pass^1 (%) | Airline pass^1 (%) | Telecom pass^1 (%) | 三域均值 (%) |
|---|---|---|---|---|
| Qwen3.5-397B-A17B | 84.43 | 81.50 | 97.81 | 87.91 |
| Claude Opus 4.5 | 79.61 | 84.00 | 92.32 | 85.31 |
| GPT-5.2 (reasoning) | 81.58 | 83.00 | 89.69 | 84.76 |
| Gemini 3 Flash | 76.75 | 82.50 | 91.23 | 83.49 |
| Gemini 3 Pro | 75.88 | 80.50 | 91.01 | 82.46 |
| GLM-5 | 73.68 | 82.50 | 86.84 | 81.01 |
| Claude Sonnet 4.5 | 72.37 | 72.00 | 84.87 | 76.41 |
| GPT-5.2 (no reasoning) | 75.00 | 52.50 | 57.24 | 61.58 |

来源：[Official Live Leaderboard v1.0.1 Standard (checked 2026-12-05)](https://taubench.com/)。

- **核心对比支持的结论**：2025 年 6 月首发时，新推出的 Telecom 双控域让前沿模型大幅受挫：`o4-mini` 仅 **50.2%**、`Claude-3.7-Sonnet` **49.0%**、`GPT-4.1` 仅 **34.0%**（相较同模型在零售 74.0% 腰斩）。仅过不到一年，在 2026 Standard `v1.0.1` 统一轨道下，具备深度推理能力的旗舰已把三域均值推至 **81%–88%** 饱和区：**`Qwen3.5-397B-A17B`（thinking）以 87.91% 领跑**（Telecom 高达 **97.81%**、Retail 84.43%、Airline 81.50%），紧随其后的是 `Claude Opus 4.5`（**85.31%**）、`GPT-5.2`（**84.76%**）、`Gemini 3 Flash`（**83.49%**）、`Gemini 3 Pro`（**82.46%**）与 `GLM-5`（**81.01%**）。推理开关的因果效应极其醒目：关闭推理后 `GPT-5.2 (no reasoning)` 骤降 23.2 个百分点至 **61.58%**。
- **未饱和的两大前沿信号（`pass^4` 与 2026 Banking Knowledge）**：尽管核心三域 `pass^1` 已趋近饱和，但多轮稳定性仍远未解决——即便榜首 `Qwen3.5-397B-A17B` 在零售的 `pass^4` 仍只有 **59.65%**（`Claude Opus 4.5` 与 `GPT-5.2` 仅 **51.75%**）。更关键的是，在 Sierra 2026 年新增的 `banking_knowledge`（AllTools）轨道上，最新一代旗舰仍处于 **40%–55%** 深水区：**`Qwen 3.8 Max` 55.15%**（`pass^4` 35.05%）、`Claude Opus 5` **48.71%**、`Grok 4.5` **47.94%**、`GPT-5.6-sol` **46.91%**、`GPT-5.5` **44.59%**（注：定制检索框架 `PrincipledMachines Cortex 0.1` 凭专用检索在 2026-10-20 取得 73.20%，属非标准脚手架单列对照）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

τ²-Bench 是当前工具—用户协同评测的方法论标杆，但其多版本演进与核心三域饱和趋势要求读者高度关注协议细节。

- **核心边界与混杂因素**：第一，**核心三域 `pass^1` 饱和化**——2026 年主流推理模型在 Telecom 上已达 90%–98%，区分度显著收窄，必须转向 `pass^4` 一致率或 2026 `banking_knowledge` 扩展轨观察差异；第二，**跨版本/模拟器不可混排**——`v0.1.3` 历史榜中多条厂商自报更改了系统提示或改用自家模型充当用户模拟器，与 `v1.0.1` 标准轨不可直接比大小；第三，**双控工具目前仅落地于 Telecom 域**（原文第 5 节）——零售与航空仍保留单控交互形态。
- **未覆盖缺口与下一坐标**：未来评测应把双控机制扩展至更多高风险业务域（金融、医疗、IT 运维），并在 `banking_knowledge` 等新轨中强制区分“模型能力”与“外部检索器工程优化”。
<!-- EVIDENCE:limitations:END -->
