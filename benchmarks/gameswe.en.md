# GameSWE Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-29` · [Original source](https://arxiv.org/html/2611.39516v1)<br>
> **Uniform Scaffold + Claude Opus 5.5 — Game avg. (150 tasks): 69.0%** (103/150 pooled (68.7%), 75.0% Repair, 56.0% Construction (40.0%–93.3% across games)); **Uniform Scaffold + GPT-6 Astra — Game avg. (150 tasks): 61.0%** (93/150 pooled (62.0%), 71.0% Repair, 44.0% Construction; 3 open-weight models <=25.0%)<br>
> <sub>Tables 2 & 9, 12-game equal-weight live-runtime resolution rate (%) across 7 frontier/open-weight models on 150 mod tasks (100 repair + 50 construction). <em>Solvers cannot access live game runtimes during coding (blind host authoring), commercial game binaries raise reproduction barriers, and MiniMax M3.1 Flash ran in NVFP4.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](gameswe.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/gameswe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-11-29` |
| **Core Focus** | A 150-task coding-agent benchmark built from open-source mods across 12 real games and 5 languages where submissions compile, load into the live game/server alongside pinned third-party mods, and pass stateful in-game F2P/P2P tests without mocks or LLM judges. |
| **Evaluation Facets** | `Issue resolution and patching` · `Repo-scale engineering and features` · `Debugging and defect repair` · `Multi-language engineering` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.39516v1) · [📊 Results JSON](../data/results/gameswe.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/51c2d1405d8977dcd56b5275fd9ebfce568598eb) |
| **Related Benchmarks** | [SWE-bench-Live](swe-bench-live.en.md) · [SWE-bench Multilingual](swe-bench-multilingual.en.md) · [SWE-GPU-Bench](swe-gpu-bench.en.md) · [Multi-SWE-bench](multi-swe-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/gameswe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/gameswe-light.svg" />
  <img alt="GameSWE primary-track score comparison chart (Game avg. (%))" src="../assets/charts/gameswe-light.svg" width="100%" />
</picture>

<sub>Game avg. (%) · 21 recorded entries · 7 backbone models · Best recorded: 69% (Uniform Text+Shell Scaffold / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/gameswe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2611.39516v1 abstract, 150 open-source mod repair and construction tasks across 12 popular games and 5 programming languages, mock-free/judge-free live-runtime verification with pinned third-party mods, Tables 2 & 9 main results and bootstrap CIs across 7 frontier/open-weight models, Tables 7–8 supplementary P2P and co-loading pilots, Tables 10–13 statistical robustness and defect-origin checks, and Section 5 host-boundary failure analysis). No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2611.39516v1`): [arXiv HTML](https://arxiv.org/html/2611.39516v1) / [arXiv Abstract](https://arxiv.org/abs/2611.39516v1)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
GameSWE (released 2026-11-29) moves SWE evaluation past self-contained repository unit tests to a blind spot ubiquitous in production software: **writing code that runs inside a live, unowned host program alongside pinned third-party extensions**. Relative to repository-internal test harnesses ([SWE-bench](swe-bench.en.md), [SWE-Bench Pro V2](swe-bench-pro-v2.en.md)) or standalone toy game builders, GameSWE changes three core dimensions:
1. **150 mod engineering tasks across 12 real games and 5 languages**: Spans Minecraft (Java/Paper), Stardew Valley (C#/SMAPI), Garry's Mod (GLua), Don't Starve Together (Lua), Terraria (C#/tModLoader), RimWorld (C#), Mindustry (Java), Palworld (Lua/UE4SS), The Binding of Isaac (Lua), Left 4 Dead 2 (SourcePawn/Squirrel), Balatro (Lua), and Slay the Spire (Java/ModTheSpire), split into **100 repair tasks** (45 reverted upstream fixes, 21 latent upstream contract bugs, 16 hybrid, 18 freshly injected defects) and **50 construction tasks**.
2. **Zero-mock, zero-LLM-judge live host-runtime verification**: Each submission is built with the game's real modding toolchain, loaded into the live game or dedicated server alongside pinned third-party dependency mods, exercised via hand-authored stateful in-game fixtures (save/load, death/respawn, config reload, server restart persistence), and required to shut down cleanly.
3. **Exposing the code-vs-host boundary**: Agents have text/shell tools over the mod code and API docs but no access to the live game or hidden tests during solving, isolating whether code that passes self-written mocks actually survives the real host runtime.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Uniform scaffold and clustered statistical rigor**: Seven frontier and open-weight models (`Claude Opus 5.5`, `GPT-6 Astra`, `Kimi K3.1 Pro`, `DeepSeek-V4.1-Flash`, `MiniMax M3.1 Flash` [NVFP4], `GLM-5.3-Flash`, `Qwen3.8-27B`) run in one identical text+shell scaffold (pass@1, thinking/reasoning enabled, network restricted to model endpoint). Headline scores equal-weight the 12 games (`Game avg.`), backed by 10,000-resample bootstrap CIs over 60 source-codebase groups and Holm-adjusted exact McNemar tests (Tables 9–10).
- **Anti-contamination and verification sensitivity checks**: Table 12 verifies that freshly injected defects (never public before the benchmark) are solved at 63.5% vs. 58.7% for reverted upstream fixes, ruling out pure memorization. Authors further validate a 140-test supplementary P2P suite on the 57 tasks lacking P2P tests (Table 7) and a SHA-256-pinned third-party mod co-loading pilot across 4 games (Table 8: 3/322 pairs change outcomes on Don't Starve Together constructions).
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2611.39516v1](https://arxiv.org/html/2611.39516v1), Table 2 (per-game and overall All/Repair/Construction rates across 12 games), Table 9 (pooled 150-task and 12-game average with 95% CIs), and Section 5 (1,050-attempt failure analysis).
- Experimental conditions: Tables 2 & 9 (arXiv:2611.39516v1, 150 tasks = 100 repair + 50 construction across 12 games and 5 languages; uniform text+shell scaffold with no live game/test access, pass@1; submissions must compile, load into the real game/dedicated server alongside pinned dependency mods, pass all live F2P/P2P fixtures, and shut down cleanly): 12-game equal-weight average (%), pooled 150-task rate (%), repair rate (%), and construction rate (%) across 7 models.

| Model (Uniform Scaffold) | Game avg. (%) | Pooled (%) | Solved | Repair (%) | Construction (%) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `Claude Opus 5.5` | 69.0% | 68.7% | 103/150 | 75.0% | 56.0% |
| `GPT-6 Astra` | 61.0% | 62.0% | 93/150 | 71.0% | 44.0% |
| `Kimi K3.1 Pro` | 49.5% | 49.3% | 74/150 | 61.0% | 26.0% |
| `DeepSeek-V4.1-Flash` | 44.9% | 44.7% | 67/150 | 56.0% | 22.0% |
| `MiniMax M3.1 Flash` | 25.0% | 24.7% | 37/150 | 35.0% | 4.0% |
| `GLM-5.3-Flash` | 22.5% | 22.7% | 34/150 | 26.0% | 16.0% |
| `Qwen3.8-27B` | 17.2% | 16.7% | 25/150 | 24.0% | 2.0% |

Key empirical takeaways:
1. **Wide 51.8-pp three-tier spread with construction sharply harder than repair**: `Claude Opus 5.5` leads at **69.0%** game-avg (103/150 = 68.7% pooled), beating `GPT-6 Astra` (**61.0%**) by **+8.0 pp** (95% CI [2.2, 14.4]); `Kimi K3.1 Pro` (**49.5%**) and `DeepSeek-V4.1-Flash` (**44.9%**) form tier two, while three open-weight models stall at **17.2%–25.0%**. Construction trails repair for every model (`Opus 5.5` 56.0% vs. 75.0%; bottom three 2.0%–16.0%).
2. **70.0% of failed runs submit confidently, and 31.0% claim their own checks passed**: Out of 617 unresolved attempts, **427 (69.2%)** load into the live game and fail only inside the host runtime; **432 (70.0%)** end with the agent submitting as complete, and at least **191 (31.0%)** explicitly report passing local checks/mocks that miss host-boundary defects.
3. **Ecosystem-specific competence fails to transfer uniformly**: Even `Claude Opus 5.5` swings from **40.0% (Palworld)** to **93.3% (Minecraft)**, while 5 of 7 models score **0.0% on Palworld**, showing that host API idioms and lifecycle conventions remain deeply uneven across ecosystems.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: Because GameSWE withholds the live game runtime from the solver, scores measure **offline blind authoring against host documentation** and do **not** reflect the ceiling of agents equipped with interactive host-runtime debugging or hot-reload logs.
- **Confounders**: (1) **Serving/precision variance**—`MiniMax M3.1 Flash` ran in NVFP4 quantization and endpoint effort controls vary by vendor; (2) **Proprietary game-binary reproducibility barrier**—12 commercial games plus Steam Workshop artifacts (and no direct public repo/data URL in the v1 HTML) raise external reproduction costs compared with open-source containers; (3) only 20/150 tasks load third-party dependency mods by default (7 exercising P2P through them); (4) `GPT-6.2` and `Gemini 4` are not yet included.
- **Unmeasured gaps and next controls**: Future updates should publish the open harness and reproducible artifact specs, add a paired "live-host debug access" control track, and generalize live host-runtime evaluation to non-game plugin ecosystems (browser extensions, IDE plugins, database/kernel extensions).
<!-- EVIDENCE:limitations:END -->
