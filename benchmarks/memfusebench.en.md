# MemFuseBench: fusing source-tagged events without losing provenance

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-07-21` · [Original source](https://arxiv.org/abs/2608.18704)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memfusebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memfusebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-07-21` |
| **Core Focus** | Cross-source memory benchmark for linking, causal fusion, conflict arbitration, and provenance over heterogeneous event streams. |
| **Evaluation Facets** | `Long-term recall` · `Lifecycle integrity` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.18704) · [📦 Data](https://github.com/Darwin-Agent/Mi-Memory/tree/master/MemFuse/MemFuseBench) · [📊 Results JSON](../data/results/memfusebench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/660441819b931d4b953873222bdc9c34c7641a9b) |
| **Related Benchmarks** | [WorldMemArena](worldmemarena.en.md) · [The Compaction Cliff](compaction-cliff.en.md) · [Utility Under Attack](utility-under-attack.en.md) · [PerMemSafe](permemsafe.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memfusebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memfusebench-light.svg" />
  <img alt="MemFuseBench primary-track score comparison chart (Overall checklist score)" src="../assets/charts/memfusebench-light.svg" width="100%" />
</picture>

<sub>Overall checklist score · 9 recorded entries · 2 backbone models · Best recorded: 0.5223 (Long-Context / GPT-4.1-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memfusebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

The full primary paper was read for methods, setup, results and limitations; experiments were not independently reproduced.

The complete main paper and Appendices A–E were read, including all published construction, fusion, retrieval, reader and judge prompts. The appendix explicitly selects from a larger prompt library; unpublished prompts were not reviewed. No experiments were rerun.

[Full primary paper](https://arxiv.org/pdf/2608.18704v1) · arXiv:2608.18704v1
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## Relation to neighboring evaluations

MemFuseBench introduces **cross-source semantic event fusion** with provenance retention as its core added evaluation axis.

- **Compared to prior benchmarks:** Relative to LoCoMo and LongMemEval conversation memory, this benchmark distributes one episode across devices, applications, users, and time, requiring complementary evidence integration, conflict resolution, and perspective tracking.
- **Distinction from multimodal sensor suites:** Adjacent to LifeBench and SMMBench, it uses semantic events projected from shared latent scenarios rather than independently collected raw multimodal sensor streams, so source tags should not be equated with raw perception capability.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

The Scene-to-Sensor pipeline projects shared latent scenarios into device-scoped event logs to test cross-source evidence fusion and provenance recovery.

- **Measurement object:** Generates personas, devices, causal timelines, and timestamped observations bounded by each device’s view, then derives six question types, removes duplicates and common-sense shortcuts, and injects answer-preserving distractors.
- **Verification & scale:** Stagewise review and correction are followed by three strong full-context models and human adjudication of disagreements (roughly 20% of questions revised); six scenarios yield 7,823 events and 357 questions averaging 9.4 evidence events (15.2 across 71 fusion questions vs. 2.8 across 70 conflict questions).
- **Example & MemFuse baseline:** A representative task combines household dialogue, a work calendar, and a phone call while rejecting a wrong-day record; MemFuse retains immutable atomic events, uses fused summaries as retrieval entries, and links membership, causal, and semantic edges to trace back original events.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup and scoring

Bounded-entry memory systems and full-context baselines are compared across three backbones without matched final token or compute budgets.

- **Evaluation protocol & backbones:** Qwen3-30B-A3B, GPT-4.1 Mini, and Gemini 3.1 Flash Lite each handle both system-specific LLM calls and final answering with BGE-M3 embeddings; full context reads the entire scenario, whereas other systems return 20 context entries without matched tokens or compute.
- **Retrieval & packing caps:** MemFuse starts from 30 seed candidates with up to 3 rewrites, 2 causal hops, 1 semantic hop (threshold 0.8), and 2–5 answer-time retrieval rounds; Appendix C allows up to 3 fused summaries (up to 10 members each) that count toward the 20-entry limit, under a 128,000-character cap.
- **Generation & judging:** Answers use temperature 1 and 2,048 output tokens (4,096 for construction/planning); GPT-4.1 Mini judges at temperature 0 with 4,096 tokens, averaging checklist coverage per question (not equally across categories, and with no separate penalty for extra hallucinations); unresolved failures after 8 retries and 3 format retries withhold aggregates rather than scoring zero.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Quality and token cost under one backbone

Overall averages 357 questions on a zero-to-one scale; Fusion has 71. Bounded systems return twenty entries, unlike full context. Token totals cover the evaluation, not per-query prices; dashes mean unavailable/inapplicable.

| System | Overall checklist score | Fusion score | Ingest tokens millions | Inference tokens millions |
|---|---|---|---|---|
| Naive RAG | 0.3289 | 0.1823 | — | 0.76 |
| EverMemOS | 0.455 | 0.3945 | 55.3 | 12.31 |
| MemFuse | 0.4574 | 0.3308 | 29.73 | 7.1 |
| Long context | 0.5223 | 0.4219 | — | — |

Source: Table 2, GPT-4.1 Mini block · [Paper](https://arxiv.org/pdf/2608.18704v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Larger effect from answer-time retrieval than prebuilt structure

Same 357 questions, Gemini 3.1 Flash Lite, twenty final entries and GPT-4.1 Mini judge; zero-to-one mean coverage. One component is removed at a time without equalized calls/tokens; no intervals.

| Variant | Overall checklist score |
|---|---|
| MemFuse | 0.4698 |
| Without agentic retrieval | 0.3662 |
| Without retrieval constraints | 0.4185 |
| Without graph | 0.4514 |
| Without fused memory | 0.4618 |

Source: Figure 4 and ablation discussion · [Paper](https://arxiv.org/pdf/2608.18704v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the evidence supports

MemFuse posts the highest overall point estimate among bounded-entry systems across all three backbones, yet iterative answer-time retrieval drives most of the gain and neither quality nor cost dominance is universal.

- **Relative to baselines:** Full context remains stronger under GPT and Gemini, and MemFuse’s GPT margin over EverMemOS is only 0.0024.
- **Ablation attribution:** Removing Gemini answer-time agentic retrieval drops score by 0.1036 versus 0.0080 for removing fused summaries, indicating search contributes heavily; because component removals also alter compute, the gap cannot be attributed purely to graph structure.
- **Cost boundary:** Under Qwen, MemFuse ingestion requires 93.27 million tokens versus 76.52 million for EverMemOS, so token savings are not universal.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source gaps and next test

Synthetic scenario breadth, judge-backbone overlap, and text-vs-appendix discrepancies bound external validity and mechanism attribution.

- **Limitations & confounders:** Only six synthetic scenarios underlie all 357 questions, so source realism, conflict authority, and causal links inherit generator assumptions; model-guided revisions (~20%) do not establish an independent human ceiling or label agreement; one tested backbone shares the judge family, checklist coverage does not audit per-claim provenance, memory units vary in length/compression, reader prompts differ slightly, and single-pass scores lack confidence intervals.
- **Source-text discrepancies:** The main text describes 20 atomic events, whereas Appendix C admits fused summaries first and charges them as entry slots (requiring implementation verification); the main ranking prose mentions temporal decay, while the explicit appendix formula lists graph-hop decay, RRF, path priors, and a zeroed date boost (no unreported temporal constant should be inferred); the full prompt library and synthesis-model role details remain unpublished.
- **Remaining gap & next control:** Cluster uncertainty by scenario, compare systems under matched final tokens and search calls, ablate individual evidence events to verify multi-source necessity, and validate on independently collected records with human provenance and hallucination audits.
<!-- EVIDENCE:limitations:END -->
