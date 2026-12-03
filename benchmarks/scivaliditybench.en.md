# SciValidityBench: scientific constraints on memory use

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release diagnostic (historical reference)** · `Initial release: 2026-10-26` · [Original source](https://arxiv.org/html/2610.34767v1)<br>
> **Qwen3-14B / Flat SSG — Scientific-use-valid decision rate: 0.991**; **Qwen3-14B / SVL — Scientific-use-valid decision rate: 0.981**<br>
> <sub>Table 3, Qwen3-14B, temperature 0; scientific-use-valid decision rate on 64 TaskSpecs × 10 seeds, TaskSpec-weighted. Not a cross-system best claim. <em>Short synthetic histories and deterministically compiled state; no universal graph-serialization or real-world long-term scientific-memory claim.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](scivaliditybench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/scivaliditybench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-10-26` |
| **Core Focus** | Tests whether remembered scientific facts remain admissible for decisions under selection, stopping, definition, absence and sunk-cost constraints. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2610.34767v1) · [💻 Code](https://github.com/SciValidityBench/SciValidityBench) · [📊 Results JSON](../data/results/scivaliditybench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/7db4eaf212a55a51ddfe7ed2d4bdfa56e00ec4f8) |
| **Related Benchmarks** | [LoCoMo](locomo.en.md) · [LongMemEval](longmemeval.en.md) · [MemoryAgentBench](memoryagentbench.en.md) · [MPBench](mpbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/scivaliditybench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/scivaliditybench-light.svg" />
  <img alt="SciValidityBench primary-track score comparison chart (Raw scientific-use-valid decision rate)" src="../assets/charts/scivaliditybench-light.svg" width="100%" />
</picture>

<sub>Raw scientific-use-valid decision rate · 4 recorded entries · 4 backbone models · Best recorded: 0.798 (Direct · Qwen3-14B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/scivaliditybench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the main paper and protocol, controls, results and limitations in Appendices A–I; checked the official repository file inventory. No experiment reproduction or independent figure-pixel inspection.

[arXiv:2610.34767v1](https://arxiv.org/html/2610.34767v1) · [Official code](https://github.com/SciValidityBench/SciValidityBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

An accurately remembered fact can still be scientifically inadmissible for a decision; SciValidityBench makes executable scientific-use constraints the measurement object.

- **Measurement object & five modules:** Explicit preregistration, selection, stopping rules, construct definitions, informative absence, and sunk costs are instantiated as 5 modules (24 Inferential Ledger, 8 Blind Memory, 12 Construct Drift, 12 Absence Algebra, 8 Sunk Cost TaskSpecs) across six synthetic scientific domains.
- **Deterministic state compilation:** Each `TaskSpec` defines a world generator, deterministic state compiler, legal actions, oracle, and interventions; `SciStateForge` derives relations such as `Selected_From`, `Stopped_After`, and `Sealed_Until` from public events, exposed identically in Flat SSG and typed SVL (the reader never sees the hidden oracle, but compiler and oracle share a designed task ontology).
- **Compared to prior benchmarks:** Relative to MemCalib and The Memory Trust Gap, this benchmark adds executable scientific-use constraints rather than another recall test; it is an early diagnostic signal rather than a durable map revision.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Short structured synthetic histories are scored deterministically against TaskSpec oracles with task-clustered bootstrap intervals and no LLM judge.

- **Scale & representations:** 640 worlds and 1,920 public events (short structured histories, not a long-context stress test); main comparisons include 12,800 original plus 5,120 paired companion decisions (68,320 decisions across six matrices do not equal independent worlds), comparing Raw history, BM25 top-5 chunks, generic event graph, Flat SSG, and typed SVL across Qwen3-14B, Gemma-3-12B-IT, Mistral-7B-Instruct-v0.3, and Phi-3.5-mini-instruct.
- **Evaluation protocol & controls:** Deterministic checks grade scientific validity against the oracle, failing invalid JSON, refusals, and illegal or unparseable actions with no outcome-conditioned retries; seed-level paired differences average within TaskSpec then equally over 64 TaskSpecs (20,000 TaskSpec bootstraps). Counterfactual flip/invariance stays separate from both-correct validity (consistent wrong answers still satisfy invariance), and corruption/exact inverse repair are contrasted against size-matched irrelevant repairs; repository inventory was checked for availability without execution.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: four frozen readers, temperature 0, identical requests and finite legal actions within each comparison; scientific-use-valid decision rates on 64 TaskSpecs × 10 seeds, equally weighted by TaskSpec.

| Reader | Raw scientific-use-valid decision rate | Event Graph scientific-use-valid decision rate | Flat SSG scientific-use-valid decision rate | SVL scientific-use-valid decision rate |
|---|---|---|---|---|
| Qwen3-14B | 0.798 | 0.794 | 0.991 | 0.981 |
| Gemma-3-12B-IT | 0.733 | 0.719 | 0.903 | 0.902 |
| Mistral-7B-Instruct-v0.3 | 0.556 | 0.566 | 0.692 | 0.678 |
| Phi-3.5-mini-instruct | 0.480 | 0.478 | 0.609 | 0.570 |

Source: [Table 3; Appendices D/G/I](https://arxiv.org/html/2610.34767v1).

- **Main-table reading:** Flat SSG beats typed SVL in every row, refuting universal graph-serialization superiority.
- **Matched-source & de-overlapped controls:** In a separate family-balanced, token-matched source control, Flat minus matched source is `+0.194` (Qwen), `+0.193` (Mistral), `+0.011` (Gemma, CI crosses zero), and `−0.295` (Phi)—a distinct subset/control rather than a replacement for Table 3; dropping 22 tasks with literal state/action overlap leaves positive SVL − Event Graph gains on 42 tasks without ruling out broader synthetic-template shortcuts.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

Deterministic pre-compilation and short synthetic worlds limit extrapolation to autonomous long-term scientific memory.

- **Limitations & confounders:** Because the compiler pre-computes decision-relevant relations, results measure state compilation plus reading rather than learned writing/retrieval in an autonomous lab; finite actions, short histories, synthetic worlds, and shared ontology constrain generalization; more explicit state hurts Qwen/Gemma on Sunk Cost, exact repair does not help every reader, and a near-perfect cell certifies neither scientific-reasoning saturation nor real-world validity.
- **Remaining gap & next control:** Move to independently generated long histories, unseen scientific workflows, learned compilers with error accounting, and matched facts/tokens/interfaces across representations while retaining reader-specific regressions and both-correct counterfactual scores; the strongest supported claim is that controlled scientific-use constraints can be measured, not that graph memory is generally best.
<!-- EVIDENCE:limitations:END -->
