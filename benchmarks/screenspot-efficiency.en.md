# ScreenSpot-Efficiency: Human-Referenced Spatiotemporal GUI Grounding Efficiency Benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-30` · [Original source](https://arxiv.org/html/2611.41659v1)<br>
> **Qwen3.5-397B-A17B (H200) — H-GATE (0–100, Human=66.2): 43.0** (best H-GATE and temporal Acc on H200 (42.2% Acc, 1.45s)); **UI-Venus-2-9B (H200) — H-GATE (0–100, Human=66.2): 41.4** (leading compact 9B model (33.3% Acc, 1.15s)); **UI-Venus-1.5-8B (H200) — H-GATE (0–100, Human=66.2): 38.1** (strong cross-GPU efficiency frontier (26.3% Acc, 0.93s))<br>
> <sub>Table 2, ScreenSpot-Efficiency (SS-E) full 9,160 real-time playback tasks on H200 GPUs (vLLM single-request, 5 repeats) across representative open-weight grounding models. <em>H-GATE depends directly on serving hardware—optimal models shift across H200, A100, RTX 4090/3090, and 910C (Table 3)—so never mix scores across GPU tiers.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](screenspot-efficiency.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/screenspot-efficiency.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | Large-scale GUI grounding efficiency benchmark of 9,160 real screen-recording tasks (5,149 routine + 4,011 time-sensitive) across 6 platforms, 5 UI languages, and 238 apps, pairing 11-expert per-task timing with the H-GATE accuracy-latency metric across 38 open models and 7 GPUs. |
| **Evaluation Facets** | `Desktop OS control` · `Web action execution` · `Mobile GUI control` · `Visual grounding and element localization` · `Dynamic UI and safety robustness` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Offline execution traces` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.41659v1) · [💻 Code](https://github.com/DANG-ai/ScreenSpot-Efficiency-Code) · [📦 Data](https://huggingface.co/datasets/DDAI-D/ScreenSpot-Efficiency) · [🌐 Project](https://dang-ai.github.io/ScreenSpot-Efficiency) · [📊 Results JSON](../data/results/screenspot-efficiency.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/dbe2ac36951587d9bc29565b5a8912d0b18d5665) |
| **Related Benchmarks** | [ScreenSpot](screenspot.en.md) · [GlassGround](glassground.en.md) · [OSWorld 2.0](osworld-2.en.md) · [Online-Mind2Web](online-mind2web.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/screenspot-efficiency-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/screenspot-efficiency-light.svg" />
  <img alt="ScreenSpot-Efficiency primary-track score comparison chart (H-GATE (0-100))" src="../assets/charts/screenspot-efficiency-light.svg" width="100%" />
</picture>

<sub>H-GATE (0-100) · 25 recorded entries · 14 backbone models · Best recorded: 43 (Direct · Qwen3.5-397B-A17B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/screenspot-efficiency.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper screen-recording collection and spatiotemporal annotation protocol, 11-expert timing and H-GATE metric, 38-model x 7-GPU experimental setup, Tables 1–3, and Appendix Tables A1–D2; verified the official site, GitHub repo, and HuggingFace dataset respond online. No experiment reproduction.

[arXiv:2611.41659v1](https://arxiv.org/html/2611.41659v1) · [Official code](https://github.com/DANG-ai/ScreenSpot-Efficiency-Code) · [Official dataset](https://huggingface.co/datasets/DDAI-D/ScreenSpot-Efficiency) · [Official project](https://dang-ai.github.io/ScreenSpot-Efficiency)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared with static benchmarks like ScreenSpot-v2 (already 90%–96% saturated), ScreenSpot-Efficiency (SS-E) reframes GUI grounding from unconstrained static accuracy toward **human-referenced spatiotemporal grounding efficiency**, directly challenging accuracy-at-all-costs paradigms (extended thinking, iterative zoom/cropping) that inflate latency while degrading real-time usability.

- **9,160 real screen-recording tasks across 36 scenarios & 8 action geometries:** Recorded natively across 6 platforms (Windows, macOS, Ubuntu, iOS, iPadOS, Android), 5 UI languages, and 238 applications (93.58% desktop/laptop, 6.42% phone/tablet; 78.36% QHD 2560×1440), SS-E spans **5,149 routine tasks** (56.2%: search/selection, cropping/polygon outlining, cross-app dragging, visual error checks) and **4,011 time-sensitive tasks** (43.8%: carousel timing, ad skipping, expiring undo, live collaborative editing, meeting waiting rooms, reaction games). Grounded geometries span `click`, `click_all`, `click_seq`, `drag`, `crop`, `outline` (3–10 vertices), `mark`, and `swipe`, verified by multi-reviewer human QA plus Codex (GPT-6 Astra High) frame audits.
- **11-expert per-task timing & H-GATE metric:** Every task in SS-E and four classic grounding benchmarks (ScreenSpot-Pro, ScreenSpot-v2, OSWorld-G, VisualWebBench) is annotated with the mean completion time of 11 human experts. **H-GATE (Human-referenced Grounding Accuracy–Time Efficiency, 0–100)** jointly scores per-task correctness and latency ratio $r_i = t_i / h_i$ across all tasks including failures (0 at all-fail/infinite time, 33.33 at break-even, 66.67 at 100% accuracy matching human speed, 100 at zero-latency perfection), resolving 129 strict rank reversals hidden by simpler aggregates (Table C2; Spearman ρ with Acc is only 0.368).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All experiments run via **vLLM** across **7 GPU deployments** (H200, A100, 910C, RTX 3090, RTX 4090, RTX 5090, C550) covering **38 open-weight models from 14 families across 87 inference configurations** (non-thinking vs thinking `-T`, visual-token budgets, zoom-in), evaluated **five times** per mode under single-request replicas to eliminate queueing contention.

- **Real-time playback & temporal validity:** SS-E plays clips at native speed: `Acc` requires both spatial hit and response arrival inside the valid temporal window, whereas `Acc-S` ignores timing; `Time` averages latency across all attempts including failures.
- **Hardware-dependent optima:** Table 3 demonstrates that the efficiency winner shifts with GPU capacity—sparse `Qwen3.5-397B-A17B` leads on H200 (**43.0** H-GATE), compact `UI-Venus-1.5-8B` leads across A100, RTX 4090/5090, C550, and 910C (31.0–36.0), and lightweight `GUI-Owl-1.5-2B` (30.4) beats `UI-Venus-1.5-8B` (21.2) on RTX 3090. Fair efficiency comparisons must strictly lock GPU hardware and serving stack.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (H200 GPU, vLLM single-request serving, 5 repeats/mode, ScreenSpot-Efficiency full 9,160 real-time playback tasks): reports H-GATE (0–100 human-referenced accuracy-time efficiency, Human=66.2), temporal-valid Acc (%), spatial-only Acc-S (%), and mean latency Time (s).

| Model / Mode | H-GATE (0-100↑) | Temporal Acc (%) | Spatial Acc-S (%) | Mean Time (s↓) |
|---|---|---|---|---|
| Human (11 experts) | 66.2 | 99.0 | 100.0 | 2.35 |
| Qwen3.5-397B-A17B | 43.0 | 42.2 | 50.8 | 1.45 |
| UI-Venus-2-9B | 41.4 | 33.3 | 44.7 | 1.15 |
| UI-Venus-1.5-8B | 38.1 | 26.3 | 37.6 | 0.93 |
| Qwen3.5-9B | 36.4 | 21.7 | 28.6 | 0.74 |
| UI-Venus-1.5-30B-A3B | 36.0 | 29.5 | 40.3 | 1.77 |
| Holo2-8B | 35.8 | 20.9 | 28.5 | 1.37 |
| GUI-Owl-1.5-8B | 35.8 | 18.4 | 26.3 | 0.62 |
| Qwen3.5-27B | 35.1 | 32.2 | 38.0 | 1.86 |
| VISTA-9B | 34.9 | 23.4 | 32.3 | 1.04 |
| GUI-Owl-1.5-4B | 34.9 | 14.6 | 21.8 | 0.49 |
| POINTS-GUI-8B | 34.2 | 23.2 | 31.7 | 0.99 |
| UI-TARS-1.5-7B | 30.6 | 18.4 | 24.2 | 1.54 |
| ScaleCUA-7B | 30.5 | 13.9 | 21.3 | 0.89 |
| OpenCUA-7B | 27.0 | 13.7 | 20.8 | 1.44 |
| Qwen3.5-9B-T | 11.4 | 20.2 | 34.5 | 53.90 |

Source: [Table 2 (Representative H200 Results)](https://arxiv.org/html/2611.41659v1); all 53 H200 configurations appear in Appendix Tables D1–D2 (e.g., ultra-fast `GUI-Owl-1.5-2B` achieves 36.5 H-GATE at 0.47s).

- **Sharp drop from static saturation to real-time efficiency:** Models that already surpass humans on ScreenSpot-v2 and VisualWebBench (H-GATE 70–83.9 vs Human 66.7) plummet on SS-E—top H200 performer **Qwen3.5-397B-A17B** reaches only **43.0 H-GATE** (**42.2%** temporal Acc), followed closely by compact **UI-Venus-2-9B** (**41.4**), leaving a >23-point efficiency and >56-point accuracy gap behind human experts (**66.2** / **99.0%**).
- **Persistent temporal gap & thinking penalty:** Every configuration loses **5.5–14.3 points** between spatial `Acc-S` and valid-window `Acc`. Enabling extended thinking (`-T`) severely degrades efficiency: `Qwen3.5-9B-T` lifts `Acc-S` (28.6%→34.5%) yet balloons latency from 0.74s to **53.90s**, dropping valid `Acc` to 20.2% and crashing H-GATE from 36.4 to **11.4** (`Holo2-8B-T` similarly plunges from 35.8 to 20.3).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

ScreenSpot-Efficiency establishes a comprehensive, human-referenced standard for real-time GUI grounding efficiency, bounded by its open-loop replay protocol and open-weight model scope.

- **Limitations & confounders:** First, SS-E uses open-loop real-time video playback rather than live stateful execution, so it does not measure closed-loop recovery after a missed click (complementing IGG, AndroidDaily, and OSWorld 2.0). Second, all 38 tested models are open-weight checkpoints served via vLLM—proprietary commercial APIs are omitted—and H-GATE scores are intrinsically conditioned on GPU hardware, serving engine, and single-request batching. Third, platform coverage skews heavily toward desktop/laptop displays (93.6% vs 6.4% mobile/tablet). Fourth, observation-timing protocols interact with model speed when valid intervals open mid-clip.
- **Remaining gap & next control:** Extending human-referenced efficiency tracking to closed-loop reactive interfaces, expanding mobile time-sensitive tasks, and decomposing compute vs network latency for commercial API models under strict hardware-tagged tracks are clear next controls.
<!-- EVIDENCE:limitations:END -->
