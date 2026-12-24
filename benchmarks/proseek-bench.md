# ProSeek-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-16` · [原始来源](https://arxiv.org/html/2612.26541v1)<br>
> **GPT-6.1 Sol — Overall Evidence F1 (%): 42.6%** (全集最佳（Need F1 61.0%，Time F1 50.9%，零需求误触 9/37）)；**Kimi-K3.1 Pro — Overall Evidence F1 (%): 26.5%** (商业模型第二（Need F1 41.8%，零需求误触 28/37）)；**Qwen3.8-27B — Overall Evidence F1 (%): 13.9%** (开源模型最高（7–10B 小模型均 ≤1.5%）)<br>
> <sub>表 3 与附表 C1：ProSeek-Bench 全部 373 个回放回合（472 项参考需求 + 37 个零需求对照），13 款多模态模型共享 NeedThread 脚手架与冻结 Qwen3.7-Plus 裁判。<em>基于 15 位合成用户与只读离线回放（不含下游 GUI 执行与真实延迟），且官方 GitHub 数据集当前标注为即将发布。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](proseek-bench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-gui) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/proseek-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Computer-Use & GUI Agents · 🔭 前沿 (Frontier) · `2026-12-16` |
| **核心考察** | 面向移动主动代理的在线需求承诺基准（373 个可回放回合、24 款 MobileWorld 应用与 15 套持久化手机世界），以嵌套 Need–Time–Evidence 审计分离需求猜中与先查后提，13 款模型最强仅 42.6% Evidence F1（Need F1 61.0%）。 |
| **评测维度** | `移动端 GUI 操控` · `跨应用工作流` · `环境状态核验` · `动态界面与安全鲁棒` · `长程多步界面规划` · `多模态与 GUI` · `多源与异构数据` · `离线执行轨迹` · `回答质量` · `执行成功` · `鲁棒性与安全` · `效率与成本` · `确定性指标` · `LLM Judge` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.26541v1) · [💻 代码](https://github.com/DarlingYin/ProSeek-Bench) · [🌐 项目](https://darlingyin.github.io/Proseek-Bench/) · [📊 结构化结果 JSON](../data/results/proseek-bench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d33cf72b973a76a35c53796d34dfd3a1a73c890f) |
| **相关评测** | [PhoneBench](phonebench.md) · [DuplexGUI](duplexgui.md) · [OSWorld 2.0](osworld-2.md) · [DeepWork](deepwork.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/proseek-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/proseek-bench-light.svg" />
  <img alt="ProSeek-Bench 主轨道成绩对比图（Overall Evidence F1 (%)）" src="../assets/charts/proseek-bench-light.svg" width="100%" />
</picture>

<sub>Overall Evidence F1 (%) · 39 条已记录结果 · 10 个骨干模型 · 已记录最佳：42.6%（NeedThread (shared harness) / GPT-6.1 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/proseek-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 5 节与附录 A–G（含表 1 既有主动基准对比、表 2 373 个回合统计、表 3 13 款模型主结果、表 4 检索与记忆消融、附表 A1–A3 任务/生活场景与 15 位合成用户及 24 应用覆盖、附表 C1–C6 完整精准率/错误拆解/零需求误触/三裁判敏感度分析，以及附录 G 局限与伦理声明），并核验官方 GitHub 仓库在线可访问（当前数据与代码标记为即将发布）；未独立复现实验。

[arXiv:2612.26541v1](https://arxiv.org/html/2612.26541v1) · [Official repository](https://github.com/DarlingYin/ProSeek-Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

ProSeek-Bench 以**移动端在线主动需求承诺（Online Need Commitment）**为测量对象，在用户未发出显式指令的日常手机操作流中，联合检验移动 GUI 代理能否识别隐含需求、通过只读工具主动向离屏应用状态求证，并在恰当时间窗口内提交有已获证据支撑的协助提案（或在不该介入时保持克制）。

- **可回放演化手机世界与三层嵌套评分构造**：基准基于 MobileWorld 的 24 款 Android 应用生态构造 15 位合成用户及其相互一致的持久化手机基线（含 5,893 条实体版本记录，覆盖日程、邮件、消息、文件、地图、出行、外卖、网购与系统设置等 9 大生活场景），录制并对齐 **373 个可回放回合**（共 3,981 帧 GUI 截图，其中 2,734 帧位于有效介入窗口之外），包含 336 个正例回合（472 个经两位人工独立修订并由专家终裁的参考需求、518 个可接受方案）与 **37 个零需求对照回合（No-need controls）**。按信息需求划分为三类能力场景（表 2）：**GUI-Only**（122 回合 / 102 需求，当前屏幕已含全部依据）、**Active**（183 回合 / 204 需求，必须主动查询离屏手机记录才能核实冲突或缺失条件）与 **Long-Term**（68 回合 / 166 需求，平均 26.8 帧，需跨多步交错活动持续追踪未决需求与动态更新）。每一时刻代理仅能在 `Search(query)`（不推进帧、每回合上限 20 次有效只读查询）、`Wait` 与 `Commit(proposals)` 中决策，不直接操作 GUI；评测采用严格嵌套的 **Need → Time → Evidence** 微平均 F1（主指标为 **Evidence F1**）：仅当提案先匹配参考需求（Need），且提交帧落入该方案专属有效时间窗（Time），且所有决定性条件均由**提交前实际观测到的截图或已执行查询结果**支撑（Evidence，严格区分“手机里存在事实”与“代理确实查到了事实”）才算完全通过，窗外提交与零需求误触均计为假阳性。
- **相比既有基准**：相比仅评测显式用户指令执行的 [AndroidWorld](androidworld.md) 与 [AndroidDaily](androiddaily.md)，以及提前一次性给出上下文或固定预测时点的既有主动意图基准（表 1 对比了 ProactiveMobile、FingerTip 20K、PIRA-Bench、KnowU-Bench、Pare-Bench 与 EgoServe），ProSeek-Bench 首次将“连续移动 GUI 流 + 可查询演化手机世界 + 介入时间窗 + 证据先验审计”纳入同一冻结回放协议，剥离了“没查日历却猜中建议”的虚假高分。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

ProSeek-Bench 在完全相同的冻结回合、工具目录与提示词脚手架下横向评测 **13 款多模态大模型**，并通过两项受控消融与跨裁判交叉复评检验结论稳健性。

- **评测协议与受控变量**：受测 13 款模型涵盖 6 款闭源前沿 API 模型（`GPT-6.1 Sol`、`Kimi-K3.1 Pro`、`DeepSeek-V4.1-Flash`、`Qwen3.8-Flash`、`Doubao-Seed-2.1-Pro`、`GLM-5.3-Flash`）、3 款中型开源模型（27–35B：`Qwen3.8-27B`、`Gemma-4-31B-IT`、`Qwen3.5-35B-A3B`）与 4 款小型开源模型（7–10B：`MiMo-VL-7B-SFT`、`GLM-4.6V-Flash (9B)`、`Step3-VL-10B`、`InternVL3.5-8B`）。所有模型共享同一 `NeedThread` 持久工作状态脚手架（提供最近 3 张截图、8 条动作、最新完整查询结果与最多 64 条查询回执）、温度固定为 0、每回合上限 20 次有效只读查询与 128 次模型调用，且推理耗时不推进回放帧。主表两阶段需求匹配与证据审计统一由冻结的 `Qwen3.7-Plus` 裁判执行，并在附录 C.2–C.3 对四款代表模型执行 `w/o Search`（禁用离屏查询）、`w/o State`（仅保留过往提交文本）与 `w/o Memory`（清空跨帧工作状态）受控消融。
- **人工核验与裁判敏感度**：基准标注阶段两位人工标注员在专家终裁前的整回合完全一致率为 **84%**；自动化评测冻结后随机抽取 100 个回合进行人工盲审，三层嵌套判决与人工在 **93/100** 回合完全一致（附录 B.5）。附表 C6 将主裁判 `Qwen3.7-Plus` 替换为 `DeepSeek-V4.1-Flash` 与 `GLM-5.3` 复评 `GPT-6.1 Sol` 与 `Qwen3.8-Flash`：虽然绝对 Evidence F1 随裁判松紧在 36.4–44.5% 与 15.4–24.5% 间浮动，但两款模型的排序与约 20 个百分点的差距保持稳定。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表 3 与附表 C1：ProSeek-Bench 全部 373 个回放回合（122 个 GUI-Only、183 个 Active、68 个 Long-Term；含 472 项参考需求与 37 个零需求对照）在统一 NeedThread 脚手架与冻结 Qwen3.7-Plus 裁判下的嵌套 Need–Time–Evidence 微平均 F1（%）及每回合平均有效查询步数（Mean Steps），主指标为全集 Evidence F1（%）。

| 模型 | Need F1 (%) | Time F1 (%) | Evidence F1 (%) | GUI-Only Evid. F1 (%) | Active Evid. F1 (%) | Long-Term Evid. F1 (%) | Mean Steps |
|---|---|---|---|---|---|---|---|
| GPT-6.1 Sol | 61.0 | 50.9 | 42.6 | 44.0 | 43.3 | 40.9 | 9.96 |
| Kimi-K3.1 Pro | 41.8 | 34.4 | 26.5 | 29.3 | 25.5 | 25.9 | 5.83 |
| DeepSeek-V4.1-Flash | 39.7 | 32.5 | 22.3 | 25.8 | 21.9 | 20.4 | 7.41 |
| Qwen3.8-Flash | 39.8 | 30.6 | 20.8 | 22.6 | 19.5 | 21.2 | 4.92 |
| Doubao-Seed-2.1-Pro | 34.2 | 27.1 | 20.1 | 22.7 | 20.3 | 18.3 | 6.37 |
| GLM-5.3-Flash | 34.6 | 26.6 | 17.7 | 21.6 | 15.6 | 17.5 | 4.35 |
| Qwen3.8-27B | 30.8 | 21.8 | 13.9 | 17.3 | 11.6 | 14.4 | 3.66 |
| Gemma-4-31B-IT | 22.5 | 14.5 | 7.8 | 12.4 | 7.2 | 5.5 | 2.45 |
| Qwen3.5-35B-A3B | 13.9 | 8.5 | 4.3 | 5.3 | 3.8 | 4.4 | 4.65 |
| MiMo-VL-7B-SFT | 8.4 | 3.9 | 1.5 | 4.4 | 0.3 | 1.0 | 1.63 |
| GLM-4.6V-Flash (9B) | 0.9 | 0.5 | 0.3 | 1.4 | 0.0 | 0.0 | 1.85 |
| Step3-VL-10B | 1.4 | 0.3 | 0.3 | 0.0 | 0.6 | 0.0 | 2.71 |
| InternVL3.5-8B | 1.6 | 0.2 | 0.2 | 0.0 | 0.5 | 0.0 | 1.60 |

实验结果揭示了“猜中需求”与“可靠主动协助”之间的巨大鸿沟：
- **三层嵌套逐级衰减，前沿模型仍未过半**：最强模型 `GPT-6.1 Sol` 虽取得 **61.0%** Need F1，但经时间窗过滤后降至 **50.9%** Time F1，再经提交前已获证据核验后仅剩 **42.6%** Evidence F1（在其 325 个已匹配参考需求中，有 30.2% 栽在错时 54 例或无证 44 例上）；其余 5 款商业模型 Evidence F1 均停留在 **17.7%–26.5%**，开源 27–35B 模型最高仅 `Qwen3.8-27B` 的 **13.9%**，而全部 4 款 7–10B 小模型几乎全面崩溃（**0.2%–1.5%**，其中 `GLM-4.6V-Flash` 与 `Step3-VL-10B` 分别出现 201 与 224 次协议终止故障，附表 C5）。
- **主动查询与持久状态分别决定 Active 与 Long-Term 上限**：表 4 消融证实，禁用 `Search` 后四款模型在 GUI-Only 上变化不超过 3.4 个百分点，但在 Active 场景下 Evidence F1 暴跌 **7.0–30.9 个百分点**（`GPT-6.1 Sol` 从 43.3% 跌至 12.4%）；清空跨帧持久状态（`w/o Memory`）后，四款模型在 Long-Term 上的 Evidence F1 骤降 **63.9%–78.2%**，且因重复“重新发现”同一需求导致提交总数激增（`GPT-6.1 Sol` 从 593 次飙升至 1,987 次）。
- **克制能力普遍欠缺**：在 37 个零需求对照回合中，即使最克制的 `GPT-6.1 Sol` 仍在 **9 个**回合上误提交 12 条多余提案，其余无协议崩溃的商业模型误触率高达 **15–32/37**（附表 C5）；同时低覆盖率并不意味着更克制（`Qwen3.8-27B` Need 召回远低于 `Qwen3.8-Flash`，却在 21/37 对照上误触，高于后者的 15/37）。

[arXiv:2612.26541v1](https://arxiv.org/html/2612.26541v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

ProSeek-Bench 用嵌套 Need–Time–Evidence 审计填补了移动主动代理“盲猜 vs 求证”的评测空白，但合成世界、只读离线回放、裁判依赖与数据尚未开源构成当前主要限制。

- **边界与混杂**：15 位用户画像与 373 个回合构建于受控合成 MobileWorld 手机环境，虽经内部状态一致性核验，仍未经真实日常机主与用户接受度验证；评测采用固定帧回放与只读工具查询，查询不推进时间轴也不执行真实 GUI 跳转，因此剥离了真实推理延迟、GUI 操控执行成败与用户交互反馈；参考标注采用“模型起草 + 双人独立修订 + 专家终裁”，共享草稿可能引入锚定偏差，且无独立留出测试集供脚手架/提示词调优外推检验；主评分依赖单一 LLM 裁判（`Qwen3.7-Plus`，附表 C6 显示绝对分值对裁判选择敏感，且 OCR 为主的证据核验检验的是“曾查到证据”而非“因果依赖该证据”）；37 个零需求对照中仅 1 个属于 Long-Term；此外，官方 GitHub 仓库当前仅展示项目说明，完整数据集与评测脚本标注为“Coming Soon”，尚未公开下载。
- **未覆盖缺口与下一步**：当前协议仅评估“提交书面提案”而未执行后续真实 GUI 操作，也未覆盖跨回合长期学习、真实用户拒绝/打断反馈及隐私授权最小化控制；下一步控制应尽早公开发布冻结数据集与评测脚手架，补充人类操作者在同等在线协议下的参考基线与更多 Long-Term 零需求对照，并将主动求证-承诺回路接入可写实时 Android 执行环境与真实延迟时钟。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.26541v1](https://arxiv.org/html/2612.26541v1) · [GitHub](https://github.com/DarlingYin/ProSeek-Bench)
