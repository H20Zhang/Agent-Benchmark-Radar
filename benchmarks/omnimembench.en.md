# OmniMemBench: scalable long-term omni-modal agent memory benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-30` · [Original source](https://arxiv.org/html/2611.41580v1)<br>
> **NaiveRAG (caption) / Gemini-3-Flash — 128K Pipeline Overall (0–1): 0.606** (best pipeline over 103 characters); **Gemini-3.1-Pro — 128K Omni Track Overall (0–1): 0.750** (best full-context over 57 characters)<br>
> <sub>Table 2 (103 characters, 2,719 QAs at 128K across 13 RAG/memory/sliding-window configurations with Qwen3.5-35B-A3B store, Gemini-3-Flash QA, GLM-5.2 judge) and Table 4 (57-character, 1,453-QA Omni full-context track). <em>Synthetic Gemini-generated dialogues judged by GLM-5.2; 103-character pipeline and 57-character Omni tracks use different denominators and must not be pooled.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](omnimembench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/omnimembench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | Evaluates long-term omni-modal agent memory across interleaved text, image, audio, and video dialogues with fixed-evidence 128K–1M scaling and content-based retrieval diagnostics (Clue Coverage & Entry Relevance). |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Multimodal memory` · `Conversation and long histories` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Answer quality` · `Retrieval quality` · `Efficiency and cost` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.41580v1) · [💻 Code](https://github.com/jshmshijh/OmniMemBench) · [📦 Data](https://huggingface.co/datasets/jshmsjh/OmniMemBench) · [📊 Results JSON](../data/results/omnimembench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/c5a8f9fc09c1a73a467b397e8d5a660ddafe0629) |
| **Related Benchmarks** | [LongMemEval-V2](longmemeval-v2.en.md) · [AstroMemBench](astromembench.en.md) · [MEMLENS](memlens.en.md) · [R²-MobileMemory](r2-mobilememory.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/omnimembench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/omnimembench-light.svg" />
  <img alt="OmniMemBench primary-track score comparison chart (Overall score (0–1))" src="../assets/charts/omnimembench-light.svg" width="100%" />
</picture>

<sub>Overall score (0–1) · 19 recorded entries · 4 backbone models · Best recorded: 0.606 (NaiveRAG c / Gemini 3 Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/omnimembench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper construction pipeline, anti-leakage filters, Clue Coverage / Entry Relevance evaluation protocol, main and scaling/efficiency results (Tables 1–10 and Appendices B–H); verified the official GitHub repository and HuggingFace dataset respond online. No experiment reproduction or manual inspection of raw multimodal assets.

[arXiv:2611.41580v1](https://arxiv.org/html/2611.41580v1) · [Official code](https://github.com/jshmshijh/OmniMemBench) · [Official dataset](https://huggingface.co/datasets/jshmsjh/OmniMemBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

OmniMemBench extends long-term agent memory evaluation to four interleaved modalities—text, images, audio, and video—while unifying perceptual irreplaceability checks, fixed-evidence 128K–1M context scaling, and paradigm-agnostic retrieval diagnostics.

- **Four-modality scale & controlled distractor scaling:** Sourced from 10 public multimodal datasets, the benchmark constructs 103 characters, 4,106 sessions, and 41,198 dialogue turns (8,487 media turns, 20.6%, referencing 2,533 unique evidence media files) across eight task types: Single-Hop (SH), Multi-Hop (MH), Temporal Reasoning (TR), Causal Reasoning (CR), Adversarial (ADV), Answer Refusal (REF), Knowledge Update (UPD), and Summarization (SUM), averaging 3.96 evidence hops across 3.39 sessions. Totaling 6,655 QAs across four context tiers, the 128K base tier covers all 103 characters (2,719 QAs, 138K mean tokens), while a 51-character subset injects unrelated distractor sessions to scale to 256K, 512K, and 1M tokens (959K mean, shrinking evidence density from 57.7% to 8.9%; 1,312 QAs per tier) with identical evidence and answers.
- **Anti-leakage verification & content-based retrieval metrics:** A text-only anti-leakage pipeline filters out questions answerable from dialogue text alone; Table 8 confirms removing media collapses `Gemini-3.1-Pro` Core-5 accuracy from 0.754 to 0.122. Beyond QA scoring, two LLM-judged content metrics—Clue Coverage (CC) and Entry Relevance (ER)—score retrieved text directly rather than entry IDs, enabling fair retrieval diagnostics across both chunk-based RAG and rewriting memory systems.
- **Compared to prior benchmarks:** Relative to text-only long-horizon benchmarks (LongMemEval, MemoryAgentBench, BEAM) and image-text suites without controlled length scaling (LoCoMo, Mem-Gallery), OmniMemBench uniquely combines audio+video+image+text memory, verified media irreplaceability, fixed-evidence 128K–1M scaling, and cross-paradigm retrieval attribution.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The benchmark separates controlled pipeline comparisons from native full-context omni-modal model evaluations, pinning shared backbones, retrieval depth, and the evaluator.

- **Main 128K pipeline track (103 characters, Table 2):** Evaluates nine methods across 13 configurations—SlidingWindow, RAG (NaiveRAG, MM-RAG, UniversalRAG), and structured Memory (AUGUSTUS, NeuralGraph, AMem, Mem0, GenerativeAgents)—testing four multimodal-capable systems in both caption (`c`) and raw-embedding (`r`) modes. Methods requiring a memorization LLM share `Qwen3.5-35B-A3B`, all pipelines answer with `Gemini-3-Flash` at fixed `K=10` retrieved entries, and `GLM-5.2` judges both QA quality and CC/ER.
- **Omni full-context track (57 characters, Table 4) & audits:** Over 57 characters (1,453 QAs), four native omni-modal 128K models (`Gemini-3.1-Pro`, `Gemini-3-Flash`, `Qwen3.5-Omni-Plus`, `Qwen3.5-Omni-Flash`) ingest raw media directly alongside caption-mode `NaiveRAG` and `AUGUSTUS`. Additional audits test generator robustness (397 QAs regenerated with GPT-5.5, Table 7) and non-author human judge agreement (Appendix D.5).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Main 128K pipeline results (103 characters, 2,719 QAs) judged by GLM-5.2 on 0–1; Qwen3.5-35B-A3B memorization backbone, Gemini-3-Flash QA backbone, K=10 retrieved entries; c = caption mode, r = raw-media embedding mode.

| Method | SH | MH | TR | CR | ADV | REF | UPD | SUM | Overall |
|---|---|---|---|---|---|---|---|---|---|
| NaiveRAG c | 0.976 | 0.566 | 0.536 | 0.670 | 0.939 | 0.488 | 0.419 | 0.210 | 0.606 |
| MM-RAG c | 0.971 | 0.559 | 0.548 | 0.675 | 0.937 | 0.439 | 0.428 | 0.202 | 0.603 |
| UniversalRAG c | 0.944 | 0.289 | 0.467 | 0.450 | 0.867 | 0.794 | 0.479 | 0.211 | 0.528 |
| AUGUSTUS c | 0.959 | 0.336 | 0.519 | 0.587 | 0.922 | 0.536 | 0.254 | 0.162 | 0.520 |
| MM-RAG r | 0.706 | 0.309 | 0.481 | 0.576 | 0.882 | 0.530 | 0.246 | 0.192 | 0.476 |
| UniversalRAG r | 0.722 | 0.243 | 0.437 | 0.438 | 0.808 | 0.797 | 0.370 | 0.201 | 0.466 |
| AUGUSTUS r | 0.723 | 0.294 | 0.468 | 0.539 | 0.852 | 0.620 | 0.228 | 0.153 | 0.464 |
| NeuralGraph c | 0.946 | 0.230 | 0.396 | 0.481 | 0.876 | 0.642 | 0.153 | 0.126 | 0.452 |
| AMem c | 0.751 | 0.225 | 0.404 | 0.550 | 0.886 | 0.539 | 0.169 | 0.158 | 0.438 |
| NeuralGraph r | 0.649 | 0.163 | 0.388 | 0.418 | 0.767 | 0.700 | 0.088 | 0.123 | 0.376 |
| Mem0 c | 0.175 | 0.098 | 0.414 | 0.345 | 0.573 | 0.767 | 0.062 | 0.071 | 0.273 |
| Gen.Agents c | 0.178 | 0.019 | 0.181 | 0.269 | 0.863 | 0.930 | 0.049 | 0.041 | 0.259 |
| SlidingWin c | 0.078 | 0.010 | 0.128 | 0.176 | 0.761 | 0.958 | 0.015 | 0.025 | 0.210 |

Source: [Table 2; Tables 3, 4, 8, and Figure 3](https://arxiv.org/html/2611.41580v1).

- **What the comparison supports:** On the full 128K pipeline suite, simple caption retrieval `NaiveRAG c` (0.606; 221s/scenario) and `MM-RAG c` (0.603) outperform every dedicated memory architecture—including `AUGUSTUS c` (0.520), `AMem c` (0.438; 4,548s/scenario), and `Mem0 c` (0.273; 1,948s/scenario). Across all four dual-mode methods, converting media to captions beats raw-media indexing (e.g., `MM-RAG` 0.603 vs. 0.476). On the 57-character Omni track (Table 4), full-context `Gemini-3.1-Pro` leads overall at 0.750 via large gains on SUM (0.642 vs. 0.205) and UPD (0.607 vs. 0.310), yet still trails `NaiveRAG c` on single-hop lookup (0.816 vs. 0.980).
- **Retrieval diagnostics & 1M scaling:** Table 3 shows `NaiveRAG c` wins via top Clue Coverage (CC 0.769), whereas `AMem c` achieves the highest Entry Relevance (ER 0.451) yet only 0.438 QA—proving neither retrieval metric alone predicts answer quality. Scaling from 128K to 1M tokens costs `NaiveRAG c` and `MM-RAG c` only 0.017 and 0.016, preserving their lead across all tiers.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores reflect end-to-end offline QA over synthetic omni-modal conversations rather than isolated memory-module quality or guaranteed real-world deployment robustness.

- **Limitations & confounders:** First, Gemini models generate the dialogues and questions while Gemini full-context models also top Table 4; although a 397-QA GPT-5.5 regeneration preserves paradigm ordering (Table 7), generator-family bias cannot be completely ruled out. Second, a single LLM judge (`GLM-5.2`) grades all answers and CC/ER diagnostics, with human validation covering sampled outputs. Third, video accounts for only 10.5% of media, context scaling stops at 1M tokens, and the Omni track is restricted to four native 128K audio-image-video models over a 57-character subset. Fourth, single-model anti-leakage filtering can discard valid higher-level multimodal questions that happen to leave textual traces.
- **Remaining gap & next control:** Future iterations should expand real non-synthetic multimodal logs and video density, add multi-family judge panels, test hybrid compact-index systems that fetch raw original media on demand, and extend offline QA to interactive tool-executing omni-modal agents.
<!-- EVIDENCE:limitations:END -->
