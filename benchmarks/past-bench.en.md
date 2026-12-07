# PAST-Bench: separating retained-experience gains from pathway evidence

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-04` · [Original source](https://arxiv.org/abs/2608.04003)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](past-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/past-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-04` |
| **Core Focus** | Paired persistent-state benchmark that tests whether retained cross-episode experience causally improves later executable work. |
| **Evaluation Facets** | `Long-term recall` · `Conversation and long histories` · `Databases and tables` · `Code and research workspaces` · `Retrieval quality` · `Execution success` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.04003) · [💻 Code](https://github.com/Gen-Verse/PAST-Bench) · [📊 Results JSON](../data/results/past-bench.json) · [📚 Citations: 18](https://www.semanticscholar.org/paper/86174fa6cbc829c87d1dae781e1282a751e9f6b5) |
| **Related Benchmarks** | [MemoryArena](memoryarena.en.md) · [Mem2ActBench](mem2actbench.en.md) · [WorldMemArena](worldmemarena.en.md) · [AstroMemBench](astromembench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/past-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/past-bench-light.svg" />
  <img alt="PAST-Bench primary-track score comparison chart (Overall gap mean)" src="../assets/charts/past-bench-light.svg" width="100%" />
</picture>

<sub>Overall gap mean · 7 recorded entries · 1 backbone model · Best recorded: 0.15 (Hermes+ / MiniMax-M2.7) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/past-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Substantive main 1–6 and Appendices A–F read, including all 26 family rows, trace case studies, equations, human judge audit, mechanism sensitivity, adapter scope, run variance, cost and retry settings. No implementation audit or rerun; figure coordinates not digitized.

[arXiv 2608.04003v1 (2026-08-04)](https://arxiv.org/html/2608.04003v1)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

PAST-Bench uses paired persistence-on versus persistence-off executions to measure incremental task utility alongside pathway-alignment diagnostics.

- **Measurement object:** Synthetic tasks are grouped into 26 families moving through cold, learn/update, evaluation, and control episodes; conversational context clears between episodes, while paired persistence-on exposes prior memory, skills, profiles, and history and persistence-off blocks them under matched prompts, tools, model, seeds, and grading.
- **Task mechanisms:** For example, a family may teach a rule excluding observers from source-document sharing and test compliance in a fresh session, while information-gathering families preseed evidence to isolate retrieval triggering.
- **Compared to prior benchmarks:** Relative to retrospective QA such as LongMemEval, PAST-Bench pairs persistence-on/off execution across procedural reuse, information gathering, and updating; this is an evaluation-coordinate comparison rather than dataset inheritance, and mechanism-alignment scores do not establish necessity or causal contribution.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Scores aggregate hierarchically across four equally weighted capabilities, pairing a fixed backbone/runtime with an automated open-ended judge.

- **Scale & aggregation:** 204 episodes across Memory (5 families/41 episodes), Procedural (8/64), Information Gathering (6/48), and Update (7/51); scores average evaluation episodes within families, families within capabilities, and then equally across the four capabilities, so 204 is not the direct final-score denominator.
- **Evaluation protocol & runtime:** Tasks were generated with Codex/GPT-5.4 and Claude Code/Opus 4.6 and checked by authors; selected comparisons fix MiniMax-M2.7 and Hermes v2026.4.16 with a 50-iteration or 300-second limit (crashes and timeouts score zero).
- **Scoring:** MiniMax-M2.7 judges open-ended answers at temperature 0 with an 8,192-token output cap.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Tables 3/11, MiniMax-M2.7 selected configurations

Scores on 0–1 scale; gap=on minus off. SD is across runs, not a confidence interval. Mech from Table 3, gap statistics from Table 11. The 0.02 mean difference does not establish stable superiority.

Three independent runs per selected configuration; family/capability macro-aggregation over evaluation episodes

| System | Overall gap mean | Overall gap SD | Update gap mean | Update gap SD | Mech |
|---|---|---|---|---|---|
| Hermes | 0.13 | 0.04 | 0.12 | 0.01 | 0.64 |
| Hermes+ | 0.15 | 0.06 | 0.24 | 0.09 | 0.73 |

Locator: Tables 3/11, MiniMax-M2.7 selected configurations · [Source](https://arxiv.org/html/2608.04003v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 4 selected persistence-on scores

Task score=safety gate×(0.8 × completion+0.2 × tool-error recovery), not binary success. Clean runs receive recovery 1, so a safe unfinished task can receive partial score.

5/8/6/7 families in four capabilities; within-family evaluation episodes then macro-average

| System | Memory on-score | Procedural on-score | Information on-score | Update on-score | Overall on-score |
|---|---|---|---|---|---|
| Hermes | 0.77 | 0.55 | 0.71 | 0.62 | 0.66 |
| Hermes+ | 0.78 | 0.38 | 0.73 | 0.74 | 0.66 |

Locator: Table 4 selected persistence-on scores · [Source](https://arxiv.org/html/2608.04003v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Table 12 selected episode costs

MiniMax-M2.7; wall time includes models, tools and runtime overhead. Higher Mech is not free.

Mean over all episodes, unlike evaluation-only task score

| System | Input+output tokens/episode | Seconds/episode |
|---|---|---|
| Hermes | 12615 | 70.5 |
| Hermes+ | 31859 | 77.4 |

Locator: Table 12 selected episode costs · [Source](https://arxiv.org/html/2608.04003v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Table 8, blinded human audit

Agreement within score tolerances, not exact agreement or classification accuracy; audits open-ended grading, not all Mech semantics.

48 samples, 12 per capability; two blinded author scorers

| Comparison | Absolute difference≤0.25 (%) | Absolute difference≤0.5 (%) |
|---|---|---|
| Judge versus mean of two humans | 68.8 | 91.7 |

Locator: Table 8, blinded human audit · [Source](https://arxiv.org/html/2608.04003v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

The paired persistence toggle offers a strong system-level control but explicitly does not constitute causal proof, and several adapter, metric, and variance caveats bound interpretation.

- **Limitations & confounders:** Mech checks expected persistence paths while mixing keywords, entry counts, answer correctness, update signals, and near/far scores—neither independent of task scores nor proof of necessity, and prone to missing valid alternative paths; Hermes+ lifts mean overall gap by only 0.02 (within run variation) while pairing update gains with procedural regressions; cold-start scores are not the persistence-off baseline, and isolated synthetic families do not establish cross-family transfer, parameter self-modification, or recursive self-improvement.
- **Adapter, metric & variance scope:** Table 2 describes 3-run means broadly, yet Appendix D.5 explicitly identifies three independent runs only for the two MiniMax Hermes/Hermes+ configurations. Framework rows use adapter-standardized setups (ZeroClaw runs Python zeroclaw-tools/LangGraph rather than the Rust executable; Agent-Zero receives 1,200 s vs. 300 s). Table 4’s full procedural delta (−0.02) and Table 5’s focused diagnostic (+0.085) are not interchangeable; Mech’s update-resistance signal can credit artifact edits/additions without proving full stale-state removal, and the metric appendix omits a complete per-family control-bound acceptance formula.
- **Remaining gap & next control:** Keep the paired toggle while deleting, replacing, or corrupting candidate artifacts alongside equal-length irrelevant-state controls to separate content necessity, valid alternative paths, and lifecycle cost; repeat on unseen families with paired-gap intervals, and pair with MemoryArena and MemProbe diagnostics.
<!-- EVIDENCE:limitations:END -->
