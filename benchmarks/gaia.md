# GAIA：通用 AI 助手多工具协同与跨模态任务基石基准

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2023-11-21` · [原始来源](https://arxiv.org/html/2311.12983)<br>
> **Human annotators — Overall Accuracy: 92%** (人类参考（L1 93.9 / L2 91.8 / L3 87.3）)；**GPT-4 + plugins* — Overall Accuracy: 15%** (首发最佳系统（L1 30.3 / L2 9.7 / L3 0.0）)；**AutoGPT (GPT-4) — Level 1 Accuracy: 14.4%** (L2 0.4% / L3 0.0%)<br>
> <sub>原文表 4 与摘要，466 题（Level 1: 146、Level 2: 245、Level 3: 75）上的首发基线与人类标注者准精确匹配得分。<em>GPT-4 + plugins* 需人工选择插件且闭源接口不可精确复现；2026 年官方榜单已由多模型集成系统刷新至 94.35%，但与单模型受控评测不可直接混比。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](gaia.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-tool) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/gaia.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Tool-Use & Enterprise Workflows · 🏛️ 基石 (Foundation) · `2023-11-21` |
| **核心考察** | 用 466 道概念直观但需联网浏览、多模态文件解析、代码计算与多工具协同的真实问答任务评测通用 AI 助手，按 Level 1–3 难度以准精确匹配自动判分。 |
| **评测维度** | `函数与 API 调用` · `职场办公自动化` · `文档与语料库` · `网页与实时搜索` · `多模态与 GUI` · `多源与异构数据` · `回答质量` · `执行成功` · `效率与成本` · `确定性指标` · `人工评估` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2311.12983) · [📦 数据](https://huggingface.co/datasets/gaia-benchmark/GAIA) · [🏆 榜单](https://huggingface.co/spaces/gaia-benchmark/leaderboard) · [📊 结构化结果 JSON](../data/results/gaia.json) · [📚 引用 1,507](https://www.semanticscholar.org/paper/ab8169d6e4dfabfe7c30ebec1bb871bf3e1551cd) |
| **相关评测** | [AssistantBench](assistantbench.md) · [MCP-Bench](mcp-bench.md) · [MCP-Universe](mcp-universe.md) · [FrontierCowork](frontiercowork.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/gaia-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/gaia-light.svg" />
  <img alt="GAIA 主轨道成绩对比图（GAIA Test Accuracy (%)）" src="../assets/charts/gaia-light.svg" width="100%" />
</picture>

<sub>GAIA Test Accuracy (%) · 23 条已记录结果 · 8 个骨干模型 · 已记录最佳：94.35%（Keen AgenticOS V1.1 (DeepSeek/Kimi/Claude) / Multi-model ensemble） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/gaia.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文方法、三级问题设计原则、验证流程、表 1–4 与第 5–6 节局限性讨论，并直接拉取核验官方 HuggingFace GAIA 排行榜公开结果数据集（4,261 条 Test 记录与 96 条 Validation 记录）；未复现实验。

[arXiv:2311.12983](https://arxiv.org/html/2311.12983) · [Official HF GAIA Leaderboard (verified 2026-12-05)](https://huggingface.co/spaces/gaia-benchmark/leaderboard)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象改变在哪里

GAIA（General AI Assistants，Meta / Hugging Face / AutoGPT）确立了通用多工具智能体评测的现代基石：它反向挑战“只做人类专家难题”的评测惯性，转而测量智能体在**对人类直观简单、但需要跨网页浏览、多模态附件解析、代码计算与多步推理串联**的真实助手问题上的端到端可靠性。

- **三层级复杂度与双人交叉验证**：全集共 **466** 道原创真实问题（165 道公开 Validation + 301 道隐藏答案 Test），划分为 Level 1（146 题，至多 5 步、单工具即可解决）、Level 2（245 题，5–10 步多工具协同）与 Level 3（75 题，长程开放式搜索与跨文件推理）。623 道初稿经两位独立人类标注者盲验（1,246 次标注），剔除歧义题后保留 68% 有效题，人类平均准确率达 **92%**（L1 93.9%、L2 91.8%、L3 87.3%）。
- **唯一事实答案与快速自动判分**：每道题强制收敛为唯一数字、短字符串或逗号分隔列表，通过类型归一化后的准精确匹配（quasi-exact match）实现零 LLM 裁判成本的快速自动评分，规避开放生成主观偏差。
- **相比既有基准的演进意义**：相比复刻静态考试题的 MMLU/ToolQA 或依赖脆弱第三方 API 的 ToolBench，GAIA 首次把开放网页、PDF/Excel/图像/音频附件与代码执行统一进同一个端到端基准，并凭借隐藏测试榜成为 2024–2026 年深度研究与通用助手框架（Open Deep Research、Langfun、Alita、AWorld、Skywork 等）的事实演进标尺。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

官方评测通过 HuggingFace Spaces 隐藏测试榜托管 301 道 Test 题目的标准答案（L1 93、L2 159、L3 49），公开释放 165 道 Validation 题目及其参考答案与附件供开发调试。

- **严格拆分 Test 与 Validation 轨道**：官方 Validation 集答案公开，容易受检索缓存或过拟合影响（榜单中甚至出现无机构披露的 99.39% 匿名条目），因此本 Radar 严格以 301 题隐藏 Test 集为主轨道，将 Validation 集与 2023 原文表 4 基线分别隔离于独立辅助轨道。
- **系统级非受控工具协议**：GAIA 刻意不对工具栈、搜索引擎、多模型路由或步数/费用预算施加硬约束，要求系统按固定格式输出 `FINAL ANSWER`。因此排行榜分数衡量的是完整“模型 + 搜索/浏览工具 + 多智能体编排”系统的上限，而非单一基座模型的纯能力；例如 2025 年 12 月单模型 `Langfun Agent v4.0 (Gemini 3 Pro)` 达 78.07%，而 2026 年末破 94% 的前列条目均为跨家族多模型集成。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 选取的主要证据

官方 HuggingFace GAIA 2023 Test 榜单（301 道隐藏答案题：L1 93、L2 159、L3 49；准精确匹配，截至 2026-12-05 核验），附 2023 年首发人类与 GPT-4+plugins 历史基线对照。

| 系统 / 模型 | Test 总分 (%) | Level 1 (%) | Level 2 (%) | Level 3 (%) |
|---|---|---|---|---|
| Keen AgenticOS V1.1 (2026-11) | 94.35 | 97.85 | 93.71 | 89.80 |
| OmniSeek_Preview_v1.2 (2026-11) | 94.02 | 98.92 | 92.45 | 89.80 |
| Kun Agent v1.1 (2026-11) | 94.02 | 98.92 | 90.57 | 95.92 |
| Ops-Agentic-Search-2.0 (2026-09) | 93.69 | 98.92 | 93.08 | 85.71 |
| h2oGPTe Agent v1.6.44 (2025-11) | 83.72 | 91.40 | 85.53 | 63.27 |
| Langfun Agent v4.0 / Gemini 3 Pro (2025-12) | 78.07 | 86.02 | 75.47 | 71.43 |
| h2oGPTe Agent v1.6.27 / Claude 3.7 Sonnet (2025-03) | 74.75 | 86.02 | 74.84 | 53.06 |
| open Deep Research / o1 (2025-02) | 49.83 | 62.37 | 47.80 | 32.65 |
| Hugging Face Agents / GPT-4o (2024-06) | 33.22 | 49.46 | 28.30 | 18.37 |

来源：[gaia-benchmark/results_public (2023 Test split, verified 2026-12-05) & Paper Table 4](https://huggingface.co/spaces/gaia-benchmark/leaderboard)。

- **从 15% 到 94.35% 的三年跨越与饱和信号**：2023 年 11 月首发时，`GPT-4 + plugins*` 整体仅约 15%（L1 30.3%、L2 9.7%、L3 0.0%），`AutoGPT (GPT-4)` 在 L1 仅 14.4%、L2 仅 0.4%。至 2025 年，开源单模型与多智能体框架快速突破 75%–83%（`open Deep Research / o1` 49.83% → `h2oGPTe / Claude 3.7 Sonnet` 74.75% → `Langfun v4.0 / Gemini 3 Pro` 78.07% → `h2oGPTe v1.6.44` 83.72%）；到 2026 年 11 月，`Keen AgenticOS V1.1` 在隐藏 Test 集达到 **94.35%**（L1 97.85%、L2 93.71%、L3 89.80%），`OmniSeek_Preview_v1.2` 与 `Kun Agent v1.1` 并列 **94.02%**（后者 L3 达 95.92%），全面越过 92% 人类基线，标志着 GAIA 2023 已进入**饱和区间**。
- **单模型与多模型集成的显著落差**：截至 2026-12-05，破 93% 的头部系统无一例外采用多家族模型集成（如 Qwen + GPT + Claude + DeepSeek + Gemini 路由）与未完全开源的搜索编排栈；若限制为单骨干模型、透明推理路径与受控成本，真实能力仍明显低于榜单头名。
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 边界与下一坐标

GAIA 2023 隐藏测试榜现已迈过 94%，其分数能证明前沿多模型搜索助手已基本攻克 2023 年静态信息检索类多工具题，但不能代表可控单模型效率或有状态企业行动可靠性。

- **核心边界与混杂因素**：第一，**仅判最终答案、不验轨迹**——正如作者在第 6 节所指出，准精确匹配无法核验智能体是否通过合规检索还是记忆猜测得到答案，也未对单题耗时与美元成本设限；第二，**开放网页漂移与链接衰减**——2023 年撰写的联网题目随着网页改版、失效或答案被后续语料收录，出现显著时间漂移与数据污染风险；第三，**只读信息检索偏向**——几乎不含数据库写操作、权限治理、多轮用户协作或状态回滚。
- **未覆盖缺口与下一坐标**：GAIA 饱和后，通用助手评测需要引入受控预算/轨迹审计（如 HAL 成本帕累托框架）、动态更新防污染网页任务（AssistantBench / BrowseComp 系）以及带持久状态修改与业务合规约束的可执行工作环境（AppWorld、TheAgentCompany、MCP-Universe）。
<!-- EVIDENCE:limitations:END -->
