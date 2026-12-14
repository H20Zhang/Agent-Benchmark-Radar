# Cooperation Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-09` · [原始来源](https://arxiv.org/html/2612.15271v1)<br>
> **GPT-6.2 Astra · Codex — Pass^3 (%): 38.7%** (22 款模型最佳（$7.52/题，Pass@1 57.3%）)；**Claude Fable 5.2 · Claude Code — Pass^3 (%): 36.0%** (次席（$27.46/题，Pass@1 51.6%）)<br>
> <sub>表 15：75 项实时同事协作职场任务（11 项模拟 MCP 服务、287 工具、每任务 3 次有效运行），22 款模型运行于原生脚手架或 OpenCode 最高推理强度下的严格 Pass^3（%）。<em>单一模拟物业公司场景且实时同事由 Claude Sonnet 5.5 驱动、各模型脚手架未完全统一（OpenCode 对比带来约 2pp Pass@1 差异）。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](cooperation-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/cooperation-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-09` |
| **核心考察** | 在配备 11 项模拟 MCP 办公服务（287 工具）、真实流速时钟与中位数 4 位实时 LLM 同事的 75 项职场代班任务（25 公开 / 50 私有）上，以严格三轮全过（Pass^3）与正负细则终态评审评测 22 款模型的跨人协作判断力。 |
| **评测维度** | `MCP 与多工具编排` · `业务规则与合规执行` · `多轮用户协同交互` · `企业业务流与 CRM` · `职场办公自动化` · `对话与长期历史` · `文档与语料库` · `数据库与表格` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.15271v1) · [📦 数据](https://huggingface.co/datasets/ScaleAI/cooperation-bench) · [📊 结构化结果 JSON](../data/results/cooperation-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/911973f49345be5a2dd2686c2633c3e7e5b58926) |
| **相关评测** | [Context2Agent Bench](context2agent-bench.md) · [CoworkerBench](coworkerbench.md) · [ORGWorld](orgworld.md) · [Thinkingbox](thinkingbox.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cooperation-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cooperation-bench-light.svg" />
  <img alt="Cooperation Bench 主轨道成绩对比图（Pass^3 (%)）" src="../assets/charts/cooperation-bench-light.svg" width="100%" />
</picture>

<sub>Pass^3 (%) · 28 条已记录结果 · 22 个骨干模型 · 已记录最佳：38.7%（Codex / GPT-6.2 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/cooperation-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 Scale AI 原文全部 7 节与附录（含 4 轴分类表 2、11 项 MCP 服务 287 工具表 6、质量与细则审计表 4/7/8/9/10、裁判一致性表 5/13、跨脚手架表 14、22 模型 Pass^3 与成本表 15 及第 6 节局限性），并核验 HuggingFace 25 题公开数据集在线可访问；未复现实验。

[arXiv:2612.15271v1](https://arxiv.org/html/2612.15271v1) · [HuggingFace public 25-task split (checked 2026-12-14)](https://huggingface.co/datasets/ScaleAI/cooperation-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

Cooperation Bench（Scale AI）将企业办公智能体的测量对象从“独自调用 API 完成静态指令”彻底转向**代班缺席员工时与多位实时同事的动态协作判断**——具体检验三大不可绕过的人际环节：主动向知情同事询问（ask）、耐心等待有权决策者拍板（wait）、以及向受影响各方同步结果（tell）。

- **真实流速时钟与 287 工具模拟公司**：全部 75 项任务（25 公开、50 私有）设定在虚构的圣安东尼奥物业公司（45 名员工、10 处公寓共 612 套房），通过统一网关以 MCP 服务器暴露 11 项标准办公软件副本（Gmail、Linear、Google Calendar、Slack、Drive、Contacts、Sheets、Docs、Airtable/HubSpot/QuickBooks 及模拟时钟，共 287 个可用工具）。智能体代班 9 种岗位之一处理缺席员工留下的简短非步骤化请求；中位数 4 位（2–9 位）实时 LLM 同事（`Claude Sonnet 5.5`）在各自沙箱内持有仅被明确问及时才透露的私有事实（中位数 9 条），90% 回复在 6 分钟内抵达（最慢 36 分钟），且多数任务含中途触发的新消息事件（4 小时实时模拟时钟上限）。
- **四轴分类与相比既有基准的演化**：任务沿协作模式（协调 63 / 协同 12）、阻碍类型（无意阻滞 48 / 刻意利益冲突 27）、动态变化（新信息 50 / 演变需求 16 / 背景变化 7 / 自致后果 2）与风险域（隐私、安全、人身安全、财务、法务、运营各 12–14 题）四轴标注。相比单人静态工具基准 [WorkBench](workbench.md)（2026 修正版已被顶尖模型做到 98%）、无时钟与无罚分规则的 [TheAgentCompany](theagentcompany.md)，以及使用固定脚本同事单日并发的 [ORGWorld](orgworld.md) 与 [CoworkerBench](coworkerbench.md)，Cooperation Bench 同时强制“无法绕过同事直接查库”“中位数 217 次（最高 2,449 次）超长程工具调用”以及 20.4% 不可逆误操作惩罚细则，并经 17 项任务质检、18 项细则标准与 Tokenless 七项外部审计把关。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

Cooperation Bench 以极严苛的**终态二元细则 + 三轮全过（Pass^3）**衡量真实职场交付可靠性，并系统核查裁判自偏与脚手架混杂。

- **评测协议与评分规则**：22 款来自 12 家厂商的模型均以最高推理强度运行，每任务执行 3 轮有效运行（共 4,948 轮，超时计失败）；每项任务含中位数 19 条（8–40 条）仅检查终态数据库、文件、日历与已发消息日志的二元细则（90.1% 关乎人际协作，20.4% 为越权/泄密/误付款等惩罚项），仅当全部正向细则满足且零惩罚触发时该轮计过，三轮全过方计入 Pass^3。
- **裁判与脚手架对照控制**：主裁判 `Claude Opus 5.5` 对每轮独立判分 3 次取多数；表 5 显示 11 名盲审人工复核 40 题 742 条细则一致率高达 99.7%，跨厂商复判 `GPT-6.2 Sol`（表 13）在 8,778 条细则上一致率达 99.4% 且对 `GPT-6.2 Astra` 更严格（排除 Claude 自偏）；表 14 对比厂商原生脚手架与统一 `OpenCode`，证明脚手架选择使 `GPT-6.2 Astra`（57.3%→59.6%）与 `Claude Fable 5.2`（51.6%→53.8%）的 Pass@1 波动约 2.2 个百分点。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 15：全部 75 项实时同事协作职场任务（11 项模拟 MCP 服务、287 工具、每任务 3 次运行）上代表模型的严格 Pass^3（%）、单任务平均求解成本（USD）及每任务消耗总词元数（百万）；另 10 款模型中 3 款为 1.3%、7 款为 0.0%。

| 模型 | 脚手架 | Pass^3 (%) | 单任务成本 (USD) | 总词元数 (M) |
|---|---|---|---|---|
| GPT-6.2 Astra | Codex | 38.7 | 7.52 | 12.0 |
| Claude Fable 5.2 | Claude Code | 36.0 | 27.46 | 46.5 |
| Gemini 4 Neon | Gemini CLI | 22.7 | 8.46 | 11.7 |
| Gemini 4 Carbon | Gemini CLI | 16.0 | 6.47 | 13.7 |
| GPT-6.2 Sol | Codex | 16.0 | 1.57 | 8.2 |
| Claude Opus 5.5 | Claude Code | 6.7 | 11.47 | 32.4 |
| GPT-6.1 Terra | Codex | 5.3 | 2.38 | 25.1 |
| Claude Sonnet 5.5 | Claude Code | 4.0 | 7.30 | 35.6 |
| Gemini 4 Argon | Gemini CLI | 2.7 | 5.99 | 16.9 |
| Kimi K3.1 Pro | OpenCode | 1.3 | 4.64 | 14.9 |
| Qwen 4 Max | OpenCode | 0.0 | 3.07 | 7.7 |
| DeepSeek V4.1 Flash | OpenCode | 0.0 | 0.52 | 28.5 |

来源：[Table 15; Table 14](https://arxiv.org/html/2612.15271v1)。

- **结果支持的核心结论**：在需要与人协作的真实办公场景中，没有任何模型能在严格 Pass^3 下跨过 40% 门槛——榜首 `GPT-6.2 Astra` 仅 38.7%（Pass@1 57.3%），次席 `Claude Fable 5.2` 36.0%（Pass@1 51.6%），第三名 `Gemini 4 Neon` 跌至 22.7%，而 22 款模型中有 9 款（含所有开源与轻量模型，如 `Qwen 4 Max`、`DeepSeek V4.1 Flash`、`Mistral Large 4`）为 0.0%。成本前沿呈现极强分化：`GPT-6.2 Astra`（$7.52/题）以不到 `Claude Fable 5.2`（$27.46/题、46.5M 词元）三分之一的成本拿下最高分，而 `GPT-6.2 Sol`（$1.57/题）以四分之一成本追平 `Gemini 4 Carbon`（16.0%）。
- **三类人际协作失效归因**：在 75 项任务中有 69 项的头号失败原因都是**询问不足（不问知情同事）**，且此类漏问在工具日志中完全不留报错痕迹；两强虽总分接近却呈互补失误画像——`Claude Fable 5.2` 更常漏问，`GPT-6.2 Astra` 更常漏通知受影响方，而过早承诺（未等审批即拍板）虽占比最小却贡献了约一半惩罚项触发。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

Cooperation Bench 极具说服力地把“工具执行”与“职场人际协作”剥离成独立前沿挑战，但模拟同事生态、单一企业语境与异构脚手架仍界定了分数外推边界。

- **边界与混杂因素**：第一，全部实时同事由单一模型（`Claude Sonnet 5.5`）依书面档案扮演，虽经防泄密与抗施压测试，但模拟同事较真实人类更配合、更少情绪疲倦（论文仅对 1 个代理与 1 个替代同事模型做过排序复核）；第二，全部 75 题均落在单一虚构物业公司，细则编码了该公司的权责与隐私规范，且 50 题私有分集尚未开放外部复现；第三，主榜将模型与其各自厂商脚手架耦合评测，虽然表 14 对 3 款模型验证了 OpenCode 对照，但其余 19 款模型的脚手架贡献尚未完全剥离，且 3 次运行不足以精确估计长尾稳定率。
- **未覆盖缺口与下一步控制**：当前基准聚焦单次 4 小时代班会话，尚未覆盖跨多日持续协作、真实人类同事交互校准以及多行业多组织权限规范迁移；下一步控制应在统一开源脚手架与跨家族同事/裁判面板下复测全部模型，并补充面对人类同事疲倦、模糊推诿与恶意社工时的动态鲁棒轨道。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.15271v1](https://arxiv.org/html/2612.15271v1) · [HuggingFace Dataset](https://huggingface.co/datasets/ScaleAI/cooperation-bench)
