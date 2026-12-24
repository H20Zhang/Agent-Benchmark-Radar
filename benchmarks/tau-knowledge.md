# τ-Knowledge：面向非结构化私有知识库与可发现工具的对话智能体基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-03-04` · [原始来源](https://arxiv.org/html/2603.04370v1)<br>
> **GPT-5.2 (High) + Terminal — pass^1 (non-gold): 25.52%** (非黄金检索最佳（pass^4=9.28%）)；**Claude-4.5-Opus (High) + Gold — pass^1 (Gold oracle): 39.69%** (黄金文档上限参考（pass^4=26.80%）)<br>
> <sub>表2与表10，τ-Banking 全部 97 项任务（698 篇非结构化文档、51 个可发现工具，4 次试验，GPT-5.2 low 用户模拟器，确定性终端数据库状态判分）。<em>单一合成金融客服域（97 题）且固定 GPT-5.2 low 为用户模拟器；即使提供黄金文档上限仍不足 40%，说明跨文档政策推理远未解决。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](tau-knowledge.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/tau-knowledge.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🔭 前沿 (Frontier) · `2026-03-04` |
| **核心考察** | Sierra 与普林斯顿提出的 τ-bench 2026 演进版（τ-Banking 金融客服域，97 项任务、698 篇非结构化知识文档与 51 个仅藏于文档中的可发现工具），联合评测检索、文档推理与多轮数据库状态更新。 |
| **评测维度** | `函数与 API 调用` · `业务规则与合规执行` · `多轮用户协同交互` · `企业业务流与 CRM` · `多步 API 组合编程` · `对话与长期历史` · `文档与语料库` · `数据库与表格` · `检索质量` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2603.04370v1) · [💻 代码](https://github.com/sierra-research/tau2-bench/tree/dev/tau3) · [📊 结构化结果 JSON](../data/results/tau-knowledge.json) · [📚 引用 90](https://www.semanticscholar.org/paper/be2f934cc7e60b4a5a4695fc338ddafe428d56a7) |
| **相关评测** | [τ²-Bench](tau2-bench.md) · [Context2Agent Bench](context2agent-bench.md) · [CRM-Agent-Bench](crm-agent-bench.md) · [τ-bench](tau-bench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/tau-knowledge-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/tau-knowledge-light.svg" />
  <img alt="τ-Knowledge 主轨道成绩对比图（pass^1 (%, Terminal)）" src="../assets/charts/tau-knowledge-light.svg" width="100%" />
</picture>

<sub>pass^1 (%, Terminal) · 20 条已记录结果 · 7 个骨干模型 · 已记录最佳：25.52%（Terminal Search (High) / GPT-5.2） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/tau-knowledge.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、结构化到非结构化知识库构造流水线、可发现工具机制、实验协议、表 1–13 及误差分析，并核验官方 Sierra tau3 分支 GitHub 仓库可访问；未复现实验。

[arXiv:2603.04370v1](https://arxiv.org/html/2603.04370v1) · [Official code (tau3 branch)](https://github.com/sierra-research/tau2-bench/tree/dev/tau3)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

τ-Knowledge（Sierra 与普林斯顿大学，τ-bench 与 τ²-bench 的 2026 演进版）将对话式工具代理评测从“工具签名与规则预先全部塞入系统提示”推进到“面向大规模非结构化私有知识库动态检索政策、发现隐藏工具并完成多轮合规改库”。

- **τ-Banking 金融域与可发现工具（Discoverable Tools）**：新构建的 τ-Banking 领域通过“结构化约束库 → 非结构化自然语言文档 → 人工双审任务”五阶段流水线生成 698 篇互联文档（194,562 tokens，涵盖 21 类金融产品与 71 个主题）与 97 项客服任务（每题平均依赖 18.6 篇黄金文档与 9.52 次工具调用，最高 33 次）。除 14 个常驻工具外，另有 51 个关键改库工具仅以函数签名形式隐含在知识文档中，代理必须先检索到文档再通过 `call_discoverable_tool(name, kwargs)` 扩展动作空间，使知识获取失败直接体现为终端数据库状态差异。
- **检索机制无关与流式状态条件用户模拟**：框架同时兼容稠密向量检索（`text-embedding-3-large`、`Qwen3-embedding-8B`）、稀疏检索（BM25）、沙箱终端文件系统探索（Unix `grep`/`find`/`cat`）以及全量长上下文与“黄金检索器（Gold）”上限对照。用户模拟器采用流式条件规则（根据代理动作动态揭示后续信息，避免提前泄题）驱动多轮交互，并完全按终端数据库状态确定性判分。
- **相比既有基准的演化**：相比将检索与工具调用割裂评测的 BEIR/BRIGHT 或把完整工具与政策预先注入上下文的 τ-bench / τ²-bench，τ-Knowledge 首次在部分可观测 Dec-POMDP 多轮对话中将文档检索、工具发现、跨文档政策推理与重复可靠性（`pass^1`–`pass^4`）绑在同一确定性状态奖励之下。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

主实验在统一流式用户模拟器（固定为 `GPT-5.2 low reasoning`）下对比 6 组前沿模型配置（`GPT-5.2 High/None`、`Claude-4.5-Opus High`、`Claude-4.5-Sonnet High`、`Gemini-3-Pro High`、`Gemini-3-Flash High`，另在表 12 附旧代 GPT-4.1 与 GPT-4o 对照）与 5 种知识访问配置（Gold、text-emb-3-large、Qwen3-emb-8b、BM25、Terminal，表 6 另测 No Knowledge 与全库 200K Long Context）。

- **检索参数与上下文截断控制**：稠密/稀疏检索统一通过 `KB_search` 返回 top-10 文档（表 3–5 消融证实重排器、额外 grep 或调大 `k` 对 `pass^1` 均无显著提升）；终端模式将 698 篇文档导出为沙箱文件由单 shell 工具自由探索；若超上下文窗则驱逐最早 25% 检索输出（仅在 GPT-5.2 High 约 1–3% 运行中触发）。
- **可靠性指标与统计检验**：每项任务运行 4 次独立试验报告 `pass^1` 至 `pass^4`（要求全部 `k` 次均达成精确终端库状态），并辅以成对自助显著性检验（表 7–9）、文档召回率、单任务费用与墙钟时长分析（表 10–11）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

表2与表10：τ-Banking 全部 97 项任务（每任务 4 次独立试验，GPT-5.2 low 用户模拟器，确定性终端数据库状态判分）在五种知识访问模式下的 pass^1（%），含 Terminal 自由终端搜索与 Gold 黄金文档上限。

| 系统 / 模型 | Terminal pass^1（%） | Qwen3-emb-8b pass^1（%） | BM25 pass^1（%） | Gold 上限 pass^1（%） |
|---|---|---|---|---|
| GPT-5.2 (High) | 25.52 | 24.74 | 24.48 | 32.73 |
| Claude-4.5-Opus (High) | 24.74 | 19.59 | 17.78 | 39.69 |
| Claude-4.5-Sonnet (High) | 22.42 | 17.78 | 16.75 | 33.76 |
| Gemini-3-Flash (High) | 20.62 | 18.56 | 18.56 | 36.34 |
| Gemini-3-Pro (High) | 15.72 | 12.89 | 13.66 | 33.25 |
| GPT-5.2 (None) | 11.60 | 12.37 | 9.54 | 15.72 |

来源：[Table 2; Tables 6, 10, 11, and 12](https://arxiv.org/html/2603.04370v1)。

- **结果支持的核心结论**：τ-Knowledge 保持纯前沿级高难度：所有非黄金检索配置下，最高 `pass^1` 仅为 **25.52%**（`GPT-5.2 High + Terminal`），次席 `Claude-4.5-Opus High + Terminal` 为 24.74%，无知识基线则暴跌至 0.77%–2.32%，而将全部 200K 文档直接塞入系统提示的 Long Context 仅得 8.76%–11.86%（表 6）。可靠性随重复次数断崖衰减：最高 `pass^4` 仅 13.40%（GPT-5.2 High + Qwen3-emb-8b，表 10）。即便通过 Gold 模式彻底消除检索瓶颈，最强模型 `Claude-4.5-Opus High` 也仅达 39.69% `pass^1`（26.80% `pass^4`），证明跨文档复杂金融政策推理与长程改库状态维护同样是核心瓶颈。
- **检索范式与时延代价分化**：整体上自由终端搜索（平均 19.20%）显著优于稠密/稀疏检索（16.88%–17.11%，`p ≤ 0.013`），但增益高度依赖高推理能力（无推理 GPT-5.2 与旧代 GPT-4o 反而受损）。效率差异同样悬殊（表 11）：Terminal 模式下 GPT-5.2 High 单任务耗时达 1,567.8 秒（中位轮次 187.3 秒），而相近分数的 Claude-4.5-Opus High 仅需 177.1 秒（中位轮次 21.1 秒），但费用更高（$4.36 vs. $2.15/题）。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

当前分数衡量的是单一合成金融客服域（97 题）下结合检索与可发现工具的对话执行能力，不能直接代表跨行业多系统知识库或真实高噪声客服工单分布。

- **边界与混杂因素**：第一，仅覆盖单一 τ-Banking 域且任务数为 97 题，单题变动超过 1 个百分点；第二，知识库文本由 LLM 从结构化变量扩展生成，虽经人工精修与双审，仍可能保留生成式文档结构规律；第三，全部评测固定使用 `GPT-5.2 low` 充当用户模拟器，存在模拟器风格偏移与同家族交互亲和的潜在混杂；第四，长对话中简单驱逐最早 25% 检索输出的策略可能影响高搜索频次模型的记忆留存。
- **未覆盖缺口与下一步控制**：后续应扩展至医疗、IT 运维与法务等更多非结构化文档垂直域，交叉更换多家族用户模拟器验证排序稳健性，并在统一端到端时延与调用预算下对比 2026 下半年新一代推理模型与混合检索架构。
<!-- EVIDENCE:limitations:END -->
