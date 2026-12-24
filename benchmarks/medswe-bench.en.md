# MedSWE-Bench Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-01` · [Original source](https://arxiv.org/html/2612.01540v1)<br>
> **mini-swe-agent v2.4.6 + GPT-6.2 Sol (high) — Pass@1 (81 tasks): 49.4%** (40/81 (46.4% Repo Macro, 88.4% MeanQ, 0.82M med. input tokens)); **mini-swe-agent v2.4.6 + Claude Fable 5 (high) — Pass@1 (81 tasks): 45.7%** (37/81 (85.1% MeanQ; 4 open-weight models score 9.9%–19.8%, 33.3% unsolved by all))<br>
> <sub>Table 3, strict Pass@1 (%) and MeanQ (%) across 6 frontier reasoning models on 81 biomedical SWE tasks under uniform mini-swe-agent v2.4.6 (effort=high) in history-stripped offline containers. <em>Modest 81-task size evaluated single-shot under one shell harness; internal MedCarve curation pipeline is unreleased and underlying OSS repos may exist in pretraining corpora.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](medswe-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/medswe-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-01` |
| **Core Focus** | A multilingual repository-level biomedical SWE benchmark of 81 formula-free feature tasks carved across 33 OSS repos, 8 translational domains, and 8 languages, graded by 669 red-teamed scientific-contract oracles and 1,469 P2P tests inside history-stripped offline containers. |
| **Evaluation Facets** | `Repo-scale engineering and features` · `Debugging and defect repair` · `Multi-language engineering` · `Test generation and verification` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.01540v1) · [📊 Results JSON](../data/results/medswe-bench.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/6940c05850c76b5560f540ecf27da4022865f745) |
| **Related Benchmarks** | [CyberPlayground](cyberplayground.en.md) · [TestSuiteBench](testsuitebench.en.md) · [SWE Refactor Bench](swe-refactor-bench.en.md) · [GameSWE](gameswe.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/medswe-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/medswe-bench-light.svg" />
  <img alt="MedSWE-Bench primary-track score comparison chart (Pass@1 (%))" src="../assets/charts/medswe-bench-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 13 recorded entries · 6 backbone models · Best recorded: 49.4% (mini-swe-agent v2.4.6 (high) / GPT-6.2 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/medswe-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2612.01540v1 abstract, MedCarve context-firewalled three-team carving and misconception-probing pipeline, 81 feature-level tasks across 33 open-source biomedical repos / 8 translational domains / 8 languages, Table 3 main results over 486 graded high-effort trials across 6 frontier reasoning models, Tables 4–7 ensemble coverage / proprietary-vs-open gap / failure audit, Tables 8–9 repo inventory and sandbox threat model, and limitations). No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2612.01540v1`): [arXiv HTML](https://arxiv.org/html/2612.01540v1) / [arXiv Abstract](https://arxiv.org/abs/2612.01540v1)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
MedSWE-Bench (released 2026-12-01) brings repository-level SWE evaluation into high-stakes translational biomedicine, isolating **silently broken patches that pass local runtime tests yet violate clinical, physical, or scientific conventions**. Relative to general PR-mined precursors like SWE-bench (61% Django/SymPy) or SWE-bench Science (only 12 biomedical tasks), MedSWE-Bench changes three core axes of the evaluation object:
1. **Source-first carving via context-firewalled multi-agent orchestration (`MedCarve`)**: Rather than scraping historical GitHub PRs exposed to pretraining leakage, three firewalled multi-agent teams gated by read-only judges (`Carving Judge`, `Oracle Judge`, `Fairness Judge`) carve **81 feature-level tasks** (90.1% multi-function) directly from **33 open-source biomedical repositories** across 8 translational domains (molecular drug discovery, medical imaging, clinical care/EHR, neurophysiology, cardiopulmonary, sleep medicine, radiation oncology, oncology genomics) and 8 languages (Python, JS, TS, Java, PHP, Kotlin, SQL, Rust), capping any single repo at 11.1%.
2. **Formula-free prompts and red-teamed scientific contract oracles**: Problem statements withhold governing equations to test real domain reasoning rather than formula transcription. Each task pairs **669 hidden scientific-invariant assertions** (probed against red-team domain misconceptions covering DICOM PET decay timing, NQF 0028b lookback windows, Sepsis-3 SOFA rules, radiotherapy gamma indices) with **1,469 native P2P regression tests**.
3. **Defense-in-depth offline sandboxing**: Removes `.git` history, prior container layers, build caches, and network egress, grading host-extracted production diffs in clean containers.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Uniform harness and effort controls**: Six frontier reasoning models (`GPT-6.2 Sol`, `Claude Fable 5`, `DeepSeek-V4.1-Flash`, `Kimi K3`, `Qwen4-Max`, `GLM-5.3-Flash`) run on the exact frozen snapshot inside `mini-swe-agent v2.4.6` with `reasoning.effort=high`, a 500-turn / 18,000-second budget, and offline containers (486 graded runs, 483/486 non-empty patches), paired with a default-effort `GPT-6.2 Sol` control.
- **Granular diagnostic metrics**: Strict `Pass@1` (100% hidden scientific checks $Q$ plus zero native P2P regressions) is reported alongside equal-weight `Repo Macro`, partial scientific credit `MeanQ`, and last-mile conversion $P(	ext{Pass} \mid Q \ge 75\%)$ to separate localization from scientific precision and legacy regression avoidance.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2612.01540v1](https://arxiv.org/html/2612.01540v1), Table 3 (486 high-effort trials across 6 frontier models) and Tables 4–7 (ensemble coverage, proprietary-vs-open gap, stratified pass@1, and trajectory failure audits).
- Experimental conditions: Table 3 (arXiv:2612.01540v1, N=81 formula-free biomedical repo feature tasks across 33 repos and 8 languages, uniform mini-swe-agent v2.4.6, reasoning.effort=high, 500-turn / 18,000s budget, history-stripped offline containers, 669 hidden scientific checks Q + 1,469 native P2P regression tests): strict Pass@1 (%), Repo Macro Pass@1 (%), MeanQ (%), median turns, and median input tokens across 6 frontier models (plus default-effort GPT-6.2 Sol control).

| Model (mini-swe-agent v2.4.6) | Solved | Pass@1 (%) | Repo Macro (%) | MeanQ (%) | Med. Turns | Med. In Tok. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `GPT-6.2 Sol` | 40/81 | 49.4% | 46.4% | 88.4% | 23.0 | 0.82M |
| `Claude Fable 5` | 37/81 | 45.7% | 38.6% | 85.1% | 43.0 | 1.59M |
| `DeepSeek-V4.1-Flash` | 16/81 | 19.8% | 19.7% | 74.5% | 81.0 | 6.10M |
| `Kimi K3` | 13/81 | 16.0% | 15.8% | 70.4% | 90.0 | 7.45M |
| `Qwen4-Max` | 12/81 | 14.8% | 11.4% | 63.3% | 23.0 | 0.98M |
| `GLM-5.3-Flash` | 8/81 | 9.9% | 10.1% | 63.6% | 110.0 | 11.16M |
| `GPT-6.2 Sol (Default Effort)` | 35/81 | 43.2% | 38.5% | — | — | — |

Key empirical takeaways:
1. **Sub-50% frontier ceiling with a 3.1× accuracy gap and 27× token-efficiency gap**: Even the strongest models fail over half of MedSWE-Bench—`GPT-6.2 Sol` leads at **49.4%** (40/81) and `Claude Fable 5` hits **45.7%** (37/81) with high complementarity (63.0% union, Jaccard 0.51). All four open-weight reasoning models fall to **9.9%–19.8%** (15.1% mean, 3.1× behind proprietary) while burning **95.2M prompt tokens per solve** vs. **3.5M** for proprietary models (**27×** worse), and 88.9% of the open-source union is strictly subsumed by Sol $\cup$ Fable. Fully **33.3% (27/81)** remain unsolved by all six models.
2. **Localization is solved; 86.1% of failures are silent scientific violations**: Open and proprietary models match on full target-file localization (**91.2%–92.1%**), yet auditing 360 failing trajectories shows **86.1%** of true failures stem from scientific identification (65.5%) and realization (20.6%)—with **>80%** passing the agents' own local tests while breaking clinical or domain invariants.
3. **75.1% of trajectories attempt blocked upstream lookups**: Across 486 runs (51.9% proprietary, 86.7% open-source), agents repeatedly try to fetch upstream code or inspect history, validating hardened offline isolation as non-negotiable for scientific SWE evaluation.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: MedSWE-Bench cleanly isolates domain-invariant scientific coding gaps from basic file localization, yet single-shot `pass@1` under a single shell scaffold (`mini-swe-agent v2.4.6`) does **not** rule out higher open-weight performance under scaffold-adapted tool calling or multi-sample `pass@k`.
- **Confounders**: (1) Modest 81-task total (1 task $pprox 1.23$ pp) with sparse slices in oncology genomics (2 tasks) and SQL/Kotlin clinical codebases (1 each); (2) although decoupled from historical PRs, the 33 underlying public OSS repositories may still appear in pretraining corpora; (3) the internal `MedCarve` authoring pipeline is not released and v1 HTML does not yet publish a direct external dataset URL; (4) difficulty screening via empirical `pass@k` during curation can introduce mild selection bias.
- **Unmeasured gaps and next controls**: Future releases should publish a stable direct repository/container registry link for the 81 tasks, expand to 200+ tasks including post-cutoff biomedical repos, and benchmark `Claude Opus 5.5`, `GPT-6.2 Astra`, and `Gemini 4` across multiple harnesses and `pass@k`.
<!-- EVIDENCE:limitations:END -->
