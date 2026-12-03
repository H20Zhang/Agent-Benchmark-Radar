# StructMemEval: where memory structure helps, and what remains unsolved

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-02` · [Original source](https://arxiv.org/abs/2602.11243)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](structmemeval.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/structmemeval.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-02†` |
| **Core Focus** | Tests whether agents organize memory into task-appropriate structures such as ledgers, lists, and trees rather than only retrieving facts. |
| **Evaluation Facets** | `State update` · `Structured memory` · `Memory-driven action` · `Execution success` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2602.11243) · [📊 Results JSON](../data/results/structmemeval.json) · [📚 Citations: 14](https://www.semanticscholar.org/paper/2891780dd30f854b2ae3d9124d64ad729f71d068) |
| **Related Benchmarks** | [MemoryAgentBench](memoryagentbench.en.md) · [MemBench](membench.en.md) · [EAL-Bench](eal-bench.en.md) · [MemGUI-Bench](memgui-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/structmemeval-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/structmemeval-light.svg" />
  <img alt="StructMemEval primary-track score comparison chart (Equal-weighted Total Accuracy)" src="../assets/charts/structmemeval-light.svg" width="100%" />
</picture>

<sub>Equal-weighted Total Accuracy (%) · 10 recorded entries · 5 backbone models · Best recorded: 66% (Mem-agent / Gemini 3.1 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/structmemeval.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated primary-paper version, method, setup, key results and limitations; no independent experiment reproduction.

v3 main text and Appendices A–F; use printed table values, without digitizing graphical curves into exact results.

[arXiv:2602.11243v3](https://arxiv.org/html/2602.11243v3) · [arXiv:2602.11243v2](https://arxiv.org/html/2602.11243v2)

The tables reorganize selected sourced facts. The title-level historical reference may use a different version, split or model; do not pool scores across those settings.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement, method and comparison

StructMemEval uses synthetic conversation streams to test whether agents maintain task-required information structures during ingestion rather than merely retrieving raw chunks.

- **Measurement object & construction:** Tests state updates, hierarchical relations, aggregation/counting, and recommendations, comparing retrieval and memory-writing systems with and without organization hints ([Primary source](https://arxiv.org/html/2602.11243v3)).
- **Illustrative task:** After a user moves, neighbor relations change with location; matching the word “neighbor” alone can surface people from the old address unless time- and location-consistent relations are maintained.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and denominators

The evaluation protocol and denominators separate main-set and extended-set comparisons ([Setup source](https://arxiv.org/html/2602.11243v3)):

- **Scale & denominators:** The main set has 51 hard problems (10 tree, 15 counting, 14 state, 12 recommendation), each with at least 250 messages; the extended set contains 207 scenarios and over 2,000 questions.
- **Evaluation protocol & retrieval:** Main selected rows share Gemini-3.1-Pro without hints, judged for factual correctness by GPT-4o-mini; main retrieval uses text-embedding-3-large at top 10, whereas extended state retrieval below uses top 20 and a different backbone.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Main set: same backbone, no hints

v3 main set of 51 problems; Gemini-3.1-Pro, no hints. Total equally weights four categories rather than pooling all 51 problems.

| Configuration | State correctness (0–1) | Tree correctness (0–1) | Counting correctness (0–1) | Recommendation correctness (0–1) | Equal-category Total (0–1) |
|---|---|---|---|---|---|
| Retrieval | 0.0 | 0.0 | 0.0 | 0.22 | 0.06 |
| Mem-agent | 0.84 | 0.98 | 0.0 | 0.37 | 0.55 |
| Mem0 | 0.29 | 0.72 | 0.0 | 0.18 | 0.3 |

Writable memory helps some structural tasks, but counting is zero in these rows. The table does not support claiming that hints reliably solve the entire benchmark.

Fact source: v3 Table 1 · [Source](https://arxiv.org/html/2602.11243v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Extended state set: hints help under different conditions

42 extended state-tracking scenarios, Gemini-2.5-Pro; retrieval takes top 20 and has no hint intervention. A dash means unreported.

| Configuration | No-hint correctness (%) | Hint correctness (%) |
|---|---|---|
| Retrieval (top 20) | 26 | — |
| Mem-agent | 64 | 79 |
| Mem0 | 62 | 81 |

Backbone, dataset, units and retrieval budget differ from the main table; 79 or 81 does not mean the main set is solved.

Fact source: v3 Appendix, Table 6 · [Source](https://arxiv.org/html/2602.11243v3)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations, remaining gaps and next experiment

Under the main tested configuration, writable memory improves several structure-sensitive categories, yet counting remains zero and cross-table differences limit architecture-wide rankings ([Primary evidence](https://arxiv.org/html/2602.11243v3)).

- **What the evidence supports & score boundary:** Hints can help extended state tracking but are not a universal remedy; synthetic tasks, default or minimally tuned adapters, differing retrieval budgets, and distinct main/extended backbones constrain generalization.
- **Compared to raw retrieval & version boundary:** Compared with retrieving raw chunks, writable memory can maintain task-relevant structure during ingestion, but matched-budget isolation is not yet established. The structured result file retains a v2 snapshot (Mem-agent Total 66.0%, Mem0 39.0%); tables here use v3 without overwriting v2, and only v2 Tables 1–2 were spot-checked rather than the full older version.
- **Remaining gap & next control:** Pair with ordinary long-conversation recall to separate retrieval from maintaining usable structure; fix backbone, token budget, and stream to compare no-hint versus hint and raw notes versus structured state, reporting per-category scores, exact averaging rules, and counting behavior as stream length grows.
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

Use the method, comparisons and limitations together to decide whether this benchmark fits a claim. These tables are not a cross-protocol leaderboard; structural checks do not certify factual correctness or reproduction.

Related measurements and controls: [LongMemEval](longmemeval.en.md) · [MemoryAgentBench](memoryagentbench.en.md) · [StateMemBench](statemembench.en.md)

<!-- RESEARCH-DECISION:END -->
