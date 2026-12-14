# EchoMem

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-03` · [原始来源](https://arxiv.org/html/2612.05380v1)<br>
> **PersonaMem-v2 · DeepSeek-V4.1-Flash — E2E Score (0–100): 58.5** (11套系统最佳（EDR 78.3%，GT 参考 76.1）)；**TDB-AM · DeepSeek-V4.1-Flash — E2E Score (0–100): 54.2** (渐进式披露最佳（EDR 61.7%）)<br>
> <sub>表2：EchoMem 1,006 题主评测集（历史 ≤100K 词元），11 套系统共享 DeepSeek-V4.1-Flash、Qwen3-Embedding-8B 与 10 条/2,048 词元投递预算。<em>基于合成 BEAM 对话且默认全程使用 DeepSeek-V4.1-Flash，C3/O4 样本量较少且不含动态偏好冲突。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](echomem.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/echomem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-03` |
| **核心考察** | 基于调节定向理论将长期对话隐式记忆关联划分为 9 个约束/优化子类（1,309 题、历史最长 193K 词元），通过存储留存 BHR、有效投递 EDR、利用率 UR 与实例级动态细则 E2E 四阶段诊断 11 套记忆系统的隐式记忆瓶颈。 |
| **评测维度** | `长期召回` · `结构化记忆` · `用户状态与个性化` · `对话与长期历史` · `回答质量` · `检索质量` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.05380v1) · [💻 代码](https://github.com/Collab-Gen/EchoMem) · [📊 结构化结果 JSON](../data/results/echomem.json) · [📚 引用 0](https://www.semanticscholar.org/paper/425e89420cbb8484e1002946e106da44665c8936) |
| **相关评测** | [PantryBenchGen](pantrybenchgen.md) · [HEAMS](heams.md) · [MEMPROBE](memprobe.md) · [InMind](inmind.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/echomem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/echomem-light.svg" />
  <img alt="EchoMem 主轨道成绩对比图（E2E Score）" src="../assets/charts/echomem-light.svg" width="100%" />
</picture>

<sub>E2E Score · 22 条已记录结果 · 1 个骨干模型 · 已记录最佳：58.5（PersonaMem-v2 / DeepSeek-V4.1-Flash） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/echomem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节与附录关键评测细节（含隐式关联九类分类、动态评分细则效度检验、主表 2、类别分解表 3、跨基准分布表 4、细则效度表 5 与跨裁判一致性表 6），并核验官方 GitHub 代码与数据仓库在线可访问；未独立复现实验。

[arXiv:2612.05380v1](https://arxiv.org/html/2612.05380v1) · [Official code & data](https://github.com/Collab-Gen/EchoMem)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

EchoMem 以**长期对话助手中的隐式记忆关联（Implicit Associations）**为测量对象，重点区分“记忆库里确实存下了目标事实”与“系统能否在用户未明言线索的新请求中将其投递并真正改变回答行为”。

- **测量对象与分类构造**：借鉴调节定向理论（Regulatory Focus Theory），EchoMem 将隐式关联按漏用后果划分为**约束导向（Constraint-Oriented, C）**与**优化导向（Optimization-Oriented, O）**两大类、共 9 个子类——其中 C 类涵盖分类约束（C1）、因果约束（C2）与规范约束（C3），忽略记忆会导致错误或有害建议；O 类涵盖状态（O1）、目标（O2）、价值观（O3）、过往经验（O4）、偏好（O5）与人际关系（O6），决定个性化优化程度。全集基于 BEAM 多会话模拟对话构建 1,309 个实例（历史最长 193K 词元，主评测集取 100K 词元以内的 1,006 题，其余用于长度扩展实验），每题绑定源对话目标记忆、隐含桥接关系与显式线索过滤，并通过“有无目标记忆对比”确保记忆确实带来增量改进。
- **相比既有基准**：相比不含隐式关联分类的 [LoCoMo](locomo.md) 与 [LongMemEval](longmemeval.md)，以及仅覆盖单一维度或少量样本的 [LoCoMo-Plus](locomo-plus.md)（396 题，C 类占比 0%）、[InMind](inmind.md)（123 题，集中在 C2/C3/O1）与 [LoCoMo-Conv](locomo-conv.md)（3,493 题，O5 占 40.3% 且 C 类不足 2%），EchoMem 同时覆盖 9 类隐式关联、为每题构造实例级动态细则（拆分为目标关联 TA 与行动整合 AI），并将黑盒端到端得分拆解为**存储留存率（BHR）→ 有效投递率（EDR）→ 投递后利用率（UR）→ 端到端得分（E2E）**四阶段流水线诊断。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

EchoMem 在同一模型栈、同一嵌入器与严格统一的投递预算下横向比较四大记忆架构家族的 11 套系统，同时把“仅靠存储留存”与“受预算约束的检索投递”清晰隔离。

- **评测协议与控制**：11 套系统横跨基础检索（Vanilla RAG）、模式结构化记忆（Mem0、Lychee-v2、PersonaMem-v2）、图记忆（Mem0^g、SimGraph、DescGraph）与渐进式披露（RAPTOR、HyperMem、TDB-AM、Infini Memory），外加给定真值记忆的 GT 参考上限。每套系统对每段对话历史仅建库一次并跨关联请求复用；全部系统共享 `DeepSeek-V4.1-Flash` 执行 LLM 侧记忆操作、回答生成与主细则评判，共享 `Qwen3-Embedding-8B` 嵌入器，且每次向回答模型投递严格限制在最多 10 条、2,048 词元以内（回答模型不可见原始完整对话）。
- **细则效度与跨裁判核验**：表 5 在六类典型作答模式上验证实例级动态细则（如无记忆回答记 0 分通过率 94.3%、仅提及记忆未改变建议记 AI=0 通过率 95.9%、静默适配给满分通过率 98.6%）；表 6 在 2,400 组配对分数上核对跨家族裁判一致性（`Qwen3.8-Flash` 与主裁判 E2E 精确一致率 77.7%，`GLM-5.3-Flash` 79.0%，系统排序 Spearman ρ ≥ 0.927），盲审人工一致率 86%–96%。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表2：EchoMem 1,006 题主评测集（对话历史最高 100K 词元），11 套记忆系统与 GT 参考共享 DeepSeek-V4.1-Flash（记忆操作、回答与主裁判）及 Qwen3-Embedding-8B，每次投递上限 10 条与 2,048 词元；BHR、EDR、UR 为百分比，E2E 为 0–100 动态细则得分。

| 系统 | BHR (%) | EDR (%) | UR (%) | E2E (0–100) |
|---|---|---|---|---|
| PersonaMem-v2 | 98.8 | 78.3 | 86.3 | 58.5 |
| TDB-AM | 100.0 | 61.7 | 88.7 | 54.2 |
| Infini | 98.1 | 68.7 | 87.7 | 54.1 |
| RAPTOR | 100.0 | 52.9 | 86.3 | 48.4 |
| Mem0 | 94.3 | 52.3 | 88.7 | 46.6 |
| Lychee-v2 | 97.9 | 52.6 | 86.6 | 45.8 |
| Mem0^g | 95.2 | 50.0 | 84.6 | 44.8 |
| SimGraph | 97.8 | 41.7 | 90.1 | 42.9 |
| HyperMem | 100.0 | 39.8 | 84.5 | 41.8 |
| DescGraph | 97.3 | 44.2 | 84.7 | 41.6 |
| Vanilla RAG | 100.0 | 34.2 | 93.0 | 41.0 |
| GT (reference) | 100.0 | 100.0 | 100.0 | 76.1 |

11 套系统的平均存储留存率（BHR）高达 98.1%，但受限于隐式查询与历史表述的词汇/意图鸿沟，平均有效投递率（EDR）骤降至 52.4%，直接拉低平均端到端得分至 47.2（显著低于 GT 参考的 76.1，EDR 与 E2E 相关系数 r ≈ 0.97）。最佳系统 `PersonaMem-v2` 凭借在每次投递中常驻用户画像字段取得 78.3% EDR 与 58.5 E2E，渐进式披露中的 `TDB-AM`（54.2）与 `Infini`（54.1）位列次梯队，而图记忆家族（41.6–44.8）未能超越基础模式记忆。此外，即便在记忆 100% 投递成功的子集上，平均利用率 UR 仅 87.4%，且约束导向类（C，平均 UR 97.9%、E2E 55.3）明显高于优化导向类（O，平均 UR 86.7%、E2E 46.6）。

[arXiv:2612.05380v1](https://arxiv.org/html/2612.05380v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

EchoMem 首次在受控预算下把隐式关联失效精确定位到“投递瓶颈”与“投递后利用不足”两层，但对话来源、类别长尾分布与单一默认模型栈仍限定了结论外推边界。

- **边界与混杂**：底层长对话全部取材自合成模拟语料 BEAM 而非真实个人日志，遵循自然话题频率抽样导致 C3（规范约束，1.2%）与 O4（过往经验，0.8%）样本量偏少，仅适合作为整体 C/O 趋势的描述性补充；实例构造、系统内部 LLM 操作、回答与主裁判默认全部使用 `DeepSeek-V4.1-Flash`（虽有跨裁判 ρ ≥ 0.927 与人工 86%–96% 核验，仍未把 11 套系统整体迁移至多个前沿回答骨干复测）；动态细则仅衡量相对无记忆基线的目标适配增量，不评估通用对话质量或未标注细节召回；此外 `PersonaMem-v2` 常驻用户画像虽推高 EDR，却未在动态更新冲突场景下检验画像陈旧漂移代价。
- **未覆盖缺口与下一步**：当前场景为静态既有对话，尚未覆盖用户偏好随时间冲突覆写、跨模态隐式线索以及多轮追问澄清；下一步控制应接入真实多周交互日志与冲突更新轨道，并补充多骨干回答模型与写入/检索延迟成本帕累托报告。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.05380v1](https://arxiv.org/html/2612.05380v1) · [GitHub](https://github.com/Collab-Gen/EchoMem)
