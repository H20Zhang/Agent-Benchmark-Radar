# StaleWorld

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-30` · [Original source](https://arxiv.org/html/2611.40585v1)<br>
> **DCM-Core · Qwen3.8-27B — Covered-700 Post-Drift Acc: 0.706** (10.0 pt drift loss, wrong-target actions 143->1 (vs. retrieval 0.184)); **DCM-Repair · Qwen3.8-27B — P0-100 Post-Drift Acc: 0.723** (1st across 11 policies on stratified P0-100)<br>
> <sub>Table 3 (Covered-700 silent-drift arm ep4–6, Qwen3.8-27B-FP8) and Table 11 (stratified P0-100 11-policy comparison) with deterministic current-world verification. <em>Local AppWorld simulation without concurrent writers; arXiv v1 lacks a public code repo URL and primary runs use Qwen3.8-27B-FP8.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](staleworld.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/staleworld.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | Evaluates cross-episode tool-using agent memory under silent database/API drift across 787 executable AppWorld tasks and 3,608 worlds with paired stable/drift arms, per-task causal DiD, and irreversible wrong-target action safety. |
| **Evaluation Facets** | `State update` · `Memory-driven action` · `Lifecycle integrity` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.40585v1) · [📊 Results JSON](../data/results/staleworld.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/5d88eabbda312eda7843d0626051ed0e9a1176e6) |
| **Related Benchmarks** | [EAL-Bench](eal-bench.en.md) · [MemoryDojo](memorydojo.en.md) · [CompAct-Bench](compact-bench.en.md) · [WebArena-Drift](webarena-drift.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/staleworld-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/staleworld-light.svg" />
  <img alt="StaleWorld primary-track score comparison chart (Post-Drift Accuracy)" src="../assets/charts/staleworld-light.svg" width="100%" />
</picture>

<sub>Post-Drift Accuracy · 17 recorded entries · 1 backbone model · Best recorded: 0.706 (DCM-Core / Qwen3.8-27B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/staleworld.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 8 sections of the primary paper covering silent environment drift formulation, StaleWorld split construction and four programmatic audits (Table 2), main lifecycle Table 3, staleness and action-safety Table 4, background-noise Table 8, 11-policy head-to-head Table 11, zero-prior Heldout-87 Table 12, and Limitations; no public code repo URL is linked in arXiv v1. No experiment reproduction.

[arXiv:2611.40585v1](https://arxiv.org/html/2611.40585v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

StaleWorld (from *When Nothing Announces the Change: Derivation-Certificate Memory under Silent Environment Drift*) measures **cross-episode memory reliability and executable action safety under silent environment drift**, where external application databases and APIs mutate between sessions with zero external notification.

- **Measurement object & construction:** Built over AppWorld 0.2.0 local SQLite/FastAPI microservices (contacts, Venmo transactions, messaging, playlists, notes), StaleWorld comprises **787 executable tasks across 3,608 materialized worlds**: Main (500 tasks: 478 parameterized generic + 22 curated multi-hop), Transfer (200 tasks across 5 template-disjoint families), together forming Covered-700, plus zero-prior Heldout-87 (29 unseen official AppWorld templates × 3 variants, 0 stem overlap). The suite spans 431 Answer, 283 Pure Action, 59 Ref-State, and 14 Legacy Action tasks. Every task pairs stable and silent-drift arms (direct SQL mutations without version bumps, documents, or user corrections), plus answer-preserving background noise (noise1/noise2) and coupled global drift, enabling per-task causal Difference-in-Differences (DiD) attribution.
- **Compared to prior benchmarks:** Unlike explicit-update staleness suites such as [membench (staleness)](membench-staleness.en.md), mobile recheck tests like [R²-MobileMemory](r2-mobilememory.en.md), or offline counterfactual traces like [DC-Bench](dc-bench.en.md), StaleWorld evaluates live multi-app database execution and separates stale textual answers from irreversible wrong-target mutations (e.g., paying outdated Venmo recipients or texting reassigned numbers).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Paired stable/drift arms, fixed episode budgets, and four pre-evaluation programmatic audits isolate drift effects from static-evaluator artifacts, complemented by an 11-policy head-to-head suite and zero-prior held-out transfer.

- **Evaluation protocol & controls:** Primary runs serve `Qwen3.8-27B-FP8` locally via vLLM (temperature 0; cross-architecture validation uses sparse MoE `Qwen3.6-35B-A3B-FP8`). Each `(task, world_arm, method, seed)` runs 6 sequential episodes (ep1–3 pre-drift, ep4–6 stable or drift; 10 episodes on stochastic multi-shock streams) capped at 15 LLM calls and 20 environment interactions per episode. All evaluators verify current-world exact answers or post-action transaction/message state deltas deterministically, tracking composite cost `Cost(α) = api_calls + verify_calls + cert_build_calls + 5·model_calls + 0.001·tokens` alongside commercial USD pricing.
- **Head-to-head & zero-prior tracks:** Table 3 compares `no_memory`, `retrieval`, `DCM-Core`, and `oracle_certificate` on Covered-700 and Heldout-87. Table 11 benchmarks 11 policies head-to-head on stratified `P0-100` (50 answer + 50 action, 13,200 episodes), including version-pinned caching (`retrieval_frozen`), outcome-triggered eviction (`reset`), unverified `DCM-NoCert`, zero-prior LLM-synthesized certificates (`DCM-Auto`), and witness-guided `DCM-Repair`. Table 12 evaluates zero-prior `DCM-Auto` on Heldout-87 with 0 manual builders.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3 (Covered Suite 700 tasks = Main 500 + Transfer 200, Seed 0; 37,776 episodes across 787 tasks): Qwen3.8-27B-FP8 (temperature 0), 15 model calls and 20 environment interactions per episode, 6-episode lifecycle (ep1–3 pre-drift, ep4–6 stable or silent-drift arm), deterministic current-world programmatic evaluators.

| Method | Stable Post (ep4–6) | Drift Post (ep4–6) | Post Loss (pts) | Causal DiD | Drift Cost/Succ | Drift $/Succ |
|---|---|---|---|---|---|---|
| DCM-Core | 0.807 | 0.706 | 10.0 | -0.097 | 162.9 | 0.0233 |
| no_memory | 0.724 | 0.689 | 3.5 | -0.028 | 219.3 | 0.0349 |
| retrieval | 0.834 | 0.184 | 65.0 | -0.648 | 379.1 | 0.0634 |
| oracle_certificate (ref.) | 0.807 | 0.719 | 8.9 | -0.086 | 127.2 | 0.0203 |

On Covered-700 under silent local drift, standard `retrieval` achieves the highest stationary accuracy (0.834) yet collapses by 65.0 points to 0.184 post-drift (DiD = -0.648), submitting stale answers on 100.0% (1,260/1,260) of solved drifted answer episodes and committing 143 wrong-target actions (16.8% of 849 post-drift action episodes, Table 4). By verifying lightweight read-only premise certificates live at read time, `DCM-Core` restricts loss to 10.0 points (0.807 → 0.706), outperforms stateless `no_memory` (0.689) at 25.7% lower cost/success (162.9 vs. 219.3), rejects 100.0% (537/537) of stale ep4 certificates with 0 stale acceptances, slashes wrong-target actions 143× (143 → 1), and triggers 0/3,271 false suspensions under background noise (Table 8). On stratified `P0-100` (Table 11), `DCM-Repair` ranks first at 0.723 post-drift; on zero-prior `Heldout-87` (Table 12), `DCM-Auto` reaches 0.559 drift / 0.651 stable (+19.1 pts over `retrieval` at 0.368).

[arXiv:2611.40585v1](https://arxiv.org/html/2611.40585v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

StaleWorld rigorously diagnoses silent-drift memory failure and action harm via causal paired worlds and deterministic current-world audits, yet local microservice simulation, bounded-perturbation certificate assumptions, and v1 artifact availability define its boundaries.

- **Limitations & confounders:** First, AppWorld 0.2.0 SQLite/FastAPI microservices omit production REST network jitter, rate limits, non-idempotent read side effects, and concurrent intra-episode writers. Second, compact k-horizon boundary certificates assume bounded-rank perturbations (adversarial deep-jump SQL edits require O(M) complement scans), and LLM-synthesized predicates in `DCM-Auto` occasionally omit a secondary premise (3/48 ep4 held-out cases). Third, competing baselines (`retrieval_frozen`, `reset`, `DCM-NoCert`) are unified-harness algorithmic proxies rather than external third-party memory codebases. Fourth, arXiv v1 does not yet link a public repository, and evaluations center on two Qwen open-weight models (`Qwen3.8-27B-FP8` and `Qwen3.6-35B-A3B-FP8`).
- **Remaining gap & next control:** Cross-family closed/open frontier LLM coverage, live concurrent intra-episode mutations, and non-idempotent read APIs remain untested. Next controls should publish the StaleWorld image and audit scripts, benchmark native external memory libraries alongside multi-family agents, and model concurrent intra-episode state contention.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.40585v1](https://arxiv.org/html/2611.40585v1)
