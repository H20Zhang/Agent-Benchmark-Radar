# ScreenSpot: foundational cross-platform visual GUI grounding benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-01-17` · [Original source](https://arxiv.org/html/2401.10935)<br>
> **SeeClick (9.6B) — Overall Avg Accuracy: 53.4%** (Mobile Text 78.0% / Desktop Icon 30.0%); **CogAgent (18B) — Overall Avg Accuracy: 47.4%** (best prior GUI baseline); **GPT-4V — Overall Avg Accuracy: 16.2%** (general closed baseline)<br>
> <sub>Table 1, pure-screenshot zero-HTML click-in-bbox accuracy (%) across all 6 ScreenSpot splits (Mobile/Desktop/Web x Text/Icon-Widget) comparing 6 general and GUI-specific LVLMs. <em>ScreenSpot targets standard consumer interfaces and has since approached ~90% saturation by GUI-specialized VLMs, with later audits noting bounding-box label noise fixed in ScreenSpot-v2.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](screenspot.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/screenspot.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🏛️ Foundation · `2024-01-17` |
| **Core Focus** | Foundational cross-platform GUI visual grounding benchmark spanning 600+ screenshots and 1,200+ instructions across Mobile (iOS/Android), Desktop (macOS/Windows), and Web, decomposing text vs. icon/widget localization. |
| **Evaluation Facets** | `Desktop OS control` · `Web action execution` · `Mobile GUI control` · `Visual grounding and element localization` · `Web and live search` · `Multimodal and GUI` · `Answer quality` · `Execution success` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2401.10935) · [💻 Code](https://github.com/njucckevin/SeeClick) · [📦 Data](https://huggingface.co/datasets/rootsautomation/ScreenSpot) · [📊 Results JSON](../data/results/screenspot.json) · [📚 Citations: 797](https://www.semanticscholar.org/paper/f9b39a6a7e40986b46f7796f3a805d70d7e3931a) |
| **Related Benchmarks** | [ScreenSpot-Efficiency](screenspot-efficiency.en.md) · [OS-Omni](os-omni.en.md) · [ClickWise](clickwise.en.md) · [VisualWebArena](visualwebarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/screenspot-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/screenspot-light.svg" />
  <img alt="ScreenSpot primary-track score comparison chart (Average Grounding Accuracy (%))" src="../assets/charts/screenspot-light.svg" width="100%" />
</picture>

<sub>Average Grounding Accuracy (%) · 6 recorded entries · 4 backbone models · Best recorded: 53.4% (Direct · SeeClick-9.6B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/screenspot.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the SeeClick (ACL 2024) paper ScreenSpot annotation protocol, Table 1 main grounding results, Tables 2–5 downstream agent validation, Limitations, and Appendices B–C; verified the official repo and HuggingFace dataset. No experiment reproduction.

[arXiv:2401.10935v2](https://arxiv.org/html/2401.10935) · [Official code](https://github.com/njucckevin/SeeClick) · [Public dataset mirror](https://huggingface.co/datasets/rootsautomation/ScreenSpot)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Introduced alongside SeeClick (Cheng et al., ACL 2024), ScreenSpot moved GUI grounding beyond legacy 2017 Android-only corpora (Rico) by creating the first cross-platform pure-vision benchmark spanning **Mobile (iOS, Android)**, **Desktop (macOS, Windows)**, and **Web (WebArena sites)**.

- **Cross-platform curation & text/icon decomposition:** Four experienced CS graduate annotators captured 600+ everyday English GUI screenshots and labeled 1,200+ actionable bounding boxes with natural-language commands, explicitly stratifying targets into **Text** elements versus **Icon/Widget** elements. Relative to prior end-to-end benchmarks that entangled perception and multi-step planning, what changed here is isolating pixel-to-coordinate grounding as a standalone diagnostic axis.
- **Causal link to downstream agents:** Tables 2–5 demonstrate that grounding pretraining measured on ScreenSpot transfers directly to pure-vision execution across MiniWoB (48.4% -> 67.0%), AITW (54.3% -> 59.3%), and HTML-free Mind2Web (Cross-Task Step SR 13.3% -> 25.5%), establishing the modern modular grounder-vs-planner evaluation paradigm.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

ScreenSpot uses a deterministic point-in-box evaluation protocol with strictly screenshot-only input (no HTML, DOM, or accessibility trees).

- **Scoring & output formats:** Given a raw screenshot and English instruction, models predict a normalized `[0, 1]` click point (or bounding-box center, as for CogAgent); a prediction is counted correct if the point falls inside the annotated target box, reporting per-split accuracy across all 6 cells plus their unweighted average.
- **Comparison controls:** Each baseline uses its officially recommended grounding prompt. Crucially, subsequent work (OS-Atlas) released a cleaned **ScreenSpot-v2** fixing ~11% annotation errors and duplicates in v1, so post-2024 grounding numbers must always distinguish ScreenSpot v1 from ScreenSpot-v2 and specify whether multi-pass zoom-in was used.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: Pure-vision click-in-bbox grounding accuracy (%) across ScreenSpot's 600+ screenshots and 1,200+ English instructions, stratified by Mobile / Desktop / Web and Text vs. Icon/Widget plus 6-split Average.

| LVLM (Size) | Mobile Text (%) | Mobile Icon (%) | Desktop Text (%) | Desktop Icon (%) | Web Text (%) | Web Icon (%) | Average (%) |
|---|---|---|---|---|---|---|---|
| MiniGPT-v2 (7B) | 8.4 | 6.6 | 6.2 | 2.9 | 6.5 | 3.4 | 5.7 |
| Qwen-VL (9.6B) | 9.5 | 4.8 | 5.7 | 5.0 | 3.5 | 2.4 | 5.2 |
| GPT-4V | 22.6 | 24.5 | 20.2 | 11.8 | 9.2 | 8.8 | 16.2 |
| Fuyu (8B) | 41.0 | 1.3 | 33.0 | 3.6 | 33.9 | 4.4 | 19.5 |
| CogAgent (18B) | 67.0 | 24.0 | 74.2 | 20.0 | 70.4 | 28.6 | 47.4 |
| SeeClick (9.6B) | 78.0 | 52.0 | 72.2 | 30.0 | 55.7 | 32.5 | 53.4 |

Source: [Table 1 (Section 5.1)](https://arxiv.org/html/2401.10935).

- **Icon grounding cliff & pretraining gains:** Table 1 exposes severe coordinate-grounding failure in early general LVLMs—`Qwen-VL` (5.2%), `MiniGPT-v2` (5.7%), and `GPT-4V` (16.2%)—while `Fuyu (8B)` reaches 33%–41% on text yet collapses to **1.3%–4.4%** on icons/widgets. After 1M-sample web/mobile grounding pretraining, `SeeClick (9.6B)` reaches **53.4%** overall, outperforming the larger `CogAgent (18B)` (47.4%) with notable icon gains (52.0% / 30.0% / 32.5%).
- **Subsequent saturation:** Rapid scaling of GUI grounding corpora (OS-Atlas, UGround, Qwen2.5-VL, UI-TARS) subsequently pushed standard consumer-app ScreenSpot into the 82%–91% saturation regime, motivating high-resolution professional benchmarks like **ScreenSpot-Pro**.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

ScreenSpot laid the foundation for visual GUI grounding, but moderate-resolution static consumer screens no longer separate frontier multimodal models.

- **Limitations & confounders:** First, consumer apps at standard resolutions feature relatively large, salient targets with modest layout clutter. Second, single-frame click accuracy omits dragging, double-clicking, dynamic hover menus, and multi-step planning. Third, v1 contains English-only instructions and ~11% box/ambiguity noise later patched in ScreenSpot-v2. Fourth, strong static grounding does not guarantee end-to-end task completion.
- **Remaining gap & next coordinate:** Stress-test ultra-high-resolution dense professional UIs (IDEs, CAD, creative suites) on **ScreenSpot-Pro**, and verify closed-loop grounding-plus-planning inside **OSWorld-Verified**, **AndroidWorld**, and **VisualWebArena**.
<!-- EVIDENCE:limitations:END -->
