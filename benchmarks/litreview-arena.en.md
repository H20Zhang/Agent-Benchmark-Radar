# LitReview Arena / LitReviewBench / LitJudge

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release diagnostic (historical reference)** · `2026-07-01 · paper v1 snapshot` · [Original source](https://arxiv.org/abs/2608.21374)<br>
> **LitJudge — Spearman ρ: 0.792** (Correlation with expert utility judgments)<br>
> <sub>Evaluator correlation with human judgment, not a research-agent task score. <em>From a previously curated original-paper record, for historical reference; not rerun in this update and not current SOTA.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](litreview-arena.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/litreview-arena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-07-01` |
| **Core Focus** | Evaluates literature-review drafts through topic-matched expert pairwise judgments and an expert-calibrated judge. |
| **Evaluation Facets** | `Code and research workspaces` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.21374) · [💻 Code](https://github.com/VanellopeAsher/LitReview-Arena) · [📊 Results JSON](../data/results/litreview-arena.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/da4028dfa1824942b1d0cc86e10ad51f1af0f8d2) |
| **Related Benchmarks** | [BrowseComp-Plus](browsecomp-plus.en.md) · [Bright-Pro](bright-pro.en.md) · [LoHoSearch](lohosearch.en.md) · [ClaimProbe](claimprobe.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/litreview-arena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/litreview-arena-light.svg" />
  <img alt="LitReview Arena / LitReviewBench / LitJudge primary-track score comparison chart (Spearman ρ)" src="../assets/charts/litreview-arena-light.svg" width="100%" />
</picture>

<sub>Spearman ρ · 6 recorded entries · 3 backbone models · Best recorded: 0.792 (LitJudge / Qwen3-235B-A22B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/litreview-arena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

Read Sections 1–8 and impact statement; appendices inspected: A.1–A.11, complete protocols/prompts, specialized-system, backbone, biology and annotator analyses; visual checks: Figure 2 workflow and held-out-field radar inspected on rendered page 9. Not performed: No dataset/code audit or reconciliation of calibration splits and generation configurations

[arXiv 2608.21374v1 — arXiv 2608.21374v1; PDF margin dated 2026-07-01, inconsistent with identifier month; no date reconciliation](https://arxiv.org/pdf/2608.21374v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Compared to DeepResearch Bench’s automated report rubrics and SciArena’s broader scientific tasks, LitReview Arena topic-matches review experts to gather five-dimension preferences—making structure and research suggestions primary calibration signals while leaving factual verification separate.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

LitReview Arena pairs topic-matched expert pairwise votes with retrieval-calibrated LLM judging over AI literature reviews.

- **Measurement object & voting:** Topics come from 3,000+ OpenAlex AI surveys (2022–2025, >50 citations) converted into standardized requests. One hundred five researchers with AI paper-writing experience compare anonymous randomized drafts on coverage, claim support, structure, research suggestions, and overall utility (A/B/tie/both-bad with written rationales); ~3,000 five-dimensional judgments (not 15,000 independent raters) feed BT/Elo aggregation.
- **Judge calibration:** Qwen3-235B-based LitJudge retrieves up to three structure-similar battles, three content-similar battles, and three human-review gap anchors selected via MMR for relevance and diversity.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

The leaderboard spans humans and nine systems, but undisclosed generation settings, calibration split rules, and neutral-label scoring require care.

- **Evaluation protocol & disclosure gaps:** Generation prompts, tools/retrieval, dated versions, stopping budgets, per-pair denominators, and human-draft effort are incompletely disclosed, preventing matched-budget ablations. Five hundred battles support calibration/meta-evaluation with 20% held-out AI subfields, yet battle/topic disjointness, self-example exclusion, and same-topic anchor rules stay underspecified (Figure 2 explicitly depicts corresponding human reviews as anchor inputs).
- **Scoring & leaderboard rules:** Neutral expert labels receive 0.5 credit regardless of judge output (so “accuracy” is not standard four-class accuracy), Spearman measures system-ranking correlation rather than pairwise agreement, and the appendix specifies Elo 1,500, K=32, and half-wins for ties without fully detailing BothBad handling.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Expert relative ratings and generation tokens

Approximately three thousand five-dimensional expert judgments; exact per-system battle denominators are not given. Ratings are relative BT/Elo quantities, not percentages. Token counts are reported measured means without a clear input/output/tool breakdown; budgets are unmatched.

| System | Tokens per query thousands | Structure rating D3 | Research suggestions rating D4 | Overall rating D5 |
|---|---|---|---|---|
| Human | not reported | 1502.5 | 1521.5 | 1668.8 |
| GPT-5.2 | 38.096 | 1322.4 | 1272.7 | 1449.1 |
| Sonar Deep Research | 322.08 | 1262.1 | 1322.7 | 1285.9 |
| Claude Opus 4.5 | 5.49 | 1177.6 | 1099.9 | 1135.5 |

Source: Table 1 · [Paper](https://arxiv.org/pdf/2608.21374v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Calibration against equal-count random ICL

The five-hundred-battle calibration/meta-evaluation series has incompletely specified disjoint splits. Units are leaderboard Spearman correlations from −1 to 1, not battle accuracy. Random ICL uses the same example count.

| Qwen3-235B evaluator | D2 rank rho | D3 rank rho | D4 rank rho | D5 rank rho |
|---|---|---|---|---|
| Naive | 0.442 | 0.467 | 0.43 | 0.467 |
| Random few-shot ICL | 0.554 | 0.583 | 0.737 | 0.634 |
| LitJudge | 0.673 | 0.649 | 0.842 | 0.792 |

Source: Appendix A.8 Table 5 · [Paper](https://arxiv.org/pdf/2608.21374v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Human and judge agreement are not one ceiling

All values are zero-to-one; neutral expert labels always receive half credit in judge–expert scoring. Exact effective pair counts are unspecified. Judge–judge compares Qwen and DeepSeek-V3.2; neither pairwise agreement column is Spearman.

| Dimension | Judge-expert adjusted accuracy | Expert-expert accuracy | Judge-judge accuracy |
|---|---|---|---|
| D3 Structure | 0.598 | 0.639 | 0.747 |
| D4 Suggestions | 0.62 | 0.556 | 0.739 |
| D5 Overall | 0.606 | 0.861 | 0.747 |

Source: Table 3 · [Paper](https://arxiv.org/pdf/2608.21374v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

Win rates, Elo scores, and rank correlations operate on distinct scales and must not be conflated.

- **Win-rate & Elo bounds:** The 23.0% figure pools all nonhuman systems (208/904 decisive matches vs. humans, ties excluded) rather than the top model alone. GPT-5.2’s 1,449.1 vs. humans’ 1,668.8 is an interval-like Elo rating, not a ratio scale supporting a >60% agent advantage claim.
- **Calibration takeaway:** Qwen LitJudge lifts D5 leaderboard correlation from 0.467 to 0.792 (vs. 0.634 for equal-count random ICL), supporting task-matched calibration over that baseline without establishing 79.2% instance accuracy or human-level pairwise agreement.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

Preference rankings do not replace factual audits, and several prose statements contradict the paper’s own tables.

- **Limitations & confounders:** Expert preferences do not verify citations or facts, human reviews are a reference group rather than an absolute ceiling, and relative ranks shift with opponents, topics, vote distribution, and aggregation. Independent topic counts, multi-rater overlap, and CIs are absent (107 questionnaire responses need not contradict 105 annotators); cold-start judging without corresponding human reviews is unestablished, and biology lacks clear sample sizes and Table 7 units.
- **Internal discrepancies:** The abstract misattributes 23% to the strongest system instead of pooled nonhuman 208/904 matches; Section 5.2 claims expert D3/D4 agreement beats judge agreement whereas Table 3 shows 0.639/0.556 vs. 0.747/0.739 (reversed); Section 6.2 calls the 0.467→0.792 Spearman series “agreement accuracy” and compares rank correlation with pairwise accuracy; the July 1 PDF margin date conflicts with the August arXiv identifier.
- **Remaining gap & next control:** Lock topic-disjoint calibration splits, disclose anchor provenance and self-example exclusion, match generation budgets, and report four-class instance metrics, ranking bootstraps, and human factual audits.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [das-bench](das-bench.en.md) · [deepresearch-bench](deepresearch-bench.en.md)
