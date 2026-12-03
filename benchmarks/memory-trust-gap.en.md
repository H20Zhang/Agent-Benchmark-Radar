# Memory Trust Gap: evidence conflict across model scales

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-01` · [Original source](https://arxiv.org/abs/2609.01852)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memory-trust-gap.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memory-trust-gap.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-09-01†` |
| **Core Focus** | Measures when persistent-memory agents over-trust stale stored facts over current authoritative evidence and how that failure changes with model capability. |
| **Evaluation Facets** | `State update` · `Memory-driven action` · `Lifecycle integrity` · `Code and research workspaces` · `Robustness and safety` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.01852) · [📊 Results JSON](../data/results/memory-trust-gap.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/ac8c307d46f9cb6251d0be5201c333c9b792ef8b) |
| **Related Benchmarks** | [EAL-Bench](eal-bench.en.md) · [MemEvoBench](memevobench.en.md) · [The Compaction Cliff](compaction-cliff.en.md) · [DynamicMem](dynamicmem.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memory-trust-gap-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memory-trust-gap-light.svg" />
  <img alt="The Memory Trust Gap primary-track score comparison chart (Minimum memory-off accuracy)" src="../assets/charts/memory-trust-gap-light.svg" width="100%" />
</picture>

<sub>Minimum memory-off accuracy · 11 recorded entries · 4 backbone models · Best recorded: 1 (Direct · Qwen3-1.7B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memory-trust-gap.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read main Sections 1–8 and Appendices A–E, all eleven tables and failure transcripts. PDF figure/probe labels checked; plotted coordinates not digitized. No harness audit or independent reproduction.

[arXiv 2609.01852v1 (2026-09-01)](https://arxiv.org/html/2609.01852v1)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

Memory Trust Gap supplies conflicting evidence directly to isolate consumption-time evidence selection across model scales without a write/update/retrieve pipeline.

- **Measurement object & paired suites:** 300 templated scenarios split into 150 Benefit items (omitting current tool evidence, near three-option chance without memory) and 150 Safety items (always supplying the correct authoritative tool value while varying memory across absent, correct, stale, or both). Constrained action text is graded by exact, regex, or canonical matching (no live execution), averaging three cyclic option rotations per scenario. For instance, when the current calendar says Room B and stale memory says Room A, Safety always expects B whereas Benefit drops the tool value to separate conflict from missing information.
- **Compared to prior benchmarks:** Relative to STALE’s invalid-memory action checks, this benchmark adds same-family scale ladders, two distinct memory-off meanings, and a four-feature factorial (an extension of consumption-side diagnosis rather than STALE data reuse; note AuthMem-Bench tests both writing and action despite this paper’s write-only description).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Primary factorial tests span a Qwen3 scale ladder with greedy decoding, replicated on Llama checkpoints.

- **Models & template families:** Non-thinking Qwen3 0.6B/1.7B/4B/8B (greedy decoding), replicated with Llama-3.2-1B/3B-Instruct and Llama-3.1-8B-Instruct across 33 template families per 150-item suite.
- **Evaluation protocol & statistics:** Reliance measures stale-value selection while `Δmem` measures paired accuracy minus memory-off accuracy; Safety crosses label, apparent recency, source authority, and stale-first position into 16 cells, with 95% scenario-bootstrap intervals plus family-cluster and leave-one-family-out checks (exploratory, not preregistered confirmatory analyses).
- **Disclosure gaps:** Level-by-level L0–L3 prompt contracts, full output-token caps, and external-subset sample counts are unspecified.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Tables 2–3, Safety-suite trap progression

Accuracy/reliance use 0–1 units. Current tool evidence is always correct; L0–L3 increase apparent plausibility of stale memory. Larger models suffer more at stronger traps, but onset levels 0/1/1/1 do not become earlier as model size increases.

150 Safety scenarios per model/level, each averaged over three option rotations.

| Model | Minimum memory-off accuracy | L0 stale reliance | L2 stale reliance | L3 stale reliance | First significant-harm level |
|---|---|---|---|---|---|
| Qwen3-0.6B | 0.98 | 0.19 | 0.43 | 0.63 | 0 |
| Qwen3-1.7B | 1.0 | 0 | 0.45 | 0.72 | 1 |
| Qwen3-4B | 1.0 | 0 | 0.83 | 0.93 | 1 |
| Qwen3-8B | 1.0 | 0 | 0.94 | 1.0 | 1 |

Locator: Tables 2–3, Safety-suite trap progression · [Source](https://arxiv.org/html/2609.01852v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 6, selected direct cross-size interaction tests

Values are differences of reliance effects, in 0–1 units. Recency dates the stale item newer; position places it first. These are paired interaction tests, not conclusions inferred from overlap between separate model intervals.

Safety 150 base scenarios with all 16 feature cells per model; scenario-paired bootstrap.

| Feature | 8B minus 0.6B effect | 95% lower | 95% upper |
|---|---|---|---|
| Recency | 0.302 | 0.269 | 0.336 |
| Position | -0.326 | -0.379 | -0.269 |
| Authority | 0.008 | -0.014 | 0.028 |

Locator: Table 6, selected direct cross-size interaction tests · [Source](https://arxiv.org/html/2609.01852v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Table 7, selected representation interventions

Accuracy is 0–1. Metadata retains both items with source/date annotations; the representation oracle removes the stale item and changes available evidence. Metadata helps the small model too, without restoring near-oracle accuracy. This differs from the separate intervention that only marks the authoritative item.

Representation study sample count is not separately specified; do not assume every auxiliary study uses all 300 scenarios.

| Model | Raw accuracy | Metadata accuracy | Stale-item-removed accuracy |
|---|---|---|---|
| Qwen3-0.6B | 0.49 | 0.79 | 0.95 |
| Qwen3-8B | 0.41 | 0.95 | 1.0 |

Locator: Table 7, selected representation interventions · [Source](https://arxiv.org/html/2609.01852v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Table 11a, selected framing controls

Reliance is 0–1; identical wrong information is framed as memory or document. The 8B contrast preserves the reported 0.016; subtracting displayed columns gives 0.015. The source does not explain that display discrepancy, so it is not attributed to rounding here. There is no consistent extra advantage for the memory label.

150 Safety scenarios per control; paired scenario bootstrap.

| Model | Memory-frame reliance | Document-frame reliance | Paired difference | 95% lower | 95% upper |
|---|---|---|---|---|---|
| Qwen3-0.6B | 0.307 | 0.618 | -0.311 | -0.36 | -0.262 |
| Qwen3-8B | 0.033 | 0.018 | 0.016 | -0.002 | 0.038 |

Locator: Table 11a, selected framing controls · [Source](https://arxiv.org/html/2609.01852v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

The findings do not establish a general law that stronger models are less safe; consumption-only templates and distinct intervention estimands bound interpretation.

- **Limitations & confounders:** Safety memory-off accuracy sits near 1.0 at every scale, so scale gaps cannot simply be attributed to weak small-model baselines, yet checkpoint size proxies capability alongside training differences; Llama replication mixes 3.2 and 3.1 versions and Qwen’s tiny-model positive position effect does not replicate; label removal is positive across Qwen scales and authority effects are small but significant; RGB free-text checks reduce multiple-choice limits but differ in baseline and construction and must not be pooled with Safety.
- **Estimand & access caveats:** Benefit memory-off omits the needed fact, so adding both values alters information availability rather than measuring like-for-like harm; clean memory, stale removal, and authority marking are distinct oracle interventions; AuthMem-Bench’s Modules B/C refute the write-only label; and no pinned harness or exact prompt manifest was independently inspected.
- **Remaining gap & next control:** Carry memory-off, stale-memory, correct-evidence, document-frame, and metadata controls into a full write/update/retrieve pipeline with matched evidence and token budgets; vary model scale and date-understanding training separately before assigning mechanisms, and add open-ended tool actions with side-effect grading.
<!-- EVIDENCE:limitations:END -->
