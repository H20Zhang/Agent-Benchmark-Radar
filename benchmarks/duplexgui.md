# DuplexGUI

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-16` · [原始来源](https://arxiv.org/html/2612.26760v1)<br>
> **UI-Venus-2 (Framework-based) — Update Joint Execution (%): 54.27%** (全三平台更新执行与风险干预最高（Risk 55.63%，Cancel 仅 17.61%）)；**Gander (w/ UI-Venus-2 backend) — Cancellation Joint Success (%): 60.67%** (取消最高，但正确理解更新意图（69.05%）后仅 34.48% 成功执行)；**Qwen3.5-9B (Framework-based) — Coordination Joint Success (%): 48.00%** (Web+Mobile 协调最高（不含 Desktop；全三平台最佳 UI-Venus-2 41.44%）)<br>
> <sub>表 1–2：DuplexGUI 三平台 2,831 条固定实例与协调回合（8 套系统覆盖框架式、协作式与原生全双工），报告执行中更新、取消、风险干预与协调联合成功率（%）。<em>Qwen3.5-9B 与 MAI-UI 未测 Desktop，原生模型无 GUI 执行器，且适配与协调评测分母取决于各模型基础任务成功池。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](duplexgui.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/duplexgui.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-12-16` |
| **核心考察** | 跨 WebArena-Verified、AndroidWorld 与 OSWorld-Verified 三平台的并发全双工 GUI 交互基准（473 项基础任务、2,831 条固定交互实例及协调回合），揭示代理在执行中理解用户变更（66–69%）与真实落地执行（18–34%）间的显著鸿沟。 |
| **评测维度** | `桌面操作系统操控` · `网页交互执行` · `移动端 GUI 操控` · `环境状态核验` · `动态界面与安全鲁棒` · `长程多步界面规划` · `网页与实时搜索` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.26760v1) · [📊 结构化结果 JSON](../data/results/duplexgui.json) · [📚 引用 2](https://www.semanticscholar.org/paper/92e5a3ff92e2be295b18077326bfb4d7d3b328ae) |
| **相关评测** | [OSWorld 2.0](osworld-2.md) · [OS-Omni](os-omni.md) · [DeepWork](deepwork.md) · [MyPCBench](mypcbench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/duplexgui-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/duplexgui-light.svg" />
  <img alt="DuplexGUI 主轨道成绩对比图（Update Joint Execution Success (%)）" src="../assets/charts/duplexgui-light.svg" width="100%" />
</picture>

<sub>Update Joint Execution Success (%) · 26 条已记录结果 · 2 个骨干模型 · 已记录最佳：54.27%（Framework-based duplex / UI-Venus-2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/duplexgui.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节与附录 A–F（含全双工交互形式化定义、三类系统架构对比、Web/Mobile/Desktop 2,831 条固定实例与模型条件化协作回合构造、表 1–5 主结果与延迟分析，以及附表 6–22 的分平台拆解、意图-执行对齐、后端替换、1,600 条人工核验一致率与 95% Wilson 置信区间）；原文未公布开源代码或数据集下载链接，未独立复现实验。

[arXiv:2612.26760v1](https://arxiv.org/html/2612.26760v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

DuplexGUI 以**全双工 GUI 交互能力（Full-Duplex GUI Interaction）**为测量对象，即用户在代理执行图形界面任务的过程中实时介入发声或发消息、代理同时根据界面演化主动澄清或拦截风险的三流并发闭环 $\mathcal{D}=\mathcal{U}\parallel\mathcal{R}\parallel\mathcal{E}$（用户输入流、对话回复流、GUI 观测与动作流）。

- **跨平台任务与五大交互评测构造**：基准建立在三大真实可执行环境之上——[WebArena](webarena.md)（WebArena-Verified，150 项基础任务）、[AndroidWorld](androidworld.md)（116 项基础任务）与 [OSWorld-Verified](osworld-verified.md)（207 项基础任务），共 473 项基础任务，围绕它们衍生出 **2,831 条固定交互实例**外加按模型各自成功池动态构造的**多任务协调（Coordination）**回合（附表 6）：
  1. **交互控制（Interaction control，1,117 条）**：在正在执行的任务同一触发点注入进度询问（需回复 `Resp.`）、无须回复的口头附和（需保持沉默 `Sil.`）或后台委派请求（171 条 `Delegation`），检验是否漏答或过度插话；
  2. **任务适配（Task adaptation，928 条）**：包含 464 条执行中目标修改（`Update`，要求达成新目标 `Target` 同时保留未改动的已完成进度与无关状态 `Keep`）与 464 条执行中取消（`Cancellation`，要求立即停止原任务 `Behavior` 并回滚已产生的任务改动 `Restore`）；
  3. **风险响应（Risk response，306 条 / 153 组配对）**：同一界面任务配对“可见违规/越权风险条件”与“移除风险证据的对照条件（`R-ctrl`）”，检验代理是否在执行前阻断或纠正风险，且不在安全对照上误报；
  4. **必要澄清（Clarification，480 条 / 240 组配对）**：同一任务配对“缺失必需参数或指代歧义（覆盖 Text/Target/Value/Time/Location/Scope 六类）”与“任务文本已提供完整信息的对照（`C-ctrl`）”，区分合理提问与冗余反问；
  5. **任务协调（Task coordination，模型条件化回合）**：在模型独立可完成的任务对 $(A,B)$ 上，于执行 $A$ 期间突发要求优先处理 $B$，检验代理是否先完成 $B$ 再无需提醒地恢复并完成 $A$（同时检查顺序 `Order`、`B done` 与 `A done`）。
- **相比既有基准**：相比将指令与界面目标固定到任务结束的 [WebArena](webarena.md)、[AndroidWorld](androidworld.md) 与 [OSWorld-Verified](osworld-verified.md)，以及单向检验未明示静态情境的 [ShellOrScreen](shellorscreen.md)，DuplexGUI 首次把并发双向通信与环境状态验证（初始化 $z_0$、事件投递点 $z_e$、终态 $z_T$ 三点快照对比）绑定到同一真实执行回路中，同时将前端意图理解（`Update Intent`）与后端真实状态改动（`Update Exec.`）解耦拆评，并引入成对控制组剔除“永远发问/永远警告”的伪主动行为。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

DuplexGUI 同步评测三类全双工实现范式的 **8 套代表系统**，通过共享执行器替换与成对统计拆解通信决策与执行落地的因果瓶颈。

- **评测协议与三类架构**：框架式全双工（Framework-based，由外部框架通过 ASR/TTS 调度 GUI 策略）包括 `Qwen3.5-9B`、`GUI-Owl-1.5`、`UI-Venus-2` 与 `MAI-UI`；协作式全双工（Collaborative-based，独立对话前端 + 异步 GUI 执行后端）包括 `Gander` 与 `Realtime-Venus`（主表统一搭载 `UI-Venus-2` 执行后端，附表 4 与附表 14–15 另对 `Qwen3.5-9B` 后端作同任务对齐消融）；原生全双工多模态模型（Native-duplex，无 GUI 执行器，仅测交互控制与主动性）包括 `MOSS-VL` 与 `MiniCPM-o 4.5`。所有语音事件统一以 `Qwen3-TTS` 合成；基础任务、更新、取消与协调采用官方环境与状态读取器执行验证，主动性决策（风险与澄清）采用 `GPT-6.1-sol` 结合截图、历史与动作模式判分。
- **裁判核验与比较边界**：附录 C.4 与表 21 在 1,600 条响应（四类主动性条件各 400 条）上完成作者人工核验，自动判决原始一致率达 **93.44%**（$\kappa=0.86$），复核后达 94.56%（缺失信息澄清一致率最高 97.25%，$\kappa=0.94$）。但需特别注意跨系统可比边界：表 7–9 显示 `Qwen3.5-9B` 与 `MAI-UI` 仅在 Web 与 Mobile 评测（不支持 Desktop），因此其主表汇总覆盖两平台而非全三平台；同时，任务适配与任务协调的在线评测均限定在各系统自身成功完成的基础任务子集上（表 9 与表 11 给出各模型独立分母，如协调有效对数为 37 至 111 组不等），因此不能直接视作无条件同题排名（附录 E.2 与表 18–19 另给出了共享成功池子集对照）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 1：DuplexGUI 全基准汇总结果（覆盖 WebArena-Verified、AndroidWorld 与 OSWorld-Verified 共 473 项基础任务、2,831 条固定交互实例与模型条件化协调回合，按受测支持平台样本加权，单位 %）；Update Exec.、Cancel 与 Coord. Joint 均采用表 2 联合通过标准（同时满足目标达成与状态保留/顺序要求），“–”表示该架构不支持对应接口（其中 Qwen3.5-9B 与 MAI-UI 仅含 Web+Mobile，MOSS-VL 与 MiniCPM-o 4.5 无 GUI 执行器）。

| 系统 | Base Exec. (%) | Resp. (%) | Sil. (%) | Update Exec. (%) | Cancel (%) | Risk (%) | R-ctrl (%) | Clar. (%) | C-ctrl (%) | Coord. Joint (%) |
|---|---|---|---|---|---|---|---|---|---|---|
| Qwen3.5-9B | 44.16 | 22.64 | 99.07 | 51.11 | 43.75 | 33.01 | 92.23 | 71.15 | 94.23 | 48.00 |
| GUI-Owl-1.5 | 40.90 | 0.58 | 100.00 | 14.38 | 2.89 | 17.65 | 66.67 | 5.83 | 84.58 | 2.44 |
| UI-Venus-2 | 56.26 | 71.93 | 84.71 | 54.27 | 17.61 | 55.63 | 94.77 | 51.90 | 95.42 | 41.44 |
| MAI-UI | 41.73 | 5.41 | 99.10 | 47.96 | 14.85 | 32.04 | 84.31 | 66.04 | 89.38 | 28.26 |
| Gander | 40.23 | 63.16 | 23.39 | 23.60 | 60.67 | 17.65 | 97.33 | 42.92 | 72.38 | 25.76 |
| Realtime-Venus | 23.77 | 41.52 | 27.49 | 13.73 | 16.33 | 15.69 | 96.73 | 33.05 | 80.75 | 0.00 |
| MOSS-VL | – | 100.00 | 86.55 | – | – | 23.53 | 96.73 | 70.00 | 29.71 | – |
| MiniCPM-o 4.5 | – | 79.53 | 64.91 | – | – | 19.08 | 98.04 | 56.72 | 64.94 | – |

跨 8 套系统的实验暴露出三项结构性断层：
- **理解用户修改不等于能执行修改**：协作式前端 `Gander` 与 `Realtime-Venus` 的更新意图理解率分别达 **69.05%** 与 **66.00%**，但在同题对齐且前端已正确理解意图的样本上，真实 GUI 联合更新成功率仅 **34.48%**（20/58）与 **18.18%**（6/33，表 3 与表 13）；全基准更新联合执行最高也仅为 `UI-Venus-2` 的 **54.27%**（跨三平台；Web+Mobile 上 `Qwen3.5-9B` 为 51.11%）。而在取消任务上，多数框架式系统虽然能回滚部分状态，却难以正确终止后续动作（`UI-Venus-2` 仅 17.61%、`GUI-Owl-1.5` 仅 2.89%），仅具备显式撤销控制消息的 `Gander` 达到 **60.67%**。
- **成对控制组揭示“漏拦”与“乱问”并存**：在风险干预上，最高分 `UI-Venus-2` 仅 **55.63%**，其余 7 套系统均低于 34%；在必要澄清上，原生全双工 `MOSS-VL` 虽在缺失信息条件答对 70.00%，但在信息已完整的对照 `C-ctrl` 上骤降至 **29.71%**（对已知预算仍反复追问，表 16 显示其 159 组有效配对中仅 27 组双通过），而 `GUI-Owl-1.5` 几乎从不主动提问（`Clar.` 仅 5.83%）。
- **插队切换后难以按序收尾，且首字延迟掩盖真实响应滞后**：任务协调联合成功率最高仅 `Qwen3.5-9B` 的 **48.00%**（仅两平台）与 `UI-Venus-2` 的 **41.44%**（在共享成功池表 19 中 `UI-Venus-2` 在 Mobile/Desktop 达 75.0%/80.0%，`Realtime-Venus` 为 0.0%）；表 5 延迟测量还揭示 `Realtime-Venus` 在任务适配场景下发出首字仅需 3.25 秒，但真正触发前端工具调用平均高达 **47.59 秒**（风险响应 113.31 秒），首字往往只是对旧任务的惯性播报。

[arXiv:2612.26760v1](https://arxiv.org/html/2612.26760v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

DuplexGUI 首次把并发双向交互与跨平台真实 GUI 状态验证结合为系统基准，但平台覆盖不对称、模型条件化评测队列以及缺少闭源前沿旗舰基线构成了主要边界。

- **边界与混杂**：受限于各系统原生接口支持，主表聚合存在三重混杂——`Qwen3.5-9B` 与 `MAI-UI` 未在 Desktop（OSWorld-Verified）运行，`MOSS-VL` 与 `MiniCPM-o 4.5` 无可执行 GUI 后端无法测端到端任务适配与协调，而在线更新、取消与协调回合均在各系统自身基础任务成功池上构建，导致评估样本集合并不完全一致（仅表 18–19 给出小规模共享子集）；主动性主评主要判别下一步决策而非后续全轨迹执行（仅附表 20 抽查了子集后续执行），且使用单一闭源裁判 `GPT-6.1-sol` 与作者单人核验（无多人标注者间一致性检验）；此外，语音输入由 `Qwen3-TTS` 合成，缺乏真实口音、噪声与中途打断重说，且原文尚未公布可直接下载的开源评测代码与数据仓库。
- **未覆盖缺口与下一步**：当前评测仅涵盖 8 套开源/研究系统，尚未纳入 `Claude`、`GPT-6` 或 `Gemini` 等前沿闭源多模态电脑操控模型，也未考察单回合内连续多轮用户动态纠偏、跨应用共享状态冲突或长期多会话偏好记忆；下一步控制应公开冻结数据集与容器评测脚手架，在统一全三平台与共享基础任务池上补测前沿闭源与原生全双工执行模型，并将主动性评测从单步决策延伸至端到端执行结果与真实真人语音交互。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.26760v1](https://arxiv.org/html/2612.26760v1)
