# Agent Memory Bench: coding retrieval gains, admission and historical leakage

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-22` · [Original source](https://github.com/GiulioDER/agent-memory-bench)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](agent-memory-bench-coding.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/agent-memory-bench-coding.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-22` |
| **Core Focus** | Executable benchmark for whether a pluggable memory layer causally helps Claude Code reuse prior repository-task experience under neutral feeds and proof-of-treatment gates. |
| **Evaluation Facets** | `Memory-driven action` · `Conversation and long histories` · `Databases and tables` · `Code and research workspaces` · `Multimodal and GUI` · `Execution success` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📦 Repo](https://github.com/GiulioDER/agent-memory-bench) · [📊 Results JSON](../data/results/agent-memory-bench-coding.json) |
| **Related Benchmarks** | [MemGUI-Bench](memgui-bench.en.md) · [AstroMemBench](astromembench.en.md) · [MemoryArena](memoryarena.en.md) · [DreamBench-SWE](dreambench-swe.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/agent-memory-bench-coding-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/agent-memory-bench-coding-light.svg" />
  <img alt="Agent Memory Bench (coding agents) primary-track score comparison chart (Success rate)" src="../assets/charts/agent-memory-bench-coding-light.svg" width="100%" />
</picture>

<sub>Success rate · 8 recorded entries · 1 backbone model · Best recorded: 0.6593 (Claude Code + Recall / DeepSeek-V4-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/agent-memory-bench-coding.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the pinned official protocol, settings, result artifacts and limitations; no independent reproduction.

Complete README, site/method.html, docs/STATUS.md and REPLICATION.md; preregistrations 000 and 026; pilot-001 analysis; official-003 summary, analysis and audit reports. Targeted stats/bootstrap and board-loader source inspection. Public revision pinned; no benchmark code executed, no model runs or external-state changes. Joined vendor run provenance was not fully re-audited.

[Official protocol 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/docs/STATUS.md)

[Official source at pinned revision 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/README.md)

[Official source at pinned revision 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/site/method.html)

[Official source at pinned revision 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/docs/REPLICATION.md)

[Official source at pinned revision 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/preregistration/000-pilot.md)

[Official source at pinned revision 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/preregistration/026-official-003-fair-instruction.md)

[Official source at pinned revision 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/results/pilot-001/analysis.json)

[Official source at pinned revision 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/results/official-003/leaderboard_summary.json)

[Official source at pinned revision 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/reports/official-003-analysis.md)

[Official source at pinned revision 695dd26a6732174a59386fa28aa844ad31d31a48](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/reports/official-003-audit.md)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

Agent Memory Bench connects memory retrieval directly to executable coding pass/fail checks alongside matched bare, placebo, and instruction controls.

- **Measurement object:** Identical verbatim transcripts are fed to every arm, which then runs matched task/seed/fixture cells in isolated repositories graded pass/fail by hidden executable checkers without an LLM judge (e.g., following a timezone convention recorded only in a prior session, contrasted against raw transcripts + grep, bare, static instructions, and content-free placebo text).
- **Admission boundary:** Admission checks verify tool listing, hook firing, file digests, and isolation, but do not by themselves prove actual retrieval or causal memory use.
- **Compared to prior benchmarks:** Relative to generic memory QA, this protocol evaluates prefilled-corpus retrieval utility through executable coding outcomes rather than long-term memory formation, with historical scores bounded by the leakage audit (an evaluation-coordinate comparison rather than dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The primary `official-003` run evaluates single-pass paired cells over pre-ingested corpora with writes disabled during execution.

- **Scale & paired grid:** The full suite has 34 executable tasks, while `official-003` uses 26 tasks (73 task-condition combinations × 5 seeds × 8 arms = 2,920 sessions); of 365 planned paired cells, 317 pass admission and 48 are discarded, with one session per arm/cell.
- **Evaluation protocol & model:** Runs `deepseek/deepseek-v4-flash` through Claude Code.
- **Evidence conditions & lifecycle scope:** Five conditions cover present, absent, superseded, contradictory, and adjacent evidence; roughly 4,900 documents per condition are bulk-ingested before execution and writes are disabled, testing retrieval rather than full write/consolidation lifecycles.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## official-003 leaderboard_summary.json, selected arms

Rates/absolute deltas on 0–1 scale. Baseline [0,0] is self-comparison, not a success-rate confidence interval. Other bounds are reported contrast intervals crossing zero; disclosed label exposure remains.

317 admitted matched task/seed/condition cells; 26 tasks; interval excludes whole-run variability

| Arm | Success rate | Delta vs claude_md | 95% lower bound | 95% upper bound |
|---|---|---|---|---|
| claude_md | 0.5773 | 0 | 0 | 0 |
| recall | 0.6593 | 0.082 | -0.0063 | 0.1808 |
| bare | 0.6593 | 0.082 | -0.0195 | 0.1963 |
| placebo | 0.6719 | 0.0946 | -0.0369 | 0.2493 |

Locator: official-003 leaderboard_summary.json, selected arms · [Source](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/results/official-003/leaderboard_summary.json)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## pilot-001 analysis.json, separate all-task and screened estimands

Historical pilot; per-task mean recall−claude_md, task-cluster bootstrap 95% intervals excluding whole-run variation. Both scopes have McNemar p=1.0. Not directly comparable as progress against official-003.

pilot-001;24 tasks×3 seeds planned 72 cells, 71 admitted; 13 screened tasks retain 38 cells

| Analysis set | Tasks | Paired cells | Recall delta | 95% lower | 95% upper |
|---|---|---|---|---|---|
| All tasks | 24 | 71 | 0.0139 | -0.0278 | 0.0556 |
| After ceiling/floor screening | 13 | 38 | 0.0256 | 0 | 0.0769 |

Locator: pilot-001 analysis.json, separate all-task and screened estimands · [Source](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/results/pilot-001/analysis.json)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## official-003 summary, selected condition counts

Binary checker pass counts; condition difficulty and admitted sets differ, so differences between rows do not isolate a condition effect.

Per-condition admitted cells; same selected arms and seed/task pairing

| Condition | Paired cells | Recall passes | claude_md passes |
|---|---|---|---|
| present | 111 | 56 | 43 |
| contradictory | 51 | 37 | 39 |

Locator: official-003 summary, selected condition counts · [Source](https://github.com/GiulioDER/agent-memory-bench/blob/695dd26a6732174a59386fa28aa844ad31d31a48/results/official-003/leaderboard_summary.json)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

These artifacts do not establish a clean causal product ranking; historical label leakage, post-launch registration, and documentation/protocol drift limit what the published numbers support.

- **Limitations & confounders:** `official-003` was registered after launch without advance announcement, and a September 26 audit uncovered `stale_`/`rival_` document-name labels plus condition names in paths and namespaces (subsequent fixes do not clean historical scores); paired admission alters the sample, budgets are unmatched, Recall is author-developed, a failing naive reference does not prove a capable model cannot find another valid solution, and null contrasts neither establish that memory is useless nor allow 13 screened tasks to replace the 24-task pilot estimate.
- **Record & provenance reconciliations:** Earlier notes conflated `pilot-001`’s 13 screened tasks (delta 0.0256 across 38 cells) with the all-24-task delta (0.0139); README mentions one seed per cell whereas preregistration 026 specifies 5 seeds per task-condition with one session per cell; general preregistration/only-variable claims on the method page conflict with mid-run 026 and unequal shipped integration prompts (prefer dated run records over stale STATUS sections); `tokensPerTask` denominators mismatch observed-session rates, unstored prefetch prompts prevent proving zero exposure (and prefetch is a changed-query diagnostic, not a mathematical ceiling), later vendor runs use different joined subsets with adapter deviations (do not pool with 317-cell results), and historical `pilot-001` raw streams are incomplete.
- **Remaining gap & next control:** Freeze neutral corpus and path names, preregister statistics and exclusions before rerunning, report both all-assigned and admitted sets, separate availability/search/evidence arrival/execution, match lifecycle cost across repeated whole runs, and add a dedicated longitudinal write/update track.
<!-- EVIDENCE:limitations:END -->
