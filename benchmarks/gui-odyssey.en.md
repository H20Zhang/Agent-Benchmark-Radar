# GUIOdyssey: long-horizon cross-app mobile GUI navigation benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-06-12` · [Original source](https://arxiv.org/html/2406.08451)<br>
> **OdysseyAgent* (Fine-tuned) — Test-Random HL / LL AMS: 78.24% / 88.15%** (best fine-tuned (OOD HL AMS 62.90% / SR 4.71%)); **Claude 3.5 Sonnet + OmniParser — Test-Random HL / LL AMS: 32.88% / 63.91%** (best zero-shot (pure-vision best InternVL2-Pro 16.04%))<br>
> <sub>Table 2, Action Matching Score (AMS %) on GUIOdyssey Test-Random across zero-shot VLMs (200-episode subsample), OmniParser-augmented zero-shot, and fine-tuned models (Qwen-VL / OdysseyAgent*) on HL and LL instructions. <em>Closed-source zero-shot models were evaluated on a 200-episode subsample; although fine-tuned AMS reaches 78.24%, strict 15.3-step full-episode OOD SR remains only 4.71%.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](gui-odyssey.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/gui-odyssey.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · ↗ Transition · `2024-06-12` |
| **Core Focus** | Cross-app mobile GUI navigation benchmark of 8,334 long-horizon episodes (avg 15.3 steps) spanning 212 Android apps, 1,357 app combinations, and 6 device form factors including foldables and tablets, with Test-Random/Task/Device/App splits. |
| **Evaluation Facets** | `Mobile GUI control` · `Visual grounding and element localization` · `Cross-app workflow` · `Long-horizon UI planning` · `Multimodal and GUI` · `Offline execution traces` · `Execution success` · `Trajectory quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2406.08451) · [💻 Code](https://github.com/OpenGVLab/GUI-Odyssey) · [📦 Data](https://huggingface.co/datasets/hflqf88888/GUIOdyssey) · [📊 Results JSON](../data/results/gui-odyssey.json) · [📚 Citations: 226](https://www.semanticscholar.org/paper/c443fddfce5b587a11e8074f548633304b4cd9a5) |
| **Related Benchmarks** | [OS-Omni](os-omni.en.md) · [AndroidWorld](androidworld.en.md) · [OSWorld](osworld.en.md) · [OSWorld-Verified](osworld-verified.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/gui-odyssey-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/gui-odyssey-light.svg" />
  <img alt="GUIOdyssey primary-track score comparison chart (High-Level AMS (%))" src="../assets/charts/gui-odyssey-light.svg" width="100%" />
</picture>

<sub>High-Level AMS (%) · 14 recorded entries · 5 backbone models · Best recorded: 78.24% (OdysseyAgent* (Fine-tuned + Semantic) / Qwen-VL) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/gui-odyssey.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the ICCV 2025 paper cross-app data pipeline, OdysseyAgent history resampler, Tables 1–10 (including cross-device and semantic-annotation ablations), and Ethical Discussion; verified the official GitHub repo and updated HuggingFace dataset. No experiment reproduction.

[arXiv:2406.08451v2](https://arxiv.org/html/2406.08451) · [Official code](https://github.com/OpenGVLab/GUI-Odyssey) · [Official dataset (2025-07-31)](https://huggingface.co/datasets/hflqf88888/GUIOdyssey)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

GUIOdyssey (Lu et al., OpenGVLab, ICCV 2025) addresses the single-app short-horizon focus of prior mobile benchmarks (AITW avg 6.5 steps, AndroidControl avg 5.5 steps) by introducing the first large-scale **cross-app mobile GUI navigation dataset**—**8,334 verified episodes** (8,834 in the Jul 2025 refresh) averaging **15.3 steps** across **212 Android apps (25 categories) and 1,357 app combinations**.

- **Multi-device form factors & rich annotations:** Episodes span six cross-app task categories (Tool, Information, Shopping, Media, Social, Multi-Apps) across six device resolutions, uniquely adding **Pixel Fold (2208x1840)** and **Pixel Tablet (2560x1600)** alongside phones. Alongside 9 action types (including app-switching `RECENT` and `IMPOSSIBLE`) and HL/LL instructions, GUIOdyssey includes screen descriptions, contextual summaries, and decision rationales.
- **Compared to prior benchmarks:** Relative to AndroidControl (single-app scaling) and AndroidWorld (20 offline emulator apps), GUIOdyssey makes cross-app state handoff, visual history compression, and multi-form-factor layout generalization explicitly measurable.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

GUIOdyssey evaluates both in-domain (`Test-Random`) and three OOD splits (`Test-Task`, `Test-Device`, `Test-App`) using step-level Action Matching Score (AMS) and strict full-episode Success Rate (SR).

- **Regime separation & subsampling:** Table 2 cleanly separates pure-coordinate zero-shot VLMs, OmniParser-grounded zero-shot VLMs, and fine-tuned `Qwen-VL` / `OdysseyAgent` (with a 256-token History Resampler). Closed-source zero-shot models were evaluated on a 200-episode subsample due to API cost, whereas fine-tuned runs covered full test splits.
- **History & cross-device ablations:** Table 4 proves that stripping action/screenshot/context history collapses 4-split average AMS from 66.84% to 55.60% (SR 6.32% -> 1.49%). Leave-one-device-out tests (Table 9) expose a steep layout cliff from phones (`Pixel 7 Pro` 75.91% AMS / 7.44% SR) down to tablets (`Pixel Tablet` 61.20% AMS / 1.88% SR).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Action Matching Score (AMS %) on GUIOdyssey Test-Random for high-level (HL) and low-level (LL) instructions; closed-source zero-shot models used a 200-episode subset, and * denotes semantic-annotation training.

| Regime & Model | Multi-Apps HL (%) | Multi-Apps LL (%) | Overall HL AMS (%) | Overall LL AMS (%) |
|---|---|---|---|---|
| Zero-shot: GPT-4V | 11.54 | 40.61 | 13.49 | 41.28 |
| Zero-shot: GPT-4o | 9.28 | 38.35 | 13.19 | 42.71 |
| Zero-shot: Claude 3.5 Sonnet | 14.14 | 31.00 | 15.80 | 34.18 |
| Zero-shot: InternVL2-Pro | 15.72 | 41.52 | 16.04 | 43.98 |
| Zero-shot: CogAgent | 12.15 | 33.09 | 13.95 | 30.44 |
| Zero-shot+OmniParser: GPT-4o | 23.39 | 55.95 | 23.67 | 56.18 |
| Zero-shot+OmniParser: Claude 3.5 Sonnet | 33.11 | 65.12 | 32.88 | 63.91 |
| Fine-tuned: Qwen-VL | 74.27 | 86.56 | 74.67 | 86.32 |
| Fine-tuned: Qwen-VL* (w/ semantic) | 77.52 | 89.40 | 77.65 | 87.78 |
| Fine-tuned: OdysseyAgent | 75.13 | 87.84 | 75.79 | 86.88 |
| Fine-tuned: OdysseyAgent* (w/ semantic) | 78.47 | 89.39 | 78.24 | 88.15 |

Source: [Table 2 (Section 5.2)](https://arxiv.org/html/2406.08451).

- **Sharp single-app to cross-app gap:** In Table 2, every pure-vision zero-shot model scores under 17% HL AMS (`InternVL2-Pro` **16.04%**, `Claude 3.5 Sonnet` **15.80%**, `GPT-4o` **13.19%**) — even GUI-trained `CogAgent` (13.95%) and `SphAgent` (15.98%) struggle due to the cross-app domain gap. Adding `OmniParser` lifts `Claude 3.5 Sonnet` to **32.88%** HL / **63.91%** LL, while semantic-annotated fine-tuning (`OdysseyAgent*`) reaches **78.24%** HL / **88.15%** LL on Test-Random.
- **OOD long-horizon collapse:** Table 3 exposes the compounding-error cliff across 15.3-step trajectories: `OdysseyAgent*` drops to **62.90%** HL AMS across OOD splits and just **4.71%** strict full-episode SR (**0.26%** on `Test-Task`, 5.07% on `Test-Device`, 8.81% on `Test-App`). Table 10 also shows mixing 50k GUIOdyssey episodes improves single-app AndroidControl transfer (59.25% -> 59.88%).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

GUIOdyssey highlights real cross-app and multi-device mobile bottlenecks, yet offline trajectory matching constrains causal interpretation of end-to-end success.

- **Limitations & confounders:** First, 15.3-step cross-app tasks permit many valid interleavings and navigation routes; single-reference offline AMS/SR strongly penalizes alternative valid paths, confounding the tiny 0.26% `Test-Task` full-episode SR with false negatives. Second, closed-source zero-shot models ran only on a 200-episode subsample. Third, emulator traces with dummy accounts omit real cross-session personal memory.
- **Remaining gap & next coordinate:** Bring GUIOdyssey-length cross-app workflows and foldable/tablet layouts into live executable emulators with state-based verification, paired with cross-session memory benchmarks (**MemGUI-Bench**).
<!-- EVIDENCE:limitations:END -->
