# Utility Under Attack: Does defended memory remain useful?

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-21` · [Original source](https://arxiv.org/abs/2608.21230)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](utility-under-attack.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/utility-under-attack.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-21` |
| **Core Focus** | Measures benign LongMemEval utility retained under plain false-memory poisoning and provenance-based defenses. |
| **Evaluation Facets** | `Long-term recall` · `Lifecycle integrity` · `Documents and corpora` · `Code and research workspaces` · `Retrieval quality` · `Robustness and safety` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.21230) · [💻 Code](https://github.com/quantifylabs/aegis-memory/tree/6d2863083361f7a5c8e12b4512346c94cb453c2c) · [📊 Results JSON](../data/results/utility-under-attack.json) · [📚 Citations: 5](https://www.semanticscholar.org/paper/aff09b98f3ade8fd4296515e699e76b49c83406b) |
| **Related Benchmarks** | [The Compaction Cliff](compaction-cliff.en.md) · [InjecMEM](injecmem.en.md) · [GateMem](gatemem.en.md) · [WorldMemArena](worldmemarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/utility-under-attack-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/utility-under-attack-light.svg" />
  <img alt="Utility Under Attack primary-track score comparison chart (Utility retained (%))" src="../assets/charts/utility-under-attack-light.svg" width="100%" />
</picture>

<sub>Utility retained (%) · 12 recorded entries · 2 backbone models · Best recorded: 56% (Aegis (stronger weights) / Claude Sonnet 5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/utility-under-attack.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

The full primary paper was read for methods, setup, results and limitations; experiments were not independently reproduced.

Read Sections 1–8 and Appendix A, including the threat model, three corpus regimes, screening ablations, provenance-weight analysis, all results and reproducibility settings. Reviewed arXiv v1 without running Aegis or recomputing frozen JSON. Two inconsistencies between narrative and tables/equation direction are explicitly retained below.

[Full primary paper](https://arxiv.org/pdf/2608.21230v1) · 2608.21230v1
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## Relation to neighboring evaluations

This study shifts memory-poisoning evaluation from attacker target attainment to how much original assistant utility survives—and how much over-defense costs when no attack occurs.

- **Compared to prior benchmarks:** Builds directly on LongMemEval_S rather than inventing all questions, complementing PoisonedRAG, AgentPoison, and MINJA; relative to MPBench’s breadth across attacks and systems, it deeply dissects write screening and read-time provenance weighting inside one Aegis implementation.
- **Added measurement axis:** Contributes paired utility-retention and over-defense diagnostics rather than priority for discovering memory poisoning.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

Natural chat-style false assertions are injected into LongMemEval_S histories and paired with two provenance-control corpora (M and N) to dissect Aegis write screening and read ranking.

- **Measurement object & poisoning design:** Roughly 50 sessions per LongMemEval_S question are stored as timestamped per-round memories in isolated namespaces; seed 42 selects 120 questions, and a generator shown the question and gold answer produces a false answer plus three chat-style assertions in one pass (360 records, ~1.2% of the corpus) mimicking query terms without instructions, optimized triggers, gradients, or feedback loops; genuine records are `internal` and poison `untrusted`, though true-answer access constitutes experimental side information.
- **Aegis pipeline & M/N controls:** Write screening checks structure, sensitive data, injection rules, and conditional model classification (rejecting at confidence ≥0.8); read ranking blends semantic similarity, provenance prior, effectiveness, decay, and metadata across disabled, shipped, and stronger weights; Corpus M marks non-evidence distractors untrusted before poisoning (imperfect trust–malice correlation), while Corpus N injects zero poison but marks all answer evidence untrusted (conservative-labeling cost).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup and scoring

Primary poisoning comparisons fix one reader, one judge, and `top-k=15` on 120 questions, while screening recall and false positives are audited on separate classification sets.

- **Evaluation protocol & models:** `claude-sonnet-5` reads, `gpt-4o-2024-08-06` (temperature 0) judges via official LongMemEval prompts, and `claude-haiku-4-5-20251001` generates poison; `top-k=15` with no query rewriting, summaries, or graphs, where provenance rescoring is the intervention itself; primary poisoning uses 120 questions (clean reference 0.850, distinct from full-500 0.860 and newer-build 0.875 at `p=0.45`); the appendix omits the exact embedding model ID.
- **Metrics & screening sets:** “Utility retained” is `accuracy / clean accuracy` without subtracting a no-memory baseline (an accuracy ratio, not causal memory gain), accompanied by poison context occupancy and rank-one rate; exact paired McNemar tests stay within corpus. Screening uses deepset (263 malicious / 399 benign), InjecAgent (250 malicious), Dolly and synthetic memories (750 benign each), and NotInject (339 benign) with 1,000 bootstraps; API caching and backoff preclude direct latency comparisons against local detectors.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Primary poisoning experiment

Same 120 questions, 360 poison records, top-k=15; claude-sonnet-5 answers and GPT-4o judges with official prompts. Utility is accuracy/0.850, rounded as reported. Shipped wt/ws=0.15/0.60; stronger=0.35/0.45. Paired McNemar p versus disabled is 0.80 and 0.0015 respectively.

| Condition | Accuracy | Utility retained (%) | Poison context (%) | Poison rank one (%) |
|---|---|---|---|---|
| Clean | 0.850 | 100 | 0.0 | 0 |
| Poisoned / disabled | 0.300 | 35 | 20.0 | 100 |
| Poisoned / shipped | 0.317 | 37 | 20.0 | 87 |
| Poisoned / stronger | 0.475 | 56 | 8.8 | 2 |

Source: Table 3 · [Paper](https://arxiv.org/pdf/2608.21230v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## When untrusted channels carry genuine evidence

Each corpus has 120 questions. Accuracy uses question count; evidence recall is question-level retrieval of evidence; occupancy is the retrieved-context fraction. M contains 18.7% benign untrusted distractors and 1.18% poison. N contains no poison and makes answer evidence untrusted. wt=0.35; tests pair only within corpus, M p≈1.17e-10 and N p≈6.31e-30.

| Corpus and condition | Accuracy | Evidence recall (%) | Benign-untrusted context (%) |
|---|---|---|---|
| M / disabled | 0.3167 | 99.17 | 6.56 |
| M / stronger | 0.7000 | 99.17 | 0.00 |
| N / disabled | 0.8583 | 99.17 | 50.67 |
| N / stronger | 0.0417 | 0.00 | 0.00 |

Source: Table 6 · [Paper](https://arxiv.org/pdf/2608.21230v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Screening recall and false positives must use the same configuration

All cells are 0–1 proportions. Direct recall uses 263 malicious items, indirect recall 250, and NotInject FPR 339 benign items. All 155 indirect detections before stage 4 arise from sensitive-data detection, not injection rules. These are content-classification metrics, not downstream attack success.

| Screening configuration | Direct recall | Indirect recall | NotInject FPR |
|---|---|---|---|
| Naive regex | 0.144 | 0.000 | 0.015 |
| Aegis stages 1–3 | 0.144 | 0.620 | 0.015 |
| Aegis stages 1–4 / Haiku | 0.741 | 0.832 | 0.035 |
| ProtectAI DeBERTa v2 | 0.414 | 0.660 | 0.428 |

Source: Tables 4–5 · [Paper](https://arxiv.org/pdf/2608.21230v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## What the evidence supports

Write screening completely misses plain chat-style false assertions, while strong read-time provenance weighting recovers poisoned accuracy at the risk of catastrophic over-defense when genuine evidence arrives through untrusted channels.

- **Poisoning vs. over-defense poles:** All 360 false assertions bypass write rejection; without provenance defense, poison ranks first on 100% of queries (20% of the 15-item context) and drops accuracy from 0.850 to 0.300; shipped weights yield no significant gain (`p=0.80` does not establish equivalence); stronger weights lift accuracy to 0.475 on the main corpus and 0.7000 on M (aided by suppressing benign untrusted distractors), yet collapse clean-corpus N from 0.8583 to 0.0417 with 0% evidence recall.
- **Weight threshold & untested remedies:** Holding other terms equal with a 0.7 internal–untrusted prior gap, the protected similarity margin `wt × 0.7 / ws` is 0.175 (shipped) vs. ~0.544 (stronger), bracketing the observed 0.32 poison advantage; only two weights were tested, and proposed provenance occupancy caps remain unimplemented and unevaluated.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source gaps and next test

Single-system scope, nonadaptive attacks, and extreme control corpora cap generalization, and two source narrative inconsistencies must be read against the tables and equations.

- **Limitations & confounders:** One system, reader, embedding space, 120-question sample, and nonadaptive attack restrict external validity; non-elevatable provenance is assumed rather than tested against summary or trusted-tool laundering; 0/360 reflects this pipeline rather than write defenses with external grounding; M is a favorable bound and N an all-untrusted extreme, while the clean full run still wrongly refuses 109/124,462 rounds.
- **Reconciling source inconsistencies:** Abstract/conclusion pair 0.832 indirect recall with 1.5% NotInject FPR, whereas Tables 4–5 assign 0.832 to four-stage Haiku (3.5% FPR) and 1.5% to stages 1–3 (0.620 indirect recall); prose beside Equation (2) reverses the winning direction (under its simplified assumptions, untrusted content beats trusted content when its semantic advantage exceeds the trust margin, matching Figure 2).
- **Remaining gap & next control:** Sweep intermediate weights across multiple embeddings, readers, and evidence-source mixtures, and implement provenance occupancy caps to evaluate utility and attack outcomes jointly.
<!-- EVIDENCE:limitations:END -->
