# GlassGround: Paired Native-Screenshot vs. Egocentric Wearable Camera GUI Grounding Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-25` · [Original source](https://arxiv.org/html/2611.33760v1)<br>
> **UI-Venus-2-9B + PairDistill — Physical Single-Pass Acc (%): 64.48%** (highest on full 52k (69.62% with ReGround)); **Qwen3.8-27B — Physical Single-Pass Acc (%): 56.04%** (top unadapted open baseline on full 52k (92.15% Clean)); **Claude Sonnet 5.5 (500-task subset) — Matched-500 Physical Acc (%): 70.29%** (highest on Table 6 stratified 500-task subset (76.83% ReGround))<br>
> <sub>Table 1, GlassGround full 52,000-instance Single-pass Physical grounding accuracy (10 open baselines + PairDistill); closed VLMs appear on the 500-task subset in Table 6. <em>Closed VLMs were evaluated only on the 500-task / 8,000-instance subset (Table 6) and must not be mixed directly with full 52k Table 1 scores.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](glassground.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/glassground.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-11-25` |
| **Core Focus** | Paired native-screenshot and egocentric wearable-camera GUI grounding benchmark of 3,250 tasks (52,000 physical instances across 4 wearables x 4 lighting conditions on Android & iOS) holding GUI state and targets fixed, exposing a 46.3 pp drop from 94.80% clean screenshots to 48.48% physical camera views. |
| **Evaluation Facets** | `Mobile GUI control` · `Visual grounding and element localization` · `Dynamic UI and safety robustness` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.33760v1) · [💻 Code](https://github.com/yunnw/GlassGround) · [📊 Results JSON](../data/results/glassground.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/836143059fee93a8112342e76e69a19557f889f9) |
| **Related Benchmarks** | [ScreenSpot-Efficiency](screenspot-efficiency.en.md) · [PhoneBench](phonebench.en.md) · [MobileWorldSafety](mobileworldsafety.en.md) · [ScreenSpot](screenspot.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/glassground-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/glassground-light.svg" />
  <img alt="GlassGround primary-track score comparison chart (Physical Grounding Accuracy (%))" src="../assets/charts/glassground-light.svg" width="100%" />
</picture>

<sub>Physical Grounding Accuracy (%) · 32 recorded entries · 13 backbone models · Best recorded: 64.48% (PairDistill (Single-pass) / UI-Venus-2-9B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/glassground.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full primary paper and Appendices 8–14 (536 GUI states x 3,250 tasks x 16 capture conditions = 52,000 paired instances, homography polygon transfer with 99.59% cross-review agreement, 4-stage controlled gap decomposition, Tables 1–11 across 10 open + 3 closed + PairDistill models, and limitations) and verified the official GitHub repo responds online. No experiment reproduction.

[arXiv:2611.33760v1](https://arxiv.org/html/2611.33760v1) · [Official code](https://github.com/yunnw/GlassGround)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared with digital-screenshot mobile grounding benchmarks that are largely saturated (92%–96% across open models), wearable AI assistants on smart glasses often cannot access native phone screenshots and must localize UI elements from egocentric camera views. GlassGround introduces the first **strictly paired native-screenshot vs. wearable-camera GUI grounding benchmark**, holding GUI state, natural-language instruction, and target element fixed to isolate physical display-to-camera observation shifts.

- **3,250 tasks × 16 wearable capture conditions = 52,000 paired physical instances:** Built from 536 GUI states across 102 mobile apps (303 iOS, 233 Android across 8 categories), each clean screenshot is displayed full-screen on its native smartphone and handheld-captured across **4 wearable devices** (Meta Project Aria Gen 1, Aria Gen 2, Meta Quest 3, Samsung Galaxy XR) × **4 lighting conditions** (Indoor-Dark, Indoor-Lamp, Outdoor-Shade, Outdoor-Sun), producing 8,576 unique physical images. Instructions are created on clean screenshots (OmniParser + OCR + Claude Fable 5.1 with full human QA) and mapped to perspective polygons in camera images via human-verified screen-corner homographies and mesh refinement (cross-review over all 52,000 instances achieves **99.59%** verdict agreement, Cohen's $\kappa = 0.992$, max $|\Delta\text{acc}| = 0.16$ pp).
- **Controlled 4-stage gap decomposition:** Intermediate stages `Resized` (target scale) and `Warped` (perspective + real background) plus 10,000-resample cluster bootstraps (Table 10) prove `Clean -> Resized` costs 9.39 pp and `Resized -> Warped` costs 7.69 pp, whereas `Warped -> Physical` accounts for **29.24 pp**—nearly two-thirds of the total drop stems from optical glare, reflections, moiré, blur, and sensor ISP degradation rather than geometry alone.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Table 1 evaluates **10 open-source baselines** (8 GUI-specialized: MAI-UI-8B, GUI-Owl-1.5-8B/32B, KV-Ground-8B, UI-Venus-2-9B, UI-Mate-27B, Holo3.1-35B-A3B, Indeed-UI-32B; 2 general VLMs: Muse Glimmer-30B, Qwen3.8-27B) plus 2 **PairDistill**-adapted models (3 training seeds) across all 52,000 physical instances using point-in-polygon grounding accuracy (%).

- **Strict separation of full 52k benchmark vs. 500-task closed-model subset:** Three closed-source VLMs (Claude Sonnet 5.5, GPT-6 Luna, Jev 1.14) are evaluated only on a fixed stratified 500-task / 8,000-instance matched subset (Table 6), where Claude Sonnet 5.5 reaches **70.29%** Single-pass Physical (76.83% ReGround), GPT-6 Luna 58.35%, and Jev 1.14 16.53%. Our structured ledger isolates this subset on a dedicated secondary track rather than mixing denominators.
- **Inference-time rectification/zoom vs. training-time PairDistill:** Automatic screen-corner rectification lifts the 10-model open mean from 48.48% to 63.04% and 2-call `ReGround` reaches 59.38%. Training-time **PairDistill** (aligning target representations from paired clean/physical captures, screenshot-free at inference) boosts Single-pass Physical by +9.36 pp on UI-Venus-2-9B (**64.48%**) and +12.17 pp on MAI-UI-8B (**57.96%**) and reaches 69.62% / 64.36% with ReGround while transferring to unseen devices and OSes—yet still leaves a >25 pp gap below Clean.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1 (GlassGround full 3,250 tasks / 52,000 physical camera instances across 10 open-source baselines and 2 PairDistill models; closed models evaluated only on the 500-task matched subset in Table 6): reports Single-pass Clean/Resized/Warped/Physical accuracy (%), Auto-Rectified (%), and 2-call ReGround Physical (%).

| Model | Clean (%) | Resized (%) | Warped (%) | Physical (%) | Auto-Rect (%) | ReGround Physical (%) |
|---|---:|---:|---:|---:|---:|---:|
| UI-Venus-2-9B + PD | 96.24 | 89.90 | 87.80 | 64.48 | 69.65 | 69.62 |
| MAI-UI-8B + PD | 94.74 | 85.46 | 82.33 | 57.96 | 65.17 | 64.36 |
| Qwen3.8-27B | 92.15 | 88.65 | 83.52 | 56.04 | 67.37 | 64.13 |
| UI-Venus-2-9B | 95.94 | 87.92 | 84.43 | 55.13 | 65.82 | 63.68 |
| Indeed-UI-32B | 95.78 | 85.12 | 78.71 | 50.28 | 60.47 | 57.57 |
| UI-Mate-27B | 96.46 | 85.69 | 80.97 | 49.77 | 64.53 | 59.93 |
| GUI-Owl-1.5-32B | 95.17 | 83.74 | 77.06 | 49.07 | 60.30 | 57.09 |
| KV-Ground-8B | 94.15 | 83.63 | 77.41 | 47.93 | 60.09 | 56.16 |
| Holo3.1-35B-A3B | 94.52 | 88.36 | 78.20 | 46.78 | 63.59 | 59.69 |
| MAI-UI-8B | 95.45 | 84.12 | 75.41 | 45.80 | 62.63 | 59.03 |
| GUI-Owl-1.5-8B | 92.37 | 81.72 | 74.29 | 44.28 | 56.43 | 53.62 |
| Muse Glimmer-30B | 95.97 | 85.16 | 67.26 | 39.76 | 69.18 | 62.88 |

Source: [Table 1 (Full 52,000-instance GlassGround results for open-source baselines and PairDistill)](https://arxiv.org/html/2611.33760v1); 500-task closed-model comparisons appear in Table 6 and 16-condition breakdowns in Tables 8–9.

- **46.3 pp drop and sharp rank inversion from native screenshots to camera views:** Ten open models average 94.80% on Clean (4.3 pp spread) but plunge to **48.48%** on Physical (16.3 pp spread). General-purpose **Qwen3.8-27B** jumps from last on Clean (92.15%) to first among unadapted open models on Physical (**56.04%**), while **Muse Glimmer-30B** drops from second on Clean (95.97%) to last on Physical (39.76%).
- **Severe device × lighting collapse:** Open-model mean accuracy spans **82.51%** on Quest 3 Indoor-Lamp down to **5.62%** on Aria Gen 1 Outdoor-Sun (17.67% Aria Gen 2 Sun, 38.37% Galaxy XR Sun, Table 8), underscoring optical glare and low-resolution capture as dominant bottlenecks.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

GlassGround establishes the primary controlled benchmark for physical wearable-camera GUI grounding, bounded by its static single-step mobile protocol.

- **Limitations & confounders:** First, GlassGround evaluates static single-step localization without sequential multi-turn interaction, live UI feedback, or dynamic screen updates. Second, captured physical displays are restricted to smartphones (Android/iOS), omitting desktop monitors, kiosks, and automotive displays. Third, closed-source models (Claude Sonnet 5.5 70.29%, GPT-6 Luna 58.35%) are evaluated only on a 500-task subset, and evaluated models follow heterogeneous native pixel budgets and point/box output formats (Table 5). Fourth, four of the 16 device-lighting pairs overlap PairDistill's training collection conditions (starred in Table 8), requiring attention to unseen-condition splits.
- **Remaining gap & next control:** Combining wearable physical screen perception with closed-loop multi-step execution (bridging GlassGround with EgoUseBench), expanding to desktop/public physical displays, and benchmarking on-device low-latency edge models on the full 52k suite are key next controls.
<!-- EVIDENCE:limitations:END -->
