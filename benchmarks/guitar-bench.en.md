# GUITAR-Bench: Benchmarking GUI Agents for Oracle-Free Traversal Testing with Synthesized Defects

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-26` · [Original source](https://arxiv.org/html/2611.35635v1)<br>
> **Claude Code (Opus 5.5) — Defect Recall (%): 72.6%** (leading commercial scaffold (94.7% Reach, 50.0% Far, 43.7% F1)); **Simple Harness (Opus 5.5) — Defect Recall (%): 42.1%** (leading controlled Simple Harness (25.0% Far, 17.4% F1)); **Simple Harness (DeepSeek-V4-Pro / V4.1-Flash) — Defect Recall (%): 27.4%** (tied top open models in Simple Harness (12.3% / 14.6% F1))<br>
> <sub>Table 1 / Tables A4 & A7, GUITAR-Bench 20 web apps and 95 verified defects under B=300 screenshot-only actions. <em>Claude Code vs. Simple Harness introduces a +30.5 pp scaffold delta on the same model; single-run SD is ~5 pp.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](guitar-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/guitar-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-11-26` |
| **Core Focus** | Oracle-free visual GUI traversal testing benchmark spanning 20 web apps (10 real open-source + 10 commercial mocks) and 95 differential-replay-verified defects distilled from 3,595 real bug fixes, where screenshot-only agents achieve 6.3%–42.1% Recall in a simple harness and 72.6% (43.7% F1) under Claude Code (Opus 5.5). |
| **Evaluation Facets** | `Web action execution` · `Environment state verification` · `Dynamic UI and safety robustness` · `Long-horizon UI planning` · `Web and live search` · `Multimodal and GUI` · `Execution success` · `Robustness and safety` · `Executable verification` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.35635v1) · [📊 Results JSON](../data/results/guitar-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/46db780e360390ef115ca2bfac4a39c282b1f25c) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [EgoUseBench](egousebench.en.md) · [A11yDetectBench](a11ydetectbench.en.md) · [WebArena](webarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/guitar-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/guitar-bench-light.svg" />
  <img alt="GUITAR-Bench primary-track score comparison chart (Defect Recall (%))" src="../assets/charts/guitar-bench-light.svg" width="100%" />
</picture>

<sub>Defect Recall (%) · 20 recorded entries · 7 backbone models · Best recorded: 72.6% (Claude Code (B=300) / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/guitar-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full primary paper and Appendices A–C (26 defect patterns distilled from 3,595 real bug-fix commits across 22 repos, differential-replay verification pipeline, 20 web apps and 95 doubly human-audited defects, Tables 1–4, and Appendix Tables A1–A8 covering 10 agent/harness runs, budget scaling, Precision/F1, and repair loop); v1 does not yet list a public repo URL. No experiment reproduction.

[arXiv:2611.35635v1](https://arxiv.org/html/2611.35635v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared with goal-directed navigation suites that supply explicit instructions and presume bug-free apps (WebArena, OSWorld, AndroidWorld)—or oracle-guided verification suites that specify what to test and expect (WebGen-Bench, GTArena)—GUITAR-Bench turns visual QA into **oracle-free GUI traversal testing**. An agent receives only a live web application and an action budget, and must plan its own exploration, invent behavioral oracles, trigger edge interactions, and report genuine defects.

- **95 differential-replay-verified defects synthesized from 3,595 real bug fixes:** The pipeline mines 3,595 GUI-visible bug-fix commits across 22 open-source repositories (React, Vue, Ember, Android; e.g., Grafana, Metabase, n8n, Excalidraw) into 26 app-agnostic defect patterns spanning five categories (display: CR 17, EL 22; interaction: ONR 19, UTR 31, NLE 6). Defects are contextually injected across **20 web applications** (10 real GitHub open-source apps totaling 163.1k LOC / 40 defects + 10 CUA-Gym-Hub commercial-product frontend mocks totaling 55.0k LOC / 55 defects; 4,261 injectable sites), admitted only when **differential replay** confirms the symptom appears exclusively on the defective instance, and doubly human-reviewed by six annotators (95/103 = 92% retained; 85% initial agreement). Of the 95 defects, 24% are Deep (≥3 interactions) and 14% of interaction defects are Far (8 defects whose symptom surfaces only on a later page).
- **Testing the judge agent & closing the repair loop:** Beyond Coverage, Reach, Recall, and Rec.|R., Table 3 feeds Claude Code (Opus 5.5)'s 69 detected defect reports back to a coding agent—repairing **67/69 (97.1%)**—confirming that verification discovery, not patch generation, is the limiting bottleneck.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All agents operate strictly through **visual screenshots and pixel-coordinate pointer/keyboard actions** (no DOM or accessibility tree) plus a `report(description, location)` tool under a main budget of $B = 300$ actions (scaling tested to 500). Free-form reports are matched against verified defect accounts by an LLM judge audited at **96.7% agreement** with 2-annotator consensus (Cohen's $\kappa = 0.93$, Table 4). Two harnesses separate backbone skill from scaffolding:

- **Controlled Simple Harness (7 models, Tables 1 & A4):** Lightweight ReAct harness with 3 recent screenshots, persistent notes, and visited-page list comparing Opus 5.5, DeepSeek-V4-Pro, DeepSeek-V4.1-Flash, Gemini 3.8 Flash, GLM-5.3-Flash, Qwen3.7-Plus, and Doubao-Seed-2.1-Turbo.
- **Commercial Claude Code Harness (3 models, Table A4):** Running Opus 5.5 inside Claude Code lifts Recall from **42.1%** to **72.6%** (+30.5 pp) while issuing fewer reports (237 vs. 383, raising Precision from 11.0% to 31.2%), demonstrating that agentic planning/memory scaffolding delivers twice the gain separating top models under the simple harness.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1, Table A4, and Table A7 (GUITAR-Bench 20 web apps / 95 verified GUI defects, pure screenshot + pixel coordinates, no DOM/a11y tree, oracle-free, budget B=300): reports UI Coverage (%), Reach (%), headline Recall (%), Far-symptom Recall (%), Precision (%), and F1 (%).

| System / Model | Cov. (%) | Reach (%) | Recall (%) | Far Recall (%) | Precision (%) | F1 (%) |
|---|---:|---:|---:|---:|---:|---:|
| Claude Code (Opus 5.5) | 80.0 | 94.7 | 72.6 | 50.0 | 31.2 | 43.7 |
| Claude Code (DeepSeek-V4.1-Flash) | 66.7 | 86.3 | 24.2 | 12.5 | 12.5 | 16.5 |
| Claude Code (GLM-5.3-Flash) | 68.9 | 86.3 | 23.2 | 25.0 | 4.3 | 7.3 |
| Simple Harness (Opus 5.5) | 68.6 | 83.2 | 42.1 | 25.0 | 11.0 | 17.4 |
| Simple Harness (DeepSeek-V4-Pro) | 65.1 | 82.1 | 27.4 | 12.5 | 7.9 | 12.3 |
| Simple Harness (DeepSeek-V4.1-Flash) | 59.8 | 78.9 | 27.4 | 12.5 | 10.0 | 14.6 |
| Simple Harness (Gemini 3.8 Flash) | 74.0 | 87.4 | 25.3 | 12.5 | 9.4 | 13.7 |
| Simple Harness (GLM-5.3-Flash) | 61.3 | 78.9 | 18.9 | 25.0 | 5.6 | 8.7 |
| Simple Harness (Qwen3.7-Plus) | 52.8 | 74.7 | 13.7 | 0.0 | 7.3 | 9.5 |
| Simple Harness (Doubao-Seed-2.1-Turbo) | 58.9 | 71.6 | 6.3 | 0.0 | 2.4 | 3.5 |

Source: [Table 1, Table A4 (all 10 model × harness runs), and Table A7 (Precision, Recall, F1)](https://arxiv.org/html/2611.35635v1); app-bootstrap 95% CIs appear in Table A5 and 4-run variance in Table A6.

- **Reaching UI states does not imply finding bugs; Far defects expose oracle failure:** Simple-harness agents reach **71.6%–87.4%** of defect sites yet detect only **6.3%–42.1%**, and even **Claude Code (Opus 5.5)** misses 27.4% despite 94.7% Reach (18 defects evade every agent). Cross-screen **Far defects** (8 items) hit every agent hardest: 50.0% for Claude Code, ≤25.0% in Simple Harness, and 0.0% for Qwen3.7-Plus and Doubao.
- **High false-positive noise & stateful trigger blindness:** Raw Precision stays low (**2.4%–31.2%**, best F1 **43.7%**); manual auditing of unmatched reports (Table A8) shows 55% of Claude Code's unmatched filings are real pre-existing app bugs whereas 80%–95% of simple-harness unmatched filings are false positives. Stateful preconditions (e.g., disabled Create button during search) achieve **0.0%** Recall across all simple-harness models (92% untriggered).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

GUITAR-Bench establishes a scalable, realistic benchmark for oracle-free visual GUI testing, bounded by its web-only scope, LLM-judge report matching, and single-run variance.

- **Limitations & confounders:** First, main Recall covers 95 injected defects (only 8 Far defects), while pre-existing bugs in real/mock apps make raw Precision a conservative lower bound requiring manual audits (Table A8). Second, free-form report matching depends on an LLM judge (96.7% audited agreement, κ=0.93) rather than deterministic check execution. Third, main results reflect single runs whereas 4-run repeats (Table A6) show ~4.9–5.2 pp run-to-run SD (GLM-5.3-Flash spans 18.9%–31.6%) and ±8–11 pp app-bootstrap CIs. Fourth, all 20 apps are web frontends (half AI-generated mocks), excluding native desktop/mobile apps, and v1 omits a public repository link.
- **Remaining gap & next control:** Releasing containerized apps and synthesis scripts publicly, expanding Far cross-state defects and native desktop/mobile targets, and reporting multi-run Precision/F1 alongside Recall are key next controls.
<!-- EVIDENCE:limitations:END -->
