# OSWorld：真实桌面操作系统开放任务基石基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-04-11` · [原始来源](https://arxiv.org/html/2404.07972)<br>
> **GPT-4 (A11y tree) — Overall SR (15 steps): 12.24%** (无障碍树轨道最佳)；**GPT-4V (Screenshot + A11y) — Overall SR (15 steps): 12.17%** (多模态轨道最佳；纯截图最高 5.80% (Gemini-ProV))；**Human — Overall SR: 72.36%** (人类参考上限)<br>
> <sub>表5，OSWorld Ubuntu 369 题全集（15 步上限），覆盖 A11y Tree、Screenshot、Screenshot+A11y 与 Set-of-Mark 四种观测通道；人类基线 72.36%。<em>原版 369 题在 2025-07 经 300+ 项任务与评测器修复升级为 OSWorld-Verified（361 题）；2025 下半年后的前沿高分均应按 OSWorld-Verified 独立追踪，避免新旧环境混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](osworld.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/osworld.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🏛️ 基石 (Foundation) · `2024-04-11` |
| **核心考察** | 首个真实操作系统级开放任务计算机操控基石基准，在可控 Ubuntu（369 题）与 Windows（43 题）虚拟机上覆盖 9 类主流桌面软件与跨应用工作流，并配套 134 项可执行状态验证脚本。 |
| **评测维度** | `桌面操作系统操控` · `视觉定位与元素识别` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `文档与语料库` · `网页与实时搜索` · `代码与研究仓库` · `多模态与 GUI` · `执行成功` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2404.07972) · [💻 代码](https://github.com/xlang-ai/OSWorld) · [🌐 项目](https://os-world.github.io/) · [📊 结构化结果 JSON](../data/results/osworld.json) · [📚 引用 1,774](https://www.semanticscholar.org/paper/ff3e4f7c2481fb6df539f02be5945235101cbc19) |
| **相关评测** | [OSWorld-Verified](osworld-verified.md) · [TerminalWorld Multimodal](terminalworld-multimodal.md) · [WindowsAgentArena](windowsagentarena.md) · [OSWorld 2.0](osworld-2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/osworld-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/osworld-light.svg" />
  <img alt="OSWorld 主轨道成绩对比图（Success Rate (%)）" src="../assets/charts/osworld-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 21 条已记录结果 · 12 个骨干模型 · 已记录最佳：45.2%（GTA1 (100 steps) / o3） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/osworld.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 NeurIPS 2024 原文真实 VM 基础设施、134 项执行评测脚本、表 4–14 主实验与分应用分解及附录 A–C，并核验官方 GitHub 与自报历史排行榜表格（self_reported_results.xlsx）；未复现实验。

[arXiv:2404.07972v2](https://arxiv.org/html/2404.07972) · [Official code](https://github.com/xlang-ai/OSWorld) · [Official OSWorld Self-Reported Leaderboard](https://os-world.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

OSWorld（Xie et al., NeurIPS 2024）由港大 XLANG Lab 历时 1,800 人工小时打造，首次将多模态智能体评测从受限网页沙盒（WebArena、WorkArena）全面扩展至 **完整可交互的真实桌面操作系统**（主套件 Ubuntu 22.04 共 **369 项**任务 + Windows 分析子集 **43 项**任务）。

- **九款真实桌面软件与中间态初始化**：主套件横跨系统设置/终端（24）、LibreOffice Calc（47）/Impress（47）/Writer（23）、Chrome（46）、VLC（17）、Thunderbird（15）、VS Code（23）、GIMP（26）以及涉及多软件协同的 **101 项跨应用工作流（27.4%）**，并包含 **30 项不可行任务（8.13%）**。每项任务通过“启动快照 → 下载文件 → 预处理打开窗口/光标定位”进入真实中间工作状态，最终由 **134 个定制可执行验证函数**直接检查虚拟机文件系统、配置文件、Cookie、Office XML 单元格或数据库状态。
- **相比既有基准的演化**：相较仅限于网页的 WebArena/VisualWebArena 或无可执行环境的离线数据集（Mind2Web、OmniAct），OSWorld 首次使任意桌面 GUI+CLI 跨应用任务在真实操作系统上实现端到端可执行核验，成为 2024–2026 年衡量通用 Computer-Use Agent（CUA）的绝对中心坐标。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

OSWorld 评测设计高度强调观测通道与步数预算的显式分离，是理解 2024–2025 年分数暴涨的关键。

- **四类观测与双动作空间**：原论文严格分离 `A11y tree`、`Screenshot`、`Screenshot + A11y tree` 与 `Set-of-Mark` 四条观测轨道，动作空间提供 `PyAutoGUI`（直接生成坐标点击、键入、快捷键、拖拽等 Python 脚本）及适合强化学习的离散动作集 `computer_13`，原论文统一限定 **15 步上限**。
- **自报阶段协议漂移与 OSWorld-Verified 迁移**：在 2024-04 至 2025-07 的原始 OSWorld 自报榜单周期中，各团队逐步将纯截图步数上限由 15 步扩展至 50、100 乃至 200 步（如 `OpenAI CUA` 200 步、`UI-TARS-1.5` 100 步、`Agent S2` 50 步）；因此本库将原始 369 题自报阶段（截至 2025-07）与 2025-07-28 正式推出的 361 题 **OSWorld-Verified** 统一云端评测体系严格拆分为两条独立基准条目，确保历史连续性与当代可比性两不误。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表5：OSWorld 原始 Ubuntu 369 项任务（15 步上限、PyAutoGUI 动作空间）按 OS、Office、Daily、Professional、Workflow 五大类别及总成功率（%）统计。

| 模型与观测通道（15 步） | OS（%） | Office（%） | Daily（%） | 专业软件（%） | 跨应用流（%） | 总成功率（%） |
|---|---|---|---|---|---|---|
| GPT-4 (A11y tree) | 20.83 | 3.58 | 25.64 | 26.53 | 2.97 | 12.24 |
| GPT-4o (A11y tree) | 20.83 | 6.99 | 16.81 | 16.33 | 7.56 | 11.36 |
| Qwen-Max (A11y tree) | 29.17 | 3.58 | 8.36 | 10.20 | 2.61 | 6.87 |
| Gemini-ProV (Screenshot) | 8.33 | 3.58 | 6.55 | 16.33 | 2.08 | 5.80 |
| GPT-4V (Screenshot) | 12.50 | 1.86 | 7.58 | 4.08 | 6.04 | 5.26 |
| GPT-4o (Screenshot) | 8.33 | 3.58 | 6.07 | 4.08 | 5.58 | 5.03 |
| GPT-4V (Screenshot + A11y) | 16.66 | 6.99 | 24.50 | 18.37 | 4.64 | 12.17 |
| GPT-4o (Screenshot + A11y) | 41.67 | 6.16 | 12.33 | 14.29 | 7.46 | 11.21 |
| Claude-3-Opus (Screenshot + A11y) | 12.50 | 3.57 | 5.27 | 8.16 | 1.00 | 4.41 |
| GPT-4V (Set-of-Mark) | 8.33 | 8.55 | 22.84 | 14.28 | 6.57 | 11.77 |
| Human | 75.00 | 71.79 | 70.51 | 73.47 | 73.27 | 72.36 |

来源：[Table 5 (Section 4.2)](https://arxiv.org/html/2404.07972)。

- **2024 发布期惨烈现实**：原文表 5 揭示了桌面操控的巨大鸿沟——人类完成 **72.36%**，而 15 步内最强模型 `GPT-4 (A11y tree)` 仅 **12.24%**、`GPT-4V (Screenshot+A11y)` 仅 **12.17%**；纯截图下所有模型全线低于 6%（`Gemini-ProV` 5.80%、`GPT-4V` 5.26%、`GPT-4o` 5.03%），且跨应用 Workflow 任务最高仅 7.56%（`GPT-4o`）。表 6 显示 `GPT-4V (SoM)` 在 Hard 题上跌至 4.59%。
- **原版 369 题自报演化（2024-04 至 2025-07）**：随着专用 GUI 定位器与原生 CUA 崛起，官方 `self_reported_results.xlsx` 中原始 369 题纯截图赛道迅速攀升：`Agent S2 / Claude 3.7 Sonnet`（50 步，**34.50%**）→ `OpenAI CUA 4o`（200 步，**38.10%**）→ `Agent S2 / Gemini 2.5 Pro`（50 步，**41.40%**）→ `UI-TARS-1.5`（100 步，**42.50%**）→ `OpenAI CUA o3`（200 步，**42.90%**）→ `GTA1 / o3`（100 步，**45.20%**，2025-07）；而在 Screenshot+A11y 赛道 `AgentStore / GPT-4o` 达 **23.85%**。此后社区主赛道正式迁移至 **OSWorld-Verified**。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

OSWorld 奠定了真实操作系统评测的基础设施标准，但首版在大规模社区复现中暴露出显著的环境噪声与运维瓶颈。

- **边界与混杂因素**：第一，本地 VMware/Docker 顺序评测耗时长达 10+ 小时且不同宿主硬件时延会直接影响任务初始化与点击成功率；第二，部分联网 Chrome 任务受反爬 CAPTCHA、403 IP 封禁及网页改版影响，原始 Google Drive 资产下载亦常触发限流；第三，初版存在约 300 处指令歧义、单路径过严评判或缺失字体导致的假阴性；第四，主套件以 Ubuntu 开源软件为主（Windows 仅 43 题且需许可证，不含 macOS）。
- **未覆盖缺口与下一坐标**：针对 300+ 项缺陷与云端并行复现问题，官方已推出 **OSWorld-Verified**（361 题 AWS 50× 并行统一验证）；而 Windows 商业生态与高分辨率专业桌面定位分别需结合 **WindowsAgentArena** 与 **ScreenSpot-Pro** 联合评估。
<!-- EVIDENCE:limitations:END -->
