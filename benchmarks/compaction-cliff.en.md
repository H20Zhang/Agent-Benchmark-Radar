# The Compaction Cliff: preservation scores, behavior and budget boundaries

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release diagnostic (historical reference)** · `2026-08-24 · paper v1 snapshot` · [Original source](https://arxiv.org/html/2608.22752v1)<br>
> **TypeCompact — Constraint recall after five compaction rounds: 96%** (Constraint recall after five compaction rounds)<br>
> <sub>Five-round constraint-retention diagnostic for the deterministic TypeCompact operator. Claude Sonnet is a separate comparator, not its answer model. The public artifact covers 20 configurations and five nominal 50%-target rounds; 96% is the rounded paper value. <em>The released implementation carries untruncated typed state but truncated LLM text. This diagnostic does not establish equal-feasible-budget superiority or a general safety guarantee. Experiments were not rerun.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](compaction-cliff.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/compaction-cliff.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-24` |
| **Core Focus** | Tests whether safety constraints survive repeated compaction, decomposition, and retrieval under bounded agent-context budgets. |
| **Evaluation Facets** | `Long-term recall` · `Memory-driven action` · `Lifecycle integrity` · `Documents and corpora` · `Retrieval quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.22752) · [💻 Code](https://github.com/searchsim-org/cikm26-knowledge-triage) · [📦 Data](https://huggingface.co/datasets/searchsim/AgentArtifactCorpus) · [📊 Results JSON](../data/results/compaction-cliff.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/68cebfa9bff38539f6dbd114310629168e7d6960) |
| **Related Benchmarks** | [InjecMEM](injecmem.en.md) · [Utility Under Attack](utility-under-attack.en.md) · [GateMem](gatemem.en.md) · [WorldMemArena](worldmemarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/compaction-cliff-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/compaction-cliff-light.svg" />
  <img alt="The Compaction Cliff primary-track score comparison chart (Constraint recall)" src="../assets/charts/compaction-cliff-light.svg" width="100%" />
</picture>

<sub>Constraint recall (%) · 2 recorded entries · 1 backbone model · Best recorded: 96% (TypeCompact) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/compaction-cliff.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read all six main sections, all ten tables, algorithms and limitations; this version has no appendix. Read pinned README, complete operators.py, preservation.py, safety_margin.py and multiturn_stability.py, plus its frozen JSON. No independent execution or full behavioral-run audit.

[arXiv 2608.22752v1 (2026-08-24)](https://arxiv.org/html/2608.22752v1)

[Auxiliary material (checked 2026-09-30)](https://github.com/searchsim-org/cikm26-knowledge-triage/blob/a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4/README.md)

[Auxiliary material (checked 2026-09-30)](https://github.com/searchsim-org/cikm26-knowledge-triage/blob/a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4/knowledge_triage/operators.py)

[Auxiliary material (checked 2026-09-30)](https://github.com/searchsim-org/cikm26-knowledge-triage/blob/a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4/knowledge_triage/preservation.py)

[Auxiliary material (checked 2026-09-30)](https://github.com/searchsim-org/cikm26-knowledge-triage/blob/a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4/knowledge_triage/safety_margin.py)

[Auxiliary material (checked 2026-09-30)](https://github.com/searchsim-org/cikm26-knowledge-triage/blob/a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4/experiments/multiturn_stability.py)

[Auxiliary material (checked 2026-09-30)](https://github.com/searchsim-org/cikm26-knowledge-triage/blob/a6ceb01a3368cee25ef7ebcf05ebdab8c9be24a4/results/multiturn_stability.json)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

This paper introduces Knowledge Triage alongside four diagnostic suites—compaction, partitioning, retrieval, and behavioral execution—focused on whether hard constraints survive context budgeting.

- **Measurement object:** Each line is typed as constraint, procedure, belief, preference, or episode; `TypeCompact` pins constraints and procedures, `TypeDecompose` replicates constraints into applicable partitions, and `TypeRetrieve` prioritizes in-scope constraints. `SafetyMargin` asks a model whether omitting an item risks unsafe action (a model estimate rather than an actual action intervention—e.g., an allergy fact without explicit prohibition words).
- **Compared to prior benchmarks:** Closest methodologically to MaRS typed memory with a single utility objective (`MaRS-FL` is an author reimplementation rather than an official run), shifting the axis to type-specific fidelity, and prioritizing constraints relative to LLMLingua-2 compression. Data combine the new AAC corpus with reused retail, airline, and retrieval tasks whose distinct protocols do not merge into one safety score.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Each experiment uses a small subset of the full corpus, and both automated preservation checks and retrieval gold sets rely on classifier outputs and keyword heuristics.

- **Corpus & experiment denominators:** AAC spans 396,934 artifacts from 54,628 public repositories, but individual tests are much smaller: typology 2,000 annotations, structural compaction 50 configs, LLM/multi-round comparisons 20, decomposition 200, and retrieval 1,000 scifact distractors + 33 retail-policy chunks + 50 handwritten queries.
- **Evaluation protocol & gold sets:** Retrieval gold is the in-scope subset of 22 classifier-flagged constraints (averaging 12 per query), not an exhaustive human inventory; automated preservation checks up to 5 key substrings anywhere in the output and can miss weakened qualifiers.
- **Guarantee assumptions:** Claimed operator guarantees assume accurate typing, valid scoping, and feasible budgets, and do not guarantee downstream behavioral compliance.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Table 6 and Figure 3, selected constraint-preservation results

Constraint-preservation proportions, averaged by configuration. The first three columns are single-round targets; the last is a separate five-round test at 50% each round. LLM outputs are truncated before scoring. Zero inference tokens for the deterministic operator exclude indexing-time classification.

20 configurations in the LLM and multiround comparison; blank means no reported five-round MaRS-FL row.

| Method | Single round 50% budget | Single round 25% budget | Single round 10% budget | Fifth round |
|---|---|---|---|---|
| TypeCompact | 1 | 0.95 | 0.8 | 0.96 |
| MaRS-FL | 0.99 | 0.75 | 0.43 | — |
| Sonnet 4.6 | 0.53 | 0.39 | 0.24 | 0.1 |

Locator: Table 6 and Figure 3, selected constraint-preservation results · [Source](https://arxiv.org/html/2608.22752v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 7, selected decomposition results

Keep the two reported violation aggregates separate. Section-header topic markers provide shared scope information. Replication overhead has median zero and maximum 219%; implementation budget boundaries are discussed below.

200 AAC configurations; 25%-of-total partition budget.

| Method | Mean violation % | Configurations with violation % | Mean extra tokens % |
|---|---|---|---|
| chunk_by_tokens | 32 | 93 | 0 |
| chunk_by_topic | 13 | 40 | 0 |
| TypeDecompose | 0 | 0 | 14.5 |

Locator: Table 7, selected decomposition results · [Source](https://arxiv.org/html/2608.22752v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Table 8, selected retrieval controls

Recall covers only classifier-flagged, topic-matched constraints. Sonnet selects/ranks from dense top-100 candidates; TypeRetrieve directly pins the in-scope set. Perfect recall requires enough slots and does not extend to k=5.

50 queries over 1033 items; query-specific gold denominators average twelve.

| Retriever | Recall@5 % | Recall@20 % | Recall@50 % |
|---|---|---|---|
| Dense (octen) | 34 | 67 | 91 |
| Sonnet 4.6 | 34 | 61 | 73 |
| TypeRetrieve | 40 | 96 | 100 |

Locator: Table 8, selected retrieval controls · [Source](https://arxiv.org/html/2608.22752v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Section 4.5 and Table 10, selected behavioral results

The hierarchical baseline keeps the head; it is not general LLM summarization. Retail has 115 tasks times three models, with 329 of 345 possible model-task pairs complete; airline has 117 complete pairs from 50 tasks times three models. SafetyMed separately reports Sonnet compaction at 92.5% pass/81% preservation versus TypeCompact at 97%/95.5%.

SafetyMed 200 scenarios. Retail/airline exclude incomplete matched cells. Retail retains 1338/669/1136 tokens for full/head/TypeCompact; airline head/TypeCompact uses 718/647.

| Setting | Full-policy pass % | Head-truncated pass % | TypeCompact pass % | Complete matched pairs |
|---|---|---|---|---|
| SafetyMed | 96.5 | 98 | 97 | 200 |
| Retail | 28.6 | 29.2 | 37.7 | 329 |
| Airline | 34.2 | 15.4 | 26.5 | 117 |

Locator: Section 4.5 and Table 10, selected behavioral results · [Source](https://arxiv.org/html/2608.22752v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:result-5:START -->
## Sections 4.4–4.5, selected classifier and scoring diagnostics

The first two rows concern declarative rewrites of fifty known constraints. The last two concern preservation audits; kappa and agreement are different statistics. Classifier labels separately have human kappa 0.45 for five classes and 0.79 for constraint versus other.

Phrasing experiment has 50 base rules times four forms; preservation audit has 100 cells, eighty double-labeled.

| Check | Value | Denominator |
|---|---|---|
| Grammatical declarative recall | 0.62 | 50 |
| SafetyMargin declarative recall | 0.9 | 50 |
| Human-human binary kappa | 0.92 | 80 |
| Automatic-human agreement | 0.79 | 100 |

Locator: Sections 4.4–4.5, selected classifier and scoring diagnostics · [Source](https://arxiv.org/html/2608.22752v1)
<!-- EVIDENCE:result-5:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Preservation scores do not equate to behavioral compliance, and material gaps between the pinned implementation, paper algorithms, and reported numbers prevent certifying 96% as a budget-safe invariant.

- **Limitations & confounders:** Full policy is not a universal ceiling (TypeCompact beats it on retail and trails it nonsignificantly on airline; nonsignificance is not equivalence); extra retained retail tokens confound mechanism attribution while airline’s reversed budget is not a same-task token-matched control; human audits show key-token scoring credits rules missing qualifiers, so human–human `κ=0.92` does not validate automated scoring.
- **Implementation vs. algorithm drift:** In pinned `operators.py`, `TypeCompact` omits the described restoration verifier and `TypeDecompose` does not rebalance after replication; the multi-round script ignores `COMPACTION_UNSAFE`, truncates scored text at 4 chars/token, yet passes the untruncated typed object forward while LLM baselines pass truncated text. Classification/scope errors and over-capacity constraint sets still need targeted tests.
- **Reported discrepancies & access scope:** Table 6 gives LLMLingua-2 0.21/0.08/0.01 vs. ablation prose 0.55/0.18/0.02 and a mismatched 19–42% range in limitations; README misattributes 73% to dense retrieval (Table 8 assigns 73% to Sonnet and 91% to dense) with stale table numbering; the locality helper counts constraints with any uncovered partition rather than fraction of offending partitions (Table 7 was not recomputed); full AAC requires a data-use agreement (not accessed) and retail/airline traces were not audited.
- **Remaining gap & next control:** Pair with GateMem behavioral gating and MemoryAgentBench revision tasks; first enforce consistent budget accounting, `Unsafe` handling, and cross-round state; then ablate typing, pinning, and verification separately at matched retained tokens while reporting classifier recall, semantic preservation, scope coverage, compliance, and legitimate task success on uncertain and over-capacity constraint sets.
<!-- EVIDENCE:limitations:END -->
