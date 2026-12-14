# MacAgentBench：面向框架增强与混合 GUI+CLI 的真实 macOS 桌面代理基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-06-21` · [原始来源](https://arxiv.org/html/2606.22557v1)<br>
> **OpenClaw / Claude Opus 4.6 — Pass@1 (676 tasks): 73.7%** (全表框架增强最佳（Pass^4 58.6%）)；**AgentS3 / Claude Opus 4.6 — Pass@1 (676 tasks): 66.9%** (AgentS3 最佳（无技能子集 48.8% 反超 OpenClaw）)；**Pure GUI / GPT-5.4 — Pass@1 (676 tasks): 58.4%** (纯 GUI 基线最佳（Pass^4 36.7%）)<br>
> <sub>表3，MacAgentBench 676 项任务、50 步上限，横跨纯 GUI、AgentS3 与 OpenClaw 三类框架与 16 个模型。<em>OpenClaw 依赖预置技能库（表 4 技能覆盖任务 89.4% vs 无技能任务 45.6%），不可与无技能纯 GUI 基线直接混排；容器化 QEMU 缺乏 Apple GPU 硬件加速。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](macagentbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/macagentbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-06-21` |
| **核心考察** | 基于轻量级 Docker-QEMU 容器构建的 676 项真实 macOS 桌面代理基准（25 款应用、近 60% 混合 GUI+CLI），以确定性规则与 5 维检查点横向解耦骨干模型、代理框架（纯 GUI / AgentS3 / OpenClaw）与预置技能库效应。 |
| **评测维度** | `桌面操作系统操控` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `代码与研究仓库` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2606.22557v1) · [💻 代码](https://github.com/JetAstra/MacAgentBench) · [📊 结构化结果 JSON](../data/results/macagentbench.json) · [📚 引用 6](https://www.semanticscholar.org/paper/48120160e07740d1d200fd5d568ad8088a3b9f3a) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [AgenticVBench Pro](agenticvbench-pro.md) · [ShellOrScreen](shellorscreen.md) · [WindowsWorld](windowsworld.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/macagentbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/macagentbench-light.svg" />
  <img alt="MacAgentBench 主轨道成绩对比图（Pass@1 (%)）" src="../assets/charts/macagentbench-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 18 条已记录结果 · 7 个骨干模型 · 已记录最佳：73.7%（OpenClaw / Claude Opus 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/macagentbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 Docker-QEMU 写时复制架构、676 项任务构造、三框架 × 16 模型实验、技能消融表 4、五维检查点表 5 及局限性章节，并核验官方 GitHub 仓库可访问；未复现实验。

[arXiv:2606.22557v1](https://arxiv.org/html/2606.22557v1) · [Official code](https://github.com/JetAstra/MacAgentBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比此前将代理强行锁定在“纯截图—键鼠循环”与“单次二值通过”的桌面基准，MacAgentBench 以**环境开放性（Environment Openness）**为核心原则，将真实部署中广泛使用的框架能力（Shell、AppleScript、可访问性 API 与预置技能库）及跨试验可靠性正式纳入可控评测对象。

- **676 项混合 GUI+CLI 任务与写时复制容器底盘**：依托 Docker-QEMU 写时复制（Copy-on-Write）差分镜像技术，MacAgentBench 将单个 macOS 容器启动耗时压至约 30 秒、运行增量磁盘仅 1 GB（相较 macOSWorld AWS 裸金属 15 分钟与 macOSArena 全量 40 GB 拷贝大幅提升并行效率）。基准涵盖 25 款 macOS 应用共 676 项任务（近 60% 同时涉及 GUI 与 CLI 交互），全部采用确定性规则脚本评测。
- **五维多应用检查点与可靠性三重指标**：针对多应用任务，基准按 `Research`、`App State`、`Content`、`File Ops`、`Sys Config` 五类能力标注细粒度检查点，并同步度量单次成功率（`Pass@1`）、4 次至少成功 1 次（`Pass@4`）以及 4 次全部稳定成功（`Pass^4`），暴露单次得分相近但一致性悬殊的真实差距。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在全部 676 题上采用统一 50 步上限，交叉比较 3 种部署范式与 16 个模型（3 个闭源旗舰 + 5 个开源通用 VLM + 8 个原生 GUI 专用模型）：

- **三类框架控制**：（1）纯 GUI 基线（`/`），仅允许截图观测与键鼠操作（16 个模型全测）；（2）多智能体协作框架 `AgentS3`（8 个通用 VLM）；（3）容器内原生代理框架 `OpenClaw`（8 个通用 VLM，可直接访问 Shell、AppleScript 与表 8 所列预置技能库）。原生 GUI 模型因无法稳定输出工具调用格式，仅测纯 GUI 基线。
- **技能覆盖消融控制（表 4）**：作者将任务明确划分为“预置技能覆盖（w/ Skill）”与“无技能覆盖（w/o Skill）”两子集，专门剥离技能库红利与框架架构优劣。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表3（MacAgentBench 全部 676 项任务，50 步上限，4 轮试验统计 Pass@1 / Pass@4 / Pass^4）：同步对比容器内混合框架 OpenClaw、多智能体框架 AgentS3 与纯截图键鼠基线（/）。

| 框架 / 模型 | Pass@1（%） | Pass@4（%） | Pass^4（%） | 平均步数 | 平均成本（$） |
|---|---|---|---|---|---|
| OpenClaw / Claude Opus 4.6 | 73.7 | 85.2 | 58.6 | 8.6 | 1.35 |
| AgentS3 / Claude Opus 4.6 | 66.9 | 82.2 | 50.3 | 10.0 | 1.30 |
| OpenClaw / Gemini 3.1 Pro | 63.3 | 82.8 | 40.2 | 6.6 | 0.27 |
| OpenClaw / GPT-5.4 | 60.7 | 82.8 | 38.5 | 6.5 | 0.40 |
| AgentS3 / GPT-5.4 | 58.9 | 79.3 | 36.7 | 10.2 | 0.66 |
| Pure GUI / GPT-5.4 | 58.4 | 79.9 | 36.7 | 13.2 | 0.36 |
| AgentS3 / Gemini 3.1 Pro | 54.3 | 70.4 | 37.9 | 8.1 | 0.36 |
| AgentS3 / Qwen3VL-235B-A22B | 46.7 | 68.6 | 27.2 | 13.3 | 0.14 |
| OpenClaw / Qwen3VL-235B-A22B | 46.0 | 63.9 | 28.4 | 8.4 | 0.07 |
| Pure GUI / Claude Opus 4.6 | 39.2 | 48.5 | 28.4 | 27.1 | 0.98 |
| Pure GUI / Gemini 3.1 Pro | 34.2 | 47.9 | 21.9 | 26.5 | 0.49 |
| Pure GUI / OpenCUA-32B | 18.8 | 34.9 | 7.7 | 20.1 | – |

来源：[表 3、表 4 与表 5](https://arxiv.org/html/2606.22557v1)。

- **结果支持的核心结论**：第一，框架显著改变模型排序——在纯 GUI 下 `GPT-5.4`（58.4%）大幅领先 `Claude Opus 4.6`（39.2%）和 `Gemini 3.1 Pro`（34.2%），但在接入 `OpenClaw` 后 Claude 跃升至 73.7%（+34.5 点）反超 GPT-5.4（60.7%）；第二，**技能消融揭示真实归因（表 4）**：OpenClaw 仅在有预置技能覆盖的子集领先（Opus 4.6 达 89.4% vs AgentS3 84.3%），而在**无技能子集**上反而落后于 AgentS3（Opus 4.6 45.6% vs 48.8%；GPT-5.4 33.8% vs 41.9%，且纯 GUI GPT-5.4 反而达 45.6%），且 InternVL3.5 在 OpenClaw 下因工具格式崩溃彻底归零（0.0%）。
- **稳定性断层**：OpenClaw 上 Claude Opus 4.6 与 GPT-5.4 的 `Pass@4` 上限十分接近（85.2% vs 82.8%），但严格四连胜 `Pass^4` 拉开 20.1 个百分点（58.6% vs 38.5%），证明生产级可靠性远落后于单次采样表现。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

MacAgentBench 首次在 macOS 上系统拆解了模型、框架与技能库三重变量，但在虚拟化保真度与版本生命周期上仍存在固有限制。

- **边界与混杂因素**：第一，macOS Tahoe 26 运行于无 Apple GPU 硬件加速的 Docker-QEMU 环境中，尽管作者排除了渲染差异影响结果的任务，仍无法覆盖依赖 Metal/GPU 的专业图形或视频编辑流程；第二，确定性规则脚本强绑定 macOS Tahoe 26 的 AppleScript 接口与 UI 层级，跨大版本升级维护成本高；第三，开源原生 GUI 模型无法接入 AgentS3/OpenClaw，限制了专用 GUI 骨干与通用 VLM 在同等框架下的直接比较。
- **未覆盖缺口与下一步控制**：后续基准应构建“无技能纯框架编排”与“标准化技能集”双控对照，纳入需要 GPU 加速的真实创意软件工作流，并将 `Pass^4` 稳定性与成本前沿作为核心对比维度。
<!-- EVIDENCE:limitations:END -->
