# GUIOdyssey：跨应用长程移动端 GUI 导航基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-06-12` · [原始来源](https://arxiv.org/html/2406.08451)<br>
> **OdysseyAgent* (Fine-tuned) — Test-Random HL / LL AMS: 78.24% / 88.15%** (微调最佳（OOD HL AMS 62.90% / SR 4.71%）)；**Claude 3.5 Sonnet + OmniParser — Test-Random HL / LL AMS: 32.88% / 63.91%** (零样本最佳（纯视觉零样本最佳 InternVL2-Pro 16.04%）)<br>
> <sub>表2，GUIOdyssey Test-Random 划分动作匹配分（AMS %），对比纯视觉零样本（200 轨迹子集）、OmniParser 增强零样本与全量微调（Qwen-VL / OdysseyAgent*）在高层（HL）与低层（LL）指令上的表现。<em>闭源零样本模型受预算限制仅评测 200 条测试轨迹子集；微调模型虽在步级 AMS 达 78.24%，但在 15.3 步长轨迹下的严格整回合成功率 OOD 仅 4.71%。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](gui-odyssey.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/gui-odyssey.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · ↗ 过渡 (Transition) · `2024-06-12` |
| **核心考察** | 覆盖 212 款 Android 应用、1,357 种应用组合与 6 类形态设备（含折叠屏与平板）的 8,334 条跨应用移动端导航基准，均值 15.3 步，系统评测长程历史利用与跨任务/跨设备/跨应用泛化。 |
| **评测维度** | `移动端 GUI 操控` · `视觉定位与元素识别` · `跨应用工作流` · `长程多步界面规划` · `多模态与 GUI` · `离线执行轨迹` · `执行成功` · `轨迹质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2406.08451) · [💻 代码](https://github.com/OpenGVLab/GUI-Odyssey) · [📦 数据](https://huggingface.co/datasets/hflqf88888/GUIOdyssey) · [📊 结构化结果 JSON](../data/results/gui-odyssey.json) · [📚 引用 225](https://www.semanticscholar.org/paper/c443fddfce5b587a11e8074f548633304b4cd9a5) |
| **相关评测** | [OS-Omni](os-omni.md) · [AndroidWorld](androidworld.md) · [OSWorld](osworld.md) · [OSWorld-Verified](osworld-verified.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/gui-odyssey-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/gui-odyssey-light.svg" />
  <img alt="GUIOdyssey 主轨道成绩对比图（High-Level AMS (%)）" src="../assets/charts/gui-odyssey-light.svg" width="100%" />
</picture>

<sub>High-Level AMS (%) · 14 条已记录结果 · 5 个骨干模型 · 已记录最佳：78.24%（OdysseyAgent* (Fine-tuned + Semantic) / Qwen-VL） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/gui-odyssey.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 ICCV 2025 原文跨应用任务构建、OdysseyAgent 历史重采样方法、表 1–10 主结果与跨设备/语义标注消融及伦理讨论，并核验官方 GitHub 与更新版 HuggingFace 数据集；未复现实验。

[arXiv:2406.08451v2](https://arxiv.org/html/2406.08451) · [Official code](https://github.com/OpenGVLab/GUI-Odyssey) · [Official dataset (2025-07-31)](https://huggingface.co/datasets/hflqf88888/GUIOdyssey)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

GUIOdyssey（Lu et al., OpenGVLab, ICCV 2025）直指先前移动端数据集（AITW 均值 6.5 步、AndroidControl 均值 5.5 步）几乎全部局限于单应用短任务的盲区，构建了首个大规模 **跨应用移动端 GUI 导航基准**——涵盖 **8,334 条人工验证轨迹**（2025-07 更新版增至 8,834 条）、平均每条高达 **15.3 步**，横跨 **212 款 Android 应用（25 类）与 1,357 种应用组合**。

- **六类设备形态与细粒度语义标注**：数据集覆盖 Tool、Information、Shopping、Media、Social 与 Multi-Apps 六类跨应用任务，并首次将 **折叠屏（Pixel Fold 2208×1840）与平板电脑（Pixel Tablet 2560×1600）** 连同 4 类手机分辨率纳入统一采集；除截图、9 类动作（含切换应用的 `RECENT` 与不可达 `IMPOSSIBLE`）及高/低层指令外，还附带屏幕描述（SD）、上下文信息（CI）与决策理由（DR）三类语义标注。
- **相比既有基准的演化**：相较 AndroidControl 聚焦单应用扩展律、AndroidWorld 聚焦 20 款离线开源应用的实时交互，GUIOdyssey 把“跨应用信息搬运、历史截图压缩（History Resampler）与跨屏幕比例迁移”推向移动端评测核心。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

GUIOdyssey 设计了分布内（Test-Random）与三重分布外（Test-Task、Test-Device、Test-App）四套划分，同步报告步级动作匹配分（AMS）与严格整回合成功率（SR）。

- **评测口径与成本抽样差异**：表 2 将零样本纯坐标 VLM（`GPT-4V`、`GPT-4o`、`Claude 3.5 Sonnet`、`InternVL2-Pro`、`CogAgent`、`SphAgent`）、叠加微软 `OmniParser` 视觉解析器的零样本闭源模型，以及在训练集上全量微调的 `Qwen-VL` 与 `OdysseyAgent`（带历史截图重采样器）清晰分栏；因 API 成本限制，闭源零样本组仅抽样 200 条测试轨迹，微调组运行全量测试集。
- **历史信息与分辨率消融**：表 4 系统证明在 15.3 步长轨迹中缺失历史信息会使总 AMS 从 66.84% 骤降至 55.60%（SR 从 6.32% 跌至 1.49%）；表 9 留一设备测试更显示模型从手机迁移到平板（`Pixel Tablet`）时 AMS 从 75.91%（Pixel 7 Pro）暴跌至 **61.20%**（整回合 SR 仅 1.88%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2：GUIOdyssey Test-Random 划分上的动作匹配分（AMS %），区分高层指令（HL）与低层指令（LL）；闭源零样本评测 200 条子集，星号 * 表示训练加入屏幕描述/上下文/决策依据语义标注。

| 评测范式与模型 | Multi-Apps HL（%） | Multi-Apps LL（%） | 总 HL AMS（%） | 总 LL AMS（%） |
|---|---|---|---|---|
| Zero-shot: GPT-4V | 11.54 | 40.61 | 13.49 | 41.28 |
| Zero-shot: GPT-4o | 9.28 | 38.35 | 13.19 | 42.71 |
| Zero-shot: Claude 3.5 Sonnet | 14.14 | 31.00 | 15.80 | 34.18 |
| Zero-shot: InternVL2-Pro | 15.72 | 41.52 | 16.04 | 43.98 |
| Zero-shot: CogAgent | 12.15 | 33.09 | 13.95 | 30.44 |
| Zero-shot+OmniParser: GPT-4o | 23.39 | 55.95 | 23.67 | 56.18 |
| Zero-shot+OmniParser: Claude 3.5 Sonnet | 33.11 | 65.12 | 32.88 | 63.91 |
| Fine-tuned: Qwen-VL | 74.27 | 86.56 | 74.67 | 86.32 |
| Fine-tuned: Qwen-VL* (w/ semantic) | 77.52 | 89.40 | 77.65 | 87.78 |
| Fine-tuned: OdysseyAgent | 75.13 | 87.84 | 75.79 | 86.88 |
| Fine-tuned: OdysseyAgent* (w/ semantic) | 78.47 | 89.39 | 78.24 | 88.15 |

来源：[Table 2 (Section 5.2)](https://arxiv.org/html/2406.08451)。

- **单应用向跨应用迁移的剧烈断崖**：表 2 中所有纯视觉零样本模型在跨应用高层指令上均低于 17%（`InternVL2-Pro` **16.04%**、`Claude 3.5 Sonnet` **15.80%**、`GPT-4o` **13.19%**），即便在单应用移动端数据上训练过的 `CogAgent`（13.95%）与 `SphAgent`（15.98%）也未能幸免；引入 `OmniParser` 补强定位后 `Claude 3.5 Sonnet` HL 跃升至 **32.88%**（LL 达 **63.91%**）。全量微调并加入语义标注后，`OdysseyAgent*` 在 Test-Random 上取得 **78.24%** HL AMS 与 **88.15%** LL AMS。
- **长程整回合 OOD 的严峻现实**：表 3 揭示步级高分与整轨迹成功之间的巨大鸿沟——`OdysseyAgent*` 在三个 OOD 划分上高层 AMS 跌至 **62.90%**，而 15.3 步无一失误的整回合成功率（SR）仅 **4.71%**（其中 `Test-Task` 仅 **0.26%**、`Test-Device` 5.07%、`Test-App` 8.81%）。表 10 同时证明加入 50k GUIOdyssey 跨应用数据还能反向提升 AndroidControl 单应用表现（59.25% → 59.88%）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

GUIOdyssey 有效暴露了跨应用长程移动导航与平板分辨率迁移的难题，但其离线轨迹匹配本质对端到端真实评估构成天花板。

- **边界与混杂因素**：第一，15.3 步跨应用任务天然存在大量合法操作顺序（如先切应用再复制或换用搜索入口），离线单一参考轨迹匹配（AMS/SR）会严重低估真实可执行成功率，尤其是 OOD 整回合 SR（0.26%）混杂了路径多样性假阴性；第二，闭源 VLM 仅评测 200 条子集，与微调全量测试存在抽样口径差异；第三，标注依赖模拟器与虚拟测试账号，缺乏真实跨会话个人历史数据。
- **未覆盖缺口与下一坐标**：未来应将 GUIOdyssey 式的 15+ 步跨应用与平板/折叠屏场景引入可实时执行验证的动态移动模拟器，并与记忆驱动移动基准（如 **MemGUI-Bench**）结合评估长周期跨会话状态保持。
<!-- EVIDENCE:limitations:END -->
