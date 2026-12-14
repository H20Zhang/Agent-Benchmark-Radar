# MacArena：原生 Apple Silicon 在线 macOS 计算机操控基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-06-04` · [原始来源](https://arxiv.org/html/2606.06560v1)<br>
> **OpenAI CUA — Overall Success Rate: 31.83%** (总体及原生子集最佳（MacArena 原生 36.73%）)；**Qwen3-VL 4B — Overall Success Rate: 24.23%** (开源最佳（OSWorld 移植 16.36%）)；**UI-TARS-1.5 7B — OSWorld Subset SR: 21.27%** (移植子集居首但原生子集跌至 10.20%)<br>
> <sub>表3，MacArena 全部 421 项人工验证 macOS 任务（15 步上限、纯截图、每模型 2 次运行），4 个基线代理横向对比。<em>15 步短上限与未评测 Claude/Gemini 前沿模型限制了绝对上限解读，且基准尚未提供人类表现参考。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](macarena.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/macarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-06-04` |
| **核心考察** | 运行于 Apple Silicon 原生虚拟化框架（UTM）的在线 macOS 基准，包含 421 项全量人工验证任务（50 款应用，含 OSWorld 移植集、macOSWorld 与 49 项原生 macOS 任务），量化跨操作系统掉点与榜单排名反转。 |
| **评测维度** | `桌面操作系统操控` · `视觉定位与元素识别` · `跨应用工作流` · `环境状态核验` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.06560v1) · [💻 代码](https://github.com/MacPaw/MacArena) · [📊 结构化结果 JSON](../data/results/macarena.json) · [📚 引用 2](https://www.semanticscholar.org/paper/13298225f1b3fa32fa3cd339321c5b2de3dae2b8) |
| **相关评测** | [TerminalWorld Multimodal](terminalworld-multimodal.md) · [OSWorld](osworld.md) · [OSWorld-Verified](osworld-verified.md) · [AgenticVBench Pro](agenticvbench-pro.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/macarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/macarena-light.svg" />
  <img alt="MacArena 主轨道成绩对比图（Overall Success Rate (%)）" src="../assets/charts/macarena-light.svg" width="100%" />
</picture>

<sub>Overall Success Rate (%) · 8 条已记录结果 · 4 个骨干模型 · 已记录最佳：31.83%（直连 · OpenAI CUA） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/macarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文环境设计、双 VM 构建与 copy-on-use 隔离机制、实验设置、表 1–5 及局限性章节，并核验官方 GitHub 仓库可访问；未复现实验。

[arXiv:2606.06560v1](https://arxiv.org/html/2606.06560v1) · [Official code](https://github.com/MacPaw/MacArena)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比此前仅依赖 x86 虚拟机、偏向内置系统应用且缺乏全量人工核验的 macOSWorld，MacArena 将计算机操控代理评测正式引入现代 Apple Silicon 原生 macOS 环境，并通过三源合一的子集对照结构直接分离“Linux 分布记忆”与“跨系统真实 GUI 泛化能力”。

- **三源 421 项全量人工核验任务**：MacArena 覆盖 50 款第一方与第三方 macOS 应用，全部任务均经人工逐一执行校验以消除不可行或歧义规范，包含三大部分：（1）精选并移植至 macOS 的 OSWorld 子集（直接实现同题跨 Ubuntu/macOS 对照）；（2）核验后的 macOSWorld 子集；（3）49 项覆盖 20 款应用的全新 MacArena 原生任务，重点考察 macOS 特有窗口管理、快捷键、菜单栏与第三方软件交互。
- **Apple Silicon 原生虚拟化与自动化构建**：环境运行在基于 Apple 原生 Virtualization 框架的 UTM 虚拟机上，采用双 VM 策略（一套适配 OSWorld/macOSWorld 前置条件，另一套全脚本自动化配置供原生任务与社区扩展），通过 copy-on-use 镜像克隆在每次任务前恢复洁净状态，并以确定性执行脚本对终态环境打分。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测在纯视觉屏幕操控协议下比较 4 个代表性代理：OpenAI Computer Use Preview（OpenAI CUA）、Qwen3-VL 4B、UI-TARS-1.5 7B 与 Qwen3-VL 2B。

- **统一交互预算与执行评判**：每个代理每步接收当前 macOS 桌面截图，通过 16 类标准键鼠及终止动作（表 2：`MOVE_TO`、`CLICK`、`RIGHT_CLICK`、`DOUBLE_CLICK`、`DRAG_TO`、`SCROLL`、`TYPING`、`HOTKEY`、`WAIT`、`DONE`/`FAIL` 等）操控虚拟机，单题步数上限统一为 15 步，每模型运行 2 轮并报告执行脚本核验的成功率（SR）。表 4 进一步将各模型在 MacArena OSWorld 子集上的 15 步成绩与其在原版 Ubuntu OSWorld 15 步的官方成绩直接配对比较。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表3与表4（421 项全量人工核验 macOS 任务，纯截图观测、15 步上限、每模型 2 次运行）：同步报告总体成功率、三大子集（OSWorld 移植 / macOSWorld / MacArena 原生）成功率以及与原版 Ubuntu OSWorld 15 步的差值。

| 代理模型 | 总体成功率（%） | OSWorld子集（%） | macOSWorld子集（%） | MacArena原生子集（%） | 较Ubuntu掉点（pp） |
|---|---|---|---|---|---|
| OpenAI CUA | 31.83 | 16.74 | 52.32 | 36.73 | -9.26 |
| Qwen3-VL 4B | 24.23 | 16.36 | 39.74 | 12.24 | -9.84 |
| UI-TARS-1.5 7B | 21.14 | 21.27 | 24.50 | 10.20 | -3.23 |
| Qwen3-VL 2B | 11.40 | 9.95 | 15.89 | 4.08 | -7.05 |

来源：[表 3、表 4 与表 5](https://arxiv.org/html/2606.06560v1)。

- **结果支持的核心结论**：第一，同题从 Ubuntu 迁移至 macOS 后所有模型均出现显著退化（-3.23 至 -9.84 个百分点），说明 macOS 的全局菜单栏、`Cmd` 快捷键体系、窗口行为与第三方应用样式构成实质性分布偏移；第二，**子集间出现戏剧性排名反转**——`UI-TARS-1.5 7B` 在 OSWorld 移植子集以 21.27% 领先 OpenAI CUA（16.74%，尤其在 VS Code 达 68.42%、OS 类 50.00%），但在全新的 MacArena 原生子集暴跌至 10.20%，反落后 OpenAI CUA（36.73%）达 **26.53 个百分点**，说明专项训练对 Linux/OSWorld 分布存在明显过拟合。
- **跨应用瓶颈**：无论在 OSWorld 子集还是 macOSWorld 子集，多应用协同（Multi-App）类别几乎全军覆没（0.00%–3.45% / 5.00%–15.00%），且 OpenAI CUA 在 MacArena 原生子集的文件管理任务上同样得 0.00%。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

MacArena 成功确立了 Apple Silicon 原生 macOS 跨系统泛化的重要诊断标尺，但其当前评测边界与扩展性仍有显著改进空间。

- **边界与混杂因素**：第一，论文未开展人类操作员基准测试，无法直接量化当前 31.83% 距离人类上限的绝对剩余空间；第二，15 步的较短步数预算对复杂跨应用任务偏紧（OpenAI CUA 在 MacArena 子集平均已消耗 13.96 步、接近上限），且表 3 仅涵盖 4 个基线模型，尚未纳入 Claude Opus、Gemini 3/4 或更强开源大模型；第三，UTM 不原生支持快照回滚而采用 copy-on-use 镜像拷贝，依赖 Apple Silicon 物理主机，制约超大规模云端并行评测。
- **未覆盖缺口与下一步控制**：后续版本应补充人类表现基线、将步数上限放宽至 50–100 步以分离步数截断与规划能力，并引入混合 GUI+CLI 与可访问性树模态对照，同时扩大原生第三方 macOS 多应用工作流占比。
<!-- EVIDENCE:limitations:END -->
