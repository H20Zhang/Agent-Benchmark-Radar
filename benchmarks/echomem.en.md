# EchoMem

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-03` · [Original source](https://arxiv.org/html/2612.05380v1)<br>
> **PersonaMem-v2 · DeepSeek-V4.1-Flash — E2E Score (0–100): 58.5** (best of 11 systems (78.3% EDR; GT ref 76.1)); **TDB-AM · DeepSeek-V4.1-Flash — E2E Score (0–100): 54.2** (best progressive-disclosure system (61.7% EDR))<br>
> <sub>Table 2: EchoMem 1,006-instance main set (histories <=100K tokens) across 11 systems sharing DeepSeek-V4.1-Flash, Qwen3-Embedding-8B, and a 10-item / 2,048-token delivery cap. <em>Built on synthetic BEAM dialogues with DeepSeek-V4.1-Flash throughout; C3/O4 subtypes are small and preferences do not conflict over time.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](echomem.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/echomem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-03` |
| **Core Focus** | Evaluates implicit memory associations across 1,309 long-horizon conversational instances (up to 193K tokens) organized into 9 constraint- and optimization-oriented subtypes, decomposing pipeline failure into retention (BHR), delivery (EDR), utilization (UR), and rubric-scored E2E. |
| **Evaluation Facets** | `Long-term recall` · `Structured memory` · `User state and personalization` · `Conversation and long histories` · `Answer quality` · `Retrieval quality` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.05380v1) · [💻 Code](https://github.com/Collab-Gen/EchoMem) · [📊 Results JSON](../data/results/echomem.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/425e89420cbb8484e1002946e106da44665c8936) |
| **Related Benchmarks** | [PantryBenchGen](pantrybenchgen.en.md) · [HEAMS](heams.en.md) · [MEMPROBE](memprobe.en.md) · [InMind](inmind.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/echomem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/echomem-light.svg" />
  <img alt="EchoMem primary-track score comparison chart (E2E Score)" src="../assets/charts/echomem-light.svg" width="100%" />
</picture>

<sub>E2E Score · 22 recorded entries · 1 backbone model · Best recorded: 58.5 (PersonaMem-v2 / DeepSeek-V4.1-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/echomem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and key appendix protocols of the primary paper covering the 9-subtype implicit-association taxonomy, dynamic rubric validation, main Table 2, category breakdown Table 3, cross-benchmark Table 4, rubric validity Table 5, and cross-judge Table 6, and verified the public GitHub repository is accessible online. No independent experiment reproduction.

[arXiv:2612.05380v1](https://arxiv.org/html/2612.05380v1) · [Official code & data](https://github.com/Collab-Gen/EchoMem)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

EchoMem measures **implicit associations in long-term conversational assistants**, isolating whether a memory system not only retains a past fact in storage but retrieves, delivers, and actually integrates it when the current user request never states the link explicitly.

- **Measurement object & taxonomy:** Grounded in regulatory focus theory, EchoMem organizes implicit associations by omission consequence into **Constraint-Oriented (C)** subtypes—taxonomic (C1), causal (C2), and normative (C3), where ignoring memory causes incorrect or harmful advice—and **Optimization-Oriented (O)** subtypes—state (O1), goal (O2), value (O3), prior experience (O4), preference (O5), and relationship (O6), which govern personalization quality. Built on multi-session simulated BEAM dialogues, EchoMem spans 1,309 instances with histories up to 193K tokens (1,006 instances up to 100K tokens for the main evaluation set, with the remainder reserved for length scaling). Each instance pairs a dialogue-grounded target memory, a bridging relation, and an explicit-cue-filtered request verified to gain from memory over a memory-free answer.
- **Compared to prior benchmarks:** Unlike explicit-retrieval suites such as [LoCoMo](locomo.en.md) and [LongMemEval](longmemeval.en.md), or narrower implicit-cue datasets such as [LoCoMo-Plus](locomo-plus.en.md) (396 instances, 0% C subtypes), [InMind](inmind.en.md) (123 instances concentrated in C2/C3/O1), and [LoCoMo-Conv](locomo-conv.en.md) (3,493 instances, 40.3% O5 and <2% C), EchoMem spans all 9 subtypes with per-instance dynamic rubrics (Target Association TA and Action Integration AI) and decomposes end-to-end scores into **Bank Hit Rate (BHR) → Effective Delivery Rate (EDR) → Utilization Rate (UR) → End-to-End (E2E)**.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

EchoMem benchmarks 11 memory systems across four architectural families under a shared LLM backbone, shared embedding model, and fixed delivery budget, separating storage retention from retrieval delivery and downstream utilization.

- **Evaluation protocol & controls:** The 11 systems span basic RAG (Vanilla RAG), schema-based memory (Mem0, Lychee-v2, PersonaMem-v2), graph-based memory (Mem0^g, SimGraph, DescGraph), and progressive disclosure (RAPTOR, HyperMem, TDB-AM, Infini Memory), alongside a ground-truth delivery reference (GT). Each system builds its store once per dialogue history and reuses it across associated queries. All systems share `DeepSeek-V4.1-Flash` for LLM-based memory operations, response generation, and primary rubric judging, plus `Qwen3-Embedding-8B`, with every delivery capped at 10 items and 2,048 tokens while withholding raw history from the responder.
- **Rubric validation & cross-judge checks:** Table 5 validates the dynamic rubric across six response behaviors (94.3% pass on scoring no-memory answers 0; 95.9% pass on AI=0 when mentioning without applying; 98.6% pass on silent adaptation). Table 6 audits 2,400 paired scores against cross-family judges (`Qwen3.8-Flash` 77.7% exact E2E agreement, `GLM-5.3-Flash` 79.0%, Spearman rank correlation ρ ≥ 0.927), and blind human evaluation achieves 86%–96% exact agreement.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: EchoMem 1,006-instance main evaluation set (conversation histories up to 100K tokens); all 11 memory systems and GT reference share DeepSeek-V4.1-Flash (memory operations, response generation, primary judge) and Qwen3-Embedding-8B with a delivery cap of 10 items and 2,048 tokens; BHR, EDR, and UR are percentages and E2E is on a 0–100 dynamic rubric scale.

| System | BHR (%) | EDR (%) | UR (%) | E2E (0–100) |
|---|---|---|---|---|
| PersonaMem-v2 | 98.8 | 78.3 | 86.3 | 58.5 |
| TDB-AM | 100.0 | 61.7 | 88.7 | 54.2 |
| Infini | 98.1 | 68.7 | 87.7 | 54.1 |
| RAPTOR | 100.0 | 52.9 | 86.3 | 48.4 |
| Mem0 | 94.3 | 52.3 | 88.7 | 46.6 |
| Lychee-v2 | 97.9 | 52.6 | 86.6 | 45.8 |
| Mem0^g | 95.2 | 50.0 | 84.6 | 44.8 |
| SimGraph | 97.8 | 41.7 | 90.1 | 42.9 |
| HyperMem | 100.0 | 39.8 | 84.5 | 41.8 |
| DescGraph | 97.3 | 44.2 | 84.7 | 41.6 |
| Vanilla RAG | 100.0 | 34.2 | 93.0 | 41.0 |
| GT (reference) | 100.0 | 100.0 | 100.0 | 76.1 |

Across all 11 systems, mean storage retention (BHR) reaches 98.1%, yet Effective Delivery Rate (EDR) collapses to 52.4% under implicit lexical/intent gaps, dragging mean E2E down to 47.2 against the 76.1 GT reference (EDR–E2E Pearson r ≈ 0.97). `PersonaMem-v2` leads at 58.5 E2E and 78.3% EDR by always injecting a structured user profile, followed by progressive-disclosure systems `TDB-AM` (54.2) and `Infini` (54.1), while graph-based methods (41.6–44.8) lag schema-based baselines. Even conditional on 100% delivery, mean Utilization Rate reaches only 87.4%, with Constraint-Oriented associations (C: 97.9% UR, 55.3 E2E) utilized more reliably than Optimization-Oriented ones (O: 86.7% UR, 46.6 E2E).

[arXiv:2612.05380v1](https://arxiv.org/html/2612.05380v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

EchoMem pinpoints implicit-association failure to delivery bottlenecks and post-delivery utilization gaps under controlled budgets, yet synthetic dialogue sourcing, uneven subtype frequencies, and a single default backbone bound generalization.

- **Limitations & confounders:** Conversations derive from simulated BEAM histories rather than organic user logs, and natural topical sampling leaves rarer subtypes like normative constraints (C3, 1.2%) and prior experiences (O4, 0.8%) small enough to serve only as descriptive indicators. Construction, memory operations, response generation, and primary judging all standardize on `DeepSeek-V4.1-Flash`; although cross-family judges preserve system rankings (ρ ≥ 0.927) and GT response ablations preserve C > O, full 11-system cross-backbone reruns are not reported. Dynamic rubrics score targeted incremental adaptation rather than holistic helpfulness, and `PersonaMem-v2`'s always-on profile benefit is not stress-tested under rapidly contradicting preference updates.
- **Remaining gap & next control:** Static multi-session logs do not cover conflicting preference drift, multimodal implicit cues, or interactive clarification turns. Next controls should pair organic longitudinal interaction histories with dynamic preference-override tracks, multi-backbone response matrices, and write/retrieval cost-latency Pareto curves.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.05380v1](https://arxiv.org/html/2612.05380v1) · [GitHub](https://github.com/Collab-Gen/EchoMem)
