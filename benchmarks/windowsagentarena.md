# WindowsAgentArena：云端并行真实 Windows 11 桌面智能体基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-09-12` · [原始来源](https://arxiv.org/html/2409.08264)<br>
> **Navi (UIA + OmniParser) / GPT-4V-1106 — Overall SR (154 tasks): 19.5%** (首版最佳；Office 0.0% / Coding 27.3%)；**Navi (UIA + OneOCR) / GPT-4o — Overall SR (154 tasks): 13.3%** (GPT-4o 最佳配置)；**Human — Overall SR (154 tasks): 74.5%** (人类参考上限)<br>
> <sub>表4，WindowsAgentArena 全部 154 项 Windows 11 任务（6 大领域），系统消融 UIA 无障碍树 × 视觉解析器（Pytesseract+GroundingDINO / OneOCR / OmniParser）× 4 款多模态模型；人类基线 74.5%。<em>约三分之二任务移植自 OSWorld Ubuntu（办公仍用 LibreOffice 而非商业 Microsoft Office），且缺乏统一维护的官方第三方审核实时榜单。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](windowsagentarena.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/windowsagentarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · ↗ 过渡 (Transition) · `2024-09-12` |
| **核心考察** | 微软研究院推出的云端可扩展真实 Windows 11 桌面智能体基准，覆盖 11 款应用与 6 大领域共 154 项可执行状态验证任务，开创 Azure 容器并行 20 分钟跑完全套的评测架构与 Navi 基线。 |
| **评测维度** | `桌面操作系统操控` · `视觉定位与元素识别` · `环境状态核验` · `长程多步界面规划` · `文档与语料库` · `网页与实时搜索` · `代码与研究仓库` · `多模态与 GUI` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2409.08264) · [💻 代码](https://github.com/microsoft/WindowsAgentArena) · [🌐 项目](https://microsoft.github.io/WindowsAgentArena/) · [📊 结构化结果 JSON](../data/results/windowsagentarena.json) · [📚 引用 267](https://www.semanticscholar.org/paper/39c5b07079e3b92aca9629d7cce694f276b9d9c6) |
| **相关评测** | [OSWorld](osworld.md) · [OSWorld-Verified](osworld-verified.md) · [OSWorld-Science](osworld-science.md) · [TerminalWorld Multimodal](terminalworld-multimodal.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/windowsagentarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/windowsagentarena-light.svg" />
  <img alt="WindowsAgentArena 主轨道成绩对比图（Success Rate (%)）" src="../assets/charts/windowsagentarena-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 12 条已记录结果 · 3 个骨干模型 · 已记录最佳：19.5%（Navi (UIA + OmniParser) / GPT-4V） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/windowsagentarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 ICML 2025 原文 Windows 11 虚拟机容器化与 Azure 并行架构、154 题完整任务清单、Navi 多模态代理消融（表 4）、人类评估分析（表 8–9）及附录 A–D，并核验微软官方仓库；未复现实验。

[arXiv:2409.08264v2](https://arxiv.org/html/2409.08264) · [Official code](https://github.com/microsoft/WindowsAgentArena)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

WindowsAgentArena（Bonatti et al., Microsoft Research, ICML 2025）填补了 OSWorld 以 Ubuntu Linux 为主、Windows 仅含 43 题分析集的生态空白，在可复现容器化 **真实 Windows 11 虚拟机** 上构建 **154 项**端到端任务，覆盖 11 款常见 Windows 软件与 6 大领域：办公（LibreOffice Writer/Calc 43 题）、网页浏览（Edge/Chrome 30 题）、Windows 系统（资源管理器/设置 24 题）、编程（VS Code 24 题）、媒体播放（VLC 21 题）与实用工具（记事本/时钟/画图 12 题）。

- **50 路 Azure 云端并行评测范式**：针对桌面 VM 串行评测动辄耗时一整天的痛点，团队将 Windows 11 虚拟机封装进支持 KVM 嵌套虚拟化的 Docker 容器并原生接入 Azure ML 并行调度，**将全部 154 题完整评测压缩至约 20 分钟**——这一云端并行架构随后直接启发了 XLANG Lab 对 OSWorld-Verified 的 AWS 50× 并行升级。
- **相比既有基准的演化**：除将真实 OS 评测引入全球约 70% 市占率的 Windows 生态与专属 **Windows UI Automation（UIA）树**之外，论文同步推出多模态代理 **Navi** 并系统消融视觉屏幕解析器（含微软 `OmniParser`），证实“结构化 UIA 树 + 视觉图标解析”的协同价值。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

WindowsAgentArena 继承 OSWorld 的任务 JSON 初始化与设备状态后处理验证范式，并在表 4 中进行了极具诊断价值的 24 组模态×模型析因消融。

- **动作空间与双奖励机制**：`Computer` 动作类提供鼠标（`move_id`/`move_abs`/点击/滚轮）、键盘（`write`/`press`）、剪贴板（`copy_text`/`copy_image`/`paste`）及窗口/程序切换（`open_program`/`switch_to_application`）；评测器检查最终 VM 文件、配置或视觉图像相似度，给出二元 `{0, 1}` 或连续 `[0, 1]` 奖励。
- **模态析因控制**：表 4 严格交叉 2 种 UIA 开关（有/无 Windows UIA 树）× 3 套视觉解析管线（开源 `Pytesseract + Grounding DINO`、闭源 `OneOCR + 专有检测` 与微软 `OmniParser`）× 4 款多模态骨干（`Phi3-V`、`GPT-4o-mini`、`GPT-4o`、`GPT-4V-1106`），在完全统一的环境与步数下揭示了视觉解析质量对桌面代理的决定性影响。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表4：WindowsAgentArena 全部 154 项真实 Windows 11 任务在 6 大应用领域及总成功率（%），对比是否接入 Windows UIA 树与三类视觉解析管线（Pytesseract+Grounding DINO、OneOCR、OmniParser）。

| Navi 观测配置与模型 | Office（%） | Web（%） | Win系统（%） | Coding（%） | Media（%） | 工具（%） | 总成功率（%） |
|---|---|---|---|---|---|---|---|
| Human | 75.8 | 76.7 | 83.3 | 68.4 | 42.8 | 91.7 | 74.5 |
| UIA + OmniParser / GPT-4V-1106 | 0.0 | 27.3 | 33.3 | 27.3 | 30.3 | 8.3 | 19.5 |
| UIA + OneOCR / GPT-4o | 0.0 | 20.0 | 29.2 | 9.1 | 25.3 | 0.0 | 13.3 |
| UIA + OneOCR / GPT-4V-1106 | 0.0 | 26.3 | 16.7 | 17.4 | 19.3 | 0.0 | 13.1 |
| UIA + Pytesseract+GDINO / GPT-4V-1106 | 0.0 | 13.3 | 25.0 | 13.0 | 28.9 | 8.3 | 13.1 |
| No-UIA + OmniParser / GPT-4V-1106 | 2.3 | 23.6 | 20.8 | 8.3 | 20.0 | 0.0 | 12.5 |
| No-UIA + OneOCR / GPT-4V-1106 | 2.3 | 13.7 | 16.7 | 13.6 | 19.3 | 8.3 | 11.3 |
| UIA + Pytesseract+GDINO / GPT-4o | 0.0 | 10.0 | 29.2 | 8.3 | 14.6 | 0.0 | 9.8 |
| No-UIA + OmniParser / GPT-4o | 0.0 | 6.7 | 30.3 | 4.3 | 15.3 | 8.3 | 9.4 |
| UIA + OmniParser / GPT-4o | 0.0 | 13.7 | 29.2 | 0.0 | 10.3 | 0.0 | 8.6 |
| UIA + OneOCR / GPT-4o-mini | 0.0 | 7.3 | 20.8 | 8.3 | 9.8 | 0.0 | 7.3 |
| UIA + OneOCR / Phi3-V | 0.0 | 6.7 | 8.3 | 4.5 | 5.0 | 0.0 | 4.0 |

来源：[Table 4 (Section 4.2)](https://arxiv.org/html/2409.08264)。

- **UIA 树与 OmniParser 协同效应**：表 4 显示，纯视觉无 UIA 的 `GPT-4V-1106 + Pytesseract+GDINO` 仅 **8.6%**，接入 UIA 树升至 **13.1%**，再替换为 `OmniParser` 达到首版最高 **19.5%**（其中 Windows 系统 33.3%、VLC 媒体 30.3%、Web 27.3%、VS Code 27.3%），但仍与人类 **74.5%**（平均 8.1 步）相距甚远；值得注意的是，全部 24 组配置中有 22 组在 43 道 **LibreOffice Office** 任务上得 **0.0%**，凸显复杂文档与表格操控的极端难度。
- **模型差异与后续进展**：有趣的是在相同 `UIA + OmniParser` 下 `GPT-4V-1106`（19.5%）反超 `GPT-4o`（8.6%），作者指出不同模型对密集 SoM 标记的遵循稳定性差异显著；后续原生 GUI 强化学习模型（如 2025 年 `UI-TARS-1.5-7B` 在 50 步下报告 ~42.1%）虽显著超越 Navi 基线，但整体仍远未饱和。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

WindowsAgentArena 在 Windows 生态工程化与云端并行架构上影响深远，但在任务原创性与长期榜单治理上存在不足。

- **边界与混杂因素**：第一，约三分之二任务移植自 OSWorld Ubuntu，且受商业软件版权限制办公套件仍采用 LibreOffice Writer/Calc 而非真实 Windows 用户高频使用的 Microsoft Word/Excel/PowerPoint；第二，人类基线（74.5%）仅由单名普通 Windows 用户耗时约 1.5 小时测得，跨受试者方差未量化；第三，缺少类似 OSWorld-Verified 的官方集中审核实时排行榜，导致后续论文（如 15 步 vs. 50 步、不同任务子集）对比困难。
- **未覆盖缺口与下一坐标**：未来需补充原生商业软件（Microsoft Office、Adobe、CAD）与企业多应用权限/安全场景，并建立带严格步数与输入通道标签的集中核验榜单，同时与 **OSWorld-Verified** 与 **ScreenSpot-Pro** 交叉验证跨 OS 泛化。
<!-- EVIDENCE:limitations:END -->
