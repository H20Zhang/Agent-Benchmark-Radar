# GUITAR-Bench：面向无预言 GUI 遍历测试与缺陷发现的视觉代理基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-26` · [原始来源](https://arxiv.org/html/2611.35635v1)<br>
> **Claude Code (Opus 5.5) — Defect Recall (%): 72.6%** (商用脚手架最高（Reach 94.7%，Far 50.0%，F1 43.7%）)；**Simple Harness (Opus 5.5) — Defect Recall (%): 42.1%** (受控轻量脚手架最高（Far 25.0%，F1 17.4%）)；**Simple Harness (DeepSeek-V4-Pro / V4.1-Flash) — Defect Recall (%): 27.4%** (受控脚手架开源并列第一（F1 12.3% / 14.6%）)<br>
> <sub>表 1 / 附表 A4 与 A7，GUITAR-Bench 20 款 Web 应用 95 项缺陷在 B=300 纯截图预算下的 Recall 与 F1。<em>Claude Code 与 Simple Harness 属不同脚手架（同模型相差 30.5 pp）；且单次运行存在约 5 pp 方差。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](guitar-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/guitar-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-11-26` |
| **核心考察** | 面向无预言视觉 GUI 遍历测试的基准（20 款真实开源与商用仿写 Web 应用、95 项从 3,595 条真实提交提炼并经差异回放与双人复核验证的缺陷），揭示纯截图代理在受控脚手架下召回率仅 6.3%–42.1%（Claude Code Opus 5.5 达 72.6% / F1 43.7%），远距跨页症状成核心短板。 |
| **评测维度** | `网页交互执行` · `环境状态核验` · `动态界面与安全鲁棒` · `长程多步界面规划` · `网页与实时搜索` · `多模态与 GUI` · `执行成功` · `鲁棒性与安全` · `可执行验证` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.35635v1) · [📊 结构化结果 JSON](../data/results/guitar-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/46db780e360390ef115ca2bfac4a39c282b1f25c) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [EgoUseBench](egousebench.md) · [A11yDetectBench](a11ydetectbench.md) · [WebArena](webarena.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/guitar-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/guitar-bench-light.svg" />
  <img alt="GUITAR-Bench 主轨道成绩对比图（Defect Recall (%)）" src="../assets/charts/guitar-bench-light.svg" width="100%" />
</picture>

<sub>Defect Recall (%) · 20 条已记录结果 · 7 个骨干模型 · 已记录最佳：72.6%（Claude Code (B=300) / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/guitar-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部正文章节与附录 A–C（含 22 仓库 3,595 条真实 GUI 修复提交提炼的 26 类缺陷模式、差异回放验证管线、20 款 Web 应用 95 项经双人复核的缺陷分布、表 1–4 及附表 A1–A8 的双脚手架 10 组运行、动作预算扩展、精确率/F1 与闭环修复实验），v1 尚未附公开代码库链接；未复现实验。

[arXiv:2611.35635v1](https://arxiv.org/html/2611.35635v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

相比给定明确目标指令且默认应用无 Bug 的导航基准（WebArena、OSWorld、AndroidWorld），以及预先提供测试意图与预期结果（测试预言）的验证基准（如 WebGen-Bench、GTArena），GUITAR-Bench 面向 AI 编码时代“生成廉价、GUI 验收成瓶颈”的现实，将评测对象转向**无预言 GUI 遍历测试（Oracle-Free Traversal Testing）**：代理仅获一个运行中的 Web 应用与动作预算，必须自主规划探索、构造预期行为（预言）、触发交互并识别报告异常。

- **从 3,595 条真实提交提炼模式 × 差异回放验证的 95 项缺陷**：作者从 22 个知名开源项目（React/Vue/Ember/Android，如 Grafana、Metabase、n8n、Excalidraw）挖掘 3,595 条 GUI 缺陷修复提交，抽象为 26 种跨应用缺陷模式（覆盖 5 类：显示类内容渲染 CR 17 项、元素布局 EL 22 项；交互类操作无响应 ONR 19 项、非预期结果 UTR 31 项、导航逻辑错 NLE 6 项）。随后在 **20 款 Web 应用**（10 个真实 GitHub 开源项目 163.1k LOC、40 缺陷 + 10 个 CUA-Gym-Hub 商用前端仿写 55.0k LOC、55 缺陷；共 4,261 个可注入位点）中定向注入缺陷，所有候选缺陷必须在干净版与缺陷版上通过**差异回放（Differential Replay）**验证症状仅在注入后出现，再经六位标注者双人独立复核（95/103 = 92% 保留，一致率 85%）。其中 24% 属深层路径（Deep，≥3 步到达），14% 交互缺陷属远距症状（Far，8 项，在触发页正常、切换页面后才显露）。
- **把 Agent-as-a-Judge 本身变成被测对象并闭环验证可修复性**：除召回率（Recall）、触达率（Reach）、到达后召回（Rec.|R.）与界面覆盖率（Cov.）外，表 3 进一步测试“发现→修复”闭环：将 Claude Code (Opus 5.5) 检出的 69 项缺陷交回其修复，**67/69（97.1%）**成功修好，直接证明当前应用质检的真正瓶颈在于“看不出、测不到”而非“修不好”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

所有代理均运行在**纯视觉截图 + 像素坐标动作空间**（click/type/scroll/back/reload + `report(description, location)`），禁止访问 DOM 与无障碍树，主预算 $B = 300$ 步（RQ3 扩展至 500 步）。报告匹配采用 LLM-as-a-Judge，经 60 条分层样本双人共识审计达 **96.7% 一致率**（Cohen's $\kappa = 0.93$，表 4）。实验刻意设置两组脚手架以隔离模型与框架贡献：

- **Controlled Simple Harness（受控轻量 ReAct 脚手架，7 款模型）**：提供最近 3 帧截图、持久笔记与已访问页列表，横向比较 Opus 5.5、DeepSeek-V4-Pro、DeepSeek-V4.1-Flash、Gemini 3.8 Flash、GLM-5.3-Flash、Qwen3.7-Plus 与 Doubao-Seed-2.1-Turbo。
- **Commercial Claude Code Harness（3 款模型，附表 A4）**：对比 Opus 5.5、DeepSeek-V4.1-Flash 与 GLM-5.3-Flash 在自带规划与记忆机制下的提升——同为 Opus 5.5 时，Claude Code 把 Recall 从 **42.1%** 拉升至 **72.6%**（+30.5 pp，且报告数更少：237 vs 383，Precision 从 11.0% 升至 31.2%），揭示测试脚手架的增益达受控模型间最大差距的两倍。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表 1、附表 A4 与附表 A7（GUITAR-Bench 20 款 Web 应用 / 95 项经核验 GUI 缺陷，纯截图+像素坐标、无 DOM/无障碍树、无测试预言、动作预算 B=300）：同步报告界面覆盖率 Cov.（%）、缺陷触达率 Reach（%）、主指标召回率 Recall（%）、远距症状召回 Far（%）、精确率 Precision（%）与 F1（%）。

| 系统 / 模型 | Cov.（%） | Reach（%） | Recall（%） | Far 召回（%） | Precision（%） | F1（%） |
|---|---:|---:|---:|---:|---:|---:|
| Claude Code (Opus 5.5) | 80.0 | 94.7 | 72.6 | 50.0 | 31.2 | 43.7 |
| Claude Code (DeepSeek-V4.1-Flash) | 66.7 | 86.3 | 24.2 | 12.5 | 12.5 | 16.5 |
| Claude Code (GLM-5.3-Flash) | 68.9 | 86.3 | 23.2 | 25.0 | 4.3 | 7.3 |
| Simple Harness (Opus 5.5) | 68.6 | 83.2 | 42.1 | 25.0 | 11.0 | 17.4 |
| Simple Harness (DeepSeek-V4-Pro) | 65.1 | 82.1 | 27.4 | 12.5 | 7.9 | 12.3 |
| Simple Harness (DeepSeek-V4.1-Flash) | 59.8 | 78.9 | 27.4 | 12.5 | 10.0 | 14.6 |
| Simple Harness (Gemini 3.8 Flash) | 74.0 | 87.4 | 25.3 | 12.5 | 9.4 | 13.7 |
| Simple Harness (GLM-5.3-Flash) | 61.3 | 78.9 | 18.9 | 25.0 | 5.6 | 8.7 |
| Simple Harness (Qwen3.7-Plus) | 52.8 | 74.7 | 13.7 | 0.0 | 7.3 | 9.5 |
| Simple Harness (Doubao-Seed-2.1-Turbo) | 58.9 | 71.6 | 6.3 | 0.0 | 2.4 | 3.5 |

来源：[Table 1、Table A4（全部 10 组模型×脚手架扩展结果）与 Table A7（Precision/Recall/F1）](https://arxiv.org/html/2611.35635v1)；95% 应用级 Bootstrap 置信区间见附表 A5，4 次重复波动见附表 A6。

- **走得到却“视而不见”，远距跨页症状成最大死穴**：受控脚手架下各模型触达率已达 **71.6%–87.4%**，但实际检出率仅 **6.3%–42.1%**；即便最强的 **Claude Code (Opus 5.5)** 触达 94.7% 仍漏报 27.4% 缺陷（且 18 项缺陷被所有模型集体漏掉）。跨页面才显现的 **Far 缺陷**（8 项）最为致命：最强系统仅召回 50.0%，受控模型最高 25.0%，Qwen3.7-Plus 与 Doubao 均为 0.0%。
- **高误报噪声与预言构造缺陷**：精确率（Precision）普遍仅 **2.4%–31.2%**（F1 最高 43.7%）；附表 A8 人工审计显示 Claude Code 未匹配报告中 55% 实为原应用自带真实 Bug，而轻量脚手架未匹配报告中 80%–95% 确系误报。同时，状态条件型缺陷（如输入搜索词后 Create 按钮错误置灰）在受控模型上召回率为 **0.0%**（92% 未触发）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

GUITAR-Bench 开创了可控合成缺陷驱动的无预言 GUI 遍历测试评测范式，但其规模、评判机制与单次运行方差构成明显边界。

- **边界与混杂因素**：第一，主指标聚焦 95 项注入缺陷的 Recall（且 Far 远距子集仅 8 项），应用自带未记录 Bug 使 Precision 成为保守下界，需结合附表 A8 人工抽检区分真实新缺陷与假阳性；第二，自由文本缺陷报告依赖 LLM 裁判匹配（60 例审计一致率 96.7%，κ=0.93），而非纯程序化判定；第三，主表大多为单次运行，附表 A6 4 次重复实验显示单模型运行间标准差约 **4.9–5.2 pp**（GLM-5.3-Flash 单次波动达 18.9%–31.6%），应用级 95% CI 宽达 ±8–11 pp；第四，所有 20 款应用均为 Web 前端（含 10 个 AI 仿写 Mock），尚未涵盖原生桌面或移动端 App，且 v1 尚未发布公开仓库链接。
- **未覆盖缺口与下一步控制**：后续需公开发布应用容器与缺陷注入管线、扩充远距状态缺陷与跨平台（桌面/移动）测试集，并建立支持多次重复均值与确定性报告结构化匹配的精度—召回联合榜单。
<!-- EVIDENCE:limitations:END -->
