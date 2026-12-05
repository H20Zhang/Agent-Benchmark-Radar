# CAP: Cross-Site Browser Agent Benchmark with Complex Actions and Perception

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-08-09` · [Original source](https://arxiv.org/html/2608.08392v1)<br>
> **Comet (Gemini 3.1 Pro) — Partial Completion (%): 48.0%** (highest Partial Completion and A/P sub-scores (6.0% strict SR)); **Browser-Use + DeepSeek-V4-Flash — Partial Completion (%): 25.0%** (best open-source Browser-Use agent (2.9% strict SR)); **Manus — Success Rate (%): 8.0%** (highest agent strict SR (23.0% Partial; Human 10.0% / 35.0%))<br>
> <sub>Table 2, CAP 198-task cross-site live-web split (GPT-4o verifiable agent-as-a-judge) comparing 5 commercial browser agents, 3 open-source Browser-Use agents, and a Human baseline. <em>Commercial browser products differ in harness and verbosity (Comet averages 104.36k tokens vs 3–8k) from 50-step Browser-Use runs, and strict conjunctive rubrics cap 1-hour human full success at 10.0%.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](cap.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/cap.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-08-09` |
| **Core Focus** | Scalable cross-site browser agent benchmark of 420 tasks (192 public, 228 private) across 108 real websites and 24 domains grounded in 58 complex UI action types and 50 visual perception types, scored via a verifiable agent-as-a-judge rubric tree (96% human agreement). |
| **Evaluation Facets** | `Web action execution` · `Visual grounding and element localization` · `Cross-app workflow` · `Long-horizon UI planning` · `Web and live search` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Executable verification` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.08392v1) · [💻 Code](https://github.com/WarriorXu0302/CAP-Bench) · [📦 Data](https://huggingface.co/datasets/Warrior0302/CAP-Bench) · [🌐 Project](https://warriorxu0302.github.io/CAP-Bench/) · [🏆 Leaderboard](https://warriorxu0302.github.io/CAP-Bench/leaderboard.html) · [📊 Results JSON](../data/results/cap.json) · [📚 Citations: 3](https://www.semanticscholar.org/paper/b125c45a36afd7126f279ecdc2ff08fb9cec8de2) |
| **Related Benchmarks** | [Odysseys](odysseys.en.md) · [OSWorld 2.0](osworld-2.en.md) · [MyPCBench](mypcbench.en.md) · [Online-Mind2Web](online-mind2web.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cap-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cap-light.svg" />
  <img alt="CAP primary-track score comparison chart (Partial Completion (%))" src="../assets/charts/cap-light.svg" width="100%" />
</picture>

<sub>Partial Completion (%) · 16 recorded entries · 4 backbone models · Best recorded: 48% (Comet / Gemini 3.1 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/cap.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper site-card decomposition-recomposition pipeline, 58-action/50-perception taxonomy, verifiable agent-as-a-judge rubric tree, Tables 1–2, and Appendices A/F/I (human & cross-judge validation); verified the GitHub repo, HuggingFace dataset, and leaderboard respond online. No experiment reproduction.

[arXiv:2608.08392v1](https://arxiv.org/html/2608.08392v1) · [Official code](https://github.com/WarriorXu0302/CAP-Bench) · [Official leaderboard](https://warriorxu0302.github.io/CAP-Bench/leaderboard.html)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

CAP pushes cross-site browser benchmarking beyond simple clicking, typing, and final-answer matching by explicitly annotating and scoring **complex UI execution operations (Complex-A)** alongside **challenging dynamic visual perception (Complex-P)** inside multi-site live-web workflows.

- **Site-card decomposition & recomposition (420 tasks / 108 live websites):** From 139 SimilarWeb high-traffic sites across 24 functional clusters, the authors retain 108 non-login, automation-accessible websites and ground a taxonomy in Ant Design covering **58 complex UI action types** (cascaders, dual range sliders, infinite scroll, table sorting/filtering, map drag/zoom, chart hover) and **50 visual perception types** (chart value/trend/extrema reading, calendar pricing markers, 3D map occlusion, panoramas, cross-image comparison). Each site is abstracted into a structured site card (92.3% overall human-audited accuracy on 36 sampled cards, Table F.1) and recomposed into **420 cross-site tasks** (192 public / 228 held-out private), averaging 3 sites (2–14), 7 complex actions, and 4 perception items per task.
- **Verifiable agent-as-a-judge rubric tree:** A whitelisted LLM code generator synthesizes a per-task Python script materializing a hierarchical rubric tree whose leaves bind directly to annotated execution and perception points. A judge agent actively verifies claims against source URLs, achieving **96% human agreement (κ = 0.84)** over 100 verdicts (Table I.1) and preserving identical system rankings across five judge backbones (GPT-4o, Claude-Opus-4.8, GLM, Qwen3-235B, DeepSeek-V4-Flash, Table I.2).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Table 2 evaluates three groups on a fixed 198-task CAP evaluation set, all graded by the same **GPT-4o** verifiable agent-as-a-judge rubric pipeline (reporting means and standard deviations; DeepSeek-V4-Flash omits SD/time/length):

- **Commercial browser products vs shared open-source harness:** Five commercial browser agents (Comet with Gemini 3.1 Pro, Fellou, Manus, Dia, Genspark) were evaluated via official default interfaces in November–December 2025. Three open-source baselines share the **Browser-Use 2** framework (50-step cap) across DeepSeek-V4-Flash, Claude-4.5-Sonnet, and GPT-5 to isolate backbone differences.
- **Human calibration & primary metric choice:** Twelve CS graduate students completed tasks under a one-hour time limit and the same judge. Because tasks span 2–14 sites and strict Success Rate requires every execution, perception, and formatting leaf to pass conjunctively, humans reach only 10.0% full success and 35.0% Partial Completion; Section 5 Finding 1 explicitly designates **Partial Completion** as the more informative primary comparison metric.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (198-task CAP evaluation split, GPT-4o verifiable agent-as-a-judge): reports Partial Completion, strict Success Rate, Complex-A, and Complex-P across 5 commercial browser agents (Nov–Dec 2025 defaults), 3 open-source Browser-Use 2 agents (50-step cap), and a 1-hour CS graduate Human baseline.

| System | Partial Completion (%) | Success Rate (%) | Complex-A (%) | Complex-P (%) |
|---|---|---|---|---|
| Comet (Gemini 3.1 Pro) | 48.0 | 6.0 | 67.0 | 58.0 |
| Human (1h limit) | 35.0 | 10.0 | 35.0 | 34.0 |
| Browser-Use + DeepSeek-V4-Flash | 25.0 | 2.9 | 33.7 | 34.2 |
| Fellou | 24.0 | 7.0 | 28.0 | 25.0 |
| Manus | 23.0 | 8.0 | 33.0 | 29.0 |
| Browser-Use + Claude-4.5-Sonnet | 21.0 | 5.0 | 32.0 | 32.0 |
| Dia | 19.0 | 4.0 | 28.0 | 23.0 |
| Genspark | 16.0 | 5.0 | 30.0 | 28.0 |
| Browser-Use + GPT-5 | 15.0 | 2.0 | 29.0 | 23.0 |

Source: [Table 2 (Main Results on CAP)](https://arxiv.org/html/2608.08392v1); private-split submissions are tracked on the [CAP Leaderboard](https://warriorxu0302.github.io/CAP-Bench/leaderboard.html).

- **Low strict completion & consolidation gap:** Every agent remains at or below 8.0% strict Success Rate (Manus 8.0%, Fellou 7.0%, Comet 6.0%). **Comet (Gemini 3.1 Pro)** stands out on Partial Completion (**48.0%**), Complex-A (67.0%), and Complex-P (58.0%)—surpassing the 1-hour human baseline (35.0%)—but produces an order-of-magnitude longer output (**104.36k tokens** vs 3–8k) and still misses individual conjunctive leaves (6.0% strict SR). Within the shared Browser-Use 2 harness, open-weight DeepSeek-V4-Flash (25.0%) edges out Claude-4.5-Sonnet (21.0%) and GPT-5 (15.0%).
- **Perception trails execution across systems:** All five commercial agents plus Browser-Use + GPT-5 score lower on `Complex-P` than `Complex-A` (e.g., Comet 58.0% vs 67.0%, GPT-5 23.0% vs 29.0%, Dia 23.0% vs 28.0%), pinpointing visual interpretation of dynamically rendered charts, maps, and complex UI states as the tighter bottleneck.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

CAP provides fine-grained diagnostic separation between complex UI actions and visual perception on real websites, subject to several structural caveats.

- **Limitations & confounders:** First, the 1-hour human baseline reaches only 10.0% strict Success Rate (35.0% Partial Completion), indicating that strict conjunctive multi-site rubrics penalize single omitted details heavily and compress full-success headroom. Second, commercial systems reflect late-2025 black-box snapshots with undisclosed backbones (aside from Comet's Gemini 3.1 Pro) and starkly unequal output budgets (104k vs 3–8k tokens) relative to 50-step Browser-Use runs. Third, automated site-card annotation has residual noise (88.7% audited accuracy on action items, Table F.1), and live-web evaluation remains vulnerable to site drift across time windows.
- **Remaining gap & next control:** Refreshing the private-split leaderboard with 2026 frontier models under matched token/step limits, separating minor formatting leaves from core execution/perception errors, and logging archived page snapshots will sharpen longitudinal comparability.
<!-- EVIDENCE:limitations:END -->
