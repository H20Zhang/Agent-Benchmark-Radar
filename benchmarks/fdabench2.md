# FDABench2

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-10` · [原始来源](https://arxiv.org/html/2612.16865v1)<br>
> **Codex + Structured Memory / Grok-4.6 — Acc. w/ exp. (0–1): 0.89** (13模型最佳（Joint 变更 0.75，Use 0.93）)；**Codex + Structured Memory / DeepSeek-V4.1-Flash — Acc. w/ exp. (0–1): 0.86** (次佳且成本仅 $0.013/题（Joint 0.75，GPT-6-Astra 0.80）)<br>
> <sub>表 3：FDABench2-Lite（193 题、49 项测试），13 款前沿模型在 Codex 框架与结构化记忆下的综合有经验准确率 Acc. w/ exp. 与数据空间变更联合准确率 Joint。<em>13 模型对比限于 Lite 子集与单一 Codex 框架；尽管 Acc. w/ exp. 较高，11/13 模型在数据空间变更 Joint 准确率仍 ≤0.50。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](fdabench2.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-data) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/fdabench2.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Data Agents · 🔭 前沿 (Frontier) · `2026-12-10` |
| **核心考察** | 跨 15 个企业级数据空间（450 张表、13.6k 文档、68 GB）与 742 条持续工作负载查询的数据智能体空间学习基准，覆盖过程复用、领域知识积累与规则变更前后双边校验。 |
| **评测维度** | `数据代码生成` · `端到端分析` · `数据理解与探索` · `业务语义与交付` · `文档与语料库` · `数据库与表格` · `代码与研究仓库` · `多源与异构数据` · `回答质量` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2612.16865v1) · [💻 代码](https://github.com/fdabench/FDABench2) · [📊 结构化结果 JSON](../data/results/fdabench2.json) · [📚 引用 0](https://www.semanticscholar.org/paper/d67f472c709f9257636ec12d6114775c8830bd3e) |
| **相关评测** | [AI4Sci-Bench](ai4sci-bench.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.md) · [matplotgym](matplotgym.md) · [KramaBench](kramabench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/fdabench2-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/fdabench2-light.svg" />
  <img alt="FDABench2 主轨道成绩对比图（Acc. w/ exp.）" src="../assets/charts/fdabench2-light.svg" width="100%" />
</picture>

<sub>Acc. w/ exp. · 26 条已记录结果 · 12 个骨干模型 · 已记录最佳：0.89（Codex + Structured Memory / Grok 4.6） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/fdabench2.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文全部 6 节与附录核心实验细节（含表 1 经验控制设计、表 2 统计规模、表 3 FDABench2-Lite 十三模型主表、表 4 四类记忆机制对比、表 5–7 干扰间隔/范围错误/六框架消融与案例分析），并核验官方 GitHub 仓库在线可访问；未独立复现实验。

[arXiv:2612.16865v1](https://arxiv.org/html/2612.16865v1) · [Official code](https://github.com/fdabench/FDABench2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

FDABench2 将企业数据智能体的测量对象从“单次独立查询求解”推进到**持续工作负载下的空间学习能力（Learning a Data Space）**，检验智能体在反复服务同一异构数据空间时能否复用分析过程、沉淀领域规则，并在规则或数据发生变更后避免用过时经验污染新旧查询。

- **测量对象与三类场景**：基准涵盖 15 个企业级数据空间（450 张表与视图、13.6k 份配套文档、总计 68 GB 公共企业域数据），将 742 条查询（FDABench2-Full）与 193 条精简子集（FDABench2-Lite）组织为 84 条持续工作负载，分解为三大互补学习场景：**过程复用（Procedural Reuse）**考查反复查询时的工具调用与成本缩减；**数据空间理解（Data Space Understanding）**考查跨会话抽取并应用仅存在于文档或隐式键约束中的领域知识（如银行业合并重名必须按 CERT 编号分组）；**数据空间变更（Data Space Changes）**考查政策阈值或业务规则更新后的新知适配与历史范围保持（避免前后混淆）。每条查询经参考程序与多维度执行检查项（平均 12.3 项检查/细则）验证必须依赖对应领域知识才能通过。
- **相比既有基准**：相比仅评测孤立单次任务的前身 [FDABench](fdabench.md) 以及 [DataSpace](dataspace.md)、[KramaBench](kramabench.md) 和 [AgenticDataBench](agenticdatabench.md)，FDABench2 首次将“跨查询持续学习”与“规则变更前后双边校验”引入真实多源表文数据空间，并通过匹配规模的无关经验对照（C1）与显式提示神谕对照（C3/B3），将真正的知识学习增益从单纯的多步探索热身效应中剥离出来。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

FDABench2 在统一的多条件经验控制协议下分离模型骨干、智能体框架与记忆机制三类变量，所有评测均采用可执行校验与可追溯开销统计。

- **评测协议与变量控制**：数据空间理解设置四档对照——无经验（C0）、同长度无关经验（C1）、含目标知识的相关经验（C2）及神谕明示（C3），以 `LG = C2 - C1` 度量净学习增益、以 `Gap` 度量相对神谕的闭合比例；数据空间变更设置 B0–B3 四档，主表采用智能体自主更新记忆的 B2 条件，分别记录变更后新规则正确率（New）、旧错复发率（Recur）、历史规则保持率（Retain）与前后同时正确率（Joint）。模型横向比较统一在 `FDABench2-Lite`（193 题、49 项测试）上固定 `Codex` 框架与结构化记忆（保存规则与可执行脚本），覆盖 13 款前沿模型；记忆机制（短会话日志、全量日志、结构化记忆、Mem0、Zep）与成本曲线在 `FDABench2-Full`（742 题）上固定参考模型 `GPT-5.6-Sol` 评测；另在 3 款模型上横向比较 `Codex`、`Pi`、`Hermes Agent`、`LangChain-DeepAgent`、`Spider-Agent` 与 `ReAct` 六套框架。
- **复现与防泄露控制**：主评测除 142 条隐藏排行榜测试题由维护者评分外，公开全部数据空间构建脚本、参考程序、知识单元标注与评测脚本；失败归因除主标注模型外，还引入 `Claude Opus 5.5` 交叉复核（35 例人工抽检一致率 33/35，变更错误跨模型一致率 77%）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表3：FDABench2-Lite（193 题、49 项测试）上 13 款前沿模型在统一 Codex 框架与结构化记忆下的主结果，按综合有经验准确率 Acc. w/ exp.（Acc@3、Use 与 New 的均值，0–1）降序排列；Tool@3 为第 3 次运行相对第 1 次的工具调用比例（越低越省），LG 为相对无关经验的净学习增益，Joint 为数据空间变更前后同时答对比例。

| 模型 | Acc@1 | Acc@3 | Tool@3 | Cold | Use | LG | New | Joint | Acc. w/ exp. |
|---|---|---|---|---|---|---|---|---|---|
| Grok-4.6 | 0.89 | 1.00 | 0.13 | 0.80 | 0.93 | 0.20 | 0.75 | 0.75 | 0.89 |
| DeepSeek-V4.1-Flash | 1.00 | 1.00 | 0.14 | 0.59 | 0.82 | 0.26 | 0.75 | 0.75 | 0.86 |
| GPT-6-Astra | 1.00 | 1.00 | 0.22 | 0.44 | 0.78 | 0.28 | 0.63 | 0.50 | 0.80 |
| GPT-6-Sol | 1.00 | 1.00 | 0.28 | 0.44 | 0.68 | 0.22 | 0.63 | 0.38 | 0.77 |
| DeepSeek-V4-Pro | 0.96 | 0.89 | 0.14 | 0.54 | 0.80 | 0.19 | 0.63 | 0.38 | 0.77 |
| Kimi-K3 | 0.74 | 0.93 | 0.21 | 0.44 | 0.76 | 0.26 | 0.63 | 0.50 | 0.77 |
| GPT-5.6-Sol | 0.96 | 0.96 | 0.25 | 0.43 | 0.65 | 0.22 | 0.63 | 0.38 | 0.75 |
| Gemini-3.1-Pro | 0.59 | 0.82 | 0.21 | 0.59 | 0.82 | 0.15 | 0.63 | 0.25 | 0.75 |
| GPT-6-Luna | 1.00 | 1.00 | 0.31 | 0.50 | 0.72 | 0.26 | 0.44 | 0.25 | 0.72 |
| HY4-Preview | 0.96 | 0.96 | 0.15 | 0.48 | 0.70 | 0.20 | 0.50 | 0.50 | 0.72 |
| GLM-5.3-Flash | 0.96 | 0.89 | 0.25 | 0.41 | 0.65 | 0.24 | 0.57 | 0.29 | 0.70 |
| Qwen-3.7-Max | 0.96 | 0.96 | 0.26 | 0.41 | 0.57 | -0.04 | 0.50 | 0.38 | 0.68 |
| GLM-5.3 | 0.96 | 0.82 | 0.30 | 0.54 | 0.67 | 0.17 | 0.50 | 0.38 | 0.66 |

核心发现显示“过程复用已趋成熟，而规则边界迁移仍是主要短板”：在完整集 `FDABench2-Full` 上复用过程可削减 81% 工具调用与 60% 成本，在 Lite 表 3 中几乎全部模型第 3 轮工具调用降至首次的 13%–31%。在数据空间理解上，13 款模型中有 12 款借助相关经验较无关经验提升 15–28 个百分点（`GPT-6-Astra` 净增益最高达 +0.28），唯独 `Qwen-3.7-Max` 出现 −0.04 负迁移。综合得分由 `Grok-4.6`（0.89）与 `DeepSeek-V4.1-Flash`（0.86，且单题求解仅 $0.013，约为 `GPT-6-Astra` $0.93 的 1/70）领跑。然而面对数据空间变更，除前两名 `Joint` 达 0.75 外，其余 11 款模型均不超过 0.50——错误分析表明约四分之三失败源自**范围错误（Scope Error / 过程幻觉）**与**已存知识未调用**，例如将 2025 年新阈值直接套回 2020 年历史审计报表。记忆消融（表 4）进一步揭示：结构化记忆在 `FDABench2-Full` 上把单题求解成本从 $1.14 降至 $0.49，但间隔 5–30 条无关查询后（表 5）其准确率从 0.74 跌至 0.55–0.59，抗干扰稳定性反不如 `Mem0`（0.74–0.77）。

[arXiv:2612.16865v1](https://arxiv.org/html/2612.16865v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

FDABench2 精准刻画了数据智能体从单题求解走向长期空间学习时的“过程幻觉”瓶颈，但分级评测分工、单一主框架耦合与公共数据代理边界仍限制了外部推广。

- **边界与混杂**：13 款模型的横向主表仅跑在 193 题的 `FDABench2-Lite` 上且固定 `Codex` 单一框架与结构化记忆，而全量 742 题与 4 类记忆机制对比仅在 `GPT-5.6-Sol` 单个参考模型上展开，模型—框架—记忆三阶交互尚未完整覆盖；数据空间虽按真实企业反馈设计，但底层语料仍源自公开政府/行业数据快照，缺乏真实企业库中的细粒度权限隔离与并发写入冲突；此外 `FDABench2-Lite` 的 `Acc. w/ exp.` 已达 0.89（尤其 `Acc@3` 普遍 0.82–1.00），易掩盖变更联合正确率（`Joint` 多数 ≤0.50）与长序列干扰退化。
- **未覆盖缺口与下一步**：基准尚未覆盖多用户协同共享记忆池、跨数据空间迁移、写操作引发的数据变更回滚，以及含 142 条隐藏测试题的长期在线模型刷新；下一步控制应在 `FDABench2-Full` 上补齐多家族模型×多记忆机制交叉矩阵，并引入带时效元数据约束的记忆检索与自动版本失效评测。
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.16865v1](https://arxiv.org/html/2612.16865v1) · [GitHub](https://github.com/fdabench/FDABench2)
