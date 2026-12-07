# ScreenSpot-Efficiency：面向人类效率参考与实时时间窗口的 GUI 定位基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-30` · [原始来源](https://arxiv.org/html/2611.41659v1)<br>
> **Qwen3.5-397B-A17B (H200) — H-GATE (0–100, Human=66.2): 43.0** (H200 最高 H-GATE 与最高时空准确率（Acc 42.2%，1.45s）)；**UI-Venus-2-9B (H200) — H-GATE (0–100, Human=66.2): 41.4** (紧凑 9B 模型效率领先（Acc 33.3%，1.15s）)；**UI-Venus-1.5-8B (H200) — H-GATE (0–100, Human=66.2): 38.1** (消费级/主流 GPU 泛化最优（Acc 26.3%，0.93s）)<br>
> <sub>表2，ScreenSpot-Efficiency（SS-E）全集 9,160 项实时回放任务在 H200 GPU（vLLM 单并发、5 次重复）下的代表性模型效率与时空准确率对比。<em>H-GATE 直接依赖硬件推理速度，不同 GPU（H200 vs A100/RTX 4090/3090/910C，见表 3）上的最优模型会发生变化；不可跨硬件或跨服务引擎直接混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](screenspot-efficiency.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/screenspot-efficiency.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-11-30` |
| **核心考察** | 基于 6 大平台、5 种界面语言、238 款应用真实录屏构建的 9,160 项 GUI 定位效率基准（5,149 常规 + 4,011 时敏），由 11 位人类专家逐题标定参考耗时并提出 H-GATE 精度—耗时联合指标，横跨 7 类 GPU 与 38 个开源模型系统揭示实时定位效率瓶颈。 |
| **评测维度** | `桌面操作系统操控` · `网页交互执行` · `移动端 GUI 操控` · `视觉定位与元素识别` · `动态界面与安全鲁棒` · `多模态与 GUI` · `多源与异构数据` · `离线执行轨迹` · `执行成功` · `效率与成本` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.41659v1) · [💻 代码](https://github.com/DANG-ai/ScreenSpot-Efficiency-Code) · [📦 数据](https://huggingface.co/datasets/DDAI-D/ScreenSpot-Efficiency) · [🌐 项目](https://dang-ai.github.io/ScreenSpot-Efficiency) · [📊 结构化结果 JSON](../data/results/screenspot-efficiency.json) · [📚 引用 0](https://www.semanticscholar.org/paper/dbe2ac36951587d9bc29565b5a8912d0b18d5665) |
| **相关评测** | [ScreenSpot](screenspot.md) · [GlassGround](glassground.md) · [OSWorld 2.0](osworld-2.md) · [Online-Mind2Web](online-mind2web.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/screenspot-efficiency-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/screenspot-efficiency-light.svg" />
  <img alt="ScreenSpot-Efficiency 主轨道成绩对比图（H-GATE (0-100)）" src="../assets/charts/screenspot-efficiency-light.svg" width="100%" />
</picture>

<sub>H-GATE (0-100) · 25 条已记录结果 · 14 个骨干模型 · 已记录最佳：43（直连 · Qwen3.5-397B-A17B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/screenspot-efficiency.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文录屏采集与时空标注流程、11 专家耗时参考与 H-GATE 指标定义、38 模型 × 7 GPU 实验设置、表 1–3 及附录表 A1–D2，并核验官方项目页、GitHub 代码库与 HuggingFace 数据集均可访问；未复现实验。

[arXiv:2611.41659v1](https://arxiv.org/html/2611.41659v1) · [Official code](https://github.com/DANG-ai/ScreenSpot-Efficiency-Code) · [Official dataset](https://huggingface.co/datasets/DDAI-D/ScreenSpot-Efficiency) · [Official project](https://dang-ai.github.io/ScreenSpot-Efficiency)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比不计耗时刷高静态截图点击率的 ScreenSpot-v2（主流模型已达 90%–96% 饱和），ScreenSpot-Efficiency（SS-E）把 GUI 视觉定位推进到**人类专家耗时参考下的时空联合定位效率**，直面长链思考（Thinking）和多次局部裁剪（Zoom-in）换取微小精度增益却导致实时交互不可用的核心矛盾。

- **9,160 项真实录屏任务 × 36 类日常场景 × 8 类动作几何**：基准采集自 Windows、macOS、Ubuntu、iOS、iPadOS、Android 六大平台、5 种界面语言（含中英文等）与 238 款真实软件的日常录屏（93.58% 桌面/笔电、6.42% 手机/平板，78.36% 为 2560×1440 QHD 高分屏），划分为 **5,149 项常规任务**（56.2%，搜索选择、裁剪/多边形勾边、跨应用拖拽、格式纠错）与 **4,011 项时敏任务**（43.8%，轮播卡定时点击、跳过广告、限时撤销、协同文档并发编辑、会议等候室准入、实时小游戏）。除单点点击外，还覆盖 `click_all`、`click_seq`、`drag`、`crop`、`outline`（3–10 顶点多边形）、`mark` 与 `swipe` 八种动作几何，并经五人交叉审校与 Codex（GPT-6 Astra High）全帧一致性复核。
- **11 位专家逐题耗时标定与 H-GATE 指标**：作者为 SS-E 全部 9,160 题及 4 个经典定位基准（ScreenSpot-Pro、ScreenSpot-v2、OSWorld-G、VisualWebBench）收集 11 位人类专家的逐题平均完成时间，提出 **H-GATE（Human-referenced Grounding Accuracy–Time Efficiency，0–100 分）**：按逐题耗时比 $r_i = t_i / h_i$ 联合奖惩单题成败（全错且超时趋近 0，成败抵消为 33.33，全对且与人类同速为 66.67，全对且零延迟趋近 100），避免总体准确率与平均延迟割裂样本配对关系的统计失真（表 C2 显示 H-GATE 与纯 Acc 秩相关仅 0.368，与 Acc@Human 存在 129 对严格排序反转）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

实验统一基于 **vLLM** 在 **7 种 GPU**（H200、A100、910C、RTX 3090、RTX 4090、RTX 5090、C550）上评测 **14 个家族、38 个开源权重模型共 87 组推理配置**（涵盖非思考 vs 思考模式 `-T`、视觉 token 压缩与局部放大），每组配置以单并发副本重复运行 **5 次**消除排队争用。

- **实时回放与时空有效窗口口径**：SS-E 以原始播放速率实时回放录屏，模型输出必须同时落入目标空间区域与时间有效窗口才计入 **Acc**，忽略时间窗口仅看空间坐标则记为 **Acc-S**；耗时 `Time` 对全部尝试（含失败）取均值。
- **硬件分层与严格同卡可比性**：表 3 明确显示最优效率模型随硬件算力切换——在 H200 上稀疏大模型 `Qwen3.5-397B-A17B` 以 H-GATE **43.0** 居首，在 A100/RTX 4090/RTX 5090/C550/910C 上中等专用模型 `UI-Venus-1.5-8B` 登顶（31.0–36.0），而在 RTX 3090 上轻量的 `GUI-Owl-1.5-2B`（30.4）反超 `UI-Venus-1.5-8B`（21.2）。因此效率对比必须严格锁定同一 GPU 与服务栈。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2（H200 GPU、vLLM 单并发部署、每模式重复 5 次、ScreenSpot-Efficiency 全集 9,160 项实时回放任务）：同步报告 H-GATE（0–100 人类参考精度—耗时联合效率，人类=66.2）、时空有效准确率 Acc（%）、纯空间准确率 Acc-S（%）与全尝试平均耗时 Time（s）。

| 模型 / 模式 | H-GATE（0-100↑） | 时空准确率 Acc（%） | 空间准确率 Acc-S（%） | 平均耗时（s↓） |
|---|---|---|---|---|
| Human (11 experts) | 66.2 | 99.0 | 100.0 | 2.35 |
| Qwen3.5-397B-A17B | 43.0 | 42.2 | 50.8 | 1.45 |
| UI-Venus-2-9B | 41.4 | 33.3 | 44.7 | 1.15 |
| UI-Venus-1.5-8B | 38.1 | 26.3 | 37.6 | 0.93 |
| Qwen3.5-9B | 36.4 | 21.7 | 28.6 | 0.74 |
| UI-Venus-1.5-30B-A3B | 36.0 | 29.5 | 40.3 | 1.77 |
| Holo2-8B | 35.8 | 20.9 | 28.5 | 1.37 |
| GUI-Owl-1.5-8B | 35.8 | 18.4 | 26.3 | 0.62 |
| Qwen3.5-27B | 35.1 | 32.2 | 38.0 | 1.86 |
| VISTA-9B | 34.9 | 23.4 | 32.3 | 1.04 |
| GUI-Owl-1.5-4B | 34.9 | 14.6 | 21.8 | 0.49 |
| POINTS-GUI-8B | 34.2 | 23.2 | 31.7 | 0.99 |
| UI-TARS-1.5-7B | 30.6 | 18.4 | 24.2 | 1.54 |
| ScaleCUA-7B | 30.5 | 13.9 | 21.3 | 0.89 |
| OpenCUA-7B | 27.0 | 13.7 | 20.8 | 1.44 |
| Qwen3.5-9B-T | 11.4 | 20.2 | 34.5 | 53.90 |

来源：[表 2（H200 五基准代表性结果）](https://arxiv.org/html/2611.41659v1)；全 53 组 H200 配置详见附录表 D1–D2（如 `GUI-Owl-1.5-2B` 凭 0.47s 超低延迟达 36.5 H-GATE）。

- **静态饱和与实时效率的剧烈反差**：同一批模型在 ScreenSpot-v2 与 VisualWebBench 上 H-GATE 已达 **70–83.9**（超越人类 66.7），但切入 SS-E 后全员暴跌——即使 H200 最强的稀疏巨模型 **Qwen3.5-397B-A17B** 也仅达 **43.0 H-GATE**（时空有效 Acc **42.2%**），紧凑型 **UI-Venus-2-9B** 达 **41.4**，距人类专家（**66.2** / **99.0%**）仍有逾 23 分与 56 个百分点的巨大鸿沟。
- **时间窗口掉点与“思考反噬”效应**：表 2 所有模型从空间准确率 `Acc-S` 到时空有效 `Acc` 均普遍掉点 **5.5–14.3 个百分点**；更引人注目的是，开启扩展思考（`-T`）几乎全面摧毁效率——`Qwen3.5-9B-T` 虽然将空间准确率从 28.6% 抬升至 34.5%，却把平均耗时从 0.74s 推高至 **53.90s**，令有效 Acc 反而跌至 20.2%、H-GATE 暴跌至 **11.4**（`Holo2-8B-T` 亦从 35.8 跌至 20.3），说明在时敏界面上“慢思考”会系统性错过有效操作窗口。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

ScreenSpot-Efficiency 以 9,160 项专家计时样本与 H-GATE 指标重塑了 GUI 定位效率评测标准，但开环录屏设计与评测对象范围决定了其使用边界。

- **边界与混杂因素**：第一，SS-E 采用开环实时视频回放而非在线可交互环境，点击后无法改变界面状态，因此不测多步错误恢复或闭环延迟耦合（需与 IGG、AndroidDaily、OSWorld 2.0 互补）；第二，38 个被测模型全部为本地 vLLM 部署的开源权重模型，未纳入闭源商业多模态 API，且 H-GATE 数值强绑定特定 GPU 型号、引擎版本与单并发设定；第三，数据集高度偏重桌面端高分屏（桌面 93.6%、移动/平板仅 6.4%）；第四，时间响应瓶颈受限于模型自身的观察—出手协议，而非单纯视觉编码速度。
- **未覆盖缺口与下一步控制**：后续基准需在保持硬件分层透明的同时引入实时闭环响应任务、扩充移动端高时敏交互比例，并探索支持“显式等待/时机判断”与低延迟稀疏 MoE 架构的原生定位模型。
<!-- EVIDENCE:limitations:END -->
