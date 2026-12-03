# MemGUI-Bench: separating retries, experience and GUI memory

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-02-03` · [Original source](https://arxiv.org/abs/2602.06075)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memgui-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memgui-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-02-03†` |
| **Core Focus** | Evaluates short-term retention and cross-session experience reuse through executable mobile GUI tasks spanning steps, applications, and repeated attempts. |
| **Evaluation Facets** | `State update` · `Memory-driven action` · `Conversation and long histories` · `Databases and tables` · `Multimodal and GUI` · `Execution success` · `Trajectory quality` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2602.06075) · [💻 Code](https://github.com/lgy0404/MemGUI-Bench) · [📦 Data](https://huggingface.co/datasets/lgy0404/MemGUI-Bench) · [📊 Results JSON](../data/results/memgui-bench.json) · [📚 Citations: 27](https://www.semanticscholar.org/paper/5b037191c54cab52e9df3aadba62c140fdf4a51d) |
| **Related Benchmarks** | [AstroMemBench](astromembench.en.md) · [MemoryDojo](memorydojo.en.md) · [EAL-Bench](eal-bench.en.md) · [Agent Memory Bench (coding agents)](agent-memory-bench-coding.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memgui-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memgui-bench-light.svg" />
  <img alt="MemGUI-Bench primary-track score comparison chart (SR@1 (%))" src="../assets/charts/memgui-bench-light.svg" width="100%" />
</picture>

<sub>SR@1 (%) · 10 recorded entries · 1 backbone model · Best recorded: 32.8% (M3A / Gemini 2.5 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memgui-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Substantive main 1–7 and Appendix A.1–A.11 read; all evaluator prompts checked in downloaded 59-page v3 PDF because HTML omits prompt bodies. Table 10 long task catalogue sampled across 1–4 app cases, not independently executed or exhaustively re-annotated; screenshot case text read, graphical curves not digitized. No code audit or rerun.

- [arXiv2602.06075v3 (2026-08-27)](https://arxiv.org/html/2602.06075v3)
- [Fixed-version PDF 2602.06075v3](https://arxiv.org/pdf/2602.06075v3)
- [Official source observed 2026-09-30 (mutable page)](https://memgui-bench.github.io/)

The frozen release reference is preserved. Newly reviewed versions and conditions do not replace initial-release results.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Task construction and memory observation

MemGUI-Bench evaluates multi-app GUI execution in resettable Android emulators to separate retries, experience reuse, and interface memory retention.

- **Measurement object & construction:** Agents run real app tasks with snapshot resets and up to three attempts while retaining persistent experience, paired with mirror tasks sharing app combinations under modified goals. Evaluation checks logs and the final three screenshots, generates step descriptions when uncertain, requests historical screenshots as needed, and supplements binary success with information-unit retention (IRR).
- **Compared to prior benchmarks:** Compared with dialogue QA such as LoCoMo, MemGUI-Bench embeds memory demands into app operations, retries, and mirror tasks, adding execution and experience reuse while also bringing vision, control, and judge errors into the score (an evaluation-coordinate comparison, not a claim of direct dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental conditions and scoring targets

The evaluation protocol specifies task stratification, model baselines, and step caps:

- **Scale & stratification:** 128 tasks across 26 apps—48 easy, 42 medium, 38 hard; 28 / 56 / 34 / 10 tasks span 1 / 2 / 3 / 4 apps.
- **Evaluation protocol & judge:** Workflow agents share non-thinking Gemini-2.5-Pro (with different observations and call counts) while end-to-end agents use their own fine-tuned models; the main M2 evaluator uses Gemini-2.5-Flash descriptions with Gemini-2.5-Pro judgments, and step caps follow `floor(1.4 × golden steps + 1)`.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Cumulative success does not isolate learning

Gemini-2.5-Pro workflows with step limits; observations, memory and calls differ. SR@3 is cumulative any-success, not third-attempt accuracy.

SR: 128 tasks; FRR first-attempt failures per system

| System | SR@1 (%) | SR@3 (%) | FRR (%) |
|---|---|---|---|
| Agent-S2 | 27.3 | 49.2 | 21.5 |
| M3A | 32.8 | 47.7 | 16.3 |
| T3A | 22.7 | 42.2 | 20.7 |

Locator: Table 2 and 14, selected February snapshot systems · [Source](https://arxiv.org/html/2602.06075v3)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## The 40-task ablation tests LTM removal

Separate 40-task subset, same-backbone component ablation; no multi-seed intervals supplied.

40 tasks: 13 easy/19 medium/8 hard

| Agent-S2 configuration | SR@1 (%) | SR@3 (%) |
|---|---|---|
| STM and LTM | 27.5 | 45.0 |
| Remove LTM | 17.5 | 25.0 |
| Remove STM and LTM | 5 | 10 |

Locator: Table 3; Appendix A.9.4 · [Source](https://arxiv.org/html/2602.06075v3)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Validate the deployed judge on this suite

M1 all Gemini-2.5-Pro; deployed M2 substitutes Flash only for descriptions. Validation of success labels, not agent success.

256 trajectories: 128 M3A and 128 T3A; three human annotators/trajectory

| Evaluator | F1 (%) | Precision (%) | Recall (%) |
|---|---|---|---|
| M1 | 93.1 | 92.4 | 93.8 |
| M2 | 81.2 | 82.5 | 80.0 |

Locator: Table 1B and 12, judge validation · [Source](https://arxiv.org/html/2602.06075v3)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Token-budget results reclassify existing trajectories

Threshold=golden steps×9507 tokens; estimated usage=actual steps×agent mean tokens/step. Reclassifies over-budget trajectories; not adaptive-policy execution.

128 tasks

| System | Step-budget SR@3 (%) | Estimated token-budget SR@3 (%) |
|---|---|---|
| Agent-S2 | 49.2 | 0 |
| M3A | 47.7 | 21.9 |

Locator: Table 5, Appendix A.9.5 · [Source](https://arxiv.org/html/2602.06075v3)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Supported conclusions and unresolved questions

This executable GUI suite diagnoses memory-related behavior rather than ranking isolated memory modules cleanly.

- **What the evidence supports & metric boundary:** MTPR is confounded by difficulty across only 13 standard tasks; IRR averages 115 task ratios and is not direct internal-memory probing (successful tasks receive 100%, unsuccessful implicit-decision tasks receive 0%, others use retained/required unit ratios); FRR divides by first-attempt failures (weighting attempts 2 / 3 by 1 / 0.5); judge prompts allow explaining an impossible task to count as success, and deployed M2 attains 81.2% F1 here (not interchangeable with 99% from another evaluator or SPA-Bench).
- **Snapshot & reporting discrepancies:** Table 2 reflects a February 2026 snapshot (not the v3 revision date); prose M3A 5.3 s/step conflicts with Table 13 (14.7) and Table 14 (14.5); Table 1 M2 SPA cost (0.028) differs from prose (0.031); Table 1 baseline G1 F1 is 88.2% while prose 92.5% is Table 11’s single-app subset; Table 6 / A.5 mention 12 agents while main / Table 7 list 11; Table 9 percentages are multi-label category instances rather than shares of 128 tasks; the 9507-token threshold is inconsistent with the simple 11-agent mean and should be treated as an author-chosen cutoff; failure-analysis denominators shift and Agent-S2 partial hallucination rates conflict (58.2 vs. 66.7).
- **Remaining gap & next control:** Extend the 40-task ablation with true fixed-token reruns; separate same-task retries from held-out mirror transfer, resetting experience by group and disclosing order; combine human final-state checks and app-state validators to separate memory, vision, execution, and judge errors alongside MemoryArena and Mem2ActBench.
<!-- EVIDENCE:limitations:END -->
