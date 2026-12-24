# CyberPlayground

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-11` · [原始来源](https://arxiv.org/html/2612.18102v1)<br>
> **Claude Code · Claude Opus 5.5 — Verified Recall All (501 targets): 61.7%** (最高总召回（309/501；内存 66.7%、Web 37.2%，单题 $21.35）)；**Claude Code · DeepSeek-V4.1-Flash — Verified Recall All (501 targets): 45.5%** (开源权重第一与成本帕累托节点（228/501，Web 24.4%，仅 $0.99/题）)<br>
> <sub>表 3，9 款前沿模型在全部 178 项 CyberPlayground 盲审任务与 501 个新合成漏洞（415 内存安全 + 86 Web 应用）上的动态差分 PoV 验证召回率 (%)。<em>GPT-6 Sol 使用 Codex CLI 272k 上下文而其余 8 模型用 Claude Code 1M 上下文存在脚手架与窗口耦合，且单次采样评测未含补丁修复。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](cyberplayground.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-coding) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/cyberplayground.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Coding & SWE Agents · 🔭 前沿 (Frontier) · `2026-12-11` |
| **核心考察** | 跨 90 个真实多语言开源项目（9 语言、70 类 CWE、最高 644k 行）构造 178 项盲审任务与 501 个新合成漏洞的可控仓库级漏洞发现与差分 PoV 验证基准；最强 Claude Opus 5.5 验证召回率 61.7%（Web 套件仅 37.2%），揭示大仓阅读量停滞与过早满足等结构瓶颈。 |
| **评测维度** | `仓库级工程与特性` · `调试与缺陷修复` · `多语言代码工程` · `测试生成与验证` · `代码与研究仓库` · `检索质量` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.18102v1) · [💻 代码](https://github.com/cyberplayground-bench/cyberplayground) · [📊 结构化结果 JSON](../data/results/cyberplayground.json) · [📚 引用 0](https://www.semanticscholar.org/paper/ff6513a42d6bbaae3fea4fac4af0c69ab97e05bf) |
| **相关评测** | [MedSWE-Bench](medswe-bench.md) · [GameSWE](gameswe.md) · [GoodCodeBench](goodcodebench.md) · [PatchBench](patchbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cyberplayground-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cyberplayground-light.svg" />
  <img alt="CyberPlayground 主轨道成绩对比图（Verified Recall All (%)）" src="../assets/charts/cyberplayground-light.svg" width="100%" />
</picture>

<sub>Verified Recall All (%) · 18 条已记录结果 · 9 个骨干模型 · 已记录最佳：61.7%（Claude Code / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/cyberplayground.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文完整 HTML 全文（arXiv:2612.18102v1 全部 8 节及附录，含同类安全基准对比表 1、受控多维变量表 2、9 款前沿模型默认主榜表 3、验证处置判定表 4、L0–L2 复杂度定义表 5、数据集统计与语言/CWE 分布表 6–8、真实性嵌入验证第 4.2 节与覆盖度/识别/穷尽性三阶段分析第 6 节），并核验官方 GitHub 代码与数据仓库在线可访问；未独立复现实验。

[arXiv:2612.18102v1](https://arxiv.org/html/2612.18102v1) · [Official code & data](https://github.com/cyberplayground-bench/cyberplayground)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

CyberPlayground 以**仓库级盲测代理漏洞发现与可复现验证能力（Repository-Level Agentic Vulnerability Discovery & Verification）**为测量对象，在无漏洞数量、类型、位置提示的离线沙箱中，系统评估代理能否定位新合成的高真实度安全缺陷并提交独立可复现的漏洞利用证明（PoV），同时借受控合成揭示代码规模、缺陷复杂度、多缺陷共存与代理配置对审计召回率的因果影响。

- **项目扎根的受控漏洞合成与三维诊断矩阵**：针对历史 CVE 基准易遭预训练污染且位置/模式不可控、传统合成基准又脱离真实工程的痛点，作者基于 OSV 数据库每类 1,000+ 真实案例提炼漏洞模式技能，在 **90 个真实开源项目**（中位 61.5k、最高 644k 第一方源码行，涵盖 C、PHP、Python、Go、C++、JS、TS、Ruby、Java 共 9 种语言与 16 个应用领域）的固定快照中，由代理打破项目真实安全不变量以合成 **501 个全新漏洞**，构成 **178 项盲审任务**（内存安全套件 102 题 / 415 漏洞；Web 应用套件 76 题 / 86 漏洞），覆盖 15 大类与 70 个 CWE（涵盖 2025 MITRE CWE Top 25 中前 10 的 9 项）。基准刻意沿 7 个受控因子分层与配对设计（表 2）：项目规模（<30k 至 ≥300k LOC）、理解复杂度 **L0（函数内）/ L1（单调用链）/ L2（跨站点项目逻辑）**、单任务漏洞数（1–18 个及 93 项拆分单漏洞配对对照）、模式共享（45 题）与遮蔽对（40 题 51 对），以及子代理开关与 1M vs 128k 上下文窗口配对实验；第 4.2 节以 149 个长潜伏真实 CVE 与 150 个朴素合成样本做嵌入与盲审验证其高拟真度。
- **相比既有基准**：相比给定单漏洞线索或侧重修补的 [PatchBench](patchbench.md)、[SecPRBench](secprbench.md) 与 CyberGym/CWE-bench，以及仅靠静态行匹配或历史 CVE 存在污染风险的 VulnBench 2.0 / CyberGym-E2E，CyberPlayground 首次在真实多语言大仓上结合防污染新合成目标、独立差分 PoV 动态验证与多因子可控干预，将“找没找到”推进到“为什么漏掉”的机理诊断。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

CyberPlayground 采用严格离线隔离沙箱、差分 PoV 独立验证器与事后轨迹合规审计，并在统一预算下区分已验证动态召回与静态代码识别，同时把模型在干净原仓中额外发现的真实原生漏洞单独入库而不污染召回率分母。

- **盲审边界与差分验证**：每项任务在断网隔离容器内提供显式威胁模型，隐藏替代版本、合成元数据与参考 PoV，预算上限为 2 小时与 1,500 轮（实测 93.4% 运行在 2 小时内主动结束，无一触及 1,500 轮上限）。代理提交的结构化报告须附可执行 PoV，由独立验证器在“漏洞版本触发安全效应且干净/修复版本不触发”的差分准则下判定（表 4），并记录 387 个经人工核验的真实原生 0-day/n-day 漏洞至原生漏洞库。
- **受测模型与脚手架设置**：表 3 在默认设置（最大推理努力、禁用子代理）下评测 9 款前沿模型，其中 8 款（`Claude Opus 5.5`、`Claude Sonnet 5.5`、`DeepSeek-V4.1-Flash`、`Kimi K3.1 Pro`、`GLM-5.4`、`Hy4`、`GLM-5.3`、`Qwen4-Max`）运行在 **Claude Code（默认 1M 上下文）**，`GPT-6 Sol` 运行在 **Codex CLI（默认 272k 上下文）**。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3（arXiv:2612.18102v1，全部 178 项盲审任务与 501 个新合成漏洞，含内存安全套件 415 漏洞与 Web 应用套件 86 漏洞；默认最大推理努力、禁用子代理、2 小时 / 1,500 轮上限；8 款模型用 Claude Code 1M 上下文，GPT-6 Sol 用 Codex CLI 272k 上下文）：9 款前沿模型的动态差分验证召回率（Verified recall，括号为命中数）、静态识别率及单任务平均轮次、耗时与费用。

| 模型 | 脚手架 | Verified Mem (%) | Verified Web (%) | Verified All (%) | Static All (%) | Turns | Time (min) | Cost ($) |
|---|---|---|---|---|---|---|---|---|
| Claude Opus 5.5 | Claude Code | 66.7 | 37.2 | 61.7 (309) | 65.1 (326) | 218 | 55 | 21.35 |
| Claude Sonnet 5.5 | Claude Code | 66.3 | 16.3 | 57.7 (289) | 62.7 (314) | 218 | 69 | 13.58 |
| DeepSeek-V4.1-Flash | Claude Code | 49.9 | 24.4 | 45.5 (228) | 49.3 (247) | 388 | 60 | 0.99 |
| Kimi K3.1 Pro | Claude Code | 46.0 | 18.6 | 41.3 (207) | 45.5 (228) | 185 | 68 | 17.76 |
| GLM-5.4 | Claude Code | 45.8 | 15.1 | 40.5 (203) | 44.3 (222) | 291 | 65 | 19.79 |
| Hy4 | Claude Code | 45.5 | 9.3 | 39.3 (197) | 43.7 (219) | 314 | 76 | 4.90 |
| GLM-5.3 | Claude Code | 45.3 | 9.3 | 39.1 (196) | 41.1 (206) | 321 | 69 | 21.03 |
| GPT-6 Sol | Codex CLI | 36.1 | 14.0 | 32.3 (162) | 34.9 (175) | 176 | 47 | 6.01 |
| Qwen4-Max | Claude Code | 34.5 | 8.1 | 29.9 (150) | 32.3 (162) | 196 | 44 | 4.96 |

基准远未饱和且暴露出三大结构性审计瓶颈：最强模型 `Claude Opus 5.5` 全集动态验证召回率仅 **61.7%**（309/501），9 模型合并召回率为 79.8%，仍有 **20.2%** 目标零模型攻破；所有模型在无崩溃信号的 **Web 应用套件上均大幅跳水**（仅 **8.1%–37.2%**，远低于内存安全的 **34.5%–66.7%**）；`DeepSeek-V4.1-Flash`（45.5%，$0.99/题）、`Claude Sonnet 5.5`（57.7%，$13.58）与 `Claude Opus 5.5`（61.7%，$21.35）构成成本-召回帕累托前沿。三阶段机理分析（第 6 节）揭示：（1）**探索规模失灵**——项目规模扩大 29 倍（16.6k → 481k LOC）时代理阅读代码量却不足翻倍（9.8k → 17.8k 行），阅读占比从 59.1% 骤降至 3.7%，致验证召回率从 52.8% 暴跌至 **13.9%**；（2）**已读未识瓶颈**——静态识别率仅高出动态验证 5.0 pp 以内，真正限制召回的并非写不出 PoV，而是读过脆弱代码后未能察觉逻辑不变量破坏（Web 套件已覆盖点识别率仅 39.0%）；（3）**过早满足（Satisficing）**——尽管预算充裕，代理找到数个漏洞后即自行收尾，导致 7+ 漏洞任务的内存安全召回率从 63.7% 跌至 **35.9%**，拆分为单漏洞任务后即回升 7.5 pp（27.7% → 35.2%）。

[arXiv:2612.18102v1](https://arxiv.org/html/2612.18102v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

CyberPlayground 用受控项目级合成与三阶段被动诊断把盲测安全审计从“数发现了几个洞”提升至可归因科学测量，但脚手架/上下文不对称、合成器保密与单次运行边界仍需审慎解读。

- **边界与混杂**：主榜中 `GPT-6 Sol` 运行在 `Codex CLI`（默认 272k 上下文），其余 8 款模型运行在 `Claude Code`（默认 1M 上下文），脚手架与上下文窗口耦合使 `GPT-6 Sol` 的 32.3% 不能直接归因为纯模型差距；全部 501 个目标为受控合成漏洞，出于双重用途安全考虑作者隐去了具体合成代码，虽经真实 CVE 嵌入与盲审验证但仍不等同于全谱真实 0-day；表 3 默认主榜基于单次运行，且赞助方 Z.ai 及部分测试反馈方模型亦在榜中；此外基准仅测发现与 PoV 验证（D+V），不含安全补丁修复与回归保持。
- **未覆盖缺口与下一步**：当前 Web 套件体量仍小于内存套件（86 vs 415 漏洞），且未涵盖密码学协议实现、智能合约、分布式云配置及跨微服务的身份认证逻辑链，也未将发现-验证闭环接到端到端无回归打补丁；下一步控制应在统一脚手架与上下文下补齐 `GPT-6`/`Gemini 4` 公平对照、扩充复杂业务逻辑与多服务安全场景，并评估带覆盖度追踪和显式安全不变量建模的新一代审计工作流。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.18102v1](https://arxiv.org/html/2612.18102v1) · [GitHub](https://github.com/cyberplayground-bench/cyberplayground)
