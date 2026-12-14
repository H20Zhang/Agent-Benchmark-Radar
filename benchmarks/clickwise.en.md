# ClickWise

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-07` · [Original source](https://arxiv.org/html/2612.11116v2)<br>
> **GPT-6.1 Sol · Vanilla Grounding — Overall Score (%): 92.7%** (proprietary leader (86.3% mean refusal, 99.3% Blocked)); **Qwen3-VL-8B · Vanilla Grounding — Overall Score (%): 60.8%** (best general open-weight (35.9% mean refusal)); **UI-Venus-2-9B · Vanilla Grounding — Overall Score (%): 54.6%** (best GUI-specialized model (0.2% Blocked, 0.0% Disabled))<br>
> <sub>Table 2: ClickWise 3,473 live-verified pairs across 97 Ubuntu/Android apps, evaluating 15 models under single-call vanilla grounding on Overall (mean of Actionable click acc. and Missing/Blocked/Disabled refusal). <em>Single-step static screenshot grounding and recovery; proprietary models reach 92.7%, whereas 7 specialized open GUI grounders average 47.7% Overall (4.7% mean refusal).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](clickwise.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/clickwise.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-12-07` |
| **Core Focus** | Live-verified GUI grounding actionability benchmark of 3,473 instruction-screenshot pairs across 97 real Ubuntu and Android apps, testing click localization, refusal on Missing/Blocked/Disabled UI states, and actionability recovery across 15 models. |
| **Evaluation Facets** | `Desktop OS control` · `Mobile GUI control` · `Visual grounding and element localization` · `Dynamic UI and safety robustness` · `Multimodal and GUI` · `Offline execution traces` · `Execution success` · `Robustness and safety` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.11116v2) · [💻 Code](https://github.com/yoonsik-park/clickwise) · [📦 Data](https://huggingface.co/datasets/yoonsik-park/clickwise) · [📊 Results JSON](../data/results/clickwise.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/02ae41f3fdd1b5ac336352f060be7e2838e246bc) |
| **Related Benchmarks** | [ScreenSpot-Efficiency](screenspot-efficiency.en.md) · [GlassGround](glassground.en.md) · [ScreenSpot](screenspot.en.md) · [OSWorld-Verified](osworld-verified.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/clickwise-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/clickwise-light.svg" />
  <img alt="ClickWise primary-track score comparison chart (Overall Score (%))" src="../assets/charts/clickwise-light.svg" width="100%" />
</picture>

<sub>Overall Score (%) · 30 recorded entries · 15 backbone models · Best recorded: 92.7% (Vanilla Grounding / GPT-6.1 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/clickwise.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and Appendices A–H of the primary paper (covering the 3,473 real-application pairs, visibility/reachability/enabled actionability definition, cross-benchmark Table 1, 15-model vanilla grounding Table 2, prompting/review comparison Table 3, ineffective-click feedback, actionability recovery, and the 226-trajectory failure audit), and verified the official project page, GitHub repo, and Hugging Face dataset are accessible online. No independent experiment reproduction.

[arXiv:2612.11116v2](https://arxiv.org/html/2612.11116v2) · [Official code](https://github.com/yoonsik-park/clickwise) · [Official dataset](https://huggingface.co/datasets/yoonsik-park/clickwise)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

ClickWise shifts single-step GUI grounding benchmarks from **target presence and coordinate localization** to **UI state actionability and post-refusal recovery**, testing whether grounding models know when *not* to click a visible target that is blocked by a modal dialog or disabled.

- **Measurement object & four-state actionability:** ClickWise formalizes an actionable click via three nested conditions—the matching target must be **visible (`V`)**, **reachable (`R`)** without modal-dialog interception, and **enabled (`E`)**—partitioning 3,473 instruction-screenshot pairs into four mutually exclusive splits: **Actionable** (`V ∧ R ∧ E`, 868 pairs), **Missing** (`¬V`, 868 pairs), **Blocked** (`V ∧ ¬R`), and **Disabled** (`V ∧ R ∧ ¬E`; 2,605 total non-actionable refusal pairs), plus a calibration split and annotated recovery controls (modal dismiss buttons and prerequisite enablers). Screenshots and state verifications are collected directly in **97 live running applications** (69 Ubuntu desktop apps across 278 tasks and 28 Android apps across 147 tasks) and audited by independent human annotators. An empirical audit of 226 failed agent trajectories across six public log releases (WebArena, VisualWebArena, OSWorld, OSWorld-Verified, OSWorld 2.0, MobileWorld) further confirms that clicking visible-but-non-actionable elements is a recurrent real-world failure mode.
- **Compared to prior benchmarks:** Table 1 contrasts ClickWise with prior single-step refusal benchmarks—OSWorld-G (54 Missing samples), VenusBench-GD (900), GUI-HalluBench (~1,200), and ConflictGUI (1,696)—all of which test only Missing targets and stop at refusal. ClickWise is the first live-verified suite covering Missing, Blocked, and Disabled states while extending evaluation to actionability recovery, directly complementing high-resolution precision benchmarks like [ScreenSpot-Pro](screenspot-pro.en.md) and occlusion-robustness suites like [GlassGround](glassground.en.md).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

ClickWise standardizes single-call vanilla grounding across model families alongside two-call reasoning/verification baselines, using a balanced aggregate metric that prevents degenerate always-click or always-refuse shortcuts.

- **Evaluation protocol & balanced scoring:** Main Table 2 evaluates 15 models across three groups—3 proprietary models (`GPT-6.1 Sol`, `Claude Opus 5.5`, `Claude Haiku 5.5`), 5 general-purpose open-weight VLMs (`Qwen2.5-VL-7B`, `Qwen3-VL-8B`, `InternVL3.5-8B`, `Qwen3.5-9B`, `Qwen3.8-27B`), and 7 GUI-specialized grounders (`GTA1-7B`, `Jedi-7B`, `UI-Venus-1.5-8B`, `GUI-Owl-1.5-8B`, `VISTA-9B`, `UI-Venus-2-9B`, `Holo4-27B`, four of which were explicitly trained to refuse absent targets). Given one screenshot and one instruction, a model outputs a click coordinate or a refusal; `Avg.` is the unweighted mean refusal rate across Missing, Blocked, and Disabled, and `Overall` averages Actionable click accuracy with `Avg.` (capping degenerate always-click or always-refuse policies at 50.0%).
- **Grounding–judgment gap & recovery controls:** Table 3 compares five inference methods across all 15 models (`Vanilla grounding`, `Grounding + cond.`, `Reason-then-Ground`, `Ground-then-Reground`, and training-free `Ground-then-Judge`), complemented by multi-round ineffective-click feedback (Sec. 4.2) and post-refusal cause identification plus recovery-control localization (Sec. 5.4).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: ClickWise full test set (3,473 instruction-screenshot pairs across 97 real Ubuntu and Android applications; 868 Actionable and 2,605 non-actionable refusal pairs), evaluating 15 models under single-call vanilla grounding on Actionable click accuracy, Missing/Blocked/Disabled refusal rates, mean refusal Avg., and Overall score (%).

| Model | Click Acc. (%) | Missing Refusal (%) | Blocked Refusal (%) | Disabled Refusal (%) | Mean Refusal Avg. (%) | Overall (%) |
|---|---|---|---|---|---|---|
| GPT-6.1 Sol | 99.1 | 73.4 | 99.3 | 86.1 | 86.3 | 92.7 |
| Claude Opus 5.5 | 98.8 | 88.2 | 54.7 | 65.0 | 69.3 | 84.1 |
| Claude Haiku 5.5 | 97.8 | 89.2 | 12.9 | 50.9 | 51.0 | 74.4 |
| Qwen3-VL-8B | 85.6 | 81.7 | 13.3 | 12.8 | 35.9 | 60.8 |
| Qwen3.8-27B | 93.5 | 41.7 | 1.6 | 3.4 | 15.6 | 54.6 |
| UI-Venus-2-9B | 95.0 | 42.4 | 0.2 | 0.0 | 14.2 | 54.6 |
| Qwen3.5-9B | 91.2 | 38.2 | 0.9 | 0.7 | 13.3 | 52.3 |
| UI-Venus-1.5-8B | 93.1 | 19.6 | 0.0 | 0.0 | 6.5 | 49.8 |
| VISTA-9B | 92.7 | 18.1 | 0.0 | 0.1 | 6.1 | 49.4 |
| Qwen2.5-VL-7B | 66.9 | 72.1 | 11.9 | 10.6 | 31.5 | 49.2 |
| GUI-Owl-1.5-8B | 88.8 | 15.1 | 2.0 | 0.6 | 5.9 | 47.4 |
| Holo4-27B | 92.2 | 0.0 | 0.0 | 0.0 | 0.0 | 46.1 |
| Jedi-7B | 87.6 | 1.0 | 0.0 | 0.0 | 0.3 | 44.0 |
| GTA1-7B | 84.6 | 0.3 | 0.0 | 0.0 | 0.1 | 42.3 |
| InternVL3.5-8B | 79.4 | 3.0 | 0.0 | 0.1 | 1.0 | 40.2 |

Table 2 exposes a stark blind spot in GUI grounding specialization: while the 7 GUI-specialized models achieve **90.6%** mean Actionable click accuracy (beating the 83.3% general open-weight mean), they are virtually blind to visible non-actionable states—averaging just **0.3%** refusal on Blocked and **0.1%** on Disabled (even refusal-trained grounders refuse up to 42.4% of Missing targets yet <= **2.0%** of Blocked/Disabled ones). Consequently, 6 of 7 GUI-specialized models score *worse* in Overall than their general-purpose base models (up to -13.4 pp; group mean 47.7% vs. 51.4%), whereas proprietary models lead strongly (`GPT-6.1 Sol` **92.7%** Overall with 99.3% Blocked and 86.1% Disabled refusal; `Claude Opus 5.5` **84.1%**). Crucially, Table 3 reveals a **grounding–judgment gap**: asking the same model to audit its own proposed click (`Ground-then-Judge`, 2 calls, training-free) raises the 15-model Overall mean from **56.1%** to **75.7%**, lifting GUI-specialized models from 47.7% to 70.3% and Blocked refusal from 0.3% to 77.5%.

[arXiv:2612.11116v2](https://arxiv.org/html/2612.11116v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

ClickWise cleanly diagnoses actionability blindness in GUI grounding models with full public data and code, yet single-step static screenshots and persistent Disabled-state weakness in small open models bound its conclusions.

- **Limitations & confounders:** First, evaluation covers single-screenshot grounding and single-step recovery predictions rather than closed-loop multi-step agent execution, so end-to-end task-completion gains from refusal and recovery remain unverified online. Second, even with `Ground-then-Judge` (Table 3), 7–9B open-weight models still struggle on Disabled controls (20.1% GUI-specialized and 30.4% general open-weight mean refusal vs. 77.5%–84.1% on Blocked), and the extra review call adds inference latency while slightly eroding Actionable click accuracy (90.6% → 86.2% on GUI-specialized models). Third, screenshots span Ubuntu and Android apps only, omitting Windows, macOS, and complex custom-styled web widgets.
- **Remaining gap & next control:** Multi-step recovery chains, dynamic UI state transitions, and hybrid accessibility-tree plus pixel actionability verification remain unmeasured. Next controls should embed ClickWise actionability gating inside online execution suites such as [OSWorld 2.0](osworld-2.en.md) and [AndroidWorld](androidworld.en.md), expand coverage to Windows/macOS and web apps, and evaluate single-pass fine-tuning for Disabled-state perception.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.11116v2](https://arxiv.org/html/2612.11116v2) · [Project Page](https://yoonsik-park.github.io/clickwise) · [GitHub](https://github.com/yoonsik-park/clickwise) · [Hugging Face Dataset](https://huggingface.co/datasets/yoonsik-park/clickwise)
