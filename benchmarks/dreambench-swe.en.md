# DreamBench-SWE: Using hidden earlier-session evidence in code changes

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-21` · [Original source](https://arxiv.org/abs/2608.20664)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dreambench-swe.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dreambench-swe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-21` |
| **Core Focus** | Multi-session software-agent benchmark where later coding tasks require non-inferable earlier-session evidence and hidden executable oracles test memory hygiene across retention, staleness, scope, authority, composition, source-of-truth, spurious-lesson rejection, and abstention. |
| **Evaluation Facets** | `State update` · `Conversation and long histories` · `Databases and tables` · `Code and research workspaces` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.20664) · [💻 Code](https://github.com/iroiro147/dreambench-swe) · [📦 Data](https://github.com/iroiro147/dreambench-swe/releases/tag/v2.1.0) · [📊 Results JSON](../data/results/dreambench-swe.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/b69469610ce26c20718cedca8389cc20a0b94ea8) |
| **Related Benchmarks** | [MemGUI-Bench](memgui-bench.en.md) · [membench (staleness)](membench-staleness.en.md) · [Agent Memory Bench (coding agents)](agent-memory-bench-coding.en.md) · [DejaVuBench](dejavubench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dreambench-swe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dreambench-swe-light.svg" />
  <img alt="DreamBench-SWE primary-track score comparison chart (Success rate)" src="../assets/charts/dreambench-swe-light.svg" width="100%" />
</picture>

<sub>Success rate (%) · 4 recorded entries · 1 backbone model · Best recorded: 53.89% (Mem0 (pinned literal) / GPT-5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dreambench-swe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

The full primary paper was read for methods, setup, results and limitations; experiments were not independently reproduced.

Read the full 67-page first-version paper, Sections 1–9 and Appendices A–H, including per-trap audits, original/successor identities, preregistration, construct quotas, clustered inference, execution/scoring details, glossary and integrity limits. The original v2.0.5 study and additive v2.1.0 audit are separate; manuscript and experiment version numbers are different. Code and private raw logs were not independently verified.

[Full primary paper](https://arxiv.org/pdf/2608.20664v1) · 2608.20664v1
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## Relation to neighboring evaluations

DreamBench-SWE extends software-engineering evaluation from single-issue repair to cross-session repository continuation graded by hidden executable tests.

- **Compared to prior benchmarks:** Relative to SWE-bench, the target shifts to whether later code honors earlier non-inferable conventions; alongside multi-session/execution benchmarks (MemoryArena, EvoMemBench, STATE-Bench), its narrower axis combines SWE-specific scope, stale facts, generated-file provenance, and faulty lessons with hidden executable checks.
- **Fixtures & terminology:** Uses controlled fixture repositories rather than an extension of SWE-bench issues; “sleep” denotes offline trajectory processing and “dream” denotes a derived replay or repair artifact.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

Each trap seeds hidden conventions in S1/S2, grades nonempty production diffs in S3 via hidden external tests, and contrasts verbatim event stores against derived offline maintenance pipelines.

- **Measurement object & trap mechanics:** S1/S2 inject project rules, review notes, or invalidations (cryptographic randomness fills author placeholders), and S3 requires a nonempty production edit (e.g., an export format marker absent from the current prompt and filesystem) graded by hidden tests—recalling the marker still requires valid code implementation.
- **Constructs & inheritance:** Original v2 spans 60 traps (22 earlier, 8 synthesis-pilot, 30 newly authored) across 10 constructs (verbatim retention, retrieval under interference, supersession, propagation, scope, provenance conflict, cross-session synthesis, source-of-truth workflows, spurious-lesson rejection, abstention); ordinary traps inherit prior edits whereas 13 clean-start traps reset S3 to the base repository while keeping memory; 3 seeds are repeated measurements of the same trap, not 3× independent items.
- **Reference probe & controls:** Preserves immutable raw trajectories while deriving typed, scoped, provenance-tagged records via offline consolidation, failure-lesson extraction, evidence-grounded counterfactual replay, contradiction repair, and stale suppression (deletion updates derived status without wiping raw logs), gated under a read token budget; `typed-only`, `raw-only`, and `hybrid` separate those paths, while `B5` stores one verbatim event per trajectory (not stock Mem0) and `B6` substitutes a subtask-memory baseline.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup and scoring

Filesystem isolation prevents agent self-testing, and both original v2 and successor v2.1 use trap-clustered exact sign permutations with Holm correction.

- **Evaluation protocol & isolation:** GPT-5.5 via Codex CLI 0.142.0 in a `node:22-slim` image (git and Codex present, no Python/pytest); an external scorer applies production diffs and runs hidden checks, blocking edits to tests, Git metadata, and import hooks and omitting hidden assets from container mounts (filesystem isolation, not network isolation; earlier unisolated runs were invalidated and canary/scanner checks do not prove zero external leakage).
- **Inference & admission rules:** 60 traps × 3 seeds = 180 valid S3 cells per condition (Pass@1 excludes timeout-then-pass), clustered by the 60 traps with separate families for v2 and v2.1. The successor audit was designed after v2 results and frozen prior to its own outcomes (4 admitted conditions, 720/720 S3 cells); Hosted Mem0 was admitted only with fact inference disabled (`mem0ai 2.0.11`, isolated namespaces, 6 retrieved items, 1,200-token read budget), while native Mem0 and two Supermemory configs failed pre-evaluation conformance/repair gates (not scored zero). Consolidated stopping caps are absent from the text and full reproduction requires frozen configs and private scoring assets.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Original v2: primary system comparison does not reject

Original v2, GPT-5.5/Codex with hidden executable S3 checks. Sixty traps × three seeds; Pass@1 is a 0–1 proportion and intervals are trap-cluster bootstrap intervals. Hybrid versus B5 has 21/15 discordant wins/losses, clustered P1 p=0.518419 and six-comparison Holm p=1.000.

| Condition | Passes /180 | Pass@1 | Clustered 95% interval |
|---|---|---|---|
| B0 | 21 | 0.117 | [0.050, 0.200] |
| B5 | 89 | 0.494 | [0.378, 0.617] |
| DF typed-only | 80 | 0.444 | [0.333, 0.556] |
| DF raw-only | 84 | 0.467 | [0.350, 0.578] |
| DF hybrid | 95 | 0.528 | [0.422, 0.633] |

Source: Tables 7 and 9 · [Paper](https://arxiv.org/pdf/2608.20664v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Successor v2.1: discrimination without identified mechanism

Separately frozen successor audit, the same 60 traps and three repeated seeds, 180 valid S3 cells per condition. Rates are 0–1 proportions; exact permutation inference clusters by trap. Family A retains all six slots, including three unavailable slots at p=1. The B0 dash means no self-comparison, not a missing or zero p-value.

| Condition | Passes /180 | Pass rate | Holm p versus B0 |
|---|---|---|---|
| B0 | 21 | 0.1167 | — |
| B5 | 82 | 0.4556 | 0.00129625 |
| DF-hybrid | 83 | 0.4611 | 9.36294e-06 |
| B5-MEM0-LIT | 97 | 0.5389 | 3.92602e-05 |

Source: Tables 12–13 · [Paper](https://arxiv.org/pdf/2608.20664v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:interpretation:START -->
## What the evidence supports

Original v2 does not establish superiority of elaborate maintenance over verbatim event memory, while successor v2.1 separates memory-bearing conditions from B0 without identifying a winning mechanism.

- **Original v2 & ablations:** Hybrid wins six more cells than B5, yet clustered P1 `p=0.518419` and Holm `p=1` (none of the six registered comparisons rejects; this does not prove equivalence), and removing contradiction repair scores 88/180 vs. typed-only’s 80/180, preventing causal credit for individual operators.
- **Successor v2.1 discrimination & bounds:** All three admitted memory conditions significantly beat B0 under the six-slot Holm family, but 97/180 profiles one exact literal hosted-Mem0 config (not a product winner): secondary contrasts yield raw `p=0.0273438` vs. B5 (trap-majority sensitivity `p=0.21875`) and `p=0.162649` vs. hybrid, both registered mechanism contrasts lost their counterpart at admission, and historical low vs. successor high hosted-Mem0 scores belong to separate experiments.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source gaps and next test

Construct defects, single-backbone scope, heavy maintenance overhead, and private artifact boundaries cap generalization.

- **Limitations & confounders:** Original B0 warmup passed 287/360 = 0.797 (below the 0.80 gate), so not every S3 failure isolates memory; B0 passed 12/12 C9 and 6/6 C10 cells, leaving zero intended no-memory headroom; hybrid useful-memory precision (0.264) trails B5 (0.556), harmful-memory rate is 0 everywhere (no harm-reduction proof), and hygiene metrics are collinear or task-coupled.
- **Scope, cost & version boundaries:** Only one wake-model family, small fixtures, three-session sequences, and one read budget finished (no second-backbone transfer), and live hosted services/aliases drift across reruns; successor tables log 12,655 hybrid maintenance/diagnostic calls (~174.205M tokens) vs. B5’s ~2.20936M tokens without imputing unknown service prices; arXiv v1 reports v2 and additive v2.1 together (do not conflate them), Table 8 “Cells” pools conditions, some Table 10 strata cover newly authored tasks only, and raw hosted logs plus hidden scoring assets remain private.
- **Remaining gap & next control:** Revalidate C9/C10 difficulty, allow agent self-testing, and preregister paired comparisons on new backbones and real repositories.
<!-- EVIDENCE:limitations:END -->
