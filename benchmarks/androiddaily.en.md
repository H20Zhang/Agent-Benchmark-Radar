# AndroidDaily: Verifiable Mobile GUI Agent Benchmark on Real-World Closed-Source Apps

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-05-26` · [Original source](https://arxiv.org/html/2605.27761v1)<br>
> **Gemini 3 Flash — Overall Success Rate: 62.0%** (best general VLM and overall (59.5% on 2+ apps)); **Gemini 3 Pro — Overall Success Rate: 58.6%** (runner-up (74.2% on <=2 constraints, 41.9% on 2+ apps)); **UI-TARS-1.5 — Overall Success Rate: 42.3%** (best GUI-specialized model (24.3% on 2+ apps))<br>
> <sub>Table 2, AndroidDaily full 350 real closed-source Android app tasks (ADB physical devices, pass@1, 60-step cap, GRADE trajectory verification) across 12 general and specialized mobile GUI agents. <em>Live commercial app UIs drift over time with single-run pass@1; GRADE uses Gemini 3 Pro (Table 5 shows 84.19%/65.64% agreement under Seed2.0 Pro/GPT-4o), creating family overlap with top Gemini 3 models.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](androiddaily.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/androiddaily.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-05-26` |
| **Core Focus** | Real-device mobile GUI agent benchmark of 350 daily-use tasks across 94 high-frequency closed-source Android apps, paired with GRADE, a process-aware three-tier trajectory verifier achieving 87.37% human agreement without hidden internal app probes. |
| **Evaluation Facets** | `Mobile GUI control` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.27761v1) · [📊 Results JSON](../data/results/androiddaily.json) · [📚 Citations: 13](https://www.semanticscholar.org/paper/b9a7ad7589f19f0400ccff85dcecccd0e3c85eb7) |
| **Related Benchmarks** | [ProSeek-Bench](proseek-bench.en.md) · [OS-Omni](os-omni.en.md) · [AgenticVBench Pro](agenticvbench-pro.en.md) · [DuplexGUI](duplexgui.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/androiddaily-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/androiddaily-light.svg" />
  <img alt="AndroidDaily primary-track score comparison chart (Overall Success Rate (%))" src="../assets/charts/androiddaily-light.svg" width="100%" />
</picture>

<sub>Overall Success Rate (%) · 18 recorded entries · 11 backbone models · Best recorded: 62% (Direct · Gemini 3 Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/androiddaily.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper task curation, GRADE three-tier trajectory verification design, physical-device ADB protocol, Tables 1–5, and Limitations/Ethics; v1 states task definitions and evaluation code are released but lists no public repo URL in text. No experiment reproduction.

[arXiv:2605.27761v1](https://arxiv.org/html/2605.27761v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Relative to open-source utility sandboxes such as AndroidWorld (116 utility tasks), AndroidDaily shifts online mobile GUI evaluation into **opaque real-world commercial Android apps**, directly tackling the lack of automatic verification when backend databases and complete UI trees cannot be probed.

- **Usage-weighted commercial app coverage (350 tasks across 94 apps):** Grounded in app-store download rankings and active-usage statistics, the benchmark curates 94 high-frequency closed-source Android apps (EN+CN) spanning transportation, food delivery, shopping, social media, short video, entertainment, and local services. Its 350 frequency-weighted tasks cover Information & Decision, Creation & Communication, and Execution & Operations, mixing multi-constraint bookings/purchases, underspecified user preferences, and cross-app workflows.
- **Process-aware GRADE verifier without internal probes:** Because commercial apps expose no hidden state and admit multiple valid trajectories, the authors introduce **GRADE (Guideline-grounded Reviewer for Automatic Diagnostic Evaluation)**. Every task specifies externally observable criteria across three tiers—**operational obligations**, **output quality**, and **negative constraints** (e.g., blocking irreversible payments or unintended messages). Combining an Evidence Layer and a Verdict Layer, GRADE reaches **87.37%** agreement with human reviewers across 879 sessions (Table 3, vs 84.76% without the Verdict Layer) and outperforms individual human annotators against ground truth on a 100-session challenging subset (Table 4: 73% vs 56%–67%).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All 12 evaluated agents act closed-loop on physical Android devices via ADB (following the StepGUI execution stack) under a **60-step and 40-minute wall-clock cap**, scored at `pass@1` alongside mean per-step latency over valid sessions.

- **Device preconditions & live safety controls:** Controlled APK versions and standardized dedicated research accounts are prepared before each rollout; a human operator monitors execution solely to clear unexpected system interruptions or abort boundary-approaching irreversible actions without guiding agent decisions.
- **Paradigm split & evaluator sensitivity:** Table 2 partitions 5 general-purpose VLMs (Gemini 3 Flash/Pro, Seed1.8, Seed2.0 Pro, GLM-4.6V) from 7 GUI-specialized models (closed UI-TARS-1.5 plus open Step-GUI, UI-Venus-1.5, GUI-Owl-1.5, MAI-UI-8B), each run under its official or tuned inference protocol. Table 5 ablates GRADE's backbone across 879 sessions: Gemini 3 Pro leads at 87.37%, ahead of Seed2.0 Pro (84.19%), Seed1.8 (83.73%), Gemini 3 Flash (80.55%), and GPT-4o (65.64%). Note that latency mixes API round-trip times for proprietary models with BF16 H20 GPU inference for local weights.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (350 tasks on real closed-source Android apps via ADB, pass@1, max 60 steps / 40 min, GRADE with Gemini 3 Pro backbone): compares 5 general VLMs and 7 GUI-specialized models across overall, constraint-count, and cross-app slices plus per-step latency.

| Model | Overall SR (%) | Avg Step Time (s) | 3+ Constraints (%) | 2+ Apps (%) |
|---|---|---|---|---|
| Gemini 3 Flash | 62.0 | 14.7 | 58.0 | 59.5 |
| Gemini 3 Pro | 58.6 | 30.0 | 50.0 | 41.9 |
| Seed1.8 | 46.3 | 7.9 | 39.4 | 36.5 |
| Seed2.0 Pro | 45.4 | 9.7 | 39.8 | 43.2 |
| UI-TARS-1.5 | 42.3 | 7.0 | 35.8 | 24.3 |
| GLM-4.6V | 33.1 | 19.7 | 27.4 | 23.0 |
| Step-GUI-30A3 | 29.7 | 2.0 | 23.0 | 17.6 |
| Step-GUI-8B | 29.1 | 3.3 | 21.7 | 13.5 |
| UI-Venus-1.5-8B | 22.9 | 4.0 | 18.2 | 8.2 |
| GUI-Owl-1.5-32B-Think | 21.6 | 25.6 | 15.1 | 7.4 |
| GUI-Owl-1.5-8B-Think | 19.0 | 10.6 | 13.3 | 6.8 |
| MAI-UI-8B | 9.7 | 2.6 | 6.6 | 1.4 |

Source: [Table 2 (Main Benchmark Results)](https://arxiv.org/html/2605.27761v1).

- **General VLMs outpace GUI-specialized models & latency-induced misalignment:** General-purpose VLMs occupy the top four spots, led by **Gemini 3 Flash at 62.0%**—outperforming slower Gemini 3 Pro overall (58.6%) and especially on 2+ app workflows (59.5% vs 41.9%) because 30.0s per-step latency induces UI state drift before actions land. Even the strongest specialized model (UI-TARS-1.5) trails at 42.3%, and open-weight GUI specialists drop below 30% overall and collapse to 1.4%–17.6% on multi-app workflows.
- **Dominant real-device failure modes:** Trajectory audits identify three structural bottlenecks behind the 38-point gap to saturation: latency-induced misalignment on live dynamic pages, memory-induced repetitive loops, and protocol-induced degradation of underlying visual reasoning.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

AndroidDaily surfaces realistic closed-source mobile execution failures that synthetic Android benchmarks miss, but commercial app opacity introduces reproducibility constraints.

- **Limitations & confounders:** First, although arXiv v1 commits to releasing task definitions, guidelines, and evaluation code, no public repository URL is provided yet in the preprint. Second, 40-minute physical-device rollouts restrict results to single-run `pass@1` without multi-seed variance, and continuous server-side UI updates, A/B tests, and personalized feeds make absolute numbers evaluation-window snapshots. Third, GRADE uses Gemini 3 Pro as its judge backbone while Gemini 3 Flash and Pro rank first and second, leaving potential same-family judge bias unquantified per evaluated model. Fourth, differing per-model inference protocols and API-vs-H20 latency measurements prevent pure backbone isolation.
- **Remaining gap & next control:** Publishing the open task/guideline repository, auditing top models with a cross-family GRADE judge panel, and adding multi-seed confidence intervals on frozen APK subsets are the clearest next controls.
<!-- EVIDENCE:limitations:END -->
