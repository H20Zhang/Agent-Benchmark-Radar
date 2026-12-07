# GlassGround：面向智能眼镜第一视角相机的物理屏幕 GUI 定位基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-25` · [原始来源](https://arxiv.org/html/2611.33760v1)<br>
> **UI-Venus-2-9B + PairDistill — Physical Single-Pass Acc (%): 64.48%** (全集 52k 最高（叠加 ReGround 达 69.62%）)；**Qwen3.8-27B — Physical Single-Pass Acc (%): 56.04%** (未适配开源基线全集最高（Clean 92.15%）)；**Claude Sonnet 5.5 (500-task subset) — Matched-500 Physical Acc (%): 70.29%** (表 6 分层 500 题匹配子集最高（ReGround 76.83%）)<br>
> <sub>表 1，GlassGround 全集 52,000 物理实例单次前向定位准确率（10 开源基线与 PairDistill）；闭源模型仅在表 6 的 500 题匹配子集上评估。<em>闭源模型仅在 500 题 / 8,000 实例匹配子集评估，不可与表 1 全集 52,000 实例直接混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](glassground.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/glassground.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-11-25` |
| **核心考察** | 将原生移动截图与 4 款穿戴设备 × 4 种光照第一视角相机实拍严格配对的物理 GUI 定位基准（3,250 题 / 52,000 实例，Android 与 iOS），暴露 10 款开源模型均分从洁净截图 94.80% 骤降至实拍 48.48%，且近三分之二掉点来自真实光学退化而非缩放形变。 |
| **评测维度** | `移动端 GUI 操控` · `视觉定位与元素识别` · `动态界面与安全鲁棒` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.33760v1) · [💻 代码](https://github.com/yunnw/GlassGround) · [📊 结构化结果 JSON](../data/results/glassground.json) · [📚 引用 0](https://www.semanticscholar.org/paper/836143059fee93a8112342e76e69a19557f889f9) |
| **相关评测** | [ScreenSpot-Efficiency](screenspot-efficiency.md) · [PhoneBench](phonebench.md) · [MobileWorldSafety](mobileworldsafety.md) · [ScreenSpot](screenspot.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/glassground-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/glassground-light.svg" />
  <img alt="GlassGround 主轨道成绩对比图（Physical Grounding Accuracy (%)）" src="../assets/charts/glassground-light.svg" width="100%" />
</picture>

<sub>Physical Grounding Accuracy (%) · 32 条已记录结果 · 13 个骨干模型 · 已记录最佳：64.48%（PairDistill (Single-pass) / UI-Venus-2-9B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/glassground.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部正文章节与附录 8–14（含 536 屏幕状态 × 3,250 任务 × 16 采集条件 = 52,000 实例配对采集协议、单应性多边形真值迁移与 99.59% 交叉核验、四阶段受控分解、表 1–11 的 10 开源+3 闭源+PairDistill 实验及局限性声明），并核验官方 GitHub 代码库可访问；未复现实验。

[arXiv:2611.33760v1](https://arxiv.org/html/2611.33760v1) · [Official code](https://github.com/yunnw/GlassGround)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比默认输入洁净数字截图的 ScreenSpot、ScreenSpot-Pro、OSWorld-G 与 IGG（主流开源定位模型在手机截图上已达 92%–96% 饱和），GlassGround 首次面向智能眼镜与 XR 头显无法直接读取手机截图的现实场景，构建**原生截图与穿戴设备第一视角实拍严格配对**的物理 GUI 定位基准——在完全锁定界面状态、操作指令与目标元素的前提下，单独隔离“真实物理屏幕到穿戴相机”的观测偏移。

- **3,250 项任务 × 16 种穿戴采集条件 = 52,000 配对实例**：覆盖 iOS（303 状态）与 Android（233 状态）共 102 款移动应用的 536 个界面状态（8 大应用类别），每张原生截图在原手机全屏显示并由操作者自然手持，使用 **4 款穿戴设备**（Meta Project Aria Gen 1、Aria Gen 2、Meta Quest 3、Samsung Galaxy XR）在 **4 种光照环境**（Indoor-Dark、Indoor-Lamp、Outdoor-Shade、Outdoor-Sun）下拍摄 8,576 张独立实拍图。指令在洁净截图上经 OmniParser + OCR + Claude Fable 5.1 生成并全量人工核验，随后通过人工校正四角单应性变换（Homography）与网格微调将真值映射为相机图像中的多边形区域（52,000 实例交叉复核一致率 **99.59%**，Cohen's $\kappa = 0.992$，最大准确率偏差 ≤ 0.16 pp）。
- **四阶段受控分解直指成像退化本质**：为定位掉点来源，基准额外构造中间态 `Resized`（仅缩小目标占比）与 `Warped`（叠加透视形变与真实背景），再用 10,000 次按状态聚类的配对 Bootstrap（表 10）证明：`Clean → Resized` 降 9.39 pp、`Resized → Warped` 降 7.69 pp，而 `Warped → Physical` 骤降 **29.24 pp**——近三分之二的性能崩塌来自真实光学反光、摩尔纹、对焦模糊与传感器 ISP 退化，而非几何缩放。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主表 1 在全集 52,000 物理实例上评测 **10 款开源基线**（8 款 GUI 专用：MAI-UI-8B、GUI-Owl-1.5-8B/32B、KV-Ground-8B、UI-Venus-2-9B、UI-Mate-27B、Holo3.1-35B-A3B、Indeed-UI-32B；2 款通用 VLM：Muse Glimmer-30B、Qwen3.8-27B）及两款基于配对蒸馏（PairDistill）适配的开源模型（3 种子均值），点落多边形即判正确。

- **严格隔离全集与 500 题闭源匹配子集**：3 款闭源模型（Claude Sonnet 5.5、GPT-6 Luna、Jev 1.14）仅在分层采样的 500 题 / 8,000 物理实例子集上运行（表 6），因此与全集 52,000 实例结果严格分轨保存，避免跨分母混排。在匹配子集上，Claude Sonnet 5.5 以 70.29% 单次物理准确率领跑（ReGround 达 76.83%），GPT-6 Luna 达 58.35%，Jev 1.14 仅 16.53%。
- **推理期修复 vs. 训练期配对蒸馏**：推理期自动四角矫正（Auto Rectification）将开源均值从 48.48% 提至 63.04%，两步局部裁切重定位 `ReGround` 提至 59.38%；而利用独立采集配对数据进行表征蒸馏的 **PairDistill**（推理期无需截图）将 UI-Venus-2-9B 与 MAI-UI-8B 单次物理准确率分别提升 +9.36 pp（达 **64.48%**）与 +12.17 pp（达 **57.96%**），叠加 ReGround 达 69.62% 与 64.36%，且能跨未见设备、光照与操作系统迁移，但仍远未弥合与 Clean（94.80%）的鸿沟。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 1（GlassGround 全集 3,250 题 / 52,000 物理相机实例，10 款开源基线与 2 款 PairDistill 适配模型；闭源模型仅测 500 题匹配子集，严格分列于表 6）：同步报告单次前向四阶段准确率（Clean/Resized/Warped/Physical，%）、自动矫正准确率 Auto（%）与两步局部重定位 ReGround Physical（%）。

| 模型 | Clean（%） | Resized（%） | Warped（%） | Physical（%） | Auto 矫正（%） | ReGround Physical（%） |
|---|---:|---:|---:|---:|---:|---:|
| UI-Venus-2-9B + PD | 96.24 | 89.90 | 87.80 | 64.48 | 69.65 | 69.62 |
| MAI-UI-8B + PD | 94.74 | 85.46 | 82.33 | 57.96 | 65.17 | 64.36 |
| Qwen3.8-27B | 92.15 | 88.65 | 83.52 | 56.04 | 67.37 | 64.13 |
| UI-Venus-2-9B | 95.94 | 87.92 | 84.43 | 55.13 | 65.82 | 63.68 |
| Indeed-UI-32B | 95.78 | 85.12 | 78.71 | 50.28 | 60.47 | 57.57 |
| UI-Mate-27B | 96.46 | 85.69 | 80.97 | 49.77 | 64.53 | 59.93 |
| GUI-Owl-1.5-32B | 95.17 | 83.74 | 77.06 | 49.07 | 60.30 | 57.09 |
| KV-Ground-8B | 94.15 | 83.63 | 77.41 | 47.93 | 60.09 | 56.16 |
| Holo3.1-35B-A3B | 94.52 | 88.36 | 78.20 | 46.78 | 63.59 | 59.69 |
| MAI-UI-8B | 95.45 | 84.12 | 75.41 | 45.80 | 62.63 | 59.03 |
| GUI-Owl-1.5-8B | 92.37 | 81.72 | 74.29 | 44.28 | 56.43 | 53.62 |
| Muse Glimmer-30B | 95.97 | 85.16 | 67.26 | 39.76 | 69.18 | 62.88 |

来源：[Table 1（GlassGround 全集 52,000 物理实例开源与 PairDistill 结果）](https://arxiv.org/html/2611.33760v1)；闭源模型 500 题匹配子集见表 6，16 种设备×光照细分见表 8–9。

- **从原生截图 94.80% 到实拍 48.48% 的系统性崩塌与排名洗牌**：10 款开源模型在 Clean 截图上均值 94.80%（极差仅 4.3 pp），切入 Physical 实拍后骤降 **46.32 pp** 至 48.48%（极差拉大至 16.3 pp），且排名剧烈反转——Clean 垫底的通用模型 **Qwen3.8-27B**（92.15%）跃居未适配开源物理第一（**56.04%**），而 Clean 第二的 **Muse Glimmer-30B**（95.97%）跌至倒数第一（39.76%）。
- **设备与强光条件主导极端失效**：表 8 显示 10 开源模型在 Quest 3 室内灯光下可达 82.51%，在 Aria Gen 1 户外阳光下暴跌至 **5.62%**（Aria Gen 2 阳光 17.67%，Galaxy XR 阳光 38.37%），暴露出穿戴光学低清与屏幕强光反射下的严重脆弱性。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

GlassGround 建立了首个严格配对的物理穿戴视觉 GUI 定位基准，并量化了光学退化导致的巨额定位鸿沟，但其静态单步设计与覆盖范围存在明确边界。

- **边界与混杂因素**：第一，基准仅测静态单步视觉定位，不覆盖多步交互执行、动作反馈闭环或动态界面刷新；第二，物理显示载体仅限智能手机屏幕，未涵盖电脑显示器、ATM、车载大屏或工业仪表盘；第三，闭源模型（Claude Sonnet 5.5 70.29%、GPT-6 Luna 58.35%）仅评估了 500 题子集，且各模型输入像素预算与输出格式（点 vs 框）沿用各自默认配置（表 5）；第四，PairDistill 的部分测试设备—光照组合出现在训练采集中（表 8 标注星号），需结合未见设备/OS 迁移实验解读泛化增益。
- **未覆盖缺口与下一步控制**：下一步应将物理穿戴观测与闭环多步交互（如与 EgoUseBench 结合）、多尺寸外部物理屏幕以及眼动/手势指向多模态线索结合起来，并在全集上补齐闭源与边缘端低延迟定位模型的公平对比。
<!-- EVIDENCE:limitations:END -->
