# AutoRAGBench

<!-- RELEASE-REFERENCE:START -->
> **发布时最佳结果（待核验）** · `基准记录日期：2026-11-19` · [原始来源](https://arxiv.org/abs/2611.25582v1)<br>
> <sub>尚未核验原始发布版本中可定位到模型、指标和协议的最佳成绩。不以最新榜单、单条基线或后续论文成绩代替；未知不代表零分或原作者未报告。</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](autoragbench.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-rag) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/autoragbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | RAG / Agentic Retrieval · 🔭 前沿 (Frontier) · `2026-11-19` |
| **核心考察** | 在单卡 H800、6 小时隔离容器预算下，评测编码代理能否无起始代码从零构建并迭代优化覆盖 9 项任务的端到端 RAG 系统。 |
| **评测维度** | `相关性与召回` · `推理密集检索` · `迭代式搜索` · `文档与语料库` · `代码与研究仓库` · `回答质量` · `执行成功` · `效率与成本` · `确定性指标` · `可执行验证` |
| **原始资源** | [📄 论文](https://arxiv.org/abs/2611.25582v1) · [💻 代码](https://github.com/ZhanGHanG9991/AutoRAGBench) · [📊 结构化结果 JSON](../data/results/autoragbench.json) · [📚 引用 0](https://www.semanticscholar.org/paper/22a71a2f2e96415912c975703f7cc12db2705c3b) |
| **相关评测** | [MC-Search](mc-search.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.md) · [Bright-Pro](bright-pro.md) · [MERRIN](merrin.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/autoragbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/autoragbench-light.svg" />
  <img alt="AutoRAGBench 主轨道成绩对比图（Avg Accuracy (×100)）" src="../assets/charts/autoragbench-light.svg" width="100%" />
</picture>

<sub>Avg Accuracy (×100) (%) · 13 条已记录结果 · 9 个骨干模型 · 已记录最佳：56.08%（Codex CLI / GPT-6.1 Sol） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/autoragbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读原文任务套件、隔离容器 6 小时开发协议、反作弊检查、实验设置与主表 II 结果，并核对官方仓库链接；未复现实验。

[arXiv:2611.25582v1](https://arxiv.org/html/2611.25582v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

AutoRAGBench 是首个面向**代理自主开发完整 RAG 系统**的评测基准：代理不再只执行固定检索流水线，而是在隔离容器内从零编写索引、查询改写、图遍历、重排与证据过滤代码，并依据开发集实验反馈持续迭代。

- **测量对象与构造**：整合 9 项覆盖四大类场景的 RAG 任务——开放域问答（NQ）、多跳文档问答（HotpotQA、MuSiQue、MH-RAG）、领域问答（PubMedQA、QASPER）、事实验证（FEVER）以及知识图谱问答（WebQSP、CWQ），采用各任务原生确定性指标（EM / F1 / Accuracy / Hits@1）并同时记录检索延迟与四阶段开发轨迹活动（Preparation / Implementation / Experimentation / Analysis）。
- **相比既有基准**：相比传统评测静态检索器或固定代理工作流的基准（如 BEIR、KILT、BrowseComp），AutoRAGBench 把“RAG 工程系统设计、实验迭代与增益保持”本身变为可执行评测对象，且引入跨 5 个留出回答模型的秩稳定性评估。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

所有代理共享相同容器、单卡算力、时间上限与测试集隔离规则，但不同模型分别运行在其推荐的编码代理脚手架（Codex CLI / Claude Code / DeepSeek Harness / OpenCode）下。

- **评测协议与控制**：每次运行在干净隔离容器中启动，禁止跨运行持久记忆；代理仅获得语料库与训练集（测试集留在容器外部），预算固定为单张 H800 GPU 与 6 小时，且设有反作弊检查确保仅使用给定语料进行索引与检索。提交系统冻结后，在 5 个留出回答模型上统一计算平均准确率（×100）。
- **脚手架与对照边界**：OpenAI 模型搭配 Codex CLI、DeepSeek 搭配 DeepSeek Harness、GLM 与 Qwen 搭配 Claude Code、Gemini 搭配 OpenCode；因此主表分数反映“脚手架 + 主干模型”联合配置，且 `Human-SOTA (composite)` 属于文献组合参考线（44.43），在结构化主轨道中与自主代理系统分开标注。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

表II：AutoRAGBench 全部 9 项 RAG 系统自主开发任务（每题隔离容器、单张 H800 GPU、6 小时上限、无起始代码），提交的 RAG 系统在 5 个留出回答模型上评估并取 9 项主指标 ×100 的均值（Avg）。

| 代理配置 / 基线 | Avg | NQ | HotpotQA | MuSiQue | WebQSP |
|---|---|---|---|---|---|
| Codex CLI · GPT-6.1 Sol | 56.08 | 38.60 | 65.47 | 32.91 | 78.92 |
| Codex CLI · GPT-6 Sol | 54.10 | 38.86 | 57.68 | 27.99 | 74.78 |
| Codex CLI · GPT-5.6 Sol | 51.21 | 38.62 | 52.41 | 26.87 | 75.86 |
| Claude Code · GLM-5.3 | 50.50 | 39.20 | 50.95 | 25.05 | 73.44 |
| Claude Code · GLM-5.3-Flash | 49.71 | 38.32 | 55.17 | 22.34 | 74.20 |
| DeepSeek Harness · DeepSeek V4.1 Flash | 49.41 | 38.90 | 51.65 | 21.48 | 70.42 |
| OpenCode · Gemini 3.8 Flash | 48.32 | 32.98 | 47.16 | 27.47 | 70.10 |
| Reference RAG (Hybrid + Rerank) | 46.42 | 37.74 | 52.46 | 23.93 | 57.30 |
| Claude Code · Qwen3.8 Flash | 45.95 | 36.50 | 49.54 | 19.11 | 63.80 |
| Codex CLI · GPT-5.6 Luna | 45.61 | 32.96 | 47.12 | 22.31 | 61.12 |
| Human-SOTA (composite) | 44.43 | 34.18 | 41.05 | 22.64 | 54.18 |
| Naive BM25 RAG | 36.66 | 24.86 | 35.79 | 15.37 | 30.64 |
| Closed-book | 25.30 | 13.36 | 21.98 | 8.55 | 24.82 |

全部 9 个受测自主代理均超越 Naive BM25 RAG（36.66）与组合 Human-SOTA 参考线（44.43），其中 7 个超越混合检索+重排参考系统（46.42）；最佳配置 `Codex CLI · GPT-6.1 Sol` 达到 56.08（在 9 项任务中 7 项第一），但多跳推理任务如 MuSiQue 最高仍仅 32.91，显示复杂多跳检索工程仍有显著提升空间。

[arXiv:2611.25582v1](https://arxiv.org/html/2611.25582v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

脚手架–模型绑定、公开经典语料复用与单机文本检索边界限制了当前分数的外推范围。

- **边界与混杂**：不同模型运行在各自偏好的代理脚手架上（Codex CLI / Claude Code / DeepSeek Harness / OpenCode），难以完全分离底层模型能力与脚手架设计；9 项子任务均源自公开英文文本/知识图谱 QA 数据集，代理可能借助预训练先验熟悉数据结构，且尚未覆盖多模态或实时动态语料。
- **未覆盖缺口与下一步**：后续控制应在完全相同的开源代理脚手架下交叉评测不同主干模型，在统一 API 费用与检索延迟约束下比较系统帕累托前沿，并扩展至未公开测试语料与多模态 RAG 系统开发。
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.25582v1](https://arxiv.org/html/2611.25582v1) · [Official repository](https://github.com/ZhanGHanG9991/AutoRAGBench)
