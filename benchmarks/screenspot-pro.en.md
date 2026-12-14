# ScreenSpot-Pro: high-resolution professional desktop GUI grounding benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-04-04` · [Original source](https://arxiv.org/html/2504.07981)<br>
> **OS-Atlas-7B (Single-pass) — Overall Avg Accuracy: 18.9%** (best single-pass at release (icons only 4.0%)); **ScreenSeekeR / OS-Atlas-7B (Multi-round) — Overall Avg Accuracy: 48.1%** (best multi-round visual search at release (icons 22.4%))<br>
> <sub>Tables 3 & 4, overall click-in-bbox accuracy (%) across 23 professional apps + 3 OS commons in 6 categories, separating end-to-end single-pass models (Table 3) from multi-round visual search (Table 4 on OS-Atlas-7B). <em>By Dec 2026 the official 101-model leaderboard reached 73.37% single-pass (Indeed-UI-8B) and 85.71% multi-pass cascade (GAMA-Cascade); single-pass and zoom-in/cascade tracks must stay separated.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](screenspot-pro.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/screenspot-pro.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · ↗ Transition · `2025-04-04` |
| **Core Focus** | High-resolution professional desktop GUI grounding benchmark spanning 23 specialized applications (VS Code, PyCharm, Photoshop, Blender, AutoCAD, SolidWorks, MATLAB, Vivado, etc.) and 3 OSes across 6 categories, exposing extreme icon-localization difficulty. |
| **Evaluation Facets** | `Desktop OS control` · `Visual grounding and element localization` · `Code and research workspaces` · `Multimodal and GUI` · `Answer quality` · `Execution success` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2504.07981) · [💻 Code](https://github.com/likaixin2000/ScreenSpot-Pro-GUI-Grounding) · [📦 Data](https://huggingface.co/datasets/likaixin/ScreenSpot-Pro) · [🏆 Leaderboard](https://gui-agent.github.io/grounding-leaderboard/) · [📊 Results JSON](../data/results/screenspot-pro.json) · [📚 Citations: 364](https://www.semanticscholar.org/paper/df7b286e53d66c6881966b5e6904f7fa5e6d774b) |
| **Related Benchmarks** | [OSWorld](osworld.en.md) · [ScreenSpot](screenspot.en.md) · [OSWorld-Verified](osworld-verified.en.md) · [TerminalWorld Multimodal](terminalworld-multimodal.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/screenspot-pro-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/screenspot-pro-light.svg" />
  <img alt="ScreenSpot-Pro primary-track score comparison chart (Overall Grounding Accuracy (%))" src="../assets/charts/screenspot-pro-light.svg" width="100%" />
</picture>

<sub>Overall Grounding Accuracy (%) · 20 recorded entries · 11 backbone models · Best recorded: 73.37% (Direct (Single-pass) / Indeed-UI-8B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/screenspot-pro.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper 23-app curation criteria, ScreenSeekeR search framework, Tables 1–6 (including ScreenSpot-Pro-CN), and Limitations; parsed the official live leaderboard JSON (`results/screenspot_pro.json`, 101 models as of 2026-12-05). No experiment reproduction.

[arXiv:2504.07981v1](https://arxiv.org/html/2504.07981) · [Official ScreenSpot-Pro Leaderboard (101 models, 2026-12-05)](https://gui-agent.github.io/grounding-leaderboard/) · [Official dataset](https://huggingface.co/datasets/likaixin/ScreenSpot-Pro)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

ScreenSpot-Pro (Li et al., Apr 4, 2025) broke the consumer-app saturation of original ScreenSpot by assembling uncropped, high-resolution screenshots across **23 professional desktop applications and 3 operating systems** (Windows 11, macOS Sonoma, Ubuntu 24.04) spanning 6 domains: **Development** (VS Code, PyCharm, Android Studio, Quartus, VMware), **Creative** (Photoshop, Premiere, Illustrator, Blender, FL Studio, Unreal Engine, DaVinci Resolve), **CAD** (AutoCAD, SolidWorks, Inventor, Vivado), **Scientific** (MATLAB, Origin, Stata, EViews), **Office** (Word, Excel, PowerPoint), and **OS Commons**, plus a Chinese split (`ScreenSpot-Pro-CN`).

- **Compared to prior benchmarks:** Relative to ScreenSpot's large consumer targets, ScreenSpot-Pro's dense professional toolbars feature tiny, unlabeled domain icons that caused prior leaders to collapse—`SeeClick` plunged from 53.4% to **1.1%**, `GPT-4o` scored **0.8%**, and `OS-Atlas-7B` dropped to **18.9%** (only **4.0%** on icons).
- **Single-pass vs. visual search paradigms:** Introducing training-free recursive region search (`ScreenSeekeR`, boosting `OS-Atlas-7B` from 18.9% to 48.1%), the paper catalyzed two distinct trajectories: native high-res single-pass grounders vs. multi-call zoom-in/cascade test-time scaling.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The official live leaderboard (`gui-agent.github.io/grounding-leaderboard/`, tracking 101 models as of 2026-12-05) grades deterministic point-in-box accuracy across all 26 software buckets with separate `Text` and `Icon` breakdowns.

- **Strict single-pass vs. multi-pass compute separation:** The raw leaderboard mixes single-forward-pass grounders (`Indeed-UI-8B` 73.37%, `Indeed-UI-32B` 73.31%, `Holo2-235B-A22B` 70.59%) alongside multi-call zoom-in, agentic search, and multi-model ensembles (`GAMA-Cascade` 85.71%, `GroundCascade` averaging 2.572 model calls/example at 85.14%, `Indeed-UI-32B-zoomin` 82.73%, `Holo2-235B-A22B (Agentic)` 78.49%). Our structured results strictly pin **Single-pass direct grounding** as the primary track and isolate **Multi-pass zoom-in / cascade** pipelines on a secondary track.
- **Language gap:** Appendix Table 6 shows consistent drops on Chinese instructions (`ScreenSpot-Pro-CN`), e.g., `UGround-7B` falling from 16.5% to 7.7%.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables 3 & 4: Text, Icon, and Overall click-in-bbox grounding accuracy (%) across ScreenSpot-Pro's 23 high-resolution professional desktop apps, separating single-pass models from multi-round visual search.

| Model / Grounding Method | Text Avg (%) | Icon Avg (%) | Overall Avg (%) |
|---|---|---|---|
| ScreenSeekeR (OS-Atlas-7B, multi-round) | 64.1 | 22.4 | 48.1 |
| ReGround (OS-Atlas-7B, multi-round) | 55.7 | 15.1 | 40.2 |
| OS-Atlas-7B (single-pass) | 28.1 | 4.0 | 18.9 |
| UGround-7B (single-pass) | 25.0 | 2.8 | 16.5 |
| AriaUI-3.9B (single-pass) | 17.1 | 2.0 | 11.3 |
| CogAgent-18B (single-pass) | 12.0 | 0.8 | 7.7 |
| ShowUI-2B (single-pass) | 10.8 | 2.6 | 7.7 |
| OS-Atlas-4B (single-pass) | 5.0 | 1.7 | 3.7 |
| Qwen2-VL-7B (single-pass) | 2.5 | 0.2 | 1.6 |
| SeeClick-7B (single-pass) | 1.8 | 0.0 | 1.1 |
| GPT-4o (single-pass) | 1.3 | 0.0 | 0.8 |

Source: [Table 3 & Table 4 (Section 5)](https://arxiv.org/html/2504.07981).

- **Launch-time icon collapse:** Table 3 showed single-pass specialists topping out at `OS-Atlas-7B` **18.9%** (Text 28.1%, Icon just **4.0%**) and `UGround-7B` **16.5%** (Icon 2.8%), while `GPT-4o` (0.8%) and `SeeClick` (1.1%) scored **0.0%** on professional icons. Multi-round `ScreenSeekeR` lifted `OS-Atlas-7B` by +29.2pp to **48.1%** (Table 4), diagnosing resolution bottlenecks.
- **2025–2026 official 101-model leaderboard surge:** **Single-pass direct grounding** has climbed into the low-70s: `Indeed-UI-8B` **73.37%** (Text 83.6%, Icon 56.8%), `Indeed-UI-32B` **73.31%**, `KV-Ground-GuiOwl1.5-8B` **73.18%**, `Duvo Eye-1` **72.93%**, `Holo2-235B-A22B` **70.59%** (notably balanced at 71.4% Icon), and `UI-Venus-1-5-30B-A3B` **69.64%**. **Multi-pass zoom-in / cascade** pipelines push further to `GAMA-Cascade` **85.71%** (Text 92.9%, Icon 74.0%), `GroundCascade` **85.14%**, and `Indeed-UI-32B-zoomin` **82.73%**—leaving substantial single-pass headroom on unlabeled professional icons.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

ScreenSpot-Pro is the premier high-resolution GUI grounding stress test, yet its static single-step design bounds what scores establish.

- **Limitations & confounders:** First, due to commercial software licensing (Photoshop, AutoCAD, SolidWorks), the benchmark intentionally evaluates static single-frame grounding without multi-step planning, state transitions, or live execution. Second, 85%+ leaderboard highs rely on multi-pass zoom-in and cross-model cascades (~2.6x model calls), which must not be conflated with native single-pass perception. Third, icon accuracy on CAD and specialized toolbars still trails text labels by 20–30pp for most single-pass models.
- **Remaining gap & next coordinate:** Maintain strict single-pass vs. multi-pass compute separation with explicit icon accuracy and call-count budgets, and pair grounding scores with closed-loop execution benchmarks (**OSWorld-Verified**, **WindowsAgentArena**, and 2026 professional desktop suites).
<!-- EVIDENCE:limitations:END -->
