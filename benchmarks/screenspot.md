# ScreenSpot：跨平台纯视觉 GUI 定位基石基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-01-17` · [原始来源](https://arxiv.org/html/2401.10935)<br>
> **SeeClick (9.6B) — Overall Avg Accuracy: 53.4%** (Mobile Text 78.0% / Desktop Icon 30.0%)；**CogAgent (18B) — Overall Avg Accuracy: 47.4%** (最佳既有 GUI 基线)；**GPT-4V — Overall Avg Accuracy: 16.2%** (通用闭源基线)<br>
> <sub>表1，ScreenSpot 全量 6 子集（Mobile/Desktop/Web × Text/Icon-Widget）纯截图零 HTML 点击命中率（%），对比 6 个通用与 GUI 专用 LVLM。<em>ScreenSpot 面向常规消费级界面，后续 GUI 专用模型（如 UI-TARS、OS-Atlas 等）已将其推进至 ~90% 饱和区，且原版存在部分标注框噪声。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](screenspot.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/screenspot.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🏛️ 基石 (Foundation) · `2024-01-17` |
| **核心考察** | 跨移动（iOS/Android）、桌面（macOS/Windows）与网页三端的基石级纯视觉 GUI 定位基准，包含 600+ 截图与 1,200+ 人工指令，将文本元素与图标/控件定位显式解耦评测。 |
| **评测维度** | `桌面操作系统操控` · `网页交互执行` · `移动端 GUI 操控` · `视觉定位与元素识别` · `网页与实时搜索` · `多模态与 GUI` · `回答质量` · `执行成功` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2401.10935) · [💻 代码](https://github.com/njucckevin/SeeClick) · [📦 数据](https://huggingface.co/datasets/rootsautomation/ScreenSpot) · [📊 结构化结果 JSON](../data/results/screenspot.json) · [📚 引用 797](https://www.semanticscholar.org/paper/f9b39a6a7e40986b46f7796f3a805d70d7e3931a) |
| **相关评测** | [ScreenSpot-Efficiency](screenspot-efficiency.md) · [OS-Omni](os-omni.md) · [ClickWise](clickwise.md) · [VisualWebArena](visualwebarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/screenspot-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/screenspot-light.svg" />
  <img alt="ScreenSpot 主轨道成绩对比图（Average Grounding Accuracy (%)）" src="../assets/charts/screenspot-light.svg" width="100%" />
</picture>

<sub>Average Grounding Accuracy (%) · 6 条已记录结果 · 4 个骨干模型 · 已记录最佳：53.4%（直连 · SeeClick-9.6B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/screenspot.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 SeeClick（ACL 2024）原文 ScreenSpot 标注流程、表 1 主定位结果、表 2–5 下游代理相关性验证、局限性及附录 B–C，并核验官方代码与 HuggingFace 数据集；未复现实验。

[arXiv:2401.10935v2](https://arxiv.org/html/2401.10935) · [Official code](https://github.com/njucckevin/SeeClick) · [Public dataset mirror](https://huggingface.co/datasets/rootsautomation/ScreenSpot)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

ScreenSpot 随 SeeClick（Cheng et al., ACL 2024）提出，旨在摆脱早期视觉定位局限于 2017 年单一 Android 数据集（Rico）的困境，成为首个覆盖 **Mobile（iOS、Android）**、**Desktop（macOS、Windows）** 与 **Web（WebArena 典型站点）** 的多平台纯视觉 GUI 定位评测基准。

- **跨平台标注与文本/图标解耦**：由 4 名计算机硕博标注员在日常真实软件与网页操作中采集 600+ 张英文界面截图，人工框选 1,200+ 个可点击区域并撰写英文指令，并显式将目标划分为 **Text**（文字标签/按钮）与 **Icon/Widget**（无文本图标与控件）两大类。相比此前将规划与定位混为一谈的端到端代理评测，ScreenSpot 把“给定自然语言指令，仅看原始像素能否准确定位点击坐标”独立为可诊断的一等能力维度。
- **下游因果验证**：论文表 2–5 进一步在 MiniWoB（纯图像从 Qwen-VL 48.4% 升至 SeeClick 67.0%）、AITW（54.3% → 59.3%）与 Mind2Web 无 HTML（Cross-Task Step SR 13.3% → 25.5%）上证明，ScreenSpot 定位能力的提升直接转化为下游纯视觉 GUI 代理的性能增益，从此奠定了“视觉定位器（Grounder）+ 规划器（Planner）”解耦研究范式。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

ScreenSpot 采用简洁确定性的点落框判定协议，不依赖任何 DOM、HTML 或无障碍树信息。

- **判定口径与格式差异**：模型仅接收整张原始界面截图与单条英文操作指令，预测归一化 `[0, 1]` 点击坐标 `(x, y)`（或预测边界框并取其中心点，如 CogAgent），当预测点落入人工标注目标边界框内即判为正确，最终报告 6 个子集准确率及其等权均值。
- **公平比较控制**：原文严格遵循各基线官方推荐提示模板（如 CogAgent 随机官方 grounding 提示、GPT-4V 遵循 Yang et al. 定位提示）；同时须注意，后续研究（OS-Atlas 提出清洗版 **ScreenSpot-v2**）修正了原版约 11% 的框标误差与重复指令，因此在引用 2024–2026 后续高分模型时必须明确区分原始 ScreenSpot（v1）与 ScreenSpot-v2，避免口径混淆。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表1：ScreenSpot 600+ 截图与 1,200+ 英文指令上的纯视觉定位点击准确率（%），按 Mobile / Desktop / Web 三平台与 Text / Icon-Widget 两类元素分列及 6 子集总均值。

| 视觉语言模型（参数量） | Mobile 文本（%） | Mobile 图标（%） | Desktop 文本（%） | Desktop 图标（%） | Web 文本（%） | Web 图标（%） | 总均值（%） |
|---|---|---|---|---|---|---|---|
| MiniGPT-v2 (7B) | 8.4 | 6.6 | 6.2 | 2.9 | 6.5 | 3.4 | 5.7 |
| Qwen-VL (9.6B) | 9.5 | 4.8 | 5.7 | 5.0 | 3.5 | 2.4 | 5.2 |
| GPT-4V | 22.6 | 24.5 | 20.2 | 11.8 | 9.2 | 8.8 | 16.2 |
| Fuyu (8B) | 41.0 | 1.3 | 33.0 | 3.6 | 33.9 | 4.4 | 19.5 |
| CogAgent (18B) | 67.0 | 24.0 | 74.2 | 20.0 | 70.4 | 28.6 | 47.4 |
| SeeClick (9.6B) | 78.0 | 52.0 | 72.2 | 30.0 | 55.7 | 32.5 | 53.4 |

来源：[Table 1 (Section 5.1)](https://arxiv.org/html/2401.10935)。

- **图标定位断崖与专用预训练红利**：表 1 揭示了早期通用多模态大模型的定位灾难——`Qwen-VL`（5.2%）、`MiniGPT-v2`（5.7%）与 `GPT-4V`（16.2%）几乎无法稳定输出像素坐标；即便具备 GUI 训练的 `Fuyu-8B` 在文本元素上达 33%–41%，但在图标/控件上暴跌至 **1.3%–4.4%**。`SeeClick (9.6B)` 经 100 万网页/移动端定位数据预训练后总均值升至 **53.4%**，以近半参数量超越 `CogAgent (18B)`（47.4%），尤其将 Mobile/Desktop/Web 图标定位分别拉升至 52.0% / 30.0% / 32.5%。
- **历史演化轨迹**：随着 OS-Atlas、UGround、Qwen2.5-VL 与 UI-TARS 大规模 GUI 定位数据涌现，原始 ScreenSpot 很快被推升至 82%–91% 接近饱和，直接催生了面向 4K 专业软件密排界面的继任者 **ScreenSpot-Pro**。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

ScreenSpot 是视觉 GUI 定位研究的奠基基准，但其常规分辨率单步静态特性已无法区分当代前沿多模态模型。

- **边界与混杂因素**：第一，样本仅覆盖日常消费级应用与常见标准分辨率界面，目标按钮相对较大、背景干扰较少；第二，评测为单步静态点击，不涵盖拖拽、双击、滚轮、悬停状态变化或多步状态规划；第三，原版标注存在约一成边界框不够精确或指代歧义的问题（后由 ScreenSpot-v2 清洗），且全部指令为英文；第四，高 ScreenSpot 分数只证明单帧定位精度，不能直接保证端到端任务规划成功。
- **未覆盖缺口与下一坐标**：高分辨率专业软件（IDE、CAD、影音剪辑）的极小图标与密集工具栏定位需转向 **ScreenSpot-Pro**，而动态跨步执行需在 **OSWorld-Verified**、**AndroidWorld** 与 **VisualWebArena** 中闭环验证。
<!-- EVIDENCE:limitations:END -->
