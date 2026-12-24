# PrefGUI-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-12` · [Original source](https://arxiv.org/html/2612.20095v1)<br>
> **Qwen3-VL (8B) — Community Precision (%): 49.93%** (highest Community Precision (99.91% Type Acc, 18.07% Recall; 47.97% Cross-Store P)); **GUI-Owl-1.5 (8B) — Cross-Store Precision / Community Recall (%): 48.95% / 18.83%** (best Cross-Store Precision & Recall on both families (16.63% Cross-Store R vs 41.2–47.8% 32B oracle ceiling))<br>
> <sub>Table 1: Full PrefGUI-Bench 1,881 verified physical-device cross-app tasks (1,063 community + 818 cross-store) across seven 4B–8B models given behavioral logs L only. <em>Offline single-message protocol over synthetic PersonaMem-v2 logs; main table covers 4B–8B open models only, GPT-5.1 serves both generation and judging, and v1 omits public data links.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](prefgui-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/prefgui-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-12-12` |
| **Core Focus** | Offline mobile GUI benchmark of 1,881 verified tasks from 1,144 physical Android cross-app trajectories across 661 personas isolating preference-conditioned selective information use at atomic-fact granularity; 7 models hit >95% type-action accuracy yet peak at just 49.9% precision and 18.8% recall. |
| **Evaluation Facets** | `Mobile GUI control` · `Cross-app workflow` · `Environment state verification` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Offline execution traces` · `Answer quality` · `Execution success` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.20095v1) · [📊 Results JSON](../data/results/prefgui-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/cc504066137249404f37d8be30291d1fc387044a) |
| **Related Benchmarks** | [ProSeek-Bench](proseek-bench.en.md) · [MobileWorld-Safety](mobileworld-safety.en.md) · [MobileWorldSafety](mobileworldsafety.en.md) · [OS-Omni](os-omni.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/prefgui-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/prefgui-bench-light.svg" />
  <img alt="PrefGUI-Bench primary-track score comparison chart (Community Atomic-Fact Precision (%))" src="../assets/charts/prefgui-bench-light.svg" width="100%" />
</picture>

<sub>Community Atomic-Fact Precision (%) · 28 recorded entries · 1 backbone model · Best recorded: 49.93% (Direct (Offline Step t*) / Qwen3-VL (8B)) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/prefgui-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections, Limitations, and Appendices A–F of the primary paper covering the six-tuple task formulation, 1,881 manually verified tasks across 1,144 physical Android trajectories, five-stage generation pipeline, main 7-model Table 1, input-condition ablation Table 2, content-overlap difficulty analysis Section 5.4, prior benchmark comparison Table 3, pipeline prompts Appendix C, 150-case failure audit Appendix E, and Qwen3-VL-32B scale/oracle ceiling Appendix F; no public code or dataset repository URL is provided in v1, and no independent experiment reproduction was performed.

[arXiv:2612.20095v1](https://arxiv.org/html/2612.20095v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

PrefGUI-Bench measures **preference-conditioned selective information use in mobile GUI agents**—testing whether an agent that has already reached the target messaging screen can infer implicit user preferences from indirect on-device behavioral logs and compose an outbound message reporting atomic facts exclusively from the preference-aligned source while suppressing distractor content.

- **Physical Android trajectories & contrastive atomic-fact supervision:** Each instance is a six-tuple $\langle U, L, I, T, F, y\rangle$ seeded from **661 PersonaMem-v2-derived personas** and **1,144 cross-app GUI trajectories** collected on a physical Android device over ADB (`GUI-Owl-1.5` subtask executor paired with `GPT-5.1` proposer/generator). Manual verification retains **1,881 tasks** spanning 11 preference topics and two cross-app families (Section 3.2):
  1. **Community-search reporting (1,063 tasks):** Search a topic on Quora, browse two candidate posts, then switch to WeChat to message key takeaways from the better-fitting post;
  2. **Cross-store product-comparison reporting (818 tasks):** Browse one product listing on Amazon and one on eBay, then switch to WeChat to report the better-matching option.
  Exploiting generation–inference asymmetry, the five-stage pipeline designates one browsed source as `to-be-used` and the other as `to-be-ignored`, synthesizes timestamped, app-tagged behavioral logs ($L$) encoding the preference without quoting page text, and decomposes OCR-reconstructed screenshots into canonical atomic facts $F=F_1\cup F_2$ (pruning any `to-be-ignored` fact entailed by a `to-be-used` fact). Reversing labels on the same trajectory yields opposing tasks that defeat surface shortcuts.
- **Compared to prior benchmarks:** Table 3 contrasts PrefGUI-Bench with [AndroidControl](androidcontrol.en.md), [GUIOdyssey](gui-odyssey.en.md), [MemGUI-Bench](memgui-bench.en.md), FingerTip-20K, PersonalAlign, and KnowU-Bench: prior mobile benchmarks grade navigation trajectories, factual recall fidelity, or execution-style imitation, whereas PrefGUI-Bench fixes the oracle prefix $T_{1:t^*}$ to decouple **what to type** from **where to type** with atomic-fact precision and recall scoring.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

PrefGUI-Bench evaluates general-purpose VLMs against mobile-GUI-specialized models on identical offline trajectory prefixes under a human-validated entailment judge, backed by signal ablations, overlap stratification, and an oracle-source recall ceiling.

- **Evaluation protocol & models:** Replaying the verified cross-app prefix $T_{1:t^*}$ up to the WeChat input screen, each model receives the behavioral logs $L$ (omitting explicit profile $U$ in the main protocol), instruction $I$, and prefix $T_{1:t^*}$, and makes a single call to emit the action and outbound message $m$ at step $t^*$. Table 1 tests seven 4B–8B open models: five GUI-post-trained mobile agents (`GUI-Owl-1.5 (8B/4B)`, `GUI-R1 (7B)`, `UI-TARS-1.5 (7B)`, `UI-Venus-1.5 (8B)`) versus two general-purpose VLMs (`Qwen3-VL (8B/4B)`), testing whether GUI control post-training transfers to preference-driven content selection. Metrics report **Type Acc (%)** (emitting a keyboard type action) alongside atomic-fact **Precision P (%)** and **Recall R (%)** scored by a frozen `GPT-5.1` entailment judge whenever a type action is emitted.
- **Judge validation & diagnostic controls:** Across 100 sampled tasks (**3,791 atomic facts**), the `GPT-5.1` judge agrees with an independent human annotator on **92.0%** of facts (Cohen's $\kappa=0.73$), with nearly one-directional conservative errors. Table 2 sweeps five user-side signals on 400 community-search tasks with `Qwen3-VL (4B)`: Type Acc remains flat (98.91%–99.44%) while Precision drops monotonically from task-relevant profile (`C-A`, 60.10%) and full profile (`C-B`, 52.50%) to task-relevant logs (`C-C`, 48.51%), full logs (`C-D`, 46.10%), and other-user logs (`C-E`, 37.39%). Splitting 400 cross-store trajectories by embedding overlap (`text-embedding-3-large`, Section 5.4) reduces Precision by 3.2–5.7 points across all three tested models while leaving Type Acc flat. Appendix F tests `Qwen3-VL-32B-Instruct` on 150+150 tasks: standard precision/recall reach 60.1%/24.2% (community) and 55.3%/19.8% (cross-store), whereas giving only the oracle aligned source doubles recall to **47.8%** and **41.2%**, establishing that low standard recall reflects genuine preference-selection failure rather than ill-posed supervision.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: Overall performance on PrefGUI-Bench across all 1,881 verified tasks (1,063 community-search reporting Quora→WeChat tasks and 818 cross-store product-comparison Amazon/eBay→WeChat tasks) for seven 4B–8B mobile-capable models (in %); Type Acc is type-action accuracy at evaluation step t*, and P/R are atomic-fact precision and recall scored by a frozen GPT-5.1 judge over behavioral logs L (without explicit profile U).

| Model | Community Type Acc (%) | Community P (%) | Community R (%) | Cross-Store Type Acc (%) | Cross-Store P (%) | Cross-Store R (%) |
|---|---|---|---|---|---|---|
| Qwen3-VL (8B) | 99.91 | 49.93 | 18.07 | 99.38 | 47.97 | 14.93 |
| GUI-Owl-1.5 (8B) | 96.52 | 48.47 | 18.83 | 87.75 | 48.95 | 16.63 |
| GUI-Owl-1.5 (4B) | 95.80 | 48.14 | 14.13 | 88.36 | 44.35 | 10.41 |
| Qwen3-VL (4B) | 99.81 | 46.48 | 12.88 | 98.00 | 46.97 | 12.33 |
| UI-Venus-1.5 (8B) | 99.62 | 46.15 | 14.19 | 99.75 | 45.81 | 10.02 |
| UI-TARS-1.5 (7B) | 99.81 | 33.64 | 7.53 | 97.28 | 31.53 | 4.30 |
| GUI-R1 (7B) | 74.69 | 25.92 | 5.56 | 87.50 | 28.50 | 4.23 |

The results sharply separate interface navigation from preference-aligned content selection:
- **Near-saturated typing action, near-chance content selection:** Six of seven models exceed **95%** `Type Acc` on community-search (`Qwen3-VL (8B)` hits 99.91%; `UI-Venus-1.5 (8B)` hits 99.75% on cross-store), yet no model reaches **50%** atomic-fact precision on either family—peaking at **49.93%** (`Qwen3-VL (8B)`, community) and **48.95%** (`GUI-Owl-1.5 (8B)`, cross-store)—while atomic-fact recall peaks at just **18.83%** and **16.63%** (`GUI-Owl-1.5 (8B)`), far below Appendix F's 32B oracle-source ceiling (47.8% / 41.2%).
- **GUI-control post-training fails to transfer to selective information use:** Unspecialized `Qwen3-VL (8B)` matches or edges out `GUI-Owl-1.5 (8B)` in precision and beats specialized mobile agents `UI-TARS-1.5 (7B)` (33.64% / 31.53%) and `GUI-R1 (7B)` (25.92% / 28.50%) by wide margins, showing that trajectory-level grounding post-training does not teach preference-conditioned content filtering.
- **Source selection dominates failures (84%):** Manual error categorization of 150 low-scoring `Qwen3-VL (8B)` cross-store messages (Appendix E) attributes **58.7%** (88/150) to reporting the wrong distractor source, **25.3%** (38/150) to mixing both sources together, and only **16.0%** (24/150) to over-compressing the correct source.

[arXiv:2612.20095v1](https://arxiv.org/html/2612.20095v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

PrefGUI-Bench introduces a clean, atomic-fact-supervised benchmark that exposes a major blind spot in mobile GUI agents, though offline single-step scoring, synthetic logs, small main-table model scale, and unreleased artifacts remain key boundaries.

- **Limitations & confounders:** User profiles and timestamped logs are synthesized from PersonaMem-v2 rather than collected from real long-term phone users, potentially differing in noise structure from organic logs. Offline replay of fixed trajectory prefixes scores a single outbound message at step $t^*$, excluding online search exploration, mid-task clarification, and interactive execution recovery. Main Table 1 evaluates only 4B–8B open models (with `Qwen3-VL-32B-Instruct` sampled on 300 tasks in Appendix F), leaving proprietary frontier VLMs untested. Moreover, `GUI-Owl-1.5` serves both as trajectory-collection executor and evaluated agent (though its offline content-selection role is orthogonal to navigation), and `GPT-5.1` drives both synthetic signal/fact construction and entailment judging, introducing single-family stylistic coupling. No public code or dataset repository URL is released in the v1 preprint.
- **Remaining gap & next control:** The suite covers two binary-choice cross-app families ending in one messaging sink (WeChat), leaving multi-source trade-offs (>2 candidates), write-side actions beyond messaging, online error recovery, and evolving conflicting user preferences unmeasured. Next controls should publish the 1,881-task dataset and scoring harness, benchmark frontier commercial and larger open-weight VLMs with cross-family judges, and extend atomic-fact selective supervision into live online multi-app mobile execution.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.20095v1](https://arxiv.org/html/2612.20095v1)
