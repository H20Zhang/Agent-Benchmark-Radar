# DC-Bench: decision-critical agent memory benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-01` · [Original source](https://arxiv.org/html/2612.01503v1)<br>
> **Full history / Qwen3.8-27B — L2 Paired accuracy: 41.7%** (reference ceiling); **DC-Ledger / Qwen3.8-27B — L2 Paired accuracy: 37.5%** (best memory method); **Magentic-One / Qwen3.8-27B — L2 Paired accuracy: 27.9%** (best prior method)<br>
> <sub>Table 2, 800 counterfactual trajectory pairs (500 Web, 100 Desktop, 100 Mobile, 100 Tool use), fixed Qwen3.8-27B memory writer/policy and Qwen3.5-9B L1 reader. <em>Synthetic controlled environments with fixed serialized offline histories on a single backbone do not establish cross-model rankings or closed-loop online execution reliability.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dc-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dc-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-01` |
| **Core Focus** | Evaluates whether agent memory retains and uses decision-critical past information across 800 counterfactual trajectory pairs spanning web, desktop, mobile, and tool use, separating recoverability (L1) from next-action selection (L2). |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Structured memory` · `Memory-driven action` · `Web and live search` · `Multimodal and GUI` · `Offline execution traces` · `Answer quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.01503v1) · [💻 Code](https://github.com/dc-bench-memory/dc-bench) · [📦 Data](https://huggingface.co/datasets/dc-bench-memory/dc-bench) · [🌐 Project](https://dc-bench-memory.github.io/) · [📊 Results JSON](../data/results/dc-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/dff6057770bebd86fffbc6438911a66eaab1791a) |
| **Related Benchmarks** | [AstroMemBench](astromembench.en.md) · [R²-MobileMemory](r2-mobilememory.en.md) · [RoboLiveMem](robolivemem.en.md) · [LongMemEval-V2](longmemeval-v2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dc-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dc-bench-light.svg" />
  <img alt="DC-Bench primary-track score comparison chart (L2 Paired accuracy (%))" src="../assets/charts/dc-bench-light.svg" width="100%" />
</picture>

<sub>L2 Paired accuracy (%) · 30 recorded entries · 1 backbone model · Best recorded: 41.7% (Full history / Qwen3.8-27B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dc-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, counterfactual pair construction criteria, experimental protocol, Tables 1–9, and Limitations section; verified the official project site, GitHub repository, and HuggingFace dataset respond online. No experiment reproduction or manual inspection of all 800 raw trajectory pairs.

[arXiv:2612.01503v1](https://arxiv.org/html/2612.01503v1) · [Official code](https://github.com/dc-bench-memory/dc-bench) · [Official dataset](https://huggingface.co/datasets/dc-bench-memory/dc-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

DC-Bench (Decision-Critical Memory Benchmark) narrows the measurement object of agent memory from generic history recall to whether retained memory preserves—and enables acting on—earlier information whose value causally flips the correct next action.

- **Counterfactual pair construction & domain coverage:** Across eight domains modeled on established agent benchmarks—five web domains (Northwind, Railplan, Tabletop, Gatefold, Carousel; 500 pairs), Desktop (Deskflow; 100 pairs), Mobile (PocketFlow; 100 pairs), and Tool use (RetailDesk; 100 pairs)—the benchmark builds 800 trajectory pairs (1,600 histories) from 420 tasks. Each pair holds the task instruction and current observation identical while altering one localized earlier event across four change types (wrong action, failed action, omitted step, or changed observation; 200 pairs each) so that the two histories require different next actions.
- **Two-level paired scoring:** The exact same saved memory is evaluated at L1 (information recoverability via a fixed reader) and L2 (decision use via a fixed policy that never sees the L1 question). Both levels require strict paired accuracy—credit is awarded only when both trajectories in a pair are answered correctly—eliminating history-blind default policies that score near 50% on isolated episodes (Table 5 confirms a no-history baseline scores exactly 0.0% at L2).
- **Compared to prior benchmarks:** Relative to conversational recall benchmarks (LoCoMo, LongMemEval, MemoryAgentBench) and action suites without systematic counterfactual pairing (Mem2ActBench, MemoryArena, DolphinBench), DC-Bench explicitly tests causal action dependence across web, desktop, mobile, and tool-use workflows and separates memory loss from policy failure to use retained evidence.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All 800 trajectory pairs use frozen models and shared interfaces so differences reflect memory retention and representation rather than policy drift.

- **Frozen backbones & isolation controls:** `Qwen3.8-27B` is used both whenever a memory method invokes an LLM to build or update memory and as the L2 next-action policy; `Qwen3.5-9B` serves as the fixed L1 recall reader over the identical saved memory (built without seeing the L1 question). For all four external-memory methods (BM25, Dense, MemGPT, Mem0), the agent writes one search query from only the task and current observation, shared across both histories in the pair.
- **Evaluated baselines & external check:** Twelve existing methods span five rule-based retention windows (Agent-S3, WebVoyager, SteP, MindAct, WebArena), three in-context memory methods (ReSum, ACON, Magentic-One), and four external memory methods (BM25, Dense, MemGPT, Mem0), benchmarked against Full history (17.6k median tokens), Recent steps (6k budget), and the authors' training-free DC-Ledger. Table 9 adds an external AppWorld comparison over 142 tasks completed by all five compared methods.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Paired accuracy (%) across all 800 DC-Bench pairs (500 Web, 100 Desktop, 100 Mobile, 100 Tool use); frozen Qwen3.8-27B writer/L2 policy and Qwen3.5-9B L1 reader, with median decision-point prompt tokens.

| Method | L1 Paired (%) | L2 Paired (%) | Web L2 (%) | Desktop L2 (%) | Mobile L2 (%) | Tool L2 (%) | Median Tokens |
|---|---|---|---|---|---|---|---|
| Full history | 76.0 | 41.7 | 50.8 | 18.0 | 31.0 | 31.0 | 17.6k |
| DC-Ledger | 64.6 | 37.5 | 42.8 | 36.0 | 23.0 | 27.0 | 5.7k |
| Magentic-One | 54.2 | 27.9 | 29.0 | 30.0 | 16.0 | 32.0 | 4.8k |
| MemGPT | 57.5 | 26.4 | 33.6 | 17.0 | 6.0 | 20.0 | 6.8k |
| ACON | 53.9 | 23.1 | 29.2 | 15.0 | 6.0 | 18.0 | 3.0k |
| Agent-S3 | 40.7 | 20.1 | 23.8 | 16.0 | 13.0 | 13.0 | 3.9k |
| Recent steps (6k) | 46.8 | 18.9 | 20.2 | 27.0 | 3.0 | 20.0 | 6.6k |
| ReSum | 42.6 | 14.0 | 17.4 | 9.0 | 0.0 | 16.0 | 2.9k |
| WebVoyager | 28.7 | 9.8 | 11.8 | 7.0 | 5.0 | 7.0 | 2.7k |
| Mem0 | 28.0 | 8.1 | 9.0 | 7.0 | 6.0 | 7.0 | 1.3k |
| BM25 retrieval | 18.6 | 6.8 | 7.0 | 9.0 | 6.0 | 4.0 | 2.6k |
| Dense retrieval | 20.4 | 6.2 | 6.0 | 6.0 | 7.0 | 7.0 | 2.4k |
| SteP | 25.9 | 4.1 | 5.4 | 2.0 | 4.0 | 0.0 | 1.5k |
| MindAct | 6.0 | 1.1 | 1.6 | 0.0 | 0.0 | 1.0 | 0.8k |
| WebArena | 1.1 | 1.1 | 1.8 | 0.0 | 0.0 | 0.0 | 0.8k |

Source: [Table 2; Tables 3, 5, and 8](https://arxiv.org/html/2612.01503v1).

- **What the comparison supports:** Among the 12 existing approaches, the best paired accuracies reach only 57.5% at L1 (`MemGPT`) and 27.9% at L2 (`Magentic-One`); standard retrieval and fact-extraction stacks degrade sharply (`Mem0` 8.1% L2, `Dense retrieval` 6.2%, `BM25` 6.8%). Even supplying the `Full history` (17.6k tokens) reaches only 41.7% L2 paired accuracy, confirming decision use remains far from solved. `DC-Ledger` attains 64.6% L1 and 37.5% L2 at roughly one-third the token budget (5.7k) and surpasses `Full history` on Desktop (36.0% vs. 18.0%).
- **Per-history illusion & recoverability–use gap:** Table 3 exposes why unpaired metrics mislead: `SteP` scores 46.4% on individual histories at L2 yet collapses to 4.1% paired accuracy because it emits the identical action for both histories in 79.2% of pairs. Even when the L1 reader recovers both counterfactual values correctly, the L2 policy still chooses at least one wrong action in 52.8% of pairs with `Full history` and 59.4% with `DC-Ledger`, proving recoverability alone does not ensure decision fidelity.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores measure single-step decision memory over fixed serialized synthetic trajectories under one open-weight policy backbone and do not establish model-agnostic rankings or closed-loop deployment reliability.

- **Limitations & confounders:** First, all memory-writing and L2 action selection rely on a single model (`Qwen3.8-27B`) and L1 relies on a single reader (`Qwen3.5-9B`), so method rankings may shift across stronger or multimodal model families. Second, supplied offline text histories prevent measuring how memory errors compound during online exploration, and named UI elements in desktop/mobile traces ease action interpretation relative to raw screenshots. Third, deterministic unique action labels depend on disclosed environment conventions (such as strict ordering and shortest-route rules) that can penalize alternative reasonable actions. Fourth, the AppWorld external check covers 142 tasks finished by all five methods and does not prove DC-Bench scores monotonically predict full-episode completion.
- **Remaining gap & next control:** Future evaluations should test multiple reasoning and multimodal backbones, move from fixed serialized histories to interactive live counterfactual environments with raw visual/DOM noise, and evaluate multi-step closed-loop error accumulation and state updates beyond single decision checkpoints.
<!-- EVIDENCE:limitations:END -->
