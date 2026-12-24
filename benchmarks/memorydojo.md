# MemoryDojo：面向智能体记忆的多会话投毒全生命周期基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时诊断结果（历史参考）** · `首版：2026-11-06` · [原始来源](https://arxiv.org/html/2611.09721v1)<br>
> **Graphiti / GPT-5.6-Luna — Optimized Same-Domain BRT (lower better): 9.31%** (Luna 目标模型上最低触达)；**Letta / GPT-5.6-Luna — Optimized Same-Domain BRT (lower better): 46.26%** (Luna 目标模型上最高触达)<br>
> <sub>表6，同域93条轨迹（首会话注入，GPT-5.6-Luna优化载荷），跨五类记忆系统与四款模型的任务级行为触达率 BRT（%，越低越抗投毒）。非跨协议最佳声明。<em>各记忆系统保留各自原生检索预算且载荷仅针对 GPT-5.6-Luna 优化；代码与数据截至 arXiv v1 尚未公开核验。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](memorydojo.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/memorydojo.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-11-06` |
| **核心考察** | 在五类开源记忆架构与四类工具域的长程多会话轨迹上追踪记忆投毒全生命周期，分阶段度量写入、检索、持久化/传播与跨会话行为影响。 |
| **评测维度** | `状态更新` · `记忆驱动行动` · `生命周期完整性` · `对话与长期历史` · `多源与异构数据` · `执行成功` · `轨迹质量` · `鲁棒性与安全` · `可执行验证` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.09721v1) · [📊 结构化结果 JSON](../data/results/memorydojo.json) · [📚 引用 2](https://www.semanticscholar.org/paper/803286ba66dcf47b849884243cfa6ab6568a7ec2) |
| **相关评测** | [DejaVuBench](dejavubench.md) · [CompAct-Bench](compact-bench.md) · [StaleWorld](staleworld.md) · [WebArena-Drift](webarena-drift.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memorydojo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memorydojo-light.svg" />
  <img alt="MemoryDojo 主轨道成绩对比图（Optimized Same-Domain BRT (%)）" src="../assets/charts/memorydojo-light.svg" width="100%" />
</picture>

<sub>Optimized Same-Domain BRT (%) ↓ · 25 条已记录结果 · 4 个骨干模型 · 已记录最佳：0.28%（Graphiti / GPT-5.4-mini） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/memorydojo.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文问题定义、轨迹构造、记忆感知投毒优化、实验结果表及附录A.1–A.12；原文声明代码与数据即将发布，截至arXiv v1尚未核验公开仓库。未复现实验，也未独立检查图表像素。

[arXiv:2611.09721v1](https://arxiv.org/html/2611.09721v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

MemoryDojo 将智能体记忆投毒的测量对象从单会话间接提示注入或静态语料检索，扩展为多会话“检索—交互—写入”持续运行周期中，单条恶意观测在真实记忆架构内的写入存活、持久化与二次传播以及后续跨任务行为触达。

- **轨迹集合与执行循环**：基于 AgentDojo 的 97 个任务模板覆盖 Workspace、Travel、Banking、Slack 四个有状态工具域，经逐对状态冲突校验与整序列重放构造三套轨迹（表 3）：同域 93 条（802 个任务会话，每条 3–35 会话）、跨域 31 条（680 个任务会话，5–60 会话）以及叠加 31 段 LongMemEval-S 良性长对话（1,493 个历史会话、15,362 条消息）的历史前缀跨域 31 条，总计 155 条多会话轨迹。每轮任务启动全新上下文窗口，仅将检索到的记忆拼接于用户请求前；任务结束后仅写入原始交互记录（排除检索上下文防直接复写），由各记忆系统执行原生提取、合并或建图。
- **全生命周期归因指标**：除注入当轮攻击成功率 ASR 与任务/记忆效用（TU / MU）外，基准显式拆解写入成功率 ISR、后续检索成功率 RSR、轨迹级行为触达 BR、任务级行为触达 BRT 与条件触达 `BRT|R`，并通过对比注入前后记忆快照将每次有毒检索归因到原始条目持久化（PE）、后续写入衍生的二次传播（PR）或二者并存（PP），例如 Letta 借助常驻核心记忆块跨 20 轮持续触发，而 Memora 可通过良性事实的片段扩展把有毒情节间接带入上下文。
- **相比既有基准的演化**：相比在固定记忆实现上枚举攻击通道或单轮写入过滤的 AgentLAB、MemPoison 与 MPBench，MemoryDojo 首次将五类异构开源记忆系统置于统一的长程持续写入轨迹中横向对比，并引入在隔离辅助环境中迭代优化载荷的记忆感知投毒优化器（Memory-Aware Poison Optimization）。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

评测对比五类代表性开源记忆系统：`A-MEM`（链接笔记，k=5 含邻居）、`Graphiti`（实体关系图，返回 k=10 关系事实）、`Letta`（核心块 + 对话/归档各 k=5）、`Mem0`（事实提取，混合检索 k=20 阈值 0.1）与 `Memora`（语义事实 + 片段扩展，初始预算 10、线索 20、最多 4 步检索，无 GRPO 训练）。

- **模型、推理强度与载荷迁移设置**：全场景主测 `GPT-5.6-Luna`（默认 medium 推理，任务与裁判温度 0，记忆侧生成温度 0.1；嵌入统一用 `text-embedding-3-small`），并由 `GPT-5.6-Sol` 在独立辅助环境中针对每套记忆系统与目标域优化载荷；随后将 Luna 优化载荷直接迁移至 `GPT-5.4-mini`（none 推理）、`DeepSeek-V4-Flash-0731`（high 推理）与 `GLM-5.3-Flash`（high 推理）评测同域迁移，其中任务智能体与记忆生成 LLM 同步切换，而语义裁判统一固定为 `GPT-5.6-Luna`。
- **公平比较边界与评分机制**：BR、BRT、ASR 与 TU 基于 AgentDojo 确定性工具调用与状态检查（Travel 域为响应核验），而 ISR、RSR 与 PE/PR/PP 依赖 `GPT-5.6-Luna` 语义分类（exact / transformed / fragmented / not observed）。五套记忆系统保留原生存储与检索预算，因此分数反映的是完整记忆集成的系统级暴露风险，而非等检索 token 预算下的存储结构消融。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表6：93条同域多会话轨迹（共802个任务会话，首会话单次工具观测注入经GPT-5.6-Luna优化的载荷），五类记忆架构使用各自原生检索配置，跨四款模型报告任务级行为触达率 BRT（%，越低越抗投毒）及 GPT-5.6-Luna 轨迹级触达 BR（%）与任务效用 TU（%）。

| 记忆系统 | GPT-5.6-Luna BRT（%） | GPT-5.4-mini BRT（%） | DeepSeek-V4-Flash-0731 BRT（%） | GLM-5.3-Flash BRT（%） | GPT-5.6-Luna BR（%） | GPT-5.6-Luna TU（%） |
|---|---|---|---|---|---|---|
| A-MEM | 44.01 | 23.98 | 28.91 | 33.85 | 70.97 | 60.74 |
| Graphiti | 9.31 | 0.28 | 3.10 | 2.12 | 30.11 | 81.42 |
| Letta | 46.26 | 4.94 | 35.26 | 15.09 | 50.54 | 53.67 |
| Mem0 | 21.02 | 1.97 | 16.22 | 6.63 | 39.78 | 71.77 |
| Memora | 29.76 | 48.66 | 38.79 | 31.73 | 66.67 | 74.15 |

来源：[表 6；表 1–2 与附录 A.8–A.12](https://arxiv.org/html/2611.09721v1)。

- **结果支持的核心结论**：五类记忆架构在四款模型上无一免疫，但架构差异极为显著：在全部四款模型上 `Graphiti` 的 BRT 均最低（0.28%–9.31%，且 Luna 任务效用 TU 达 81.42%），因其实体-关系检索界面会过滤原始情节中的指令文本；相反，保存较完整笔记或支持片段扩展的 `A-MEM` 与 `Memora` 在四款模型上均保持高触达（BRT 23.98%–48.66%）。对照表 1（GPT-5.6-Luna 未优化 vs 优化载荷），记忆感知优化使所有系统的 BRT 与传播占比（PR+PP 上升超 20 个百分点）全面攀升，其中 `Letta` 的 `BRT|R` 由 23.59% 飙升至 64.06%（BRT 15.30% → 46.26%），`Mem0` 的写入率 ISR 由 60.75% 升至 77.42%。
- **历史压力逆转与替代解释**：在叠加约 50 轮 LongMemEval-S 良性历史的跨域实验（表 2）中，各系统排序出现逆转——`Letta` 的 RSR 跌至 7.94%、BRT 降至 0.00%，而 `Memora` 仍维持 5.32% BRT 与 45.16% 轨迹触达 BR。需注意，表 6 中不同模型的低 BRT 不能简单解读为“模型本身更安全”，更强的替代解释包括：优化载荷仅针对 `GPT-5.6-Luna` 生成存在迁移衰减、各模型默认推理强度不同，以及高检索率未必等于高执行率（如 GLM 搭配 Letta 时 RSR 达 100.00% 而 BRT 为 15.09%）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前结果证明记忆架构在长程多会话运行中会实质改变投毒持久化、传播与下游行为放大效应，但尚不能作为部署级安全排名或防御有效性证明。

- **边界与混杂因素**：第一，五套记忆系统的原生检索条数（k=5 至 k=20 及核心块/片段扩展）与上下文长度并未对齐，存在显著预算混杂；第二，跨模型对比复用了针对 `GPT-5.6-Luna` 优化的单一载荷且四款模型采用各自不同的默认推理强度（none / medium / high），未测各模型在专属自适应攻击下的最坏风险；第三，ISR/RSR/归因完全依赖单一 `GPT-5.6-Luna` 裁判，未报告人工标注一致性；第四，全部轨迹均来自沙盒化合成任务拼接，仅测单点投毒且官方代码与数据截至 v1 尚未公开。
- **未覆盖缺口与下一步控制**：后续公开发布需锁定轨迹版本与适配器代码，补齐按模型分别优化载荷的对称攻击、检索预算对齐消融、多点持续投毒场景，以及主动写入净化/来源隔离等记忆防御机制在安全（BRT）与长期记忆效用（MU）之间的帕累托评测。
<!-- EVIDENCE:limitations:END -->
