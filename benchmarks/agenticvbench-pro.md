# AgenticVBench Pro

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版论文：2026-12-09（实时榜单截至 2026-12-07）` · [原始来源](https://agenticvbench.com)<br>
> **GPT-6.3 Astra · Codex (GUI+CLI) — Creator & Brand Mean Score (0–1): 0.5037** (实时榜单最佳（短片 0.3441，$19.01/次）)；**Claude Fable 5.2 · Claude Code (GUI+CLI) — Creator & Brand Mean Score (0–1): 0.3903** (论文 12 代理最佳（短片 0.2703，$80.33/次）)；**GPT-6.2 Astra · Codex (GUI+CLI) — Short Films Mean Score (0–1): 0.2787** (论文 12 代理短片最佳（创作者与品牌 0.3712）)<br>
> <sub>官网实时榜单 agenticvbench.com（20 项创作者与品牌专业软件任务，GUI+CLI，发布成片 = 1.0，无 VLM 裁判）；13 款前沿代理（含论文 12 款与新增 GPT-6.3 Astra）。<em>模型与各自原生编码脚手架耦合评测；短片与无绑定任务部分主观项使用被测模型 Gemini 4 Hydrogen 作为 VLM 裁判（创作者与品牌主轨无 VLM 裁判）。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](agenticvbench-pro.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/agenticvbench-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-12-09` |
| **核心考察** | 面向真实商业后期制作的桌面计算机操控基准，涵盖 CapCut、DaVinci Resolve、Premiere Pro 与 Kdenlive 中 53 项实拍与品牌交付任务（GUI+CLI），以客户发布成片锚定评分（与 7 位职业剪辑师盲评 Spearman ρ = 0.97），暴露前沿代理“能达规格却缺剪辑工艺”的核心短板。 |
| **评测维度** | `桌面操作系统操控` · `跨应用工作流` · `环境状态核验` · `长程多步界面规划` · `代码与研究仓库` · `多模态与 GUI` · `多源与异构数据` · `回答质量` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.14340v1) · [🏆 榜单](https://agenticvbench.com) · [📊 结构化结果 JSON](../data/results/agenticvbench-pro.json) · [📚 引用 0](https://www.semanticscholar.org/paper/33d691a72908ae4e8c5ccd2b24775d358f79a114) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [ShellOrScreen](shellorscreen.md) · [MacAgentBench](macagentbench.md) · [WindowsWorld](windowsworld.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agenticvbench-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agenticvbench-pro-light.svg" />
  <img alt="AgenticVBench Pro 主轨道成绩对比图（Mean Edit Score (0–1)）" src="../assets/charts/agenticvbench-pro-light.svg" width="100%" />
</picture>

<sub>Mean Edit Score (0–1) · 35 条已记录结果 · 12 个骨干模型 · 已记录最佳：0.5037（Codex (GUI+CLI) / GPT-6.3 Astra） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/agenticvbench-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 8 节与附录 A–D（含 53 项真实后期制作任务清单表 1 与表 4、12 款前沿编码代理配置表 2、编码代理与商用视频代理对比表 3、GUI-only 与 GUI+CLI 消融表 5、7 位职业剪辑师盲评人机一致性研究及局限讨论），并核验官网实时榜单 agenticvbench.com（截至 2026-12-07，含最新 13 款模型逐类分值与成本）；未独立复现实验。

[arXiv:2612.14340v1](https://arxiv.org/html/2612.14340v1) · [Official leaderboard (2026-12-07)](https://agenticvbench.com)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

AgenticVBench Pro 以**专业桌面非线性剪辑与后期制作软件中的真实商业交付任务**为测量对象，考察计算机操控代理在真实客户素材、真实截止期限与端到端成片验收约束下的跨模态工程与剪辑工艺能力。

- **任务谱系与真实生产构造**：基准包含 53 项取材自真实商业与叙事制作的后期任务，覆盖四大主流专业桌面后期软件——`CapCut`、`DaVinci Resolve`、`Premiere Pro` 与开源 `Kdenlive`——以及 12 项无绑定软件任务（见表 1）。具体划分为三大类别：（1）**创作者与品牌视频（20 题）**：源自 15 项已向付费客户交付的真实制作（涵盖网红/创作者内容、品牌广告与教育纪录片），在四款软件中各设 5 题，限时 65–130 分钟；（2）**短片后期（21 题）**：含 15 项 `DaVinci Resolve` 真人实拍短片与商业片任务（由原剧组摄影、导演与后期团队参与定义验收点，限时 130–310 分钟）及 6 项 `Kdenlive` AI 生成短片任务（筛选最佳生成镜头、剪除伪影与节奏编排，限时 130 分钟）；（3）**无绑定软件任务（12 题）**：面向命令行工具链（`ffmpeg`、`melt`、`HyperFrames`、Python）与商用视频代理（`Luma Agents`、`Runway Agent`、`Descript Underlord`）的跨脚手架对照（限时 120–130 分钟）。每项软件任务向代理提供与人类剪辑师一致的原始需求简报、已在软件中打开的初始工程与素材箱，要求同时交付渲染成片与保存工程文件，按实际流水线切分为精剪（cut）、精修（finish）、初剪（first pass）与端到端（end-to-end）四阶段。
- **相比既有基准**：相比侧重常规办公与系统设置的 [OSWorld](osworld.md)、[OSWorld 2.0](osworld-2.md) 与 [WindowsWorld](windowsworld.md)，以及主要评估命令行视频处理或单步交互的既有视频代理基准，AgenticVBench Pro 首次把评估深入到长达数小时、时间线强耦合的专业创意 GUI 应用，并构建**参考锚定分级评分器（Reference-Anchored Graders）**：以客户最终发布成片锚定 1.0、未改动的初始工程不超过 0.05，并对明确规格项（字幕文本、响度标准、锁定画面不改动）实施确定性检查，对剪辑点与节奏给予连续部分得分；盲评研究中 7 位职业剪辑师在 47 题 51 页样本上对 15 套代理配置的排序与自动评分器达到 **Spearman ρ = 0.97**（短片成对偏好一致率 90%）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

AgenticVBench Pro 采取**模型与原生脚手架联合评测**协议，通过锁定 API 代理版本、统一交付硬规则与 GUI-only vs. GUI+CLI 消融，系统分离“软件操控能力”“代码辅助测量能力”与“审美剪辑工艺”三层因素。

- **受控协议与系统范围**：论文筛选自 2026-12-01 Artificial Analysis Coding Agent Index 前 15 名中具备图像输入且可锁定版本的 12 款前沿编码代理（官网截至 2026-12-07 进一步纳入 `GPT-6.3 Astra`，共 13 款），每款模型以最高推理档位运行于其原生脚手架（`Muse Wonder` 运行于 `Claude Code`），每题执行 3 次取均值；另在 12 项无绑定软件任务上人工操作三款商用视频代理（`Luma Agents`、`Runway Agent`、`Descript Underlord`）作为对照。凡超时未产出成片或违反明示规则均计 0 分；创作者与品牌视频 20 题全程不使用 VLM 裁判，仅短片与 CLI 任务中的主观判断项引入经人机偏好筛选的 `Gemini 4 Hydrogen` 视觉语言裁判（人机一致率 0.77，高于两位职业剪辑师间一致率 0.71）。
- **动作空间消融与成本前沿**：表 5 的同任务对照表明，在专业软件 GUI 旁提供 CLI（用于借助 `ffmpeg`、响度计与帧抽样核查成片）可使 3 款消融代理中的 2 款提升约 0.10；但表 3 与轨迹分析指出，所有被测脚手架均无法真正“实时回放观看与聆听”自己剪出的视频，只能通过静态截图与指标脚本盲测。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

官网实时榜单 agenticvbench.com（数据截至 2026-12-07，涵盖论文 12 款前沿编码代理及最新加入的 GPT-6.3 Astra，每题 3 次运行均值）：模型在原生编码脚手架（Muse Wonder 使用 Claude Code）下以最高推理档位执行 GUI+CLI；成片参考基线为 1.0，同步报告创作者与品牌视频（20 题，纯确定性参考锚定检查、无 VLM 裁判）、短片（21 题）、无绑定软件任务（12 题）、应用任务按期交付率（%）与单次运行平均模型成本（USD）。

| 模型 | 创作者与品牌 (20) | 短片 (21) | 无绑定软件 (12) | 按期交付率 (%) | 单次成本 (USD) |
|---|---|---|---|---|---|
| GPT-6.3 Astra | 0.5037 | 0.3441 | 0.4065 | 100.0 | 19.01 |
| Fable 5.2 | 0.3903 | 0.2703 | 0.4000 | 97.6 | 80.33 |
| GPT-6.2 Astra | 0.3712 | 0.2787 | 0.3852 | 92.7 | 11.22 |
| Sonnet 5.5 | 0.3145 | 0.1983 | 0.3931 | 97.6 | 24.21 |
| Opus 5.5 | 0.3100 | 0.2161 | 0.3634 | 100.0 | 24.47 |
| Gemini 4 Neon | 0.2146 | 0.1324 | 0.4092 | 51.2 | 20.89 |
| GPT-6.2 Sol | 0.1869 | 0.1491 | 0.1864 | 95.1 | 2.53 |
| Muse Wonder | 0.1727 | 0.1293 | 0.2022 | 87.8 | 25.94 |
| Gemini 4 Hydrogen | 0.1429 | 0.1174 | 0.3020 | 39.0 | 10.79 |
| Muse Ember 1.0 | 0.0566 | 0.0973 | 0.1574 | 61.0 | 0.44 |
| Kimi K3.1 Pro | 0.0537 | 0.1276 | 0.1929 | 78.1 | 10.33 |
| Grok 4.7 | 0.0236 | 0.0000 | 0.1142 | 12.2 | 42.42 |
| Mistral Large 4 | 0.0010 | 0.0000 | 0.0187 | 4.9 | 0.42 |

结果呈现鲜明的梯队分化与能力天花板：在论文初始 12 款代理中，仅第一梯队 4 款（`Fable 5.2`、`GPT-6.2 Astra`、`Sonnet 5.5`、`Opus 5.5`）能在 93%–100% 的软件运行中按期交付可用成片，`Fable 5.2` 以 **0.3903** 领跑创作者与品牌视频、`GPT-6.2 Astra` 以 **0.2787** 领跑短片；官网最新加入的 `GPT-6.3 Astra` 将创作者与品牌均值推升至 **0.5037**、短片推升至 **0.3441**，且单次成本（$19.01）不到 `Fable 5.2`（$80.33）的四分之一。但在 41 项软件任务中，仍有大量运行因导出/渲染配置失败或超时归零（论文 12 模型中有 42% 的应用运行得分低于 0.01）。按后期技能拆解，头部代理在可由简报和仪表核验的音频响度（0.85）与锁定素材保护（0.77）上表现稳健，却在剪辑落点工艺上跌至 **0.34**（被明确告知剪点时达 0.79，自主抉择剪点时仅 0.33）；同时在 12 项无绑定软件任务中，通用编码代理（最高 `Gemini 4 Neon` 0.4092、`GPT-6.3 Astra` 0.4065、`Fable 5.2` 0.4000）整体优于商用视频代理（`Luma Agents` 0.31、`Runway Agent` 0.24、`Descript Underlord` 0.08）。

[Official leaderboard (2026-12-07)](https://agenticvbench.com) · [arXiv:2612.14340v1](https://arxiv.org/html/2612.14340v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

AgenticVBench Pro 以真实商业片源与职业剪辑师盲审建立了迄今最具真实感的高阶创意 GUI 基准，但参考单源性、脚手架耦合与裁判重叠仍限定了结论外推边界。

- **边界与混杂**：第一，除 `Muse Wonder` 外，各模型均在其原生编码脚手架下运行，分数反映“模型 × 脚手架”联合能力而非纯骨干隔离；第二，短片与无绑定软件任务的部分主观评分采用 `Gemini 4 Hydrogen` 作为 VLM 裁判，而该模型同时是被测对象之一（尽管创作者与品牌 20 题完全无 VLM 裁判且人类盲评 Spearman ρ = 0.97 佐证了全局排序可靠性）；第三，每题仅锚定单一位职业剪辑师的发布成片，虽经多版本替代剪辑的人工质检校准，但仍难以完全捕捉导演情感意图的多解空间；第四，全集商业片源受版权许可限制仅用于基准测试，尚未公开可自由下载的任务包与自动评测代码。
- **未覆盖缺口与下一步**：当前没有被测脚手架支持真正的视听实时回放闭环，也未覆盖多轮客户返修协商与多人协作工程交接；下一步控制应引入具备原生视听回放能力的跨模态脚手架对照、剥离主裁判与被测模型重叠，并探索开源免版权实拍素材子集以支持社区独立复现。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.14340v1](https://arxiv.org/html/2612.14340v1) · [Website & Leaderboard](https://agenticvbench.com)
