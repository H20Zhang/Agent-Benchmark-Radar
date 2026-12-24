# Beyond Recall

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-11` · [Original source](https://arxiv.org/html/2612.18117v1)<br>
> **MuRAG · Qwen3.5-9B — Strict Accuracy (%): 45.6%** (best of 9 configs (73.21% CESA@10, 52.21% conditional acc.)); **Mem0-A · Qwen3.5-9B — Strict Accuracy (%): 39.9%** (best explicit memory framework (Full-MM 41.5%, A-Mem 38.7%))<br>
> <sub>Table 2: Full Beyond Recall (1,269 QA, fixed Qwen3.5-9B answerer, Qwen3.5-35B-A3B extractor/captioner, Qwen3.5-122B-A10B judge), strict micro-averaged accuracy (%). <em>Main table fixes mid-sized Qwen3.5-9B answering over LoCoMo/MMDU-injected carrier histories; Mem0 and MIRIX complete access uses session-level proxies.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](beyond-recall.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/beyond-recall.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-11` |
| **Core Focus** | Fine-grained multimodal long-term agent memory benchmark spanning 1,865 images, 85 multi-page PDFs, and 314 videos across 1,163 trajectories, 23,775 timestamped sessions, and 1,269 QA pairs over 11 retrieval, reasoning, and management tasks. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Multimodal memory` · `Lifecycle integrity` · `Conversation and long histories` · `Documents and corpora` · `Multi-source and heterogeneous data` · `Answer quality` · `Retrieval quality` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.18117v1) · [💻 Code](https://github.com/Moritze-Chenyu/BeyondRecall) · [📦 Data](https://huggingface.co/datasets/Moritze-Chenyu/BeyondRecall) · [🌐 Project](https://beyond-recall.github.io/) · [📊 Results JSON](../data/results/beyond-recall.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/0e6287190e15a2a18d1f213770f385fcea38ea6c) |
| **Related Benchmarks** | [HEAMS](heams.en.md) · [WorldMemArena](worldmemarena.en.md) · [OmniMemBench](omnimembench.en.md) · [LifeTrail](lifetrail.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/beyond-recall-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/beyond-recall-light.svg" />
  <img alt="Beyond Recall primary-track score comparison chart (Strict Accuracy (%))" src="../assets/charts/beyond-recall-light.svg" width="100%" />
</picture>

<sub>Strict Accuracy (%) · 13 recorded entries · 3 backbone models · Best recorded: 45.6% (MuRAG / Qwen3.5-9B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/beyond-recall.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all main sections (Introduction, Related Work, Beyond Recall, Experimental Setup, Results and Analysis, Conclusion) and Appendices A–J of the primary paper covering dataset scale Table A3, task breakdown Table A4, modality distribution Table A5, model assignments Table A6, main Table 2/A8, evidence-access Table 3, per-modality Table 4, oracle-evidence Table 5, backbone-robustness Table A9, and blinded human audit Table A23, and verified the project page, GitHub repository, and HuggingFace dataset are accessible online. No independent experiment reproduction.

[arXiv:2612.18117v1](https://arxiv.org/html/2612.18117v1) · [Project page](https://beyond-recall.github.io/) · [Official GitHub](https://github.com/Moritze-Chenyu/BeyondRecall) · [HuggingFace Dataset](https://huggingface.co/datasets/Moritze-Chenyu/BeyondRecall)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

Beyond Recall measures **fine-grained long-term multimodal agent memory across retrieval, reasoning, and management**, testing whether memory frameworks can store, locate, combine, and update heterogeneous visual and document evidence (natural images, charts, multi-page PDFs, and videos) scattered across timestamped multi-session conversations.

- **Three-dimension, 11-task taxonomy & expert reconstruction:** The benchmark comprises **1,163 long-term trajectories, 1,269 QA pairs, 23,775 timestamped sessions, and 345,738 turns** (mean 20.44 sessions, 297.28 turns, and 10.4K tokens per trajectory), grounded in **1,865 unique source images, 85 multi-page PDFs, and 314 videos totaling 7.52 hours** (Tables A3–A5; primary evidence buckets: 828 image, 240 video, 70 chart, 55 PDF, and 76 text/missing-media controls). Eleven fine-grained tasks span **Memory Retrieval (493 Q)** (Property & State Retrieval PSR, High-Density Extraction HDE, Cross-Modal Matching CMM, Temporal Anchoring TA), **Memory Reasoning (370 Q)** (Temporal State Evolution TSE, Causal & Intent Inference CII, Cross-Modal Relation CMR), and **Memory Management (406 Q)** (Long-Term Semantic Summary LTMS, Conflict Detection CD, Refusal to Answer RA, Memory Update MU). Construction separates LLM storyline ideation from ground-truth authority: experts author seed tasks from real media, discard model drafts, reconstruct all memory fragments, timestamps, minimal evidence sets, and QA from scratch, inject atomic tasks into LoCoMo/MMDU carrier histories as distractors, and audit grounding and leakage via media-masked human review (Question-Only achieves only 6.15% and Text-Only 24.51% in Table 5).
- **Compared to prior benchmarks:** Unlike text-centric memory benchmarks such as [LoCoMo](locomo.en.md), [LongMemEval](longmemeval.en.md), and [MemoryAgentBench](memoryagentbench.en.md), or image-only multimodal benchmarks like [Mem-Gallery](mem-gallery.en.md) and [MEMLENS](memlens.en.md), Beyond Recall unifies images, charts, multi-page PDFs, and videos within one timestamped multi-session protocol while pairing strict end-to-end accuracy with Any-Hit@10, Complete Evidence-Source Access (CESA@10), and conditional accuracy given complete access (`Acc. | complete`).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Beyond Recall evaluates nine configurations across three paradigms under one unified trajectory-isolated protocol, fixing the answer backbone, caption cache, and judge to separate memory-framework behavior from generation capacity.

- **Unified backbones & nine configurations:** Evaluated methods span full-context baselines (`Full-MM` native multimodal, `Full-Cap` caption-serialized), retrieval pipelines (`RAG-D` BGE-small dense, `RAG-H` BGE+BM25 RRF hybrid, `MuRAG` dual text BGE + `Qwen3-VL-Embedding-8B` visual RRF), and explicit agent memory frameworks (`Mem0-A` legacy non-graph, `Mem0-O` newer framework, `A-Mem`, `MIRIX`). Main Table 2 fixes `Qwen3.5-9B` (temperature 0, thinking disabled) as answerer, `Qwen3.5-35B-A3B` for cross-framework memory extraction/evolution and shared image/PDF/video captioning, and temperature-zero `Qwen3.5-122B-A10B` as shared judge (validated against four human raters on 150 predictions), with `K=10` retrieval limit, post-ingestion snapshot restoration per query, and strict inclusion of API/parsing failures in the denominator.
- **Oracle & backbone-robustness controls:** Table 5 contrasts Question-Only (6.15%), Text-Only (24.51%), Full-Context (37.04%–41.53%), and Evidence-Only Oracle (60.22%–61.35%), confirming multimodal necessity. Appendix Table A9 replays frozen evidence across four answer backbones (`Qwen3.5-4B/9B/27B/35B-A3B`): scaling to `Qwen3.5-27B` lifts the three-method mean from 38.61% to 49.38%, yet compressed explicit memory (`Mem0-A`, +4.26 pp) hits a tighter ceiling than raw retrieved sessions (`RAG-D`, +15.91 pp).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Full Beyond Recall benchmark (1,163 multi-session trajectories, 1,269 QA pairs, 23,775 timestamped sessions, 10.4K average tokens across 1,865 images, 85 multi-page PDFs, and 314 videos), using unified Qwen3.5-9B answering, Qwen3.5-35B-A3B memory extraction/captioning, and temperature-zero Qwen3.5-122B-A10B judging; strict micro-averaged accuracy (%) averaged over three runs.

| Method | Retrieval (%) | Reasoning (%) | Management (%) | All (%) | Complete Access (%) | Acc. \| complete (%) |
|---|---|---|---|---|---|---|
| MuRAG | 52.7 | 41.4 | 40.9 | 45.6 | 73.21 | 52.21 |
| Full-MM | 39.4 | 34.3 | 50.7 | 41.5 | 98.55 | 41.11 |
| Mem0-A | 44.6 | 34.1 | 39.7 | 39.9 | 79.83 | 43.73 |
| A-Mem | 46.5 | 28.6 | 38.4 | 38.7 | 90.70 | 35.62 |
| Full-Cap | 40.2 | 26.8 | 42.6 | 37.0 | 100.00 | 37.04 |
| Mem0-O | 42.4 | 28.1 | 38.2 | 36.9 | 68.87 | 41.99 |
| RAG-D | 44.8 | 23.8 | 31.5 | 34.4 | 89.36 | 36.86 |
| MIRIX | 34.7 | 21.9 | 33.3 | 30.5 | 15.26 | 38.95 |
| RAG-H | 38.7 | 16.2 | 32.5 | 30.2 | 72.89 | 35.46 |

No evaluated system crosses **50%** strict accuracy, leaving Beyond Recall firmly in the frontier regime: dual-branch multimodal retrieval `MuRAG` leads overall at **45.6%**, native `Full-MM` reaches **41.5%**, top explicit memory frameworks `Mem0-A` and `A-Mem` score **39.9%** and **38.7%**, and multimodal-oriented `MIRIX` trails at **30.5%**. Table 3 exposes a striking access-versus-use gap: across the seven retrieval and explicit-memory systems, mean Any-Hit@10 is 89.45% and Complete Evidence Access reaches **70.02%**, yet conditional answer accuracy even when all evidence is delivered averages only **40.69%** (e.g., `A-Mem` attains 90.70% complete access but only 35.62% conditional accuracy). Per-dimension and per-modality tables (Tables 2 and 4) confirm no architecture dominates all axes: `Full-MM` leads Management (50.7%, Refusal 63.9%), caption-backed `A-Mem` and `RAG-D` excel on dense Charts (82.9%, 80.0%) and PDFs (36.4%, 30.9%), whereas native multimodal pipelines lead Videos (`MuRAG` 33.8%, `Full-MM` 32.5%) and Reasoning (32.52% vs. 26.29% caption/text average).

[arXiv:2612.18117v1](https://arxiv.org/html/2612.18117v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Beyond Recall brings images, charts, PDFs, and videos under one fine-grained, provenance-tracked multi-session benchmark, yet injected carrier histories, a single main-table 9B answerer, and proxy provenance APIs bound interpretation.

- **Limitations & confounders:** Atomic tasks are injected into adapted LoCoMo/MMDU carrier histories; a blinded 100-trajectory audit (Table A23) shows raters detect injected vs. authored trajectories at 61.33% balanced accuracy with slightly lower coherence and temporal consistency (-0.25 to -0.40 on a 1–5 scale). Main Table 2 fixes a mid-sized `Qwen3.5-9B` answerer (Appendix F.3 shows frontier services score much higher on a 550-question full-history subset), so headline accuracy couples architecture with 9B multimodal capacity. `Mem0` and `MIRIX` lack turn-level provenance APIs and rely on session-level CESA proxies; 22 long-PDF oracle cases lack verifiable full-page native payloads; and all text-only systems share a single `Qwen3.5-35B-A3B` captioning bottleneck.
- **Remaining gap & next control:** Beyond Recall is English-only and replay-based, omitting audio streams, interactive web/3D environments, ingestion/retrieval latency and storage cost accounting, clarification turns, and verifiable multimodal deletion. Next controls should benchmark frontier multimodal backbones on the full 1,269-question set under matched cost budgets and add counterfactual visual-value perturbations to verify genuine visual grounding over language priors.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.18117v1](https://arxiv.org/html/2612.18117v1) · [Project](https://beyond-recall.github.io/) · [GitHub](https://github.com/Moritze-Chenyu/BeyondRecall) · [HuggingFace](https://huggingface.co/datasets/Moritze-Chenyu/BeyondRecall)
