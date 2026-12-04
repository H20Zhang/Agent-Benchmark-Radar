# AutoRAGBench

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-11-19` · [Original source](https://arxiv.org/abs/2611.25582v1)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](autoragbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/autoragbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-11-19` |
| **Core Focus** | Evaluates whether LLM coding agents can autonomously build and iteratively optimize complete RAG systems from scratch across nine retrieval tasks under a 6-hour single-GPU budget. |
| **Evaluation Facets** | `Relevance and recall` · `Reasoning-intensive retrieval` · `Iterative agentic search` · `Documents and corpora` · `Code and research workspaces` · `Answer quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.25582v1) · [💻 Code](https://github.com/ZhanGHanG9991/AutoRAGBench) · [📊 Results JSON](../data/results/autoragbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/22a71a2f2e96415912c975703f7cc12db2705c3b) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [Bright-Pro](bright-pro.en.md) · [MERRIN](merrin.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/autoragbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/autoragbench-light.svg" />
  <img alt="AutoRAGBench primary-track score comparison chart (Avg Accuracy (×100))" src="../assets/charts/autoragbench-light.svg" width="100%" />
</picture>

<sub>Avg Accuracy (×100) (%) · 13 recorded entries · 9 backbone models · Best recorded: 56.08% (Codex CLI / GPT-6.1 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/autoragbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary task suite, isolated 6-hour container development protocol, anti-cheating checks, experimental setup, and main Table II results, and checked the official repository link. No experiment reproduction.

[arXiv:2611.25582v1](https://arxiv.org/html/2611.25582v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

AutoRAGBench is the first benchmark evaluating how well LLM agents autonomously engineer complete RAG systems from scratch—designing indexing, query rewriting, graph traversal, reranking, and evidence filtering through iterative experimentation.

- **Measurement object & construction:** Comprises nine tasks across four RAG categories—open-domain QA (NQ), multi-hop document QA (HotpotQA, MuSiQue, MH-RAG), domain QA (PubMedQA, QASPER), fact verification (FEVER), and knowledge-graph QA (WebQSP, CWQ)—evaluated via task-native deterministic metrics (EM, F1, Accuracy, Hits@1) alongside retrieval latency and four tracked development activities (Preparation, Implementation, Experimentation, Analysis).
- **Compared to prior benchmarks:** Compared to static retriever suites or fixed-pipeline agent benchmarks (BEIR, KILT, BrowseComp), AutoRAGBench makes end-to-end RAG system engineering, iterative refinement, and rank stability across five held-out answering models the direct evaluation target.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All agents share isolated containers, single-GPU compute, wall-clock caps, and held-out test isolation, though each model family runs under its provider-recommended or paired coding harness.

- **Evaluation protocol & controls:** Each run starts in a clean container with no cross-run memory, given only the corpus and training split (test sets remain outside the container), one H800 GPU, and a 6-hour budget, plus anti-cheating checks restricting retrieval strictly to the supplied corpus. Frozen submissions are scored across five held-out answering models and averaged (×100).
- **Harness-coupling boundary:** OpenAI models run with Codex CLI, DeepSeek with DeepSeek Harness, GLM and Qwen with Claude Code, and Gemini with OpenCode. Table II therefore measures joint harness + backbone configurations; `Human-SOTA (composite)` (44.43) is a literature composite reference isolated from the autonomous-agent primary track.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table II: all 9 AutoRAGBench autonomous RAG system development tasks (isolated container, single H800 GPU, 6-hour budget, from scratch with no starter code); Avg is the mean of primary metrics ×100 across 9 tasks averaged over 5 held-out answering models.

| Agent Configuration / Baseline | Avg | NQ | HotpotQA | MuSiQue | WebQSP |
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

All nine autonomous agent configurations outperform Naive BM25 RAG (36.66) and the composite Human-SOTA reference (44.43), and seven beat the hybrid-plus-rerank Reference RAG baseline (46.42). `Codex CLI · GPT-6.1 Sol` leads at 56.08 (best on 7 of 9 tasks), yet hard multi-hop benchmarks like MuSiQue remain low (32.91 max), leaving substantial engineering headroom.

[arXiv:2611.25582v1](https://arxiv.org/html/2611.25582v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Harness–backbone coupling, reliance on established public text/KG datasets, and single-modality scope limit broad generalization of current rankings.

- **Limitations & confounders:** Because each model family uses a different coding harness (Codex CLI, Claude Code, DeepSeek Harness, OpenCode), scores conflate harness sophistication with underlying model capability; all nine datasets are well-known public benchmarks whose schemas and pitfalls agents may recognize from pretraining, and multimodal or live-corpus RAG pipelines are not yet included.
- **Remaining gap & next control:** Next controls should cross-evaluate backbones inside a single shared open-source coding harness under matched API dollar budgets and retrieval-latency caps, while expanding to private corpora and multimodal RAG engineering tasks.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.25582v1](https://arxiv.org/html/2611.25582v1) · [Official repository](https://github.com/ZhanGHanG9991/AutoRAGBench)
