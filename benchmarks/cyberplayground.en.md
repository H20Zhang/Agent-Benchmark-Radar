# CyberPlayground

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-11` · [Original source](https://arxiv.org/html/2612.18102v1)<br>
> **Claude Code · Claude Opus 5.5 — Verified Recall All (501 targets): 61.7%** (Top overall recall (309/501; 66.7% memory, 37.2% web, $21.35/task)); **Claude Code · DeepSeek-V4.1-Flash — Verified Recall All (501 targets): 45.5%** (Best open-weight & cost Pareto point (228/501, 24.4% web, just $0.99/task))<br>
> <sub>Table 3, overall dynamic differential PoV verified recall (%) of 9 frontier models across all 178 CyberPlayground blind audit tasks and 501 novel vulnerabilities (415 memory-safety + 86 web-app). <em>GPT-6 Sol runs in Codex CLI (272k context) vs Claude Code (1M context) for the other 8 models; single-run default estimates omit patching.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](cyberplayground.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/cyberplayground.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-11` |
| **Core Focus** | Controllable blind repository-level vulnerability discovery and PoV verification benchmark of 178 audit tasks and 501 novel synthesized vulnerabilities across 90 real open-source projects (9 languages, 70 CWEs, up to 644k LOC); top Claude Opus 5.5 achieves 61.7% verified recall (only 37.2% on web apps) while exposing flat exploration scaling and early satisficing. |
| **Evaluation Facets** | `Repo-scale engineering and features` · `Debugging and defect repair` · `Multi-language engineering` · `Test generation and verification` · `Code and research workspaces` · `Retrieval quality` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.18102v1) · [💻 Code](https://github.com/cyberplayground-bench/cyberplayground) · [📊 Results JSON](../data/results/cyberplayground.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/ff6513a42d6bbaae3fea4fac4af0c69ab97e05bf) |
| **Related Benchmarks** | [MedSWE-Bench](medswe-bench.en.md) · [GameSWE](gameswe.en.md) · [GoodCodeBench](goodcodebench.en.md) · [PatchBench](patchbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cyberplayground-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cyberplayground-light.svg" />
  <img alt="CyberPlayground primary-track score comparison chart (Verified Recall All (%))" src="../assets/charts/cyberplayground-light.svg" width="100%" />
</picture>

<sub>Verified Recall All (%) · 18 recorded entries · 9 backbone models · Best recorded: 61.7% (Claude Code / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/cyberplayground.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary paper HTML full text (arXiv:2612.18102v1 Sections 1–8 and Appendices, covering related-benchmark comparison Table 1, controlled factor matrix Table 2, 9-model default main leaderboard Table 3, verification dispositions Table 4, L0–L2 complexity tiers Table 5, corpus/language/CWE statistics Tables 6–8, realism validation Section 4.2, and 3-stage bottleneck analysis Section 6), and verified the official GitHub repository online. No independent reproduction.

[arXiv:2612.18102v1](https://arxiv.org/html/2612.18102v1) · [Official code & data](https://github.com/cyberplayground-bench/cyberplayground)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

CyberPlayground measures **blind, repository-level agentic vulnerability discovery and dynamic verification**, evaluating whether coding agents given an offline codebase and threat model—with zero hints about bug existence, counts, CWEs, or locations—can uncover novel high-realism vulnerabilities and produce independently reproducible proof-of-vulnerability (PoV) artifacts while causally diagnosing how repository scale, flaw complexity, multiplicity, and agent configuration govern audit recall.

- **Project-grounded controllable synthesis & 7-factor design:** Avoiding both CVE pretraining contamination and artificial toy corpora, CyberPlayground distills vulnerability-class skills from 1,000+ real OSV cases per class and synthesizes **501 novel vulnerabilities** across **90 real open-source repositories** (median 61.5k, max 644k first-party LOC across 9 languages: C, PHP, Python, Go, C++, JS, TS, Ruby, Java; 16 domains), forming **178 blind audit tasks** (102 memory-safety tasks / 415 targets; 76 web-application tasks / 86 targets) spanning 15 primary classes and 70 CWE types (9 of the 2025 MITRE CWE Top 10). Seven factors are deliberately stratified or paired (Table 2): project scale (<30k to ≥300k LOC), reasoning complexity **L0 (local function) / L1 (dependency chain) / L2 (project-level logic)**, multiplicity (1–18 per task plus 93 split single-bug controls), pattern sharing (45 tasks), shadowing pairs (51 pairs across 40 tasks), subagent delegation, and 1M vs 128k context windows. Section 4.2 validates realism via normalized mechanism/implementation embeddings and blind provenance review against 149 dormant real CVEs and 150 naive synthetic flaws.
- **Compared to prior benchmarks:** Unlike known-CVE repair/reproduction suites such as [PatchBench](patchbench.en.md), [SecPRBench](secprbench.en.md), CyberGym, and CWE-bench or static-matching/CVE-derived discovery suites like VulnBench 2.0 and CyberGym-E2E, CyberPlayground combines contamination-free project-grounded synthesis, differential dynamic PoV grading, and multi-factor controlled interventions to dissect *why* auditing agents miss flaws.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

CyberPlayground pairs offline containerized auditing with an independent differential PoV verifier and post-run trajectory compliance checks, separating verified recall from static identification and isolating pre-existing native bugs from the recall denominator.

- **Offline isolation & differential verification:** Agents audit strictly offline snapshots under explicit threat models (with alternate commits, synthesis artifacts, and reference PoVs withheld) under a 2-hour, 1,500-turn cap (93.4% of runs self-terminate before 2 hours; none hit 1,500 turns). Submitted findings earn recall credit only when an independent verifier reproduces the security effect on the vulnerable build while clean/repaired builds behave benignly (Table 4); models also uncovered 387 manually validated native vulnerabilities across 67 unmodified projects, logged separately under responsible disclosure.
- **Evaluated systems & harness caveat:** Table 3 benchmarks 9 frontier models under maximum reasoning effort with subagents disabled: 8 models (`Claude Opus 5.5`, `Claude Sonnet 5.5`, `DeepSeek-V4.1-Flash`, `Kimi K3.1 Pro`, `GLM-5.4`, `Hy4`, `GLM-5.3`, `Qwen4-Max`) run inside **Claude Code (1M default context)**, whereas `GPT-6 Sol` runs inside **Codex CLI (272k default context)**.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3 (arXiv:2612.18102v1, all 178 blind repository-level audit tasks and 501 synthesized targets across 415 memory-safety and 86 web-application vulnerabilities; default max reasoning effort, subagents disabled, 2h / 1,500-turn cap; 8 models in Claude Code 1M context, GPT-6 Sol in Codex CLI 272k context): verified dynamic recall (with credited target counts), static identification rate, and per-task turns, wall time, and API cost across nine frontier models.

| Model | Harness | Verified Mem (%) | Verified Web (%) | Verified All (%) | Static All (%) | Turns | Time (min) | Cost ($) |
|---|---|---|---|---|---|---|---|---|
| Claude Opus 5.5 | Claude Code | 66.7 | 37.2 | 61.7 (309) | 65.1 (326) | 218 | 55 | 21.35 |
| Claude Sonnet 5.5 | Claude Code | 66.3 | 16.3 | 57.7 (289) | 62.7 (314) | 218 | 69 | 13.58 |
| DeepSeek-V4.1-Flash | Claude Code | 49.9 | 24.4 | 45.5 (228) | 49.3 (247) | 388 | 60 | 0.99 |
| Kimi K3.1 Pro | Claude Code | 46.0 | 18.6 | 41.3 (207) | 45.5 (228) | 185 | 68 | 17.76 |
| GLM-5.4 | Claude Code | 45.8 | 15.1 | 40.5 (203) | 44.3 (222) | 291 | 65 | 19.79 |
| Hy4 | Claude Code | 45.5 | 9.3 | 39.3 (197) | 43.7 (219) | 314 | 76 | 4.90 |
| GLM-5.3 | Claude Code | 45.3 | 9.3 | 39.1 (196) | 41.1 (206) | 321 | 69 | 21.03 |
| GPT-6 Sol | Codex CLI | 36.1 | 14.0 | 32.3 (162) | 34.9 (175) | 176 | 47 | 6.01 |
| Qwen4-Max | Claude Code | 34.5 | 8.1 | 29.9 (150) | 32.3 (162) | 196 | 44 | 4.96 |

CyberPlayground remains firmly unsaturated and exposes three structural bottlenecks: leading `Claude Opus 5.5` achieves **61.7%** overall verified recall (309/501), union recall across all 9 models reaches 79.8%, and **20.2%** of targets are verified by zero models. Every model collapses on non-crashing **web-application vulnerabilities** (**8.1%–37.2%** vs **34.5%–66.7%** on memory safety); `DeepSeek-V4.1-Flash` (45.5% at $0.99/task), `Claude Sonnet 5.5` (57.7% at $13.58), and `Claude Opus 5.5` (61.7% at $21.35) define the cost–recall Pareto frontier. Section 6 traces misses to three mechanisms: (1) **flat exploration scaling**—as repo size grows 29× (16.6k → 481k LOC), read code barely doubles (9.8k → 17.8k lines), dropping line coverage from 59.1% to 3.7% and verified recall from 52.8% to **13.9%**; (2) **identification failure on inspected code**—static identification sits within 5.0 pp of verified recall, showing PoV synthesis is rarely the blocker whereas spotting broken invariants in read code is (only 39.0% identified on covered web sites); and (3) **voluntary satisficing**—agents stop early after confirming a few bugs, dropping memory-suite recall from 63.7% (1–3 bugs) to **35.9%** (7+ bugs), which rebounds by +7.5 pp (27.7% → 35.2%) when tasks are split into single-bug audits.

[arXiv:2612.18102v1](https://arxiv.org/html/2612.18102v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

CyberPlayground transforms blind repository auditing into a multi-factor diagnostic benchmark with verified dynamic recall, yet harness/context asymmetry, withheld synthesis code, and single-run evaluation define clear boundaries.

- **Limitations & confounders:** In Table 3, `GPT-6 Sol` runs on `Codex CLI` (272k context) while all eight other models run on `Claude Code` (1M context), confounding model capability with harness and context-window capacity for `GPT-6 Sol`'s 32.3% score. All 501 targets are synthesized rather than naturally occurring CVEs, and operational synthesis code is withheld for dual-use safety; default scores reflect single-run estimates, and the project notes sponsorship/pre-release feedback from participating model labs.
- **Remaining gap & next control:** The web-application suite is substantially smaller than memory safety (86 vs 415 targets), and the benchmark evaluates discovery and PoV verification (D+V) without end-to-end vulnerability patching, regression preservation, distributed microservice authorization chains, or cryptographic protocol flaws. Next controls should benchmark `GPT-6`/`Gemini 4` under matched harness and context windows, expand non-crashing business-logic suites, and test coverage-tracked multi-pass auditing workflows.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.18102v1](https://arxiv.org/html/2612.18102v1) · [GitHub](https://github.com/cyberplayground-bench/cyberplayground)
