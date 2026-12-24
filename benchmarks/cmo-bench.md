# CMO-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-14（v3：2026-12-16）` · [原始来源](https://arxiv.org/html/2612.22656v3)<br>
> **Gemini-4-Carbon (Antigravity) — Overall Judgment Score (0-1): 0.2257** (13 套系统第一（6 域中 4 域夺冠，全集成本 $552，专家 Oracle 0.9913）)；**Qwen4-Max (Pi) — Overall Judgment Score (0-1): 0.1792** (开源/低成本代表（全集仅 $69，次于 Gemini-4-Neon 0.1959 与 Claude-Opus-5.5 0.1892）)<br>
> <sub>表 4 与表 8：13 套模型与宿主组合在 CMO-Bench 160 项营销全周期任务（离线 Harbor 容器、3,352 条二值细则）上的总体商业判断得分（0–1，越高越好）。<em>13 套系统绑定 4 套不同代理宿主（未做同宿主全因子对照），且 3,352 条细则由单一 DeepSeek-V4.1-flash 裁判判定。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](cmo-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/cmo-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-12-14` |
| **核心考察** | 覆盖营销活动投前/投中/投后全生命周期的 160 项从业者实务任务（6 大域、18 场景、2,106 份脱敏多格式文件、3,352 条二值细则、离线 Harbor 容器），揭示 13 套前沿代理交付通过率达 99.4% 但商业判断得分仅 0.1272–0.2257（专家 Oracle 0.9913）。 |
| **评测维度** | `企业业务流与 CRM` · `职场办公自动化` · `文档与语料库` · `代码与研究仓库` · `多源与异构数据` · `回答质量` · `执行成功` · `效率与成本` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.22656v3) · [💻 代码](https://github.com/Noumena-Marketing-AI/noumena-evaluation) · [📦 数据](https://huggingface.co/datasets/Noumena-AI/CMO-Bench) · [📊 结构化结果 JSON](../data/results/cmo-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/eb4c27c4ce87bcaf77f7215c1c68f3ce562bf638) |
| **相关评测** | [FrontierCowork](frontiercowork.md) · [Context2Agent Bench](context2agent-bench.md) · [TheAgentCompany](theagentcompany.md) · [CoworkerBench](coworkerbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cmo-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cmo-bench-light.svg" />
  <img alt="CMO-Bench 主轨道成绩对比图（Overall Judgment Score (0-1)）" src="../assets/charts/cmo-bench-light.svg" width="100%" />
</picture>

<sub>Overall Judgment Score (0-1) · 13 条已记录结果 · 13 个骨干模型 · 已记录最佳：0.2257（Antigravity v1.5.15 / Gemini 4 Carbon） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/cmo-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 Noumena AI、南京航空航天大学、上海交通大学、清华大学与香港科技大学团队原文（v3）全部 7 节与全部实验表格（含 6 大营销职能域与 18 个全周期场景表 2/表 5、4 套离线智能体宿主与 13 套系统实验配置表 3、160 任务总体与 6 域主榜单表 4、API 成本/交付闸门/大工作区敏感度表 8、36,402 项失败条目的五类商业判断归因分析、专家 Oracle 对照及信度检验），并核验官方 GitHub 评测框架、HuggingFace 数据集与官网在线可访问；未独立复现容器执行。

[arXiv:2612.22656v3](https://arxiv.org/html/2612.22656v3) · [GitHub main (checked 2026-12-21)](https://github.com/Noumena-Marketing-AI/noumena-evaluation) · [HuggingFace main (checked 2026-12-21)](https://huggingface.co/datasets/Noumena-AI/CMO-Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

CMO-Bench（Chief Marketing Officer Benchmark）以**营销活动全生命周期中的端到端商业判断与多格式文件交付工作流（Full-Campaign-Lifecycle Marketing Workflows）**为测量对象，检验文件系统与编程型智能体在真实脱敏企业工作区中，能否基于异构报表、投放明细与品牌文档完成具备商业严密性的策略策划、媒介排期、达人运营、内容创作、投放调优与复盘分析。

- **160 项实务任务、2,106 份脱敏多格式文件与 3,352 条二值细则**：基准由一线营销从业者依据真实业务触发条件编写，覆盖 6 大核心营销职能域与 18 个场景（共 94 项投前 Pre、31 项投中 In、35 项投后 Post 阶段任务），横跨中国主流平台（小红书 49、抖音 31，共 80 项）、国际平台（YouTube 15、Meta 12 及 X/Shopee/TikTok/LinkedIn 等 23 项，共 50 项）与 30 项跨平台整合任务。每个任务提供真实工作区目录，全集累计 2,106 份脱敏原始文件（涵盖 14 种办公与数据格式，如 `.xlsx`、`.csv`、`.pptx`、`.pdf`、`.docx`、图像等），并以 3,352 条专家审定的二值检验细则（含交付物硬性闸门与商业判断细则）构成端到端评分标准，Cronbach $\alpha = 0.945$，中位项总相关 $r = 0.352$。
- **相比既有基准的演化**：相较于以基础办公操作、简单多应用脚手架或软件工程为主的职场基准（如 [TheAgentCompany](theagentcompany.md)、[WorkBench](workbench.md) 与 [CoWorkerBench](coworkerbench.md)），CMO-Bench 将评测焦点前移至高阶职能负责人（CMO）级别的“定量口径勾稽 + 预算与投放运营约束 + 差异化商业战略”，并用 99.4% 的高文件交付通过率与 0.13–0.23 的极低判断得分，清晰剥离了“能产出精美文档”与“真正做对商业决策”之间的鸿沟。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在严格断网的离线容器环境中评测 13 套主流模型与原生代理宿主组合（160 任务 × 13 系统 = 2,080 条 pass@1 轨迹），所有系统共享一致的资源配额、超时上限与裁判标准。

- **4 套代理宿主与 13 套前沿系统**：每款模型均搭载其官方主推或通用编码/工作流代理宿主执行——`Antigravity v1.5.15`（`Gemini-4-Carbon`、`Gemini-4-Neon`）、`Claude Code v2.1.330`（`Claude-Opus-5.5`、`Claude-Sonnet-5.5`）、`Codex v0.171.0`（`GPT-6.1-sol`、`GPT-6.2-Astra`、`GPT-6.2-sol`）与 `Pi v0.73.1`（`Qwen4-Max`、`MiniMax-M4`、`GLM-5.4`、`Kimi-K3.1-pro`、`DeepSeek-V4.1-flash`、`Grok-4.7`）。运行环境统一隔离在离线 Harbor 容器中（4 vCPU、8 GiB RAM、禁止外网访问，最长单任务超时达 14,400 秒）。
- **二值细则核验与专家 Oracle 锚点**：所有产出物首先接受交付硬闸门检查（缺失或损坏直接判零），再由 `DeepSeek-V4.1-flash`（max effort）按 3,352 条二值细则逐条判定并计算不加权任务宏平均（0–1 区间）；论文同步给出人类资深专家 Oracle 参考分（**0.9913**）与全套标价 API 成本统计（表 8），并按工作区文件数（$<15$ vs. $\ge 15$ 文件）切分长上下文压力敏感度。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 4 与表 8：CMO-Bench 160 项营销全生命周期任务（离线 Harbor 容器、pass@1、3,352 条二值细则宏平均）上 13 套模型与宿主系统的总体判断得分 Overall（0–1，越高越好）、6 大营销职能域分项均值及全集估算 API 成本（美元）。

| 系统配置 | Overall (0–1) | Insight & Strategies | Media Planning | Influencer Marketing | Content Creation | Media Operations | Measurement & Review | Full Cost ($) |
|---|---|---|---|---|---|---|---|---|
| Gemini-4-Carbon (Antigravity) | 0.2257 | 0.216 | 0.193 | 0.235 | 0.225 | 0.227 | 0.259 | $552 |
| Gemini-4-Neon (Antigravity) | 0.1959 | 0.174 | 0.167 | 0.240 | 0.175 | 0.180 | 0.238 | $332 |
| Claude-Opus-5.5 (Claude Code) | 0.1892 | 0.174 | 0.204 | 0.159 | 0.175 | 0.167 | 0.239 | $294 |
| Qwen4-Max (Pi) | 0.1792 | 0.202 | 0.154 | 0.169 | 0.162 | 0.166 | 0.200 | $69 |
| GPT-6.1-sol (Codex) | 0.1651 | 0.159 | 0.148 | 0.203 | 0.124 | 0.193 | 0.172 | $53 |
| GPT-6.2-Astra (Codex) | 0.1605 | 0.134 | 0.152 | 0.203 | 0.142 | 0.188 | 0.166 | $111 |
| Claude-Sonnet-5.5 (Claude Code) | 0.1551 | 0.145 | 0.141 | 0.162 | 0.142 | 0.132 | 0.196 | $272 |
| GPT-6.2-sol (Codex) | 0.1530 | 0.132 | 0.119 | 0.185 | 0.150 | 0.197 | 0.162 | $48 |
| MiniMax-M4 (Pi) | 0.1527 | 0.155 | 0.132 | 0.174 | 0.158 | 0.141 | 0.155 | $170 |
| GLM-5.4 (Pi) | 0.1484 | 0.131 | 0.130 | 0.166 | 0.164 | 0.148 | 0.162 | $161 |
| Kimi-K3.1-pro (Pi) | 0.1479 | 0.132 | 0.143 | 0.167 | 0.135 | 0.159 | 0.161 | $160 |
| DeepSeek-V4.1-flash (Pi) | 0.1384 | 0.117 | 0.126 | 0.155 | 0.153 | 0.138 | 0.152 | $155 |
| Grok-4.7 (Pi) | 0.1272 | 0.120 | 0.114 | 0.151 | 0.122 | 0.114 | 0.141 | $303 |

来源：[Table 4; Table 8](https://arxiv.org/html/2612.22656v3)。

- **结果支持的核心结论**：在真实营销全周期工作流上，所有前沿智能体系统距离专家级表现（Oracle **0.9913**）均存在逾 0.76 分的断崖差距——全场第一 `Gemini-4-Carbon (Antigravity)` 仅得 **0.2257**（6 域中 4 项夺冠，全集消耗 **$552**），紧随其后的是 `Gemini-4-Neon (Antigravity)`（**0.1959**，达人营销最高 **0.240**）、`Claude-Opus-5.5 (Claude Code)`（**0.1892**，媒介规划最高 **0.204**）与开源/性价比领先的 `Qwen4-Max (Pi)`（**0.1792**，仅 **$69**）；底部 `Grok-4.7 (Pi)` 低至 **0.1272**。
- **“表面合格、商业失真”的失效结构**：13 套系统平均交付闸门通过率高达 **99.4%**，却在 36,402 次细则未通过中暴露了 **90.9%** 的纯商业判断错误——其中定量口径勾稽失败占 **34.0%**、执行与运营约束失误占 **33.3%**、战略判断缺失占 **23.7%**。此外，多文件复杂度显著拉低大多数系统成绩（13 系统均值从 $<15$ 文件的 **0.170** 降至 $\ge 15$ 文件的 **0.150**），而 `Claude Code` 虽单题表现突出，却出现 32–34 例因交付闸门违规被判零分的案例，显示宿主工程契约同样直接影响总分。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

CMO-Bench 通过大规模真实脱敏文件工作区与严格二值细则揭示了营销智能体的深层商业判断赤字，但宿主混杂、单模型裁判依赖与离线静态快照构成了关键方法学边界。

- **边界与混杂因素**：第一，13 套系统分散在 4 套不同代理宿主（Antigravity、Pi、Codex、Claude Code）下评测，未做“统一宿主 × 全模型”全因子消融，因此表 4 排名反映“模型 + 原生宿主”系统级实力，不能直接归因为纯基础模型差距（例如 Claude Code 较多的 Gated-0 零分直接拉低了 Claude 系列总均分）；第二，3,352 条细则由单一裁判模型 `DeepSeek-V4.1-flash` 判定，且该模型同时作为被测系统之一参与榜单（虽总分仅排第 12，0.1384，未见明显自我偏袒），仍需防范单裁判系统偏差与严格措辞敏感性；第三，离线 Harbor 沙箱屏蔽了真实广告平台 API 实时竞价、创意素材在线 A/B 反馈与跨部门多轮沟通；第四，样本中中国平台占 50%（小红书/抖音 80 项），语言与区域营销范式偏置可能影响部分偏英文生态模型。
- **未覆盖缺口与下一步控制**：下一步控制应在统一开源宿主（如固定 Pi 或 Harbor 基准脚手架）下补做跨模型受控对照以剥离宿主效应，引入多家族异构裁判集成与双盲营销总监抽检以校准 0.22 低分段区分度，并逐步扩展带真实模拟广告竞价反馈的多期动态投放环境。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.22656v3](https://arxiv.org/html/2612.22656v3) · [GitHub](https://github.com/Noumena-Marketing-AI/noumena-evaluation) · [HuggingFace Dataset](https://huggingface.co/datasets/Noumena-AI/CMO-Bench) · [Website](https://marketinglastexam.ai/)
