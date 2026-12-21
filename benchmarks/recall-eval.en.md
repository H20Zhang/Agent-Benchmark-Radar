# recall-eval

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-03 (baselines updated 2026-12-10)` · [Original source](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/README.md)<br>
> **BM25 + Qwen3-Reranker-0.6B — Mean MRR (6 sets): 0.528** (highest 6-set mean MRR (bge-reranker-v2-m3 0.524, BM25 0.381)); **BM25 + gte-reranker-modernbert-base — funes-memory MRR: 0.398** (best on core 240-Q agent traces (140/240 found@8))<br>
> <sub>Official README 6-set MRR table (676 questions across 3,642 real coding sessions, pool=30, top-8 hits, commit dde3127663). <em>Authored while tuning funes (non-blind for funes); current baselines cover lexical+rerank only without synthesis or execution.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](recall-eval.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/recall-eval.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-03` |
| **Core Focus** | HuggingFace Apache-2.0 multilingual coding-agent session memory retrieval benchmark (676 questions across 3,642 real Claude Code, Codex, pi, Cursor, OpenCode, and Gemini CLI traces; 350,569 messages) scored deterministically via top-8 message hit and MRR. |
| **Evaluation Facets** | `Long-term recall` · `Code and research workspaces` · `Offline execution traces` · `Retrieval quality` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/README.md) · [💻 Code](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/baseline.py) · [📦 Data](https://huggingface.co/datasets/huggingface/recall-eval) · [📊 Results JSON](../data/results/recall-eval.json) |
| **Related Benchmarks** | [LifeTrail](lifetrail.en.md) · [The Compaction Cliff](compaction-cliff.en.md) · [HEAMS](heams.en.md) · [ImplicitMemBench](implicitmembench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/recall-eval-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/recall-eval-light.svg" />
  <img alt="recall-eval primary-track score comparison chart (Mean MRR (6 sets))" src="../assets/charts/recall-eval-light.svg" width="100%" />
</picture>

<sub>Mean MRR (6 sets) · 20 recorded entries · Best recorded: 0.538 (BM25 + bge-small-en-v1.5 (RRF) + bge-reranker-v2-m3 / bge-small-en-v1.5 + bge-reranker-v2-m3) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/recall-eval.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Reviewed the pinned commit dde312766314aa0e9b52a0066cad8b7bb8a21533 official dataset card, evaluation protocol, 6-set statistics, BM25 and 5-reranker MRR/found@8 tables, pool=30/50 ablation, and provenance/limitations disclosure, and verified the HuggingFace dataset and baseline.py are accessible online. No independent experiment reproduction.

[Official README (dde312766314aa0e9b52a0066cad8b7bb8a21533)](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/README.md) · [baseline.py (dde312766314aa0e9b52a0066cad8b7bb8a21533)](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/baseline.py)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

Released by HuggingFace alongside the open-source coding-agent memory tool `funes`, **recall-eval** measures **cross-session message-level memory retrieval over real multilingual coding-agent traces**, moving past synthetic chat logs to messy engineering transcripts filled with tool calls and debugging steps.

- **Real multi-agent, multilingual trace corpus:** The Apache-2.0 benchmark packages 6 real coding-session sets in Hub Parquet format totaling **676 questions, 3,642 sessions, and 350,569 messages**: `funes-memory` (240 English questions across 139 real Claude Code, Codex, and pi sessions developing `funes`, 38,703 messages from June–October 2026), `sharegpt` (100 parallel English + 100 Chinese questions over 2,000 programming chats, 6,738 messages), `swe-chat` Chinese (100 questions across 635 Claude Code, OpenCode, Cursor, Codex, and pi-web sessions, 104,646 messages), `swe-chat` Portuguese (36 questions across 153 Claude Code and Gemini CLI sessions, 39,414 messages), and `thomasmustier-pi-sessions` (100 English questions across 715 pi sessions on 16 projects, 161,068 messages). Each question maps to exact answering message positions inside the Parquet traces so any memory tool can be ingested and deterministically scored.
- **Compared to prior benchmarks:** Unlike conversational benchmarks ([LoCoMo](locomo.en.md), [LongMemEval](longmemeval.en.md)), synthetic retrieval suites ([Agent Memory Bakeoff](agent-memory-bakeoff.en.md)), or end-to-end SWE hygiene tests ([DreamBench-SWE](dreambench-swe.en.md)), recall-eval targets **high-noise, real developer-agent session logs up to 161k messages** across three languages with zero LLM-judge variance.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

recall-eval ships a self-contained `uv run baseline.py` evaluation harness over Hub Parquet traces, scoring pure lexical retrieval and two-stage cross-encoder reranking under deterministic position-level hits.

- **Deterministic position-hit protocol:** A memory tool ingests all sessions of a set and answers each question by returning up to 8 hits; evaluation checks whether the first 8 hits include an answering message position (`found@8`), alongside `hit@1`, `hit@5`, `MRR`, and median returned reply size (`reply chars p50`). The 2026-12-10 commit explicitly reworded 10 questions that had quoted their gold message and recomputed all baseline tables.
- **Multilingual reranker matrix & pool-depth ablation:** Over BM25's top-30 candidate pool (`--pool 30`), six reproducible baselines are compared: raw `BM25` plus five cross-encoders (`ms-marco-MiniLM-L6-v2`, `gte-reranker-modernbert-base`, `bge-reranker-base`, `bge-reranker-v2-m3`, and `Qwen3-Reranker-0.6B`), paired with a `--pool 50` ablation separating first-stage lexical recall ceilings (161/240 gold in BM25 top-30 vs. 175/240 in top-50 on `funes-memory`) from reranking precision.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official README Other rerankers MRR table (commit dde312766314aa0e9b52a0066cad8b7bb8a21533): across 6 real coding-agent and programming-chat trace sets (676 questions, 3,642 sessions, 350,569 messages in English, Chinese, and Portuguese), reporting per-set MRR and 6-set mean MRR for BM25 and 5 cross-encoder rerankers over BM25's top-30 pool evaluated on top-8 returned hits.

| Retrieval Method (pool=30, top-8) | funes-memory | sharegpt EN | sharegpt ZH | swe-chat ZH | swe-chat PT | pi-sessions | Mean MRR |
|---|---|---|---|---|---|---|---|
| BM25 + Qwen3-Reranker-0.6B | 0.318 | 0.694 | 0.670 | 0.424 | 0.662 | 0.400 | 0.528 |
| BM25 + bge-reranker-v2-m3 | 0.391 | 0.624 | 0.626 | 0.440 | 0.575 | 0.491 | 0.524 |
| BM25 + gte-reranker-modernbert-base | 0.398 | 0.672 | 0.531 | 0.337 | 0.573 | 0.424 | 0.489 |
| BM25 + bge-reranker-base | 0.348 | 0.614 | 0.590 | 0.393 | 0.513 | 0.475 | 0.489 |
| BM25 + ms-marco-MiniLM-L6-v2 | 0.355 | 0.665 | 0.404 | 0.253 | 0.454 | 0.433 | 0.427 |
| BM25 | 0.261 | 0.513 | 0.403 | 0.299 | 0.444 | 0.369 | 0.381 |

Across all six real coding-trace sets, cross-encoder reranking substantially outperforms pure `BM25` (mean MRR **0.381**): `BM25 + Qwen3-Reranker-0.6B` achieves the highest 6-set mean MRR at **0.528** (leading `sharegpt EN` 0.694, `sharegpt ZH` 0.670, and `swe-chat PT` 0.662), closely followed by `BM25 + bge-reranker-v2-m3` at **0.524**, which is strongest on noisy multi-tool agent logs (`swe-chat ZH` 0.440, `pi-sessions` 0.491; 510/676 total `found@8`). On the core 240-question `funes-memory` agent trace set, `gte-reranker-modernbert-base` leads at **0.398**, whereas English-only `ms-marco-MiniLM-L6-v2` degrades below BM25 on Chinese `swe-chat` (0.253 vs. 0.299). Real agent traces (`funes-memory` max 140/240 found@8, bounded by 161/240 in BM25's top-30; `pi-sessions` 74/100) prove far harder than programming chats (`sharegpt` 96–97/100), exposing first-stage lexical recall bottlenecks (expanding to `pool=50` lifts `bge-reranker-v2-m3` on `funes-memory` to 0.404 MRR / 148 found@8).

[Official README (dde312766314aa0e9b52a0066cad8b7bb8a21533)](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/README.md)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

recall-eval delivers a clean, Apache-2.0, judge-free retrieval benchmark grounded in real multilingual coding-agent sessions, yet development-tuning provenance, lexical-pool-only baselines, and retrieval-only scoring bound its scope.

- **Limitations & confounders:** The dataset card explicitly discloses in its Provenance section that the questions were authored while developing and tuning `funes`, making `funes` scores on these sets non-blind. Published baselines cover only BM25 plus five cross-encoder rerankers bounded by BM25's top-30/50 lexical recall, without dense embedding retrievers or structured agent-memory systems (Mem0, Letta, Hindsight). The `swe-chat` Portuguese split is small (36 questions), and there is no peer-reviewed paper or inter-annotator agreement study accompanying the Hub release.
- **Remaining gap & next control:** Position-level `found@8` and MRR measure single-message retrieval rather than multi-session synthesis, outdated-patch conflict resolution, or downstream coding-agent execution lift. Next controls should add blind held-out project traces, benchmark dense/hybrid retrievers and full agent-memory layers on the identical Parquet harness, and measure end-to-end engineering task gain.
<!-- EVIDENCE:limitations:END -->

[HuggingFace Dataset](https://huggingface.co/datasets/huggingface/recall-eval) · [Pinned README](https://huggingface.co/datasets/huggingface/recall-eval/blob/dde312766314aa0e9b52a0066cad8b7bb8a21533/README.md)
