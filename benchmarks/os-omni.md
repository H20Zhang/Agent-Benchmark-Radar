# OS-Omni：跨六大平台与跨设备长程工作流的通用计算机操控代理基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-25` · [原始来源](https://arxiv.org/html/2611.34232v1)<br>
> **Claude Opus 5.5 — Macro-Avg. Success Rate: 68.5%** (Macro-Avg 最佳（Micro-Avg 66.7%）)；**GPT-6-Astra — Micro-Avg. Success Rate: 67.0%** (Micro-Avg 最佳（Macro-Avg 66.1%）)；**Human Performance — Macro-Avg. Success Rate: 77.3%** (人类参考（Micro-Avg 76.5%）)<br>
> <sub>表1，OS-Omni v1 全部 300 项任务（6 平台各 48 项 + 12 项跨设备工作流），纯截图 + 3 步历史窗口，9 个模型对比人类基线。<em>Macro-Avg 将 12 项跨平台任务与每项 48 任务的单平台轨道等权平均；macOS/iOS 需 Apple 硬件、Windows 需激活授权，且默认仅保留最近 3 步截图历史。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](os-omni.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/os-omni.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-11-25` |
| **核心考察** | 在统一终态可验证执行框架下横跨 Windows、Linux、macOS、iOS、Android、Web 及跨设备桌面—手机工作流评测通用计算机操控代理，首版涵盖 300 项长程任务与 18 款可控自研 Open 系列应用。 |
| **评测维度** | `桌面操作系统操控` · `网页交互执行` · `移动端 GUI 操控` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `网页与实时搜索` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `轨迹质量` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.34232v1) · [💻 代码](https://github.com/OS-Copilot/OS-Omni) · [🌐 项目](https://os-copilot.github.io/OS-Omni-Home/) · [📊 结构化结果 JSON](../data/results/os-omni.json) · [📚 引用 0](https://www.semanticscholar.org/paper/4812759c622f13d5e16e64ea9a2752aa4e5da54a) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [MyPCBench](mypcbench.md) · [OS-Marathon](os-marathon.md) · [WorkArena++](workarena-plus-plus.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/os-omni-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/os-omni-light.svg" />
  <img alt="OS-Omni 主轨道成绩对比图（Macro-Avg Success Rate (%)）" src="../assets/charts/os-omni-light.svg" width="100%" />
</picture>

<sub>Macro-Avg Success Rate (%) · 18 条已记录结果 · 8 个骨干模型 · 已记录最佳：68.5%（直连 · Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/os-omni.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、跨平台复位架构、18款 Open 系列应用构造、实验设置、表1–8及结论，并核验官方项目页与 GitHub 仓库均可访问；未复现实验。

[arXiv:2611.34232v1](https://arxiv.org/html/2611.34232v1) · [Official code](https://github.com/OS-Copilot/OS-Omni)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

OS-Omni 将通用计算机操控代理（Generalist CUA）的评测对象从“单一操作系统的孤立能力”推进到“跨桌面、移动端与 Web 六大主流平台及跨设备协同的统一终态一致性”，直接检验模型是否在单平台过拟合而非具备跨系统通用性。

- **六大平台与跨设备统一编排**：OS-Omni v1 包含 300 项长程任务（Windows、Linux、macOS、iOS、Android、Web 各 48 项，外加 12 项跨设备桌面—Android 工作流）。跨平台任务采用单屏 `scrcpy` 方案，在 Ubuntu 或 Windows 桌面上直接映射伴随 Android 设备，使代理无需切换主机接口即可通过统一键鼠动作跨设备流转文件与同步状态。环境针对各平台实现确定性快照重置（Linux VM 快照、Windows 黄金镜像、macOS Tart VM 克隆、iOS 模拟器克隆、Android ADB 复位）。
- **18 款可控 Open 系列应用**：为消除商业服务账号封禁与接口漂移对复现性的破坏，作者自研 18 款可控应用（覆盖 180/300 任务，占 60%）：9 款跨平台消费应用（OpenShop、OpenNote、OpenTwitter、OpenBank、OpenDriver、OpenTrip、OpenFood、OpenNavigation、OpenPhotoEdit）与 9 款 Linux 浏览器承载的专业工具（OpenDoc、OpenSheet、OpenSlide、OpenMail、OpenFinance、OpenCode、OpenBlender、OpenWireshark、OpenZotero）。
- **相比前驱基准的演化**：相较 OSWorld（Linux 为主）、WindowsAgentArena（Windows）、MacArena（macOS）与 AndroidWorld（Android）各自割裂的动作接口与评价协议，OS-Omni 在同一任务规范与确定性终态状态信号（Office 文件、SQLite/plist、本地 API、`localStorage`、ADB 容器状态）下同步比较所有平台，且计划以每波 300 项任务持续滚动更新。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测统一采用纯截图观测（`screenshot_only`），每步向代理提供当前截图及最近 3 步动作与截图历史。单平台任务步数上限为 300 步（单步超时 180 秒），跨设备工作流上限为 300–650 步（单步超时 120 秒）。

- **动作空间与终态验证**：桌面端（Linux/Windows/macOS）共享 11 类标准键鼠与终止动作（`TAP`、`DOUBLE_TAP`、`RIGHT_CLICK`、`DRAG`、`SCROLL`、`TYPE_TEXT`、`KEYBOARD`、`HOTKEY`、`WAIT`、`DONE`、`FAIL`）；移动端按 Android/iOS 暴露 15 类触控、剪贴板、系统弹窗与 `LAUNCH_APP` 动作。评分完全依赖任务终态执行验证 `g(s_T)`，不依赖参考轨迹相似度，也不引入 LLM 裁判。
- **双口径聚合与人类对照**：论文同时报告 7 轨道等权 `Macro-Avg.` 与按 300 题等权的 `Micro-Avg.`，并组织未预先接触任务的常规软件用户完成全套任务建立人类参考基线（各平台一致稳定在 72.6%–83.3%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表1（OS-Omni v1，300 项任务：6 大平台各 48 项 + 12 项跨设备工作流）：纯截图模式、最近 3 步历史窗口、单平台最多 300 步（跨设备 300–650 步），确定性终态评分。

| 模型 / 代理 | Linux（%） | Windows（%） | macOS（%） | iOS（%） | Android（%） | Web（%） | 跨平台（%） | Macro-Avg（%） | Micro-Avg（%） |
|---|---|---|---|---|---|---|---|---|---|
| Human Performance | 74.6 | 78.4 | 79.8 | 75.2 | 72.6 | 76.9 | 83.3 | 77.3 | 76.5 |
| Claude Opus 5.5 | 85.4 | 62.5 | 54.2 | 41.7 | 81.3 | 70.8 | 83.3 | 68.5 | 66.7 |
| GPT-6-Astra | 89.6 | 66.7 | 50.0 | 33.3 | 77.1 | 87.5 | 58.3 | 66.1 | 67.0 |
| Gemini 4 Argon | 95.8 | 58.3 | 39.6 | 18.8 | 66.7 | 81.3 | 50.0 | 58.6 | 59.7 |
| DeepSeek V4.1 Flash | 62.5 | 22.9 | 16.7 | 12.5 | 41.7 | 22.9 | 33.3 | 30.4 | 30.0 |
| GLM-5.3-753B | 68.8 | 6.3 | 8.3 | 10.4 | 8.3 | 45.8 | 16.7 | 23.5 | 24.3 |
| Kimi K3 2.8T | 50.0 | 20.8 | 4.2 | 12.5 | 16.7 | 25.0 | 25.0 | 22.0 | 21.7 |
| Qwen 3.8 Max | 6.3 | 6.3 | 4.2 | 12.5 | 31.3 | 6.3 | 25.0 | 13.1 | 11.7 |
| Qwen 3.8 27B | 0.0 | 0.0 | 2.1 | 6.3 | 0.0 | 0.0 | 0.0 | 1.2 | 1.3 |
| Qwen 3.8 9B | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |

来源：[表 1（OS-Omni v1）](https://arxiv.org/html/2611.34232v1)。

- **结果支持的核心结论**：最强通用代理仍落后人类参考 8.8 个百分点（Claude Opus 5.5 Macro-Avg 68.5% vs 人类 77.3%）；Micro-Avg 上 GPT-6-Astra（67.0%，201/300）与 Claude Opus 5.5（66.7%，200/300）几乎打平，但后者在 12 项跨平台协同任务上以 83.3% 追平人类、大幅领先 GPT-6-Astra（58.3%）与 Gemini 4 Argon（50.0%）。开源与轻量模型出现断崖式滑坡，DeepSeek V4.1 Flash 仅 30.4%，Qwen 3.8 27B/9B 接近零分。
- **剧烈的操作系统鸿沟**：三大前沿闭源模型在 Linux 上全部超越人类（Gemini 4 Argon 高达 95.8% vs 人类 74.6%），却在 Apple 生态断崖下跌——最佳模型在 iOS（41.7%）和 macOS（54.2%）仍分别落后人类 33.5 与 25.6 个百分点，证明单一 Linux 榜单分数严重高估了通用计算机操控泛化能力。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

OS-Omni v1 揭示了跨平台泛化的核心断层，但其当前分数受限于首版任务配比、截断历史窗口与硬件复现门槛。

- **边界与混杂因素**：第一，跨平台轨道目前仅含 12 项任务，在 Macro-Avg 中每道题权重为单平台题的 4 倍，放大了少数题目的胜负波动；第二，默认观测仅向代理提供最近 3 步截图历史，对超长程任务的状态记忆施加了架构约束，可能系统性压低缺乏外置记忆模块的模型得分；第三，60% 任务运行于自研 Open 系列可控克隆应用，虽保障复现却与真实商业软件的动态弹窗/权限生态存在差距；第四，完整复现需同时配备 Apple 硬件（macOS/iOS）与已激活 Windows 镜像。
- **未覆盖缺口与下一步控制**：后续波次应扩充跨设备协同任务规模并引入真正跨 macOS–iOS 与 Windows–Android 双向流转任务，增设更长历史窗口及 GUI+CLI 混合模式对照，并持续公开版本化的初始化故障与平台系统错误率。
<!-- EVIDENCE:limitations:END -->
