# SWE-bench Multilingual: 9-language, 42-repo drop-in SWE-bench benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-05-06` · [Original source](https://kabirk.com/multilingual)<br>
> **SWE-agent + Claude 3.7 Sonnet — % Resolved (Multilingual 300): 42.67% (128/300)** (initial baseline (Rust 58.14% down to C/C++ 28.57%))<br>
> <sub>Official release post Appendix B across 300 tasks (42 repos, 9 languages) for SWE-agent + Claude 3.7 Sonnet ($2.50 per-task cost limit). <em>The launch post evaluated only Claude 3.7 Sonnet due to budget; the live swebench.com leaderboard benchmarks 13 newer frontier models under uniform mini-SWE-agent v2, reaching 72.7%.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-bench-multilingual.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-bench-multilingual.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · ↗ Transition · `2025-05-06` |
| **Core Focus** | SWE-bench-compatible multilingual benchmark of 300 curated real GitHub issue-resolution tasks spanning 42 repositories across 9 programming languages (C, C++, Go, Java, JavaScript, TypeScript, PHP, Ruby, Rust), tracked live under standardized mini-SWE-agent v2 evaluation. |
| **Evaluation Facets** | `Issue resolution and patching` · `Repo-scale engineering and features` · `Debugging and defect repair` · `Multi-language engineering` · `Code and research workspaces` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://www.swebench.com/multilingual.html) · [💻 Code](https://github.com/SWE-bench/SWE-bench) · [📦 Data](https://huggingface.co/datasets/SWE-bench/SWE-bench_Multilingual) · [🌐 Project](https://kabirk.com/multilingual) · [🏆 Leaderboard](https://www.swebench.com/) · [📊 Results JSON](../data/results/swe-bench-multilingual.json) |
| **Related Benchmarks** | [SWE-bench-Live](swe-bench-live.en.md) · [Multi-SWE-bench](multi-swe-bench.en.md) · [SWE-bench](swe-bench.en.md) · [SWE-bench Verified](swe-bench-verified.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-multilingual-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-multilingual-light.svg" />
  <img alt="SWE-bench Multilingual primary-track score comparison chart (Multilingual % Resolved)" src="../assets/charts/swe-bench-multilingual-light.svg" width="100%" />
</picture>

<sub>Multilingual % Resolved · 14 recorded entries · 14 backbone models · Best recorded: 72.7% (mini-SWE-agent v2 / Gemini 3 Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-bench-multilingual.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full official launch posts (kabirk.com/multilingual and swebench.com/multilingual.html including Appendices A–C) and verified the live swebench.com Multilingual leaderboard JSON; no experiment reproduction.

[Official Release Post (2025-05-06)](https://kabirk.com/multilingual) · [SWE-bench Multilingual Protocol](https://www.swebench.com/multilingual.html) · [Official Multilingual Leaderboard](https://www.swebench.com/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Developed by Kabir Khandpur with the Princeton SWE-bench team, SWE-bench Multilingual provides a fast, balanced **300-task multilingual benchmark across 42 repositories and 9 languages** while remaining **100% drop-in compatible** with the SWE-bench evaluation harness.

- **Broad repository diversity & balanced language mix:** Drawing from top-100 GitHub-Ranking projects across 9 popular non-Python languages (`redis`, `jq`, `fmt`, `caddy`, `terraform`, `prometheus`, `druid`, `lucene`, `vue`, `babel`, `laravel`, `rubocop`, `tokio`, `ripgrep`, `ruff`, etc.), manual screening removed ambiguous issues, multi-issue PRs, and brittle error-string tests to yield **300 balanced tasks**: C/C++ (42), Go (42), JS/TS (43), Ruby (44), PHP (43), Java (43), and Rust (43).
- **Two-layer Docker design & drop-in integration:** Skipping shared environment layers because 42 diverse repositories rarely share dependencies, the suite integrates directly into the official `SWE-bench` repo.
- **Genealogy & shift from predecessors:** Relative to Python-only Verified and larger but more repo-concentrated Multi-SWE-bench (1,632 tasks), Multilingual delivers fast, balanced cross-language evaluation now run natively on `swebench.com`.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

SWE-bench Multilingual stands out as one of the cleanest controlled multilingual SWE leaderboards:

- **Uniform `mini-SWE-agent v2` harness:** All 13 models on the live `swebench.com` Multilingual board execute under identical single-attempt (`Attempts = 1`) bash-only tool calling (`Mini: 2.0.0a0` / `2.0.0`), eliminating custom scaffold and multi-attempt confounding.
- **Separation from launch baseline:** The May 2025 launch run (`SWE-agent + Claude 3.7 Sonnet`, `42.67%` or 128/300) used legacy SWE-agent under a `$2.50`/task cost cap and is kept on a separate track.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official swebench.com Multilingual live leaderboard (300 tasks across 42 repos and 9 languages, uniform single-attempt mini-SWE-agent v2); May 2025 Claude 3.7 Sonnet launch baseline (42.67%) and language breakdown are analyzed in prose.

| Model (mini-SWE-agent v2) | Multilingual % Resolved | Open Weights | Date |
|---|---|---|---|
| Gemini 3 Flash | 72.7 | No | 2026-02-13 |
| Claude 4.6 Opus | 72.0 | No | 2026-02-13 |
| Claude 4.5 Opus | 70.7 | No | 2026-02-13 |
| GLM 5 | 69.7 | Yes | 2026-02-13 |
| Gemini 3 Pro | 68.7 | No | 2026-02-13 |
| MiniMax M2.5 | 68.3 | Yes | 2026-02-16 |
| Kimi K2.5 | 67.3 | Yes | 2026-02-13 |
| Claude 4.5 Sonnet | 67.0 | No | 2026-02-13 |
| GPT-5.2 (high) | 66.7 | No | 2026-02-13 |
| GPT-5.2-Codex | 66.3 | No | 2026-02-20 |
| Claude 4.5 Haiku | 64.7 | No | 2026-02-13 |
| DeepSeek-V3.2 | 59.0 | Yes | 2026-02-13 |
| GPT-5-mini | 39.7 | No | 2026-02-13 |

Source: [swebench.com Multilingual Leaderboard (leaderboards.json, Mini v2.0, n=300)](https://www.swebench.com/).

- **+30 pp leap closing the Python-vs.-multilingual gap:** At May 2025 launch, `SWE-agent + Claude 3.7 Sonnet` resolved `42.67%` (128/300) versus `63%` on Verified, with wide dispersion across languages (Rust `58.14%`, Java `53.49%`, PHP `48.84%`, Ruby `43.18%`, JS/TS `34.88%`, Go `30.95%`, C/C++ `28.57%`). By Feb 2026 under standardized `mini-SWE-agent v2`, `Gemini 3 Flash` reached **`72.7%`**, `Claude 4.6 Opus` `72.0%`, and `Claude 4.5 Opus` `70.7%`, while open-weight `GLM 5` (`69.7%`), `MiniMax M2.5` (`68.3%`), and `Kimi K2.5` (`67.3%`) trailed their own Verified Bash Only scores by only 3–6 points.
- **Clear size/tier separation:** Smaller or earlier checkpoints remain distinctly separated (`GPT-5-mini` `39.7%`, `DeepSeek-V3.2` `59.0%`, `Claude 4.5 Haiku` `64.7%`).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

SWE-bench Multilingual shows rapid cross-language progress, yet its compact patch distribution prevents equating 72.7% with mastery of large-scale multilingual engineering.

- **Limitations & confounders:** First, the launch post explicitly notes a small-patch bias: gold patches edit a median of just **10 lines of code** (95th percentile 110 lines), far smaller than Multi-SWE-bench or SWE-bench Pro. Second, it omits formal human difficulty annotations. Third, all 42 repositories are top-100 public GitHub projects mostly predating 2025 (only 16 tasks from 2025), raising ongoing contamination exposure. Fourth, issues requiring external links (e.g., StackBlitz reproductions) were excluded.
- **Remaining gap & next coordinate:** Stress-testing beyond 10-line multilingual patches requires combining SWE-bench Multilingual with long-horizon SWE-bench Pro and rolling SWE-bench-Live MultiLang.
<!-- EVIDENCE:limitations:END -->
