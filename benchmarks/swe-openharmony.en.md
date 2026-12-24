# SWE-OpenHarmony

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-13` · [Original source](https://arxiv.org/html/2612.20489v1)<br>
> **OpenCode 1.17.20 · GPT-5.6-Sol — Functional Points Pass (301 pts): 37.5%** (Best pairing (113/301 points, 11/70 Full Specs, 317.5s mean)); **Pi 0.80.6 · GLM-5.2 — Functional Points Pass (301 pts): 29.9%** (Best open-weight (90/301, 9/70 Full; drops to 17.6% / 3/70 in OpenCode))<br>
> <sub>Table 3, Functional-Point (% of 301) and Full Spec (/70) pass rates across 4 models × 2 harnesses (OpenCode 1.17.20 / Pi 0.80.6) on 70 OpenHarmony ArkTS Specs. <em>Covers 7 offline deterministic apps and 4 models single-run at medium effort without cross-Spec shared-route regression sweeps.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-openharmony.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-openharmony.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-13` |
| **Core Focus** | Cross-ecosystem ArkTS mobile coding-agent benchmark transferring Android behavioral evidence via HomeTrans into 7 OpenHarmony UI Bases, 70 Specs, and 301 device-executable Hypium functional points; across 560 runs (4 models × 2 harnesses), 97.9% of edited projects compile yet top GPT-5.6-Sol/OpenCode passes only 37.5% of points (15.7% Full Specs) with sharp cross-harness rank reversals. |
| **Evaluation Facets** | `Code generation and algorithms` · `Repo-scale engineering and features` · `Multi-language engineering` · `Test generation and verification` · `Code and research workspaces` · `Multimodal and GUI` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.20489v1) · [💻 Code](https://github.com/SMAT-Lab/SWE-OpenHarmony) · [📊 Results JSON](../data/results/swe-openharmony.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/b1d0e90e721d95066e3ad9e771e12acc7c7388df) |
| **Related Benchmarks** | [Spec2Repo](spec2repo.en.md) · [SpaghettiCodeBench](spaghetticodebench.en.md) · [CyberPlayground](cyberplayground.en.md) · [MedSWE-Bench](medswe-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-openharmony-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-openharmony-light.svg" />
  <img alt="SWE-OpenHarmony primary-track score comparison chart (Functional Points Pass (%))" src="../assets/charts/swe-openharmony-light.svg" width="100%" />
</picture>

<sub>Functional Points Pass (%) · 16 recorded entries · 4 backbone models · Best recorded: 37.5% (OpenCode 1.17.20 / GPT-5.6 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-openharmony.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary paper HTML full text (arXiv:2612.20489v1 Sections 1–6, covering benchmark construction comparison Table 1, 7-application scale Table 2, full 560-run 70-Spec × 8-config evaluation Table 3, and Discussion/Limitations Section 5), and verified the official GitHub repository online. No independent reproduction.

[arXiv:2612.20489v1](https://arxiv.org/html/2612.20489v1) · [Official benchmark & Hypium suite](https://github.com/SMAT-Lab/SWE-OpenHarmony)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

SWE-OpenHarmony measures **end-to-end coding-agent implementation of real mobile application workflows in a low-resource emerging ecosystem (OpenHarmony / ArkTS)**, explicitly separating syntax-level buildability from device-verified GUI interaction, persistence, and multi-page state propagation.

- **HomeTrans four-phase cross-ecosystem construction:** Emerging platforms like OpenHarmony have wide commercial adoption yet scarce public development histories (only 1,577 unique ArkTS repos crawled in Jan 2026) and sparse regression tests. To break this task-supply bottleneck, the authors introduce **HomeTrans**, transferring source and runtime behavioral evidence from **7 high-star open-source Android apps** (Amaze, Feeder, Markor, MyExpenses, Notally, Quillpad, UHabits; 8.1–141.2 KLOC) across four phases—UI alignment, functional-point/requirement extraction, device-executable Hypium test generation, and TDD gold construction—into complete target-native task packages (runnable ArkTS UI Base, agent-visible Public Spec, Hypium evaluator, and gold implementation). Tasks are admitted only when every functional-point test reaches its target widget, passes on gold, and fails behaviorally on the UI Base. The resulting suite contains **7 UI Bases** (1,743–4,997 ArkTS LOC), **70 independently completable Specs** (10 per app), and **301 functional points**, with all 70 Specs independently judged authentic and reasonable by an author and an external developer.
- **Compared to prior benchmarks:** Unlike mature-ecosystem suites relying on target-side commit histories or industrial repos such as [SWE-bench](swe-bench.en.md), [FeatureBench](featurebench.en.md), [SWE-rebench v2](swe-rebench-v2.en.md), and [SWE-Bench Mobile](swe-bench-mobile.en.md), SWE-OpenHarmony synthesizes target-native scaffolds, behavioral specs, device-executable Hypium tests, and verified gold solutions from cross-ecosystem behavioral evidence where target histories do not exist.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

SWE-OpenHarmony uses a full-factorial 4-model × 2-harness matrix on a fixed OpenHarmony emulator pipeline, logging a four-stage mutually exclusive outcome chain to isolate candidate production, build repair, and functional behavior failures.

- **Cross-harness matrix & emulator environment:** Four models (`GPT-5.6-Sol`, `GLM-5.2`, `MiniMax-M3`, `Kimi-2.7`) are evaluated across two complementary coding harnesses—**OpenCode 1.17.20** (feature-rich integrated coding agent) and **Pi 0.80.6** (minimal extensible harness)—all at `medium` reasoning effort with no extra token/turn caps, running against **OpenHarmony Command Line Tools 6.1.1 Release + API 21 emulator** with up to 3 compilation-repair attempts (**8 configs × 70 Specs = 560 runs**).
- **Four-stage outcome chain & dual metrics:** Every run lands in one mutually exclusive bucket—`ND` (no diff), `BF` (build failure), `TF` (compiled but functionally incomplete), or `Full` (all mapped Hypium points pass)—reported alongside fine-grained **Functional-Point Pass Rate (Points / 301, %)** and strict **Full Spec Resolution (Full / 70, %)**.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3 (arXiv:2612.20489v1, all 70 OpenHarmony application Specs and 301 device-executable Hypium functional points on OpenHarmony CLT 6.1.1 + API 21 emulator across 4 models × 2 harnesses totaling 560 medium-effort single runs): mutually exclusive outcome chain counts (ND no-diff / BF build-failure / TF compiled-but-incomplete), Full Specs resolved (/70), Functional Points passed (/301 and %), mean tokens per run (non-cache/cache/output in millions), and mean wall-clock seconds.

| Configuration | ND/BF/TF | Full (/70) | Points (/301, %) | Tokens/run (M) | Sec. |
|---|---|---|---|---|---|
| GPT-5.6-Sol / OpenCode | 0/2/57 | 11 | 113 (37.5) | 0.097/1.208/0.006 | 317.5 |
| GPT-5.6-Sol / Pi | 5/5/53 | 7 | 97 (32.2) | 0.045/0.280/0.005 | 259.3 |
| GLM-5.2 / Pi | 0/0/61 | 9 | 90 (29.9) | 0.450/1.602/0.016 | 788.6 |
| Kimi-2.7 / OpenCode | 0/0/67 | 3 | 67 (22.3) | 0.075/1.807/0.011 | 431.6 |
| MiniMax-M3 / OpenCode | 1/0/61 | 8 | 62 (20.6) | 0.273/3.110/0.014 | 683.0 |
| MiniMax-M3 / Pi | 3/3/59 | 5 | 55 (18.3) | 0.086/1.913/0.013 | 603.6 |
| GLM-5.2 / OpenCode | 0/0/67 | 3 | 53 (17.6) | 0.555/2.486/0.015 | 960.6 |
| Kimi-2.7 / Pi | 30/1/35 | 4 | 46 (15.3) | 0.108/1.058/0.010 | 343.2 |

Across all 560 runs, SWE-OpenHarmony exposes a massive gulf between buildability and true behavioral completion: mean pass rate is just **24.2%** of functional points (583/2,408) and **8.9%** full Specs (50/560), with leading `GPT-5.6-Sol / OpenCode` passing **113/301 points (37.5%)** and resolving **11/70 Specs (15.7%)**. Of 521 diff-producing runs, **510 (97.9%) compile cleanly**, yet **460 (88.3%) remain functionally incomplete** under Hypium device testing—agents preserve buildable UI scaffolds while failing downstream navigation, relaunch persistence, file writes, or cross-screen state propagation. Crucially, **model rankings invert across harnesses**: `GLM-5.2` ranks second overall on `Pi` (**29.9%** points, **9/70 Full**) yet drops to **17.6%** and **3/70 Full** on `OpenCode`, while `Kimi-2.7` halts with zero edits (`ND`) in **30/70** `Pi` runs—proving that model and harness must be evaluated jointly.

[arXiv:2612.20489v1](https://arxiv.org/html/2612.20489v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

SWE-OpenHarmony introduces a practical cross-ecosystem blueprint for executable mobile coding benchmarks where native histories are scarce, yet modest app breadth, single-run variance, and deterministic scope bound external validity.

- **Limitations & confounders:** The benchmark spans 7 offline deterministic apps (10 Specs sharing each UI Base), where per-Spec grading checks only mapped functional points and may miss cross-workflow regressions on shared routes. The 560-run matrix runs once per Spec at `medium` reasoning effort without multi-run stability intervals, covers only 4 models (omitting `Claude Opus 5.5`, `GPT-6`, `Gemini 4`, and `DeepSeek-V4.1`), and derives scaffolds/tests via Android-to-OpenHarmony transfer rather than native community PR histories.
- **Remaining gap & next control:** Account-authenticated services, unstable network APIs, hardware sensor paths, and other emerging mobile/embedded ecosystems remain unmeasured. Next controls should add multi-run variance estimates across newer frontier models, run cross-Spec regression sweeps on shared UI Bases, and instantiate HomeTrans on additional low-resource target ecosystems.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.20489v1](https://arxiv.org/html/2612.20489v1) · [GitHub](https://github.com/SMAT-Lab/SWE-OpenHarmony)
