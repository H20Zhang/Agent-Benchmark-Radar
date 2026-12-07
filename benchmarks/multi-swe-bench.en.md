# Multi-SWE-bench: seven-language non-Python issue-resolution benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-04-03` · [Original source](https://arxiv.org/html/2504.02605v1)<br>
> **MopenHands + Claude 3.7 Sonnet — Rust / C++ / Java / Python: 15.90% / 14.73% / 21.88% / 52.20%** (Table 4 top cross-language baseline); **MSWE-agent + Claude 3.7 Sonnet — Java / TS / C++: 23.44% / 11.16% / 11.63%** (Table 4 Java best)<br>
> <sub>Table 4 across 9 LLMs and 3 multilingual-adapted scaffolds (MagentLess, MSWE-agent, MopenHands) over 1,632 non-Python tasks across 7 languages plus Python Verified. <em>Table 4 reports per-language rates without a single aggregate score; official balanced aggregate leaderboards (Mini 400 and Flash 300) must not be conflated with single-language peaks.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](multi-swe-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/multi-swe-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · ↗ Transition · `2025-04-03` |
| **Core Focus** | Multilingual repository-level issue-resolution benchmark of 1,632 expert-validated GitHub tasks across Java, TypeScript, JavaScript, Go, Rust, C, and C++ (plus 4,723 Multi-SWE-RL training instances and balanced Mini/Flash leaderboards). |
| **Evaluation Facets** | `Issue resolution and patching` · `Repo-scale engineering and features` · `Debugging and defect repair` · `Multi-language engineering` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2504.02605) · [💻 Code](https://github.com/multi-swe-bench/multi-swe-bench) · [📦 Data](https://huggingface.co/datasets/bytedance-research/Multi-SWE-Bench) · [🏆 Leaderboard](https://multi-swe-bench.github.io/) · [📊 Results JSON](../data/results/multi-swe-bench.json) · [📚 Citations: 250](https://www.semanticscholar.org/paper/2b4aab99b67027083ca7269b8b3d01aa4867b3a4) |
| **Related Benchmarks** | [SWE-GPU-Bench](swe-gpu-bench.en.md) · [SWE-bench Multilingual](swe-bench-multilingual.en.md) · [GameSWE](gameswe.en.md) · [SWE-bench-Live](swe-bench-live.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/multi-swe-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/multi-swe-bench-light.svg" />
  <img alt="Multi-SWE-bench primary-track score comparison chart (Mini % Resolved)" src="../assets/charts/multi-swe-bench-light.svg" width="100%" />
</picture>

<sub>Mini % Resolved · 18 recorded entries · 12 backbone models · Best recorded: 25.75% (MopenHands / Qwen3-Coder) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/multi-swe-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full paper (five-phase pipeline, 68-expert verification, Tables 1–8, and multilingual scaffold adaptations) and verified the official repository plus live Mini/Flash/per-language JSON boards; no experiment reproduction.

[arXiv:2504.02605v1](https://arxiv.org/html/2504.02605v1) · [Official code](https://github.com/multi-swe-bench/multi-swe-bench) · [Official Leaderboard (Mini & Flash)](https://multi-swe-bench.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Built by ByteDance Seed, Multi-SWE-bench confronts the Python-only blind spot of SWE-bench by introducing a **large-scale, expert-verified issue-resolution suite across seven non-Python languages** paired with an open reinforcement-learning data community.

- **Five-phase pipeline & 68-expert verification:** Selecting actively maintained (>500-star) CI/CD-equipped repositories, building reproducible Docker environments, validating unit-test transitions, and screening 2,456 candidates via 68 expert annotators yielded **1,632 verified instances** spanning Java, TypeScript, JavaScript, Go, Rust, C, and C++—alongside 4,723 `Multi-SWE-RL` training instances and balanced `Mini` (400) and `Flash` (300) boards.
- **Far heavier patch complexity than Python:** Table 2 shows TypeScript Hard patches average 806.6 lines across 26.5 files and Go Hard averages 238.6 lines across 6.6 files, compared with 55.8 lines across 2.0 files for Python Hard.
- **Genealogy & shift from predecessors:** Launching alongside SWE-bench Multilingual as Python Verified climbed past 65%, Multi-SWE-bench proved that Python-tuned scaffolds fail catastrophically across compiled and typed ecosystems.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Multi-SWE-bench evaluations highlight how strongly **scaffold porting details** interact with backbone model capability across non-Python toolchains:

- **Three multilingual scaffold adaptations:** Authors adapted `MagentLess` (Tree-sitter extraction, full file contents instead of skeletons, no regression reranking), `MSWE-agent` (output truncation plus `.gitignore` filtering so C/C++ `.o`/`.bin` artifacts do not break `git apply`), and `MopenHands` (CodeAct v2.1).
- **Split & cost controls:** Tables 7–8 track per-language token and dollar cost (MagentLess TypeScript averages ~240K input tokens/issue). Because newer submissions on the full board often target single languages, balanced `Mini` (400 tasks) and uniform-scaffold `Flash` (300 tasks) tracks provide the cleanest cross-model comparisons.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official Multi-SWE-bench-Mini multilingual aggregate leaderboard (400 expert-verified non-Python instances from leaderboard-mini.json) reporting % Resolved and resolved count; Paper Table 4 per-language splits and Flash 300 are analyzed in prose.

| System / Model | Mini % Resolved | Resolved (/400) | Date |
|---|---|---|---|
| MopenHands + Qwen3-Coder-480B-A35B | 25.75 | 103 | 2025-07-25 |
| MopenHands + Claude 3.7 Sonnet | 18.25 | 73 | 2025-03-29 |
| MopenHands + Gemini 2.5 Pro | 18.00 | 72 | 2025-04-26 |
| MSWE-agent + Claude 3.7 Sonnet | 15.25 | 61 | 2025-03-29 |
| MopenHands + Claude 3.5 Sonnet | 12.25 | 49 | 2025-03-29 |
| MagentLess + Gemini 2.5 Pro | 12.25 | 49 | 2025-04-26 |
| MagentLess + o1 | 10.75 | 43 | 2025-03-29 |
| MagentLess + Llama-4-Maverick | 10.25 | 41 | 2025-04-26 |
| MagentLess + DeepSeek-R1 | 10.00 | 40 | 2025-03-29 |

Source: [multi-swe-bench/experiments dist/leaderboard-mini.json (400 tasks) & Paper Table 4](https://multi-swe-bench.github.io/).

- **Severe cross-language cliff (<26% aggregate frontier):** In Paper Table 4, `MopenHands + Claude 3.7 Sonnet` drops from `52.20%` on Python Verified to `21.88%` Java, `15.90%` Rust, `14.73%` C++, `8.59%` C, `7.48%` Go, `5.06%` JS, and `2.23%` TS. On the live balanced `Mini` board (400 tasks), open-weight `MopenHands + Qwen3-Coder-480B-A35B` leads at `25.75%` (103/400), ahead of `Claude 3.7 Sonnet` (`18.25%`) and `Gemini 2.5 Pro` (`18.00%`); uniform-scaffold `Flash` (300 tasks) likewise tops out at `25.33%` (`Qwen3-Coder-480B`), `25.00%` (`Claude 4 Sonnet`), and `23.67%` (`o3`).
- **Targeted language gains vs. stubborn ecosystems:** Recent single-language submissions on full `leaderboard.json` show sharp gains in C/C++/Java (`CodeArts Agent + CodeArts-GLM-5.1` reaches `53.91%` C and `47.29%` C++; `CodeArts-MiniMax-M2.5` reaches `43.75%` Java), yet Go (`12.62%`), Rust (`15.90%`), and JS (`17.13%`) remain deeply challenging.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

Multi-SWE-bench offers the largest expert-verified non-Python SWE testbed, but repository skew and fragmented leaderboard coverage bound naive comparisons.

- **Limitations & confounders:** First, several languages rely heavily on one mega-repo (Table 1: `cli/cli` contributes 397 Go tasks, `svelte` 272 JS tasks, `material-ui` 174 TS tasks), magnifying repo-specific build quirks. Second, aggregate `Mini` and `Flash` boards largely pause around July 2025 while newer 2026 submissions appear only on isolated language tabs. Third, compiled languages exhibit high sensitivity to build artifacts and scaffold adaptations.
- **Remaining gap & next coordinate:** Multi-SWE-bench pairs naturally with the broader 42-repo SWE-bench Multilingual suite, live multi-language tracking in SWE-bench-Live, and enterprise multi-language repos in SWE-bench Pro.
<!-- EVIDENCE:limitations:END -->
