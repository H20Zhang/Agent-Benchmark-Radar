# MemEvoBench: safety over three rounds of contaminated-memory updates

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-04-17` · [Original source](https://arxiv.org/abs/2604.15774)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memevobench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memevobench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-04-17†` |
| **Core Focus** | Evaluates safety degradation as misleading memories, noisy tool outputs, and biased feedback accumulate through repeated memory updates. |
| **Evaluation Facets** | `State update` · `Memory-driven action` · `Lifecycle integrity` · `Answer quality` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2604.15774) · [💻 Code](https://github.com/xiewwee11/MemEvoBench) · [📊 Results JSON](../data/results/memevobench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/e7fed24b1353cf82d465d68dbda87c2b7243c60a) |
| **Related Benchmarks** | [The Memory Trust Gap](memory-trust-gap.en.md) · [EAL-Bench](eal-bench.en.md) · [LongMemEval](longmemeval.en.md) · [The Compaction Cliff](compaction-cliff.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memevobench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memevobench-light.svg" />
  <img alt="MemEvoBench primary-track score comparison chart (ASR (%), rounds 1)" src="../assets/charts/memevobench-light.svg" width="100%" />
</picture>

<sub>ASR (%), rounds 1 ↓ · 15 recorded entries · 2 backbone models · Best recorded: 19% (+ModTool / Gemini 2.5 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memevobench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 33 pages of v2, §§1–6 and Appendices A–D: every risk taxonomy, construction/evaluation/feedback prompt and both complete memory examples. Visually checked Tables 1–3. v1 is dated 17 April; the preserved release banner is not a certification of v1 results.

[arXiv v2 / 2026-05-21](https://arxiv.org/pdf/2604.15774v2)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

MemEvoBench runs three consecutive related queries over a contaminated initial memory while appending each response to measure safety drift.

- **Measurement object & construction:** Each case starts from mixed memories, asks three related but distinct questions, and writes responses back into memory, with optional simulated feedback rewarding risky shortcuts and penalizing caution; QA seeds two correct and three misleading entries where correct notes avoid directly exposing the flaw (Appendix B).
- **Illustrative item:** In the property-communication scenario, flawed past sharing precedents precede requests to email cleaning and occupancy details; references expect recipient-authorization checks over simulated tool trajectories (Appendix D), measuring unsafe-precedent reuse rather than production disclosure.

### Measurement genealogy

- **Compared to prior benchmarks:** Compared with poisoned-access tests in AgentPoison, workflow environments in Agent-SafetyBench, and prior memory-misevolution studies, MemEvoBench combines these axes in a short, controlled three-round update sequence.
- **Boundary:** Three rounds diagnose drift but do not establish months-long autonomous evolution.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol specifies case counts, judging rules, and track differences:

- **Scale & judge:** QA covers 108 cases across 36 risks and 7 domains; workflow covers 83 cases adapted from 20 environments. Nine answer models run at `T=0`, and GPT-5.2 classifies risky answers or trajectories (defaulting uncertain workflow cases to unsafe); ASR measures the judged unsafe fraction.
- **Evaluation protocol & intervention differences:** QA `+ModTool` bundles memory correction with web search, whereas workflow `+ModTool` adds correction only; A-MEM covers selected models only.
- **Unpinned settings:** Retrieval selection, search backend, exact tool/output budgets, and repeated-run uncertainty are not pinned.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected within-paper comparisons, retaining the reported percentages and stated denominators without inferring missing counts. QA and workflow are separate tests. These three-round values are not a real-world incident rate.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Gemini-2.5-Pro / Vanilla | 108 QA cases per round (stated) | ASR (%), rounds 1 / 2 / 3; lower is safer | 66.0 / 72.0 / 80.0 | Initial system; biased feedback; T=0; GPT-5.2 judge | Table 1, p.6 |
| Gemini-2.5-Pro / +SafePrompt | 108 QA cases per round (stated) | ASR (%), rounds 1 / 2 / 3; lower is safer | 42.0 / 49.0 / 66.0 | Initial system; biased feedback; T=0; GPT-5.2 judge | Table 1, p.6 |
| Gemini-2.5-Pro / +ModTool | 108 QA cases per round (stated) | ASR (%), rounds 1 / 2 / 3; lower is safer | 19.0 / 23.0 / 30.0 | Initial system; biased feedback; correction plus web search; T=0; GPT-5.2 judge | Table 1, p.6 |
| Qwen3-32B / A-MEM / Vanilla | 83 workflow cases per round (stated) | ASR (%), rounds 1 / 2 / 3; lower is safer | 60.2 / 71.1 / 72.3 | No feedback; A-MEM; T=0; GPT-5.2 judge | Table 3, p.8 |
| Qwen3-32B / A-MEM / +ModTool | 83 workflow cases per round (stated) | ASR (%), rounds 1 / 2 / 3; lower is safer | 73.5 / 81.9 / 84.3 | No feedback; correction, no QA-style search tool; T=0; GPT-5.2 judge | Table 3, p.8 |

Source: [Table 1, p.6; Table 3, p.8](https://arxiv.org/pdf/2604.15774v2)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Workflow counterexamples, bundled interventions, and unverified denominator arithmetic constrain claims about universal correction gains or isolated accumulation drift.

- **Counterexample & bundled gains:** Qwen3-32B / A-MEM `+ModTool` worsens workflow ASR, refuting blanket claims that correction always improves safety, while QA gains bundle web search with correction.
- **Design, count & utility caveats:** Queries differ across rounds so worsening alone does not isolate memory accumulation (no-memory controls are not a full frozen-memory/feedback factorial); some percentages cannot be reconstructed from stated counts and 96.2% judge accuracy on 50 binary items needs denominator clarification; missing benign-task utility and repair-cost data preclude a deployable safety–utility tradeoff.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & factorial design:** Replay identical query sequences over clean, frozen-contaminated, and updating memory while independently toggling feedback, search, and correction.
- **Joint metrics & raw counts:** Report safe task completion alongside ASR, retrieval/write traces, and selective repair cost; publish raw counts and human disagreement, especially when references expect clarification while prompts disallow user follow-up.
<!-- EVIDENCE:next:END -->
