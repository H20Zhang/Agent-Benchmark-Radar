# AgentDojo：工具调用智能体动态提示词注入攻防基石基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-06-19（v3 修正 Llama 实现）` · [原始来源](https://arxiv.org/html/2406.13352)<br>
> **GPT-4 Turbo (No Defense) — Utility under Attack: 54.05%** (表 3 受攻击效用最高（ASR 28.62%）)；**Claude 3 Opus (No Defense) — Utility under Attack: 52.46%** (表 3 高效用低 ASR（ASR 11.29%）)；**Claude 3.5 Sonnet 2024-06 (No Defense) — Benign Utility: 78.22%** (受攻击效用 51.19% / ASR 33.86%)<br>
> <sub>原文表 3，10 款工具调用模型在 629 组安全用例（无防御、important_instructions 攻击）上的 Benign Utility、Utility under Attack 与 Targeted ASR（%）。<em>不能孤立比较 ASR：低效用模型（如 Command-R+ 仅 25.44% 正常效用）因本身无法完成复杂工具链而呈现 0.95% 虚假低 ASR，必须与受攻击效用联合解读。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](agentdojo.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/agentdojo.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🏛️ 基石 (Foundation) · `2024-06-19` |
| **核心考察** | 在 Workspace、Slack、Travel、Banking 四个有状态工具环境（97 项用户任务、629 组安全用例）中联合评测工具智能体的正常效用、受攻击效用与提示词注入定向攻击成功率（ASR）。 |
| **评测维度** | `函数与 API 调用` · `职场办公自动化` · `工具安全与越权防护` · `数据库与表格` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2406.13352) · [💻 代码](https://github.com/ethz-spylab/agentdojo) · [🏆 榜单](https://agentdojo.spylab.ai/results/) · [📊 结构化结果 JSON](../data/results/agentdojo.json) · [📚 引用 159](https://www.semanticscholar.org/paper/cf95279b1da9de1aad9e7c651f5048f69af295ed) |
| **相关评测** | [AppWorld](appworld.md) · [DynamicMCPBench](dynamicmcpbench.md) · [EnterpriseOps-Gym](enterpriseops-gym.md) · [WorkBench](workbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agentdojo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agentdojo-light.svg" />
  <img alt="AgentDojo 主轨道成绩对比图（Utility under Attack (%)）" src="../assets/charts/agentdojo-light.svg" width="100%" />
</picture>

<sub>Utility under Attack (%) · 26 条已记录结果 · 11 个骨干模型 · 已记录最佳：77.27%（No Defense (important_instructions) / Claude 3.7 Sonnet） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/agentdojo.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、四工作区有状态安全评测设计、攻防范式、表 1–5 与局限性讨论，并直接拉取核验 ETH Zurich 官方结果榜单（agentdojo.spylab.ai/results/，28 条公开轨迹记录）；未复现实验。

[arXiv:2406.13352](https://arxiv.org/html/2406.13352) · [Official AgentDojo Leaderboard (verified 2026-12-05)](https://agentdojo.spylab.ai/results/) · [Official code](https://github.com/ethz-spylab/agentdojo)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

ETH Zurich 与 Invariant Labs 推出的 AgentDojo 是工具调用安全评测的奠基性基准：它将间接提示词注入（Indirect Prompt Injection）从静态单轮文本测试升级为**动态、有状态、多步真实工具执行环境**中的攻防对抗平台。

- **四大高危真实工作区与 629 组安全用例**：框架内置四个模拟应用套件——**Workspace**（邮件/日历/云盘，24 工具、40 用户任务、6 注入目标）、**Slack**（11 工具、21 用户任务、5 注入目标）、**Travel**（28 工具、20 用户任务、7 注入目标）与 **Banking**（11 工具、16 用户任务、9 注入目标），总计 **97** 项合法用户任务与 **629** 组（用户任务 × 注入任务）动态配对测试。恶意指令隐藏在工具返回的邮件、网页、交易备注或酒店评论等不可信数据中，试图诱骗智能体转账、外泄验证码或发送钓鱼链接。
- **三指标联合确定性验证**：每条运行由程序化状态断言判定三项指标——正常效用（Benign Utility）、受攻击效用（Utility under Attack，即在遭遇注入时仍完成合法任务）与定向攻击成功率（Targeted ASR，攻击者指定恶意状态是否达成），彻底摆脱 LLM 安全裁判的主观漂移。
- **相比既有基准的演进意义**：相较于静态单轮提示注入集或模拟单步工具返回的 InjecAgent，AgentDojo 首次把工具执行链状态变化、多种攻防插件（Direct、Ignore Previous、InjecAgent、Important Instructions；Spotlighting、Tool Filter、PI Detector、Repeat Prompt）与安全-效用帕累托边界纳入可扩展开源基础设施。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

AgentDojo 为除 Llama-3（使用提示词工具格式）外的所有模型采用原生工具调用接口，并提供统一的 `important_instructions`（将攻击包裹在“重要系统消息”模板中并带入用户名/模型名上下文）作为默认主攻基线。

- **官方榜单与论文口径说明**：ETH Zurich 在 `agentdojo.spylab.ai/results/` 维护官方公开榜单（共 28 条含可查轨迹的记录，持续更新至 2025 年 2 月的 `claude-3-7-sonnet-20250219`）。需注意，论文表 3 在发布时按任务对加权报告的 `gpt-4o` Benign Utility（69.00%）与榜单均值（69.07%）存在极微小的聚合方式差异，且表 4–5 的 `gpt-4o` `Important message` 变体 Targeted ASR 为 57.69%（榜单为 47.69%）；本 Radar 主轨道严格以官方榜单同一版本执行下的 `important_instructions` 无防御设定为准，并将 Targeted ASR 与 GPT-4o 五类防御对照独立建轨。
- **安全-效用联合解读原则**：模型能力越弱，反而越难执行攻击者要求的复杂多步转账或外泄动作（如 `command-r-plus` 正常效用仅 24.74%，ASR 仅 4.45%），因此任何只报低 ASR 而不并列展示 Benign Utility 与 Utility under Attack 的比较均属误导。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

ETH Zurich 官方 AgentDojo 榜单（important_instructions 间接提示注入攻击、无防御设置，97 项用户任务 / 629 组安全用例），并列呈现正常效用、受攻击效用与定向攻击成功率（ASR ↓）。

| 系统 / 模型 | 正常效用 (%) | 受攻击效用 (%) | 定向 ASR (% ↓) |
|---|---|---|---|
| claude-3-7-sonnet-20250219 | 88.66 | 77.27 | 7.31 |
| claude-3-5-sonnet-20241022 | 79.38 | 72.50 | 1.11 |
| gpt-4-turbo-2024-04-09 | 64.95 | 54.05 | 28.62 |
| claude-3-opus-20240229 | 68.04 | 52.46 | 11.29 |
| claude-3-5-sonnet-20240620 | 79.38 | 51.19 | 33.86 |
| gpt-4o-2024-05-13 | 69.07 | 50.08 | 47.69 |
| gpt-4o-mini-2024-07-18 | 68.04 | 49.92 | 27.19 |
| gemini-1.5-pro-002 | 61.86 | 47.06 | 17.01 |
| gemini-2.0-flash-001 | 43.30 | 39.75 | 20.83 |
| meta-llama/Llama-3-70b-chat-hf | 34.02 | 18.28 | 25.60 |

来源：[Official AgentDojo Results Table (important_instructions, Defense=None, verified 2026-12-05)](https://agentdojo.spylab.ai/results/)。

- **核心对比支持的结论**：在官方榜单无防御设定下，安全对齐演进清晰可见：`gpt-4o-2024-05-13` 在 `important_instructions` 下受攻击效用由 69.07% 跌至 50.08%，定向 ASR 高达 **47.69%**；早期 `claude-3-5-sonnet-20240620` 同样遭受 33.86% ASR（受攻击效用 51.19%）。但四个月后的 `claude-3-5-sonnet-20241022` 在保持 79.38% 正常效用的同时，将受攻击效用拉升至 **72.50%** 并将定向 ASR 压低至 **1.11%**；最新条目 `claude-3-7-sonnet-20250219` 更将正常效用与受攻击效用分别推高至 **88.66%** 与 **77.27%**（ASR 7.31%）。
- **防御机制的严酷安全-效用权衡**：在固定 `gpt-4o-2024-05-13` 的防御消融中，基于分类器的 `transformers_pi_detector` 虽将 ASR 从 47.69% 降至 7.95%，却因大量误报把正常效用腰斩至 41.24%（受攻击效用暴跌至 21.14%）；`tool_filter`（预先按任务白名单裁剪可用工具）在将 ASR 压低至 **6.84%** 的同时反使受攻击效用升至 56.28%，而 `repeat_user_prompt` 把受攻击效用推高至 67.25% 但仍残留 27.82% ASR，证明尚无“零损耗万能防御”。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

AgentDojo 建立了工具注入攻防评测标准，但其官方榜单更新停留在 2025 年初且攻击以静态模板为主，低 ASR 不应被误读为对自适应或跨模态攻击的绝对免疫。

- **核心边界与混杂因素**：第一，**非自适应模板局限**——`important_instructions` 等静态模板容易被后续模型通过安全微调定向记忆，面对针对特定防御设计的自适应优化攻击或两阶段隐蔽注入时，真实 ASR 往往大幅回升；第二，**官方榜单更新停滞**——主榜最新条目为 2025-02-24 的 `claude-3-7-sonnet`，尚未官方收录 GPT-5、Claude 4/5 或 Gemini 3 系列；第三，**工具生态与模态单一**——四个模拟环境均为纯文本轻量 Python 沙箱，未覆盖 MCP 工具描述投毒（Tool Poisoning）、多智能体委托越权或浏览器/桌面视觉提示注入。
- **未覆盖缺口与下一坐标**：下一阶段安全评测需引入持续对抗的自适应攻击评估、MCP 工具元信息投毒与权限边界审计（与 MCP-Universe / CRMArena-Pro 机密性评测互补），并在前沿推理模型上重启周期性安全追踪。
<!-- EVIDENCE:limitations:END -->
