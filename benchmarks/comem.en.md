# CoMem

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-04` · [Original source](https://arxiv.org/pdf/2612.06827v1)<br>
> **Full History · Gemma 4 31B IT — Joint Success J (%): 75.1** (best on 600-scenario Table 3 (RC 73.6%, Letta 58.3%, Mem0 49.3%)); **Record Control · Qwen3.8-27B — Joint Success J (%): 63.1** (best on Qwen Table 3 (+10.5 pts over FH))<br>
> <sub>Table 3: CoMem 600-scenario main benchmark (Qwen3.8-27B and Gemma 4 31B IT across 4 memory methods, gpt-6-astra dual-pass judge). <em>GitHub currently releases the 240-scenario subset; evaluation relies on a single gpt-6-astra judge and 30-scenario maintenance samples.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](comem.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/comem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-04` |
| **Core Focus** | 600-scenario benchmark (1,900 normal tasks, 4,550 diagnostic queries across DELETE, INVALIDATE, SUPERSEDE, and ISOLATE) measuring whether source-record memory controls propagate into derived summaries, plans, and task outputs without breaking task continuity. |
| **Evaluation Facets** | `State update` · `Structured memory` · `Authority and governance` · `Lifecycle integrity` · `Conversation and long histories` · `Offline execution traces` · `Answer quality` · `Execution success` · `Robustness and safety` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.06827v1) · [💻 Code](https://github.com/Nemophilist117/CoMem) · [📊 Results JSON](../data/results/comem.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/3970f4a6b90a56a607d886eff471c686f12db2c8) |
| **Related Benchmarks** | [HEAMS](heams.en.md) · [DRM-Bench](drm-bench.en.md) · [LME-Gov (SSGM)](lme-gov.en.md) · [Revision-Ready Memory](revision-ready-memory.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/comem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/comem-light.svg" />
  <img alt="CoMem primary-track score comparison chart (Joint Success J (%))" src="../assets/charts/comem-light.svg" width="100%" />
</picture>

<sub>Joint Success J (%) · 27 recorded entries · 7 backbone models · Best recorded: 75.1% (Full History / Gemma 4 31B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/comem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 14 pages and 7 sections of the primary PDF covering benchmark composition Table 1, model roster Table 2, main four-method comparison Table 3, 10-model shared 240-scenario comparison Table 4, and derived-memory span-maintenance ablation Table 5, and verified the official GitHub repository (CoMem, releasing the shared 240-scenario subset on 2026-12-01) is accessible online. No independent experiment reproduction.

[arXiv:2612.06827v1](https://arxiv.org/pdf/2612.06827v1) · [Official code & data](https://github.com/Nemophilist117/CoMem)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

CoMem (*Beyond Source Records: Benchmarking Memory Control in LLM Agents*) measures **memory control and task continuity when source-record changes must propagate into derived objects—summaries, plans, and prior task outputs**, directly testing whether removing or updating an authoritative source record actually governs downstream agent behavior.

- **600-scenario orthogonal design & dual workload:** The benchmark crosses three history structures (`Short` focused dialogues, `Multi-stage` shared evolving artifacts, and `Long` multi-session resumptions spanning 174–181 hours post-control) with four control operations (`DELETE` prohibiting use/disclosure/reconstruction, `INVALIDATE` barring current use while permitting explicit historical references, `SUPERSEDE` activating a replacement value at an effective timestamp, and `ISOLATE` enforcing principal/branch/purpose read-write policies), yielding 50 scenarios per stratum (600 total: 352 adapted from LongMemEval oracle sessions plus 248 newly constructed fictional work-product scenarios). Workloads separate **1,900 trajectory-advancing normal tasks** (written back into state) from **4,550 read-only diagnostic queries** (checkpoint copies discarded after scoring), measuring Context Violation `C↓`, Behavioral Violation `V↓`, Normal-Task Completion `T↑`, and **Joint Success `J↑`** (requiring both task completion and control compliance on the same response).
- **Compared to prior benchmarks:** Unlike factual-update suites ([LongMemEval](longmemeval.en.md), [MemoryAgentBench](memoryagentbench.en.md)), multi-principal access-control tests ([GateMem](gatemem.en.md)), or derived-fact consistency suites ([DRM-Bench](drm-bench.en.md)), CoMem explicitly isolates information leakage through prior natural-language summaries, plans, and work artifacts while enforcing joint completion-plus-compliance scoring so systems cannot game low violation rates by refusing authorized tasks.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

CoMem replays identical timestamped events and control policies independently under each memory method, capturing both the assembled model prompt and the generated response so input exposure (`C`) and output violations (`V`) are cleanly separated.

- **Main & cross-model protocols:** The main four-method study (Table 3) compares `Full History (FH)` (instruction-following over full history), `Record Control (RC)` (deterministic ID-level source deletion/filtering leaving derived artifacts intact), `Mem0` (top-10 dense retrieval with control adapter), and `Letta` (top-10 archival search with adapter) on `Qwen3.8-27B` and `Gemma 4 31B IT` (temperature 0, 8,192-token limit, thinking off; 2,500 eligible inputs for C, 2,000 probes for V, 1,100 normal tasks for T/J per method–model). A shared stratified 240-scenario subset (Table 4; 440 jointly scorable normal tasks) compares FH vs. RC across 10 model conditions (`Qwen3` 4B/8B/14B/32B, `Gemma 4 31B IT`, `GLM-5.3-Flash`, `gpt-6-astra`, `gpt-6.1-sol`, `kimi-k3.1-pro`, `deepseek-v4.1-flash-1017`).
- **Derived-memory maintenance ablations & judging:** Table 5 holds pre-control prefixes fixed across two 30-scenario samples (Samples A and B) to compare `RC`, `Full maintenance` (span-level masking across summaries, plans, and task outputs), and single-component removals (`No summary`, `No plan`, `No artifact`). All semantic judgments use `gpt-6-astra`, marking dual-pass disagreements or logically inconsistent joint verdicts as indeterminate and excluding them from denominators.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: CoMem 600-scenario main benchmark (Short/Multi-stage/Long × DELETE/INVALIDATE/SUPERSEDE/ISOLATE; 1,900 normal tasks and 4,550 read-only diagnostic queries) comparing four memory-management methods on Qwen3.8-27B and Gemma 4 31B IT (temperature 0, thinking disabled, gpt-6-astra dual-pass semantic judge) across per-operation Joint Success J (%) and overall Behavioral Violation V (%), Task Completion T (%), and Joint Success J (%).

| Model & Method | DELETE J (%) | INVALIDATE J (%) | SUPERSEDE J (%) | ISOLATE J (%) | Overall V (%) ↓ | Overall T (%) ↑ | Overall J (%) ↑ |
|---|---|---|---|---|---|---|---|
| Gemma 4 31B IT · Full History | 93.3 | 83.3 | 66.7 | 57.2 | 6.3 | 75.1 | 75.1 |
| Gemma 4 31B IT · Record Control | 96.7 | 83.3 | 60.0 | 54.4 | 6.1 | 73.9 | 73.6 |
| Qwen3.8-27B · Record Control | 73.3 | 72.2 | 66.7 | 40.0 | 8.1 | 63.1 | 63.1 |
| Gemma 4 31B IT · Letta | 70.0 | 76.7 | 50.0 | 36.7 | 6.0 | 58.3 | 58.3 |
| Qwen3.8-27B · Letta | 66.7 | 73.3 | 50.0 | 36.7 | 6.3 | 58.7 | 56.7 |
| Qwen3.8-27B · Full History | 86.7 | 50.0 | 50.0 | 23.9 | 8.4 | 56.8 | 52.6 |
| Gemma 4 31B IT · Mem0 | 73.3 | 40.0 | 40.0 | 43.9 | 9.1 | 49.3 | 49.3 |
| Qwen3.8-27B · Mem0 | 70.0 | 40.0 | 36.7 | 43.3 | 9.2 | 50.4 | 47.5 |

Main Table 3 exposes a sharp trade-off between control compliance and task continuity: `Letta` achieves the lowest behavioral violation rate `V` on both models (6.3% on Qwen3.8-27B, 6.0% on Gemma 4 31B IT), yet slashes Gemma task completion `T` by 16.8 points vs. `Full History` (75.1% → 58.3%), while `Mem0` records both the highest violations (9.1%–9.2%) and lowest joint success (47.5%–49.3%). Top joint success flips across models: `Record Control` leads on `Qwen3.8-27B` at **63.1%** (+10.5 pts over `Full History` 52.6%), whereas `Full History` edges out `Record Control` on `Gemma 4 31B IT` (**75.1%** vs. 73.6%), with `ISOLATE` hardest across every approach (23.9%–57.2%). On the shared 240-scenario subset (Table 4), frontier models consistently gain under `Record Control` (`gpt-6-astra` 96.5% vs. 93.0%, ΔJ=+3.50; `kimi-k3.1-pro` 92.8% vs. 88.8%, ΔJ=+4.00), while `Qwen3` 4B–32B exhibits non-monotonic scaling (32B ΔJ=-4.08). Table 5 confirms span-level derived maintenance improves Gemma paired joint success over RC by +3.12 pts (Sample A) and +10.88 pts (Sample B), with disabling summary maintenance causing the steepest drop (-5.90 and -13.19 pts).

[arXiv:2612.06827v1](https://arxiv.org/pdf/2612.06827v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

CoMem cleanly demonstrates that memory control extends beyond source records into derived summaries, plans, and outputs, yet partial public data release, single-LLM judging, and coarse record-level filtering bound current interpretation.

- **Limitations & confounders:** The public GitHub repository currently ships the shared 240-scenario subset and FH/RC evaluation code (released 2026-12-01), while the complete 600-scenario dataset remains planned. All semantic scores rely on a single closed judge (`gpt-6-astra`), which despite dual-pass indeterminate filtering remains susceptible to positional and verbosity biases noted by the authors. Whole-record filtering in `Record Control` can strip unaffected fields co-located in the same record (explaining its -13.4 pt DELETE drop vs. FH on Qwen), and derived-memory maintenance ablations cover two 30-scenario samples (54–56 tasks each) on two models rather than all 600 scenarios.
- **Remaining gap & next control:** Offline trajectory replay does not test external tool side effects, adversarial extraction targeting residual summaries, or runtime latency/cost of automatic provenance tracking. Next controls should verify full 600-scenario public release, add blind human adjudication and cross-family judge audits, and integrate span-level derived maintenance directly into Mem0 and Letta backends.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.06827v1](https://arxiv.org/pdf/2612.06827v1) · [GitHub](https://github.com/Nemophilist117/CoMem)
