# GoldiBench: Separating Software Operation from Quantitative Effect Judgement in Professional Editing

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-23` · [Original source](https://arxiv.org/html/2611.31590v1)<br>
> **GPT-6.1 Sol — GUI L2 Pass Rate (%): 32.7%** (leads both GUI L2/L3 (32.7%/17.8%) and Program L2/L3 (19.0%/13.4%)); **Claude Opus 5.5 — GUI L2 Pass Rate (%): 13.7%** (reaches 98.8% GUI L1 yet drops to 13.7% L2 and 8.6% L3); **GLM-5.3-Flash — GUI L2 Pass Rate (%): 4.7%** (top open-weight model on GUI L2 (60.1% GUI L1, 1.6% L3))<br>
> <sub>Table 2, GoldiBench 5-app equal-weighted mean (25 models on 100-step GUI channel and 14 models on 500-task Program channel, closeness>=0.75 & ΔE<=4). <em>Opus 5.5 and GPT-6.1 use different GUI harnesses, and GUI darktable (53) / Inkscape (73) cover replayable subsets rather than all 100 tasks.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](goldibench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/goldibench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-11-23` |
| **Core Focus** | Professional editing benchmark of 500 tasks across darktable, RawTherapee, GIMP, Inkscape, and Blender (+160 real PlayRaw edits) across both GUI and Program channels with judge-free re-rendered CIEDE2000/closeness scoring, separating operation (99–100% L1) from quantitative effect judgement (best 32.7% GUI L2 / 19.0% Program L2). |
| **Evaluation Facets** | `Desktop OS control` · `Environment state verification` · `Long-horizon UI planning` · `Code and research workspaces` · `Multimodal and GUI` · `Execution success` · `Trajectory quality` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.31590v1) · [💻 Code](https://github.com/uservan/GoldiBench) · [📦 Data](https://huggingface.co/datasets/VanWang/GoldiBench) · [🌐 Project](https://uservan.github.io/GoldiBench) · [📊 Results JSON](../data/results/goldibench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/f67f239bebadaa22c60c980c419e27d1e9ab5e21) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [MacAgentBench](macagentbench.en.md) · [OSWorld-Science](osworld-science.en.md) · [OSWorld](osworld.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/goldibench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/goldibench-light.svg" />
  <img alt="GoldiBench primary-track score comparison chart (GUI L2 Pass Rate (%))" src="../assets/charts/goldibench-light.svg" width="100%" />
</picture>

<sub>GUI L2 Pass Rate (%) · 49 recorded entries · 25 backbone models · Best recorded: 32.7% (Screenshot-to-PyAutoGUI (100s) / GPT-6.1 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/goldibench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full primary paper and Appendices A–E (960-post community audit, VLM judge stress tests, 500 generated + 160 PlayRaw real tasks across five editing apps, CIEDE2000/closeness metric, Tables 1–3, and Appendix Tables S1–S13 covering 25 models across Program and GUI channels plus interventions), and verified the GitHub repo, HuggingFace dataset, and project site respond online. No experiment reproduction.

[arXiv:2611.31590v1](https://arxiv.org/html/2611.31590v1) · [Official code](https://github.com/uservan/GoldiBench) · [Official dataset](https://huggingface.co/datasets/VanWang/GoldiBench) · [Official project](https://uservan.github.io/GoldiBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared with existing editing benchmarks that state exact tools and numeric values (testing pure operation, such as 57% of PSBench Easy) or leave amounts open and score with VLM judges, real professional editing requests specify a desired look rather than tool sliders (99%–100% of sampled Reddit/forum edit requests name no tool). GoldiBench's stress tests prove VLM judges pass **55%** of half-strength and **58%** of triple-strength wrong edits (up to 98% for GLM-5.3 on half-strength darktable renders, while an image generator bypassing Photoshop altogether passes 86%–96% of PSBench Hard). GoldiBench cleanly decouples **operation** from **effect judgement**.

- **500 generated tasks + 160 real PlayRaw edits across 5 open-source apps:** Covering photo (darktable, RawTherapee), raster (GIMP), vector (Inkscape), and 3D (Blender) over 417 distinct assets (100/app, ~20 dev / 80 test; 9% kept from 7,093 candidates after six checks including exact replay, step necessity, non-triviality, and ×0.9/×1.1 pass vs. ×0.5/×1.5 fail sensitivity). Every task pairs a `START` image with a `TARGET` rendered from a hidden 1–5 step program and poses the exact same task at three information levels: **L1** (tools + values, pure operation), **L2** (tools + TARGET, magnitude judgement), and **L3** (TARGET only, tool selection + magnitude).
- **Judge-free re-rendered CIEDE2000 & closeness grading:** Evaluators read the project edit state, re-render result $R$ through the native app renderer, enforce a legality gate blocking pixel pasting or external edits, and pass iff $\text{closeness} = 1 - \Delta E(R,T)/\Delta E(S,T) \ge 0.75$ and $\Delta E(R,T) \le 4$. Across 913 human-judged pairs (Table 1), the metric matches humans on 72.5% overall (82% away from boundary, 90% on real agent outputs, 0% false accepts at $\Delta E > 6$), and ranks models consistently with 160 real darktable PlayRaw edits (Spearman $\rho = 0.78$).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Experiments benchmark **25 models**—12 open VLMs (eight Qwen3.5 sizes 0.8B–397B, GLM-5.3-Flash, DeepSeek-V4.1-Flash, Step-3.7-Flash, Nemotron-3.5-Super-VL), 11 GUI-specialized agents (UI-TARS 2B/7B/72B/1.5-7B, OpenCUA 7B/32B/72B, GUI-Owl-1.5-32B, EvoCUA-32B, Holo4 27B/35B), and 2 closed models (Claude Opus 5.5, GPT-6.1 Sol at high reasoning)—across two distinct channels:

- **Program channel (14 general models, all 500 tasks, up to 4 renders):** Agents emit structured tool settings and view each render without score feedback (5 seeds open via vLLM, 1 run closed, 32k output budget).
- **GUI channel (all 25 models, OSWorld harness, 100-step cap):** Runs on GUI-replayable subsets (darktable 53, RawTherapee 100, GIMP 100, Inkscape 73, Blender 100); 3 seeds for Qwen3.5 and GUI agents, 1 run for others; hung apps count as failures. Apps are equal-weighted (95% bootstrap CIs within ±3 pp Program / ±4.6 pp GUI).
- **Causal interventions isolate why agents miss the amount (Table 3):** Full manuals and tool cards yield minimal gains (-1.0 to +1.1 pp open; ≤+8.0 pp GPT-6.1). Supplying numerical `TARGET - START` color statistics more than doubles L2 pass rate (open 5.7%→14.9%, Opus 5.5 12.7%→34.0%, GPT-6.1 17.3%→47.3%), whereas showing the same difference as an image barely helps open models (+1.2 pp). Closed models stop after render 1 in 99.8%–100% of default L2 runs; forcing four visual comparison rounds lifts Opus 5.5 to 29.8% and GPT-6.1 to 50.4% (and 38.0% / 62.2% with per-round ΔE feedback).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (GoldiBench equal-weighted mean across 5 professional apps: darktable, RawTherapee, GIMP, Inkscape, Blender; L1 tools+values, L2 tools+TARGET, L3 TARGET only; Program channel 500 tasks / 4 renders, GUI channel OSWorld 100 steps; 14 representative models): reports Program and GUI L1/L2/L3 pass rates (%).

| Model | Program L1 (%) | Program L2 (%) | Program L3 (%) | GUI L1 (%) | GUI L2 (%) | GUI L3 (%) |
|---|---:|---:|---:|---:|---:|---:|
| GPT-6.1 Sol | 100.0 | 19.0 | 13.4 | 89.5 | 32.7 | 17.8 |
| Claude Opus 5.5 | 100.0 | 13.4 | 6.8 | 98.8 | 13.7 | 8.6 |
| GLM-5.3-Flash | 100.0 | 4.2 | 0.4 | 60.1 | 4.7 | 1.6 |
| Qwen3.5-397B-A17B | 100.0 | 10.5 | 2.2 | 14.2 | 1.0 | 0.1 |
| Qwen3.5-27B | 100.0 | 7.7 | 0.6 | 16.3 | 0.7 | 0.2 |
| DeepSeek-V4.1-Flash | 100.0 | 5.4 | 2.6 | 8.1 | 1.2 | 0.4 |
| Step-3.7-Flash | 100.0 | 7.4 | 0.6 | 0.0 | 0.0 | 0.0 |
| Nemotron-3.5-Super-VL | 100.0 | 6.8 | 0.6 | 0.0 | 0.0 | 0.0 |
| Holo4-27B | - | - | - | 52.6 | 2.3 | 2.0 |
| Holo4-35B | - | - | - | 36.7 | 1.8 | 0.2 |
| EvoCUA-32B | - | - | - | 17.6 | 0.8 | 0.0 |
| OpenCUA-72B | - | - | - | 16.2 | 0.9 | 0.2 |
| GUI-Owl-1.5-32B | - | - | - | 12.3 | 0.7 | 0.0 |
| UI-TARS-1.5-7B | - | - | - | 9.8 | 1.0 | 0.0 |

Source: [Table 2 (Main results across 25 models on Program and GUI channels; 14 representative models shown)](https://arxiv.org/html/2611.31590v1); full 25-model and per-application breakdowns appear in Table 2 and Tables S10–S11.

- **Sharp cliff from near-100% operation (L1) to effect judgement (L2/L3):** Every program model from 4B up clears 99.1%–100% on L1 (and Opus 5.5 / GPT-6.1 reach 98.8% / 89.5% on GUI L1), yet hiding numeric values collapses all open/GUI agents to **0.0%–4.7%** GUI L2 and caps even **GPT-6.1 Sol** at **32.7%** GUI L2 (**19.0%** Program L2; 17.8%/13.4% L3). Scaling Qwen3.5 ~500× (0.8B→397B) lifts Program L2 only from 1.4% to 10.5% and stalls GUI L2 at 1.0%.
- **Operation and judgement are separate skills:** Holo4-27B pushes GUI L1 to 52.6% yet stays at 2.3% L2, whereas GPT-6.1 trails Opus 5.5 on GUI L1 (89.5% vs. 98.8%) yet more than doubles it on GUI L2 (32.7% vs. 13.7%) and L3 (17.8% vs. 8.6%).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

GoldiBench establishes a rigorous, judge-free measurement of quantitative effect judgement across five professional editing suites, bounded by its visual-render scope and closed-model harness differences.

- **Limitations & confounders:** First, CIEDE2000/closeness scoring restricts coverage to global single-image visual renders and does not directly evaluate non-visual domains (audio, timelines) or localized brush/mask edits. Second, only two closed models are benchmarked (single run each) under asymmetric GUI harnesses (Opus 5.5 uses OSWorld's computer-use agent while GPT-6.1 uses generic screenshot-to-pyautogui). Third, the GUI channel evaluates replayable subsets on darktable (53) and Inkscape (73) rather than all 100 tasks per app, so cross-channel comparisons require care (Tables S10–S11). Fourth, held-out test answers are released publicly with the benchmark, creating future contamination risk.
- **Remaining gap & next control:** Extending deterministic effect-judgement suites to localized mask/layer editing, non-visual creative/engineering software, matched commercial GUI harnesses, and private held-out evaluation splits are natural next controls.
<!-- EVIDENCE:limitations:END -->
