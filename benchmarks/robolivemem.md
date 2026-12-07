# RoboLiveMem：实时演化世界中的具身机器人记忆基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-23` · [原始来源](https://arxiv.org/html/2611.30047v1)<br>
> **Claude Opus 5.5 — Controlled ManiSkill Live state-change success: 61.5%** (统一底座受控交换层最佳，暂停态 89.2%)；**Claude Fable 5.1 — Realistic BEHAVIOR-1K Live success: 85.9%** (写实层最佳，暂停态 93.8%)<br>
> <sub>表3，16个视觉语言模型、29类任务族、34,176幕配对暂停/实时运行评测；8个 Claude/GPT 模型在写实层状态变化事件上平均从暂停态 97% 暴跌至实时态 50%。<em>写实层前8模型运行于 Claude Code/Codex、后8模型运行于自定义 API 智能体，跨底座对比须结合统一底座的半写实与受控层解读。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](robolivemem.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/robolivemem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-11-23` |
| **核心考察** | 将同一具身记忆任务在“思考时世界暂停”与“思考时世界持续运行”两种时钟下成对评测，配合无害诱饵、无变化种子与可见孪生对照，分离遗忘、延迟与陈旧帧决策。 |
| **评测维度** | `长期召回` · `状态更新` · `多模态记忆` · `记忆驱动行动` · `多模态与 GUI` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.30047v1) · [💻 代码](https://github.com/RoboLiveMem/RoboLiveMem) · [🌐 项目](https://robolivemem.github.io/) · [📊 结构化结果 JSON](../data/results/robolivemem.json) · [📚 引用 0](https://www.semanticscholar.org/paper/db200e10cc2715594d21a953720c69413cb27bd9) |
| **相关评测** | [AstroMemBench](astromembench.md) · [R²-MobileMemory](r2-mobilememory.md) · [MEMLENS](memlens.md) · [CompAct-Bench](compact-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/robolivemem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/robolivemem-light.svg" />
  <img alt="RoboLiveMem 主轨道成绩对比图（Controlled Live success (%)）" src="../assets/charts/robolivemem-light.svg" width="100%" />
</picture>

<sub>Controlled Live success (%) · 32 条已记录结果 · 16 个骨干模型 · 已记录最佳：61.5%（Live Embodied Agent / Claude Opus 5.5） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/robolivemem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文实时记忆形式化定义、8 项实例检验条件（L1–L8）、三层模拟器设计、主表与归因分析（表 1–10 及附录 A–D），并核验官方项目页与 GitHub 代码仓库可访问；未复现仿真实验。

[arXiv:2611.30047v1](https://arxiv.org/html/2611.30047v1) · [Official code](https://github.com/RoboLiveMem/RoboLiveMem) · [Project page](https://robolivemem.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

RoboLiveMem 将具身视觉语言智能体的记忆测量对象从“静止世界中的离线状态保持”推进至“智能体思考期间外部世界持续异步演化时的实时记忆更新（Live Memory）”。

- **双时钟配对与三层任务体系**：基准在三大物理仿真层构建 29 类任务族（表 4），总计覆盖 16 个模型的 34,176 次运行——写实层（BEHAVIOR-1K，16 场景，家庭/车间/餐厅中人、伙伴机器人与机器改变状态，5,469 幕）、半写实层（MuJoCo 厨房，8 族，13,774 幕）与受控层（ManiSkill，5 族重复同物交换/延迟揭示，12,053 幕）。每一实例均严格校验 8 项条件（L1–L8），成对运行暂停时钟（P）与实时时钟（L）。
- **诱饵、空种子与可见孪生归因**：每个任务族混合真实状态变更（event）、外形相似的无害假动作（decoy）与无变动种子（null），杜绝“永远假设已变更”或“永远忽略变更”的固定策略；其中 22 个任务族配备可见孪生对照（visible twin，V），通过让关键状态保持在画面可见范围内，将实时落差 `P - L` 严格拆分为执行时机偏差与纯记忆代价 `Delta_mem = S_V - S_L`。
- **相比既有基准的演化**：相比在模型思考时冻结仿真环境的 RoboMME、MIKASA-Robo、WorldMemArena 与 AstroMemBench，以及不测隐藏长期记忆的 Realtime-Bench、Gaia2，RoboLiveMem 首次把异步时钟推进、他人引发的未通告状态迁移与可控孪生记忆归因结合进同一具身评测框架。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测覆盖来自 8 家机构/家族的 16 个前沿专有与开源视觉语言模型，并显式区分不同仿真层的智能体底座与统计控制。

- **模型覆盖与底座分界**：16 个模型含 8 个 Claude/GPT（Claude Opus 5.5、Sonnet 5.5、Haiku 5.5、Fable 5.1，GPT-6 Astra/Luna，GPT-6.1 Sol/Terra）与 8 个其他模型（Gemini 4 Argon/Carbon、Grok 4.7、Nova 2 Lite，及开源权重 Kimi K2.5、Qwen3-VL-235B、Gemma 3 27B、Ministral 3 14B）。在半写实（MuJoCo）与受控（ManiSkill）两层，全部 16 个模型共享完全一致的单步 API 提示与观测接口；在写实层（BEHAVIOR-1K），前 8 个 Claude/GPT 模型运行于 Claude Code 或 Codex（MCP 工具），后 8 个运行于作者统一工具 API 智能体（仅按模型请求耗时推进时钟）。
- **统计口径与消融实验**：所有环境按确定性物理终态判定成功（无主观 LLM 裁判），显著性结论由 95% 配对自助置信区间检验；除基础对比（表 3）外，另设固定决策耗时（2s/步）延迟消融、行动前二次观测校验（Commit Check，表 5）与离线帧识别探针，以定位掉分根因。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表3：16 个模型在隐藏实时记忆任务族状态变化事件种子上的成功率（%）；P 为暂停时钟，L 为实时时钟，L-P 为实时落差；受控层（ManiSkill，65 种子）与半写实层（MuJoCo，84 种子）全模型共享同一底座，写实层（BEHAVIOR-1K，55–64 种子）前 8 模型运行于 Claude Code/Codex、后 8 模型运行于统一 API 智能体。

| 模型 | 写实层 P（%） | 写实层 L（%） | 写实层 L-P | 半写实层 L（%） | 受控层 P（%） | 受控层 L（%） | 受控层 L-P |
|---|---|---|---|---|---|---|---|
| Claude Opus 5.5 | 100.0 | 43.8 | -56.2 | 98.8 | 89.2 | 61.5 | -27.7 |
| GPT-6 Astra | 93.8 | 79.7 | -14.1 | 100.0 | 75.4 | 50.8 | -24.6 |
| Claude Fable 5.1 | 93.8 | 85.9 | -7.8 | 95.2 | 73.8 | 50.8 | -23.1 |
| GPT-6.1 Terra | 100.0 | 56.2 | -43.8 | 95.2 | 61.5 | 49.2 | -12.3 |
| GPT-6.1 Sol | 100.0 | 68.8 | -31.2 | 98.8 | 73.8 | 47.7 | -26.2 |
| Claude Sonnet 5.5 | 98.4 | 34.4 | -64.1 | 73.8 | 60.0 | 44.6 | -15.4 |
| Gemini 4 Argon | 96.4 | 80.4 | -16.0 | 88.9 | 72.3 | 27.7 | -44.6 |
| Claude Haiku 5.5 | 95.3 | 21.9 | -73.4 | 72.6 | 33.8 | 24.6 | -9.2 |
| Grok 4.7 | 96.8 | 34.9 | -61.9 | 72.6 | 60.0 | 24.6 | -35.4 |
| GPT-6 Luna | 95.3 | 7.8 | -87.5 | 64.3 | 46.2 | 13.8 | -32.3 |
| Kimi K2.5 | 90.5 | 9.5 | -81.0 | 53.6 | 23.1 | 9.2 | -13.8 |
| Qwen3-VL-235B | 98.4 | 9.5 | -88.9 | 26.2 | 17.7 | 7.7 | -10.0 |
| Gemma 3 27B | 87.3 | 1.6 | -85.7 | 29.8 | 21.5 | 7.7 | -13.8 |
| Gemini 4 Carbon | 93.8 | 73.4 | -20.3 | 67.9 | 98.4 | 6.2 | -92.3 |
| Ministral 3 14B | 76.2 | 12.7 | -63.5 | 32.1 | 13.8 | 4.6 | -9.2 |
| Nova 2 Lite | 88.7 | 14.3 | -74.4 | 44.0 | 10.8 | 1.5 | -9.2 |

来源：[表 3、表 5 与表 10](https://arxiv.org/html/2611.30047v1)。

- **结果支持的核心结论**：暂停态评测严重掩盖实时记忆失效——8 个 Claude/GPT 模型在写实层事件种子上暂停态平均达 97%，一旦世界持续运行则骤降至 50%，且排名剧烈反转（`Claude Opus 5.5` 从 100.0% 跌至 43.8%，`GPT-6 Luna` 从 95.3% 跌至 7.8%，而 `Claude Fable 5.1` 达 85.9%）。在全部 16 模型共享同一底座的受控 ManiSkill 层，实时最高分也仅 61.5%（`Claude Opus 5.5`），`Gemini 4 Carbon` 更是从 98.4% 断崖式跌至 6.2%（-92.3 pp）。
- **三类机制拆解（延迟 vs 观测时机 vs 纯记忆更新）**：固定 2 秒/决策的消融显示更快的推理速度并不能消除退化（仍比暂停态低至少 36 分）；写实层大部分掉分来自模型基于变化完成前的旧帧过早决策，表 5 加入行动前重看（Commit Check）后写实层可恢复至 87.5%–97.1%。但在多次同物交换的受控层上，即便加入 Commit Check，全部 9 个受测模型仍因无法持续追踪外观相同物体的动态身份而承受 12.5–57.5 分的纯记忆损失（`Delta_mem`）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前结果刻画的是仿真室内环境中由脚本化外部角色引发的短时实时状态变更，不能直接等同于真实物理世界的多人连续协作或跨日长期具身记忆。

- **边界与混杂因素**：第一，写实层中 Claude/GPT 使用 Claude Code 与 Codex 原生工具循环，而其余 8 个模型使用作者自定义 API 智能体，因此写实层仅适合同底座家族内横向比较，跨家族严格排序应优先参考统一底座的受控层与半写实层；第二，实测延迟受公共云 API 实时负载波动影响，虽然论文通过固定 2s 时钟消融排除了延迟作为唯一诱因，单次种子运行仍无多次重复方差；第三，全部环境为仿真器且写实层人物无铰接手臂，外部动作遵循脚本触发而非自适应人类交互。
- **未覆盖缺口与下一步控制**：下一阶段应在写实层将所有模型统一至相同可复现工具底座，引入多步长程连续任务（跨房间跨时段多次状态覆盖与记忆检索）以及真实机器人视觉噪声与非脚本化人类干扰，并专门针对重复同物交换（LM-U）建立持久对象身份追踪与在线记忆更新评测控制。
<!-- EVIDENCE:limitations:END -->
