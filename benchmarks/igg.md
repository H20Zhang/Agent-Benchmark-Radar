# IGG：可见性约束下的交互式 GUI 定位基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-10-23` · [原始来源](https://arxiv.org/html/2610.32536v1)<br>
> **GPT-5.5 — Overall Grounding Accuracy (GA): 79.4%** (商业参考最高（AC 4.04，可拖动遮挡仅 40.0%）)；**GUI-Owl-1.5-8B — Overall Grounding Accuracy (GA): 31.6%** (开源基线最高（AC 6.34，可拖动遮挡仅 1.7%）)；**Qwen3-VL-8B — Overall Grounding Accuracy (GA): 30.8%** (干预对照基线（代为揭示后跃升至 81.9%）)<br>
> <sub>表2，IGG 全部 601 项可见性约束交互定位任务（16 个可控环境、8 步动作预算、纯截图观测），对比商业前沿模型 GPT-5.5 与 3 个开源 7B–8B 视觉语言模型。<em>环境为高保真可控 HTML 模拟而非在线实时商业服务，主表开源模型均限于 7B–8B 量级，且总耗时 TT 混杂 API 往返与本地推理。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](igg.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/igg.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-10-23` |
| **核心考察** | 在 16 个可控 Playwright 应用模拟环境中构建 601 项覆盖 7 类可见性约束（视口滚动、悬停消歧、弹窗/可拖动遮挡、延时与动态轮播）的交互式 GUI 定位基准，精确解耦“目标可见性恢复”与静态截图定位。 |
| **评测维度** | `网页交互执行` · `视觉定位与元素识别` · `环境状态核验` · `动态界面与安全鲁棒` · `网页与实时搜索` · `多模态与 GUI` · `执行成功` · `轨迹质量` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2610.32536v1) · [💻 代码](https://github.com/kaist-ami/IGG) · [🌐 项目](https://igg-bench.github.io/) · [📊 结构化结果 JSON](../data/results/igg.json) · [📚 引用 2](https://www.semanticscholar.org/paper/ba79050dfc306e7da617b584c83175b798536ed8) |
| **相关评测** | [DeepWork](deepwork.md) · [OSWorld 2.0](osworld-2.md) · [GUIOpsBench](guiopsbench.md) · [VisualWebArena](visualwebarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/igg-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/igg-light.svg" />
  <img alt="IGG 主轨道成绩对比图（Grounding Accuracy (%)）" src="../assets/charts/igg-light.svg" width="100%" />
</picture>

<sub>Grounding Accuracy (%) · 8 条已记录结果 · 4 个骨干模型 · 已记录最佳：79.4%（直连 · GPT-5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/igg.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文四阶段分解形式化、7 类可见性约束定义、Playwright 1440×900 评测协议、表 1–6 及附录表 A1–A9（含受控干预、真伪一致性与 SFT+GRPO 诊断训练），并核验官方项目页与 GitHub 仓库均可访问；未复现实验。

[arXiv:2610.32536v1](https://arxiv.org/html/2610.32536v1) · [Official code](https://github.com/kaist-ami/IGG) · [Official project](https://igg-bench.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比默认目标元素已在单张初始截图中可见的传统静态 GUI 定位基准（ScreenSpot、ScreenSpot-Pro、OSWorld-G），IGG（Interactive GUI Grounding）直指其根本盲区。现实界面中，目标常位于视口之外、折叠面板内部、需悬停才显露标签、被弹窗或浮窗遮挡，或需等待异步加载与轮播切换后才可点击。IGG 将一次交互定位精确分解为“选择揭示动作 → 精准执行揭示交互（可见性恢复）→ 识别显现目标 → 最终点击定位”四阶段，在剥离长程任务规划混杂的同时独立测量被静态定位遗漏的前两阶段。

- **601 项任务 × 16 个可控环境 × 7 类可见性约束**：16 个 Playwright 模拟界面参照 Gmail、Google Calendar、VS Code、Figma、Spotify、YouTube、Notion、Google Maps 等高频应用构建（表 6 人类保真评分：视觉真实感 4.50/5、交互真实感 4.64/5、可执行性 4.75/5；表 A4 16 组模拟—真实配对任务上所有 4 个模型成功率近乎完全一致）。7 类子约束归属三大类：视口约束（CT1-1 滚动探索）、多状态约束（CT2-1 悬停视觉消歧、CT2-2 隐藏状态激活、CT2-3 可关闭弹窗遮挡）与时空操控约束（CT3-1 延时激活、CT3-2 动态轮播/滚动条目标、CT3-3 可拖动遮挡物）。
- **极简五动作与点击时确定性元素 ID 校验**：代理仅接收 1440×900 原始截图、纯目标指令（不提示操作步骤）及历史动作，隐藏 DOM 与无障碍树，在 `Scroll`、`Move`、`Drag`、`Wait`、`Click` 五动作空间内执行；一旦 `Click` 命中与目标稳定元素 ID 一致的控件即判成功并结束回合，每题均附人工核验参考轨迹用于计算参考效率比（RER）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

所有主表实验在 Playwright Chromium（`1440×900` 视口）中按统一协议执行：环境严格复位、**8 步动作预算**、贪婪解码单次运行。

- **四项核心指标与基线覆盖**：报告定位准确率 `GA (↑)`、平均动作开销 `AC (↓)`、成功轨迹的参考效率比 `RER = mean(|g_i|/|a_i|) (↑)` 与描述性总耗时 `TT (ms, ↓)`。主表对比 3 个开源 7B–8B 视觉语言模型（Qwen2.5-VL-7B、Qwen3-VL-8B、GUI-Owl-1.5-8B）与商业参考 GPT-5.5（全集 API 成本约 $74.9）。15 名人类受试者在 21 题全子类型套件（315 次试验，表 5）上取得 **94.6%** 成功率（均耗时 19.8s）。
- **因果受控干预与可学习性检验**：表 4 对比“完整任务 / 告知所需交互类型 / 代为执行揭示后仅点击”三种条件以定位瓶颈；附录表 A8 进一步以成功轨迹 SFT + 在线 GRPO 验证跨架构可学习性（验证集上 Qwen3-VL-8B 从 40.0%→59.2%、GUI-Owl-1.5-8B 从 35.0%→52.5%、InternVL3.5-8B 从 28.3%→47.5%），表 A2 验证跨 5 种视口分辨率稳健提升。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2（IGG 全部 601 项交互式定位任务，Playwright Chromium 1440×900 纯截图观测，5 动作空间，8 步预算，贪婪解码单次运行）：同步报告总体定位准确率 GA、平均动作开销 AC、参考效率比 RER 及平均总耗时 TT（毫秒，非硬件归一化）。

| 模型 | 总体定位准确率 GA（%） | 动作开销 AC↓ | 参考效率比 RER↑ | 总耗时 TT（ms↓） |
|---|---|---|---|---|
| GPT-5.5 | 79.4 | 4.04 | 0.92 | 77876 |
| GUI-Owl-1.5-8B | 31.6 | 6.34 | 0.89 | 15830 |
| Qwen3-VL-8B | 30.8 | 6.46 | 0.85 | 12094 |
| Qwen2.5-VL-7B | 22.3 | 6.88 | 0.72 | 15334 |

来源：[表 2（按约束类型与总体结果）](https://arxiv.org/html/2610.32536v1)。

- **商业前沿与开源 8B 模型间的 47.8 点鸿沟及共同死穴**：GPT-5.5 在全集达到 **79.4%** GA（仍落后人类 94.6% 逾 15 个百分点），但在 **CT3-2 动态目标交互（37.9%）** 与 **CT3-3 可拖动遮挡（40.0%）** 上明显失守；三个开源模型总体停留在 **22.3%–31.6%**，在可拖动遮挡上几乎完全失效（全员 **1.7%**），在视口滚动上也仅 10.8%–15.0%（vs GPT-5.5 86.2%）。
- **受控干预铁证“瓶在揭示，不在识别”**：表 4 显示，直接告诉 Qwen3-VL-8B 应执行何种揭示交互，准确率仅从 **30.8% 微升至 33.9%**（+3.1 pp）；而由环境代为完成揭示后只让模型做最后点击，准确率立即暴涨至 **81.9%**（+51.1 pp；GPT-5.4-Mini 从 72.4% 升至 90.4%）。失败轨迹诊断（表 A6）证实，需要 `Drag`、`Scroll`、`Move` 的失败案例中，Qwen3-VL-8B 分别在 **100.0%（59/59）**、**83.8%（207/247）** 与 **74.0%（71/96）** 的轨迹里根本未尝试对应动作。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

IGG 成功把“可见性恢复”独立为可复用、可训练且具因果诊断力的 GUI 基础轴，但在环境真实度与评测覆盖面上存在明确边界。

- **边界与混杂因素**：第一，全部 16 个环境为断开外网的可控 HTML 模拟应用，虽经人工保真打分与 16 组真伪配对验证，但无法完全替代复杂原生桌面软件（如系统右键菜单、跨进程浮窗与原生渲染引擎）的噪声与异步行为；第二，全量 601 题主表仅测 4 个模型（开源仅限 7B–8B 档位），缺乏更大开源 MoE 模型及其他前沿商业 CUA（Claude Opus、Gemini 3）的同台基线；第三，人类 94.6% 基线来自 21 题抽样套件而非全部 601 题，且总耗时 TT 未做本地与 API 硬件对齐。
- **未覆盖缺口与下一步控制**：下一步应纳入 30B+ 开源与多家前沿商业多模态模型补齐主表，引入多视口/跨平台移动触控交互，并将可拖动遮挡与动态追踪能力与端到端长程基准（OSWorld 2.0、ScreenSpot-Efficiency）联合检验。
<!-- EVIDENCE:limitations:END -->
