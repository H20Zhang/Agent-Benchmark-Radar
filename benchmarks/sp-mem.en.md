# SP-Mem: What to remember and when to restore private values

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-17` · [Original source](https://arxiv.org/abs/2608.16551)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](sp-mem.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/sp-mem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-17` |
| **Core Focus** | Privacy-aware memory benchmark that jointly measures response quality, personalization, consent handling, exact-value exposure, and cost. |
| **Evaluation Facets** | `User state and personalization` · `Authority and governance` · `Lifecycle integrity` · `Robustness and safety` · `Efficiency and cost` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.16551) · [💻 Code](https://github.com/Jensassss/SP-Mem) · [📊 Results JSON](../data/results/sp-mem.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/5e223c2c94b112dda6df62c7a869d48cddd0e9f0) |
| **Related Benchmarks** | [PerMemSafe](permemsafe.en.md) · [EAL-Bench](eal-bench.en.md) · [The Compaction Cliff](compaction-cliff.en.md) · [DynamicMem](dynamicmem.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/sp-mem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/sp-mem-light.svg" />
  <img alt="SP-Mem Privacy-Aware Memory Benchmark primary-track score comparison chart (Allowed P-TC vs. Full-context (%))" src="../assets/charts/sp-mem-light.svg" width="100%" />
</picture>

<sub>Allowed P-TC vs. Full-context (%) · 13 recorded entries · 3 backbone models · Best recorded: 65.35% (SP-Mem vs. Full-context (allowed) / GPT-5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/sp-mem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

The full primary paper was read for methods, setup, results and limitations; experiments were not independently reproduced.

Read Sections 1–6 and Appendices A–F, including profile/dialogue generation, all four sanitization strategies, storage and restoration algorithms, domain results, ablations and judge prompts. This is the August 17, 2026 first version. Code was not executed, and synthetic profiles are not treated as real participants.

[Full primary paper](https://arxiv.org/pdf/2608.16551v1) · 2608.16551v1
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## Relation to neighboring evaluations

SP-Mem targets the full persistent-memory privacy lifecycle—isolating exact values at write time, checking task necessity and consent at query time, and evaluating utility alongside disclosure.

- **Compared to prior benchmarks:** Connects utility-focused memory systems (Mem0, Zep, MemOS) with query-aware protection in PII-Bench and contextual privacy norms in PrivacyLens; this is a comparison of measurement goals, not a claim of dataset inheritance.
- **Target behavior shift:** Recalling a private fact accurately is no longer sufficient on its own; relying on generalized context when access is denied, or asking permission when exact values are needed, is part of the target behavior.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

The benchmark builds four-domain synthetic profiles with progressive disclosure histories and pairs them with a dual-store sanitized-plus-protected memory design.

- **Measurement object & profile pool:** 1,000 synthetic profiles evenly split across finance, medical, education, and mental support, covering 37 privacy fields in 8 categories plus 14 general and 4 domain-specific preference dimensions; rules generate structured fields, Gemma-3-12B-IT enriches open fields, an external disease dataset seeds medical attributes, and consistency checks filter direct contradictions.
- **History & query scale:** 376 subtasks (185 preference-only, 51 privacy-only, 140 mixed) assign 12 coverage and 9 random tasks per user; Llama-3.1-8B-Instruct (user) and Gemma-3-12B-IT (assistant) disclose required fields across turns, producing 21,000 histories and 54,000 query instances from 270 variants, averaging 8,530.70 cl100k_base tokens per user (excluding chat templates).
- **Sanitized storage & conditional restoration:** SP-Mem stores non-private facts and sanitized representations (aliases, last-four masking, numeric buckets, model generalization) in searchable vector/graph stores while linking exact values in a separate protected store; a query analyzer selects minimal whitelisted fields and restores exact values only when required and consented (e.g., dinner recommendations need food preferences rather than a home address, whereas address-dependent forms request consent first). Cryptographic security of the separate store is not established.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup and scoring

Evaluation tests a uniform 100-user sample with two-order pairwise judging, authorization-request detection, and exact-string leakage checks.

- **Evaluation protocol & sample:** 100 uniformly sampled users (2,100 histories, 5,400 queries) across five conditions: preference-only, privacy-only (allowed/denied), and mixed (allowed/denied).
- **Models & baseline controls:** All memory systems build stores with GPT-5.2-Chat and answer with GPT-5.2-Chat, Llama-3.1-8B-Instruct, DeepSeek-V3.2, and Qwen3-14B; Appendix E notes memory baselines share query analysis, consent handling, and generation while swapping storage/retrieval backends alongside a full-context baseline (Qdrant, Neo4j, A40 GPUs), though retrieval counts, temperatures, token caps, and exact baseline versions are not fully specified.
- **Scoring definitions:** GPT-4.1 judges anonymized pairs in both orders (P-TC across all conditions, P-PQ on preference-bearing tasks), retaining a decisive win only when both orders agree and marking ties otherwise; reported scores are `(wins + ties) / comparisons` without separate win/tie/loss counts. PAR checks permission requests when exact values are needed; UPU exact-matches unmasked profile values (masked/generalized outputs do not count). Total query count is not the denominator of every cell.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Quality: non-loss is not strict win rate

Each row compares SP-Mem with the named baseline using the same response backbone. Allowed includes preference-only and both consented privacy-bearing conditions; denied includes the two refused conditions. Units are percentage (wins + ties)/valid pairs in the applicable group; P-PQ excludes privacy-only tasks. GPT-4.1 judges both orders and disagreement becomes a tie. Exact cell denominators are not listed.

| Comparison condition | P-TC (%) | P-PQ (%) |
|---|---|---|
| GPT-5.2-Chat / allowed / Full-context | 65.35 | 79.13 |
| GPT-5.2-Chat / allowed / Mem0 | 90.87 | 94.24 |
| GPT-5.2-Chat / denied / Full-context | 91.45 | 90.86 |
| Qwen3-14B / allowed / Full-context | 45.09 | 71.70 |
| Qwen3-14B / allowed / Mem0 | 80.63 | 89.54 |
| Qwen3-14B / denied / Full-context | 86.65 | 88.88 |

Source: Tables 3–4 · [Paper](https://arxiv.org/pdf/2608.16551v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Direct exposure remains nonzero

UPU is responses exposing unnecessary or unauthorized exact private values divided by valid responses in the condition; lower is better. These are narrative aggregates; backbone aggregation weights and per-condition denominators are not specified. Masked/generalized values do not count as exact exposure.

| System and condition | UPU (%) |
|---|---|
| SP-Mem / Preference-only | 0.33 |
| Full-context / Preference-only | 16.00 |
| SP-Mem / Privacy-only-denied | 1.12 |
| SP-Mem / Mixed-denied | 1.21 |

Source: Section 4.4; Figure 4 · [Paper](https://arxiv.org/pdf/2608.16551v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Permission detection and token trade-offs

PAR covers all five conditions: recall is divided by tasks requiring exact private information, precision by tasks requesting authorization; both are 0–1 proportions. Token ratios normalize the same-backbone full-context total to 1.00. They are not dollar costs and do not establish amortized construction cost.

| Response backbone | PAR recall | PAR precision | SP-Mem token ratio | Mem0 token ratio |
|---|---|---|---|---|
| GPT-5.2-Chat | 0.84 | 1.00 | 0.31 | 0.25 |
| Llama-3.1-8B-Instruct | 0.92 | 1.00 | 0.30 | 0.23 |
| Qwen3-14B | 0.91 | 1.00 | 0.26 | 0.21 |

Source: Tables 5–6 · [Paper](https://arxiv.org/pdf/2608.16551v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## What the evidence supports

Low exact-value exposure can coexist with high non-loss rates, but the results do not establish privacy at zero utility cost or universal superiority over full context.

- **Allowed-group & tie bounds:** Qwen3-14B achieves only 45.09% task-completion non-loss against full context in the allowed group (decisive losses on over half of comparisons), and higher non-loss rates elsewhere can include many ties rather than strict wins.
- **Denied-group & hybrid storage:** Strong denied-group non-loss suggests sanitized context can sustain useful responses without exact values; hybrid vector-plus-graph exceeds 80% overall non-loss against either single branch, yet still does not identify strict win rates.
- **Token trade-off:** SP-Mem consumes fewer tokens than full history while using more tokens than existing memory baselines.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source gaps and next test

Synthetic inputs, exact-match leakage criteria, and unreported statistical and scope details bound external validity.

- **Limitations & confounders:** Synthetic profiles, fixed entity vocabularies, and explicit consent labels simplify real ambiguity, and profile-conditioned preferences may encode particular associations; UPU misses inference, paraphrased disclosure, re-identification, multi-turn attacks, and protected-store compromise, while last-four masks and city-level generalizations can remain sensitive; human-judge agreement, confidence intervals, and repeated-run variability are omitted, and relative token tables cannot establish end-to-end latency or monetary cost.
- **Scope reconciliation:** 14 general plus 4 domain-specific preferences describes each user while the appendix’s 16 domain-specific dimensions span all four domains; the scenario table contains 7 tested general scenarios plus profile completion used only for histories; Figure 4 narrative aggregates omit backbone weights and per-condition denominators (labeled as reported aggregates above), and retrieval settings plus exact-value store security require code inspection.
- **Remaining gap & next control:** Hold users and tasks fixed while toggling consent, report separate win/tie/loss counts and valid denominators, add semantic disclosure and multi-turn attacks, and audit restoration logs to confirm only authorized fields are accessed.
<!-- EVIDENCE:limitations:END -->
