# recall-eval

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **发布时最佳结果（历史参考）** · `首版：2026-12-03（基线更新 2026-12-10）` · [原始来源](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/README.md)<br>
> **BM25 + Qwen3-Reranker-0.6B — Mean MRR (6 sets): 0.528** (六集均值最高（bge-reranker-v2-m3 0.524，BM25 0.381）)；**BM25 + gte-reranker-modernbert-base — funes-memory MRR: 0.398** (核心 240 题真实代理日志最高（140/240 found@8）)<br>
> <sub>官方 README 6 集合 MRR 基线表（676 题、3,642 段真实编程会话，pool=30、top-8 命中，commit dde3127663）。<em>题集伴随 funes 调优编写（对 funes 非盲测），当前基线仅含词法+重排且不含多消息综合或下游代码执行。</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
**中文** · [English](recall-eval.en.md) &nbsp;|&nbsp; [🏠 主页](../README.zh-CN.md#registry-memory) · [📚 完整库](../library/README.md) · [🧭 维度速查](../library/by-facet.md) · [📊 结构化结果 JSON](../data/results/recall-eval.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| 基准速览 | 信息 |
| --- | --- |
| **领域与演进阶段** | Agent Memory · 🔭 前沿 (Frontier) · `2026-12-03` |
| **核心考察** | HuggingFace 开源的多语种编程代理会话轨迹记忆检索基准（6 集合共 676 题、3,642 段真实 Claude Code/Codex/pi/Cursor/Gemini CLI 会话、35 万余条消息），以确定性前 8 命中位置与 MRR 评测检索与重排基线。 |
| **评测维度** | `长期召回` · `代码与研究仓库` · `离线执行轨迹` · `检索质量` · `效率与成本` · `确定性指标` |
| **原始资源** | [📄 论文](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/README.md) · [💻 代码](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/baseline.py) · [📦 数据](https://huggingface.co/datasets/huggingface/recall-eval) · [📊 结构化结果 JSON](../data/results/recall-eval.json) |
| **相关评测** | [LifeTrail](lifetrail.md) · [The Compaction Cliff](compaction-cliff.md) · [HEAMS](heams.md) · [ImplicitMemBench](implicitmembench.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/recall-eval-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/recall-eval-light.svg" />
  <img alt="recall-eval 主轨道成绩对比图（Mean MRR (6 sets)）" src="../assets/charts/recall-eval-light.svg" width="100%" />
</picture>

<sub>Mean MRR (6 sets) · 20 条已记录结果 · 已记录最佳：0.538（BM25 + bge-small-en-v1.5 (RRF) + bge-reranker-v2-m3 / bge-small-en-v1.5 + bge-reranker-v2-m3） · [模型 × 基准矩阵](../matrix/model-x-benchmark.zh-CN.md) · [方法覆盖度](../matrix/method-adoption.zh-CN.md) · [原始 JSON](../data/results/recall-eval.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## 阅读范围

已阅读固定提交版本 dde312766314aa0e9b52a0066cad8b7bb8a21533 的官方数据集说明、评测协议、6 集合统计、BM25 与五款重排器 MRR/found@8 基线表、pool=30/50 消融与溯源局限声明，并核验官方 HuggingFace 仓库与 baseline.py 在线可访问；未独立复现实验。

[Official README (dde312766314aa0e9b52a0066cad8b7bb8a21533)](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/README.md) · [baseline.py (dde312766314aa0e9b52a0066cad8b7bb8a21533)](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/baseline.py)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## 测量对象与构造方法

recall-eval 由 HuggingFace 发布（随开源编程代理记忆工具 `funes` 推出），以**真实多语言编程代理会话轨迹（Coding-Agent Session Traces）上的跨会话历史记忆检索定位精度**为测量对象，填补了传统对话记忆基准脱离工程工具调用与代码调试日志的空白。

- **真实跨代理多语种轨迹底库**：基准直接打包 6 个真实开发与编程对话集合（以 HuggingFace Hub Parquet 格式存储，共 **676 道问题、3,642 段真实会话、350,569 条消息**）：`funes-memory`（240 道英文题，139 段真实开发 `funes` 的 Claude Code、Codex 与 pi 会话，38,703 条消息，时间跨度 2026-06-19 至 2026-10-14）、`sharegpt`（100 道英文与同义 100 道中文题，2,000 段编程对话，6,738 条消息）、`swe-chat` 中文（100 题，635 段含 527 段 Claude Code/OpenCode/Cursor/Codex 与 108 段 pi-web 会话，104,646 条消息）、`swe-chat` 葡萄牙语（36 题，153 段 Claude Code/Gemini CLI 会话，39,414 条消息）以及 `thomasmustier-pi-sessions`（100 道英文题，单开发者 16 个项目 715 段 pi 会话，161,068 条消息）。每道题精确标注了能回答该问题的历史消息在原始 Parquet 轨迹中的位置索引，支持任意记忆工具摄入后作确定性位置命中评分。
- **相比既有基准**：相比面向通用日常聊天的 [LoCoMo](locomo.md) 与 [LongMemEval](longmemeval.md)、面向人工合成记忆条目的 [Agent Memory Bakeoff](agent-memory-bakeoff.md) 或评估软件工程端到端记忆卫生的 [DreamBench-SWE](dreambench-swe.md)，recall-eval 聚焦**高噪声、超长真实编程代理终端/工具轨迹（单集合高达 16 万条消息）**下的精确消息级跨语种检索，且完全免除 LLM 裁判主观方差。
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## 协议与公平比较

recall-eval 提供一行可复现的 `uv run baseline.py` 官方评测脚本与标准 Parquet 轨迹接口，在完全确定性的位置命中口径下比较纯词法检索与两阶段交叉编码重排。

- **确定性位置计分协议**：记忆工具先全量摄入某一集合的会话轨迹，再逐题查询并最多返回前 8 条命中（hits）；若返回的前 8 条命中中出现标注的金标答案消息位置即计命中（`found@8`），同时报告 `hit@1`、`hit@5`、`MRR`（平均倒数排名）与中位返回字符长度（`reply chars p50`）。官方 2026-12-10 提交还专门改写了 10 道直接引用金标原句的泄漏题并刷新全部基线分数。
- **公开多语种重排对照与池宽消融**：官方在 BM25 初筛前 30 条（`--pool 30`）基础上横向比较 6 种开源配置：纯 `BM25` 以及 5 款交叉编码重排器（`cross-encoder/ms-marco-MiniLM-L6-v2`、`Alibaba-NLP/gte-reranker-modernbert-base`、`BAAI/bge-reranker-base`、`BAAI/bge-reranker-v2-m3` 与 `Qwen/Qwen3-Reranker-0.6B`），并补充 `--pool 50` 消融以分离初筛召回上限（如 `funes-memory` 金标落在 BM25 前 30 仅 161/240、前 50 升至 175/240）与重排排序能力。
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## 主要证据

官方文档 Other rerankers MRR 表（commit dde312766314aa0e9b52a0066cad8b7bb8a21533）：跨 6 个真实编程代理与代码对话集合（共 676 题、3,642 段会话、350,569 条消息，涵盖英/中/葡三语），在 BM25 召回池 30 条、前 8 条命中（found@8）口径下报告 BM25 及 5 款交叉编码重排器的各集合 MRR 与六集合均值 MRR。

| 检索方法 (pool=30, top-8) | funes-memory | sharegpt EN | sharegpt ZH | swe-chat ZH | swe-chat PT | pi-sessions | 六集均值 MRR |
|---|---|---|---|---|---|---|---|
| BM25 + Qwen3-Reranker-0.6B | 0.318 | 0.694 | 0.670 | 0.424 | 0.662 | 0.400 | 0.528 |
| BM25 + bge-reranker-v2-m3 | 0.391 | 0.624 | 0.626 | 0.440 | 0.575 | 0.491 | 0.524 |
| BM25 + gte-reranker-modernbert-base | 0.398 | 0.672 | 0.531 | 0.337 | 0.573 | 0.424 | 0.489 |
| BM25 + bge-reranker-base | 0.348 | 0.614 | 0.590 | 0.393 | 0.513 | 0.475 | 0.489 |
| BM25 + ms-marco-MiniLM-L6-v2 | 0.355 | 0.665 | 0.404 | 0.253 | 0.454 | 0.433 | 0.427 |
| BM25 | 0.261 | 0.513 | 0.403 | 0.299 | 0.444 | 0.369 | 0.381 |

在 6 个真实编程轨迹集合上，两阶段重排全面超越纯 `BM25`（均值 MRR **0.381**）：`BM25 + Qwen3-Reranker-0.6B` 以 **0.528** 均值 MRR 居首（领跑 `sharegpt EN` 0.694、`sharegpt ZH` 0.670 与 `swe-chat PT` 0.662），`BM25 + bge-reranker-v2-m3` 以 **0.524** 紧随其后并在高噪声真实代理轨迹上表现最稳健（领跑 `swe-chat ZH` 0.440 与 `pi-sessions` 0.491，且 `found@8` 在 6 集合累计达 510/676）；在核心 240 题英文代理开发日志 `funes-memory` 上，`gte-reranker-modernbert-base` 以 **0.398** 拔得头筹，而仅面向英文的 `ms-marco-MiniLM-L6-v2` 在 `swe-chat ZH` 上跌至 0.253（反低于 BM25 的 0.299）。同时，`funes-memory`（BM25 前 30 仅涵盖 161/240 金标、最优重排 `found@8` 仅 140/240）与 `pi-sessions`（74/100）明显难于编程聊天 `sharegpt`（96–97/100），暴露出真实工具调用日志中词法召回上限仍是核心瓶颈（扩至 `pool=50` 后 `bge-reranker-v2-m3` 在 `funes-memory` 升至 MRR 0.404 / found@8 148）。

[Official README (dde312766314aa0e9b52a0066cad8b7bb8a21533)](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/README.md)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## 限制与下一步控制

recall-eval 以开源 Apache-2.0 协议与零裁判确定性定位补齐了真实多语种编程代理轨迹检索评测，但其与作者工具的同源开发偏置、仅测前 8 条检索定位及缺少语义/代理记忆系统基线构成了明确边界。

- **边界与混杂**：官方数据卡在 Provenance 节坦诚披露，题集最初是为调优和测试 `funes` 的召回而编写，因此 `funes` 自身在该基准上的分数不构成盲测；全部已公布基线仅覆盖 BM25 与 5 款交叉编码重排器（且均受限于 BM25 前 30/50 词法初筛上限），尚未纳入稠密向量检索、分层摘要记忆（Mem0/Letta/Hindsight）或代码知识图谱对照；部分子集样本量偏小（如 `swe-chat PT` 仅 36 题），且未附同行评审学术论文或人工标注一致率报告。
- **未覆盖缺口与下一步**：当前协议仅评估“能否在前 8 条命中里找回包含答案的原始消息”，不测量多消息跨会话综合推理、过时代码方案冲突消解或检索结果注入编程代理后的端到端修补成功率；下一步控制应把盲测新项目开发轨迹纳入隐藏切分，并补充稠密/混合检索与主流代理记忆系统（Mem0、Letta、Hindsight 等）的统一检索与端到端对照评测。
<!-- EVIDENCE:limitations:END -->

[HuggingFace Dataset](https://huggingface.co/datasets/huggingface/recall-eval) · [Pinned README](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/README.md)
