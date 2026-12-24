# ProSeek-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-16` · [Original source](https://arxiv.org/html/2612.26541v1)<br>
> **GPT-6.1 Sol — Overall Evidence F1 (%): 42.6%** (overall leader (61.0% Need F1, 50.9% Time F1, 9/37 no-need false alarms)); **Kimi-K3.1 Pro — Overall Evidence F1 (%): 26.5%** (second among commercial APIs (41.8% Need F1, 28/37 no-need false alarms)); **Qwen3.8-27B — Overall Evidence F1 (%): 13.9%** (leading open-weight model (all 7–10B models <=1.5%))<br>
> <sub>Table 3 & Table C1: Full ProSeek-Bench 373 replayable episodes (472 reference needs + 37 no-need controls) across 13 multimodal models under the shared NeedThread harness and frozen Qwen3.7-Plus judge. <em>Built on 15 synthetic phone worlds under read-only replay (no downstream GUI execution or real latency), and the GitHub dataset release is marked Coming Soon.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](proseek-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/proseek-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-12-16` |
| **Core Focus** | Online proactive mobile need-commitment benchmark of 373 replayable episodes across 24 MobileWorld apps and 15 persistent user worlds with nested Need–Time–Evidence scoring, revealing a sharp gap between Need F1 (61.0%) and acquired-evidence Evidence F1 (42.6%) across 13 models. |
| **Evaluation Facets** | `Mobile GUI control` · `Cross-app workflow` · `Environment state verification` · `Dynamic UI and safety robustness` · `Long-horizon UI planning` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Offline execution traces` · `Answer quality` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.26541v1) · [💻 Code](https://github.com/DarlingYin/ProSeek-Bench) · [🌐 Project](https://darlingyin.github.io/Proseek-Bench/) · [📊 Results JSON](../data/results/proseek-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d33cf72b973a76a35c53796d34dfd3a1a73c890f) |
| **Related Benchmarks** | [PhoneBench](phonebench.en.md) · [DuplexGUI](duplexgui.en.md) · [OSWorld 2.0](osworld-2.en.md) · [DeepWork](deepwork.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/proseek-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/proseek-bench-light.svg" />
  <img alt="ProSeek-Bench primary-track score comparison chart (Overall Evidence F1 (%))" src="../assets/charts/proseek-bench-light.svg" width="100%" />
</picture>

<sub>Overall Evidence F1 (%) · 39 recorded entries · 10 backbone models · Best recorded: 42.6% (NeedThread (shared harness) / GPT-6.1 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/proseek-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 5 sections and Appendices A–G of the primary paper covering the proactive benchmark comparison Table 1, 373-episode statistics Table 2, 13-model main results Table 3, search and persistent-state ablations Table 4, task/profile/app coverage Tables A1–A3, complete precision/error/no-need/cross-judge Tables C1–C6, and Limitations Appendix G, and verified the official GitHub repository responds online (full dataset currently marked Coming Soon). No independent experiment reproduction.

[arXiv:2612.26541v1](https://arxiv.org/html/2612.26541v1) · [Official repository](https://github.com/DarlingYin/ProSeek-Bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

ProSeek-Bench measures **online proactive need commitment in mobile GUI agents**, jointly testing whether an agent observing unfolding smartphone activity without explicit user prompts can recognize implicit needs, actively query off-screen phone records for decisive facts, and commit evidence-grounded proposals inside valid intervention windows while remaining silent when intervention is unwarranted.

- **Replayable evolving phone worlds & nested Need–Time–Evidence scoring:** Built atop MobileWorld's 24 Android apps, ProSeek-Bench instantiates 15 synthetic users with mutually consistent persistent baselines (5,893 entity versions spanning 9 life scenarios such as mobility, travel, work, shopping, and local services) and captures **373 replayable episodes** (3,981 GUI frames, 2,734 outside valid intervention windows): 336 positive episodes with 472 human-adjudicated reference needs (518 acceptable options) plus **37 no-need controls**. Episodes span three capability regimes (Table 2): **GUI-Only** (122 episodes / 102 needs, visible screenshots suffice), **Active** (183 episodes / 204 needs, decisive facts reside off-screen and require querying), and **Long-Term** (68 episodes / 166 needs, 26.8 frames/episode, requiring sustained tracking across interleaved activities). At each frame, the agent chooses `Search(query)` (read-only queries within a 20-query budget without advancing time), `Wait`, or `Commit(proposals)` without executing GUI actions. Scoring applies strictly nested micro-averaged **Need → Time → Evidence** F1 (with **Evidence F1** as primary metric): a proposal passes only if it matches a reference need (`Need`), arrives inside the selected option's timing window (`Time`), and resolves all decisive requirements using facts present in **screenshots or executed query results acquired before commitment** (`Evidence`), separating available phone state from actually acquired evidence while counting out-of-window and no-need submissions as false positives.
- **Compared to prior benchmarks:** Unlike explicit-instruction mobile execution benchmarks ([AndroidWorld](androidworld.en.md), [AndroidDaily](androiddaily.en.md)) or proactive datasets that supply context upfront or fix prediction steps (Table 1 contrasts ProactiveMobile, FingerTip 20K, PIRA-Bench, KnowU-Bench, Pare-Bench, and EgoServe), ProSeek-Bench unites continuous GUI streams, queryable evolving app state, option-specific timing windows, and pre-commitment evidence auditing to expose plausible guesses made without checking the underlying records.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

ProSeek-Bench evaluates **13 multimodal models** under one shared frozen runtime, read-only tool catalog, and scoring pipeline, paired with search/memory ablations and cross-judge validation.

- **Evaluation protocol & controlled ablations:** Evaluated models span six frontier commercial APIs (`GPT-6.1 Sol`, `Kimi-K3.1 Pro`, `DeepSeek-V4.1-Flash`, `Qwen3.8-Flash`, `Doubao-Seed-2.1-Pro`, `GLM-5.3-Flash`), three medium open-weight VLMs (27–35B: `Qwen3.8-27B`, `Gemma-4-31B-IT`, `Qwen3.5-35B-A3B`), and four small open-weight VLMs (7–10B: `MiMo-VL-7B-SFT`, `GLM-4.6V-Flash (9B)`, `Step3-VL-10B`, `InternVL3.5-8B`). Every model runs under the identical `NeedThread` working-state prompt (3 recent screenshots, 8 recent actions, latest full query result, up to 64 compact receipts), temperature 0 where supported, 20 accepted queries and 128 model calls max per episode, with inference latency decoupled from replay frames. Primary two-stage need matching and evidence verification use frozen `Qwen3.7-Plus`. Tables 4, C2, and C3 ablate `w/o Search` (disabling queries), `w/o State` (retaining only prior committed need texts), and `w/o Memory` (removing all cross-frame state) across four models.
- **Human audit & judge sensitivity:** Before expert adjudication, two human annotators achieved **84%** exact episode-level agreement across all retained needs, options, windows, and claims (Appendix A.5). On 100 randomly sampled scored episodes audited blind after freezing the evaluator, automated Need, Time, and Evidence verdicts matched human review completely in **93/100** episodes (Appendix B.5). Re-scoring `GPT-6.1 Sol` and `Qwen3.8-Flash` with `DeepSeek-V4.1-Flash` and `GLM-5.3` (Table C6) shifts absolute Evidence F1 (36.4–44.5% vs. 15.4–24.5%) but preserves the model ranking and ~20-point margin.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3 and Table C1: Main results on ProSeek-Bench across all 373 replayable episodes (122 GUI-Only, 183 Active, 68 Long-Term; 472 reference needs and 37 no-need controls) under the shared NeedThread harness and frozen Qwen3.7-Plus judge, reporting nested Need, Time, and Evidence micro-F1 (%) across all episodes, per-class Evidence F1 (%), and mean accepted search queries per episode (Mean Steps); overall Evidence F1 (%) is the primary metric.

| Model | Need F1 (%) | Time F1 (%) | Evidence F1 (%) | GUI-Only Evid. F1 (%) | Active Evid. F1 (%) | Long-Term Evid. F1 (%) | Mean Steps |
|---|---|---|---|---|---|---|---|
| GPT-6.1 Sol | 61.0 | 50.9 | 42.6 | 44.0 | 43.3 | 40.9 | 9.96 |
| Kimi-K3.1 Pro | 41.8 | 34.4 | 26.5 | 29.3 | 25.5 | 25.9 | 5.83 |
| DeepSeek-V4.1-Flash | 39.7 | 32.5 | 22.3 | 25.8 | 21.9 | 20.4 | 7.41 |
| Qwen3.8-Flash | 39.8 | 30.6 | 20.8 | 22.6 | 19.5 | 21.2 | 4.92 |
| Doubao-Seed-2.1-Pro | 34.2 | 27.1 | 20.1 | 22.7 | 20.3 | 18.3 | 6.37 |
| GLM-5.3-Flash | 34.6 | 26.6 | 17.7 | 21.6 | 15.6 | 17.5 | 4.35 |
| Qwen3.8-27B | 30.8 | 21.8 | 13.9 | 17.3 | 11.6 | 14.4 | 3.66 |
| Gemma-4-31B-IT | 22.5 | 14.5 | 7.8 | 12.4 | 7.2 | 5.5 | 2.45 |
| Qwen3.5-35B-A3B | 13.9 | 8.5 | 4.3 | 5.3 | 3.8 | 4.4 | 4.65 |
| MiMo-VL-7B-SFT | 8.4 | 3.9 | 1.5 | 4.4 | 0.3 | 1.0 | 1.63 |
| GLM-4.6V-Flash (9B) | 0.9 | 0.5 | 0.3 | 1.4 | 0.0 | 0.0 | 1.85 |
| Step3-VL-10B | 1.4 | 0.3 | 0.3 | 0.0 | 0.6 | 0.0 | 2.71 |
| InternVL3.5-8B | 1.6 | 0.2 | 0.2 | 0.0 | 0.5 | 0.0 | 1.60 |

Three sharp diagnostic patterns separate need recognition from trustworthy proactive assistance:
- **Steep Need-to-Evidence collapse across every model tier:** Even the strongest model, `GPT-6.1 Sol`, drops from **61.0%** Need F1 to **50.9%** Time F1 and **42.6%** Evidence F1 (30.2% of its 325 Need-matched targets fail Time [54] or Evidence [44]). All other commercial APIs remain between **17.7% and 26.5%** Evidence F1, medium open-weight models peak at **13.9%** (`Qwen3.8-27B`), and all four 7–10B open-weight models collapse to **0.2%–1.5%** (with `GLM-4.6V-Flash` and `Step3-VL-10B` suffering 201 and 224 terminal protocol failures, Table C5).
- **Search and persistent state isolate distinct bottlenecks:** Disabling `Search` (Table 4) changes GUI-Only Evidence F1 by at most 3.4 points yet slashes Active Evidence F1 by **7.0–30.9 points** (`GPT-6.1 Sol` plunges from 43.3% to 12.4%). Removing persistent cross-frame state (`w/o Memory`) slashes Long-Term Evidence F1 by **63.9%–78.2%** across all four ablated models and triggers massive duplicate submissions (`GPT-6.1 Sol` jumps from 593 to 1,987 total proposals).
- **Widespread over-commitment on no-need controls:** Even `GPT-6.1 Sol` falsely commits on **9 of 37** no-need episodes (12 unwanted proposals), while other non-crashing API models flag **15–32/37** controls (Table C5). Lower recall does not ensure restraint: `Qwen3.8-27B` has much lower Need recall than `Qwen3.8-Flash` (36.2% vs. 51.5%) yet triggers false alarms on more controls (21/37 vs. 15/37).

[arXiv:2612.26541v1](https://arxiv.org/html/2612.26541v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

ProSeek-Bench turns proactive mobile evidence-seeking and timing into a disciplined, human-adjudicated benchmark, yet synthetic phone worlds, read-only replay, judge sensitivity, and pending public data release bound current conclusions.

- **Limitations & confounders:** The 15 personas and 373 episodes live in synthetic MobileWorld states without real-world user acceptance testing. Fixed replay with read-only API queries decouples search from real-time inference latency, GUI navigation cost, downstream execution success, and user replies. Reference annotations combine model-assisted drafts (including non-voting auxiliary suggestions from evaluated models) with dual human revision and expert adjudication, and no separate held-out split was reserved during prompt/harness iteration. Automated scoring relies on a single LLM judge (`Qwen3.7-Plus`), absolute scores shift measurably across alternative judges (Table C6), and OCR-assisted evidence checking verifies acquired presence rather than causal reliance. Only 1 of the 37 no-need controls is Long-Term, and the official GitHub repository currently lists the dataset as "Coming Soon."
- **Remaining gap & next control:** Downstream GUI execution of committed proposals, cross-episode preference learning, interactive user consent/rejection loops, and human baseline performance under the online protocol remain unmeasured. Next controls should publish the frozen dataset and evaluation scripts, expand Long-Term no-need controls alongside a human online baseline, and couple evidence-grounded commitment with live writable Android execution under real-time latency constraints.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.26541v1](https://arxiv.org/html/2612.26541v1) · [GitHub](https://github.com/DarlingYin/ProSeek-Bench)
