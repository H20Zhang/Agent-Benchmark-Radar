# VisualWebArena: visually grounded multimodal web-agent benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-01-24` · [Original source](https://arxiv.org/html/2401.13649)<br>
> **GPT-4V (Image + Caps + SoM) — Overall SR: 16.37%** (best multimodal agent at release); **GPT-4 (Text-only AXTree) — Overall SR: 7.25%** (text-only control); **Human — Overall SR: 88.70%** (human reference)<br>
> <sub>Table 3, success rate (%) across all 910 VisualWebArena tasks (Classifieds, Reddit, Shopping) comparing Text-only, Caption-augmented, Multimodal, and Set-of-Marks (SoM) agents; human baseline is 88.70%. <em>Paper v2 Table 5 added GPT-4o (SoM) at 19.78%, and the official live leaderboard reached 54.0% (SGV / Gemini 2.5 Flash) by 2025–2026 across varied search, tool-learning, and observation setups.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](visualwebarena.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/visualwebarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · ↗ Transition · `2024-01-24` |
| **Core Focus** | Multimodal extension of WebArena with 910 visually grounded web tasks across Classifieds (65,955 listings), Shopping, and Reddit requiring image perception, OCR, multimodal input queries, and visual execution verification. |
| **Evaluation Facets** | `Web action execution` · `Visual grounding and element localization` · `Environment state verification` · `Long-horizon UI planning` · `Web and live search` · `Multimodal and GUI` · `Answer quality` · `Execution success` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2401.13649) · [💻 Code](https://github.com/web-arena-x/visualwebarena) · [🌐 Project](https://jykoh.com/vwa) · [🏆 Leaderboard](https://docs.google.com/spreadsheets/d/1M801lEpBbKSNwP-vDBkC_pF7LdyGU1f_ufZb_NWNBZQ/edit?gid=2044883967#gid=2044883967) · [📊 Results JSON](../data/results/visualwebarena.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/29940eb40e36ba67f0d2ceb5571ebbc299eee11b) |
| **Related Benchmarks** | [GUIOpsBench](guiopsbench.en.md) · [WebArena](webarena.en.md) · [OSWorld 2.0](osworld-2.en.md) · [HealthOpsBench](healthopsbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/visualwebarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/visualwebarena-light.svg" />
  <img alt="VisualWebArena primary-track score comparison chart (Success Rate (%))" src="../assets/charts/visualwebarena-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 11 recorded entries · 7 backbone models · Best recorded: 54% (SGV (SoM) / Gemini 2.5 Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/visualwebarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the ACL 2024 paper task curation, visual reward primitives, Tables 1–6, and Appendices A–E; verified the official GitHub repo and live Google Sheet leaderboard (2026-12-05). No experiment reproduction.

[arXiv:2401.13649v2](https://arxiv.org/html/2401.13649) · [Official code](https://github.com/web-arena-x/visualwebarena) · [Official VisualWebArena Leaderboard (2026-12-05)](https://docs.google.com/spreadsheets/d/1M801lEpBbKSNwP-vDBkC_pF7LdyGU1f_ufZb_NWNBZQ/edit?gid=2044883967#gid=2044883967)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

VisualWebArena (Koh et al., ACL 2024) directly addresses WebArena's text-only solvability by adding an OSClass-powered **Classifieds** marketplace (65,955 image-rich listings) alongside **Shopping**, **Reddit**, and offline Wikipedia to curate 910 visually grounded tasks from 314 templates.

- **Mandatory multimodal grounding:** Every task requires perceiving visual attributes, layouts, or embedded graphics—including **25.2%** (229 tasks) with interleaved reference images in the user prompt (e.g., adding a garment matching a photo to a wishlist), **17.1%** requiring in-image OCR, **8.7%** exact image matching, and **46 (5.1%) unachievable tasks** demanding explicit justification.
- **Compared to prior benchmarks & visual evaluators:** Relative to WebArena's text-based programmatic checks, VisualWebArena introduces `must_exclude`, VQA-based `eval_vqa`, and `eval_fuzzy_image_match` to grade visually open-ended outcomes, and pioneers Set-of-Marks (SoM) bounding-box overlays as a general multimodal browser observation.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

VisualWebArena systematically controls across four observation regimes and stratifies all 910 tasks by Easy, Medium, and Hard action and visual difficulty.

- **Controlled observation ablations:** The paper contrasts Text-only (AXTree), Caption-augmented (AXTree + BLIP-2-T5XL captions), Multimodal (screenshot + captions + AXTree), and Multimodal SoM (numbered visual marks + captions) over a 12-action browser API. Since September 2024, the official leaderboard has required submitted execution trajectories for auditability.
- **Search-budget & modality confounders:** Post-release leaderboard gains span distinct protocols—tree search (`ExACT R-MCTS` 33.7%), tool/verifier augmentation (`SGV / Gemini 2.5 Flash` 54.0%, `WALT / GPT-5` 52.9%), structured DOM captioning (`WebChallenger / GLM-4-32B` 48.7%), and pure pixel-only RL (`ViGoRL-7B` 11.2%)—requiring explicit separation of input modality and test-time compute.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Tables 3 & 5: Task success rate (%) across all 910 VisualWebArena tasks on Classifieds, Reddit, Shopping, and Overall across text-only, caption-augmented, multimodal, and Set-of-Marks (SoM) observations.

| Model & Observation Regime | Classifieds (%) | Reddit (%) | Shopping (%) | Overall (%) |
|---|---|---|---|---|
| GPT-4 (Text-only AXTree) | 5.56 | 4.76 | 9.23 | 7.25 |
| GPT-4 + BLIP-2-T5XL (Caption-aug) | 8.55 | 8.57 | 16.74 | 12.75 |
| Gemini-Pro (Image+Caps+AXTree) | 3.42 | 4.29 | 8.15 | 6.04 |
| GPT-4V (Image+Caps+AXTree) | 8.12 | 12.38 | 19.74 | 15.05 |
| GPT-4V (Image+Caps+SoM) | 9.83 | 17.14 | 19.31 | 16.37 |
| Gemini-Pro-1.5 (Image+Caps+SoM) | 5.98 | 12.86 | 14.59 | 11.98 |
| GPT-4o (Image+Caps+SoM) | 20.51 | 16.67 | 20.82 | 19.78 |
| Human | 91.07 | 87.10 | 88.39 | 88.70 |

Source: [Table 3 & Table 5 (Section 6)](https://arxiv.org/html/2401.13649).

- **Proving visual necessity:** In Table 3, text-only `GPT-4` collapses to **7.25%**, BLIP-2 captions lift it to 12.75%, raw visual screenshots reach 15.05% (`GPT-4V`), and Set-of-Marks reaches the release best of **16.37%** (with `GPT-4o + SoM` reaching 19.78% in Table 5)—still nearly 70 points behind the **88.70%** human baseline. Table 4 further pinpoints OCR tasks (13.4%) as harder than non-OCR tasks (16.9%).
- **Live leaderboard status (2026-12):** Whereas text-based WebArena surpassed 86%, VisualWebArena remains firmly unsolved in the climbing tier: `SGV / Gemini 2.5 Flash` leads at **54.0%** (Jul 2025), followed by `WALT / GPT-5` (**52.9%**, Oct 2025) and `WebChallenger / GLM-4-32B` (**48.7%**, Jun 2026), while standardized BrowserGym scaffolds peak at **33.7%** (`A3-Qwen3.5-9B`, Apr 2026).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

VisualWebArena has retained strong discriminative headroom longer than text-only WebArena, yet its three-site sandbox and hybrid visual evaluators impose clear interpretation limits.

- **Limitations & confounders:** First, three self-hosted sites cannot capture modern dynamic web apps, canvas/video widgets, or enterprise SaaS interfaces. Second, `eval_vqa` and `fuzzy_match` introduce automated-judge variance (and subsequent AgentRewardBench audits measured only 58.2% recall for VWA rule-based evaluators against human grading). Third, top leaderboard entries still rely heavily on SoM overlays, captions, or structured DOM rather than pure pixel perception.
- **Remaining gap & next coordinate:** Enforce strict separation between pixel-only and SoM/DOM tracks, audit visual evaluator recall against human ground truth, and pair VisualWebArena with open-web (**Online-Mind2Web**) and full desktop OS (**OSWorld-Verified**) suites.
<!-- EVIDENCE:limitations:END -->
