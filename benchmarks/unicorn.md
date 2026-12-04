# UniCoRn

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-11-25` · [原始来源](https://arxiv.org/html/2611.35302v1)<br>
> **Comp-H (τ=0.2, 74.6% comp.) — Integration Mean Judge: 0.63** (论文联合训练硬压缩最优（Evi.Recall 68.9%，N@5 79.3）)；**Semantic HL (τ=0.1, 77.3% comp.) — Integration Mean Judge: 0.57** (公开基线最优（OpenProvence 0.56 紧随）)<br>
> <sub>表18：UniCoRn 集成测试（17 数据集、10 领域、5 语言、12,775 查询，固定 top-50 候选池重排取 top-5，目标压缩率约 75%；读者 Qwen3.5-9B、裁判 Qwen3.5-35B-A3B）的跨数据集均值 Judge 准确率（0–1）。<em>固定比率软压缩方法（Comp-S、OSCAR）压缩率固定在约 93.6% 无法调至 75%；无内部重排打分的基线统一借用 BGE-M3 重排。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](unicorn.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/unicorn.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-11-25` |
| **核心考察** | 通过单元测试、17 数据集固定池集成测试与动态搜索代理系统测试三层架构，联合评测 RAG 上下文压缩、重排–剪枝一致性与关键证据保留率。 |
| **评测维度** | `相关性与召回` · `迭代式搜索` · `可靠性与鲁棒性` · `文档与语料库` · `多源与异构数据` · `回答质量` · `检索质量` · `效率与成本` · `确定性指标` · `LLM Judge` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.35302v1) · [💻 代码](https://github.com/byunsj/unicorn-benchmark) · [📊 结构化结果 JSON](../data/results/unicorn.json) · [📚 引用 0](https://www.semanticscholar.org/paper/76ef5a64d5674151657a1af6722058bec37bcbf7) |
| **相关评测** | [Agent Retrieval Bench](agent-retrieval-bench.md) · [MExAS](mexas.md) · [EnterpriseRAG-Bench](enterpriserag-bench.md) · [MERRIN](merrin.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/unicorn-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/unicorn-light.svg" />
  <img alt="UniCoRn 主轨道成绩对比图（Mean Judge (0–1)）" src="../assets/charts/unicorn-light.svg" width="100%" />
</picture>

<sub>Mean Judge (0–1) · 23 条已记录结果 · 2 个骨干模型 · 已记录最佳：0.63（Comp-H (t=0.2) / Qwen3.5-9B） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/unicorn.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文三层评测架构（表 1–3）、重排–压缩对齐指标（表 11）、Unit/Integration/System 主结果（表 4–6、表 15、表 18–19）及 Limitations 章节，并核对官方 GitHub 仓库；未复现实验。

[arXiv:2611.35302v1](https://arxiv.org/html/2611.35302v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

UniCoRn 将**上下文压缩与重排的联合行为**确立为 RAG 评测对象，用三层测试架构把单文档剪枝失效、固定检索池泛化与动态多轮代理误差放大串成统一诊断链。

- **测量对象与构造**：（1）**Unit Test（100 题，无检索）**隔离 10 类机制性压缩失效（多跳长文、数值表格、分散证据、对抗干扰、跨语言等）；（2）**Integration Test（12,775 题，固定 top-50 候选池）**覆盖 17 个数据集、10 个领域、5 种语言（英/法/日/韩/德）并配 30,368 个黄金文档对的证据片段标注；（3）**System Test（1,076 题，动态检索）**在 BrowseComp-Plus 与 OfficeQA 的闭环搜索代理中考察压缩输出反作用于后续查询时的鲁棒性。
- **相比既有基准**：BEIR 与 BRIGHT 只测排序不测剪枝，既有上下文压缩论文往往只在干净单跳 QA 上报端到端精度。UniCoRn 新增三项**重排–压缩对齐指标**（表 11：Top-1 文档被清空率 M1、重排与保留长度的 Spearman 对齐 M2、Top-1 被清空导致的下游掉点 M3）以及黄金证据片段召回率（Evi.Recall），并同步训练匹配底座的硬压缩模型 `Comp-H` 与软压缩模型 `Comp-S` 以直面两种范式对照。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

三层测试均固定读者模型、裁判模型与候选池，并在接近 75%（表 18）与 93.6%（表 19）两档匹配压缩率下横向比较 11 个公开基线与 2 个自研对照模型。

- **评测协议与控制**：Unit 与 Integration 层统一使用 Qwen3.5-9B（温度 0、256 token 输出上限）作生成读者，Qwen3.5-35B-A3B（温度 0，yes/no 概率）作裁判（表 16 验证了与 GLM-5.2 裁判的高相关性）；System 层使用 `gpt-oss-120B`（medium 推理、10,000 token 上限）。
- **比较边界**：无内置文档级重排打分的基线（Semantic HL、Sentinel、RECOMP、LLMLingua-2、Comp-S、OSCAR）统一借用 BGE-M3 重排；固定倍率软压缩器（Comp-S、OSCAR）压缩率锁定在约 93.6%，无法调至 75% 档位，因此不能在表 18 中与 75% 硬压缩方法作等压缩率直比（需对照表 19 的 ~93.6% 匹配表）。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表18：UniCoRn 集成测试 17 个数据集（10 领域、5 语言、12,775 查询），固定 top-50 候选池重排取 top-5，读者为 Qwen3.5-9B（温度 0），裁判为 Qwen3.5-35B-A3B；各模型取最接近 75% 压缩率的配置（软压缩 Comp-S/OSCAR 固定 93.6%），报告压缩率 Ratio (%)、Judge 准确率 (0–1)、证据召回 Evi.Recall (%) 与重排 N@5 (%)。

| 方法 | 类型 | Ratio (%) | Judge (0–1) | Evi.Recall (%) | N@5 (%) |
|---|---|---|---|---|---|
| Comp-H (t=0.2) | 硬压缩 | 74.6 | 0.63 | 68.9 | 79.3 |
| Semantic HL (t=0.1) | 硬压缩 | 77.3 | 0.57 | 57.2 | 73.0 |
| OpenProvence (t=0.2) | 硬压缩 | 74.4 | 0.56 | 57.0 | 73.3 |
| DSLR-Zerank (t=0.5) | 硬压缩 | 75.1 | 0.51 | 46.4 | 70.2 |
| Provence (t=0.1) | 硬压缩 | 73.6 | 0.51 | 43.8 | 64.7 |
| Sentinel (t=0.1) | 硬压缩 | 77.2 | 0.46 | 40.2 | 73.0 |
| RECOMP (t=0.6) | 硬压缩 | 70.0 | 0.42 | 35.5 | 73.0 |
| XProvence (t=0.3) | 硬压缩 | 77.4 | 0.37 | 27.6 | 65.0 |
| Comp-S (fixed) | 软压缩 | 93.6 | 0.36 | — | 73.0 |
| OSCAR (fixed) | 软压缩 | 93.6 | 0.27 | — | 73.0 |
| LLMLingua-2 (t=0.2) | Token级 | 76.8 | 0.25 | 1.8 | 73.0 |
| Keyword Snippet | 规则 | 80.5 | 0.23 | 16.9 | 52.1 |
| LongLLMLingua (t=0.1) | Token级 | 63.6 | 0.19 | 11.6 | 64.3 |

在 ~75% 匹配压缩率下，联合训练的硬压缩模型 Comp-H 以 0.63 Judge 准确率、68.9% 证据召回与 79.3 N@5 全面领先（且在表 6 动态 BrowseComp-Plus 系统测试中以 64.1% 大幅超过 Rerank-only 的 45.9%，同时将总 token 消耗降低 38.4%）；公开基线中 Semantic HL（0.57）与 OpenProvence（0.56）明显领先 token 级剪枝 LLMLingua-2（0.25，证据召回仅 1.8%）。

[arXiv:2611.35302v1](https://arxiv.org/html/2611.35302v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

UniCoRn 首次打通了压缩与重排从单元测试到闭环搜索代理的评测链条，但在语料来源、软压缩可诊断性与读者多样性上仍有边界。

- **边界与混杂**：大部分查询复用既有公开数据集（以英语与高资源语言为主），残留少量仅凭文本上下文不可答的噪声题（剔除后方法排序 Spearman ρ=0.993）；黄金片段证据召回仅能度量显式硬剪枝而无法直接评估隐向量软压缩；受算力限制，所有自训练模型均为单次运行结果且集成层仅固定单一读者（Qwen3.5-9B）。
- **未覆盖缺口与下一步**：尚未评测多模态原始视觉 token 压缩与更广语种长尾领域，也未检验压缩器在更强前沿闭源读者（如 GPT-6/Claude Opus 5）下的边际收益；下一步应在跨读者家族与多随机种子下绘制完整压缩率–精度帕累托曲线。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.35302v1](https://arxiv.org/html/2611.35302v1) · [Official repository](https://github.com/byunsj/unicorn-benchmark)
