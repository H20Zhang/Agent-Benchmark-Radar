# Dream-Folding-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-03` · [Original source](https://arxiv.org/html/2612.05675v1)<br>
> **Claude Code / Claude Fable 5.2 — Open-Book GDT_TS (0–100): 56.9** (also #1 closed-book at 24.1 (vs. AlphaFold 3 at 85.4 open-book)); **Gemini CLI / Gemini 4 Neon — Open-Book GDT_TS (0–100): 55.3** (runner-up (19.5 closed-book; GPT-6.2 Sol 53.3 open-book))<br>
> <sub>Table 1: Open-book and closed-book mean GDT_TS (0–100) over 75 CASP16 evaluation units for 12 frontier coding agents without auxiliary neural networks. <em>Single-chain CASP16 (2024) targets only; omits GPT-6.2 Astra and open-weight agents, with models coupled to native CLIs.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dream-folding-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dream-folding-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-03` |
| **Core Focus** | Google Research benchmark evaluating 12 frontier coding agents on all-atom 3D protein structure prediction across 53 CASP16 targets (75 evaluation units) under 3h CPU budgets without auxiliary neural networks, where Claude Fable 5.2 reaches 56.9 GDT_TS open-book and 24.1 closed-book. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `Data understanding and exploration` · `Databases and tables` · `Code and research workspaces` · `Answer quality` · `Execution success` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.05675v1) · [💻 Code](https://github.com/google-research/dream-folding-bench) · [🌐 Project](https://zhengkid.github.io/dream-folding-bench/) · [📊 Results JSON](../data/results/dream-folding-bench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/004c04098b152f4f68ff5c2f5324e5548c0d0a87) |
| **Related Benchmarks** | [FDABench2](fdabench2.en.md) · [AI4Sci-Bench](ai4sci-bench.en.md) · [KramaBench](kramabench.en.md) · [matplotgym](matplotgym.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dream-folding-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dream-folding-bench-light.svg" />
  <img alt="Dream-Folding-Bench primary-track score comparison chart (Open-Book GDT_TS)" src="../assets/charts/dream-folding-bench-light.svg" width="100%" />
</picture>

<sub>Open-Book GDT_TS · 24 recorded entries · 12 backbone models · Best recorded: 56.9 (Claude Code (open-book) / Claude Fable 5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dream-folding-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and Appendix A of the primary paper (covering the 53 CASP16 targets / 75 evaluation units, open-book vs. closed-book protocols, Table 1 12-agent results against AlphaFold 3 references, Table 2 force-field vs. Rosetta feedback ablations, template-availability stratification, and runtime scaling) and verified the official Google Research GitHub repo and project page are online. No independent experiment reproduction.

[arXiv:2612.05675v1](https://arxiv.org/html/2612.05675v1) · [Official code](https://github.com/google-research/dream-folding-bench) · [Official project page](https://zhengkid.github.io/dream-folding-bench/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

Dream-Folding-Bench (Google Research) measures **how reliably general-purpose coding agents predict all-atom 3D protein structures without calling or training any auxiliary neural networks**, testing both intrinsic structural reasoning and bioinformatics database orchestration on standardized CASP16 targets.

- **Measurement object & open/closed-book settings:** After bio-safety screening of 60 CASP16 (2024) single-chain targets, the benchmark retains **53 targets covering 75 official CASP16 evaluation units**. Each session grants 3 hours and 1 physical CPU core (no internet, no neural networks) to write all-atom `model.pdb`, supported by a 3D multi-view renderer and traditional force-field (or Rosetta) stereochemical/energy feedback. **Closed-book** blocks all external databases; **Open-book** supplies time-cutoff PDB structures (strictly pre-release), UniRef30/BFD/MGnify sequence databases, and HH-suite, MMseqs2, and HMMER search tools.
- **Compared to prior benchmarks:** Unlike anecdotal protein demos or broader scientific suites ([HEP-Ex-Bench](hep-ex-bench.en.md), [DeltaScience](deltascience.en.md)), Dream-Folding-Bench establishes deterministic crystallographic grading (`GDT_TS`, `TM-score`, `lDDT`), strict temporal cutoff isolation, four-tier template stratification, and direct benchmarking against CASP16 neural predictors (`Yang-Server`, `AlphaFold 3`, `ColabFold`).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Dream-Folding-Bench evaluates 12 frontier coding agents across three native harnesses in both closed-book and open-book settings with up to three full 53-target runs each, plus feedback-evaluator and template-availability ablations.

- **Evaluation protocol & controls:** Five Anthropic models (`Claude Fable 5.2`, `Fable 5.1`, `Opus 5.5`, `Opus 5`, `Sonnet 5.5`) run in `Claude Code`, six Google models (`Gemini 4 Neon`, `Argon`, `Carbon`, `Hydrogen`, `3.8 Flash`, `3.1 Pro`) in `Gemini CLI`, and `GPT-6.2 Sol` in `Codex CLI` at maximum effort. Main runs use traditional force-field feedback across 3 full runs per setting (2 closed-book runs for `GPT-6.2 Sol`), assigning 0 to missing/invalid PDBs and averaging over all 75 CASP16 evaluation units; Table 2 tests Rosetta feedback across four Claude models.
- **Template stratification & neural references:** MMseqs2 partitions the 53 targets against pre-release PDB into close-template (4), remote-template (11), partial-template (16), and no-template (22) tiers, anchored directly against CASP16 predictors (`Yang-Server` 86.9, `AlphaFold 3` 85.4, `ColabFold` 82.7).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: Mean GDT_TS (0–100), TM-score, and lDDT over 75 CASP16 evaluation units (53 targets, 3h CPU budget, no auxiliary neural networks, force-field feedback) for 12 frontier coding agents in closed-book and open-book settings, ranked by open-book GDT_TS (CASP16 AlphaFold 3 reference: 85.4 open-book).

| Model & Harness | Closed GDT_TS | Closed TM | Open GDT_TS | Open TM | Open lDDT | Avg GDT_TS |
|---|---|---|---|---|---|---|
| Claude Fable 5.2 (Claude Code) | 24.1 | 0.32 | 56.9 | 0.65 | 55.2 | 40.5 |
| Gemini 4 Neon (Gemini CLI) | 19.5 | 0.26 | 55.3 | 0.64 | 54.1 | 37.4 |
| GPT-6.2 Sol (Codex CLI) | 17.7 | 0.23 | 53.3 | 0.61 | 51.9 | 35.5 |
| Claude Sonnet 5.5 (Claude Code) | 18.4 | 0.25 | 52.7 | 0.60 | 50.9 | 35.5 |
| Claude Opus 5.5 (Claude Code) | 20.3 | 0.27 | 52.5 | 0.60 | 50.8 | 36.4 |
| Claude Opus 5 (Claude Code) | 18.4 | 0.24 | 51.8 | 0.60 | 49.7 | 35.1 |
| Claude Fable 5.1 (Claude Code) | 18.0 | 0.24 | 49.7 | 0.57 | 48.0 | 33.9 |
| Gemini 4 Argon (Gemini CLI) | 14.7 | 0.20 | 46.9 | 0.55 | 45.4 | 30.8 |
| Gemini 4 Carbon (Gemini CLI) | 15.4 | 0.21 | 46.6 | 0.54 | 45.3 | 31.0 |
| Gemini 3.8 Flash (Gemini CLI) | 13.6 | 0.17 | 40.0 | 0.47 | 39.8 | 26.8 |
| Gemini 4 Hydrogen (Gemini CLI) | 5.3 | 0.07 | 36.0 | 0.42 | 34.5 | 20.7 |
| Gemini 3.1 Pro (Gemini CLI) | 9.1 | 0.11 | 32.1 | 0.37 | 31.1 | 20.6 |

Dream-Folding-Bench shows that general coding agents are surprisingly capable of bioinformatics pipeline assembly yet hit a sharp de-novo folding cliff: giving agents pre-release PDB and sequence search tools boosts leaders by >30 GDT_TS points, led by `Claude Fable 5.2 (Claude Code)` at **56.9 GDT_TS** open-book (0.65 TM, 55.2 lDDT) and **24.1** closed-book (40.5 average), followed by `Gemini 4 Neon (Gemini CLI)` at **55.3** open-book (19.5 closed) and `GPT-6.2 Sol (Codex CLI)` at **53.3** (17.7 closed). Even so, the best coding agent trails `AlphaFold 3` (85.4) by nearly 30 GDT_TS points. Stratifying by PDB template similarity (§4.2) explains why: leaders approach AlphaFold 3 (~80 GDT_TS) on close-template targets, but fall below half of AlphaFold 3 on the 22 no-template targets. Table 2 further shows that replacing force-field feedback with Rosetta shifts open-book GDT_TS by only -1.5 to +0.7 points, and neither physics score reliably picks the better of two candidate structures generated within a session.

[arXiv:2612.05675v1](https://arxiv.org/html/2612.05675v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Dream-Folding-Bench sets a crisp, reproducible scientific benchmark for coding agents on structural biology databases, yet narrow task scope, uneven vendor coverage, and 2024 target vintage bound generalization.

- **Limitations & confounders:** The benchmark covers only single-chain tertiary structure prediction (53 CASP16 targets, excluding multimers and ligand complexes). Although PDB snapshots are time-cutoff per target, CASP16 structures appeared in 2024, leaving residual literature exposure possible for 2026 models (though low 24.1 closed-book scores show memorization does not recover 3D coordinates). Model coverage is skewed—6 Gemini, 5 Claude, only 1 OpenAI (`GPT-6.2 Sol`, omitting `GPT-6.2 Astra`), and zero open-weight agents—and `Gemini 4 Hydrogen` suffered frequent empty harness responses while every model remains coupled to its native CLI.
- **Remaining gap & next control:** Prohibiting all neural tools and GPUs isolates non-neural coding/database reasoning but omits hybrid neural+physics scientific workflow orchestration and multi-chain complexes. Next controls should benchmark `GPT-6.2 Astra` and open-weight coding agents, adopt freshly released CASP17 targets, and add a controlled tool-assisted track.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.05675v1](https://arxiv.org/html/2612.05675v1) · [GitHub](https://github.com/google-research/dream-folding-bench) · [Project](https://zhengkid.github.io/dream-folding-bench/)
