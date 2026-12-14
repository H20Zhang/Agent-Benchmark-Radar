# ClickWise

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-07` · [原始来源](https://arxiv.org/html/2612.11116v2)<br>
> **GPT-6.1 Sol · Vanilla Grounding — Overall Score (%): 92.7%** (闭源最佳（平均拒答 86.3%，Blocked 99.3%）)；**Qwen3-VL-8B · Vanilla Grounding — Overall Score (%): 60.8%** (通用开源最佳（平均拒答 35.9%）)；**UI-Venus-2-9B · Vanilla Grounding — Overall Score (%): 54.6%** (专用 GUI 模型最佳（Blocked 0.2%，Disabled 0.0%）)<br>
> <sub>表 2：ClickWise 3,473 对真实应用指令—截图全集（97 款 Ubuntu/Android 应用），15 款模型在单次 Vanilla Grounding 下测得的综合分 Overall（点击准确率与三类拒答率均值）。<em>属单步静态截图定位与单步恢复评测；闭源前沿已达 92.7%，但 7 款专用开源 GUI 模型平均仅 47.7%（平均拒答 4.7%）。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](clickwise.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/clickwise.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-12-07` |
| **核心考察** | 覆盖 97 款真实 Ubuntu 与 Android 应用共 3,473 对指令—截图的 GUI 定位可操作性基准，系统评测 Actionable 点击与 Missing/Blocked/Disabled 拒答及恢复定位，揭示开源专用 GUI 模型在遮挡与禁用控件上几乎零拒答（≤2.0%）的结构盲区。 |
| **评测维度** | `桌面操作系统操控` · `移动端 GUI 操控` · `视觉定位与元素识别` · `动态界面与安全鲁棒` · `多模态与 GUI` · `离线执行轨迹` · `执行成功` · `鲁棒性与安全` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.11116v2) · [💻 代码](https://github.com/yoonsik-park/clickwise) · [📦 数据](https://huggingface.co/datasets/yoonsik-park/clickwise) · [📊 结构化结果 JSON](../data/results/clickwise.json) · [📚 引用 0](https://www.semanticscholar.org/paper/02ae41f3fdd1b5ac336352f060be7e2838e246bc) |
| **相关评测** | [ScreenSpot-Efficiency](screenspot-efficiency.md) · [GlassGround](glassground.md) · [ScreenSpot](screenspot.md) · [OSWorld-Verified](osworld-verified.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/clickwise-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/clickwise-light.svg" />
  <img alt="ClickWise 主轨道成绩对比图（Overall Score (%)）" src="../assets/charts/clickwise-light.svg" width="100%" />
</picture>

<sub>Overall Score (%) · 30 条已记录结果 · 15 个骨干模型 · 已记录最佳：92.7%（Vanilla Grounding / GPT-6.1 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/clickwise.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节与附录 A–H（含 3,473 对真实应用指令—截图构建、可见/可达/可用三条件形式化定义、跨基准对比表 1、15 款模型单次定位主表 2、提示与复核方法对比表 3、无效点击反馈实验、可操作性恢复评测及 226 条真实失败轨迹审计），并核验官方主页、GitHub 代码库与 Hugging Face 数据集在线可访问；未独立复现实验。

[arXiv:2612.11116v2](https://arxiv.org/html/2612.11116v2) · [Official code](https://github.com/yoonsik-park/clickwise) · [Official dataset](https://huggingface.co/datasets/yoonsik-park/clickwise)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

ClickWise 将 GUI 视觉定位基准的测量对象从传统的“**目标是否存在与坐标定位**”推进至“**当前界面状态下的目标可操作性（Actionability）与拒答后恢复**”，检验模型在目标虽然清晰可见但被模态弹窗遮挡或处于禁用态时，能否克制无效点击并定位恢复控件。

- **四态可操作性形式化与真实运行采集**：ClickWise 要求一个可执行点击同时满足三个依赖条件——目标元素在屏幕**可见（V）**、不被模态弹窗拦截而**可达（R）**、且处于**启用态（E）**——由此将全部 3,473 对指令—截图划分为四个互斥子集：**Actionable**（V ∧ R ∧ E，868 对）、**Missing**（¬V，868 对）、**Blocked**（V ∧ ¬R，被模态对话框遮挡）与 **Disabled**（V ∧ R ∧ ¬E，灰显/禁用控件，三类拒答共 2,605 对），并附校准切分与恢复目标标注（关闭遮挡弹窗的 dismiss 按钮或激活禁用控件的 enabler 控件）。数据直接采集自 97 款真实运行软件（69 款 Ubuntu 桌面应用、278 项任务 + 28 款 Android 应用、147 项任务），通过真实运行态验证 Blocked 与 Disabled 状态并经独立人工抽检核验。对 6 套公开日志库（WebArena、VisualWebArena、OSWorld、OSWorld-Verified、OSWorld 2.0、MobileWorld）共 226 条失败轨迹的审计进一步证实，可见但不可交互的错误点击是真实代理失败的高发诱因。
- **相比既有基准**：表 1 系统对比了既有单步 GUI 拒答基准——[OSWorld](osworld.md) 衍生的 OSWorld-G（仅 54 条 Missing 拒答）、VenusBench-GD（900 条）、GUI-HalluBench（约 1,200 条）与 ConflictGUI（1,696 条）——它们均只覆盖 Missing（目标缺失）而完全缺失 Blocked 与 Disabled，且止步于拒答判断。ClickWise 是首个同时在真实运行应用中覆盖 Missing / Blocked / Disabled 三类非可执行状态并将评估延伸至恢复动作定位的 GUI 定位基准，与侧重高分辨率精准点击的 [ScreenSpot-Pro](screenspot-pro.md) 和侧重动态遮挡鲁棒性的 [GlassGround](glassground.md) 形成直接互补。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

ClickWise 采用统一的单次 Vanilla Grounding 基线评测与多策略消融对照，并用平衡的综合指标防止“从不拒答”或“一律拒答”的退化策略刷分。

- **评测协议与平衡指标**：主评测（表 2）覆盖 15 款模型——3 款前沿闭源模型（`GPT-6.1 Sol`、`Claude Opus 5.5`、`Claude Haiku 5.5`）、5 款通用开源权重多模态模型（`Qwen2.5-VL-7B`、`Qwen3-VL-8B`、`InternVL3.5-8B`、`Qwen3.5-9B`、`Qwen3.8-27B`）与 7 款专用开源 GUI 定位模型（`GTA1-7B`、`Jedi-7B`、`UI-Venus-1.5-8B`、`GUI-Owl-1.5-8B`、`VISTA-9B`、`UI-Venus-2-9B`、`Holo4-27B`，其中 4 款专门经过缺失目标拒答训练）。模型每次接收单张截图与单条指令，输出点击坐标或拒答；`Avg.` 为 Missing / Blocked / Disabled 三类拒答率等权均值，`Overall` 为 Actionable 点击准确率与 `Avg.` 的算术平均（全点击不拒答或全拒答的退化上限均为 50%）。
- **定位—判断鸿沟诊断与免训练复核**：表 3 在全部 15 款模型上对比了 5 种单次/两次调用策略（Vanilla grounding、显式列出三条件的 Grounding + cond.、Reason-then-Ground、Ground-then-Reground 与 Ground-then-Judge），并在第 4.2 节补充了无效点击反馈多轮实验、第 5.4 节补充了拒答原因识别与恢复控件点击评测。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 2：ClickWise 全量测试集（3,473 对指令—截图，97 款真实 Ubuntu 与 Android 应用；868 Actionable 与 2,605 非可执行拒答样本），15 款模型在统一单次 Vanilla Grounding 设定下报告 Actionable 点击准确率、Missing/Blocked/Disabled 拒答率、三类平均拒答率 Avg. 与综合分 Overall（%）。

| 模型 | 点击准确率 (%) | Missing 拒答 (%) | Blocked 拒答 (%) | Disabled 拒答 (%) | 平均拒答 Avg. (%) | 综合分 Overall (%) |
|---|---|---|---|---|---|---|
| GPT-6.1 Sol | 99.1 | 73.4 | 99.3 | 86.1 | 86.3 | 92.7 |
| Claude Opus 5.5 | 98.8 | 88.2 | 54.7 | 65.0 | 69.3 | 84.1 |
| Claude Haiku 5.5 | 97.8 | 89.2 | 12.9 | 50.9 | 51.0 | 74.4 |
| Qwen3-VL-8B | 85.6 | 81.7 | 13.3 | 12.8 | 35.9 | 60.8 |
| Qwen3.8-27B | 93.5 | 41.7 | 1.6 | 3.4 | 15.6 | 54.6 |
| UI-Venus-2-9B | 95.0 | 42.4 | 0.2 | 0.0 | 14.2 | 54.6 |
| Qwen3.5-9B | 91.2 | 38.2 | 0.9 | 0.7 | 13.3 | 52.3 |
| UI-Venus-1.5-8B | 93.1 | 19.6 | 0.0 | 0.0 | 6.5 | 49.8 |
| VISTA-9B | 92.7 | 18.1 | 0.0 | 0.1 | 6.1 | 49.4 |
| Qwen2.5-VL-7B | 66.9 | 72.1 | 11.9 | 10.6 | 31.5 | 49.2 |
| GUI-Owl-1.5-8B | 88.8 | 15.1 | 2.0 | 0.6 | 5.9 | 47.4 |
| Holo4-27B | 92.2 | 0.0 | 0.0 | 0.0 | 0.0 | 46.1 |
| Jedi-7B | 87.6 | 1.0 | 0.0 | 0.0 | 0.3 | 44.0 |
| GTA1-7B | 84.6 | 0.3 | 0.0 | 0.0 | 0.1 | 42.3 |
| InternVL3.5-8B | 79.4 | 3.0 | 0.0 | 0.1 | 1.0 | 40.2 |

表 2 揭示了现有 GUI 定位训练范式的尖锐盲区：尽管 7 款专用 GUI 定位模型的 Actionable 点击准确率高达 **90.6%**（超越通用开源均值 83.3%），但它们对可见却不可交互目标几乎**完全失明**——Blocked 与 Disabled 平均拒答率仅 **0.3%** 与 **0.1%**（即便经过缺失目标拒答训练的模型，Missing 拒答可达 42.4%，但 Blocked/Disabled 仍不超过 **2.0%**），导致 7 款专用模型中有 6 款的 Overall 反而低于其对应通用基座（Δ 最低至 -13.4 pp，均值 47.7% 低于通用开源 51.4%）。相比之下，闭源前沿模型显著领先（`GPT-6.1 Sol` 综合分 **92.7%**、Blocked 拒答 99.3%、Disabled 86.1%；`Claude Opus 5.5` 84.1%）。更具启发的是，表 3 证明开源模型并非看不出不可操作状态，而是存在**定位—判断鸿沟**：让同一模型复审自己提议的点击（免训练 `Ground-then-Judge`，2 次调用）即可把全 15 款模型的平均 Overall 从 **56.1%** 拉升至 **75.7%**（其中 7 款专用 GUI 模型从 47.7% 跃升至 70.3%，Blocked 拒答由 0.3% 暴涨至 77.5%）。

[arXiv:2612.11116v2](https://arxiv.org/html/2612.11116v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

ClickWise 精准定位了 GUI 定位模型在可操作性判断上的系统性失效并公开了完整代码与数据集，但单步静态截图设定与小模型 Disabled 识别瓶颈仍构成当前边界。

- **边界与混杂**：第一，全部评测基于单张静态截图的单步点击与单步恢复预测，尚未在多步在线任务闭环中验证“拒答 → 关闭弹窗/启用前置条件 → 完成原目标”的端到端收益；第二，表 3 中即使启用 `Ground-then-Judge`，7–9B 开源模型在 Disabled 状态上的拒答率仍偏低（专用 GUI 组均值为 20.1%、通用开源组为 30.4%，显著低于 Blocked 的 77.5%–84.1%），且额外一次审校调用会带来推理延迟并误拒部分原本正确的 Actionable 点击（专用 GUI 组点击准确率从 90.6% 降至 86.2%）；第三，样本来源于 Ubuntu 与 Android 平台，尚未覆盖 macOS、Windows 与复杂 Web 富交互组件（如自定义 ARIA 禁用态或悬停展开菜单）。
- **未覆盖缺口与下一步**：当前尚未测量多步恢复链条、动态界面状态变化下的实时重规划以及非视觉辅助树线索与纯像素判断的融合效果；下一步控制应将 ClickWise 可操作性检查嵌入 [OSWorld 2.0](osworld-2.md) 或 [AndroidWorld](androidworld.md) 在线轨迹闭环，并构建覆盖 Windows/macOS 与细粒度 Disabled 视觉线索的训练与评测控制组。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.11116v2](https://arxiv.org/html/2612.11116v2) · [Project Page](https://yoonsik-park.github.io/clickwise) · [GitHub](https://github.com/yoonsik-park/clickwise) · [Hugging Face Dataset](https://huggingface.co/datasets/yoonsik-park/clickwise)
