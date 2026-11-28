# MEMPROBE / MemAudit: what remains in memory after assistance

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-06-23` · [Original source](https://arxiv.org/abs/2606.24595)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memprobe.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memprobe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-06-23†` |
| **Core Focus** | Audits the final memory artifact left after ordinary assistance by reconstructing a simulated user's hidden structured state. |
| **Evaluation Facets** | `Long-term recall` · `Structured memory` · `Memory-driven action` · `User state and personalization` · `Code and research workspaces` · `Retrieval quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.24595) · [💻 Code](https://github.com/sora1998/MemProbe) · [📊 Results JSON](../data/results/memprobe.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/dcbc83076a37f6200d84d8815b7a6ba0aa309ef4) |
| **Related Benchmarks** | [MemoryArena](memoryarena.en.md) · [ImplicitMemBench](implicitmembench.en.md) · [WorldMemArena](worldmemarena.en.md) · [Agent Memory Bakeoff](agent-memory-bakeoff.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memprobe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memprobe-light.svg" />
  <img alt="MEMPROBE primary-track score comparison chart (Full-store B (0–1))" src="../assets/charts/memprobe-light.svg" width="100%" />
</picture>

<sub>Full-store B (0–1) · 4 recorded entries · Best recorded: 0.624 (longctx_full) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memprobe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated primary-paper version, method, setup, key results and limitations; no independent experiment reproduction.

Paper v2 substantive main text and Appendices A–K, including PDF prompts/cases; official reproduction and result documentation also checked.

- [arXiv:2606.24595v2](https://arxiv.org/html/2606.24595v2)
- [main@2026-09-30 (reproduction guide)](https://github.com/sora1998/MEMAUDIT-bench/blob/main/docs/reproduction.md)
- [main@2026-09-30 (official repo)](https://github.com/sora1998/MEMAUDIT-bench)

The tables reorganize selected sourced facts. The title-level historical reference may use a different version, split or model; do not pool scores across those settings.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement, method and comparison

MEMPROBE (renamed MemAudit in September v2) freezes an agent’s post-interaction memory store to audit what user state can be reconstructed, separating immediate assistance from durable memory ([Primary source](https://arxiv.org/html/2606.24595v2)).

- **Identity distinction:** MEMPROBE is the June benchmark name and MemAudit is the September v2 title; it is distinct from the separate September MemProbe stability–plasticity paper.
- **Measurement object & construction:** An agent first assists a simulated user on ordinary tasks; its final memory is then frozen and probed for hidden structured user state via either full-store access or top-5 retrieval per target.
- **Compared to prior benchmarks:** Relative to downstream-success evaluations alone, this benchmark adds post-hoc auditing of the resulting memory artifact.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and denominators

The evaluation protocol specifies user targets, metric aggregation, and Mem-T execution controls ([Setup source](https://arxiv.org/html/2606.24595v2)):

- **Scale & denominators:** 50 simulated users with 31 targets each (1,550 targets total) under a 25-turn interaction cap, using GPT-5.4-mini for reconstruction reading and judging.
- **Evaluation protocol & metric definitions:** `B` averages within each category and then equally across five categories (not pooled binary accuracy), and `SD` is across-user standard deviation rather than a confidence interval; the published Mem-T condition is `memt_memonly` (Mem-T-4B manages memory while the shared backbone produces final answers).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Same final store, different access

Paper v2 Table 2, 50 users × 31 targets; five-category-balanced recovery, probing the same final store from one trajectory through full-store or top-5 access.

| System | Full-store B (0–1) | Full-store SD | Top-5 B (0–1) | Top-5 SD |
|---|---|---|---|---|
| amem | 0.611 | 0.062 | 0.54 | 0.062 |
| longctx_full | 0.624 | 0.067 | 0.503 | 0.075 |
| mem0 | 0.613 | 0.06 | 0.473 | 0.079 |

Both full-store and retrieved access can lose recovery, but not all loss is storage deletion: representation, readout, queries and truncation contribute. Even longctx_full's verbatim transcripts do not yield perfect recovery.

Fact source: v2 Table 2 · [Source](https://arxiv.org/html/2606.24595v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Immediate completion and durable recovery differ

No-memory control from v2 Table 2; completion and category-balanced recovery have different targets/aggregation and are not interchangeable.

| Configuration | Task completion (%) | Full-store B (0–1) |
|---|---|---|
| nomem | 99.935 | 0.0 |

The diagnostic point is that near-complete ordinary assistance does not establish preserved user state. An unreported no-memory top-5 value must not be filled with zero.

Fact source: v2 Table 2 · [Source](https://arxiv.org/html/2606.24595v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations, remaining gaps and next experiment

Recovery measures rubric-scored reconstruction rather than direct pure storage fidelity, and simulator/version differences bound cross-system rankings ([Primary evidence](https://arxiv.org/html/2606.24595v2)).

- **What the evidence supports & score boundary:** Synthetic users, disclosable-trait filtering, and diverging trajectories limit generalization and causal attribution; keep the initial-release banner separate from these v2 results.
- **System & version caveats:** Mem-T full-store access overflows context and cannot fairly be ranked “worst memory” (v2 reports `0.130 ± 0.251` while the README lists `0.131 ± 0.251`, an unresolved discrepancy), and Mem-T can invoke up to six ReAct search steps rather than one nearest-neighbor pool; the official guide distinguishes the current `main` simulator from archived `paper-v1` artifacts, so new `main` runs are not original-experiment replays.
- **Remaining gap & next control:** Fix transcripts, store, and read budget, and pair memory-artifact recovery with downstream personalization utility.
<!-- EVIDENCE:limitations:END -->

<!-- RESEARCH-DECISION:START -->

Use the method, comparisons and limitations together to decide whether this benchmark fits a claim. These tables are not a cross-protocol leaderboard; structural checks do not certify factual correctness or reproduction.

Related measurements and controls: [LoCoMo](locomo.en.md) · [LongMemEval](longmemeval.en.md) · [MemProbe (stability–plasticity)](memprobe-stability-plasticity.en.md)

<!-- RESEARCH-DECISION:END -->
