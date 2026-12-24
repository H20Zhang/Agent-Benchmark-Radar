# ScreenSpot-Pro：高分辨率专业桌面软件 GUI 定位标杆基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2025-04-04` · [原始来源](https://arxiv.org/html/2504.07981)<br>
> **OS-Atlas-7B (Single-pass) — Overall Avg Accuracy: 18.9%** (首版端到端单次前向最佳（图标仅 4.0%）)；**ScreenSeekeR / OS-Atlas-7B (Multi-round) — Overall Avg Accuracy: 48.1%** (首版多轮级联搜索最佳（图标 22.4%）)<br>
> <sub>表3 与表4，ScreenSpot-Pro 23 款专业软件 + 3 大系统 6 大类别整体点击命中率（%），区分端到端单次前向模型（表3）与多轮裁剪搜索框架（表4，OS-Atlas-7B 底座）。<em>截至 2026-12 官方排行榜（101 款模型）单次前向最佳达 73.37%（Indeed-UI-8B），多轮缩放/级联集成达 85.71%（GAMA-Cascade），单次与多轮计算预算不可混排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](screenspot-pro.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/screenspot-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · ↗ 过渡 (Transition) · `2025-04-04` |
| **核心考察** | 面向高分辨率专业桌面软件的 GUI 视觉定位基准，覆盖 23 款工程/创意/科学/开发专业软件与 3 大操作系统共 6 类界面，并维护收录 101 款模型的官方实时定位排行榜。 |
| **评测维度** | `桌面操作系统操控` · `视觉定位与元素识别` · `代码与研究仓库` · `多模态与 GUI` · `回答质量` · `执行成功` · `确定性指标` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2504.07981) · [💻 代码](https://github.com/likaixin2000/ScreenSpot-Pro-GUI-Grounding) · [📦 数据](https://huggingface.co/datasets/likaixin/ScreenSpot-Pro) · [🏆 榜单](https://gui-agent.github.io/grounding-leaderboard/) · [📊 结构化结果 JSON](../data/results/screenspot-pro.json) · [📚 引用 385](https://www.semanticscholar.org/paper/df7b286e53d66c6881966b5e6904f7fa5e6d774b) |
| **相关评测** | [OSWorld](osworld.md) · [ScreenSpot](screenspot.md) · [OSWorld-Verified](osworld-verified.md) · [TerminalWorld Multimodal](terminalworld-multimodal.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/screenspot-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/screenspot-pro-light.svg" />
  <img alt="ScreenSpot-Pro 主轨道成绩对比图（Overall Grounding Accuracy (%)）" src="../assets/charts/screenspot-pro-light.svg" width="100%" />
</picture>

<sub>Overall Grounding Accuracy (%) · 20 条已记录结果 · 11 个骨干模型 · 已记录最佳：73.37%（Direct (Single-pass) / Indeed-UI-8B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/screenspot-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文 23 款专业软件采集准则、ScreenSeekeR 搜索框架、表 1–6 主结果与中文子集消融及局限性，并直接解析官方实时排行榜原始 JSON（gui-agent.github.io/grounding-leaderboard/results/screenspot_pro.json，共 101 款模型，2026-12-05）；未复现实验。

[arXiv:2504.07981v1](https://arxiv.org/html/2504.07981) · [Official ScreenSpot-Pro Leaderboard (101 models, 2026-12-05)](https://gui-agent.github.io/grounding-leaderboard/) · [Official dataset](https://huggingface.co/datasets/likaixin/ScreenSpot-Pro)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

ScreenSpot-Pro（Li et al., 2025-04-04）直击原始 ScreenSpot 消费级应用趋于饱和的痛点，聚焦真实生产环境中最考验像素级视觉理解的高分辨率专业桌面软件，由真实软件从业者采集 **23 款专业应用 + 3 大操作系统通用界面**（跨 Windows 11、macOS Sonoma、Ubuntu 24.04）的高清未裁剪整屏截图，覆盖 6 大领域：**开发编程**（VS Code、PyCharm、Android Studio、Quartus、VMware）、**创意设计**（Photoshop、Premiere、Illustrator、Blender、FL Studio、Unreal Engine、DaVinci Resolve）、**CAD 工程**（AutoCAD、SolidWorks、Inventor、Vivado）、**科学分析**（MATLAB、Origin、Stata、EViews）、**办公套件**（Word、Excel、PowerPoint）及 **OS 通用**，并附带中文指令子集 `ScreenSpot-Pro-CN`。

- **相比既有基准的演化**：相较原始 ScreenSpot 的大按钮消费级界面，ScreenSpot-Pro 中目标控件常仅占整张高分屏幕的极小像素比例且充满无文本专业符号图标（如 CAD 约束图标、IDE 调试图标），令此前在 ScreenSpot 上表现优异的 `SeeClick`（53.4% → **1.1%**）与 `OS-Atlas-7B`（~82% → **18.9%**）瞬间大幅崩塌。
- **端到端单次 vs. 视觉搜索双范式**：论文同时提出无训练递归区域搜索框架 `ScreenSeekeR`，把 `OS-Atlas-7B` 从 18.9% 跃升至 48.1%，开启了“高分辨率原生单次视觉编码器”与“测试时多次裁剪缩放/级联一致性验证”两条竞争技术路线。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

官方实时排行榜（`gui-agent.github.io/grounding-leaderboard/`，截至 2026-12-05 已收录 101 个模型/管线）采用确定性点落框准确率，并在汇总全部 26 个软件桶的同时拆分 `Text` 与 `Icon` 子指标。

- **单次前向与多轮缩放/级联严格分轨**：榜单中混排了单模型单次前向推理（如 `Indeed-UI-8B` 73.37%、`Indeed-UI-32B` 73.31%、`Holo2-235B-A22B` 70.59%）与多轮裁剪放大、代理式迭代或多模型一致性级联系统（如 `GAMA-Cascade` 85.71%、`GroundCascade` 平均每次调用 2.572 次模型推理达 85.14%、`Indeed-UI-32B-zoomin` 82.73%、`Holo2-235B-A22B (Agentic)` 78.49%）。为确保推理计算预算公平，本库主轨道严格锁定 **单次前向直接定位**（Single-pass），并将 **多轮缩放/级联/代理搜索**独立置于次级轨道。
- **双语指令敏感性**：附录表 6 显示全部首版模型在中文指令 `ScreenSpot-Pro-CN` 上普遍下滑（`OS-Atlas-7B` 18.9% → 16.8%、`UGround-7B` 16.5% → 7.7%），提示指令语言分布亦是重要混杂项。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表3 与表4：ScreenSpot-Pro 全量专业高分辨率桌面软件上的文本（Text）、图标（Icon）与总体点击定位准确率（%），区分端到端单次前向模型与多轮裁剪/级联搜索方法。

| 模型 / 搜索方法 | 文本均值（%） | 图标均值（%） | 总准确率（%） |
|---|---|---|---|
| ScreenSeekeR (OS-Atlas-7B, multi-round) | 64.1 | 22.4 | 48.1 |
| ReGround (OS-Atlas-7B, multi-round) | 55.7 | 15.1 | 40.2 |
| OS-Atlas-7B (single-pass) | 28.1 | 4.0 | 18.9 |
| UGround-7B (single-pass) | 25.0 | 2.8 | 16.5 |
| AriaUI-3.9B (single-pass) | 17.1 | 2.0 | 11.3 |
| CogAgent-18B (single-pass) | 12.0 | 0.8 | 7.7 |
| ShowUI-2B (single-pass) | 10.8 | 2.6 | 7.7 |
| OS-Atlas-4B (single-pass) | 5.0 | 1.7 | 3.7 |
| Qwen2-VL-7B (single-pass) | 2.5 | 0.2 | 1.6 |
| SeeClick-7B (single-pass) | 1.8 | 0.0 | 1.1 |
| GPT-4o (single-pass) | 1.3 | 0.0 | 0.8 |

来源：[Table 3 & Table 4 (Section 5)](https://arxiv.org/html/2504.07981)。

- **2025 发布期图标定位灾难**：原文表 3 中端到端单次前向最高仅 `OS-Atlas-7B` **18.9%**（文本 28.1%，图标仅 **4.0%**），`UGround-7B` 16.5%（图标 2.8%），`GPT-4o`（0.8%）与 `SeeClick`（1.1%）在专业图标上均为 **0.0%**；表 4 的 `ScreenSeekeR` 借力多轮区域定位将总准确率推升至 **48.1%**（+29.2pp），证明“分辨率瓶颈 + 全局注意力稀释”是主因。
- **2025–2026 官方排行榜突破**：在 2026 年官方 101 模型榜单上，高分辨率原生 GUI 模型已将 **单次前向** 推至 70%–73% 爬坡区：`Indeed-UI-8B` **73.37%**（文本 83.6%，图标 56.8%）、`Indeed-UI-32B` **73.31%**、`KV-Ground-GuiOwl1.5-8B` **73.18%**、`Duvo Eye-1` **72.93%**、`Holo2-235B-A22B` **70.59%**（图标达 71.4% 极为亮眼）、`UI-Venus-1-5-30B-A3B` **69.64%**；而 **多轮缩放/级联轨道** 更跃升至 `GAMA-Cascade` **85.71%**（文本 92.9%，图标 74.0%）、`GroundCascade (Indeed-UI-32B + KV-Ground-8B)` **85.14%** 与 `Indeed-UI-32B-zoomin` **82.73%**，显示纯单次小图标定位仍有近 25–30 个百分点提升空间。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

ScreenSpot-Pro 是当代最严苛的高分辨率桌面视觉定位基准，但其静态单步边界必须清醒认识。

- **边界与混杂因素**：第一，论文明确说明因商业专业软件（Photoshop、SolidWorks、AutoCAD 等）许可限制，基准仅测单步静态截图定位，不包含多步规划、弹窗联动、快捷键组合或真实软件执行验证；第二，当前排行榜最高分（85%+）主要来自多模型级联与多次局部缩放（2–3× 推理开销），若不与单次前向分轨会掩盖底层视觉编码器的真实原生分辨率极限；第三，尽管总分突破 70%–85%，多数单次模型在 CAD 与专业图标子集仍显著滞后于文本元素。
- **未覆盖缺口与下一坐标**：高分辨率定位评测应持续维持单次前向与多轮搜索分轨并强制报告图标子分与推理调用次数；要验证专业软件中的真实闭环操控能力，则须与 **OSWorld-Verified**、**WindowsAgentArena** 及 2026 年新一代专业桌面执行环境联动。
<!-- EVIDENCE:limitations:END -->
