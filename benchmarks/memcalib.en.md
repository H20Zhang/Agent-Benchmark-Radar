# MemCalib: proposition influence and bidirectional errors

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-21` · [Original source](https://arxiv.org/abs/2609.24259)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memcalib.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memcalib.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-09-21` |
| **Core Focus** | Tests whether each supplied memory proposition is ignored, used as bounded support, or allowed to control a response at its query-specific target level. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.24259) · [📦 Data](https://huggingface.co/datasets/ZiLaotou/MemCalib) · [🌐 Project](https://quark-medical.github.io/MemCalib-Project/) · [📊 Results JSON](../data/results/memcalib.json) · [📚 Citations: 3](https://www.semanticscholar.org/paper/75e5962fc293704efa13f2a16c27176b0dc4455c) |
| **Related Benchmarks** | [LoCoMo](locomo.en.md) · [LongMemEval](longmemeval.en.md) · [MemoryAgentBench](memoryagentbench.en.md) · [MPBench](mpbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memcalib-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memcalib-light.svg" />
  <img alt="MemCalib primary-track score comparison chart (SCS mean)" src="../assets/charts/memcalib-light.svg" width="100%" />
</picture>

<sub>SCS mean · 24 recorded entries · 10 backbone models · Best recorded: 46.25 (Direct · GPT-5.6 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memcalib.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read main Sections 1–5 and Appendices A–J, including reward equations, normalization/projection, construction, complete directional results, transfer, all ablations, judge prompt and human audits. PDF localization examples read; plotted curves not digitized and mathematical results not independently replicated. Advertised GitHub URL/API returned 404; Hugging Face README fetch returned 401 and was not pursued. No executable scorer or dataset access certified.

[arXiv 2609.24259v2 (2026-09-22)](https://arxiv.org/html/2609.24259v2)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

MemCalib decomposes supplied memory paragraphs into atomic propositions and grades query-conditioned bidirectional over-use and under-use errors across three influence tiers.

- **Measurement object & grading tiers:** Each proposition carries a query-dependent target—`Ignore` (no atom-specific footprint), `Bound` (local support), or `Control` (governs core conclusions)—for example, ignoring an old food preference on a technical query while letting an explicit language constraint control the output. Models read natural paragraphs and a judge labels realized influence per atom; here “calibration” means matching influence tiers rather than probability calibration, and `MemCalib-RL` is a separate credit-assignment training method rather than a second benchmark.
- **Compared to prior benchmarks:** Relative to RPEval’s `Ignore/Support/Dominate` preference tiers, MemCalib refines the unit to propositions inside composite blocks, expands across health, general assistance, and coding-language domains, and separates over-use from under-use severity.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Fifteen thousand examples (234,220 atoms) are graded with three-tier ordinal distances and exponential decay where a single one-tier error halves a sample’s SCS.

- **Scale & splits:** 7,500 health examples plus 3,750 each in assistance and coding (84.3% `Ignore` atoms; 6–63 atoms/example); 13,500 train / 1,500 test split reserving 1,500 train items for validation (SFT trains on 12,000; other methods share a 4,000-example cold start plus 8,000 training examples).
- **Evaluation protocol & scoring:** Non-thinking generation at temperature 1 / `top-p` 1 over 3 seeds with primary judge DeepSeek-V4-Pro; mapping A/B/C to 0/1/2, `O` and `U` sum over- and under-use distances, `SCS` averages `2^-(O+U)`, `Exact` requires zero errors, and `sMOS`/`sMUS` average `1 − 2^-O` and `1 − 2^-U` (all scaled 0–100).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Table 1, selected untrained model profiles

Same test and primary judge. SCS/severity are 0–100 scores; Exact is response-level. Qwen3-8B over-uses less but under-uses more. Size, generation and architecture vary together, so this is not a causal parameter-count experiment.

1500 test examples per seed; mean and SD over three seeds.

| Model | SCS mean | SCS SD | Exact (%) | Over-use severity | Under-use severity |
|---|---|---|---|---|---|
| GPT-5.6-SOL | 46.25 | 0.6 | 28.4 | 38.45 | 22.92 |
| Qwen3-8B | 31.17 | 0.21 | 15.29 | 37.19 | 45.66 |
| Qwen3.5-35B-A3B | 26.54 | 0.28 | 12.24 | 64.76 | 19.93 |

Locator: Table 1, selected untrained model profiles · [Source](https://arxiv.org/html/2609.24259v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Tables 2 and 9, Qwen3-8B selected training comparisons

Qwen3-8B with DeepSeek-V4-Pro judging. GRPO reduces under-use but increases over-use versus cold start. MemCalib-RL improves both, yet SFT still has lower over-use severity, so it does not win every metric. Three-seed SD is not a confidence interval.

1500 held-out examples per seed; training data and initialization are described above.

| Method | SCS mean | SCS SD | Exact (%) | Over-use severity | Under-use severity |
|---|---|---|---|---|---|
| Cold-start | 51.98 | 1.24 | 33.87 | 21.97 | 33.41 |
| SFT | 65.72 | 0.64 | 49.49 | 13.58 | 24.04 |
| GRPO | 67.61 | 0.71 | 52.18 | 23.91 | 11.27 |
| MemCalib-RL | 79.54 | 0.77 | 67.89 | 14.98 | 6.81 |

Locator: Tables 2 and 9, Qwen3-8B selected training comparisons · [Source](https://arxiv.org/html/2609.24259v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Appendix C, natural and stress-stratified human audit

One human annotator, blinded to model-judge decisions, applies the same atom rubrics. All 127 natural-sample Ignore labels agree; stress sampling covers nine target/actual combinations and has 26 Bound/Control swaps. The 96.7% headline does not characterize every boundary.

150 natural plus 150 stress-stratified response–atom judgments; Wilson intervals.

| Sampling scheme | Agreements | Sample size | Agreement (%) | 95% lower | 95% upper |
|---|---|---|---|---|---|
| Natural | 145 | 150 | 96.7 | 92.4 | 98.6 |
| Stress-stratified | 111 | 150 | 74.0 | 66.4 | 80.4 |

Locator: Appendix C, natural and stress-stratified human audit · [Source](https://arxiv.org/html/2609.24259v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Table 11, selected RPEval transfer results

No extra training; RPEval explicit multi-preference subset with separate preference memories. Macro requires every preference in a response to be used correctly; Micro counts preferences. Overall gains accompany worse UPB, precluding a claim of bidirectional transfer improvement.

150 queries, three sampling seeds; preference-level denominator varies by query and is not separately printed.

| Qwen3-8B checkpoint | All-preferences-correct Macro (%) | Preference-level Micro (%) | Under-use bias UPB (%) |
|---|---|---|---|
| Base | 19.78 | 61.98 | 3.53 |
| MemCalib-RL | 33.78 | 78.12 | 8.84 |

Locator: Table 11, selected RPEval transfer results · [Source](https://arxiv.org/html/2609.24259v2)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Footprint-based scoring, full-pipeline reuse of the primary judge, unmatched training compute, and currently inaccessible release endpoints limit external validity.

- **Limitations & confounders:** Scoring tracks observable response footprints rather than endorsement—explicitly rebutting an `Ignore` atom counts as at least `Bound` (over-use) without false belief or unsafe action; half of examples are health-focused with model-generated/reviewed targets, certifying neither clinical truth nor executable code; ablation likelihood is a token-attribution proxy and human Top-3 requires only one relevant sentence among three rather than 99% causal localization.
- **Judge, compute & access status:** DeepSeek-V4-Pro spans curation, SFT filtering, rewards, and testing, and swapping to Qwen3.8-Max drops Qwen3-8B MemCalib-RL SCS from 79.54 to 72.19 (rank correlation is not absolute agreement); training gains benchmark against Cold-start without an equal-compute cost table while mixing full-parameter and LoRA across sizes; on 2026-09-30 the advertised GitHub repo returned 404 and Hugging Face README returned 401 (recorded strictly as access status).
- **Remaining gap & next control:** Keep bidirectional metrics and judge/localization ablations while adding atom-count stratification, ignore-all and oracle-relevant-atom controls, and independent multi-annotator audits of `Bound`/`Control` and safety rebuttals; match training compute before comparing algorithms and test end-to-end utility in retrieval/action pipelines.
<!-- EVIDENCE:limitations:END -->
