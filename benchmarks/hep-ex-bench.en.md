# HEP-Ex-Bench: Evaluating Agentic High-Energy Physics Data Analyses with Sealed Worlds

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-20` · [Original source](https://hep-ex-bench.github.io/)<br>
> **Antigravity (medium) / Gemini 4 Argon — Overall 4-Task Mean (% of Ref): 59.9%** (±7.9% SE (36 sessions); HLM 31.2%, HW 56.8%, LC 20.1%, JC 131.6%, avg $32.1); **Codex (medium) / GPT-6 Astra — Overall 4-Task Mean (% of Ref): 37.8%** (±3.5% SE (36 sessions); HLM 52.6%, HW 47.0%, LC 13.2%, JC 38.5%, avg $107.1)<br>
> <sub>Figure 5 & Official Leaderboard DATA v2, 4-task mean relative score (% of expert reference) across 11 models × 4 CMS tasks × 3 prompt levels (P0/P1/P2) × 3 runs (396 standard sessions). <em>Covers only 4 CMS physics tasks with high session-to-session variance; each model family uses its own native harness and default reasoning effort (medium vs OpenCode max/xhigh), and sealed worlds remain private.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](hep-ex-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/hep-ex-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-11-20` |
| **Core Focus** | A blind scientific data-analysis and statistical-modeling benchmark over CMS Open Data physics events where agents build end-to-end analysis pipelines evaluated offline on 10–40 hidden sealed worlds with injected truths and a strictly proper uncertainty-aware logarithmic scoring rule. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `Statistics and causality` · `Code and research workspaces` · `Answer quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.28194v1) · [💻 Code](https://github.com/hep-ex-bench/hep-ex-bench) · [📦 Data](https://huggingface.co/hep-ex-bench) · [🏆 Leaderboard](https://hep-ex-bench.github.io/) · [📊 Results JSON](../data/results/hep-ex-bench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/e3382365eef9391c85d59f3a2144f859300702c0) |
| **Related Benchmarks** | [AI4Sci-Bench](ai4sci-bench.en.md) · [DeltaScience](deltascience.en.md) · [StatValidBench](statvalidbench.en.md) · [FDABench2](fdabench2.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/hep-ex-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/hep-ex-bench-light.svg" />
  <img alt="HEP-Ex-Bench primary-track score comparison chart (Score vs. Expert Reference (% of ref))" src="../assets/charts/hep-ex-bench-light.svg" width="100%" />
</picture>

<sub>Score vs. Expert Reference (% of ref) · 55 recorded entries · 11 backbone models · Best recorded: 59.9% of ref (Antigravity (medium) / Gemini 4 Argon) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/hep-ex-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary HTML and PDF (abstract, Table 1 comparison, 4 CMS physics analysis tasks, sealed-world signal injection and strictly proper scoring rule, Figure 5, and variance/cost analyses), and verified the official Apache-2.0 GitHub harness, HuggingFace public datasets (3/4 live; JetCalib not yet uploaded), and official leaderboard DATA v2 JSON covering all 396 standard campaign sessions. No experiment reproduction.

[arXiv:2611.28194v1](https://arxiv.org/html/2611.28194v1) · [Official harness (Apache-2.0)](https://github.com/hep-ex-bench/hep-ex-bench) · [Official Leaderboard DATA v2](https://hep-ex-bench.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

HEP-Ex-Bench advances scientific data-agent evaluation from static public-dataset point estimates (vulnerable to memorization or LLM-judge noise) to **blind sealed-world signal-injection re-execution with strictly proper uncertainty-calibration scoring**.

- **Four detector-level CMS physics analysis tasks:** Agents develop complete end-to-end analysis pipelines (`run.sh`) over real CMS Open Data full detector simulation (`MiniAOD`/`NanoAOD`) covering four statistical/calibration analyses: `HiggsLepMass` (40 sealed worlds), `HiggsWidth` (30 worlds), `LepCalib` (10 worlds), and `JetCalib` (32 worlds) across 13 detector-response profiles.
- **Sealed-world re-execution and strictly proper scoring:** Submitted code is frozen and executed offline on 10–40 hidden worlds with freshly re-drawn injected truths that the agent never sees during development. Grading applies a deterministic logarithmic + quality rule $S = e^{-2\Delta_{\text{total}}}$ normalized to an expert physicist reference ($R = S/S_{\text{ref}}$; $>100\%$ surpasses the reference), penalizing biased estimates as well as both under-confident and over-confident uncertainty intervals with zero LLM judge.
- **Compared to prior benchmarks:** Relative to `StatFormBench`, `StataBench`, `CausalDS`, or static Kaggle datasets, HEP-Ex-Bench pairs memorization-proof blind pipeline generalization with formal statistical uncertainty calibration on complex high-dimensional experimental data.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The standard campaign evaluates 11 frontier models × 4 CMS tasks × 3 prompt scaffolding levels (`P0` open research goal, `P1` moderate guidance, `P2` structured recipe) × 3 runs = 396 sessions (36 per model; `Qwen3.8-Flash-Next` has 1 unscored `HiggsWidth` rule violation, yielding $n=35$). Nine separate `Claude Opus 5.5` reasoning-effort ablation runs on `HiggsLepMass` are strictly excluded from the main tracks.

- **Primary track and per-task separation:** This radar tracks `overall-relative-score` (equal-weighted 4-task mean `% of Ref`) matching the official leaderboard `buildGroups` calculation and paper Figure 5, while separating all four individual tasks onto dedicated tracks.
- **Harness and effort coupling:** Each model family runs inside its own native harness and default reasoning effort—Antigravity (`medium`, with 30-minute turn-timeout auto-continue) for Gemini, Codex (`medium`) for OpenAI, Claude Code (`medium`) for Anthropic, and OpenCode (`max`/`xhigh`) for open-weight models—so scores reflect model+harness systems rather than controlled backbone-only comparisons.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official Leaderboard DATA v2 (matching paper Fig. 5; 11 models × 4 CMS sealed-world tasks × P0/P1/P2 prompt levels × 3 runs = 396 standard campaign sessions, excluding 9 Opus 5.5 reasoning-effort ablation runs; Qwen3.8-Flash-Next excludes 1 unscored HiggsWidth rule violation, n=35): mean relative score (% of expert ref) and average session cost (USD).

| Model & Native Harness | Overall (% of Ref) | HiggsLepMass (%) | HiggsWidth (%) | LepCalib (%) | JetCalib (%) | Avg Cost (USD) |
|---|---|---|---|---|---|---|
| Gemini 4 Argon (Antigravity, medium) | 59.9 | 31.2 | 56.8 | 20.1 | 131.6 | 32.1 |
| GPT-6 Astra (Codex, medium) | 37.8 | 52.6 | 47.0 | 13.2 | 38.5 | 107.1 |
| Gemini 4 Hydrogen (Antigravity, medium) | 35.8 | 27.1 | 46.5 | 0.7 | 68.9 | 3.6 |
| Claude Opus 5.5 (Claude Code, medium) | 30.5 | 48.9 | 49.8 | 11.1 | 12.2 | 35.3 |
| GPT-6.1 Sol (Codex, medium) | 27.7 | 21.7 | 48.2 | 11.2 | 29.6 | 18.1 |
| Claude Sonnet 5.5 (Claude Code, medium) | 25.3 | 27.5 | 40.3 | 4.2 | 29.1 | 20.4 |
| DeepSeek V4.1 Flash (OpenCode, max) | 5.8 | 10.2 | 6.8 | 1.2 | 5.0 | 13.4 |
| GLM-5.3 (OpenCode, max) | 3.1 | 1.1 | 0.6 | 0.1 | 10.6 | 68.4 |
| Qwen3.8-Flash-Next (OpenCode, xhigh) | 2.8 | 0.2 | 1.8 | 0.2 | 9.0 | 10.8 |
| GPT-6 Luna (Codex, medium) | 2.6 | 0.7 | 7.6 | 0.1 | 2.1 | 1.9 |
| Gemini 3.8 Flash (Antigravity, medium) | 1.6 | 1.7 | 2.6 | 0.2 | 2.0 | 2.9 |

Source: [Official Leaderboard DATA v2 (matching arXiv:2611.28194v1 Fig. 5)](https://hep-ex-bench.github.io/).

- **What the comparison supports:** (1) **Sharp task-level specialization and super-reference performance on JetCalib:** `Gemini 4 Argon` leads overall at 59.9% ($\pm 7.9\%$) driven by surpassing the expert reference on `JetCalib` (131.6%), whereas `GPT-6 Astra` (52.6%) and `Claude Opus 5.5` (48.9%) lead `HiggsLepMass`; `LepCalib` remains challenging across the board (max 20.1%). (2) **Wide frontier vs. open-weight gap:** All six frontier proprietary systems score 25.3%–59.9%, whereas open-weight models (`DeepSeek V4.1 Flash` 5.8%, `GLM-5.3` 3.1%, `Qwen3.8-Flash-Next` 2.8%) remain near the floor even at `max`/`xhigh` effort due to brittle statistical calibration. (3) **Two-order-of-magnitude cost dispersion:** `Gemini 4 Hydrogen` reaches 35.8% at $3.6/session vs. $107.1 for `GPT-6 Astra` (37.8%), yet collapses to 0.7% on `LepCalib`.
- **Strongest alternative explanations:** `Gemini 4 Argon`'s 59.9% overall average is heavily pulled upward by `JetCalib` (131.6%; its 3-task average on the other tasks is 36.0%), and Antigravity's auto-continue mechanism after 30-minute turn timeouts may provide longer wall-clock optimization than Codex or Claude Code.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

HEP-Ex-Bench sets a high bar for memorization-proof, uncertainty-calibrated scientific analysis evaluation, but small task breadth, incomplete public HF coverage, and harness coupling remain clear limits.

- **Limitations & confounders:** First, all 4 tasks originate from a single LHC experiment (CMS) and display high session-to-session variance (e.g., `Claude Opus 5.5` spans 8%–89% across `HiggsLepMass` runs). Second, binding each model family to a distinct native agent harness and effort preset confounds model capability with scaffold mechanics. Third, `JetCalib` public development data is not yet uploaded to the HuggingFace org alongside the other 3 tasks, and sealed test worlds are necessarily withheld so external scoring requires author mediation.
- **Remaining gap & next control:** Next steps should upload `JetCalib` development data to HuggingFace, run cross-harness and matched-effort ablations across model families, provide automated remote sealed-world evaluation, and extend blind signal-injection scoring to non-HEP experimental domains.
<!-- EVIDENCE:limitations:END -->
