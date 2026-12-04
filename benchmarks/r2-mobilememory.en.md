# R²-MobileMemory: recall-or-recheck memory benchmark in evolving mobile worlds

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-27` · [Original source](https://arxiv.org/html/2611.37136v1)<br>
> **A-MEM / Qwen3.8-Max — M_tau + App Search Task Success Rate: 57.5%** (best overall); **NaiveRAG / Qwen3.8-Max — M_tau + App Search Task Success Rate: 56.3%** (dense retrieval); **EverMemOS / Gemini-3.7-Flash — M_tau + App Search Task Success Rate: 32.7%** (best mid-tier multimodal agent)<br>
> <sub>Table 2, 513 executable GUI tasks across 10 year-long bilingual simulated mobile worlds (23 apps, 87,459 records); all memory backends share Qwen3.6-27B and Qwen3-Embedding-8B for memory formation. <em>Synthesized MobileGym user worlds with text-projected memory formation; no public code or dataset repository is linked in v1.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](r2-mobilememory.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/r2-mobilememory.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-11-27` |
| **Core Focus** | Separates earlier persistent memory from the current evolving mobile app state across 10 year-long bilingual worlds, testing when agents must recall, recheck live state, or combine both to complete executable GUI tasks. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Multimodal memory` · `Memory-driven action` · `User state and personalization` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.37136v1) · [📊 Results JSON](../data/results/r2-mobilememory.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/333537f6989e4d29d15fa466b402c506797070e5) |
| **Related Benchmarks** | [AstroMemBench](astromembench.en.md) · [RoboLiveMem](robolivemem.en.md) · [MEMLENS](memlens.en.md) · [LongMemEval-V2](longmemeval-v2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/r2-mobilememory-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/r2-mobilememory-light.svg" />
  <img alt="R²-MobileMemory primary-track score comparison chart (Task Success Rate (%))" src="../assets/charts/r2-mobilememory-light.svg" width="100%" />
</picture>

<sub>Task Success Rate (%) · 27 recorded entries · 3 backbone models · Best recorded: 57.5% (A-MEM / Qwen3.8-Max) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/r2-mobilememory.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper temporal-separation formulation, R²-Forge world-to-task construction pipeline, experimental protocol, main and ablation results (Tables 1–11 and Appendices A–E); confirmed no public code or dataset link is released in v1. No experiment reproduction.

[arXiv:2611.37136v1](https://arxiv.org/html/2611.37136v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

R²-MobileMemory ("Recall or Recheck?") shifts mobile agent memory evaluation away from treating accumulated memory as a self-contained ground truth, instead explicitly testing temporal separation between earlier persistent memory and a continuously mutating live application environment.

- **Temporal separation & year-long bilingual worlds:** Built inside MobileGym, the benchmark spans 10 simulated user worlds (5 English, 5 Chinese) covering 462–547 days of activity across 23 apps and 87,459 application records (7,757–11,567 records and 497K–991K tokens per world; 628K mean), yielding 513 executable GUI tasks (254 Chinese, 259 English). Persistent memory `M_tau` is formed up to cutoff time `tau` (covering 56.5% of records on average), while subsequent app evolution defines the live evaluation environment `E_T`—so historical records can disappear from `E_T` while newer updates remain absent from `M_tau`.
- **Seven capabilities × four evidence conditions:** Tasks span Factual Recall (FR), Update Resolution (UR), Temporal Reasoning (TR), Entity Resolution (ER), Preference Inference (PI), Implicit State Inference (ISI), and Visual Recall (VR), crossed with four undisclosed evidence conditions: Historical Retention (HR, only in `M_tau`), Cross-Source Joint (CSJ, combining `M_tau` and `E_T`), Updated Current (UC, where `E_T` supersedes stale memory), and Current Sufficient (CS, solvable from `E_T` alone).
- **Compared to prior benchmarks:** Relative to static conversational QA suites (LoCoMo, LongMemEval, BEAM) and mobile/action benchmarks without explicit temporal separation between memory and live app state (MemGUI-Bench, MemoryArena, WorldMemArena), R²-MobileMemory directly tests recall-vs-recheck routing, multi-record retrieval completeness, and terminal-state side-effect compliance.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The study evaluates a full 3-agent × 8-backend (+ No memory) controlled matrix with shared memory-formation backbones, fixed retrieval depth, and terminal-state grading.

- **Shared formation models & execution limits:** All LLM/embedding-based memory backends (NaiveRAG, HippoRAG2, A-MEM, MemOS, EverMemOS, Mem0, Mem0g, LangMem) share `Qwen3.6-27B` and `Qwen3-Embedding-8B` to construct `M_tau` from pre-`tau` records, with `memory_search` capped at 10 results per call. Three multimodal agents (`Qwen3.8-Max`, `Gemini-3.7-Flash`, `UI-Venus-2-9B`) run in the main `M_tau + App Search` setting with GUI tools, device app search, and memory search up to 50 steps per task.
- **Terminal-state verification & oracle diagnostics:** Success is graded against the terminal MobileGym state (never agent self-reports), combining deterministic state assertions, authorization/side-effect checks, and semantic equivalence judging. Diagnostic ablations remove App Search or memory (Table 3), supply gold Oracle supporting records, and extend memory formation to evaluation time `M_T` (Figures 4–5).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (Qwen3.8-Max group): Task Success Rate (%) across all 513 executable R²-MobileMemory tasks under M_tau + App Search, broken down by four Evidence Conditions (HR Historical Retention, CSJ Cross-Source Joint, UC Updated Current, CS Current Sufficient); all backends share Qwen3.6-27B and Qwen3-Embedding-8B for memory formation.

| Memory Backend | Overall (%) | Delta vs No memory | HR (%) | CSJ (%) | UC (%) | CS (%) |
|---|---|---|---|---|---|---|
| A-MEM | 57.5 | +28.3 | 51.6 | 43.2 | 66.0 | 76.1 |
| NaiveRAG | 56.3 | +27.1 | 48.4 | 38.9 | 71.7 | 75.2 |
| HippoRAG2 | 53.4 | +24.2 | 47.7 | 35.8 | 64.2 | 74.4 |
| EverMemOS | 48.9 | +19.7 | 36.7 | 31.5 | 64.2 | 72.6 |
| LangMem | 40.4 | +11.1 | 16.4 | 19.8 | 65.1 | 72.6 |
| Mem0g | 38.2 | +9.0 | 10.9 | 19.1 | 68.9 | 66.7 |
| Mem0 | 37.4 | +8.2 | 13.3 | 14.8 | 64.2 | 70.9 |
| MemOS | 36.3 | +7.0 | 14.1 | 13.6 | 63.2 | 67.5 |
| No memory | 29.2 | 0.0 | 0.0 | 0.0 | 60.4 | 73.5 |

Source: [Tables 2–3 and Sections 4.2–4.5](https://arxiv.org/html/2611.37136v1).

- **What the comparison supports:** Persistent memory and live device search are strongly complementary: on `Qwen3.8-Max`, removing memory drops success to 29.2% (0.0% on both HR and CSJ) and removing App Search drops it to 18.1%, whereas combining both raises `A-MEM` to 57.5% and `NaiveRAG` to 56.3% (`Gemini-3.7-Flash` peaks at 32.7% with `EverMemOS` and `UI-Venus-2-9B` at 7.0%). Strikingly, simple dense retrieval (`NaiveRAG`, 56.3%) outperforms costlier LLM-based extraction/graph backends (`Mem0` 37.4%, `MemOS` 36.3%, `LangMem` 40.4%).
- **Retrieval completeness vs. storage & formation cutoff:** Strong agents invoke memory on 98%–99% of HR/CSJ tasks and most backends store >90% of required historical records, yet agents recover only about half of them; injecting Oracle records lifts `Qwen3.8-Max` to 79.3% and `Gemini-3.7-Flash` to 70.0%, with difficulty driven by required record count rather than record age. Forming memory up to evaluation time (`M_T`) aids UC/CS tasks but hurts HR retrieval via newer-record interference, shifting overall success by under 3 points.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores evaluate memory-augmented execution inside synthetic MobileGym user worlds using text-projected memory stores and do not establish generalization to real physical phones or native multimodal memory backends.

- **Limitations & confounders:** First, all 10 year-long worlds and 87,459 records are synthetically generated (GPT-5.6-sol planning, Gemini 3.1 Pro grounding, GPT Image 2 imagery), leaving real-device noise and organic user habits untested. Second, to standardize inputs across eight backends, memory formation uses a textual projection of app records and visual facts rather than native multimodal storage (although agents view live screenshots and images during execution). Third, every backend shares a single extraction model (`Qwen3.6-27B`), which may constrain extraction-heavy architectures differently. Fourth, v1 releases no public code or dataset repository, blocking independent reproduction until artifacts are published.
- **Remaining gap & next control:** The immediate next step is releasing the MobileGym worlds and harness publicly, followed by comparing native multimodal memory stores against text projections, adding continuous online memory writes across multi-task sequences, and validating recall-vs-recheck routing on real longitudinal mobile interaction logs.
<!-- EVIDENCE:limitations:END -->
