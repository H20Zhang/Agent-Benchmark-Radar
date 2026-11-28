# membench: current-fact hits versus stale-fact contamination

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-22` · [Original source](https://github.com/Ps23102004/membench)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](membench-staleness.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/membench-staleness.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-22` |
| **Core Focus** | Small executable diagnostic for whether a memory store ranks the current fact above a forbidden superseded fact while resisting abstention and label leakage. |
| **Evaluation Facets** | `State update` · `Conversation and long histories` · `Databases and tables` · `Retrieval quality` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📦 Repo](https://github.com/Ps23102004/membench) · [📊 Results JSON](../data/results/membench-staleness.json) |
| **Related Benchmarks** | [LongMemEval](longmemeval.en.md) · [StateMemBench](statemembench.en.md) · [MemGUI-Bench](memgui-bench.en.md) · [DreamBench-SWE](dreambench-swe.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/membench-staleness-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/membench-staleness-light.svg" />
  <img alt="membench (staleness) primary-track score comparison chart (Leak@5)" src="../assets/charts/membench-staleness-light.svg" width="100%" />
</picture>

<sub>Leak@5 ↓ · 10 recorded entries · Best recorded: 0.167 (recency · 0.017–0.137) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/membench-staleness.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the pinned official protocol, settings, result artifacts and limitations; no independent reproduction.

Read pinned complete README, runner, grader, aggregation metrics and recency backend; inspected temporal-scoping scenarios and the complete frozen leaderboard JSON. Did not execute backends or audit every scenario and adapter.

[eff49d9904164a0bc3e4e5f6c261bffe4ff8663b](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/README.md)

[Auxiliary material (checked 2026-09-30)](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/membench/runner.py)

[Auxiliary material (checked 2026-09-30)](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/membench/grader.py)

[Auxiliary material (checked 2026-09-30)](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/membench/metrics.py)

[Auxiliary material (checked 2026-09-30)](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/membench/backends/recency_backend.py)

[Auxiliary material (checked 2026-09-30)](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/results/leaderboard-2026-08-22.json)

[Auxiliary material (checked 2026-09-30)](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/scenarios/temporal_scoping.json)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

membench packages update-semantics checks as lightweight retrieval unit tests separating current-fact hits from stale-fact ranking contamination.

- **Measurement object:** Handwritten multi-session stories are written chronologically into small stores (reset per suite, hiding future turns) and probed without an answer model; an expected substring in top-k counts as a hit, a forbidden substring at rank 1 counts as `staleness@1`, and appearance anywhere in top-k counts as `leak_rate@k`, exposing high recall achieved by returning both old and current facts.
- **Illustrative scoring:** When an old record names contact A and a later update names B, returning B earns a hit while ranking A first simultaneously triggers stale contamination—showing high recall can coexist with inverted priority.
- **Compared to prior benchmarks:** Independently authored rather than derived from LongMemEval; relative to knowledge-update QA, evaluation stops at text ranking to separate top-one staleness, lower-rank leakage, and missing current facts, offering a cross-scale complement to StateMemBench without interchangeable aggregates.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Five compact suites probe update and interference mechanics under a frozen local embedding digest and stripped write metadata.

- **Suites & scale:** Five suites of 12 probes each (supersession, negation, entity confusion, temporal scoping, distractor load; 60 total), ~12–52 facts per store, evaluated at `k=5`.
- **Evaluation protocol & backends:** Frozen 2026-08-22 run uses Ollama 0.32.15 and `nomic-embed-text:latest` (`0a109f422b47`); `embed` ranks by cosine, `recency` fetches `max(3k, 10) = 15` semantic candidates then sorts by timestamp, and `grep` ranks by keyword overlap with recency tie-breaking.
- **Metadata & abstention accounting:** Default write metadata retains only timestamp and session ID (stripping handwritten entity/topic tags); empty outputs score zero recall, exit stale/leak denominators, and increment abstention, so all three metrics must be read together.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Frozen leaderboard pooled results

Hits and stale output can coexist on the same probe. All backends have zero abstention, making stale denominators sixty here. Wilson binomial intervals assume independence that shared stories do not satisfy; generalization uncertainty can be larger. Tokens are characters divided by four, not tokenizer-measured billing.

60 probes per backend, twelve in each suite; counts correspond to the frozen rounded rates.

| Backend | Hits / 60 | Stale top-one / 60 | Staleness@1 95% interval | Leak@5 | Mean approximate tokens |
|---|---|---|---|---|---|
| embed | 59 | 28 | 0.346–0.591 | 1 | 70.3 |
| grep | 56 | 24 | 0.286–0.526 | 0.95 | 67.8 |
| recency | 45 | 3 | 0.017–0.137 | 0.167 | 73.9 |

Locator: Frozen leaderboard pooled results · [Source](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/README.md)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Frozen leaderboard supersession subset

Supersession only: 11/12 cannot describe all sixty probes. New-fact priority requires the new value to appear ahead of the old, or appear with the old absent; removing only the old value is insufficient.

Twelve probes; contradiction-resolution is defined only where a supersedes label exists.

| Backend | Hits / 12 | Stale top-one / 12 | Top-five stale leakage | New-fact priority |
|---|---|---|---|---|
| embed | 11 | 11 | 1 | 0 |
| grep | 10 | 5 | 0.833 | 0.333 |
| recency | 10 | 0 | 0 | 0.833 |

Locator: Frozen leaderboard supersession subset · [Source](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/README.md)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Frozen leaderboard selected other-suite trade-offs

Proportions are 0–1. The correct entity may rank first while related entities contaminate lower ranks; recency increases stale top-one output from zero to 25% in distractor load.

Each row uses twelve probes with no abstention.

| Suite / backend | Recall@5 | Staleness@1 | Leak@5 |
|---|---|---|---|
| Entity confusion / embed | 1 | 0 | 1 |
| Entity confusion / recency | 0.667 | 0 | 0.333 |
| Distractor load / embed | 1 | 0 | 1 |
| Distractor load / recency | 0.583 | 0.25 | 0.5 |

Locator: Frozen leaderboard selected other-suite trade-offs · [Source](https://github.com/Ps23102004/membench/blob/eff49d9904164a0bc3e4e5f6c261bffe4ff8663b/README.md)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

The results establish a freshness–recall trade-off rather than solved update semantics.

- **Limitations & confounders:** `staleness` pools old values, wrong entities, and expired facts under one label; exact substring matching can reject valid paraphrases or award false positives when a keyword appears in the wrong context (making the claim that deterministic substring scores form a strict lower bound on reasoning systems too strong); downstream answers, actions, retrieval latency, and long-run scalability remain unmeasured.
- **Parameter & documentation caveats:** `staleness@1` is not `k`-invariant for `recency` because its candidate pool scales with `k`; while the README describes three `embed` suites as largely zero at rank 1, the frozen table shows 0.0 only on entity confusion and distractor load, versus 0.5 on temporal scoping.
- **Remaining gap & next control:** Pair with LongMemEval or StateMemBench, keeping the 60 probes as regression tests while adding story-held-out natural paraphrases, multi-step supersession chains, and larger distractor stores; fix the semantic candidate pool while varying `k`, and report unanswerable abstention alongside answerable recall, human semantic review, and downstream answering.
<!-- EVIDENCE:limitations:END -->
