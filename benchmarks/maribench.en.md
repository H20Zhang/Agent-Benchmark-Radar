# MariBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-08` · [Original source](https://arxiv.org/html/2612.12986v1)<br>
> **MariBench 9-Tool Agent / GLM-5.2 — L2 Strict Accuracy (%): 62%** (tied #1 with Qwen3.7-max (99% L1, 38/50 benign over-escalations)); **MariBench 9-Tool Agent / Qwen3.7-max — L2 Strict Accuracy (%): 62%** (tied #1 with GLM-5.2 (98% L1, 45/50 benign over-escalations))<br>
> <sub>Table 2: L2 strict operational judgment accuracy (%) and over-escalation counts on 50 benign controls across 16 tool-using models on 380 MariBench AIS cases. <em>Single maritime AIS domain using 2025–mid-2026 model checkpoints behind 9 fixed diagnostic tools.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](maribench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/maribench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-08` |
| **Core Focus** | Interactive AAAI-27 benchmark of 380 real-world vessel AIS monitoring cases behind 9 callable raw-data tools across grounding (L1), judgment (L2), and action (L3), revealing 79%–100% grounding vs. 45%–62% judgment and 87% median over-escalation on benign controls. |
| **Evaluation Facets** | `End-to-end analytics` · `Data understanding and exploration` · `Statistics and causality` · `Databases and tables` · `Multi-source and heterogeneous data` · `Answer quality` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.12986v1) · [💻 Code](https://github.com/luhe-research/MariBench) · [📊 Results JSON](../data/results/maribench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/f3b424985079826c23adc43cb033a471f535b3ba) |
| **Related Benchmarks** | [AI4Sci-Bench](ai4sci-bench.en.md) · [DataTrace](datatrace.en.md) · [FDABench2](fdabench2.en.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/maribench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/maribench-light.svg" />
  <img alt="MariBench primary-track score comparison chart (L2 Strict Judgment Accuracy)" src="../assets/charts/maribench-light.svg" width="100%" />
</picture>

<sub>L2 Strict Judgment Accuracy (%) · 33 recorded entries · 17 backbone models · Best recorded: 62% (MariBench 9-Tool AIS Agent / GLM-5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/maribench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and appendix Tables 1–8 of the primary paper (covering Table 1 task families and three levels, Table 2 17-model main results, Table 3 expert vs. model 52-case comparison, Table 4 nine AIS tools, Table 6 17-subtype breakdown, Table 7 escalation tests, and Table 8 process metrics) and verified the official GitHub repository is online. No independent experiment reproduction.

[arXiv:2612.12986v1](https://arxiv.org/html/2612.12986v1) · [Official code](https://github.com/luhe-research/MariBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

MariBench (Nanyang Technological University; accepted at AAAI-27) measures **interactive operational judgment over raw time-series telemetry streams (maritime AIS vessel broadcasts)**, specifically testing whether data agents can distinguish genuine operational anomalies from look-alike benign reporting artifacts (such as transmission gaps while a vessel sits idle).

- **Measurement object & three-level structure:** Drawn from one full year of real container-vessel AIS traffic, the 380 cases (each spanning hours to days) hide raw records behind 9 callable diagnostic tools (`ais_gap_detector`, `position_jump_detector`, `speed_summary`, `stationary_state_checker`, `distance_calculator`, `eta_estimator`, `eta_status_checker`, `static_ais_field_checker`, `course_trend`) across three task families and 17 subtypes: Anomaly Diagnosis (168 cases, including 50 benign low-motion controls), ETA Reasoning (112), and Trajectory Understanding (100). Three levels separate **L1 Grounding** (380 cases: reading raw evidence accurately), **L2 Judgment** (380 cases: strict structured operational classification), and **L3 Action** (280 cases: deciding whether to escalate alerts).
- **Compared to prior benchmarks:** Unlike cleaned time-series QA suites such as [IRTS-ToolBench](irts-toolbench.en.md) or log localization benchmarks like [DataTrace](datatrace.en.md), MariBench evaluates tool-use process alongside outcome and isolates **evidence-triggered over-escalation**, where agents read raw telemetry almost flawlessly yet routinely misclassify benign artifacts as anomalies.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

MariBench benchmarks 17 closed- and open-weight models from nine providers under identical deterministic structured-label scoring, paired with two domain experts on a 52-case subset and tool-process telemetry.

- **Evaluation protocol & controls:** Models from OpenAI (5), Anthropic (3), Google (2), Alibaba (2), DeepSeek, xAI, Zhipu, Moonshot, and Mistral invoke the same 9 AIS tools over hidden raw records and emit strict categorical labels (deterministic scoring, no LLM judge). Table 2 reports L1 Grounding, L2 strict Judgment accuracy (overall and by family), L3 Action accuracy, and **Over-Escalation counts (OE out of 50 benign controls; lower is better)**. `Claude-haiku-4-5` made zero tool calls at L2–L3 (66% L1), leaving 16 measured tool-using models at L2.
- **Process & expert controls:** Table 8 logs tool selection and trace validity (0.99–1.00 across all 16 models), Table 3 compares two maritime experts against the 16 models on 52 identical cases, and Table 7 tests L2→L3 escalation propagation in separate vs. same-conversation setups (223/642 vs. 482/639).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: L1 grounding accuracy (%), L2 strict operational judgment accuracy overall and across Anomaly, ETA, and Trajectory families (%), plus Over-Escalation counts (OE) on 50 benign low-motion controls across all 16 tool-using models on 380 MariBench cases (Claude-haiku-4-5 scored 66% L1 with zero L2 tool calls).

| Model | L1 Ground (%) | L2 Overall (%) | Anomaly (%) | ETA (%) | Trajectory (%) | Over-Esc. (OE) |
|---|---|---|---|---|---|---|
| GLM-5.2 | 99 | 62 | 46 | 77 | 72 | 38/50 |
| Qwen3.7-max | 98 | 62 | 45 | 80 | 71 | 45/50 |
| Qwen3.7-plus | 100 | 61 | 43 | 74 | 76 | 42/50 |
| Claude-opus-4-8 | 100 | 60 | 35 | 75 | 86 | 44/50 |
| Kimi-k2.6 | 100 | 59 | 36 | 75 | 81 | 42/50 |
| GPT-5.5 | 100 | 58 | 28 | 80 | 84 | 49/50 |
| GPT-5-mini | 99 | 57 | 31 | 72 | 85 | 48/50 |
| Claude-sonnet-4-6 | 97 | 57 | 43 | 66 | 72 | 43/50 |
| DeepSeek-v4-pro | 94 | 57 | 38 | 78 | 68 | 44/50 |
| GPT-5.4 | 90 | 56 | 27 | 69 | 88 | 38/45 |
| GPT-5.4-mini | 90 | 56 | 36 | 72 | 71 | 19/50 |
| Gemini-2.5-flash | 92 | 56 | 30 | 72 | 83 | 47/50 |
| GPT-5.4-nano | 88 | 55 | 36 | 70 | 71 | 37/50 |
| Gemini-2.5-pro | 96 | 54 | 32 | 58 | 88 | 46/49 |
| Grok-4.3 | 88 | 51 | 40 | 62 | 55 | 18/50 |
| Mistral-large-3 | 79 | 45 | 15 | 60 | 77 | 46/49 |

MariBench uncovers a striking disconnect between data grounding and calibrated operational judgment: the 16 tool-using models achieve **88%–100%** L1 grounding (100% for `Qwen3.7-plus`, `Claude-opus-4-8`, `Kimi-k2.6`, and `GPT-5.5`) with 0.99–1.00 trace compliance, yet L2 strict judgment accuracy stalls at **45%–62%**—tied at the top by `GLM-5.2` (**62%**) and `Qwen3.7-max` (**62%**), followed by `Qwen3.7-plus` (61%) and `Claude-opus-4-8` (60%), with Anomaly Diagnosis peaking at just 46%. The dominant error is **evidence-triggered over-escalation**: across the 50 benign low-motion controls, all 16 tool-using models falsely flag anomalies at a median rate of **87%** (`GPT-5.5` 49/50, `GPT-5-mini` 48/50, `Qwen3.7-max` 45/50), even though all 17 models properly abstain when given no evidence. On the 52-case matched subset (Table 3), two human maritime experts over-escalate only **13%** of benign controls (vs. 87% for models) and commit 0% dark-vessel over-commits (vs. 97% for models), showing that general capability scaling alone does not cure false-alarm bias.

[arXiv:2612.12986v1](https://arxiv.org/html/2612.12986v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

MariBench sharply isolates over-escalation in operational monitoring agents, yet single-domain sourcing, mid-2026 model vintage, and predefined tool wrappers bound external validity.

- **Limitations & confounders:** All 380 cases originate from one year of container-vessel AIS traffic, so generalization of the exact over-escalation magnitude to cybersecurity, finance, or AIOps telemetry remains untested. The 17-model panel reflects 2025–mid-2026 checkpoints (`GPT-5.5`, `Claude-opus-4-8`, `Gemini-2.5-pro`, `Qwen3.7-max`, `GLM-5.2`) rather than late-2026 reasoning flagships (`GPT-6.2`, `Claude 5.2`, `Gemini 4`). Human validation covers two experts on a 52-case subset, and wrapping raw AIS behind 9 fixed analytical tools does not evaluate free-form streaming SQL/Python querying.
- **Remaining gap & next control:** Continuous multi-day alert-fatigue streams, cost-weighted false-alarm penalties, and cross-domain operational telemetry remain unmeasured. Next controls should benchmark late-2026 reasoning models, add non-maritime monitoring domains, and test cost-calibrated prompts or RL objectives.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.12986v1](https://arxiv.org/html/2612.12986v1) · [GitHub](https://github.com/luhe-research/MariBench)
