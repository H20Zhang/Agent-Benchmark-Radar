# A11yDetectBench：面向浏览器代理交互式 Web 无障碍缺陷检测的基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-26` · [原始来源](https://arxiv.org/html/2611.35506v1)<br>
> **Kimi-K2.6 (browser-use) — Links L3 Issue-List Recall: 0.48** (最大类别 Links L3 召回最高（Precision 0.43；Focus 仅 0.10）)；**GPT-5.5 (browser-use) — Errors/status & Keyboard L3 Recall: 0.40 / 0.38** (Errors/status（0.40）与 Keyboard（0.38）领先，Focus L3 仅 0.03)；**GPT-5.2 (browser-use) — No-issue Control Accuracy: 0.93–1.00** (修复态无缺陷对照最保守（表 III），但 Focus L3 召回仅 0.01)<br>
> <sub>表 II，A11yDetectBench 标准 browser-use 设置（25 步、3 次重复）按四类 WCAG 审核类别报告的 L3 元素级缺陷清单召回率。<em>四类 WCAG 检查所需证据异质，不可跨类别合并为单一总分；且主评测仅覆盖 browser-use 框架下的 3 款模型。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](a11ydetectbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/a11ydetectbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-11-26` |
| **核心考察** | 基于 WebArena 四款应用与 WCAG Accessibility Insights 手工审核流程构建的 686 项浏览器代理无障碍缺陷报告基准，通过 L1–L3 信息披露、121 项修复态无缺陷对照与结构化清单匹配，揭示 Focus 清单 L3 召回仅 0.01–0.10 且瓶颈在交互证据获取而非规范知识。 |
| **评测维度** | `网页交互执行` · `环境状态核验` · `动态界面与安全鲁棒` · `网页与实时搜索` · `多模态与 GUI` · `执行成功` · `鲁棒性与安全` · `确定性指标` · `可执行验证` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.35506v1) · [💻 代码](https://github.com/cckkq/A11yDetectBench) · [📊 结构化结果 JSON](../data/results/a11ydetectbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/8feaa21ffe73f7139de85e7298e929cd1f636808) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [Seam](seam.md) · [EgoUseBench](egousebench.md) · [GUITAR-Bench](guitar-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/a11ydetectbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/a11ydetectbench-light.svg" />
  <img alt="A11yDetectBench 主轨道成绩对比图（Links L3 Issue-List Recall (0-1)）" src="../assets/charts/a11ydetectbench-light.svg" width="100%" />
</picture>

<sub>Links L3 Issue-List Recall (0-1) · 12 条已记录结果 · 3 个骨干模型 · 已记录最佳：0.48（browser-use (25 steps) / Kimi-K2.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/a11ydetectbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部正文章节（含 4 款 WebArena 应用与 4 类 WCAG Accessibility Insights 手工审核类别、686 项可执行任务与修复态无缺陷对照设计、结构化报告匹配公式、表 I–VI 的 browser-use 主实验与步数/探针信息/WAI 参考三项诊断分析及有效性威胁），并核验官方 GitHub 代码库可访问；未复现实验。

[arXiv:2611.35506v1](https://arxiv.org/html/2611.35506v1) · [Official code](https://github.com/cckkq/A11yDetectBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比静态 DOM 扫描工具（如 axe-core）只能捕捉显式标记错误，以及现有浏览器基准（WebArena、Online-Mind2Web）只测一般业务任务完成率，A11yDetectBench 把评测对象推进到**需要渲染态观察、键盘/焦点交互与 WCAG 规范判定的交互式无障碍缺陷报告**。任务依托 WebArena 的 4 款可复现应用（Shopping、Shopping Admin、GitLab、Reddit）与微软开源工具 Accessibility Insights for Web 的手动 Assessment 流程构建，并由三名具备两年以上无障碍测试经验的评审员双人独立核验达成共识。

- **686 项可执行任务 × 3 类任务型 × 3 级信息披露**：覆盖 **Links**（282 题）、**Keyboard**（162 题）、**Errors/status**（150 题）与 **Focus**（92 题）四大 WCAG 审核类别，细分为：（1）**363 项 Selected-issue**（121 条人工确认缺陷 × L1/L2/L3 三级披露：L1 明示目标元素与具体检查项、L2 隐藏目标但固定检查项、L3 仅给大类）；（2）**121 项 No-issue Controls**（人工修复原缺陷并经复核确认消除后的配对无缺陷对照，专测误报/过度报警）；（3）**202 项 Issue-list**（108 项 L2 + 94 项 L3 页面范围全量缺陷清单报告）。
- **结构化字段确定性匹配与反虚高口径**：评测器仅对最终结构化 JSON 报告的 `target ∧ check ∧ issue` 三要素做确定性规则匹配（轨迹中看到但未写入报告不计分），元素级精确率与召回率将格式错误或执行失败的尝试保留在分母并计入假阳性单元，杜绝因拒答/崩溃带来的虚高精确率。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在统一开源浏览器代理框架 `browser-use` 下比较 **GPT-5.2、GPT-5.5 与 Kimi-K2.6** 三款模型（headless 执行、temperature=0、上限 25 步、每任务变体同步运行 **3 次**取均值；作者明确指出四类检查依赖的视觉/DOM/交互证据异质，因此按类别分列报告而非强行合并为单一榜单排名）。

- **无缺陷对照检验过度报警（表 III）**：GPT-5.2（0.93–1.00）与 GPT-5.5（0.89–1.00）在修复态对照上较保守，而 Kimi-K2.6 在交互密集的 Focus（0.69）与 Keyboard（0.83）上明显更容易在无缺陷控件上误报。
- **三项控制诊断定位真实短板（表 IV–VI）**：（1）将步数从 25 翻倍至 50 步（表 IV）增益微弱且不一致（Focus L1 反从 0.81 降至 0.73）；（2）在提示词追加完整 W3C WAI Understanding 标准正文（表 VI）反而使 GPT-5.5 在 WCAG 2.1.1 Keyboard L1 上从 **0.94 跌至 0.73**，说明缺的不是无障碍规范知识；（3）而向代理注入基于浏览器 Tab 遍历采集的**事实性页面交互探针信号**（表 V，不含真值或结论）后，GPT-5.2 在 Keyboard 导航 L2 清单召回从 **0.10 飙升至 0.67**、精确率从 **0.47 飙升至 0.88**，Visible focus L2 召回从 **0.03 升至 0.20**，证明核心瓶颈在于交互证据获取与目标绑定。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 II（A11yDetectBench 标准 browser-use 设置：temperature=0、25 步预算、每任务 3 次同步重复均值，0.00–1.00 比例）：分四类 WCAG 审核维度报告 L1/L2/L3 选定缺陷命中率（Hit）与 L2/L3 元素级缺陷清单召回率（Recall）与精确率（Precision）。

| 类别与模型 | Selected L1 Hit | Selected L2 Hit | Selected L3 Hit | Issue-list L2 Recall | Issue-list L2 Precision | Issue-list L3 Recall | Issue-list L3 Precision |
|---|---:|---:|---:|---:|---:|---:|---:|
| Keyboard — GPT-5.2 | 0.82 | 0.39 | 0.14 | 0.15 | 0.55 | 0.10 | 0.51 |
| Keyboard — GPT-5.5 | 0.85 | 0.46 | 0.30 | 0.44 | 0.35 | 0.38 | 0.31 |
| Keyboard — Kimi-K2.6 | 0.57 | 0.36 | 0.21 | 0.42 | 0.36 | 0.38 | 0.21 |
| Focus — GPT-5.2 | 0.79 | 0.06 | 0.02 | 0.02 | 0.08 | 0.01 | 0.03 |
| Focus — GPT-5.5 | 0.81 | 0.31 | 0.10 | 0.15 | 0.17 | 0.03 | 0.03 |
| Focus — Kimi-K2.6 | 0.50 | 0.27 | 0.13 | 0.17 | 0.03 | 0.10 | 0.02 |
| Errors/status — GPT-5.2 | 0.60 | 0.56 | 0.36 | 0.51 | 0.61 | 0.30 | 0.34 |
| Errors/status — GPT-5.5 | 0.68 | 0.47 | 0.36 | 0.40 | 0.40 | 0.40 | 0.40 |
| Errors/status — Kimi-K2.6 | 0.68 | 0.54 | 0.41 | 0.47 | 0.48 | 0.36 | 0.23 |
| Links — GPT-5.2 | 0.45 | 0.38 | 0.30 | 0.21 | 0.50 | 0.21 | 0.38 |
| Links — GPT-5.5 | 0.65 | 0.56 | 0.35 | 0.56 | 0.73 | 0.33 | 0.43 |
| Links — Kimi-K2.6 | 0.93 | 0.69 | 0.43 | 0.61 | 0.64 | 0.48 | 0.43 |

来源：[Table II（标准 browser-use 条件下的分类主结果，0.00–1.00）](https://arxiv.org/html/2611.35506v1)；修复态无缺陷对照见表 III，诊断消融见表 IV–VI。

- **从明示目标（L1）到真实审计清单（L2/L3）断崖衰减**：当目标与检查项同时给出（L1）时，模型在各维度可达 0.68–0.93；一旦隐藏目标并要求输出完整清单，**Focus（焦点可见性）几乎全线崩塌**——L2 Recall 最高仅 **0.17**（Precision ≤ 0.17），L3 Recall 仅 **0.01–0.10**（Precision 0.02–0.03）。即使相对容易的 **Links** 类别，L3 Recall 最高也仅 **0.48**（Kimi-K2.6，Precision 0.43）。
- **跨类别能力分化显著**：GPT-5.5 在 Keyboard（L1 0.85 / L2 Rec 0.44）与 Focus（L1 0.81）表现最好，而 Kimi-K2.6 在 Links（L1 0.93 / L3 Rec 0.48）反超两款 GPT-5 模型，验证了分维度报告的必要性。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

A11yDetectBench 为交互式 Web 无障碍审计建立了首个带修复态阴性对照的可执行基准，但覆盖广度与评测模型范围仍属初版规模。

- **边界与混杂因素**：第一，仅覆盖 WebArena 的 4 款开源 Web 应用与 4 个 WCAG 手工类别，不代表全网现代 SPA 框架、全量 WCAG 规范或整站合规认证；第二，主实验仅在单一框架（`browser-use`）下评测了 3 款模型（GPT-5.2、GPT-5.5、Kimi-K2.6），尚未覆盖 Claude 5/Opus 5.5、Gemini 4 或纯视觉像素代理，且不同浏览器观察接口对焦点/键盘探查能力影响极大；第三，无缺陷对照仅在 L1（目标与检查项同时披露）下运行，未测 L2/L3 开放扫描场景下的全页假阳性率；第四，人工标注虽经双人共识复核，仍可能遗漏页面规定范围外的其余真实缺陷。
- **未覆盖缺口与下一步控制**：下一步应扩展至更多前沿模型与原生视觉/键盘交互脚手架、补充 L2/L3 级别无缺陷页面对照以量化开放审计误报，并扩展至色彩对比度、ARIA 实时区域与屏幕阅读器语义一致性检测。
<!-- EVIDENCE:limitations:END -->
