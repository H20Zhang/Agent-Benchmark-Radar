# SWE-bench Verified: human-validated 500-task anchor and Bash Only standard

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-08-13` · [Original source](https://openai.com/index/introducing-swe-bench-verified/)<br>
> **Agentless + GPT-4o — % Resolved (Verified 500): 33.2%** (initial release best (doubling 16.0% on raw SWE-bench)); **Moatless Tools + GPT-4o — % Resolved (Verified 500): 30.2%** (initial release runner-up)<br>
> <sub>OpenAI launch report evaluating GPT-4o across five open-source scaffolds (Agentless, Moatless Tools, AutoCodeRover, Aider, SWE-Agent) on all 500 SWE-bench Verified tasks. <em>The launch study tested five scaffolds on GPT-4o alone; the live swebench.com default view now separates standardized Bash Only (mini-SWE-agent) runs from open custom-agent systems.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-bench-verified.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-bench-verified.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🏛️ Foundation · `2024-08-13` |
| **Core Focus** | Human-validated 500-instance subset of SWE-bench screened by 93 professional Python developers for unambiguous problem descriptions and fair unit tests, paired with containerized Docker evaluation and a standardized Bash Only (mini-SWE-agent) leaderboard. |
| **Evaluation Facets** | `Issue resolution and patching` · `Repo-scale engineering and features` · `Debugging and defect repair` · `Code and research workspaces` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://openai.com/index/introducing-swe-bench-verified/) · [💻 Code](https://github.com/SWE-bench/SWE-bench) · [📦 Data](https://huggingface.co/datasets/princeton-nlp/SWE-bench_Verified) · [🌐 Project](https://www.swebench.com/verified.html) · [🏆 Leaderboard](https://www.swebench.com/) · [📊 Results JSON](../data/results/swe-bench-verified.json) |
| **Related Benchmarks** | [SWE-bench](swe-bench.en.md) · [SWE-bench Multilingual](swe-bench-multilingual.en.md) · [SWE-Lancer](swe-lancer.en.md) · [SWE-bench-Live](swe-bench-live.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-bench-verified-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-bench-verified-light.svg" />
  <img alt="SWE-bench Verified primary-track score comparison chart (Bash Only % Resolved)" src="../assets/charts/swe-bench-verified-light.svg" width="100%" />
</picture>

<sub>Bash Only % Resolved · 24 recorded entries · 16 backbone models · Best recorded: 76.8% (mini-SWE-agent v2.0.0 + (high) / Claude Opus 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-bench-verified.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete OpenAI launch report (93-developer triple-annotation rubric, filtering statistics, and initial 5-scaffold chart) plus swebench.com/verified.html protocol docs, and verified official leaderboards.json; no experiment reproduction.

[OpenAI Release Report (2024-08-13)](https://openai.com/index/introducing-swe-bench-verified/) · [SWE-bench Verified Protocol](https://www.swebench.com/verified.html) · [Official Leaderboard (Bash Only v2.0.0)](https://www.swebench.com/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Jointly released by OpenAI's Preparedness team and the original Princeton SWE-bench authors, SWE-bench Verified is a **human-screened 500-instance gold subset** created to fix systematic false negatives in raw SWE-bench and now serves as the industry's flagship coding-agent anchor.

- **Triple human screening by 93 developers:** After onboarding 93 experienced Python engineers on 50 gold-labeled items, the team had three independent annotators score 1,699 sampled SWE-bench instances on 0–3 severity scales for issue underspecification and unfair `FAIL_TO_PASS` tests (such as `scikit-learn-14520` asserting an exact PR-discussed warning string absent from the issue). Conservative max-severity ensembling (discarding any sample flagged >=2 by even one annotator) filtered out **68.3%** of raw instances (38.3% underspecified, 61.1% overly specific tests), retaining as many >1-hour problems as possible to form 500 verified tasks (196 <15-min easy, 45 >1-hour hard).
- **Dockerized harness & Bash Only standardization:** Paired with containerized evaluation images and later the default `Bash Only` leaderboard on `swebench.com`—running every model inside identical minimal `mini-SWE-agent` loops without custom tools or multi-rollout rerankers—Verified separated raw model capability from scaffold engineering.
- **Genealogy & shift from predecessors:** Unlike raw SWE-bench (noisy false negatives) and SWE-bench Lite (easier heuristic subsampling), Verified raised solve rates within matched difficulty strata, becoming the canonical benchmark coordinate of 2024–2026.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Because SWE-bench Verified is cited across nearly every frontier model release, fair comparison requires enforcing three strict protocol boundaries:

- **Bash Only vs. Full Systems separation:** `Bash Only` confines every model to a single minimal bash ReAct loop (`Attempts = 1`) without custom AST tools or reranking, whereas `Verified Full Systems` permits multi-model ensembles (e.g., Atlassian Rovo Dev combining Claude 4 Sonnet and GPT-5), multi-attempt sampling, and custom scaffolds.
- **`mini-SWE-agent` v1.x vs. v2.x incompatibility:** `swebench.com/verified.html` explicitly warns that v1.x parsed actions from raw text at `temperature=0.0`, while v2.0.0 uses native tool calling without forcing temperature. Our primary table therefore restricts strictly to the 13 matched `Mini: 2.0.0` runs.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official swebench.com Bash Only track (mini-SWE-agent v2.0.0, single attempt across 500 verified instances); custom full-system submissions (up to 79.2%) and Aug 2024 launch baselines (33.2%) are analyzed separately.

| Model (mini-SWE-agent v2.0.0) | Bash Only % Resolved | Open Weights | Date |
|---|---|---|---|
| Claude 4.5 Opus (high) | 76.8 | No | 2026-02-17 |
| Gemini 3 Flash (high) | 75.8 | No | 2026-02-17 |
| MiniMax M2.5 (high) | 75.8 | Yes | 2026-02-17 |
| Claude 4.6 Opus | 75.6 | No | 2026-02-17 |
| GLM 5 (high) | 72.8 | Yes | 2026-02-17 |
| GPT-5.2 (high) | 72.8 | No | 2026-02-17 |
| GPT-5.2-Codex | 72.8 | No | 2026-02-19 |
| Claude 4.5 Sonnet (high) | 71.4 | No | 2026-02-17 |
| Kimi K2.5 (high) | 70.8 | Yes | 2026-02-17 |
| DeepSeek-V3.2 (high) | 70.0 | Yes | 2026-02-17 |
| Gemini 3 Pro | 69.6 | No | 2026-02-26 |
| Claude 4.5 Haiku (high) | 66.6 | No | 2026-02-17 |
| GPT-5-mini | 56.2 | No | 2026-02-17 |

Source: [swebench.com Verified / Bash Only track (leaderboards.json, Mini: 2.0.0, Attempts=1)](https://www.swebench.com/).

- **Rapid climb from 33.2% to 76.8% (Bash Only) and 79.2% (Full Systems):** At launch (Aug 2024), `GPT-4o` peaked at `33.2%` with `Agentless` (doubling `16.0%` on raw SWE-bench; `Moatless Tools 30.2%`, `AutoCodeRover 28.8%`, `Aider 28.4%`, `SWE-Agent 23.0%`). Under matched `mini-SWE-agent v2.0.0`, `Claude 4.5 Opus (high)` leads at `76.8%`, followed closely by `Gemini 3 Flash (high)` and open-weight `MiniMax M2.5 (high)` tied at `75.8%` and `Claude 4.6 Opus` at `75.6%`; open-weight `GLM 5` (`72.8%`), `Kimi K2.5` (`70.8%`), and `DeepSeek-V3.2` (`70.0%`) now sit within 1–7 points of proprietary leaders.
- **Approaching the 80% ceiling on Full Systems:** On the open Verified board, `Sonar Foundation Agent + Claude 4.5 Opus` and `live-SWE-agent + Claude 4.5 Opus (medium)` both reach `79.2%`, followed by `TRAE + Doubao-Seed-Code` (`78.8%`, multi-attempt) and `live-SWE-agent + Gemini 3 Pro Preview` (`77.4%`), showing modest scaffold headroom as the 500-task pool nears saturation.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

Scores of 75%–79% on SWE-bench Verified confirm high competence on well-specified small-to-medium Python patches, but do not imply enterprise-scale autonomous software engineering readiness.

- **Limitations & confounders:** First, conservative filtering skewed the 500 tasks toward shorter fixes: under 10% take >1 hour for human engineers, and SWE-bench Pro notes that 161 of 500 require only 1–2 line edits. Second, all 12 static Python repositories face severe pre-training contamination and repo-specific overfitting. Third, tasks exclude non-Python build ecosystems, visual UI defects, and interactive clarification.
- **Remaining gap & next coordinate:** Moving beyond Verified's ceiling points directly to multilingual issue resolution (SWE-bench Multilingual, Multi-SWE-bench), continuously refreshed contamination-free issues (SWE-bench-Live), and long-horizon enterprise repositories (SWE-bench Pro).
<!-- EVIDENCE:limitations:END -->
