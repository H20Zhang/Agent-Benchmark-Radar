# AndroidControl：833 款真实应用的移动端双粒度控制与扩展律基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-06-06` · [原始来源](https://arxiv.org/html/2406.03679)<br>
> **LT-all-r64 / PaLM 2S (LoRA) — HL / LL Step Accuracy (IDD): 71.5% / 86.6%** (全量微调最佳（全 IDD 70.8% / 83.2%）)；**M3A / GPT-4-Turbo (Zero-shot) — HL / LL Step Accuracy (IDD): 42.1% / 55.0%** (零样本最佳)<br>
> <sub>表4，AndroidControl IDD（Random-500 子集）高层指令（HL）与低层指令（LL）步骤准确率（%），对比零样本（AitW/SeeAct/M3A/ER）、长上下文少样本（Gemini 1.5 Pro）与全量 LoRA 微调（PaLM 2S r=64）。<em>表 4 为 IDD Random-500 子集结果；全量分布外划分（表 5）显示全量微调在未见应用/类别高层指令上陡降 12.3–13.4 个百分点。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](androidcontrol.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/androidcontrol.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · ↗ 过渡 (Transition) · `2024-06-06` |
| **核心考察** | Google Research 覆盖 833 款真实 Android 应用与 15,283 条人工演示的大规模移动端控制基准，同步标注高层目标与低层单步指令并设四重分布外划分，量化微调数据扩展规律。 |
| **评测维度** | `移动端 GUI 操控` · `视觉定位与元素识别` · `多模态与 GUI` · `离线执行轨迹` · `执行成功` · `轨迹质量` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2406.03679) · [💻 代码](https://github.com/google-research/google-research/tree/master/android_control) · [📊 结构化结果 JSON](../data/results/androidcontrol.json) · [📚 引用 251](https://www.semanticscholar.org/paper/d8ba1f488269420ed8440c31dfa987b8782c62f1) |
| **相关评测** | [GUIOdyssey](gui-odyssey.md) · [ScreenSpot-Efficiency](screenspot-efficiency.md) · [ScreenSpot](screenspot.md) · [GlassGround](glassground.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/androidcontrol-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/androidcontrol-light.svg" />
  <img alt="AndroidControl 主轨道成绩对比图（High-Level Step Accuracy (%)）" src="../assets/charts/androidcontrol-light.svg" width="100%" />
</picture>

<sub>High-Level Step Accuracy (%) · 14 条已记录结果 · 5 个骨干模型 · 已记录最佳：71.5%（LoRA LT-all-r64 / PaLM 2S） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/androidcontrol.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 NeurIPS 2024（Datasets & Benchmarks）原文数据采集、833 应用四重划分、表 1–13 主结果与混淆矩阵、局限性及附录 A–E，并核验 Google Research 官方代码仓库；未复现实验。

[arXiv:2406.03679v6](https://arxiv.org/html/2406.03679) · [Official code & dataset](https://github.com/google-research/google-research/tree/master/android_control)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

AndroidControl（Li et al., Google Research, NeurIPS 2024）耗时一年采集，针对先前移动端数据集应用覆盖狭窄（PixelHelp 4 款、MetaGUI 11 款）或缺失无障碍树与低层步骤标注（AITW 无 UI 树且仅高层指令）的痛点，构建了包含 **833 款真实 Android 应用（40 大类）**、**15,283 条人类演示轨迹**（14,548 条独特指令、均值 5.5 步、每屏均值约 222 个 UI 元素）的高质量多模态语料。

- **高层/低层双粒度与四重 OOD 划分**：每条轨迹同步提供原始 PNG 截图、完整 Android 无障碍树、高层任务目标（HL，8–34 词）以及逐动作低层子指令（LL，3–14 词），支持显式分离“规划+定位”（HL）与“纯定位执行”（LL）。测试集细分为 **IDD**（721 轨迹）、**App-unseen**（631）、**Task-unseen**（803）与 **Category-unseen**（700），首次在移动端系统测量微调数据的分布外泛化扩展曲线。
- **相比既有基准的演化**：相较仅含 20 款离线开源应用的实时模拟器 AndroidWorld，AndroidControl 提供了高一个数量级的真实第三方商业应用视觉与 UI 树多样性，成为 2024–2026 年几乎所有通用 GUI 模型（OS-Atlas、UI-TARS、Aguvis 等）必测的离线移动端操控标准集。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

实验系统对比零样本、长上下文少样本（1M token 窗口）与对数尺度数据微调三类范式，全部模型温度设为 0。

- **动作空间与双 SeqIO 任务**：统一 JSON 动作空间包含 9 类操作（`click`、`long_press`、`type`、`scroll`、`navigate_home`、`navigate_back`、`open_app`、`wait`、`terminate`）；`SeqIO HL` 仅给高层目标，`SeqIO LL` 同时提供高层目标与当前低层指令。为控制闭源 API 成本，零样本与少样本运行在分布匹配的 `Random-500` 子集上（附录表 12 验证其与全集误差在 ~0.3–2.2pp 内）。
- **第一方 vs. 第三方应用混杂**：表 13 揭示了移动端极为关键的结构混杂——同一模型（`LT-all-r64`）在 Google 第一方应用（无障碍树标注规范）的高层准确率高达 **82.5%**，但在第三方应用上骤降至 **58.7%**（落差 23.8 个百分点），说明依赖无障碍树的模型性能对第三方应用 UI 树质量高度敏感。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表4：AndroidControl IDD（Random-500）测试集上的高层指令（HL）与低层逐步指令（LL）步骤准确率（%），对比零样本、1M 窗口少样本（Gemini 1.5 Pro）与数据规模递增的 LoRA 微调（PaLM 2S）。

| 训练范式、方法与模型 | 高层指令 HL（%） | 低层指令 LL（%） |
|---|---|---|
| Zero-shot: AitW / PaLM 2L | 19.5 | 56.7 |
| Zero-shot: SeeAct / GPT-4-Turbo | 33.9 | 54.3 |
| Zero-shot: M3A / GPT-4-Turbo | 42.1 | 55.0 |
| Zero-shot: ER / PaLM 2L | 33.0 | 45.9 |
| Zero-shot: ER / GPT-4 | 32.1 | 51.7 |
| Zero-shot: ER / Gemini 1.5 Pro | 24.4 | 50.2 |
| Few-shot: FS-5 / Gemini 1.5 Pro | 41.8 | 50.2 |
| Few-shot: FS-100 / Gemini 1.5 Pro | 39.5 | 53.3 |
| LoRA: LT-100 / PaLM 2S | 39.8 | 62.8 |
| LoRA: LT-1k-r64 / PaLM 2S | 54.8 | 76.6 |
| LoRA: LT-10k-r64 / PaLM 2S | 69.6 | 81.9 |
| LoRA: LT-all-r64 / PaLM 2S | 71.5 | 86.6 |

来源：[Table 4 (Section 4.3)](https://arxiv.org/html/2406.03679)。

- **微调数据扩展律与 OOD 惩罚**：表 4 显示零样本最强 `M3A / GPT-4-Turbo` 仅达 **42.1%**（HL）/ **55.0%**（LL），`Gemini 1.5 Pro` 即使放入 100 条少样本示例（FS-100）HL 反而从 41.8% 微降至 39.5%；而仅用 100 条轨迹微调的小模型 `PaLM 2S` 即追平零样本，增至全量 13.6K 轨迹（`LT-all-r64`）飙升至 **71.5%**（HL）/ **86.6%**（LL）。然而表 5 揭示严峻的 OOD 落差：全量微调在未见应用（-12.3pp）、未见任务（-11.2pp）与未见类别（-13.4pp）高层任务上大幅回落至 57.4%–59.6%，作者外推要达到 95% 完整 5 步任务成功率，分布内需约 200 万轨迹、分布外则高达 **1.5 亿轨迹**。
- **动作错误解剖**：表 8 混淆矩阵显示终止判断 `terminate` 召回率最低（HL 仅 38.6%，30.7% 被误判为继续滚动 `scroll`），说明知道“何时停止”是移动端离线规划的突出弱点。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

AndroidControl 确立了移动端多应用规模化数据评测坐标，但其离线单路径机制与单应用短轨迹范围仍有清晰边界。

- **边界与混杂因素**：第一，离线步级匹配无法承认等价替代路径，也不能衡量出错后的在线纠错；第二，原论文微调实验仅在单一文本模型 `PaLM 2S` 上完成（依赖无障碍树序列化文本而非直接端到端视觉像素）；第三，任务均为单应用短轨迹（均值 5.5 步），不含跨多应用长程信息传递；第四，表 13 证实第三方应用无障碍树缺失会系统压低纯树基线，后续纯视觉 VLM 与树基线对比时须严格区分观测输入。
- **未覆盖缺口与下一坐标**：长程跨应用移动端导航与平板/折叠屏泛化应结合 **GUIOdyssey**，而在线动态交互验证需依托 **AndroidWorld** 与 2026 年新一代实时移动环境。
<!-- EVIDENCE:limitations:END -->
