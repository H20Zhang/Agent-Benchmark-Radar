# InMind: direct recall does not guarantee indirect use

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release diagnostic (historical reference)** · `2026-07 · paper v1` · [Original source](https://arxiv.org/html/2607.24368v1)<br>
> **Naive RAG / text-embedding-3-large / GPT-5-mini — Indirect application, Table 1: 16.0%**; **Always-in-state / GPT-5-mini — Indirect application, Table 2: 68.8%**<br>
> <sub>125 tasks: best retrieval configuration in Table 1 and always-visible-state diagnostic in Table 2. The 84.0% oracle is not a normal retrieval score. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](inmind.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/inmind.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-07-27†` |
| **Core Focus** | Tests whether an agent retrieves a personal fact when its relevance to a later query is mediated by world knowledge rather than semantic similarity. |
| **Evaluation Facets** | `Long-term recall` · `User state and personalization` · `Conversation and long histories` · `Retrieval quality` · `Deterministic metric` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2607.24368) · [💻 Code](https://github.com/imlrz/InMind) · [📊 Results JSON](../data/results/inmind.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/1654c6adad236d9cb98d8b2d76264a3c82962515) |
| **Related Benchmarks** | [PerMemSafe](permemsafe.en.md) · [LoCoMo-Plus](locomo-plus.en.md) · [MemoryArena](memoryarena.en.md) · [ImplicitMemBench](implicitmembench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/inmind-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/inmind-light.svg" />
  <img alt="InMind primary-track score comparison chart (Target recall (%))" src="../assets/charts/inmind-light.svg" width="100%" />
</picture>

<sub>Target recall (%) · 5 recorded entries · 1 backbone model · Best recorded: 100% (Backbone / GPT-5-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/inmind.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated primary-paper version, method, setup, key results and limitations; no independent experiment reproduction.

Main Sections 1–8, supplementary Sections 9–18 and PDF prompt images, including injection, adapter-specific protocols and human scoring audits.

[arXiv:2607.24368v1](https://arxiv.org/html/2607.24368v1)

The tables reorganize selected sourced facts. The title-level historical reference may use a different version, split or model; do not pool scores across those settings.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement, method and comparison

InMind tests whether a system that recalls a personal fact directly can also apply it in an indirect query without lexical overlap.

- **Measurement object:** Each item pairs a personal fact with a direct recall query and an indirect query requiring an unstated world-knowledge bridge; content filtering removes obvious lexical/semantic cues, and expert review checks relevance and correctness.
- **Three observation layers:** Evaluation separately tracks direct recall, whether the actual answer context contains the target fact (target recall), and whether the generated response applies it.
- **Illustrative case:** In a paper case, the system recalls a tree-nut allergy when asked directly but fails to apply it during an indirect dessert recommendation, highlighting the challenge of surfacing a fact worded unlike the current query ([Primary source](https://arxiv.org/html/2607.24368v1)).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and denominators

All configurations share one background trace, while retrieval budgets and state-update models differ across systems ([Setup source](https://arxiv.org/html/2607.24368v1)).

- **Tasks and background:** 125 English tasks across 10 domains (113 public-source grounded, 12 expert-authored), embedded into one fixed 47-session LongMemEval-s trace.
- **Evaluation protocol & models:** GPT-5-mini answers and judges all tasks; most memory builders use GPT-4o-mini.
- **Budget differences:** Naive RAG retrieves 5 raw chunks, A-Mem retrieves 10, and other budgets differ; Always-in-State uses a GPT-5-mini updater with a 200-line/25,000-byte state budget.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Separate direct recall from indirect application

125 tasks with GPT-5-mini answering/binary judging; target recall is answer-blind. The supplied-target backbone and adapters have different evidence access.

| Configuration | Direct recall (%) | Target recall (%) | Application (%) |
|---|---|---|---|
| Naive RAG (emb3-large) | 97.6 | 6.4 | 16.0 |
| MemoryOS (emb3-large) | 96.8 | 7.2 | 14.4 |
| A-Mem (emb3-large) | 100.0 | 12.0 | 9.6 |
| Backbone (GPT-5-mini) | — | 100.0 | 84.0 |

The 14.4% maximum among six memory frameworks and 16.0% for the separate Naive RAG reference have different scopes. Application above target recall does not prove memory use: generic caution can receive false-positive personalized-application credit.

Fact source: Table 1; §4.2–4.4 · [Source](https://arxiv.org/html/2607.24368v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Always-visible state is a different intervention

Same 125 tasks; Always-in-State uses a GPT-5-mini updater and 200-line/25,000-byte state budget, not a retrieval-only toggle.

| Configuration | Direct recall (%) | Application (%) |
|---|---|---|
| Always-in-State | 98.4 | 68.8 |

68.8% belongs to this updater/visible-state configuration; the entire gap from 16.0% cannot be attributed solely to query conditioning.

Fact source: Table 2; §5.2 · [Source](https://arxiv.org/html/2607.24368v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## The scorer's own errors

Appendix 14.2 audits 100 records for each judgment; these are scorer-audit counts, not model accuracy on the 125 tasks.

| Judgment | Human-audited records | Agreement count | False-positive count |
|---|---|---|---|
| Target recall | 100 | 97 | 3 |
| Original application | 100 | 85 | 15 |

Read the original application scorer's 15/100 false positives alongside the main table; a personalized-looking response does not establish successful personal-fact retrieval.

Fact source: Appendix 14.2 human audit · [Source](https://arxiv.org/html/2607.24368v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations, remaining gaps and next experiment

The selected results expose a substantial direct-recall versus indirect-use gap on deliberately difficult associations, without establishing everyday failure rates or universal architecture rankings ([Primary evidence](https://arxiv.org/html/2607.24368v1)).

- **Limitations & confounders:** The 84.0% backbone score is a model-conditioned reference rather than a hard ceiling, and the answer-only post-hoc metric must stay separate from the main application metric.
- **Ingestion path mismatch:** Although the main text describes 38 subsequent sessions broadly, appendices document prebuilt-bank/raw-target paths for A-Mem and HippoRAG 2, so not every row represents the same longitudinal ingestion intervention.
- **Compared to prior benchmarks:** Relative to explicit-recall cases in LongMemEval, InMind separately isolates indirect use requiring a world-knowledge bridge.
- **Remaining gap & next control:** Pair with LongMemEval for explicit recall, freeze a memory bank and answerer while varying retrieval expansion or an equally budgeted visible-state policy, report target recall and application separately with false-positive audits, and match updater model and target exposure before attributing causality.
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

Use the method, comparisons and limitations together to decide whether this benchmark fits a claim. These tables are not a cross-protocol leaderboard; structural checks do not certify factual correctness or reproduction.

Related measurements and controls: [LongMemEval](longmemeval.en.md) · [LoCoMo](locomo.en.md) · [LoCoMo-Plus](locomo-plus.en.md)

<!-- RESEARCH-DECISION:END -->
