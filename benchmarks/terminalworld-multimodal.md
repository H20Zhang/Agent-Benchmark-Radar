# TerminalWorld Multimodal

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-30` · [原始来源](https://arxiv.org/html/2612.00173v1)<br>
> **GPT-6 Astra · Codex (Pixels) — Success Rate (%): 45.5%** (闭源最佳（3D 68.6%，化学 65.2%，Games 16.7%）)；**GPT-6.1 Sol · Codex (Pixels) — Success Rate (%): 40.0%** (次席（SWE & SysAdmin 70.0%）)；**Kimi K3 · Kimi Code (Pixels) — Success Rate (%): 12.0%** (开源权重最佳（其余 4 款开源模型均 ≤6.0%）)<br>
> <sub>表 1：TerminalWorld Multimodal 200 题 Hard 子集（无网络 Docker、纯像素屏幕观测、键鼠输入、禁用后端 shell、600 轮/2 小时上限、隐藏程序验证器），12 款前沿多模态模型官方脚手架成功率。<em>各模型运行于各自官方脚手架而非统一脚手架，且主表 1 仅报告 200 题 Hard 子集；实时游戏与跨应用任务仍受同步推理时延制约。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](terminalworld-multimodal.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/terminalworld-multimodal.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | 覆盖 12 类 60 款交互式开源 TUI 应用共 365 题的视觉终端计算机操控基准，代理在无网络容器内仅凭渲染像素屏幕与键鼠操作（禁用后端 shell）；200 题 Hard 子集最强 GPT-6 Astra 仅 45.5%，开源权重最高仅 12.0%。 |
| **评测维度** | `桌面操作系统操控` · `视觉定位与元素识别` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `代码与研究仓库` · `多模态与 GUI` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.00173v1) · [💻 代码](https://github.com/terminalworld/TerminalWorld-Multimodal) · [📊 结构化结果 JSON](../data/results/terminalworld-multimodal.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d0ece17483ea49b05dd06b728fb27c18e3a86896) |
| **相关评测** | [OSWorld](osworld.md) · [OSWorld-Verified](osworld-verified.md) · [AgenticVBench Pro](agenticvbench-pro.md) · [OSWorld 2.0](osworld-2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/terminalworld-multimodal-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/terminalworld-multimodal-light.svg" />
  <img alt="TerminalWorld Multimodal 主轨道成绩对比图（Success Rate (%)）" src="../assets/charts/terminalworld-multimodal-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 12 条已记录结果 · 11 个骨干模型 · 已记录最佳：45.5%（Codex (Pixels) / GPT-6 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/terminalworld-multimodal.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节与附录 A–B（含无网络双容器视觉终端架构、60 款开源 TUI 应用目录表 A.3–A.4、365 题 12 类统计表 B.1、12 款前沿多模态模型在 200 题 Hard 子集上的主表 1、测试时扩展分析与 178 题 Pixels vs. 2D 字符网格 vs. 双模态受控消融），并核验官网主页 terminalworld.ai/multimodal 与官方 GitHub 代码数据仓库在线可访问；未独立复现实验。

[arXiv:2612.00173v1](https://arxiv.org/html/2612.00173v1) · [Official website](https://terminalworld.ai/multimodal) · [Official code & data](https://github.com/terminalworld/TerminalWorld-Multimodal)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

TerminalWorld Multimodal 以**基于纯视觉屏幕观测与键鼠闭环操控的现代交互式终端界面（TUI）任务**为测量对象，打破“终端交互仅是文本字符流序列到序列问题”的传统假设，把 3D CAD 建模、生物物理/生信/化学/天文科学分析、像素平面设计与实时策略控制引入轻量可容器化的视觉计算机操控评测。

- **60 款交互式 TUI 应用与 365 题双容器沙箱**：全集包含 **365 项任务**（165 项 Easy + 200 项 Hard，含 48 项跨应用、132 项实时控制与 29 项 Sixel 内联位图图形任务，表 B.1），覆盖 12 个领域共 **60 款开源全屏 TUI 应用**（表 A.3–A.4）。运行时采用严格隔离的双容器无网络 Docker 架构：任务容器在虚拟显示器上通过 `xterm` 将 TUI 字节流及 Sixel 位图渲染为实时二维像素屏幕；代理容器仅通过本地 HTTP 工具服务器获取屏幕观测并发送键鼠输入，**完全封禁后端 shell 执行与宿主机/沙箱直接文件读取**（跨应用任务仅开放受限 `tmux` 窗口切换快捷键），待代理调用 `finish` 后由宿主机注入隐藏程序验证器执行终态查询、文件检查或日志回放并给出二元奖励。
- **相比既有基准**：相比将终端简化为纯文本 `stdout/stderr` 管道的传统终端编程基准（如 Terminal-Bench），TerminalWorld Multimodal 迫使代理真正看懂二维空间布局、颜色编码、动画帧与 Sixel 图形；相比依赖重型桌面虚拟机（VM）的 [OSWorld](osworld.md)、[OSWorld 2.0](osworld-2.md) 与 [OSWorld-Science](osworld-science.md)，它既保持了容器级轻量化与高确定性程序验真，又额外实现了信息同构的**像素屏幕（Pixels）vs. 二维字符网格（Grid）**精准模态消融。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

TerminalWorld Multimodal 在 200 题 Hard 子集上评测 12 款前沿多模态模型，并在 178 题非 Sixel 任务上展开像素与字符网格的受控模态对照，同时清晰界定脚手架与推理配置边界。

- **主评测协议**：表 1 评测 7 款闭源前沿模型（`GPT-6 Astra`、`GPT-6.1 Sol`、`Gemini 4 Argon`、`Claude Opus 5`、`Muse Wonder`、`Muse Spark 1.3`、`Grok 4.7`）与 5 款开源权重模型（`Kimi K3`、`Mistral Large 4`、`DeepSeek-V4.1-Flash`、`GLM-5.3-Flash`、`MiniMax-M3.1-Flash`），各模型搭配其官方代理脚手架但通过完全相同的沙箱视觉工具接口接入；可配推理档位统一设为 `high`，每题上限 **600 轮模型调用与 2 小时**，默认纯像素观测（截图与短录屏）配像素坐标鼠标点击与按键输入。
- **信息同构模态消融（第 5.4 节）**：在 178 项不含 Sixel 位图的 Hard 任务上对最强模型 `GPT-6 Astra` 对比三套观测通道——纯像素（44.4%）、无损 2D 字符网格（51.7%）与按需双通道（**55.1%**，98/178），证实两者并非单向支配（29 题仅 Grid 解出、16 题仅 Pixels 解出）：Grid 优势集中在高密度字符与精确单元格坐标（生信 66.7% vs. 16.7%、平面设计 71.4% vs. 47.6%），而 Pixels 在保持全局二维/三维几何形态上反超无损字符网格（天文 60.0% vs. 40.0%、非 Sixel 3D 建模 92.3% vs. 84.6%），且双通道模式下代理 72.3% 的观测仍优先选用像素截图。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 1：TerminalWorld Multimodal 200 题 Hard 子集（无网络 Docker 沙箱，纯像素屏幕观测与键鼠输入、禁用后端 shell 与直接读文件；12 款前沿多模态模型在其官方脚手架下以 high 推理档位运行，上限 600 轮与 2 小时，由隐藏程序验证器二元判定）；同步报告总体成功率（%）与 8 个归并类别成功率（%）。

| 模型 | Games (42) | Graphic Design (21) | 3D Modeling (35) | SWE & SysAdmin (10) | Astronomy (5) | Biophysics (52) | Chemistry (23) | Bioinformatics (12) | 总体 Overall (200) |
|---|---|---|---|---|---|---|---|---|---|
| GPT-6 Astra | 16.7 | 47.6 | 68.6 | 60.0 | 60.0 | 46.2 | 65.2 | 16.7 | 45.5 |
| GPT-6.1 Sol | 14.3 | 38.1 | 62.9 | 70.0 | 60.0 | 40.4 | 39.1 | 33.3 | 40.0 |
| Gemini 4 Argon | 9.5 | 33.3 | 45.7 | 70.0 | 40.0 | 40.4 | 8.7 | 0.0 | 29.5 |
| Claude Opus 5 | 9.5 | 28.6 | 40.0 | 60.0 | 20.0 | 25.0 | 17.4 | 75.0 | 28.5 |
| Muse Wonder | 0.0 | 19.0 | 37.1 | 60.0 | 20.0 | 19.2 | 0.0 | 41.7 | 19.5 |
| Muse Spark 1.3 | 0.0 | 0.0 | 20.0 | 60.0 | 20.0 | 21.2 | 0.0 | 8.3 | 13.0 |
| Kimi K3 | 0.0 | 9.5 | 20.0 | 60.0 | 20.0 | 15.4 | 0.0 | 0.0 | 12.0 |
| Grok 4.7 | 0.0 | 0.0 | 8.6 | 60.0 | 0.0 | 7.7 | 0.0 | 8.3 | 7.0 |
| Mistral Large 4 | 0.0 | 0.0 | 5.7 | 50.0 | 0.0 | 9.6 | 0.0 | 0.0 | 6.0 |
| DeepSeek-V4.1-Flash | 0.0 | 0.0 | 5.7 | 40.0 | 0.0 | 5.8 | 0.0 | 0.0 | 4.5 |
| GLM-5.3-Flash | 0.0 | 0.0 | 8.6 | 30.0 | 0.0 | 1.9 | 0.0 | 0.0 | 3.5 |
| MiniMax-M3.1-Flash | 0.0 | 0.0 | 2.9 | 20.0 | 0.0 | 3.8 | 0.0 | 0.0 | 2.5 |

表 1 呈现出极为严峻的视觉终端前沿缺口：最强闭源模型 `GPT-6 Astra` 在 200 题 Hard 子集上仅解出 **45.5%**（`GPT-6.1 Sol` 40.0%、`Gemini 4 Argon` 29.5%、`Claude Opus 5` 28.5%），有 74 题（37.0%）全军覆没、仅 1 题被全部 12 款模型解出；**开源权重模型遭遇断崖式落后**，最高的 `Kimi K3` 仅 **12.0%**，其余四款全部 ≤6.0% 且在 Games、Chemistry 与 Bioinformatics 三大类上全为 **0.0%**，说明开源模型在常规代码终端上的进步尚未迁移至视觉 TUI 操控。分领域看，模型在熟悉的 `SWE & SysAdmin` 上表现良好（最高 70.0%，8/12 款 ≥60%），但一旦进入科学 TUI（92 题，最强仅 47.8%）、跨应用工作流（22 题，31.8% vs. 单应用 47.2%）与低延迟实时控制（23.3%，其中 Games 最高仅 **16.7%**）便迅速失稳，且增大测试时轮次预算带来的边际收益十分有限。

[arXiv:2612.00173v1](https://arxiv.org/html/2612.00173v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

TerminalWorld Multimodal 以全开源容器与程序化验证打开了“视觉终端代理”这一高难度未饱和前沿，但脚手架绑定、Hard 子集抽样与回合制控制延迟仍是解读成绩时必须计入的混杂因素。

- **边界与混杂**：第一，12 款模型分别运行于各自官方代理脚手架（`Codex`、`Antigravity`、`Claude Code`、`Muse Code`、`Kimi Code`、`Vibe`、`ZCode` 等），主表 1 度量的是“模型 × 官方脚手架”联合表现而非统一脚手架下的纯骨干差异；第二，主表 1 聚焦 200 题 Hard 子集（未在正文中报告全部 12 款模型在 165 题 Easy 子集上的完整明细），且部分类别样本偏少（如 Astronomy 仅 5 题、SWE & SysAdmin 仅 10 题），单类百分比波动较大；第三，Pixels vs. Grid 模态消融（第 5.4 节）仅在 `GPT-6 Astra` 单一模型上完成，尚待验证开源权重模型的低分究竟源于细粒度字符视觉感知不足还是多步 TUI 规划失效。
- **未覆盖缺口与下一步**：传统高延迟“观察—推理—动作”同步循环在实时策略游戏与动态监控类任务中天然处于劣势，且当前基准为纯无网络本地 TUI 环境，未涵盖与浏览器/桌面原生 GUI 的混合协同（如 [ShellOrScreen](shellorscreen.md)）；下一步控制应在统一开源脚手架下复测闭源与开源模型、对开源模型补做 Pixels vs. Grid 消融以拆解感知与规划瓶颈，并探索快慢双环异步实时控制架构。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.00173v1](https://arxiv.org/html/2612.00173v1) · [Project Page](https://terminalworld.ai/multimodal) · [GitHub](https://github.com/terminalworld/TerminalWorld-Multimodal)
