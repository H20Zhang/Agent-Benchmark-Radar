# SWE-bench-Live: RepoLaunch continuously updated contamination-free SWE benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-05-29` · [Original source](https://arxiv.org/html/2505.23419v2)<br>
> **OpenHands + Claude 3.7 Sonnet — Full (1,319) % Resolved: 19.25%** (Table 4 Full best); **OpenHands / SWE-agent + Claude 3.7 Sonnet — Lite (300) % Resolved: 17.67%** (Table 3 Lite tied best)<br>
> <sub>Tables 3–4 on the initial May 2025 Full (1,319 tasks across 93 Python repos) and Lite (300 tasks) splits across OpenHands, SWE-agent, and Agentless with 4 frontier models (T=0.0). <em>The live leaderboard evolves with monthly refreshes and newer custom agents (reaching 71.00% in Oct 2026); note submission dates and official verification flags when comparing.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-bench-live.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-bench-live.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2025-05-29` |
| **Core Focus** | Continuously updated, contamination-resistant repository issue-resolution benchmark powered by RepoLaunch—an automated agentic pipeline that builds instance-level Docker test environments—expanding from 1,319 post-2024 Python tasks (93 repos) to rolling Lite/Verified, 6 non-Python languages, and Windows. |
| **Evaluation Facets** | `Issue resolution and patching` · `Repo-scale engineering and features` · `Debugging and defect repair` · `Multi-language engineering` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2505.23419) · [💻 Code](https://github.com/microsoft/SWE-bench-Live) · [📦 Data](https://huggingface.co/datasets/SWE-bench-Live/SWE-bench-Live) · [🏆 Leaderboard](https://swe-bench-live.github.io/) · [📊 Results JSON](../data/results/swe-bench-live.json) · [📚 Citations: 115](https://www.semanticscholar.org/paper/ad6482acfc6678be76068a5476bf096b73c8bcb6) |
| **Related Benchmarks** | [SWE-bench Multilingual](swe-bench-multilingual.en.md) · [Multi-SWE-bench](multi-swe-bench.en.md) · [PatchBench](patchbench.en.md) · [SWE-bench Pro](swe-bench-pro.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-live-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-live-light.svg" />
  <img alt="SWE-bench-Live primary-track score comparison chart (Lite % Resolved)" src="../assets/charts/swe-bench-live-light.svg" width="100%" />
</picture>

<sub>Lite % Resolved · 17 recorded entries · 11 backbone models · Best recorded: 71% (TianxiCode / DeepSeek-V4.1-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-bench-live.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full v2 paper (RepoLaunch automated Docker setup pipeline, 93-repo statistics, Tables 1–6, and Appendix F limitations) and verified the official GitHub repo and live reports-0605.jsonl (163 entries); no experiment reproduction.

[arXiv:2505.23419v2](https://arxiv.org/html/2505.23419v2) · [Official code](https://github.com/microsoft/SWE-bench-Live) · [Official Live Leaderboard](https://swe-bench-live.github.io/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Created by Microsoft Research and Shanghai AI Laboratory (NeurIPS), SWE-bench-Live tackles the twin structural bottlenecks of static SWE suites—**temporal contamination** and **manual Docker setup cost** (200+ hours in prior suites)—by introducing `RepoLaunch`, an agentic pipeline that automatically builds verified execution containers for freshly minted GitHub issues every month.

- **Automated snapshot setup via RepoLaunch:** To handle commit-level dependency drift, `RepoLaunch` inspects repository CI/CD workflows and READMEs, iteratively installs dependencies inside Docker until tests execute cleanly, and validates reproducible `FAIL_TO_PASS` and `PASS_TO_PASS` transitions across repeated runs—producing self-contained `image_key`, `test_cmds`, and `log_parser` metadata.
- **93-repo diversity & MultiLang/Windows expansion:** Launching in May 2025 with **1,319 post-2024 Python tasks across 93 repositories** (7.7x SWE-bench's 12 repos) and a 300-task `Lite` split, the project continuously refreshes monthly and has expanded into `Verified` (500 tasks), 6 non-Python languages (C/C++, C#, Java, TS/JS, Go, Rust), and native **Windows** tasks.
- **Genealogy & shift from predecessors:** Extending LiveCodeBench's live-stream philosophy to full Dockerized repositories, Table 5 directly quantified repo-familiarity bias: even on fresh issues, agents solved `22.96%` on legacy SWE-bench repos versus `18.89%` on unseen repos.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Interpreting SWE-bench-Live requires keeping launch controls distinct from rolling leaderboard submissions:

- **Controlled paper setup (Tables 3–4):** The paper pinned `OpenHands` (60 iterations, T=0), `SWE-agent` (100 LLM calls, T=0), and single-rollout `Agentless` (without regression reranking) across four backbones (GPT-4o, GPT-4.1, Claude 3.7 Sonnet, DeepSeek-V3), tracking Resolved %, Apply %, and File Localization %.
- **Rolling-window & verification caveats on the live board:** Live `reports-0605.jsonl` spans May 2025 through Dec 2026 with evolving monthly task pools, varying verification flags (`verified=true` vs. unverified), occasional partial runs (e.g., 267/300, excluded from our primary table for denominator parity), and custom harnesses alongside standard `SWE-agent`.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official swe-bench-live.github.io live Python Lite leaderboard (exact 300-task denominator, excluding partial 267-task runs) with verification flags and submission dates; Paper Tables 3–4 launch baselines and MultiLang/Windows splits are analyzed in prose.

| System / Model | Lite % Resolved | Resolved (/300) | Verified | Date |
|---|---|---|---|---|
| TianxiCode + DeepSeek-V4.1-Flash | 71.00 | 213 | — | 2026-10-08 |
| Slingshot-v3.4.0 + GPT-5.6-Sol | 70.33 | 211 | — | 2026-09-26 |
| AMI Agent + Claude 4.6 Opus | 63.00 | 189 | — | 2026-06-23 |
| agav-agent + GPT-5.5 (Medium) | 62.00 | 186 | Yes | 2026-09-03 |
| Slingshot-v3.3.0 + GPT-5.6-Sol | 44.67 | 134 | Yes | 2026-08-31 |
| SWE-agent + Claude 4.5 Sonnet | 36.00 | 108 | — | 2025-12-01 |
| AiWork.Code + Claude 4.8 Opus (xhigh) | 34.00 | 102 | Yes | 2026-09-09 |
| OpenHands + Qwen3-Coder-480B-A35B | 24.67 | 74 | — | 2025-07-25 |
| SWE-agent + GPT-5 (Medium) | 24.33 | 73 | — | 2025-11-01 |
| SWE-agent + Claude 3.7 Sonnet | 17.67 | 53 | — | 2025-05-01 |
| SWE-agent + GPT-4.1 | 16.33 | 49 | — | 2025-05-01 |

Source: [swe-bench-live.github.io/reports-0605.jsonl (Python Lite, n=300) & Paper Tables 3–4](https://swe-bench-live.github.io/).

- **Sharp launch drop (17%–19%) followed by 2026 climb to 62%–71%:** At May 2025 launch (Tables 3–4), `Claude 3.7 Sonnet` dropped to `17.67%` on Lite (`19.25%` on Full 1,319), `SWE-agent + GPT-4.1` hit `16.33%` (`18.57%` Full), and `GPT-4o` sank to `9.10%` Full—dramatically below static Verified scores. By Oct 2026, Python `Lite` reached `71.00%` (`TianxiCode + DeepSeek-V4.1-Flash`, 213/300) and `70.33%` (`Slingshot-v3.4.0 + GPT-5.6-Sol`, 211/300), with officially verified runs led by `agav-agent + GPT-5.5 (Medium)` at `62.00%` (186/300).
- **MultiLang & Windows remain hard frontiers:** Across expanded splits in `reports-0605.jsonl`, Go (`74.64%`), Java (`68.12%`), and TS/JS (`68.04%`) advance quickly, whereas Rust (`50.88%`), C# (`44.87%`), C/C++ (`43.75%`), and native **Windows** (`30.00%` for `Win-agent + Claude 4.5 Sonnet`; `26.67%` for `GPT-5.5`) remain far from solved.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

SWE-bench-Live breaks static benchmark staleness via automated curation, yet rolling automation introduces distinct methodological tradeoffs.

- **Limitations & confounders:** First, automated `RepoLaunch` verifies executability and stability but does not replicate triple-human ambiguity screening on raw Lite/Full sets (the 500-task Live Verified board currently holds only two entries). Second, rolling monthly task refreshes weaken exact cross-date comparability unless submissions are sliced over strictly overlapping date windows. Third, Appendix F notes single-seed execution limits variance quantification.
- **Remaining gap & next coordinate:** Complementing fresh public OSS issues with long-horizon, proprietary multi-file enterprise tasks leads directly to SWE-bench Pro.
<!-- EVIDENCE:limitations:END -->
