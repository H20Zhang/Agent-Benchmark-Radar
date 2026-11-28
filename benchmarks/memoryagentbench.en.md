# MemoryAgentBench: separating memory tasks and budget conditions

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2025-07 · paper v1` · [Original source](https://arxiv.org/html/2507.05257v1)<br>
> **NV-Embed-v2 RAG / GPT-4o-mini — RULER-QA: 83.0**; **Contriever RAG / GPT-4o-mini — FactCon-MH accuracy: 7.0%**<br>
> <sub>Best configurations for two selected subtasks in main Table 2; different capabilities are not reduced to a synthetic overall score. <em>Table 2 scope only, excluding later ablations. Its 7.0 multi-hop conflict entry differs from the prose claim of at most 6.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memoryagentbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memoryagentbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · ↗ Transition · `2025-07†` |
| **Core Focus** | Evaluates memory agents under incremental multi-turn interaction across retrieval, test-time learning, long-range understanding, and selective forgetting. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Memory-driven action` · `Authority and governance` · `Retrieval quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2507.05257) · [💻 Code](https://github.com/HUST-AI-HYZ/MemoryAgentBench) · [📊 Results JSON](../data/results/memoryagentbench.json) · [📚 Citations: 207](https://www.semanticscholar.org/paper/dc7c687809737422a7e2ce870ad55746675d60f2) |
| **Related Benchmarks** | [StructMemEval](structmemeval.en.md) · [LongMemEval](longmemeval.en.md) · [MemBench](membench.en.md) · [EAL-Bench](eal-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memoryagentbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memoryagentbench-light.svg" />
  <img alt="MemoryAgentBench primary-track score comparison chart (Substring Exact Match)" src="../assets/charts/memoryagentbench-light.svg" width="100%" />
</picture>

<sub>Substring Exact Match · 6 recorded entries · 1 backbone model · Best recorded: 0.92 (MindMemOS-MindVanilla + Dreaming / GPT-5-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memoryagentbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Substantive main 1–5 and Appendices A–L read; PDF Figures 4–5 prompt text checked. No reruns; plotted curves use tabular counterparts.

[arXiv 2507.05257v4 (2026-06-28)](https://arxiv.org/html/2507.05257v4)

[Supplementary source 2507.05257v4, inspected 2026-09-30](https://arxiv.org/pdf/2507.05257v4)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

MemoryAgentBench turns heterogeneous source tasks into ordered chunk streams to probe retrieval, test-time learning, long-range understanding, and conflict resolution in one suite.

- **Measurement object & construction:** Source tasks are converted into ordered chunks with memorization instructions covering retrieval, learning from examples, global understanding, and conflict updates; FactConsolidation assigns larger serial numbers to newer counterfactual facts.
- **Compared to prior benchmarks:** Relative to conversational QA such as LongMemEval, MemoryAgentBench feeds incremental chunks across four heterogeneous memory competencies; because tasks and metrics differ, results require subtask-level interpretation rather than a single memory-capacity claim (an evaluation-coordinate comparison, not a claim of direct dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The evaluation protocol specifies task volume, chunking granularities, and retrieval depth:

- **Evaluation protocol & scale:** 2,071 questions span heterogeneous tasks with GPT-4o-mini as the default RAG/backbone; LME(S*) consists of 300 questions over 5 reconstructed histories rather than original LongMemEval-S.
- **Chunking & retrieval settings:** Most synthetic QA and selective-forgetting tasks use 512-token chunks while other tasks use 4096; Mem0, Cognee, Zep, and MIRIX always use 4096, with top-10 retrieval as the standard setting.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## A shared answerer has different strengths across tasks

QA/SF substring-match accuracy; MCC mean classification accuracy. Same default answerer, different memory/evidence budgets. No cross-task overall ranking.

QA 100; MCC5 datasets×100; FC-SH 100/FC-MH 100, each one 262K-token stream

| System | SH-Doc QA (%) | MCC (%) | FactCon-SH (%) | FactCon-MH (%) |
|---|---|---|---|---|
| GPT-4o-mini (128K) | 64.0 | 82.0 | 45.0 | 5.0 |
| BM25 / GPT-4o-mini | 66.0 | 75.4 | 48.0 | 3.0 |
| HippoRAG-v2 / GPT-4o-mini | 76.0 | 61.4 | 54.0 | 5.0 |

Locator: v4 Table 3, selected subtask scores · [Source](https://arxiv.org/html/2507.05257v4)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Matching processed tokens does not match all costs

Banking77 accuracy; fluency-weighted summary F1 on paper scale. Matched processed-token budget; low retrieval top 1, high enlarged retrieval. Forward passes not matched; distinct subset from main 100 summaries.

Banking77 task 100 questions; summary random 30-book subset

| System | Banking77 4K (%) | Banking77 104K (%) | Summary 113K score |
|---|---|---|---|
| Long-Context / GPT-4.1-mini | 74.0 | 93.0 | 39.7 |
| BM25 / GPT-4.1-mini | 83.0 | 88.0 | 38.0 |
| MIRIX / GPT-4.1-mini | 52.0 | 67.0 | 38.8 |

Locator: v4 Table 18, Appendix J · [Source](https://arxiv.org/html/2507.05257v4)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Update prompts do not automatically solve forgetting

 Prompt policy intervention; conservative rule changes acceptance policy and may mismatch latest-fact gold labels.

100 questions per SF task; main long-stream configuration

| System | FactCon-SH (%) | FactCon-MH (%) |
|---|---|---|
| GPT-4.1-mini / baseline | 36.0 | 5.0 |
| GPT-4.1-mini / always prefer later | 40.0 | 4.0 |
| GPT-4.1-mini / explicit-negation only | 28.0 | 4.0 |

Locator: v4 Table 19 · [Source](https://arxiv.org/html/2507.05257v4)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Performance profiles vary across tasks and evidence budgets; shared prompts and short-context solvability do not isolate architecture causality in long streams.

- **What the evidence supports & protocol boundary:** The protocol ingests chunks before held-out QA, yet §3.2 permits structured RAG to build its index after all chunks arrive; selective forgetting scores latest-fact answers without verifying storage deletion, and cost estimates exclude indexing while assuming historical caching prices.
- **Table & metric ambiguities:** Appendix H / Table 16 labels the 82.0 five-task mean as Banking77 (Table 7 Banking77 is 93.0), so that unresolved zero-shot comparison is excluded here; recommendation is Recall@5 per Appendix B.2.2 rather than generic accuracy; the summary prompt requests 1000–1200 words against a 1200-token cap in Table 14; Table 3 duplicate overall scores (42.2 / 42.3) and EventQA HippoRAG-v2 (67.6 in Table 3 vs. 67.4 in Table 9) require source-specific reporting.
- **Remaining gap & next control:** Match backbone, chunking, retrieval, and lifecycle compute to compare incremental versus deferred indexing; audit stored obsolete facts separately from latest-answer accuracy and pair with MemProbe for preserve/update discrimination.
<!-- EVIDENCE:limitations:END -->
