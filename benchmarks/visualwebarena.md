# VisualWebArena：视觉落地多模态网页智能体基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2024-01-24` · [原始来源](https://arxiv.org/html/2401.13649)<br>
> **GPT-4V (Image + Caps + SoM) — Overall SR: 16.37%** (首版最佳多模态代理)；**GPT-4 (Text-only AXTree) — Overall SR: 7.25%** (纯文本对照)；**Human — Overall SR: 88.70%** (人类参考上限)<br>
> <sub>表3，VisualWebArena 全部 910 项任务（Classifieds / Reddit / Shopping）成功率（%），对比纯文本、字幕增强、原生多模态与 Set-of-Marks（SoM）四类输入范式；人类基线 88.70%。<em>表 5 后续补充 GPT-4o (SoM) 达 19.78%，而官方实时榜单 2025–2026 年最高已升至 54.0%（SGV / Gemini 2.5 Flash），但不同提交混合了搜索树、工具学习与不同观测输入。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](visualwebarena.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/visualwebarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · ↗ 过渡 (Transition) · `2024-01-24` |
| **核心考察** | WebArena 的多模态视觉扩展基准，在分类广告（65,955 条商品）、购物与 Reddit 三个自托管网站上构建 910 项必须依赖图像感知、OCR 与图文输入理解的可执行网页任务。 |
| **评测维度** | `网页交互执行` · `视觉定位与元素识别` · `环境状态核验` · `长程多步界面规划` · `网页与实时搜索` · `多模态与 GUI` · `回答质量` · `执行成功` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2401.13649) · [💻 代码](https://github.com/web-arena-x/visualwebarena) · [🌐 项目](https://jykoh.com/vwa) · [🏆 榜单](https://docs.google.com/spreadsheets/d/1M801lEpBbKSNwP-vDBkC_pF7LdyGU1f_ufZb_NWNBZQ/edit?gid=2044883967#gid=2044883967) · [📊 结构化结果 JSON](../data/results/visualwebarena.json) · [📚 引用 0](https://www.semanticscholar.org/paper/29940eb40e36ba67f0d2ceb5571ebbc299eee11b) |
| **相关评测** | [GUIOpsBench](guiopsbench.md) · [WebArena](webarena.md) · [OSWorld 2.0](osworld-2.md) · [HealthOpsBench](healthopsbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/visualwebarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/visualwebarena-light.svg" />
  <img alt="VisualWebArena 主轨道成绩对比图（Success Rate (%)）" src="../assets/charts/visualwebarena-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 11 条已记录结果 · 7 个骨干模型 · 已记录最佳：54%（SGV (SoM) / Gemini 2.5 Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/visualwebarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读 ACL 2024 原文视觉任务构造、视觉评测原语、表 1–6 主实验与消融及附录 A–E，并核验官方 GitHub 与实时 Google Sheet 排行榜（2026-12-05）；未复现实验。

[arXiv:2401.13649v2](https://arxiv.org/html/2401.13649) · [Official code](https://github.com/web-arena-x/visualwebarena) · [Official VisualWebArena Leaderboard (2026-12-05)](https://docs.google.com/spreadsheets/d/1M801lEpBbKSNwP-vDBkC_pF7LdyGU1f_ufZb_NWNBZQ/edit?gid=2044883967#gid=2044883967)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

VisualWebArena（Koh et al., ACL 2024）直接回应前身 WebArena 几乎完全可由纯文本无障碍树求解的局限，新增基于 OSClass 搭建、含 65,955 条带图商品挂牌的 **Classifieds**（分类广告市场），并与 **Shopping**、**Reddit**（及自托管 Wikipedia）共同构建 910 项（源自 314 个模板）强制依赖视觉感知的任务。

- **真实视觉依赖与任务结构**：全部 910 项任务均要求理解页面图片颜色、外观、版式或文字——其中 **25.2%**（229 题）直接在用户目标中附带参考输入图像（如“把这名男子穿着的同类绿色 Polo 衫加入心愿单”），**17.1%** 要求从商品或输入图中进行 OCR，**8.7%** 需要精确图像匹配，另含 **46 题（5.1%）不可达任务**要求代理辨识并说明不可达原因。
- **相比既有基准的演化与视觉评测原语**：相比 WebArena，VisualWebArena 在 `exact_match`/`must_include`/`fuzzy_match` 之外新增 `must_exclude`、基于视觉问答模型的 `eval_vqa` 以及 `eval_fuzzy_image_match`，使开放式视觉网页操作的结果核验成为可能；同时提出面向网页的 Set-of-Marks（SoM）视觉标记交互基线，为后续多模态浏览器代理确立标准输入范式。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

VisualWebArena 将观测空间系统划分为四条对比轴，并按动作步数与视觉复杂度标注 Easy / Medium / Hard 难度等级。

- **四类观测与公平控制**：原文严格对照 Text-only（纯 AXTree）、Caption-augmented（AXTree + BLIP-2-T5XL 图片描述）、Multimodal（整页截图 + 字幕 + AXTree）与 Multimodal SoM（带编号红框截图 + 字幕 + 交互元素列表），动作空间涵盖 `click/hover/type/press/scroll/tab/stop` 共 12 类操作。官方实时排行榜自 2024 年 9 月起要求提交完整运行轨迹以供复核。
- **测试时搜索与观测混杂**：2024–2026 年官方榜单高分系统引入了截然不同的推理预算与观测范式——例如 `ExACT (R-MCTS)`（33.7%）与 `Tree Search`（26.4%）使用多分支树搜索，`SGV / Gemini 2.5 Flash`（54.0%）与 `WALT / GPT-5`（52.9%）结合 SoM 与工具/验证机制，而纯像素无 DOM 模型 `ViGoRL-7B` 仅 11.2%；对比时必须标明观测通道与搜索/重试预算。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表3 与表5：VisualWebArena 全部 910 项视觉网页任务在 Classifieds、Reddit、Shopping 三站及总成功率（%）；比较纯文本、字幕增强、原生多模态与 Set-of-Marks（SoM）观测。

| 模型与观测范式 | Classifieds（%） | Reddit（%） | Shopping（%） | 总成功率（%） |
|---|---|---|---|---|
| GPT-4 (Text-only AXTree) | 5.56 | 4.76 | 9.23 | 7.25 |
| GPT-4 + BLIP-2-T5XL (Caption-aug) | 8.55 | 8.57 | 16.74 | 12.75 |
| Gemini-Pro (Image+Caps+AXTree) | 3.42 | 4.29 | 8.15 | 6.04 |
| GPT-4V (Image+Caps+AXTree) | 8.12 | 12.38 | 19.74 | 15.05 |
| GPT-4V (Image+Caps+SoM) | 9.83 | 17.14 | 19.31 | 16.37 |
| Gemini-Pro-1.5 (Image+Caps+SoM) | 5.98 | 12.86 | 14.59 | 11.98 |
| GPT-4o (Image+Caps+SoM) | 20.51 | 16.67 | 20.82 | 19.78 |
| Human | 91.07 | 87.10 | 88.39 | 88.70 |

来源：[Table 3 & Table 5 (Section 6)](https://arxiv.org/html/2401.13649)。

- **视觉通道的决定性作用**：原文表 3 中纯文本 `GPT-4` 仅得 **7.25%**（验证了任务无法靠文本蒙混过关）；叠加 BLIP-2 字幕升至 12.75%；接入视觉截图后 `GPT-4V` 升至 15.05%，叠加 SoM 标记达到首版最佳 **16.37%**（表 5 后续 `GPT-4o + SoM` 达 19.78%），但仍与人类 **88.70%** 存在逾 68 个百分点鸿沟；且表 4 显示 OCR 任务（13.4%）显著难于非 OCR 任务（16.9%）。
- **截至 2026-12 官方榜单现状**：与文本版 WebArena 已破 86% 饱和不同，VisualWebArena 官方榜单最高分仍停留在 **54.0%**（`SGV / Gemini 2.5 Flash`，2025-07）、**52.9%**（`WALT / GPT-5`，2025-10）与 **48.7%**（`WebChallenger / GLM-4-32B`，2026-06），BrowserGym 通用脚手架最高仅 **33.7%**（`A3-Qwen3.5-9B`，2026-04），证明视觉网页推理远未饱和。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

VisualWebArena 成功保持了较长生命周期的区分度，但其封闭三站环境与视觉自动评测器仍存在明显边界。

- **边界与混杂因素**：第一，任务局限于 Classifieds、Shopping、Reddit 三个自托管网站，难以覆盖现代动态前端、视频/画布交互与复杂专业网页工具；第二，`eval_vqa` 与 `fuzzy_match` 引入了视觉/语言裁判模型噪声（AgentRewardBench 2025 审计显示原规则/混合评测器在 VWA 上的召回率仅 58.2%）；第三，主流高分方案仍重度依赖辅助字幕模型或 DOM/SoM 标注，纯像素视觉代理得分仍低。
- **未覆盖缺口与下一坐标**：下一阶段应在严格分离纯像素与 DOM/SoM 轨道的条件下审计视觉裁判一致性，并与开放实时互联网（**Online-Mind2Web**）及高分辨率桌面多软件视觉环境（**OSWorld-Verified**、**ScreenSpot-Pro**）联合检验。
<!-- EVIDENCE:limitations:END -->
