# SCALE-QA: Reconstructing the operative episode in interleaved dialogue

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release result (historical reference; not a best claim)** · `2026-08-26 · paper v1 snapshot` · [Original source](https://arxiv.org/abs/2608.25655)<br>
> **Full Context / GPT-4o-mini — Accuracy: 29.8%** (128K Full Context accuracy)<br>
> <sub>Original full-context baseline, not a launch winner inferred from one recorded score. <em>From a previously curated original-paper record, for historical reference; not rerun in this update and not current SOTA.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](scale-qa.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/scale-qa.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-26` |
| **Core Focus** | Evaluates whether memory systems reconstruct the causally relevant earlier episode from flat, unsegmented, mixed-topic conversational threads when a later task decision depends on dormant local constraints. |
| **Evaluation Facets** | `Long-term recall` · `Conversation and long histories` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.25655) · [💻 Code](https://github.com/LordTARN1SHED/SCALE-QA) · [📊 Results JSON](../data/results/scale-qa.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/c73b59d446d064835acc4f499b12ae0b33c647de) |
| **Related Benchmarks** | [WorldMemArena](worldmemarena.en.md) · [BEAM](beam.en.md) · [LoCoMo](locomo.en.md) · [LongMemEval](longmemeval.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/scale-qa-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/scale-qa-light.svg" />
  <img alt="SCALE-QA primary-track score comparison chart (Accuracy)" src="../assets/charts/scale-qa-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 9 recorded entries · 3 backbone models · Best recorded: 80.2% (TSIM / Gemini 2.5 Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/scale-qa.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

The full primary paper was read for methods, setup, results and limitations; experiments were not independently reproduced.

Read Sections 1–9 and Appendices A–F: construction/human audits, runtime packing, TSIM implementation and configuration selection, all primary results/ablations, million-token diagnostic, transfer, statistics and costs. Reviewed the August 26, 2026 first version without executing code. Closed-loop evidence hit, independent exact-evidence recall and different sample sizes are kept distinct.

[Full primary paper](https://arxiv.org/pdf/2608.25655v1) · 2608.25655v1
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## Relation to neighboring evaluations

SCALE-QA shifts the measurement target from recovering a single personal fact to reconstructing the intact episode that governs a local-constraint decision inside an unsegmented chat stream.

- **Compared to prior benchmarks:** Closest to LongMemEval in embedding decisive evidence inside scalable chat distraction, but removes session/topic boundaries, replaces personal-fact QA with local-constraint task decisions, and adopts deterministic four-choice grading.
- **Provenance & failure overlap:** Uses newly authored, audited counterfactual scenarios rather than reusing LongMemEval items (LongMemEval serves as a separate transfer test); episode-integrity failures can coexist with retrieval misses, positional effects, and update errors rather than forming mutually exclusive classes.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

Counterfactual domain seeds expand into multi-turn dialogues with exact full-turn evidence spans, then pack into unsegmented noisy streams with intra-batch writeback.

- **Measurement object & dataset:** 5–10 human seeds per domain expand across 10 domains into 3,000 four-choice items (300/domain; 750 per A/B/C/D option; `codex` and `claude-code` partitions of 1,500 each are data labels, not evaluated methods). Fictional organizations, local policies, nonstandard IDs, and counterintuitive exceptions curb prior-knowledge shortcuts; machine filters pass 28.8% and three reviewers pass 84.3%, achieving exact full-turn alignment on all 4,346 evidence snippets (3,000/3,000). For example, a model-selection query depends on an earlier episode mandating a single consumer GPU/CPU and reduced budget rather than generic hardware advice.
- **Runtime packing & writeback:** Reported runs mix author seeds with WildChat whereas the public default uses UltraChat (reproduction requires the pinned WildChat rebuild and hashes); length is estimated at ~1.3 × whitespace words (~393,245 truth tokens total), packed into capacity-constrained batches (default 0.82 truth cap; 4 batches at 128k) with persistent answer writeback inside each batch and resets between batches.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup and scoring

TSIM segments turns into deterministic three-view episodes without LLM summarization, while evaluation separates full-3,000 accuracy from Quick100 latency and 400-item million-token diagnostics.

- **TSIM indexing & routing:** Embeds turns with `BAAI/bge-large-en-v1.5`, compares each turn to a recent-4-turn semantic center (threshold 0.70, +0.03 on model-to-user shifts, 120–320 estimated-token guards), and indexes raw turns, deterministic 1,200-char recency/ID episode summaries, and cluster summaries (no LLM summarization); retrieves 28/20/2 items, scores episodes, and feeds 5 episodes (up to 8 messages with 2-message overlap; clusters route only).
- **Evaluation protocol & tuning scope:** Main 16k–128k settings run all 3,000 questions across Gemma2:9b, Gemini 2.5 Flash, and GPT-4o-mini with one frozen TSIM config; tuning used 300 search, 600 confirmation, 200 answer-validation questions, and a full-set retrieval check, so the full result is not untouched blind testing, and consolidated generation caps are omitted.
- **Scoring definitions:** Accuracy is four-choice correctness (25% chance); `CL Hit` tracks expected-evidence presence along closed-loop trajectories (compare within backbone only); rationale cosine similarity is semantic overlap rather than correctness; exact-evidence `recall@5` checks whether five retrieved units cover all gold snippets; main API latency uses serial Quick100 and 1M uses a stratified 400-question subset.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Main comparisons at the 128k target

Each row uses 3,000 questions in the same four runtime batches with persistent writeback. Accuracy denominator is all questions; CL Hit is backbone-conditioned closed-loop evidence hit, not fixed-corpus recall comparable across backbones. Context is average answer-selected text, excluding all offline index views and construction cost.

| Backbone / method | Accuracy (%) | CL Hit (%) | Mean context tokens |
|---|---|---|---|
| Gemma2:9b / MemGPT | 60.1 | 62.6 | 2301.9 |
| Gemma2:9b / TSIM | 69.6 | 70.7 | 1060.8 |
| Gemini 2.5 Flash / MemGPT | 74.6 | 62.3 | 2349.6 |
| Gemini 2.5 Flash / TSIM | 80.2 | 67.9 | 1275.3 |
| GPT-4o-mini / Tuned Hybrid-Rerank | 56.2 | 63.5 | 3004.2 |
| GPT-4o-mini / TSIM | 73.8 | 74.2 | 1043.6 |

Source: Tables 2 and 29 · [Paper](https://arxiv.org/pdf/2608.25655v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Exact evidence and system costs

Recall@5 uses all 3,000 questions and checks complete evidence coverage by the union of five units. Co-containment uses only multi-snippet questions; its exact sample count is not given and must not be set to 3,000. Values are 0–1 proportions. Separate cost replay reports TSIM/Standard RAG at 6,281/5,554 vectors, 24.986/4.178 ms ingestion per turn, and 141.093/21.478 ms median retrieval, specific to this implementation/hardware.

| Retrieval unit | All-evidence recall@5 | Multi-snippet co-containment |
|---|---|---|
| Standard RAG chunk | 0.456 | 0.004 |
| Fixed 128-token window | 0.719 | 0.675 |
| Fixed 320-token window | 0.577 | 0.831 |
| TSIM episode | 0.810 | 0.890 |

Source: Tables 21 and 24 · [Paper](https://arxiv.org/pdf/2608.25655v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Separate sample for the million-token diagnostic

Gemini 2.5 Flash on a stratified 400-question subset at the 1M construction target, not the full 3,000 or the main-table latency sample. Input scale is in tokens, with TSIM showing selected context, excluding full pre-indexing costs.

| Method | Accuracy (%) | 95% Wilson interval (%) | Mean input scale | Serial latency (s) |
|---|---|---|---|---|
| Full Context | 87.2 | [83.6, 90.2] | 1.05M | 23.87 |
| TSIM | 96.5 | [94.2, 97.9] | ~1.3k | 2.16 |

Source: Section 6.4; Figure 5 · [Paper](https://arxiv.org/pdf/2608.25655v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## What the evidence supports

TSIM leads overall accuracy on all three backbones, yet domain exceptions, bundled baselines, and ingestion/retrieval overhead remain clear trade-offs.

- **Aggregate & domain contrasts:** On Gemini, TSIM leads MemGPT by 5.58 pp (paired bootstrap `[4.15, 6.97]`), yet trails MemGPT in software (85.3% vs. 91.7%) and daily life (81.3% vs. 83.7%); on GPT-4o-mini, a tuned hybrid-rerank chunk control (BM25 + BGE rerank + HyDE + RRF + parent windows + MMR) scores 56.2% vs. TSIM’s 73.8% (multi-component contrast); progressive ablation (26.2% → 43.4% → 55.5% → 74.2%) comes from a separate run from the main 73.8%.
- **Costs & transfer bounds:** Compact prompts trade off against higher ingestion and retrieval latency; the 1M diagnostic shows visible evidence does not guarantee rule application without generalizing to all natural million-token chats (and provider cache reuse shifts economics); LongMemEval’s 71.0% vs. 61.2% uses a full-set-selected config (transductive diagnosis rather than strict unseen-distribution generalization).
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source gaps and next test

Counterfactual filtering, short-dialogue human audits, closed-loop writeback coupling, and appendix accounting discrepancies bound external validity.

- **Limitations & confounders:** Counterfactual synthesis plus zero-shot-hardness and oracle-answerability filtering skew tasks toward local constraints rather than natural chat prevalence; the 300-item human audit inspects short dialogues (median 7 turns, ~136 tokens; 296/299 majority correctness, `κ=0.895`), not 128k noisy histories; four-choice scoring omits open-ended generation, clarification, tools, and partial credit; closed-loop writeback couples retrieval to prior answers across backbones.
- **Length & table accounting caveats:** Nominal 128k is a packing target rather than native provider token count (GPT-4o-mini full context averages 88,425 tokens at 128k and 29,938 at 16k); Appendix Table 28’s hit/miss × correct/wrong breakdown fails to sum to 100% or match main accuracy (Gemini TSIM gives 66.5/1.2/8.4/2.8 = 78.9%, with correct cells totaling 74.9% vs. 80.2%), preventing precise error attribution from that table.
- **Remaining gap & next control:** Test untuned natural long conversations with paired no-writeback vs. shared-writeback controls, match context budgets across episodes and windows, include amortized indexing cost, end-to-end latency, and repeated runs, and resample by batch as well as question to assess closed-loop state dependence.
<!-- EVIDENCE:limitations:END -->
