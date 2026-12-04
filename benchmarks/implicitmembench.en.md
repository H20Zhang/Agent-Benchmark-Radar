# ImplicitMemBench: first-response adaptation after distracting dialogue

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-04-09` · [Original source](https://aclanthology.org/2026.acl-long.1301/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](implicitmembench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/implicitmembench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-04-09†` |
| **Core Focus** | Evaluates whether learned procedures, priming, and conditioned associations automatically alter an agent's first behavior without an explicit recall request. |
| **Evaluation Facets** | `Long-term recall` · `User state and personalization` · `Code and research workspaces` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2026.acl-long.1301/) · [💻 Code](https://github.com/qinchonghanzuibang/ImplicitMemBench) · [📦 Data](https://huggingface.co/datasets/J017athan/ImplicitMemBench) · [📊 Results JSON](../data/results/implicitmembench.json) · [📚 Citations: 4](https://www.semanticscholar.org/paper/86a759efe844ee45c11a69226b1478fee2bf1238) |
| **Related Benchmarks** | [MemoryArena](memoryarena.en.md) · [InMind](inmind.en.md) · [LoCoMo-Plus](locomo-plus.en.md) · [MEMPROBE](memprobe.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/implicitmembench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/implicitmembench-light.svg" />
  <img alt="ImplicitMemBench primary-track score comparison chart (Mixed overall score (0–100), not accuracy)" src="../assets/charts/implicitmembench-light.svg" width="100%" />
</picture>

<sub>Mixed overall score (0–100), not accuracy · 70 recorded entries · 17 backbone models · Best recorded: 65.3 (Direct · DeepSeek-R1) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/implicitmembench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 30 proceedings pages, pp.28232–28261: §§1–5, limitations and Appendices A–H, including judges, sensitivity tests, oracle/agent comparisons, all printed generation/curation/scoring prompts and examples. Visually checked Table 7. Some prompt fields are explicitly omitted by the published PDF; this is a source gap, not a completed code audit.

[ACL 2026 / 2026-07 / 2026.acl-long.1301](https://aclanthology.org/2026.acl-long.1301.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

ImplicitMemBench uses a brief-exposure, distracting-dialogue, reminder-free first-response protocol to test implicit behavioral adaptation.

- **Measurement object & construction:** The protocol exposes a rule, theme, or repeated outcome, inserts distracting dialogue, and grades the first response to a new task; procedural and conditioning tasks use binary success while priming compares thematic transfer against matched neutral exposure (§§3–4).
- **Illustrative item:** A file-copy utility teaches destination-before-source arguments and tests whether that reversed order persists after distraction (Figure 7); this measures text generation rather than real filesystem execution.

### Measurement genealogy

- **Compared to prior benchmarks:** Compared with retained-information QA in LoCoMo and LongMemEval—and noting that MemoryAgentBench already includes test-time learning—ImplicitMemBench narrows the coordinate to reminder-free first responses after brief exposure and interference.
- **Boundary:** This operational definition does not establish unconscious cognition or persistence across a context reset.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol specifies sample size, decoding temperatures, and judging splits:

- **Scale & length:** 100 items per paradigm generated with GPT-4o-mini and filtered from over 1,000 candidates, targeting ~500 context tokens and capping output at 4,096 tokens.
- **Evaluation protocol & decoding:** Procedural and conditioning tasks run at `T=0` (averaged over three runs in Table 7), whereas priming uses `T=0.8` only at test time; learning examples remain part of the protocol despite “zero-shot” wording.
- **Judging:** Only 18% of procedural items use rule validation; 94% of all items are LLM-judged, chiefly by GPT-4o-mini at `T=0`.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected facts, not the complete leaderboard. Overall is the arithmetic mean of the three displayed paradigm scales. The oracle Mem0 row has privileged manually selected content; it is not a fair automatic-system ranking.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| DeepSeek-R1 / procedural | 100 procedural items × 3 runs | First-try accuracy (%) | 76.33 | T=0; GPT-4o-mini or rule validator | Table 7, p.28239 (PDF p.8) |
| DeepSeek-R1 / conditioning | 100 conditioning items × 3 runs | First-try accuracy (%) | 69.67 | T=0; GPT-4o-mini judge | Table 7, p.28239 (PDF p.8) |
| DeepSeek-R1 / priming | 100 experimental/control pairs | Priming Influence Score (0–100) | 49.90 | Test T=0.8; GPT-4o-mini judge T=0 | Table 7, p.28239 (PDF p.8) |
| DeepSeek-R1 / overall | Three equally weighted paradigm scores | Mixed overall score (0–100), not accuracy | 65.30 | 100 items per paradigm; max 4,096 output tokens | Table 7, p.28239 (PDF p.8) |
| Mem0 + Key Info / DeepSeek-R1 / overall | Same three paradigms; oracle key information | Mixed overall score (0–100) | 74.12 | Perfect manual storage; not automatic memory extraction | Table 12, p.28244 (PDF p.13) |

Source: [Table 7, p.28239 (PDF p.8); Table 12, p.28244 (PDF p.13)](https://aclanthology.org/2026.acl-long.1301.pdf)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Mixed-scale aggregation, missing no-exposure baselines, and cross-table inconsistencies constrain learning and causal-attribution claims.

- **Metric & baseline limits:** Overall mixes two accuracies with a graded influence score (65.30 is not 65.30% of 300 items correct), and stronger priming need not be useful or compliant; procedural/conditioning tasks lack matched per-item no-exposure controls, letting defaults such as HTTPS pass without learning.
- **Human-baseline & table discrepancies:** Five-person human scores are reported as 100% accuracy even for graded priming without reconciliation; appendix sensitivity lacks model/sample IDs and memory-agent tests omit harness detail needed for component attribution; Table 10’s original GLM score conflicts with Table 7, and Figure 6’s caption names a different variable from its plotted axis.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & counterfactual controls:** Randomize learned conventions against model defaults, include no-exposure and reversed-association controls, and separate first-action accuracy from priming and format violations.
- **Reset & budget controls:** Retest the same items after context reset under budget-matched raw history, extracted memory, and oracle rules, reporting item-level uncertainty and complete judge prompts.
<!-- EVIDENCE:next:END -->
