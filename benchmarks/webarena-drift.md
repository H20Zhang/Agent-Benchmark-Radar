# WebArena-Drift

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-07` · [原始来源](https://arxiv.org/html/2612.11614v1)<br>
> **RB + MemoryRepair · Gemini 2.5 Pro — Post-Drift SR (%): 54.3** (消除未修复负效用（50.4% → 54.3%，MSR 20.3%）)；**RB + MemoryRepair · Gemini 2.5 Flash — Post-Drift SR (%): 51.2** (较未修复 +7.0 pp（MU +10.1 pp，MSR 20.5%）)<br>
> <sub>表5/6：WebArena-Drift 4 站点 129 项评测任务漂移后环境 E1（不含全量重训上界 Rebuild 58.1%/61.2%）。<em>仅含 129 题、Gemini 2.5 单一模型家族与 ReasoningBank 单一记忆法，基准代码声明发表后开源。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](webarena-drift.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/webarena-drift.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-07` |
| **核心考察** | 在 4 个可执行 WebArena 站点注入 80 条界面与工作流漂移规则（526 训练 / 129 测试任务），通过记忆陈旧率 MSR 与记忆效用 MU 诊断 GUI 代理外置经验记忆漂移失效及选择性在线修复收益。 |
| **评测维度** | `状态更新` · `记忆驱动行动` · `生命周期完整性` · `网页与实时搜索` · `多模态与 GUI` · `执行成功` · `鲁棒性与安全` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.11614v1) · [📊 结构化结果 JSON](../data/results/webarena-drift.json) · [📚 引用 0](https://www.semanticscholar.org/paper/fe1f5443dafee8dee9fe22a08e486a90f6d41438) |
| **相关评测** | [CompAct-Bench](compact-bench.md) · [MemoryDojo](memorydojo.md) · [DejaVuBench](dejavubench.md) · [EAL-Bench](eal-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/webarena-drift-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/webarena-drift-light.svg" />
  <img alt="WebArena-Drift 主轨道成绩对比图（Task Success Rate SR (%)）" src="../assets/charts/webarena-drift-light.svg" width="100%" />
</picture>

<sub>Task Success Rate SR (%) · 18 条已记录结果 · 2 个骨干模型 · 已记录最佳：54.3%（No Memory / Gemini 2.5 Pro） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/webarena-drift.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节、Limitations 及附录相关实现细节（含数据集划分表 1、80 条漂移规则分布表 2、记忆陈旧率与效用表 3、修复触发与应用率表 4、各站点成功率表 5、维护策略对比表 6、消融表 7 与漂移规则示例表 8）；代码与基准声明将于正式发表时开源，未独立复现实验。

[arXiv:2612.11614v1](https://arxiv.org/html/2612.11614v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

WebArena-Drift 以**外部网页环境界面与工作流漂移下，GUI 代理外置经验记忆的陈旧化（Memory Staleness）与效用衰减（Memory Utility）**为测量对象，系统检验代理在旧界面积累的操作记忆在新界面下何时失效、反噬任务成功率以及能否通过低成本选择性修复恢复增益。

- **可控环境漂移与双指标构造**：基准基于 4 个可执行 WebArena 真实站点（`shopping`、`shopping_admin`、`gitlab`、`reddit`），沿用 WebArena-Lite 划分 526 项训练任务（用于在原始环境 `E0` 中采集轨迹并构建预漂移记忆库 `M_{E0}`）与 129 项独立评测任务（表 1）。作者从 `E0` 训练轨迹涉及的真实可访问性树元素中筛选并实例化 **80 条保持任务可行性的可控漂移规则**（每站点 20 条，表 2），覆盖四类前端变更算子：`UI rename`（元素重命名，43 条，如 `REPORTS → ANALYTICS`）、`Menu indirection`（菜单多级折叠，19 条）、`Confirmation modal`（新增确认弹窗，10 条）与 `Menu injection`（既有菜单项重排注入，8 条），形成漂移后可执行环境 `E1`。评测引入两大核心记忆指标：**记忆陈旧率 `MSR↓`**（`M_{E0}` 中因 `E1` 变更而被判失效的条目占比）与**记忆效用 `MU↑`**（相对同一骨干、同一环境下 `No Memory` 基线的任务成功率增量，单位为百分点 pp）。
- **相比既有基准**：相比仅测试用户历史事实更新的 [LongMemEval](longmemeval.md) 与 [MemoryAgentBench](memoryagentbench.md)、测试静态移动界面记忆的 [MemGUI-Bench](memgui-bench.md) 与 [R²-MobileMemory](r2-mobilememory.md)，或测试离线文本世界过时信息的 [StaleWorld](staleworld.md)，WebArena-Drift 首次在**真实交互式多步 Web 沙盒**中受控制造外部界面/工作流漂移，使“外置经验记忆过时反导致比无记忆更差（负 MU）”成为可重复复现与修复验证的评测对象。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

WebArena-Drift 固定同一份跨骨干共享的环境漂移清单（由 `Gemini-2.5-Pro` 在 `E0` 温度 0 下采集并提取），保证两款骨干面对完全一致的 `E0 → E1` 界面变动，再在相同 129 项评测任务上比较无记忆、未修复预漂移记忆与多类在线维护策略。

- **评测协议与受控基线**：沿用 ReasoningBank（`RB`）经验记忆抽取协议，由 `Gemini-2.5-Flash` 与 `Gemini-2.5-Pro` 各自从 `E0` 训练集轨迹构建预漂移记忆库 `M_{E0}`，并在 `E0`（预漂移参照）与 `E1`（漂移后）上运行全部 129 项评测任务；缺失或非法执行均计为失败而非剔除分母。在 `E1` 中系统对比 6 种策略：`No Memory`（无记忆基线）、`RB (Unrepaired)`（直接复用冻结的 `M_{E0}`）、`Random-Delete`（随机删去与 `MemoryRepair` 相同数量条目）、`MemoryRepair-Delete`（由 Autoeval 判败且 Memory Tracer 归因到检索记忆后仅删除该记忆）、`MemoryRepair`（触发后在 `E1` 无记忆条件下重探该记忆对应源训练任务并仅原地改写该条记忆，不重跑触发测试题、不把测试轨迹写入库）以及 `Rebuild`（在 `E1` 全量重跑 526 项训练任务重建记忆库的高成本上界）。
- **细粒度过程审计**：表 4 同步记录修复触发率（Occurrence：Flash 24.8%、Pro 19.4%）与后续测试题真实复用到已修复记忆的比例（Application：Flash 9.3%、Pro 8.5%），表 7 则在 Flash 上消融证实引入 `Memory Tracer` 归因过滤对防止误修至关重要（51.2% vs 仅失败驱动 50.4% 及加检索邻居反降至 39.3%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表5与表6：WebArena-Drift 4 站点 129 项评测任务在漂移后环境 E1 中的任务成功率 SR（%↑）与记忆陈旧率 MSR（%↓），涵盖 Gemini-2.5-Flash 与 Gemini-2.5-Pro 两个骨干及在线维护策略（无记忆对照、未修复 RB、Random-Delete、MemoryRepair-Delete、MemoryRepair）与全量重跑训练集重建上界 Rebuild。

| 骨干与维护策略 (E1) | SR (%) ↑ | MSR (%) ↓ | 相对 No Memory 的 MU (pp) |
|---|---|---|---|
| Gemini-2.5-Pro · RB + MemoryRepair | 54.3 | 20.3 | 0.0 |
| Gemini-2.5-Pro · No Memory | 54.3 | — | 0.0 |
| Gemini-2.5-Pro · MemoryRepair-Delete | 53.2 | 22.1 | -1.1 |
| Gemini-2.5-Pro · Random-Delete | 51.2 | 23.2 | -3.1 |
| Gemini-2.5-Pro · RB (Unrepaired) | 50.4 | 23.1 | -3.9 |
| Gemini-2.5-Flash · RB + MemoryRepair | 51.2 | 20.5 | 10.1 |
| Gemini-2.5-Flash · MemoryRepair-Delete | 50.8 | 21.1 | 9.7 |
| Gemini-2.5-Flash · RB (Unrepaired) | 44.2 | 25.9 | 3.1 |
| Gemini-2.5-Flash · No Memory | 41.1 | — | 0.0 |
| Gemini-2.5-Flash · Random-Delete | 39.5 | 23.3 | -1.6 |
| Gemini-2.5-Pro · Rebuild (upper bound) | 61.2 | 6.3 | 6.9 |
| Gemini-2.5-Flash · Rebuild (upper bound) | 58.1 | 7.9 | 17.0 |

环境漂移使约四分之一预漂移经验记忆失效：`E1` 下 `RB (Unrepaired)` 的陈旧率 `MSR` 升至 **25.9%**（`Gemini-2.5-Flash`）与 **23.1%**（`Gemini-2.5-Pro`），直接侵蚀记忆效用——在 `Gemini-2.5-Flash` 上记忆增益 `MU` 从预漂移 `E0` 的 +6.2 pp 腰斩至 **+3.1 pp**（SR 44.2% vs No Memory 41.1%）；在更强的 `Gemini-2.5-Pro` 上，预漂移记忆甚至从 `E0` 的 **+5.4 pp** 翻转为 **-3.9 pp 负效用**（SR 50.4% 反而低于无记忆的 54.3%），因为强模型过度遵循过时的导航路径（如图 2 中 `Reports` 改名为 `Analytics` 后被旧记忆误导）。引入 `MemoryRepair` 后，Flash 的 `MSR` 降至 20.5%、SR 跃升 +7.0 pp 至 **51.2%**（MU +10.1 pp，平均步数从 9.5 降至 7.2 步），Pro 的 `MSR` 降至 20.3%、SR 恢复 +3.9 pp 至 **54.3%**（消除负效用，MU 回升至 0.0 pp），但二者与全量重跑 526 项训练任务重建记忆库的上界 `Rebuild`（Flash 58.1% / MSR 7.9%，Pro 61.2% / MSR 6.3%）之间仍留有 6.9 个百分点的清晰提升空间。

[arXiv:2612.11614v1](https://arxiv.org/html/2612.11614v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

WebArena-Drift 在可执行 Web 沙盒中首次受控量化了 GUI 记忆陈旧化与在线修复收益，但任务与站点规模、预定义人工漂移算子以及单一记忆框架/模型家族仍限定了外推结论。

- **边界与混杂**：评测规模为 4 个 WebArena 站点共 129 项测试任务（如 `reddit` 仅 19 题，单题变动即影响 5.3 个百分点），且仅覆盖 `Gemini-2.5-Flash` 与 `Gemini-2.5-Pro` 两款同家族模型；记忆系统仅基于 ReasoningBank 一种文本策略库，未评测向量/图记忆或截图视觉记忆系统；全部 80 条漂移规则由 4 种预定义前端算子注入，较真实网站的结构重构、后端接口改动与渐进多波次版本漂移更为规则；此外论文代码与漂移环境补丁尚待正式发表时公开，暂未提供独立外部复现包。
- **未覆盖缺口与下一步**：当前漂移为 `E0 → E1` 单次离散跳变，尚未覆盖多阶段连续漂移、跨站点复合工作流以及修复触发成本与失败误判率的系统帕累托分析；下一步控制应在公开基准代码后接入多家族前沿骨干（GPT/Claude/开源 VLM）与多类记忆架构，并补充真实网站跨月自然改版日志。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.11614v1](https://arxiv.org/html/2612.11614v1)
