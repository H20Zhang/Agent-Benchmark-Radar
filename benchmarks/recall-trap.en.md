# Recall Trap: file coverage versus repair success under fixed context slots

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-10` · [Original source](https://arxiv.org/abs/2608.14838)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](recall-trap.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/recall-trap.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-10` |
| **Core Focus** | Validity audit showing that higher file recall can reduce downstream repair success under a fixed-slot code-retrieval protocol. |
| **Evaluation Facets** | `Relevance and recall` · `Trajectory diagnosis` · `Code and research workspaces` · `Retrieval quality` · `Execution success` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.14838) · [📦 Data](https://doi.org/10.5281/zenodo.21879550) · [📊 Results JSON](../data/results/recall-trap.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/c52dfaa3162a810616024f6fa153c5bd3de28d0d) |
| **Related Benchmarks** | [MC-Search](mc-search.en.md) · [BrowseComp-Plus_CM](browsecomp-plus-cm.en.md) · [ClaimProbe](claimprobe.en.md) · [AgenticRAGTracer](agenticragtracer.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/recall-trap-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/recall-trap-light.svg" />
  <img alt="The Recall Trap primary-track score comparison chart (ON resolved (%))" src="../assets/charts/recall-trap-light.svg" width="100%" />
</picture>

<sub>ON resolved (%) · 5 recorded entries · 2 backbone models · Best recorded: 41.5% (DENSE-1 · [−0.9, +8.6] / GPT-5.6 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/recall-trap.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked selected results; no independent experiment reproduction.

Read all twenty-four pages, statistics and validity discussion, and Appendices A–D covering artifact handles, registration chronology, incompatible models and the fifteen-entry hypothesis registry; visually checked the result tables on pages 10 and 12. The archive was not executed and commit chronology was not independently audited.

[arXiv 2608.14838v1 · 2026-08-14](https://arxiv.org/pdf/2608.14838v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

Recall Trap directly toggles per-file deduplication (ON vs. OFF) inside a fixed 12-slot code-context pack to measure its net effect on executable SWE-bench Verified repair.

- **Measurement object & construction:** Issues and retrieved code fill 12 fixed chunk slots; the model emits single-shot SEARCH/REPLACE edits evaluated in pristine Docker repos. For a boundary-condition fix, ON keeps one top chunk per file (~12 files) while OFF keeps raw ranks (multiple chunks across ~5 files), trading file-name hit rate against exposing the full function body to edit.
- **Intervention boundary:** The contrast estimates the total packing-policy effect—sharing candidate pools and rankers does not yield identical served ranks, content, or token counts across ON and OFF.
- **Compared to prior benchmarks:** Compared to Levy et al.’s fixed-length multi-document interference study, eRAG’s task-based retrieval evaluation, and RGFL’s right-file/wrong-lines analysis, this work isolates a within-service deduplication switch scored by executable tests (complementing ContextBench’s cross-system correlations), though it jointly alters file count, depth, positions, and distractors without isolating a single mediator.

[Source](https://arxiv.org/pdf/2608.14838v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Main runs hold the fused retriever and 12-slot budget constant and report paired resolve rates with repository-clustered intervals.

- **Evaluation protocol & controls:** The main retriever fuses Qwen3-Embedding-8B, lexical, and graph signals with fixed chunker, embeddings, weights, and 12 slots. Runs are single-shot, tool-free, temperature 0.2, with 6,000 output tokens for non-reasoning arms and 16,000 (plus a 2,000 reasoning cap) for repaired DeepSeek runs (Qwen’s 32,000 revision is noted below). Mean ON/OFF inputs are 1,451/1,525 tokens—slots, not tokens, are pinned.
- **Scoring & retrospective diagnostics:** Empty patches and retained harness errors fail, while never-generated items are excluded pairwise (giving model-specific n). Resolve rate uses paired n alongside McNemar tests and repository-clustered CIs; anchor dose relies on gold pre-image patch lines and is a post-hoc diagnostic rather than an answer-free deployment signal.

[Source](https://arxiv.org/pdf/2608.14838v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Effect size and evidence boundaries for the same packing switch

SWE-bench Verified, twelve slots, one tool-free completion, official executable tests; empty patches remain failures. Absolute cross-model scores are not a capability ranking. DENSE-1’s interval includes zero. Denominators are paired n, not submitted patches only.

| Model/retriever | Paired n | ON resolved (%) | OFF resolved (%) | OFF−ON (pp) | Repository-cluster 95% CI (pp) |
| --- | --- | --- | --- | --- | --- |
| gpt-5.6-sol / fusion | 500 | 39.2 | 46.8 | +7.6 | [+0.8, +13.1] |
| Qwen3.6-27B / fusion | 499 | 9.2 | 12.8 | +3.6 | [+0.9, +4.9] |
| gpt-5.6-sol / DENSE-1 | 494 | 41.5 | 47.2 | +5.7 | [−0.9, +8.6] |

Source location: Section 5.1 and Figure 2, PDF pp. 10–11 · [Source](https://arxiv.org/pdf/2608.14838v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Retriever and tool boundaries constrain generalization

BM25 remains twelve-slot single-shot, with clustered CI [−5.8, −0.3]. Read-enabled execution permits ten turns and further file reads; McNemar p=0.45, 80%-power MDE 4.5 pp. Models and harnesses differ, so absolute rates are not comparable and nonsignificance is not exact equivalence.

| Condition | Paired n | ON resolved (%) | OFF resolved (%) | OFF−ON (pp) |
| --- | --- | --- | --- | --- |
| gpt-5.6-sol / BM25 / single-shot | 500 | 37.2 | 34.0 | −3.2 |
| sonnet-5 / fusion / Read-enabled | 499 | 65.9 | 64.5 | −1.4 |

Source location: Sections 5.3, 5.5 and 6.2, PDF pp. 12,14,18 · [Source](https://arxiv.org/pdf/2608.14838v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, limitations and next experiment

Core fusion contrasts favor turning file deduplication off, yet retriever/tool reversals and logging/registration ambiguities bound generalization.

- **Limitations & confounders:** Core gpt and Qwen contrasts stay positive under repository clustering and both-nonempty conditioning, but DeepSeek’s conditional p=0.49 points to patch-producibility effects and DENSE-1’s clustered CI crosses zero. BM25’s reversal refutes a universal “fewer files always win” rule; Read-enabled agents also switch models, blocking tool-only attribution. Gold-line coverage, distractor removal, and contiguity stay entangled (random per-file selection only rejects bad-argmax), and SWE-PolyBench (+2.59 pp over 617 pairs, p=0.056) misses its 95% gold-validity floor.
- **Logging & registration caveats:** Index recall (0.666→0.817) differs from gold-file presence in served packs (ON=0.878, OFF=0.806). Original gpt responses were unlogged, so the apply funnel comes from a separate replication (+6.4 pp cannot replace +7.6 pp). Appendix B qualifies original gpt/DeepSeek commits as same-day designs and DENSE-1 as post-hoc, and conflicting budget descriptions for Qwen K=12 prevent merging K=4, 12, 40 into one matched curve.
- **Remaining gap & next control:** Fix file sets, token counts, and positions while independently varying within-file depth, contiguity, and gold-line exposure, adding budget-matched parent-expansion and larger-chunk controls. Run a same-model single-shot vs. Read factorial on post-cutoff cross-file repairs, reporting resolve rate, empty-patch rate, actual input cost, clustered CIs, and per-instance exclusions together.

[Source](https://arxiv.org/pdf/2608.14838v1)
<!-- EVIDENCE:limitations:END -->
