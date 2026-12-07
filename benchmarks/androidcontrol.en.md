# AndroidControl: 833-app mobile UI control & data-scaling benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-06-06` · [Original source](https://arxiv.org/html/2406.03679)<br>
> **LT-all-r64 / PaLM 2S (LoRA) — HL / LL Step Accuracy (IDD): 71.5% / 86.6%** (best fine-tuned (full IDD 70.8% / 83.2%)); **M3A / GPT-4-Turbo (Zero-shot) — HL / LL Step Accuracy (IDD): 42.1% / 55.0%** (best zero-shot)<br>
> <sub>Table 4, AndroidControl IDD (Random-500) high-level (HL) and low-level (LL) step accuracy (%) comparing zero-shot (AitW/SeeAct/M3A/ER), long-context few-shot (Gemini 1.5 Pro), and LoRA fine-tuning (PaLM 2S r=64). <em>Table 4 covers the IDD Random-500 subset; full OOD splits (Table 5) show full LoRA fine-tuning drops by 12.3–13.4pp on unseen-app and unseen-category high-level instructions.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](androidcontrol.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/androidcontrol.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · ↗ Transition · `2024-06-06` |
| **Core Focus** | Large-scale mobile UI control dataset of 15,283 human demonstrations across 833 Android apps with paired high-level goals and low-level step instructions, screenshots, and accessibility trees designed to measure in-domain vs. OOD scaling laws. |
| **Evaluation Facets** | `Mobile GUI control` · `Visual grounding and element localization` · `Multimodal and GUI` · `Offline execution traces` · `Execution success` · `Trajectory quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2406.03679) · [💻 Code](https://github.com/google-research/google-research/tree/master/android_control) · [📊 Results JSON](../data/results/androidcontrol.json) · [📚 Citations: 251](https://www.semanticscholar.org/paper/d8ba1f488269420ed8440c31dfa987b8782c62f1) |
| **Related Benchmarks** | [GUIOdyssey](gui-odyssey.en.md) · [ScreenSpot-Efficiency](screenspot-efficiency.en.md) · [ScreenSpot](screenspot.en.md) · [GlassGround](glassground.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/androidcontrol-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/androidcontrol-light.svg" />
  <img alt="AndroidControl primary-track score comparison chart (High-Level Step Accuracy (%))" src="../assets/charts/androidcontrol-light.svg" width="100%" />
</picture>

<sub>High-Level Step Accuracy (%) · 14 recorded entries · 5 backbone models · Best recorded: 71.5% (LoRA LT-all-r64 / PaLM 2S) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/androidcontrol.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the NeurIPS 2024 (Datasets & Benchmarks) paper collection pipeline, 833-app four-split design, Tables 1–13, Limitations, and Appendices A–E; verified the official Google Research repo. No experiment reproduction.

[arXiv:2406.03679v6](https://arxiv.org/html/2406.03679) · [Official code & dataset](https://github.com/google-research/google-research/tree/master/android_control)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

AndroidControl (Li et al., Google Research, NeurIPS 2024), collected over a full year, addresses earlier mobile datasets' narrow app coverage (PixelHelp 4 apps, MetaGUI 11 apps) and missing accessibility trees/low-level steps (AITW) by curating **15,283 human demonstrations across 833 real Android apps (40 categories)** (14,548 unique instructions, avg 5.5 steps, ~222 UI elements/screen).

- **Dual HL/LL granularity & four-way OOD splits:** Every episode pairs raw screenshots and complete Android accessibility trees with both high-level goals (HL, 8–34 words) and per-step low-level commands (LL, 3–14 words), cleanly separating planning-plus-grounding (HL) from pure step grounding (LL). Four test splits—**IDD** (721 episodes), **App-unseen** (631), **Task-unseen** (803), and **Category-unseen** (700)—quantify fine-tuning scaling laws in-domain and out-of-domain.
- **Compared to prior benchmarks:** Complementing AndroidWorld's 20 live open-source emulator apps, AndroidControl delivers an order-of-magnitude wider third-party app distribution, becoming a standard offline mobile benchmark for virtually every 2024–2026 GUI model (OS-Atlas, Aguvis, UI-TARS).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Experiments contrast zero-shot prompting, 1M-context few-shot prompting, and log-scaled LoRA fine-tuning at temperature 0.

- **Unified action space & splits:** A 9-action JSON schema (`click`, `long_press`, `type`, `scroll`, `navigate_home`, `navigate_back`, `open_app`, `wait`, `terminate`) runs under `SeqIO HL` (goal only) and `SeqIO LL` (goal + step command). Zero-shot and few-shot baselines use a stratified `Random-500` subset (Appendix Table 12 verifies tight agreement with the full test split).
- **1st-party vs. 3rd-party app confounder:** Table 13 exposes a huge 23.8pp structural gap for `LT-all-r64` on HL instructions—**82.5%** on well-annotated Google 1st-party apps vs. **58.7%** on 3rd-party apps—highlighting how accessibility-tree quality confounds mobile agent scores.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4: High-level (HL) and low-level (LL) step accuracy (%) on AndroidControl IDD (Random-500) comparing zero-shot prompting, long-context few-shot (Gemini 1.5 Pro), and data-scaled LoRA fine-tuning (PaLM 2S).

| Regime, Method & Model | High-level HL (%) | Low-level LL (%) |
|---|---|---|
| Zero-shot: AitW / PaLM 2L | 19.5 | 56.7 |
| Zero-shot: SeeAct / GPT-4-Turbo | 33.9 | 54.3 |
| Zero-shot: M3A / GPT-4-Turbo | 42.1 | 55.0 |
| Zero-shot: ER / PaLM 2L | 33.0 | 45.9 |
| Zero-shot: ER / GPT-4 | 32.1 | 51.7 |
| Zero-shot: ER / Gemini 1.5 Pro | 24.4 | 50.2 |
| Few-shot: FS-5 / Gemini 1.5 Pro | 41.8 | 50.2 |
| Few-shot: FS-100 / Gemini 1.5 Pro | 39.5 | 53.3 |
| LoRA: LT-100 / PaLM 2S | 39.8 | 62.8 |
| LoRA: LT-1k-r64 / PaLM 2S | 54.8 | 76.6 |
| LoRA: LT-10k-r64 / PaLM 2S | 69.6 | 81.9 |
| LoRA: LT-all-r64 / PaLM 2S | 71.5 | 86.6 |

Source: [Table 4 (Section 4.3)](https://arxiv.org/html/2406.03679).

- **Scaling laws & OOD cliff:** Table 4 shows zero-shot peaking at **42.1%** HL / **55.0%** LL (`M3A / GPT-4-Turbo`), while 100-shot `Gemini 1.5 Pro` saturates at 39.5% HL / 53.3% LL. In contrast, LoRA-tuned `PaLM 2S` scales steeply from 39.8% HL (100 episodes) to **71.5%** HL / **86.6%** LL (`LT-all-r64`). Yet Table 5 uncovers severe OOD decay on full splits (-12.3pp app-unseen, -11.2pp task-unseen, -13.4pp category-unseen on HL), leading the authors to project ~2M episodes in-domain vs. **150M episodes out-of-domain** to hit 95% 5-step episode completion via pure fine-tuning.
- **Action error anatomy:** Confusion matrices (Table 8) pinpoint `terminate` as the weakest HL action (38.6% accuracy; 30.7% mispredicted as `scroll`), exposing stopping-condition judgment as a core mobile bottleneck.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

AndroidControl sets the standard for large-scale multi-app mobile trajectory analysis, yet its offline single-path evaluation and single-app scope carry well-defined limits.

- **Limitations & confounders:** First, offline step matching rejects valid alternative action paths and omits closed-loop error recovery. Second, paper fine-tuning tested only one text-serialized backbone (`PaLM 2S`) using accessibility trees rather than raw visual pixels. Third, episodes are short single-app tasks (mean 5.5 steps) without cross-app workflows. Fourth, incomplete 3rd-party accessibility trees confound comparisons between A11y-based and pure-vision models.
- **Remaining gap & next coordinate:** Pair AndroidControl with **GUIOdyssey** for long-horizon cross-app multi-device mobile traces and with live emulator benchmarks (**AndroidWorld**, **MemGUI-Bench**) for closed-loop execution.
<!-- EVIDENCE:limitations:END -->
