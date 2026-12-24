# OSWorld-Science：面向专业科研软件学习与操控的计算机代理基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-09-30` · [原始来源](https://arxiv.org/html/2609.39903v1)<br>
> **Claude Fable 5.1 — Mean Partial Score (146 tasks): 73.7%** (首版最佳（二值通过率 56.8%，仅 3 次 VOID）)；**Claude Opus 5 — Mean Partial Score (146 tasks): 57.9%** (次佳（二值通过率 46.6%）)；**GPT-6 Astra — Mean Partial Score (146 tasks): 57.4%** (高能效对照（二值 45.9%，仅 12.3K 输出 token）)<br>
> <sub>OSWorld-Science v2026.09 全部 146 项任务（论文 Section 4 / 图 3(b) 与官方榜单 results_146.json），12 个多模态模型在默认推理强度下评测。<em>122/146（83.6%）任务允许 CLI 接入，模型在统计等任务中大量通过 Shell 绕过 GUI；学科分布不均且坐标框架失配（1920×1080）在弱模型上导致大量失靶。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](osworld-science.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/osworld-science.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-09-30` |
| **核心考察** | 面向专业科研软件操控的计算机代理基准，覆盖 7 大学科、14 套科研软件与 146 项科学家共创任务，以确定性科学工件部分分验证器与多维消融评估 12 个前沿多模态模型的 GUI/CLI 协同科研执行能力。 |
| **评测维度** | `桌面操作系统操控` · `视觉定位与元素识别` · `环境状态核验` · `长程多步界面规划` · `文档与语料库` · `代码与研究仓库` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2609.39903v1) · [💻 代码](https://github.com/DiscoAILab/OSWorld-Science) · [📦 数据](https://huggingface.co/datasets/SciAILab/OSWorld-Science-data) · [🌐 项目](https://discoailab.github.io/osworld-science-page/) · [📊 结构化结果 JSON](../data/results/osworld-science.json) · [📚 引用 8](https://www.semanticscholar.org/paper/5405a44e58f5674466ab15f4d717b55824b02141) |
| **相关评测** | [WindowsAgentArena](windowsagentarena.md) · [OSWorld](osworld.md) · [OSWorld-Verified](osworld-verified.md) · [TerminalWorld Multimodal](terminalworld-multimodal.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/osworld-science-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/osworld-science-light.svg" />
  <img alt="OSWorld-Science 主轨道成绩对比图（Mean Partial Score (%)）" src="../assets/charts/osworld-science-light.svg" width="100%" />
</picture>

<sub>Mean Partial Score (%) · 19 条已记录结果 · 12 个骨干模型 · 已记录最佳：73.7%（OSWorld-Science Harness / Claude Fable 5.1） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/osworld-science.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、7 学科 14 套科研软件任务分布、Section 4 主结果、表 1–25 消融与轨迹审计，并核验官方项目页 `osciData.js` 完整 12 模型数据、GitHub 仓库与 HuggingFace 数据集均可访问；未复现实验。

[arXiv:2609.39903v1](https://arxiv.org/html/2609.39903v1) · [Official leaderboard (v2026.09, 146 tasks)](https://discoailab.github.io/osworld-science-page/) · [Official code](https://github.com/DiscoAILab/OSWorld-Science)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比日常办公类 OSWorld 与纯命令行 Terminal-Bench-Science，OSWorld-Science 将计算机操控评测引入真实一线科学研究软件场景，重点检验代理能否在面对高学习曲线、异构科学数据与图形—脚本混合界面时生成经专业标准核验的科研工件。

- **7 大学科、14 套真实科研软件与 146 项专家共创任务**：基准围绕科学家认可的高价值难题构建，论文主版本（`v2026.09`）含 146 项任务（GitHub 后续扩展至 164 项）：化学 43 题（29.5%，ChemDraw、ASKCOS、PDF 提取）、物理 31 题（21.2%，OpenFOAM、ANSYS Fluent、CIAO+DS9）、医学 26 题（17.8%，QuPath 病理切片、Weasis、3D Slicer）、统计 20 题（13.7%，SAS/R）、生物 18 题（12.3%，EEGLAB、PyMOL/MNOVA）、地理信息 6 题（4.1%，QGIS）与语言学 2 题（1.4%，Praat 语音标注）。
- **工件级确定性部分分与防污染水印**：全部 146 题均要求视觉截屏观测，其中 122 题（83.6%）支持 GUI+CLI 混合操作、24 题（16.4%）为纯 GUI。确定性执行评分器直接解析分子结构、病理分割掩码、FITS 天文表、CFD 仿真输出、QGIS 矢量图层与 Praat TextGrid 边界，按任务规则给予 `[0, 1]` 部分分（无输出/超限记 VOID=0），并在数据集嵌入防训练污染水印。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测基于统一 OSWorld 科学评估脚手架，在 12 个主流闭源与开源多模态模型上以默认推理强度执行全部 146 题（其中 GPT-5.6 sol 缺 6 题 QGIS）。

- **多维控制消融（表 1–7）**：除全集 12 模型矩阵外，论文在 23 项 QuPath 病理任务（`QuPath-Bench`，100 步上限）上对 Claude Opus 5 与 Sonnet 5 进行了精细单变量扫描：推理强度（`low` 到 `max`，Opus 5 由 42.7% 升至 59.7%，但输出 token 暴增近 10 倍）、历史窗口长度（`w=1,3,5,10,15`，Opus 5 在 `w=10` 达峰 57.0%）、以及六语种提示（英/中/日/西/法/泰，Opus 5 日语 53.1% 最高、中文仅 29.7%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

OSWorld-Science v2026.09 全部 146 项科研任务（默认推理强度，VOID 运行计 0 分；论文 Section 4 / 图 3(b) 与官方榜单 results_146.json 完全对齐）：报告平均部分分（%）、完全二值通过率（%）、VOID 次数与单任务平均输出 token。

| 模型 | 平均部分分（%） | 二值通过率（%） | VOID 次数 | 平均输出 Token |
|---|---|---|---|---|
| Claude Fable 5.1 | 73.7 | 56.8 | 3 | 21020 |
| Claude Opus 5 | 57.9 | 46.6 | 9 | 80000 |
| GPT-6 Astra | 57.4 | 45.9 | 4 | 12298 |
| GPT-5.6 sol | 50.1 | 39.7 | 8 | 14044 |
| GPT-5.6 terra | 31.8 | 20.5 | 11 | 19006 |
| Kimi K3 | 30.2 | 22.6 | 58 | 109298 |
| Claude Sonnet 5 | 26.3 | 20.5 | 73 | 63844 |
| GPT-5.6 luna | 22.6 | 14.4 | 19 | 22515 |
| Gemini 3.1 Pro | 17.2 | 13.7 | 79 | 156737 |
| Qwen-CUA | 15.8 | 8.2 | 90 | 41189 |
| Qwen3.7-Plus | 15.2 | 8.2 | 93 | 29028 |
| MiniMax M3 | 13.0 | 6.8 | 84 | 27503 |

来源：[论文 Section 4 / 图 3(b)](https://arxiv.org/html/2609.39903v1) 及 [官方 v2026.09 榜单（results_146.json）](https://discoailab.github.io/osworld-science-page/)。

- **结果支持的核心结论**：`Claude Fable 5.1` 以 73.7% 平均部分分（56.8% 完全通过率、仅 3 次 VOID、约 21K 输出 token）大幅领跑，`Claude Opus 5`（57.9%）与 `GPT-6 Astra`（57.4%，仅耗 12.3K 输出 token）位列第二梯队。但一旦按学科拆解，排序剧烈洗牌：化学任务上最强模型仅达约 44%（Fable 5.1）与 39%（Opus 5），而 GPT-6 Astra 在医学影像/地理信息领先（约 69%）并在语言学满分，却在化学仅约 6%。
- **“零交付物”与接口偏置诊断**：表 8 统计全集 1,530 次运行仅 402 次（26.3%）获满分，其余失败运行中高达 **60.6%（667/1,100）根本未产出可评工件**（ANSYS 达 90%、OpenFOAM 达 73%）。同时表 14 揭示在 20 题统计任务（240 次运行）中，模型在 214 次运行里完全绕开 SAS Studio/RStudio GUI 直接用 Shell 完成，且地理信息 53 次失败中有 18 次源自弱模型未能遵循 `1920×1080` 像素坐标系。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

OSWorld-Science 为科研软件 CUA 提供了极具深度的工件与轨迹剖析，但学科权重失衡与 CLI 绕道效应要求谨慎解读总分。

- **边界与混杂因素**：第一，任务规模在七大学科间分布不均（化学 43 题、语言学仅 2 题），微观均分高度受化学与统计权重支配；第二，83.6% 任务开放 CLI 接入，表 14–16 显示强模型大量靠命令行绕过专业软件 GUI，使得总分混合了终端编程能力与真正图形界面学习能力；第三，ANSYS 与 Mnova 等商业许可软件导致部分轨迹与环境难以无门槛全量公开；第四，不同模型对 `1920×1080` 坐标约定的适配缺陷（表 12 Cause A）显著拉低了 Qwen 与 Gemini 3.1 Pro 在纯视觉点击任务上的分数。
- **未覆盖缺口与下一步控制**：后续评估应将严格纯 GUI 轨道与 GUI+CLI 混合轨道分离报告，同步披露七学科宏平均分，并扩大生物、地理信息与语言学等长尾学科及闭环多步科学实验（建模—仿真—调参—可视化）覆盖度。
<!-- EVIDENCE:limitations:END -->
