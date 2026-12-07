# WebVoyager: live-website multimodal web-agent benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-01-25` · [Original source](https://arxiv.org/html/2401.13919)<br>
> **WebVoyager (GPT-4V) — Human-Evaluated SR: 59.1%** (best under human expert evaluation); **WebVoyager (GPT-4V) — GPT-4V Auto-Eval SR: 57.1%** (auto-eval 3-run mean +/- 0.2%)<br>
> <sub>Table 1, overall task success rate (%) across 643 tasks on 15 live websites, separating human expert judgment from GPT-4V full-trajectory auto-evaluation (3-run mean +/- std, kappa=0.70). <em>Live websites drift over time and later vendor reports frequently prune 50–90 broken tasks and swap LLM judges, rendering 85%–94% self-reported numbers non-comparable across teams.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](webvoyager.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/webvoyager.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · ↗ Transition · `2024-01-25` |
| **Core Focus** | Live-web multimodal browser agent benchmark of 643 real-world non-login tasks across 15 popular websites (Amazon, Booking, GitHub, Google Flights/Maps, ArXiv, etc.), introducing Set-of-Marks live browsing and GPT-4V trajectory auto-evaluation. |
| **Evaluation Facets** | `Web action execution` · `Visual grounding and element localization` · `Dynamic UI and safety robustness` · `Web and live search` · `Multimodal and GUI` · `Answer quality` · `Execution success` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2401.13919) · [💻 Code](https://github.com/MinorJerry/WebVoyager) · [📊 Results JSON](../data/results/webvoyager.json) · [📚 Citations: 574](https://www.semanticscholar.org/paper/19261c6ad20c6c1e5585a8afcb88196173cbc8a6) |
| **Related Benchmarks** | [Online-Mind2Web](online-mind2web.en.md) · [ScreenSpot-Efficiency](screenspot-efficiency.en.md) · [IGG](igg.en.md) · [VisualWebArena](visualwebarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/webvoyager-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/webvoyager-light.svg" />
  <img alt="WebVoyager primary-track score comparison chart (Human-Evaluated SR (%))" src="../assets/charts/webvoyager-light.svg" width="100%" />
</picture>

<sub>Human-Evaluated SR (%) · 7 recorded entries · 4 backbone models · Best recorded: 59.1% (WebVoyager (Multimodal SoM) / GPT-4V) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/webvoyager.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the ACL 2024 paper 15-website benchmark construction, human and GPT-4V auto-evaluation protocols, Tables 1–4, error analysis, Limitations, and Ethics Statement; verified the official GitHub repo. No experiment reproduction.

[arXiv:2401.13919v4](https://arxiv.org/html/2401.13919) · [Official code](https://github.com/MinorJerry/WebVoyager)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

WebVoyager (He et al., ACL 2024) pushed multimodal web evaluation beyond Mind2Web's offline snapshots and WebArena's self-hosted clones onto **15 live public websites** (Allrecipes, Amazon, Apple, ArXiv, BBC News, Booking, Cambridge Dictionary, Coursera, ESPN, GitHub, Google Flights, Google Maps, Google Search, Hugging Face, Wolfram Alpha), curating 643 non-login tasks (40–45 per site) via Self-Instruct and manual verification.

- **Live SoM browsing & trajectory auto-evaluation:** Injecting JavaScript Set-of-Marks labels over live Selenium pages, WebVoyager pairs screenshots with element IDs for click, type, scroll, and navigation actions. Because live external sites lack backend database access, the paper pairs expert human trajectory grading with a `GPT-4V` full-trajectory auto-evaluator (85.3% human agreement, kappa=0.70).
- **Compared to prior benchmarks:** WebVoyager exposed real dynamic widgets (flight calendars, live search filters) that static clones omit, becoming the 2024–2025 industry favorite for live browser demos—while its site drift and judge false positives directly motivated the stricter **Online-Mind2Web** benchmark.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Comparability on WebVoyager depends heavily on evaluation date, intact task denominators, and pinned judge models.

- **Controlled paper protocol & judge self-bias:** Table 1 evaluates all 643 tasks across `GPT-4 (All Tools)`, `WebVoyager Text-only` (accessibility tree), and multimodal `WebVoyager` (`GPT-4V`), while Table 3 cross-evaluates `GPT-4V`, `Claude-3-Opus`, and `GPT-4o` as both agents and judges—exposing marked judge self-preference (`Claude-3-Opus` scores itself 61.6% vs. 52.8% by `GPT-4V`; `GPT-4o` scores itself 64.1% vs. 55.5% by `GPT-4V`).
- **Temporal & pruning confounders:** As live sites add bot checks, overhaul layouts, and expire date-based tasks, post-2024 vendor blogs reporting 85%–94% routinely drop 50–90 tasks and swap judges. Our structured ledger therefore pins the verified 643-task primary-paper tracks rather than mixing inconsistent pruned vendor denominators.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: Task Success Rate (%) across 643 tasks on 15 live websites (40–45 per site); first 3 rows use human expert trajectory labels, last 4 rows use GPT-4V full-trajectory auto-evaluation averaged over 3 runs.

| System & Evaluator | Amazon (%) | Booking (%) | GitHub (%) | Google Flights (%) | Google Search (%) | Overall (%) |
|---|---|---|---|---|---|---|
| GPT-4 (All Tools) [Human] | 17.1 | 22.7 | 48.8 | 2.4 | 60.5 | 30.8 |
| WebVoyager Text-only [Human] | 31.7 | 2.3 | 61.0 | 7.1 | 67.4 | 40.1 |
| WebVoyager (GPT-4V) [Human] | 58.5 | 43.2 | 63.4 | 59.5 | 76.7 | 59.1 |
| WebVoyager Text-only [GPT-4V Auto] | 43.1 | 2.3 | 63.4 | 7.1 | 75.2 | 44.3 |
| WebVoyager (GPT-4V) [GPT-4V Auto] | 52.9 | 32.6 | 59.3 | 51.6 | 77.5 | 57.1 |
| WebVoyager (Claude-3-Opus) [GPT-4V Auto] | 58.6 | 19.0 | 56.9 | 15.1 | 72.9 | 52.8 |
| WebVoyager (GPT-4o) [GPT-4V Auto] | 53.7 | 43.9 | 57.7 | 28.6 | 63.6 | 55.5 |

Source: [Table 1 (Section 5.2)](https://arxiv.org/html/2401.13919).

- **Multimodal necessity on live sites:** Under expert human evaluation, multimodal `WebVoyager (GPT-4V)` reaches **59.1%** overall SR, far ahead of `WebVoyager Text-only` (**40.1%**) and search-only `GPT-4 (All Tools)` (**30.8%**). The gap is starkest on widget-heavy travel sites—Booking (43.2% vs. 2.3%) and Google Flights (59.5% vs. 7.1%)—where text accessibility trees collapse.
- **Failure anatomy & judge limits:** Table 4 attributes failures to navigation getting stuck (44.4%), visual grounding errors (24.8%), hallucination (21.8%), and prompt misalignment (9.0%). Table 2 shows truncating to the last 1–3 screenshots drops judge-human agreement to 75.3%–81.3%, and Online-Mind2Web's later audit demonstrated high false-positive inflation in WebVoyager's auto-evaluator when agents hallucinate completion in their final text.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

WebVoyager served as a vital bridge to live-web multimodal browsing, but unstandardized task pruning and judge bias limit its reliability as an ongoing leaderboard.

- **Limitations & confounders:** First, it excludes authenticated/CAPTCHA workflows and omits drag actions and video understanding. Second, live public websites continuously shift DOMs, deploy bot protection, and invalidate time-anchored prompts. Third, the `GPT-4V` auto-evaluator exhibits cross-model self-preference and hallucination-driven false positives. Fourth, lacking a maintained centralized verification board, downstream papers evaluate incompatible pruned subsets.
- **Remaining gap & next coordinate:** Shift live-web evaluation to **Online-Mind2Web** (136 sites with Careerflow human verification and calibrated WebJudge), paired with reproducible sandboxed visual evaluation in **VisualWebArena**.
<!-- EVIDENCE:limitations:END -->
