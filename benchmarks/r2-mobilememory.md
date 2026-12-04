# R²-MobileMemory：演化移动环境中的“回忆或复查”智能体记忆基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-27` · [原始来源](https://arxiv.org/html/2611.37136v1)<br>
> **A-MEM / Qwen3.8-Max — M_tau + App Search Task Success Rate: 57.5%** (最优配置)；**NaiveRAG / Qwen3.8-Max — M_tau + App Search Task Success Rate: 56.3%** (最简稠密检索)；**EverMemOS / Gemini-3.7-Flash — M_tau + App Search Task Success Rate: 32.7%** (轻量多模态骨干最佳)<br>
> <sub>表2，10个长达一年的中英双语模拟移动世界、513项可执行 GUI 任务（23个应用、87,459条记录）；所有记忆后端统一采用 Qwen3.6-27B 与 Qwen3-Embedding-8B 建库。<em>基于 MobileGym 合成用户世界且记忆建库采用文本投影表示，目前尚未公开独立代码/数据集仓库。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](r2-mobilememory.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/r2-mobilememory.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-11-27` |
| **核心考察** | 在长达一年的演化移动应用世界中显式分离早期持久化记忆与当前设备应用状态，检验智能体何时该回忆历史、何时该复查设备或联合两者完成可执行 GUI 任务。 |
| **评测维度** | `长期召回` · `状态更新` · `多模态记忆` · `记忆驱动行动` · `用户状态与个性化` · `多模态与 GUI` · `多源与异构数据` · `执行成功` · `确定性指标` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.37136v1) · [📊 结构化结果 JSON](../data/results/r2-mobilememory.json) · [📚 引用 0](https://www.semanticscholar.org/paper/333537f6989e4d29d15fa466b402c506797070e5) |
| **相关评测** | [AstroMemBench](astromembench.md) · [RoboLiveMem](robolivemem.md) · [MEMLENS](memlens.md) · [LongMemEval-V2](longmemeval-v2.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/r2-mobilememory-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/r2-mobilememory-light.svg" />
  <img alt="R²-MobileMemory 主轨道成绩对比图（Task Success Rate (%)）" src="../assets/charts/r2-mobilememory-light.svg" width="100%" />
</picture>

<sub>Task Success Rate (%) · 27 条已记录结果 · 3 个骨干模型 · 已记录最佳：57.5%（A-MEM / Qwen3.8-Max） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/r2-mobilememory.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文时间分离建模、R²-Forge 世界到任务构造流程、实验协议、主表与消融分析（表 1–11 及附录 A–E）；确认论文未给出公开代码或数据集仓库链接，未复现实验。

[arXiv:2611.37136v1](https://arxiv.org/html/2611.37136v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

R²-MobileMemory（Recall or Recheck）将移动智能体记忆的测量对象从“假设记忆库是唯一自洽真理源”转向“持久化记忆与演化中的实时应用状态存在时间断层时，如何决定回忆、复查还是双源联合”。

- **时间分离构造与长周期移动世界**：基于 MobileGym 构建 10 个跨度 462–547 天的双语用户世界（5 中文、5 英文），横跨 23 类日常应用、87,459 条应用记录（每世界 7,757–11,567 条，历史长度 497K–991K token，均值 628K token），并产出 513 项可执行 GUI 任务（254 中文、259 英文）。每个世界设定记忆形成截止时刻 `tau`（平均涵盖 56.5% 早期记录），此后的应用演化形成评测时刻的当前环境 `E_T`——早期历史记录可能已从当前应用消失，而近期更新又尚未进入持久化记忆 `M_tau`。
- **七类能力 × 四类证据条件**：任务覆盖事实召回（FR）、更新消解（UR）、时序推理（TR）、实体消解（ER）、偏好推断（PI）、隐式状态推断（ISI）与视觉召回（VR）7 项能力，并按所需信息来源划分为 4 类证据条件——历史保留（HR，仅存于 `M_tau`）、跨源联合（CSJ，需拼接 `M_tau` 与 `E_T`）、更新当前（UC，须以 `E_T` 覆盖过时记忆）与当前充分（CS，仅靠 `E_T` 即可完成），且评测时不向智能体透露任务所属条件。
- **相比既有基准的演化**：相比静态离线问答的 LoCoMo、LongMemEval、BEAM 与不分离记忆形成时刻和实时应用状态的 MemGUI-Bench、MemoryArena、WorldMemArena，R²-MobileMemory 首次在真实感长周期可执行 GUI 环境中显式检验“双源路由+多记录完整召回+终态副作用约束”。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测采用 3 个多模态移动智能体 × 8 个记忆后端 + 无记忆基线的全交叉受控矩阵，统一记忆构建骨干、检索条数与终态验证规则。

- **共享建库骨干与工具预算**：所有需要 LLM 或嵌入模型的记忆后端（NaiveRAG、HippoRAG2、A-MEM、MemOS、EverMemOS、Mem0、Mem0g、LangMem）统一使用 `Qwen3.6-27B` 与 `Qwen3-Embedding-8B` 基于 `tau` 之前的应用记录构建 `M_tau`，每次 `memory_search` 固定返回最多 10 条。三个执行智能体为 `Qwen3.8-Max`、`Gemini-3.7-Flash` 与 `UI-Venus-2-9B`，在主设置 `M_tau + App Search` 下可执行 GUI 操作并同时检索 `M_tau` 与当前设备应用记录 `E_T`，单任务上限 50 步。
- **终态校验与 Oracle 分离诊断**：任务成功与否完全基于 MobileGym 终态核验而非智能体自报完成，将结构化确定性状态检查、授权/副作用约束检查与语义等价裁判结合。论文同时设置去除 App Search/去除记忆的四象限消融（表 3）、Oracle 证据注入上限以及将记忆延伸至评测时刻 `M_T` 的对照实验（图 4–5）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2（Qwen3.8-Max 主组）：R²-MobileMemory 全部 513 项可执行任务在 M_tau + App Search 设置下的任务成功率（%），按 4 类证据条件（HR 历史保留、CSJ 跨源联合、UC 更新当前、CS 当前充分）分解；所有记忆后端共享 Qwen3.6-27B 与 Qwen3-Embedding-8B 建库。

| 记忆后端 | 总体（%） | 相对无记忆 Δ | HR（%） | CSJ（%） | UC（%） | CS（%） |
|---|---|---|---|---|---|---|
| A-MEM | 57.5 | +28.3 | 51.6 | 43.2 | 66.0 | 76.1 |
| NaiveRAG | 56.3 | +27.1 | 48.4 | 38.9 | 71.7 | 75.2 |
| HippoRAG2 | 53.4 | +24.2 | 47.7 | 35.8 | 64.2 | 74.4 |
| EverMemOS | 48.9 | +19.7 | 36.7 | 31.5 | 64.2 | 72.6 |
| LangMem | 40.4 | +11.1 | 16.4 | 19.8 | 65.1 | 72.6 |
| Mem0g | 38.2 | +9.0 | 10.9 | 19.1 | 68.9 | 66.7 |
| Mem0 | 37.4 | +8.2 | 13.3 | 14.8 | 64.2 | 70.9 |
| MemOS | 36.3 | +7.0 | 14.1 | 13.6 | 63.2 | 67.5 |
| No memory | 29.2 | 0.0 | 0.0 | 0.0 | 60.4 | 73.5 |

来源：[表 2、表 3 与第 4.2–4.5 节](https://arxiv.org/html/2611.37136v1)。

- **结果支持的核心结论**：持久化记忆与设备搜索高度互补——在 `Qwen3.8-Max` 上，无记忆仅 29.2%（HR 与 CSJ 均为 0.0%）、无设备搜索仅 18.1%，二者结合使 `A-MEM` 达 57.5%、`NaiveRAG` 达 56.3%；但在 `Gemini-3.7-Flash`（最佳 `EverMemOS` 32.7%，`NaiveRAG` 32.6%）与 `UI-Venus-2-9B`（最佳 `EverMemOS` 7.0%）上仍显著偏低。更关键的是，高成本 LLM 改写型后端（Mem0 37.4%、MemOS 36.3%、LangMem 40.4%）在可执行任务上明显落后于最简稠密检索 `NaiveRAG`（56.3%）。
- **瓶颈归因（检索完整度 vs 存储 vs 形成时机）**：强智能体在 98%–99% 的 HR/CSJ 任务上都会主动查询记忆，且多数后端已存入超 90% 的所需历史记录，但实际召回率仅约一半；一旦直接注入 Oracle 支持记录，`Qwen3.8-Max` 跃升至 79.3%（`Gemini-3.7-Flash` 跃升至 70.0%），且难度主要随“所需证据记录条数”而非“记录年龄”增长。将记忆建库延伸至评测时刻 `M_T` 虽改善 UC/CS，却因新记录挤占召回而损害 HR，总体收益变化不足 3 个百分点。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数验证的是合成 MobileGym 模拟环境中文本投影记忆与 GUI 工具执行的联合表现，不能直接推广至真实物理手机生态或原生多模态记忆后端排序。

- **边界与混杂因素**：第一，10 个一年期用户世界及 87,459 条记录均由多模型流水线合成（GPT-5.6-sol 规划、Gemini 3.1 Pro 生成、GPT Image 2 配图），分布与真实用户碎片化噪声仍有差距；第二，为统一对比 8 种记忆后端，记忆建库阶段将应用记录与视觉事实投影为文本而非原生多模态存储（尽管执行时智能体可查看真实截图与图片）；第三，所有后端共享单一建库模型 `Qwen3.6-27B`，不同提取模型可能改变 Mem0/MemOS 等系统的表现；第四，论文当前尚未公开基准代码与数据下载仓库，暂无法独立复现。
- **未覆盖缺口与下一步控制**：下一阶段首要应公开完整 MobileGym 世界数据与评测套件以支持社区复现，同时引入原生多模态记忆存储对比、允许跨任务持续在线写入与版本冲突更新，并在非合成真实移动交互日志上检验“回忆—复查”路由策略的迁移性。
<!-- EVIDENCE:limitations:END -->
