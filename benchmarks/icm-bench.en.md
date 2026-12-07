# ICM-Bench: organizing cross-time evidence around recurring people

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-03` · [Original source](https://arxiv.org/abs/2609.04438)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](icm-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/icm-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-09-03` |
| **Core Focus** | Tests person-linked recall, cross-episode identity retrieval and long-term profile inference over a synthetic multimodal life album. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.04438) · [💻 Code](https://github.com/Shidu-Ren/ICM-Bench) · [📦 Data](https://huggingface.co/datasets/ryanren0330/ICM-Bench) · [📊 Results JSON](../data/results/icm-bench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/9986817b7d76b625c7a864a02fa97307645a371b) |
| **Related Benchmarks** | [DynamicMem](dynamicmem.en.md) · [LoCoMo](locomo.en.md) · [LongMemEval](longmemeval.en.md) · [MemoryAgentBench](memoryagentbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/icm-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/icm-bench-light.svg" />
  <img alt="ICM-Bench primary-track score comparison chart (Overall accuracy (%))" src="../assets/charts/icm-bench-light.svg" width="100%" />
</picture>

<sub>Overall accuracy (%) · 21 recorded entries · 5 backbone models · Best recorded: 74% (Caption-memory / Gemini 3.1 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/icm-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read main Sections 1–5 and Appendices A–I, including all result tables, generation/curation records, human and judge protocols, full caption/answer/judge prompts and detailed failure traces. PDF prompt text checked. Official README inspected; no implementation audit, video playback audit or reproduction.

[arXiv 2609.04438v2 (2026-09-08)](https://arxiv.org/html/2609.04438v2)

[Auxiliary material (checked 2026-09-30)](https://github.com/Shidu-Ren/ICM-Bench/blob/beeb816a21085e23b8d0c38097576c0f4c0aad7d/README.md)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

ICM-Bench follows six recurring synthetic adults across a year-long video life album to evaluate identity-centric organization of cross-time multimodal evidence.

- **Measurement object & construction:** Planning specifies identities, scenes, and evidence before rendering video and fixed voices, followed by two-author answerability verification; 839 clips include 1 unnamed face–voice calibration clip and 838 dated memory clips, where Recall/Retrieval see question-specific prefixes and Profile sees the full timeline (gold IDs, answers, evidence spans, and named transcripts are withheld). A representative task links dated activities to the right person before inferring habits—recognizing activities while confusing people still fails.
- **Compared to prior benchmarks:** Relative to M3-Bench, where removing face or face–voice links barely moves accuracy, ICM-Bench centers recurring people in cross-time evidence selection (shifting evidence organization rather than extending M3-Bench data; aggregate QA still does not prove every item requires identity tracking).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Evaluation covers 141 minutes of synthetic video and 1,217 open-ended questions, while baselines operate under unequal perception, sampling, and retrieval budgets.

- **Scale:** 141 minutes total (140.6 minutes main memory) and 1,217 open-ended questions: 400 Recall, 500 Retrieval, and 317 Profile.
- **Evaluation protocol & system budgets:** Gemini direct baselines caption full clips; Qwen direct baselines use 12 uniform frames plus speakerless ASR; Vgent indexes at 1 fps, retrieves 5 nodes, and feeds 12 frames per clip; M3-Agent runs 2 fps for memorization and 5 fps for faces; HippoRAG2 indexes captions with cutoff filtering—matching answer instructions but not perception, retrieval, or call budgets.
- **Scoring:** Gemini 3 Flash judges semantic entailment at temperature `0.000001`; complete output and context budgets across all systems are omitted.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Table 4, selected Qwen3.5-9B comparisons

Same answerer and questions, with unequal perception/memory procedures. Both frameworks improve overall/event retrieval scores while lowering Profile accuracy; gains do not extend to every memory capability.

1217 overall; category denominators 400/500/317. Overall weights questions, not three equally weighted categories.

| System | Overall accuracy (%) | Recall (%) | Retrieval (%) | Profile (%) |
|---|---|---|---|---|
| Caption-memory / Qwen3.5-9B | 47.9 | 53.5 | 45.8 | 44.2 |
| Vgent / Qwen3.5-9B | 52.3 | 66.0 | 54.6 | 31.2 |
| HippoRAG2 / Qwen3.5-9B | 49.6 | 61.3 | 54.4 | 27.4 |

Locator: Table 4, selected Qwen3.5-9B comparisons · [Source](https://arxiv.org/html/2609.04438v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 4, visual-evidence and strong-reader references

ASR controls remove frames, visual captions and face cues, demonstrating value beyond transcripts without isolating face identity as the sole cause. Human scores average two untimed independent evaluators, not matched compute or a hard ceiling.

1217 questions overall and 317 Profile; human row averages two full answer sets.

| Configuration | Overall accuracy (%) | Profile (%) |
|---|---|---|
| Caption-memory / Gemini 3.5 Flash | 73.4 | 50.8 |
| ASR-only / Gemini 3.5 Flash | 38.7 | 31.9 |
| Caption-memory / Gemini 3.1 Pro | 74.0 | 60.3 |
| Human | 93.8 | 89.6 |

Locator: Table 4, visual-evidence and strong-reader references · [Source](https://arxiv.org/html/2609.04438v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Tables 1 and 4, identity-component diagnostic

Corresponding M3-Agent component removals; ICM uses the original Qwen2.5-Omni-7B SFT configuration. Compare directions within each benchmark, not absolute cross-benchmark scores. Removing links lowers ICM overall but raises Profile; no repeated-run intervals are supplied.

M3-Bench Web: all 575 questions from 100 randomly sampled videos. ICM: 1217 overall/317 Profile.

| Configuration | M3-Bench Web accuracy (%) | ICM overall (%) | ICM Profile (%) |
|---|---|---|---|
| M3-Agent full | 52.5 | 45.4 | 24.3 |
| M3-Agent no face | 55.3 | 41.0 | 24.3 |
| M3-Agent no equiv | 53.0 | 42.9 | 27.1 |

Locator: Tables 1 and 4, identity-component diagnostic · [Source](https://arxiv.org/html/2609.04438v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Appendix F, judge–human agreement on two audited answer runs

Each judge is compared with two independent human label sets and agreement is averaged. This validates correctness labels for two runs, not answer accuracy or all systems. Human evaluators completed answerability first, then verified model outputs.

1217 responses per audited run, 2434 total; two human label sets per run.

| Audited answer source | Gemini 3 Flash agreement (%) | GPT-5.4-mini agreement (%) |
|---|---|---|
| M3-Agent / Qwen2.5-Omni-7B SFT | 96.6 | 95.7 |
| Caption-memory / Gemini 3.1 Pro | 96.1 | 95.3 |

Locator: Appendix F, judge–human agreement on two audited answer runs · [Source](https://arxiv.org/html/2609.04438v2)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

A single synthetic cast, shared Gemini family across generation and strongest baseline, and answer-only primary scoring constrain generalization and attribution.

- **Limitations & confounders:** Only one synthetic cast is evaluated (the 30-clip theater theme tests pipeline construction only); generation and the strongest direct reader share the Gemini family; the prompt forbids `Unknown` and encourages reasonable guessing, making abstention instruction-specific; end-task QA neither scores identity links nor retrieval coverage directly; and real video, long-term appearance drift, and downstream actions remain unverified.
- **Reproducibility & task scope caveats:** The pinned README explicitly omits the direct caption-memory implementation; most questions name the person and test multimodal binding rather than purely unnamed face recognition (calibration links faces/voices without names); Profile accesses the full timeline unlike prefix-bounded Recall/Retrieval; and 95.3–96.6% judge agreement covers only two audited runs.
- **Remaining gap & next control:** Fix perception, answerer, and total budget across complete captions, retrieved snippets, and person–event graphs; add paired identity swaps, evidence removal, and oracle evidence alongside face/link ablations; score answers, identity links, and coverage separately; and validate on consented real video and independent synthetic casts.
<!-- EVIDENCE:limitations:END -->
