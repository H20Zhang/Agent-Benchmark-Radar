# SWE-bench Pro: contamination-resistant enterprise long-horizon SWE benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-09-21 (v2: 2025-11-14)` · [Original source](https://arxiv.org/html/2509.16941v2)<br>
> **SWE-Agent + Claude Sonnet 4.5 — Public (N=731) % Resolved: 43.6%** (v2 Table 1 Public best (capped Table 5: GPT-5 High 25.9%)); **SWE-Agent + Claude Opus 4.1 — Commercial (N=276) % Resolved: 17.8%** (Table 2 Commercial private best)<br>
> <sub>Paper v2 Table 1 (Public N=731, unified SWE-Agent), Table 5 (50-turn / $2 cap), and Table 2 (Commercial private N=276). <em>Removing the Table 5 $2/50-turn cap shifts identical models dramatically (Claude Sonnet 4: 17.6% -> 42.7%); Scale's live board since Apr 2026 marks mini-swe-agent runs with an asterisk (*), which must stay separate from SWE-Agent rows.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-bench-pro.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-bench-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2025-09-21` |
| **Core Focus** | Enterprise-grade, contamination-resistant SWE benchmark of 1,865 long-horizon multi-file tasks across 41 repositories—partitioned into Public (731 tasks, 11 GPL repos), Held-Out (858 tasks, 12 GPL repos), and Commercial (276 tasks, 18 proprietary startup repos)—with human-authored requirements and interface specifications. |
| **Evaluation Facets** | `Issue resolution and patching` · `Repo-scale engineering and features` · `Multi-language engineering` · `Architecture refactoring and review` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2509.16941) · [💻 Code](https://github.com/scaleapi/SWE-bench_Pro-os) · [📦 Data](https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro) · [🏆 Leaderboard](https://scale.com/leaderboard/swe_bench_pro_public) · [📊 Results JSON](../data/results/swe-bench-pro.json) · [📚 Citations: 426](https://www.semanticscholar.org/paper/4b83aa6340be8e0e59309d37ac4a3c9ae1ece14e) |
| **Related Benchmarks** | [WideSWE](wideswe.en.md) · [E2E-SWE](e2e-swe.en.md) · [MergeReady-Bench](mergeready-bench.en.md) · [SWE-bench-Live](swe-bench-live.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-pro-light.svg" />
  <img alt="SWE-bench Pro primary-track score comparison chart (Public % Resolved (SWE-Agent))" src="../assets/charts/swe-bench-pro-light.svg" width="100%" />
</picture>

<sub>Public % Resolved (SWE-Agent) · 34 recorded entries · 23 backbone models · Best recorded: 45.89% (SWE-Agent / Claude Opus 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-bench-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full v2 paper (three-way anti-contamination split, human-augmented specs, Tables 1–6, and Section 7 limitations) and verified the official repository and live scale.com/leaderboard/swe_bench_pro_public JSON; no experiment reproduction.

[arXiv:2509.16941v2](https://arxiv.org/html/2509.16941v2) · [Official code](https://github.com/scaleapi/SWE-bench_Pro-os) · [Official Scale Leaderboard](https://scale.com/leaderboard/swe_bench_pro_public)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Developed by Scale AI, SWE-bench Pro directly confronts the twin saturation causes of SWE-bench Verified—pre-training contamination of permissive MIT/Apache repos and trivial patch scope (161/500 Verified tasks need only 1–2 line edits)—with **1,865 long-horizon enterprise tasks across 41 repositories**.

- **Three-way legal & access anti-contamination split:** Covering B2B services, business apps, and developer tools in Python, JS/TS, and Go, tasks split into **Public** (731 tasks from 11 strong-copyleft GPL repos deterring commercial pre-training ingestion), **Held-Out** (858 tasks from 12 GPL repos kept private), and **Commercial** (276 tasks sourced from 18 proprietary startup repositories under formal partnerships).
- **Hours-to-days complexity & human-augmented specs:** Tasks span multi-file feature additions, refactorings, security, and UI/UX fixes requiring substantial code changes. To prevent false negatives from sparse real commit messages, annotators write three-part specifications: **Problem Statement**, **Requirements** (behavior grounded in tests without prescribing implementation), and **Interface** (expected class/method names).
- **Genealogy & shift from predecessors:** As Verified approached 80%, SWE-bench Pro reset frontier SWE evaluation back into the 20%–45% regime using private commercial codebases and genuine multi-file complexity.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Fair reading of SWE-bench Pro requires enforcing **two critical protocol boundaries** that strongly shift headline scores:

- **Harness fork (`SWE-Agent` vs. `mini-swe-agent*`):** Since April 2026, Scale's live leaderboard tags five newer frontier models with an asterisk (`*Run with mini-swe-agent harness`), whereas the 20 prior entries ran under the original `SWE-Agent` harness. Mixing starred and unstarred rows conflates model gains with harness upgrades.
- **Budget caps & spec-augmentation sensitivity:** Under Table 5's 50-turn / `$2` cap, `Claude Sonnet 4` scored `17.6%` and `GPT-5 (High)` `25.9%`, jumping to `42.7%` and `41.8%` once uncapped in Table 1. Table 3 further proves that dropping human-authored `Requirements + Interface` plunges `GPT-5 (High)` from `25.9%` to `8.40%` and `Claude Opus 4.1` from `22.7%` to `8.20%`.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official Scale Public leaderboard (731 tasks, unstarred entries evaluated under the unified SWE-Agent harness) with 95% CI half-width; 2026 mini-swe-agent* entries and Commercial Private (276 tasks) scores are contrasted separately in prose.

| Model (Unified SWE-Agent) | Public % Resolved | 95% CI (±%) | Date |
|---|---|---|---|
| Claude Opus 4.5 | 45.89 | 3.60 | 2025-12-11 |
| Claude 4.5 Sonnet | 43.60 | 3.60 | 2025-09-19 |
| Gemini 3 Pro Preview | 43.30 | 3.60 | 2025-11-26 |
| Claude 4 Sonnet | 42.70 | 3.59 | 2025-09-19 |
| GPT-5 (High) | 41.78 | 3.49 | 2025-11-26 |
| GPT-5.2-Codex | 41.04 | 3.57 | 2026-01-27 |
| Claude 4.5 Haiku | 39.45 | 3.55 | 2025-09-19 |
| Qwen3-Coder-480B-A35B | 38.70 | 3.55 | 2026-01-27 |
| MiniMax M2.1 | 36.81 | 3.55 | 2026-01-12 |
| Gemini 3 Flash | 34.63 | 3.55 | 2026-01-12 |
| GPT-5.2 | 29.94 | 2.15 | 2026-01-27 |
| Kimi-K2 | 27.67 | 3.25 | 2025-09-19 |

Source: [scale.com/leaderboard/swe_bench_pro_public (Public N=731 SWE-Agent track + mini-swe-agent* & Private tracks)](https://scale.com/leaderboard/swe_bench_pro_public).

- **Below 46% on unified SWE-Agent Public, with open weights near 39%:** On the unified `SWE-Agent` Public track (731 tasks), `Claude Opus 4.5` leads at **`45.89%`**, followed closely by `Claude 4.5 Sonnet` (`43.60%`), `Gemini 3 Pro Preview` (`43.30%`), `Claude 4 Sonnet` (`42.70%`), `GPT-5 (High)` (`41.78%`), and `GPT-5.2-Codex` (`41.04%`). Open-weight `Qwen3-Coder-480B-A35B` (`38.70%`) and `MiniMax M2.1` (`36.81%`) reach the high 30s, whereas `GPT-OSS-120B` (`16.20%`) and `DeepSeek-V3.2` (`15.56%`) trail steeply.
- **Commercial private split cuts scores roughly in half; 2026 `mini-swe-agent*` hits 51%–61%:** On the zero-contamination Commercial set (276 tasks, `SWE-Agent`), scores drop sharply to `27.74%` (`GPT-5.2-Codex`), `23.81%` (`GPT-5.2`), `23.44%` (`Claude Opus 4.5`), `17.95%` (`Gemini 3 Pro`), and `3.62%` (`GPT-4o`). On Scale's newer 2026 `mini-swe-agent*` track, `Muse Spark 1.1*` reaches **`61.5%`** Public / **`51.5%`** Commercial, `GPT-5.4 (xHigh)*` `59.1%` / `43.4%`, `Claude Opus 4.6 (thinking)*` `51.9%` / `47.1%`, and `Gemini 3.1 Pro (thinking)*` `46.1%` / `32.2%`, leaving commercial engineering firmly in the 32%–51% frontier.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

SWE-bench Pro anchors enterprise long-horizon coding evaluation, yet human spec augmentation, language gaps, and harness drift define clear interpretive bounds.

- **Limitations & confounders:** First, supplying human-authored `Requirements` and `Interface` definitions removes real-world specification ambiguity (Table 3 shows removing them cuts `GPT-5` from `25.9%` to `8.40%`), meaning headline scores test clear-spec execution rather than requirement discovery. Second, Section 7.1 notes Java, C++, and Rust remain underrepresented relative to Python, JS/TS, and Go. Third, Scale's mid-2026 shift to `mini-swe-agent*` without re-evaluating prior models breaks single-harness continuity across generations.
- **Remaining gap & next coordinate:** Future enterprise benchmarks should combine private commercial repos with Java/C++/Rust coverage, matched-harness re-evaluation, interactive clarification, and semantic verifiers accepting multiple valid designs.
<!-- EVIDENCE:limitations:END -->
