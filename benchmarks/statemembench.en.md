# StateMemBench: From recalling facts to maintaining operative state

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release diagnostic (historical reference)** · `2026-08-20 · paper v1 snapshot` · [Original source](https://arxiv.org/abs/2608.19652)<br>
> **StateMem / DeepSeek — State score: 36.3%** (Same-backbone DeepSeek state-maintenance score)<br>
> <sub>A state-memory configuration under the specified model, not a full cross-model or cross-protocol winner. <em>From a previously curated original-paper record, for historical reference; not rerun in this update and not current SOTA.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](statemembench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/statemembench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-20` |
| **Core Focus** | Isolates state tracking under cross-session revisions by scoring whether an answer uses the currently operative state, a superseded state, or fails for another reason. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Conversation and long histories` · `Answer quality` · `Retrieval quality` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.19652) · [📊 Results JSON](../data/results/statemembench.json) · [📚 Citations: 10](https://www.semanticscholar.org/paper/98c0706a65d781a3b7b726811151d0176e1cefb6) |
| **Related Benchmarks** | [LongMemEval](longmemeval.en.md) · [membench (staleness)](membench-staleness.en.md) · [OmniMemBench](omnimembench.en.md) · [LongMemEval-V2](longmemeval-v2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/statemembench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/statemembench-light.svg" />
  <img alt="StateMemBench primary-track score comparison chart (State accuracy)" src="../assets/charts/statemembench-light.svg" width="100%" />
</picture>

<sub>State accuracy (%) · 11 recorded entries · 2 backbone models · Best recorded: 37.3% (StateMem (w/o dependency propagation) / DeepSeek-V4-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/statemembench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

The full primary paper was read for methods, setup, results and limitations; experiments were not independently reproduced.

Read Sections 1–7 and Appendices A–I: cross-benchmark error labeling and human audit, symbolic scenarios and validation, all StateMem prompts, the answer wrapper and matched control, costs and all supplemental results. Reviewed the August 20, 2026 first version without reproducing code. Conflicting tables remain unresolved.

[Full primary paper](https://arxiv.org/pdf/2608.19652v1) · 2608.19652v1
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## Relation to neighboring evaluations

StateMemBench separates selecting a stale value (drift) from generic errors, using deterministic replay to test operative state maintenance.

- **Compared to prior benchmarks:** LongMemEval already includes knowledge updates and MemoryAgentBench tests ordered fact edits, whereas StateMemBench scores stale-target drift explicitly; relative to concurrent STALE, conflicts and dependencies are stated explicitly so implicit-relation discovery is not confounded with state maintenance; unlike conventional dialogue state tracking, it grades final decisions without imposing a fixed slot schema.
- **Anti-traps & provenance scope:** Anti-traps require keeping an earlier value when still valid, defeating an always-pick-latest heuristic; this is a measurement-coordinate comparison, with LongMemEval and LoCoMo used strictly as external generalization tests.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

Symbolic event programs with deterministic replay define operative ground truth, then dialogue rendering and adversarial filtering select drift-inducing scenarios.

- **Measurement object:** Symbolic programs combine rules, updates, scoped exceptions, commitments, and retractions; traps (status, salience, sequence, compound, anti-trap) arise wherever lazy heuristics (latest mention, most frequent value, cached derivation) disagree with replay. Public research, shopping, and finance texts supply surface entities only while state values are sampled independently; Sonnet-4.6 renders dialogues validated via strong-reader accuracy (≥2/3 with relevant sessions) and weak-reader full-history trapping (≥3/5 drift or anti-trap retention).
- **Scale & illustrative case:** Short Set A has 190 scenarios (18 sessions, median 165 turns, ~3,000 tokens, 1 probe each) and Long Set B has 44 scenarios merging three trap threads (~38 sessions, median 599 turns, 7,000–15,000 tokens, 3 probes each), totaling 234 scenarios and 322 graded probes. For example, changing a weekly order from 10 packs (20 over two weeks) to 7 requires recomputing 14 rather than echoing cached 20; hidden grading pools hold gold, drift target, and distractors without showing options to the answerer.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup and scoring

StateMem performs per-turn structured encoding plus deterministic dependency traversal, evaluated under single-run matched backbones with three joint outcome metrics.

- **StateMem pipeline & cost:** One encoder call per turn produces structured units (content, priority, provenance, dependencies); superseded units become inactive while kept for audit, deterministic traversal flags affected downstream units for recheck without extra LLM calls, and one answer call recomputes from active state—totaling ~165–600 encoder calls per scenario (far more compute than one long-context call).
- **Evaluation protocol & backbones:** Matched Qwen-3.5-9B or DeepSeek-V4-Flash backbones (thinking off, temperature 0, single run) with a fixed DeepSeek-V4-Pro judge; retrieval uses `k=10` on StateMemBench and `k=20` on LongMemEval/LoCoMo.
- **Metrics & judge coverage:** Accuracy is current-state answers divided by probes; drift rate divides targeted stale answers by all probes (not errors); off-pool responses must accompany drift so abstentions do not look artificially resistant. Deterministic word-boundary matching covers ~28% of answers (94.1% judge agreement), leaving most free-form answers to the model judge.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Full set: accuracy, drift and off-pool responses

DeepSeek-V4-Flash, thinking off, temperature zero, DeepSeek-V4-Pro judge; 190 short and 132 long probes, total 322. Accuracy is a 0–1 proportion; drift also uses 322 as denominator. Other in-pool distractor answers are omitted, so displayed counts need not sum to 322.

| Method | Correct /322 | Accuracy | Drift /322 | Off-pool count |
|---|---|---|---|---|
| Long-context | 48 | 0.149 | 206 | 64 |
| Dense | 66 | 0.205 | 177 | 66 |
| A-Mem | 64 | 0.199 | 181 | 72 |
| StateMem | 117 | 0.363 | 158 | 36 |
| StateMem without dependency propagation | 120 | 0.373 | 157 | 36 |

Source: Tables 3 and 14 · [Paper](https://arxiv.org/pdf/2608.19652v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## State-chain contribution with matched context

Frozen 60-probe set, 30 short and 30 long probes from 22 long scenarios. Units are percent correct, k=10; each store is built once with identical retrieved chunks and a fixed DeepSeek-V4-Pro judge. Control and wrapper both see transcript plus retrieval and use one answer call with a maximum 250-word preliminary section. Backend-alone sees retrieval only. Its entire gain cannot be attributed to state structure.

| Backbone / backend | Backend alone (%) | Matched control (%) | State wrapper (%) |
|---|---|---|---|
| Qwen-3.5-9B / Mem0 | 25.0 | 28.3 | 56.7 |
| DeepSeek-V4-Flash / Mem0 | 28.3 | 56.7 | 71.7 |
| Qwen-3.5-9B / BM25 | 20.0 | 31.7 | 56.7 |
| DeepSeek-V4-Flash / BM25 | 21.7 | 48.3 | 70.0 |

Source: Table 6; Appendices F.2–F.5 · [Paper](https://arxiv.org/pdf/2608.19652v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the evidence supports

Explicit state maintenance substantially improves DeepSeek accuracy over retrieval baselines, yet nearly half of probes still drift and neither component gains nor external recall preservation hold uniformly.

- **Main results & ablations:** On DeepSeek, StateMem lifts accuracy from 0.205 to 0.363, but removing dependency propagation scores higher (0.373) due to over-propagation on anti-traps; on Qwen, StateMem (0.233) vs. GraphRAG (0.224) gives paired `p=0.82`, showing no significant advantage.
- **External trade-offs:** DeepSeek StateMem vs. full-context scores 0.656/0.666 on LongMemEval and 0.592/0.587 on LoCoMo, while Qwen LoCoMo drops to 0.566 vs. 0.612, ruling out an unconditional “no recall loss” claim.
- **Wrapper control & cost:** Relative to the transcript-matched control, the state wrapper adds ~155 input and 169–188 output tokens with zero extra calls; relative to a bare backend it adds full history (~8,600 median tokens here; ~87,000 on LongMemEval), and the 60-probe set overweights anti-traps so it cannot be pooled with the 322-probe leaderboard.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source gaps and next test

Co-designed trap semantics, backbone/judge limits, and unresolved table discrepancies bound causal and cross-benchmark interpretation.

- **Limitations & confounders:** Because trap policies and StateMem are co-designed, authors treat own-benchmark margins as optimistic upper bounds; short vs. long sets also alter thread and category mixes rather than isolating length; small-to-mid backbones, same-family DeepSeek judging, Claude rendering, single runs, 16,384-token truncation on 35B Qwen, and integration sensitivity for LightMem/MemoryOS limit generalization; a small human audit flags less drift than model judges.
- **Unresolved table conflicts:** The wrapper subset comprises 30 short probes plus 30 probes from 22 long scenarios (not 30 full long scenarios); Appendix Table 12’s Dense-alone category rates (~5% Qwen, 0% DeepSeek) conflict with Table 6’s 21.7%/31.7% on the stated same 60 probes (kept unmerged), and some Qwen grading-drop notes misalign with full-table denominators (hence the cleaner DeepSeek rows above).
- **Remaining gap & next control:** Preregister unseen revision mechanisms, match complete input context and cost, and evaluate answer models independent of scenario filtering.
<!-- EVIDENCE:limitations:END -->
