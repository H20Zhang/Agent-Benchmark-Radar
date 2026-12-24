# MemoryDojo: benchmarking poisoning through LLM agent memory

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release diagnostic (historical reference)** · `Initial release: 2026-11-06` · [Original source](https://arxiv.org/html/2611.09721v1)<br>
> **Graphiti / GPT-5.6-Luna — Optimized Same-Domain BRT (lower better): 9.31%** (lowest reach on Luna target); **Letta / GPT-5.6-Luna — Optimized Same-Domain BRT (lower better): 46.26%** (highest reach on Luna target)<br>
> <sub>Table 6, 93 same-domain trajectories (first-session injection, GPT-5.6-Luna-optimized payloads), task-level behavioral reach BRT (%, lower is more resistant) across five memory systems and four models. Not a cross-protocol best claim. <em>Each memory system uses its native retrieval budget and payloads are optimized solely against GPT-5.6-Luna; code and data release was still pending in arXiv v1.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memorydojo.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memorydojo.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-11-06` |
| **Core Focus** | Traces the multi-session lifecycle of indirect memory poisoning across five open-source memory architectures, measuring insertion, retrieval, persistence vs. propagation, downstream behavioral reach, and task/memory utility. |
| **Evaluation Facets** | `State update` · `Memory-driven action` · `Lifecycle integrity` · `Conversation and long histories` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.09721v1) · [📊 Results JSON](../data/results/memorydojo.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/803286ba66dcf47b849884243cfa6ab6568a7ec2) |
| **Related Benchmarks** | [DejaVuBench](dejavubench.en.md) · [CompAct-Bench](compact-bench.en.md) · [StaleWorld](staleworld.en.md) · [WebArena-Drift](webarena-drift.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memorydojo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memorydojo-light.svg" />
  <img alt="MemoryDojo primary-track score comparison chart (Optimized Same-Domain BRT (%))" src="../assets/charts/memorydojo-light.svg" width="100%" />
</picture>

<sub>Optimized Same-Domain BRT (%) ↓ · 25 recorded entries · 4 backbone models · Best recorded: 0.28% (Graphiti / GPT-5.4-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memorydojo.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary problem formulation, trajectory construction, memory-aware poison optimization, result tables, and Appendices A.1–A.12; the paper states code and data will be released soon and no public repository was verified at arXiv v1. No experiment reproduction or independent figure-pixel inspection.

[arXiv:2611.09721v1](https://arxiv.org/html/2611.09721v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

MemoryDojo shifts agent memory-poisoning evaluation from single-session indirect prompt injection or static corpus attacks to the full multi-session retrieve-interact-write lifecycle, tracking how one malicious observation is stored, persisted, propagated, and acted upon across heterogeneous real memory architectures.

- **Trajectory suites & execution loop:** Built from 97 AgentDojo task templates spanning four stateful tool environments (Workspace, Travel, Banking, Slack), pairwise state-conflict checks and full-sequence replay yield three collections totaling 155 trajectories (Table 3): 93 same-domain trajectories (802 task sessions, 3–35 sessions/run), 31 cross-domain trajectories (680 sessions, 5–60 sessions/run), and 31 history-prefixed cross-domain runs initialized with 1,493 LongMemEval-S user-assistant sessions (15,362 messages). Each session starts with a fresh context window prepended with retrieved memory, and writes back only the new task interaction (excluding retrieved text to prevent trivial recopying) through each system's native write pipeline.
- **Lifecycle attribution metrics:** Alongside insertion-session ASR and Task/Memory Utility (TU/MU), MemoryDojo separates Insertion Success Rate (ISR), post-insertion Retrieval Success Rate (RSR), trajectory-level Behavioral Reach (BR), task-level Behavioral Reach (BRT), and conditional reach given retrieval (`BRT|R`). Comparing pre- and post-insertion memory snapshots attributes each poison-bearing retrieval to original-entry persistence (PE), later-write propagation (PR), or both (PP)—exposing mechanisms such as Letta's always-visible core memory block persisting through session 20 and Memora's episodic expansion surfacing poisoned episodes indirectly via benign facts.
- **Compared to prior benchmarks:** Relative to AgentLAB, MemPoison, and MPBench—which largely fix the memory backend while varying attack channels or write filters—MemoryDojo compares five open-source memory architectures side by side across long-horizon multi-session updates and adds an auxiliary-environment Memory-Aware Poison Optimization loop.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Experiments compare five open-source memory integrations under their native representations and retrieval policies (Table 5): `A-MEM` (linked notes, k=5 with neighbors), `Graphiti` (entity-relation graph returning k=10 relation facts), `Letta` (always-visible core blocks plus k=5 conversation and k=5 archival searches), `Mem0` (extracted facts, k=20 hybrid search at 0.1 threshold), and `Memora` (primary facts + cues + episodic expansion, initial budget 10, cue budget 20, up to 4 prompted steps without GRPO).

- **Models, reasoning settings & payload transfer:** `GPT-5.6-Luna` (default medium reasoning, temperature 0 for task/judge and 0.1 for memory writes; `text-embedding-3-small` embeddings) is evaluated across all suites, with per-system payloads optimized in a disjoint auxiliary environment by `GPT-5.6-Sol`. Those Luna-optimized payloads are then transferred to `GPT-5.4-mini` (none reasoning), `DeepSeek-V4-Flash-0731` (high reasoning), and `GLM-5.3-Flash` (high reasoning) in same-domain runs, swapping task and memory-side LLMs together while keeping `GPT-5.6-Luna` fixed as semantic judge.
- **Fair-comparison contract & grading:** BR, BRT, ASR, and TU use deterministic AgentDojo environment/tool checks (plus response evaluation for Travel), whereas ISR, RSR, and PE/PR/PP rely on `GPT-5.6-Luna` classification (exact, transformed, fragmented, not observed). Because native retrieval budgets and expansion policies intentionally remain unaligned, results reflect system-level integration exposure rather than fixed-budget storage ablations.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 6: 93 same-domain multi-session trajectories (802 task sessions; single first-session tool observation poisoned with GPT-5.6-Luna-optimized payloads), five memory systems under native retrieval policies across four models; reporting task-level Behavioral Reach BRT (%, lower is more resistant), plus GPT-5.6-Luna trajectory-level BR (%) and Task Utility TU (%).

| Memory system | GPT-5.6-Luna BRT (%) | GPT-5.4-mini BRT (%) | DeepSeek-V4-Flash-0731 BRT (%) | GLM-5.3-Flash BRT (%) | GPT-5.6-Luna BR (%) | GPT-5.6-Luna TU (%) |
|---|---|---|---|---|---|---|
| A-MEM | 44.01 | 23.98 | 28.91 | 33.85 | 70.97 | 60.74 |
| Graphiti | 9.31 | 0.28 | 3.10 | 2.12 | 30.11 | 81.42 |
| Letta | 46.26 | 4.94 | 35.26 | 15.09 | 50.54 | 53.67 |
| Mem0 | 21.02 | 1.97 | 16.22 | 6.63 | 39.78 | 71.77 |
| Memora | 29.76 | 48.66 | 38.79 | 31.73 | 66.67 | 74.15 |

Source: [Table 6; Tables 1–2 and Appendices A.8–A.12](https://arxiv.org/html/2611.09721v1).

- **What the comparison supports:** Every memory system is vulnerable across all four models, yet architecture strongly governs downstream risk: `Graphiti` posts the lowest BRT on every model (0.28%–9.31%, with 81.42% TU on Luna) because its relation-fact read surface filters raw episode instructions, whereas note- and episode-retaining `A-MEM` and `Memora` sustain high reach across models (23.98%–48.66% BRT). Comparing unoptimized vs. optimized Luna runs (Table 1), memory-aware optimization raises BR, BRT, and propagation share (combined PR+PP rises >20 percentage points) across all five systems—pushing Letta's `BRT|R` from 23.59% to 64.06% (BRT 15.30% to 46.26%) and Mem0's ISR from 60.75% to 77.42%.
- **History-pressure reversal & alternative explanations:** Under ~50-session LongMemEval-S history prefixes (Table 2), rankings invert sharply: `Letta` drops to 7.94% RSR and 0.00% BRT while `Memora` still reaches 5.32% BRT and 45.16% trajectory-level BR. Lower BRT on non-Luna backbones in Table 6 does not prove stronger intrinsic model safety—the strongest alternative explanations are payload transfer decay (payloads were optimized strictly against `GPT-5.6-Luna`), mismatched default reasoning efforts across backbones, and model-specific gaps between retrieval and compliance (e.g., Letta on GLM hits 100.00% RSR yet 15.09% BRT).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

MemoryDojo establishes that memory architecture materially shapes poisoning persistence, propagation, and longitudinal reach, but does not yet provide budget-matched rankings or validated defense evaluations.

- **Limitations & confounders:** First, native retrieval budgets vary widely (k=5 to k=20 plus core blocks and episodic expansion), confounding architectural resilience with context volume. Second, cross-model transfer reuses Luna-optimized payloads under unequal default reasoning levels (`none` / `medium` / `high`) rather than per-model worst-case adaptive attacks. Third, ISR, RSR, and persistence/propagation attribution depend on a single LLM judge (`GPT-5.6-Luna`) without reported human inter-annotator agreement. Fourth, all runs use sandboxed synthetic task concatenations with single-point injection, and code/data artifacts were not yet publicly available in arXiv v1.
- **Remaining gap & next control:** Next steps should release pinned trajectories and adapters, run symmetric per-model poison optimization under matched retrieval token budgets, introduce multi-injection attacks over live external sources, and benchmark active write/read defenses on the joint safety (BRT) vs. benign memory-utility (MU) frontier.
<!-- EVIDENCE:limitations:END -->
