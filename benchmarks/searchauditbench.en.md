# SearchAuditBench: separating failure diagnosis from repair-guided recovery

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2026-08 · paper v1` · [Original source](https://arxiv.org/html/2608.05212v1)<br>
> **SearchAuditor / GPT-5.5 — Full Pass Score (FPS): 32.26%**; **SearchAuditor / GPT-5.5 — CS-Strict: 44.89%**<br>
> <sub>Best trajectory-auditing configuration in Table 2; FPS grades a complete audit and CS-Strict the critical step, not search-answer success. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](searchauditbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/searchauditbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-08-05†` |
| **Core Focus** | Expert-annotated failed search trajectories for critical-step localization, root-cause diagnosis, and repair suggestions graded against expert rubrics, not search re-execution. |
| **Evaluation Facets** | `Trajectory diagnosis` · `Offline execution traces` · `Trajectory quality` · `Deterministic metric` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.05212) · [💻 Code](https://github.com/lzzzx666/SearchAuditor) · [📊 Results JSON](../data/results/searchauditbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/b1c420e524ff84330896886bf30bb369c8239c0b) |
| **Related Benchmarks** | [AgenticRAGTracer](agenticragtracer.en.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) · [VAKRA](vakra.en.md) · [GISA](gisa.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/searchauditbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/searchauditbench-light.svg" />
  <img alt="SearchAuditBench primary-track score comparison chart (Fully-Passed Score (FPS))" src="../assets/charts/searchauditbench-light.svg" width="100%" />
</picture>

<sub>Fully-Passed Score (FPS) (%) · 20 recorded entries · 3 backbone models · Best recorded: 32.26% (SearchAuditor / GPT-5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/searchauditbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Read the stated version’s complete main text and available appendices and checked selected results; no independent experiment reproduction.

Read Sections 1–6 and Appendices A–G across thirty-three pages, including exclusions, annotation rules, cost, blinded grader validation, both full cases and five auditing prompts; visually checked Tables 2–4.

[arXiv 2608.05212v1 · 2026-08-05](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement target

SearchAuditBench curates 1,243 single-cause web-search failure traces to evaluate offline diagnosis separately from process-level repair.

- **Measurement object & construction:** Eight open-weight search models run a shared Search/Visit scaffold across five benchmarks, yielding 3,500 raw traces; filtering retains 1,243 gradable incorrect runs after removing bad references, corrupted traces, offline-unidentifiable environmental failures, and multi-cause failures. Four author annotators label one case each after Claude Opus 4.6 proposes candidate error regions.
- **Auditing task & example:** Auditors know the run failed but get no gold answer or web access; SearchAuditor merges holistic, backward-constraint, and forward-timeline branches, adjudicates over trace windows, and writes a repair. In one case the agent recognizes a perfect-cube constraint yet outputs 1729 from a familiar sum-of-cubes puzzle, so valid repair must restore the constraint without leaking the answer.
- **Compared to prior benchmarks:** Compared to AgentRx (the closest diagnostic framework) and outcome-only tasks like BrowseComp, SearchAuditBench adds critical-step, root-cause, and process-repair supervision and separately tests resumption in Section 5.4—though not yet early online detection when failure is unknown.

[Source](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Scoring and experimental conditions

Main runs hold one high-effort auditor backbone fixed across stages while separating localization, diagnosis, and repair rubrics.

- **Evaluation protocol & metrics:** GPT-5.5, Gemini-3.1-Pro, and Claude-Opus-4.8 run at high effort with the same backbone across auditing stages. CS-Strict requires the exact critical assistant message, CS-Loose allows its annotated span, and Diag requires loose localization plus the right cause; DeepSeek-V4-Flash checks 3–5 expert repair criteria per case, with Rep@Diag scoped to correctly diagnosed cases and FPS scored over all cases.
- **Grader audit & budget limits:** Blinded validation on 200 diagnosis-passing outputs finds 82.5% case-level agreement—not end-to-end annotation agreement. Main total budgets and repeat uncertainty are incompletely specified, and the cost study allows model and transport retries, so five nominal stages do not equal exactly five calls.

[Source](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Offline auditing with GPT-5.5 fixed

All 1,243 auditable failures; Rep@Diag alone uses each method’s correctly diagnosed subset, while other columns use all cases. FPS requires both sound diagnosis and every repair criterion. This table does not rerun the original search tasks.

| Audit method | CS-Strict (%) | Diag (%) | Rep@Diag (%) | FPS (%) |
| --- | --- | --- | --- | --- |
| All-at-Once | 38.29 | 32.90 | 80.68 | 26.55 |
| SearchAuditor | 44.89 | 38.05 | 84.78 | 32.26 |

Source location: Table 2 and Section 5.1, pp. 5–6 · [Source](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Actual resumption: failure repair and overall accuracy

335 LiveBrowseComp questions; generating agents Kimi-K2.6 and Quest-35B, auditor GPT-5.5. Fix-rate denominators are 213/300 gradable failures; both overall denominators are 335, with original accuracy 34.03%/8.96%. Generic hints use SearchAuditor’s predicted location. Retries start fresh while repairs retain prefixes, differing in compute and context.

| Intervention | Kimi fix rate (%) | Kimi overall accuracy (%) | Quest fix rate (%) | Quest overall accuracy (%) |
| --- | --- | --- | --- | --- |
| Unguided retry | 9.39 | 40.00 | 5.00 | 13.43 |
| Generic hint | 5.63 | 37.61 | 4.67 | 13.13 |
| SearchAuditor repair | 17.37 | 45.07 | 10.33 | 18.21 |

Source location: Section 5.4 and Table 4, pp. 6–7 · [Source](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Audit-perspective control under the stated matched compute

Random three-hundred-case subset with GPT-5.5 and the same three-stage pipeline. The paper defines three holistic copies as matched compute; these scores differ from the full-1,243 result. This more directly tests audit perspective than cross-backbone/call-budget comparisons, but repeat intervals are absent.

| Configuration | CS-Strict (%) | FPS (%) |
| --- | --- | --- |
| Full H+B+F | 49.00 | 31.67 |
| Three holistic audits | 46.00 | 27.33 |

Source location: Table 3 and Section 5.3, p. 6 · [Source](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Interpretation, limitations and next experiment

Offline auditing and repair-guided resumption provide complementary evidence, yet selection bias, auditing overhead, and mismatched tables limit generalization.

- **Limitations & confounders:** Filtering to single offline-identifiable causes excludes environmental and multi-cause failures, so evidence-use-vs.-retrieval shares apply only to this corpus. Section 5.4 tests actual recovery on 213 Kimi and 300 Quest gradable LiveBrowseComp failures (non-gradable runs still count as wrong overall); SearchAuditor beats retries and same-step generic hints, yet auditing compute is not matched against larger retry budgets and failure is known beforehand. On 100 cases, GPT-5.5 auditing averages 214.1s / 275.6K input tokens versus 38.5s / 68.9K for All-at-Once.
- **Record & metric cautions:** Actual rerun recovery is already evaluated in Section 5.4 and should not be mislabeled as future work, though FPS still reflects offline rubric success rather than live recovery. Appendix E measures cost on 100 cases while Table 9 copies FPS from all 1,243—not a matched cost-quality cohort—and a shared grader does not rule out style-dependent error differences.
- **Remaining gap & next control:** Evaluate online triggering on unfiltered successful, failed, and environmentally blocked traces (reporting false alarms, harmful edits, and final success), match total tokens/time including auditing against repeated fresh retries and diagnosis-free rollback, and double-annotate critical steps/causes to quantify label and grader uncertainty.

[Source](https://arxiv.org/pdf/2608.05212v1)
<!-- EVIDENCE:limitations:END -->
