# LifeTrail

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-05` · [Original source](https://arxiv.org/html/2612.09085v1)<br>
> **A-MEM · GPT-6 Luna — Overall Accuracy (%): 70.2** (best of 7 systems on full set (gold ceiling 85.7%)); **Kimi K3.1 Pro · Agentic RAG — LifeTrail-Hard Accuracy (%): 75.0** (Table S4 100-question Hard subset at max effort)<br>
> <sub>Table 2: LifeTrail 1,327-question full set (154 users, up to 3-month real multimodal life traces) across 7 memory/RAG systems and 3 answerers (GPT-6 Luna gold-evidence ceiling 85.7%). <em>Single-wearable traces omit on-phone events and raw audio; histories are frozen read-only snapshots and LifeTrail-Hard has 100 questions (±10 pt CI).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](lifetrail.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/lifetrail.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-05` |
| **Core Focus** | Evaluates multimodal personal memory, personalization, proactive assistance, and visual/audio grounding via 1,327 MCQs across 16 tasks built on LifeAtlas, a 3-month real-world wearable dataset of 180k+ records from 154 users. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Multimodal memory` · `Memory-driven action` · `User state and personalization` · `Multi-source and heterogeneous data` · `Offline execution traces` · `Answer quality` · `Retrieval quality` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.09085v1) · [🌐 Project](https://wangzixuan-looki.github.io/lifetrail.github.io) · [📊 Results JSON](../data/results/lifetrail.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d09d2ccd21c4f653e44c832d60d466313456bdec) |
| **Related Benchmarks** | [R²-MobileMemory](r2-mobilememory.en.md) · [AstroMemBench](astromembench.en.md) · [HEAMS](heams.en.md) · [LongMemEval-V2](longmemeval-v2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lifetrail-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lifetrail-light.svg" />
  <img alt="LifeTrail primary-track score comparison chart (Overall Accuracy)" src="../assets/charts/lifetrail-light.svg" width="100%" />
</picture>

<sub>Overall Accuracy (%) · 31 recorded entries · 10 backbone models · Best recorded: 70.2% (A-MEM / GPT-6 Luna) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/lifetrail.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and Appendices A–G of the primary paper covering the LifeAtlas real-world life-trace dataset, 16-task taxonomy Table S1, seed question examples Table S2, main results Table 2 and bootstrap intervals Table S3, LifeTrail-Hard reasoning-effort scaling Table S4, input-token budget Table S5, and Appendix G limitations, and verified the official project page is accessible online. No independent experiment reproduction.

[arXiv:2612.09085v1](https://arxiv.org/html/2612.09085v1) · [Project page](https://wangzixuan-looki.github.io/lifetrail.github.io)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

LifeTrail evaluates **multimodal personal memory, personalization inference, and proactive assistance over multi-month real-world wearable life traces**, testing whether a personal AI assistant can locate scattered evidence across photos, audio transcripts, locations, and assistant chats prior to an anchor timestamp to recall details, track revised facts, infer traits, and decide when to intervene.

- **Real-world corpus & four-capability design:** The authors first collect **LifeAtlas**, containing over 180k multimodal life records—including over 95k continuous activity moments and 250k+ photos—from 154 real users wearing a lifelogging camera between mid-July and mid-October 2026 (strictly causally truncated before each query's anchor time `t_q`). Built via an agentic evidence-sampling pipeline with cross-model validation and human review, **LifeTrail** comprises 1,327 multiple-choice questions across 154 users (plus **LifeTrail-Hard**, 100 screening-selected questions from 57 users spanning all 16 tasks). Its 16 tasks span four capabilities: Personalization (410 items: product/lifestyle/communication preferences, psychological inference, scenario advice, hallucination probes), Memory (430 items: single-hop, multi-hop, updated facts, 7-day habit aggregation), Proactive assistance (264 items: should-disturb, message selection, next-behavior forecast), and Multimodal Grounding (223 items: visual detail, image localization, audio detail).
- **Compared to prior benchmarks:** Unlike synthetic or short-horizon suites such as [LoCoMo](locomo.en.md), [LongMemEval](longmemeval.en.md), [Mem-Gallery](mem-gallery.en.md), [MemEye](memeye.en.md), and [LifeBench](lifebench.en.md), LifeTrail grounds all four capabilities in 3-month real wearable traces under causal time truncation, jointly testing factual revision, restraint against unsupported preferences/interruptions, and retrieval-vs-reasoning ceilings via matched no-evidence and gold-evidence bounds.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

LifeTrail compares query-agnostic memory consolidation against query-aware retrieval on identical causally truncated histories and MCQ scoring, while isolating reasoning effort from tool-call budgets on LifeTrail-Hard.

- **Evaluation protocol & controls:** Across all 1,327 questions, three query-agnostic memory methods (`A-MEM`, `Mem0`, `MemFit`, building memory stores before seeing questions) are compared against four query-aware RAG pipelines (`Naive RAG` top-10 text+caption records with photos; `MM RAG w/o rerank` and `MM RAG w/ rerank` using fused multimodal embeddings; `Agentic RAG` with up to 15 search/open tool calls), bracketed by `No evidence` and `Gold evidence` bounds. Every setting is run with three answer models: `Qwen3.8-Flash` (thinking off), `DeepSeek-V4.1-Flash` (thinking off), and `GPT-6 Luna` (medium thinking); empty or unparseable responses count as wrong, and Table S3 reports 10,000-replicate bootstrap 95% CIs (within ±2.7 points overall). Because `GPT-6.1 Sol` authored and difficulty-screened items, it is explicitly excluded from evaluation to prevent self-bias.
- **Test-time scaling & cost audit:** On the 100-question `LifeTrail-Hard` split, 22 frontier models from 11 providers are evaluated under `Agentic RAG` across reasoning-effort tiers and tool-call caps (4 to 32), showing that raising reasoning effort (`Qwen3.8-Max` +46 pts, `GPT-6 Luna` +37 pts) yields far larger gains than doubling the tool budget from 16 to 32 calls (at most +2 pts).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: LifeTrail full 1,327-question multimodal life-trace benchmark (154 real users, up to 3 months of records), comparing 7 memory/RAG methods plus no-evidence lower and gold-evidence upper bounds across Qwen3.8-Flash (no thinking), DeepSeek-V4.1-Flash (no thinking), and GPT-6 Luna (medium thinking) on accuracy (%) and mean input tokens per question (k tok).

| System & Answerer | Pers. Infer. (%) | Mem. Recall (%) | Pro. Infer. (%) | Visual (%) | Audio (%) | Overall (%) | Input (k tok) |
|---|---|---|---|---|---|---|---|
| A-MEM · GPT-6 Luna | 78.2 | 67.1 | 53.6 | 71.3 | 86.0 | 70.2 | 47.8 |
| Mem0 · GPT-6 Luna | 75.0 | 66.6 | 58.6 | 51.5 | 80.9 | 68.1 | 101.2 |
| Naive RAG · GPT-6 Luna | 75.1 | 61.1 | 52.5 | 69.8 | 73.8 | 65.3 | 13.8 |
| MemFit · GPT-6 Luna | 65.3 | 54.6 | 56.7 | 60.3 | 72.9 | 62.3 | 20.2 |
| MM RAG w/ rerank · GPT-6 Luna | 73.4 | 47.9 | 51.7 | 50.0 | 57.0 | 58.9 | 5.8 |
| MM RAG w/o rerank · GPT-6 Luna | 68.8 | 49.6 | 49.6 | 47.4 | 52.3 | 56.1 | 4.5 |
| Mem0 · DeepSeek-V4.1-Flash | 67.8 | 58.7 | 26.7 | 46.1 | 69.0 | 56.0 | 98.8 |
| A-MEM · Qwen3.8-Flash | 66.6 | 58.4 | 19.2 | 44.7 | 78.7 | 54.0 | 49.0 |
| Agentic RAG · DeepSeek-V4.1-Flash | 57.8 | 55.5 | 31.1 | 63.8 | 64.5 | 52.3 | 48.7 |
| Agentic RAG · GPT-6 Luna | 52.0 | 59.7 | 34.9 | 61.2 | 65.4 | 51.8 | 23.3 |
| No evidence · GPT-6 Luna (lower) | 53.2 | 37.8 | 41.2 | 34.5 | 41.1 | 44.2 | 0.1 |
| Gold evidence · GPT-6 Luna (upper) | 90.2 | 93.3 | 54.2 | 91.4 | 93.5 | 85.7 | 14.1 |

Across all 1,327 questions, query-agnostic consolidation leads retrieval baselines—`A-MEM` (70.2%) and `Mem0` (68.1%) with `GPT-6 Luna` outperform `Naive RAG` (65.3%) and `Agentic RAG` (51.8%)—yet **every memory and RAG setting remains at least 15 points below its gold-evidence upper bound** (85.7% for `GPT-6 Luna`, 74.6% for `Qwen3.8-Flash`, 74.5% for `DeepSeek-V4.1-Flash`), pinpointing evidence retrieval as the primary bottleneck (`MM RAG w/ rerank` retrieves only 20.1% of gold records in top-10, and the `Qwen3.8-Flash` agent opens 31.1%). Crucially, `Agentic RAG` improves factual recall and visual grounding over reranked multimodal RAG yet hurts personalization and updated-fact accuracy by overturning 2–3× as many already-correct personalization answers. Even with gold evidence, proactive inference caps at 54.2% for `GPT-6 Luna` (chance 36.1%). On `LifeTrail-Hard` (Table S4), open-weight `Kimi K3.1 Pro` leads at 75% at max effort (74% in main Fig. 1), ahead of `GPT-6 Sol` (70%) and `Qwen3.8-Max` (62%).

[arXiv:2612.09085v1](https://arxiv.org/html/2612.09085v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

LifeTrail dramatically improves ecological validity by grounding personal-assistant evaluation in multi-month wearable traces, yet single-device demographics, transcribed audio, frozen query snapshots, and difficulty screening constrain absolute score generalization.

- **Limitations & confounders:** LifeAtlas comes from 154 users wearing one camera type for up to 91 days, omitting on-phone and private activities and narrowing population diversity. Audio is stored only as transcripts and summaries rather than raw waveforms, excluding speaker identity and acoustic memory. Histories are frozen at fixed anchor timestamps, so self-evolving memory updates during live deployment are not tested. Difficulty screening selects items that screening agents miss, depressing absolute accuracy relative to natural question distributions, and `LifeTrail-Hard` contains only 100 items (95% CIs roughly ±10 points). Production assistants with built-in memory and user-finetuned models are not included.
- **Remaining gap & next control:** Static MCQs over read-only wearable histories leave open cross-app digital behavior logs, online write/consolidation policies, and user-initiated memory deletion or privacy controls. Next controls should pair privacy-preserving multi-device traces with open-ended proactive interventions, continual write streams, and production memory-assistant baselines.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.09085v1](https://arxiv.org/html/2612.09085v1) · [Project Page](https://wangzixuan-looki.github.io/lifetrail.github.io)
