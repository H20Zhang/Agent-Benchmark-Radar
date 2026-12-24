# WebArena-Drift

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-07` · [Original source](https://arxiv.org/html/2612.11614v1)<br>
> **RB + MemoryRepair · Gemini 2.5 Pro — Post-Drift SR (%): 54.3** (eliminates unrepaired negative MU (50.4% → 54.3%, MSR 20.3%)); **RB + MemoryRepair · Gemini 2.5 Flash — Post-Drift SR (%): 51.2** (+7.0 pp over unrepaired RB (MU +10.1 pp, MSR 20.5%))<br>
> <sub>Tables 5/6: WebArena-Drift 129 test tasks in drifted E1 across 4 WebArena sites (excluding full-retrain Rebuild ceiling 58.1%/61.2%). <em>Limited to 129 tasks, Gemini 2.5 models, and ReasoningBank memory; benchmark code release is pending publication.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](webarena-drift.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/webarena-drift.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-07` |
| **Core Focus** | Controlled live-web diagnostic benchmark injecting 80 UI/workflow drift rules across 4 WebArena sites (526 train / 129 test tasks) to measure externalized memory staleness (MSR), negative post-drift utility (MU), and selective memory repair. |
| **Evaluation Facets** | `State update` · `Memory-driven action` · `Lifecycle integrity` · `Web and live search` · `Multimodal and GUI` · `Execution success` · `Robustness and safety` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.11614v1) · [📊 Results JSON](../data/results/webarena-drift.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/fe1f5443dafee8dee9fe22a08e486a90f6d41438) |
| **Related Benchmarks** | [CompAct-Bench](compact-bench.en.md) · [MemoryDojo](memorydojo.en.md) · [DejaVuBench](dejavubench.en.md) · [EAL-Bench](eal-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/webarena-drift-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/webarena-drift-light.svg" />
  <img alt="WebArena-Drift primary-track score comparison chart (Task Success Rate SR (%))" src="../assets/charts/webarena-drift-light.svg" width="100%" />
</picture>

<sub>Task Success Rate SR (%) · 18 recorded entries · 2 backbone models · Best recorded: 54.3% (No Memory / Gemini 2.5 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/webarena-drift.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections, Limitations, and key appendix details of the primary paper covering site split Table 1, 80-rule drift distribution Table 2, staleness and utility Table 3, repair trigger/application Table 4, per-site SR Table 5, maintenance-strategy comparison Table 6, ablation Table 7, and representative drift rules Table 8; benchmark and code release is stated upon publication. No independent experiment reproduction.

[arXiv:2612.11614v1](https://arxiv.org/html/2612.11614v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

WebArena-Drift measures **staleness and downstream utility degradation of externalized GUI-agent memory under web interface and workflow drift**, testing when experience memories built in an earlier environment become misleading after UI changes and whether targeted online repair can recover task success.

- **Controlled drift synthesis & dual metrics:** Built on four live WebArena applications (`shopping`, `shopping_admin`, `gitlab`, `reddit`), the benchmark follows WebArena-Lite's split of 526 training tasks (run in the pre-drift environment `E0` to build memory bank `M_{E0}`) and 129 held-out test tasks (Table 1). From accessibility-tree targets touched by `E0` trajectories, the authors inject **80 feasibility-preserving drift rules** (20 per site, Table 2) across four operators: `UI rename` (43 rules, e.g. `REPORTS → ANALYTICS`), `Menu indirection` (19), `Confirmation modal` (10), and `Menu injection` (8), producing drifted environment `E1`. Evaluation tracks two memory-centric metrics: **Memory Staleness Rate (`MSR↓`)** (share of pre-drift entries rendered stale in `E1`) and **Memory Utility (`MU↑`)** (task-success gain in percentage points over a same-backbone, same-environment `No Memory` agent).
- **Compared to prior benchmarks:** Unlike user-fact update benchmarks ([LongMemEval](longmemeval.en.md), [MemoryAgentBench](memoryagentbench.en.md)), static mobile GUI memory suites ([MemGUI-Bench](memgui-bench.en.md), [R²-MobileMemory](r2-mobilememory.en.md)), or offline text-world staleness tests ([StaleWorld](staleworld.en.md)), WebArena-Drift evaluates **live multi-step web execution under controlled external UI/workflow drift**, making negative memory utility from stale procedural entries directly observable and repairable.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

WebArena-Drift shares an identical drift manifest (derived from temperature-0 `Gemini-2.5-Pro` trajectories in `E0`) across backbones and compares memory-free execution, frozen pre-drift memory, and online maintenance policies on the same 129 test tasks.

- **Evaluation protocol & controls:** Following ReasoningBank (`RB`), `Gemini-2.5-Flash` and `Gemini-2.5-Pro` each construct their own pre-drift memory bank `M_{E0}` from the 526 `E0` training tasks and evaluate on all 129 test tasks in both `E0` and `E1` (missing or invalid rollouts count as failures). In `E1`, six configurations are compared: `No Memory`, `RB (Unrepaired)` (frozen `M_{E0}`), `Random-Delete` (matching repair count), `MemoryRepair-Delete` (deleting entries flagged by LLM Autoeval failure + LLM Memory Tracer attribution), `MemoryRepair` (re-exploring the implicated memory's original training query in `E1` without prior memory and updating only that entry for subsequent episodes, without rerunning the triggering test task), and `Rebuild` (full 526-task re-exploration upper bound in `E1`).
- **Process-level diagnostics:** Table 4 tracks repair trigger rates (Occurrence: 24.8% Flash, 19.4% Pro) and downstream reuse of repaired entries (Application: 9.3% Flash, 8.5% Pro), while Table 7 ablates `MemoryRepair` on Flash, showing the `Memory Tracer` filter lifts SR to 51.2% over failure-only repair (50.4%) and prevents collateral harm from retrieving neighboring memories (39.3%).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables 5 & 6: Post-drift environment E1 Task Success Rate SR (%↑) and Memory Staleness Rate MSR (%↓) on 129 evaluation tasks across 4 WebArena sites for Gemini-2.5-Flash and Gemini-2.5-Pro, comparing No Memory, unrepaired RB, Random-Delete, MemoryRepair-Delete, MemoryRepair, and full-retrain Rebuild upper bound.

| Backbone & Maintenance Strategy (E1) | SR (%) ↑ | MSR (%) ↓ | MU vs No Memory (pp) |
|---|---|---|---|
| Gemini-2.5-Pro · RB + MemoryRepair | 54.3 | 20.3 | 0.0 |
| Gemini-2.5-Pro · No Memory | 54.3 | — | 0.0 |
| Gemini-2.5-Pro · MemoryRepair-Delete | 53.2 | 22.1 | -1.1 |
| Gemini-2.5-Pro · Random-Delete | 51.2 | 23.2 | -3.1 |
| Gemini-2.5-Pro · RB (Unrepaired) | 50.4 | 23.1 | -3.9 |
| Gemini-2.5-Flash · RB + MemoryRepair | 51.2 | 20.5 | 10.1 |
| Gemini-2.5-Flash · MemoryRepair-Delete | 50.8 | 21.1 | 9.7 |
| Gemini-2.5-Flash · RB (Unrepaired) | 44.2 | 25.9 | 3.1 |
| Gemini-2.5-Flash · No Memory | 41.1 | — | 0.0 |
| Gemini-2.5-Flash · Random-Delete | 39.5 | 23.3 | -1.6 |
| Gemini-2.5-Pro · Rebuild (upper bound) | 61.2 | 6.3 | 6.9 |
| Gemini-2.5-Flash · Rebuild (upper bound) | 58.1 | 7.9 | 17.0 |

Interface and workflow drift renders roughly a quarter of pre-drift memory stale (`MSR` 25.9% on `Gemini-2.5-Flash` and 23.1% on `Gemini-2.5-Pro`), sharply eroding memory benefit: on `Gemini-2.5-Flash`, Memory Utility drops from +6.2 pp in `E0` to **+3.1 pp** in `E1` (44.2% vs. 41.1% No Memory), while on stronger `Gemini-2.5-Pro`, pre-drift memory flips from **+5.4 pp** in `E0` to **-3.9 pp negative utility** in `E1` (50.4% vs. 54.3% No Memory) as the agent follows outdated UI cues. Selective `MemoryRepair` cuts `MSR` to 20.5% (Flash) and 20.3% (Pro), lifting Flash SR by +7.0 pp to **51.2%** (`MU` +10.1 pp, cutting mean steps from 9.5 to 7.2) and restoring Pro SR by +3.9 pp to **54.3%** (`MU` 0.0 pp)—yet both remain 6.9 points shy of the expensive full-retrain `Rebuild` ceiling (58.1% Flash / 7.9% MSR; 61.2% Pro / 6.3% MSR).

[arXiv:2612.11614v1](https://arxiv.org/html/2612.11614v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

WebArena-Drift isolates external environment drift as a measurable failure mode of procedural agent memory in live web sandboxes, yet modest test size, synthetic drift operators, a single model family, and pending code release constrain external generalization.

- **Limitations & confounders:** Evaluation covers 129 test tasks across four WebArena sites (e.g., 19 tasks on `reddit`, where one task equals 5.3 pp) using only two backbones from one family (`Gemini-2.5-Flash` and `Gemini-2.5-Pro`) and a single memory framework (`ReasoningBank`). The 80 drift rules are injected via four structured frontend operators rather than organic backend/layout overhauls, and the paper states that the benchmark, code, and scripts will be released upon publication rather than providing a public repository at preprint time.
- **Remaining gap & next control:** Single-step `E0 → E1` transitions do not capture continual multi-wave drift, cross-site workflows, or repair-cost vs. false-trigger trade-offs across diverse memory architectures. Next controls should verify public code release, benchmark multiple model families and visual/graph memory stores, and incorporate longitudinal drift logs from real evolving web apps.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.11614v1](https://arxiv.org/html/2612.11614v1)
