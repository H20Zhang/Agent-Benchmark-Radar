# MemRR

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-30` · [Original source](https://arxiv.org/html/2611.40794v1)<br>
> **Kimi-K3 (Full Context 1M) — Overall LLM-Judge (0–1): 0.5891** (best frontier MLLM (Gemini-3.1-Pro-Preview 0.5814)); **RAG-Anything · Gemini-2.5-Flash — Overall LLM-Judge (0–1): 0.2687** (best of 10 memory agents (all below 0.30))<br>
> <sub>Table 3: MemRR 10 scenarios (2,271 QAs), dual-judge mean of GPT-5.2 and Qwen3.5-122B-A10B (0–1), ranking full-context MLLMs separately from Gemini-2.5-Flash memory agents. <em>Full-context images are resized to 960–1024px, text-only models use captions, main agent runs use one backbone, and code/data currently sit in an anonymous review repo.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memrr.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memrr.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | Benchmarks cross-modal referential reasoning in long-term multimodal memory across 10 multi-session scenarios (2,271 QA pairs, ~1.2M multimodal tokens/scenario) spanning reference resolution, temporal referential understanding, and semantic inference. |
| **Evaluation Facets** | `Long-term recall` · `Structured memory` · `Multimodal memory` · `Conversation and long histories` · `Multimodal and GUI` · `Answer quality` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.40794v1) · [💻 Code](https://anonymous.4open.science/r/MemRR_benchmarking-0E78/) · [📊 Results JSON](../data/results/memrr.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/267257cbab726b3280ea3f02409cd485895dc0e6) |
| **Related Benchmarks** | [LoCoMo](locomo.en.md) · [WorldMemArena](worldmemarena.en.md) · [Beyond Recall](beyond-recall.en.md) · [OmniMemBench](omnimembench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memrr-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memrr-light.svg" />
  <img alt="MemRR primary-track score comparison chart (Overall LLM-Judge Score)" src="../assets/charts/memrr-light.svg" width="100%" />
</picture>

<sub>Overall LLM-Judge Score · 18 recorded entries · 8 backbone models · Best recorded: 0.5891 ((Full Context (1M)) / Kimi-K3) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memrr.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 5 sections and appendix statistics of the primary paper covering the 3-dimension / 7-subcategory referential framework, visual necessity ablation Table 2, main Table 3, scenario statistics Table 4, and full-context MLLM configs Table 6, and verified the linked anonymous repository is accessible online. No experiment reproduction.

[arXiv:2611.40794v1](https://arxiv.org/html/2611.40794v1) · [Anonymous code & data](https://anonymous.4open.science/r/MemRR_benchmarking-0E78/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

MemRR (Cross-Modal Referential Reasoning in Long-Term Multimodal Memory) measures **persistent cross-modal entity/event association and evolving referential reasoning** across long multi-session multimodal dialogues, going beyond isolated fact lookup to test whether agents resolve non-lexical references and track referent evolution over time.

- **Measurement object & taxonomy:** MemRR comprises 10 multi-session scenarios (20 sessions, ~400–490 turns, 109–112 images, and ~1.15M–1.28M raw multimodal tokens each) yielding **2,271 QA pairs** across three progressive dimensions and seven subcategories: **Reference Resolution**—Instance (RR-IR), Event (RR-ER), and Situational (RR-SR); **Referential Understanding**—Relational (RU-RU) and Temporal Change (RU-TCU); and **Semantic Inference**—Behavioral (SI-BI) and Preference (SI-PI). Table 2's visual-necessity ablation confirms strong visual grounding: answerability drops from 86.93% with full multimodal evidence to 56.69% with image captions and 38.76% with text alone.
- **Compared to prior benchmarks:** Unlike multimodal memory QA datasets emphasizing static fact retrieval or summarization such as [Mem-Gallery](mem-gallery.en.md), [OmniMemBench](omnimembench.en.md), or [LoCoMo](locomo.en.md), MemRR explicitly requires binding pronouns, indirect descriptions, and visual instances across non-adjacent sessions and tracking how those referents change over time.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The benchmark evaluates full-context 1M-window frontier MLLMs separately from external memory agents and averages two cross-family LLM judges to reduce single-judge bias.

- **Evaluation protocol & controls:** The full-context track tests 8 frontier models with 1M context windows (`Kimi-K3`, `Gemini-3.1-Pro-Preview`, `GPT-5.5`, `Qwen3.7-Plus`, `Gemini-2.5-Flash`, `Claude-Sonnet-4.6`, plus caption-only text models `DeepSeek-V4-Pro` and `GLM-5.2`), resizing images to 960–1024 px thresholds to fit histories within 250K–402K tokens (Table 6). The memory-agent track evaluates 10 systems—4 text-based (`NaiveRAG`, `A-Mem`, `SimpleMem`, `MRAgent` with captions) and 6 multimodal (`MuRAG`, `UniversalRAG`, `NGM`, `Omni-SimpleMem`, `V-Mem`, `RAG-Anything`)—all standardized on `Gemini-2.5-Flash` in Table 3.
- **Dual-judge scoring & track boundary:** All outputs are scored by token-level F1 and the unweighted mean of two independent LLM judges (`GPT-5.2` and `Qwen3.5-122B-A10B`) on a 0–1 scale. Full-context MLLMs and memory agents are ranked separately given their vastly different input budgets and caption-only versus native-image inputs.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Full MemRR 10 long-horizon multimodal scenarios (2,271 QA pairs) reporting token F1 and dual-judge average (GPT-5.2 and Qwen3.5-122B-A10B, 0–1); frontier MLLMs run full-context up to 1M tokens (DeepSeek-V4-Pro and GLM-5.2 caption-only), while all 10 memory agents share Gemini-2.5-Flash.

| Model / Method | Category | RR-IR (LLM) | RU-TCU (LLM) | SI-PI (LLM) | Overall F1 | Overall LLM |
|---|---|---|---|---|---|---|
| Kimi-K3 | Frontier MLLM | 0.7409 | 0.3952 | 0.8428 | 0.3912 | 0.5891 |
| Gemini-3.1-Pro-Preview | Frontier MLLM | 0.7098 | 0.4497 | 0.5955 | 0.3922 | 0.5814 |
| GPT-5.5 | Frontier MLLM | 0.5457 | 0.2987 | 0.7740 | 0.3242 | 0.4679 |
| Qwen3.7-Plus | Frontier MLLM | 0.4886 | 0.2436 | 0.6035 | 0.2563 | 0.3922 |
| Gemini-2.5-Flash | Frontier MLLM | 0.4658 | 0.2467 | 0.6172 | 0.2807 | 0.3868 |
| DeepSeek-V4-Pro | Frontier MLLM (caption) | 0.3451 | 0.2228 | 0.6825 | 0.1954 | 0.3160 |
| GLM-5.2 | Frontier MLLM (caption) | 0.3431 | 0.1951 | 0.7402 | 0.1546 | 0.3140 |
| Claude-Sonnet-4.6 | Frontier MLLM | 0.2561 | 0.1562 | 0.5014 | 0.1635 | 0.2318 |
| RAG-Anything | Multimodal Memory Agent | 0.4343 | 0.1260 | 0.7050 | 0.0858 | 0.2687 |
| UniversalRAG | Multimodal Memory Agent | 0.2959 | 0.1263 | 0.6506 | 0.1383 | 0.2272 |
| SimpleMem | Text Memory Agent | 0.1727 | 0.1366 | 0.5637 | 0.1563 | 0.2116 |
| NaiveRAG | Text Memory Agent | 0.2596 | 0.1211 | 0.6562 | 0.1147 | 0.2094 |
| MRAgent | Text Memory Agent | 0.2299 | 0.1531 | 0.4917 | 0.1480 | 0.2072 |
| MuRAG | Multimodal Memory Agent | 0.2755 | 0.1073 | 0.6338 | 0.1117 | 0.2063 |
| A-Mem | Text Memory Agent | 0.2281 | 0.1270 | 0.6230 | 0.1138 | 0.2019 |
| V-Mem | Multimodal Memory Agent | 0.2359 | 0.1233 | 0.5295 | 0.0965 | 0.1938 |
| Omni-SimpleMem | Multimodal Memory Agent | 0.1679 | 0.1054 | 0.4468 | 0.0993 | 0.1671 |
| NGM | Multimodal Memory Agent | 0.1079 | 0.0511 | 0.4179 | 0.0584 | 0.1053 |

MemRR exposes a stark capability chasm: even full-context frontier MLLMs top out below 0.59 LLM-Judge (`Kimi-K3` 0.5891, `Gemini-3.1-Pro-Preview` 0.5814), with Temporal Change Understanding (`RU-TCU`) lagging at 0.395–0.450. Worse still, all 10 external memory agents—both text and multimodal—score below 0.27 (`RAG-Anything` 0.2687, `UniversalRAG` 0.2272), trailing full-context `Gemini-2.5-Flash` (0.3868) on the exact same backbone and showing that similarity-based retrieval fails to preserve cross-session referential chains.

[arXiv:2611.40794v1](https://arxiv.org/html/2611.40794v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

MemRR establishes a genuinely hard frontier benchmark for cross-modal referential memory, yet synthetic scenario generation, full-context image resizing, and anonymous review hosting bound reproducibility and scope.

- **Limitations & confounders:** Scenarios and QAs use ChatGPT-assisted synthetic generation reviewed by the authors across 10 static image-text dialogues without video or audio streams. Full-context MLLMs require downscaling images to 960–1024 px to fit within 1M tokens (`Claude-Sonnet-4.6` uses a 960 px cap across 402K tokens, potentially confounding long-context degradation with visual downscaling). Main Table 3 standardizes memory agents only on `Gemini-2.5-Flash`, and artifacts are currently hosted on an anonymous review mirror (`anonymous.4open.science`) rather than a permanent versioned repository.
- **Remaining gap & next control:** Continuous audio/video cross-modal referents, interactive clarification turns, and ingestion/retrieval cost-latency trade-offs are not yet evaluated. Next controls should publish a permanent canonical dataset/code release, test memory agents on stronger backbones (`Kimi-K3`, `Gemini-3.1-Pro`), and add stage-wise referent-linking retrieval diagnostics.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.40794v1](https://arxiv.org/html/2611.40794v1) · [Anonymous Repo](https://anonymous.4open.science/r/MemRR_benchmarking-0E78/)
