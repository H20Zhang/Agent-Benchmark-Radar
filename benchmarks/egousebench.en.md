# EgoUseBench: Benchmarking Computer-Use Agents under Evolving First-Person Contexts

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-25` · [Original source](https://arxiv.org/html/2611.34466v2)<br>
> **GPT-6.1 Terra — Online Ego Use SR (%): 87.0%** (leads overall and all 3 update types (vs. 94.0% Computer-Use)); **Gemini 3.8 Flash — Online Ego Use SR (%): 76.0%** (second overall (77.4% on 93 composite tasks, Table 4)); **DeepSeek-V4.1-Flash — Online Ego Use SR (%): 62.5%** (top open-weight model (drops to 40.9% on composite tasks))<br>
> <sub>Tables 1–2, EgoUseBench 200 core Online Ego Use tasks (142 Graft / 30 Refresh / 28 Clarify, BrowserGym 20 steps) across 6 models. <em>Shared BrowserGym JSON interface is incompatible with pixel-native CUAs (UI-TARS-1.5-7B scores 0.0%); single-run evaluation.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](egousebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/egousebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-11-25` |
| **Core Focus** | First-person wearable-context computer-use benchmark of 693 tasks grounded in >74 hours of egocentric video across local Amazon, YouTube, and Google Maps simulations, pairing Computer-Use, Offline Ego Use, and Online Ego Use (Graft/Refresh/Clarify) triplets where Online SR drops 26.3% relative to explicit Computer-Use. |
| **Evaluation Facets** | `Web action execution` · `Environment state verification` · `Dynamic UI and safety robustness` · `Long-horizon UI planning` · `Web and live search` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.34466v2) · [📦 Data](https://huggingface.co/datasets/yurun-chen/EgoUseBench) · [📊 Results JSON](../data/results/egousebench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/fad092e2f4d6e7310a60bdca4e2daad82ce3f63f) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [GUITAR-Bench](guitar-bench.en.md) · [OS-Omni](os-omni.en.md) · [PhoneBench](phonebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/egousebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/egousebench-light.svg" />
  <img alt="EgoUseBench primary-track score comparison chart (Online Ego Use SR (%))" src="../assets/charts/egousebench-light.svg" width="100%" />
</picture>

<sub>Online Ego Use SR (%) · 19 recorded entries · 7 backbone models · Best recorded: 87% (BrowserGym (20 steps) / GPT-6.1 Terra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/egousebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full primary paper and Appendices A–E (693 tasks grounded in >74 hours of egocentric footage across three settings, Graft/Refresh/Clarify evolution taxonomy, local persistent Amazon/YouTube/Google Maps simulations, Tables 1–4 and Appendix Tables S4–S8 across 6 main models + UI-TARS-1.5-7B, and error attribution) and verified the HuggingFace dataset responds online. No experiment reproduction.

[arXiv:2611.34466v2](https://arxiv.org/html/2611.34466v2) · [Official dataset](https://huggingface.co/datasets/yurun-chen/EgoUseBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared with static text-prompted browser/desktop suites (WebArena, Online-Mind2Web, OSWorld) or offline video-conditioned grounding benchmarks, EgoUseBench introduces the **Ego Use** paradigm for AI wearables such as smart glasses: digital tasks arise from the wearer's ongoing physical activities, and newly arriving first-person frames or mid-task follow-ups can invalidate earlier persistent browser actions (e.g., items already placed in an online shopping cart), forcing online state revision.

- **693 tasks grounded in >74 hours of real egocentric video across 3 settings:** Sourced from seven real first-person datasets (Ego2Web, CaptainCook4D, HD-EPIC, EgoOops, EgoLife, HoloAssist, EgoSchema) and executed on locally simulated persistent **Amazon, YouTube, and Google Maps** sites, the benchmark includes **293 Online Ego Use tasks** (200 core + 93 composite multi-update tasks) alongside **200 matched explicit Computer-Use** and **200 matched Offline Ego Use** tasks holding websites and final goals identical. A two-reviewer stratified audit of 40 tasks yields 90% acceptance.
- **Three dynamic evolution mechanisms (Graft / Refresh / Clarify) & deterministic state grading:** The 200 core online tasks span **Graft** (142 tasks with mid-run user requirement revisions: Refine 73, Augment 47, Replace 14, Drop 8, including standby wake-up), **Refresh** (30 tasks where wording stays fixed but later visual frames either Replace [15] or Retain [15] prior choices), and **Clarify** (28 tasks with ambiguous opening referents where asking returns a reviewed reply: Position 12, Sequence 11, Variant 5). Grading deterministically checks normalized terminal website state (`N(x_T) = N(g)` including package-unit equivalence), crediting intermediate mistakes if corrected before termination.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Six main multimodal models—three closed (GPT-6.1 Terra, Gemini 3.8 Flash, Doubao Seed 2.1 Pro) and three open (DeepSeek-V4.1-Flash, Qwen3.5-27B, Kimi K2.6)—plus UI-TARS-1.5-7B (Appendix Table S4) are benchmarked under a shared **BrowserGym** action interface, 1 run/task, max **20 decision steps**, reporting terminal Success Rate (SR, %) with 95% recording-level bootstrap CIs.

- **Matched triplet isolation of egocentric perception and online adaptation:** On the exact same 200 target goals, 6-model equally weighted mean SR falls from **86.1%** in explicit Computer-Use to **64.2%** in Offline Ego Use and **63.4%** in Online Ego Use—a **26.3% relative decrease** (-22.7 pp absolute) from Computer-Use to Online Ego Use.
- **Arrival timing, compression, and composite-update stress tests (Tables 3–4):** On Graft tasks, wake-up delivery after early completion degrades SR by 8.2–20.4 pp relative to concurrent mid-run arrival (Table 3). On the 93 composite tasks combining multiple update types (Table 4), DeepSeek-V4.1-Flash drops from 62.5% to **40.9%** (just **23.8%** on Clarify+Refresh).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables 1 & 2 (EgoUseBench matched 200-task triplets: 142 Graft, 30 Refresh, 28 Clarify; shared BrowserGym interface, 1 run/task, max 20 steps, deterministic normalized final-state grading): reports Computer-Use, Offline Ego Use, and Online Ego Use overall SR (%) plus Online sub-category SR (%).

| Model | Computer-Use (%) | Offline Ego Use (%) | Online Ego Use (%) | Online Graft Refine (%) | Online Refresh Replace (%) | Online Refresh Retain (%) | Online Clarify Position (%) |
|---|---:|---:|---:|---:|---:|---:|---:|
| GPT-6.1 Terra | 94.0 | 84.0 | 87.0 | 86.3 | 86.7 | 80.0 | 75.0 |
| Gemini 3.8 Flash | 89.5 | 76.5 | 76.0 | 72.6 | 73.3 | 80.0 | 75.0 |
| Doubao Seed 2.1 Pro | 92.0 | 76.5 | 75.0 | 76.7 | 53.3 | 73.3 | 66.7 |
| DeepSeek-V4.1-Flash | 89.0 | 66.0 | 62.5 | 69.9 | 53.3 | 33.3 | 41.7 |
| Qwen3.5-27B | 74.5 | 41.5 | 41.0 | 37.0 | 26.7 | 46.7 | 58.3 |
| Kimi K2.6 | 77.5 | 40.5 | 39.0 | 39.7 | 6.7 | 46.7 | 16.7 |

Source: [Table 1 (Online Ego Use by task subtype) and Table 2 (Matched 200-task triplet comparison)](https://arxiv.org/html/2611.34466v2); UI-TARS-1.5-7B scores 0.0% across all three settings under the shared JSON action interface (Table S4/S8).

- **Sharp closed-vs-open divergence under evolving egocentric context:** While explicit Computer-Use spans 19.5 pp across the six models (74.5%–94.0%), Online Ego Use widens the gap to **48.0 pp**: **GPT-6.1 Terra** holds **87.0%** (95% CI [82.0, 91.5]), ahead of **Gemini 3.8 Flash** (76.0%) and **Doubao Seed 2.1 Pro** (75.0%), whereas **Qwen3.5-27B** (41.0%) and **Kimi K2.6** (39.0%) plunge by 33.5–38.5 pp.
- **Stale website state retention & visual referent failures:** On Refresh Replace, Kimi K2.6 drops to **6.7%** and Qwen3.5-27B to 26.7%; trajectory audits show agents frequently add a valid new item after an update while failing to remove superseded cart items from earlier steps.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

EgoUseBench establishes the first controlled triplet testbed for aligning persistent browser actions with evolving first-person wearable context, within clear environment and interface boundaries.

- **Limitations & confounders:** First, interactive tasks run on three simplified local BM25-backed site replicas (Amazon, YouTube, Google Maps) under a 20-step budget, narrower than multi-app desktop or mobile ecosystems. Second, the shared BrowserGym JSON action format causes pixel-native GUI agents like UI-TARS-1.5-7B to score 0.0% due to schema/ID incompatibility rather than pure reasoning failure (Appendix C.1). Third, Clarify returns fixed pre-written answers regardless of question wording, testing whether an agent asks rather than question quality. Fourth, main 200-task runs are single-trial, and Refresh Retain terminal scoring cannot alone verify whether later frames were inspected.
- **Remaining gap & next control:** Extending online evolving first-person context to pixel-native cross-app mobile/desktop surfaces (connecting GlassGround and PhoneBench) with dynamic user simulators and multi-trial repeatability metrics is the natural next step.
<!-- EVIDENCE:limitations:END -->
