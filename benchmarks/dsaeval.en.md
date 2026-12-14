# DSAEval: multimodal data science in persistent sessions

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-01-20` · [Original source](https://arxiv.org/abs/2601.13591)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dsaeval.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dsaeval.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-01-20†` |
| **Core Focus** | Evaluates agents on cumulative multi-query data-science projects over tabular, image, and text data, scoring reasoning, code, and results. |
| **Evaluation Facets** | `End-to-end analytics` · `Conversation and long histories` · `Documents and corpora` · `Databases and tables` · `Code and research workspaces` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2601.13591) · [💻 Code](https://github.com/AMA-CMFAI/DSAEval) · [📊 Results JSON](../data/results/dsaeval.json) · [📚 Citations: 10](https://www.semanticscholar.org/paper/4085251a5d889f7673af3bcfe0df3d35d462bbe3) |
| **Related Benchmarks** | [FDABench2](fdabench2.en.md) · [OntologyBench (Enterprise Data)](ontologybench-enterprise.en.md) · [KramaBench](kramabench.en.md) · [FDABench](fdabench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dsaeval-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dsaeval-light.svg" />
  <img alt="DSAEval primary-track score comparison chart (Mean overall score (0–10))" src="../assets/charts/dsaeval-light.svg" width="100%" />
</picture>

<sub>Mean overall score (0–10) · 6 recorded entries · 4 backbone models · Best recorded: 8.164 (DSAEval notebook agent / Claude Sonnet 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dsaeval.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and versions

Full substantive paper and appendix reading completed for the stated primary version; experiments were not independently reproduced.

- **Scope reviewed:** Read the complete 35-page v3 and Appendices A–K, covering validation, every prompt, full code/report examples, all judge tables, the complete weight sweep, and the error audit.
- **Version update:** V3 evaluates 13 models rather than the 11 recorded in the older note.

[arXiv 2601.13591v3 · 2026-09-07](https://arxiv.org/pdf/2601.13591v3)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and method

DSAEval evaluates multimodal data science inside persistent, multi-query notebook sessions with report-style outputs. Overall scores weight reasoning, code, and results at 0.3 / 0.3 / 0.4 and average Claude-Haiku-4.5 and GPT-5.1 judgments; these are rubric points rather than execution-success percentages.

<!-- EDITORIAL-METHOD:START -->
- **Measurement object:** Problems are organized into persistent notebook sessions around datasets so later questions can reuse earlier objects and analysis. Outputs include reasoning, code, and result reports rather than short answers alone—for instance, cleaning and plotting data, answering a dependent statistical question, and explaining conclusions.
- **Observation and grading:** Multimodal configurations inspect visual plot outputs whereas text-only configurations rely on textual observations, changing available evidence rather than output format alone. Two judges assess reasoning, code, and results before aggregation.
- **Compared to prior benchmarks:** Relative to DS-1000 snippets and DA-Code's single-task workflows, DSAEval adds cumulative multi-query context, visual feedback, and report-style grading. Its scores cannot be compared directly to binary execution success and do not establish long-term cross-project memory.
<!-- EDITORIAL-METHOD:END -->
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Evaluation protocol and experimental setup

- **Benchmark scale:** The suite contains 641 problems across 285 datasets.
- **Protocol and budget:** Sessions allow up to 20 turns with a one-hour timeout per iteration on four A100 80 GB GPUs.
- **Judge calibration:** Three PhD candidates calibrated the judges on Gemini-3-Pro's complete log, which does not cover every agent style.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

V3 dual-judge protocol; scores range 0–10. CV rows compare the same model with plot observations disabled/enabled. Their category sample counts are not explicitly reported.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Claude-Sonnet-4.5 · overall | 641 assigned tasks; missing-output policy unclear | Mean overall score (0–10) | 8.164 | Reported main value; dual judges | §5, p. 7 |
| MiMo-V2-Pro · overall | 641 assigned tasks; missing-output policy unclear | Mean overall score (0–10) | 7.912 | Same session budget; dual judges | §5, p. 7 |
| Qwen3-VL-30B · CV | CV subset; paired task count unspecified | Text → multimodal (0–10); relative gain; 90% CI of difference | 4.07 → 4.53; +11.30%; [0.0, 0.9] | 10,000 paired bootstrap resamples | Table 2, p. 6; §4.1, p. 7 |
| GPT-5-nano · CV | CV subset; paired task count unspecified | Text → multimodal (0–10); relative gain; 90% CI of difference | 5.53 → 5.88; +6.33%; [-0.3, 0.9] | 10,000 paired bootstrap resamples | Table 2, p. 6; §4.1, p. 7 |

Fact source: [§5, p. 7; Table 2, p. 6; §4.1, p. 7](https://arxiv.org/pdf/2601.13591v3)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and interpretation boundary

- **Limitations and confounders:** Multimodal gains are relative changes, and several paired confidence intervals include zero. Missing-output handling is not fully specified, and the main Claude score (8.164) differs slightly from averaging the appendix judge summaries.
- **Contamination and ground-truth risks:** Public-source contamination and a contradictory time-series reference split remain unresolved; judge agreement does not establish error-free ground truth.

<!-- EDITORIAL-NEXT:START -->
- **Remaining gap and next control:** Next, match sessions and budgets while intervening on visual observations, textual alternatives, and state resets. Pair automated numerical checks with independent blind review to test whether multimodal gains correct analytical errors or primarily satisfy judge preferences.
<!-- EDITORIAL-NEXT:END -->
<!-- EVIDENCE:limitations:END -->
