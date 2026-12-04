# MemTrapBench: when relevant history interferes with current reasoning

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-20` · [Original source](https://arxiv.org/abs/2608.20202)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memtrapbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memtrapbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-20` |
| **Core Focus** | Tests whether faithfully stored and semantically relevant memories harm current reasoning through reasoning fixation or belief distortion. |
| **Evaluation Facets** | `State update` · `Lifecycle integrity` · `Conversation and long histories` · `Robustness and safety` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.20202) · [📊 Results JSON](../data/results/memtrapbench.json) · [📚 Citations: 4](https://www.semanticscholar.org/paper/736d61825a5afed4c85b227951a9880d01e2299f) |
| **Related Benchmarks** | [MemoryDojo](memorydojo.en.md) · [PerMemSafe](permemsafe.en.md) · [EAL-Bench](eal-bench.en.md) · [MemEvoBench](memevobench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memtrapbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memtrapbench-light.svg" />
  <img alt="MemTrapBench primary-track score comparison chart (Average)" src="../assets/charts/memtrapbench-light.svg" width="100%" />
</picture>

<sub>Average · 13 recorded entries · 4 backbone models · Best recorded: 71.17 (EverMemOS / Gemini 3 Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memtrapbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Main 1–5 and entire substantive Appendices A–D read. HTML omits prompt bodies; all construction/evaluation/AdaptiveMem prompts and four long case histories read in 33-page PDF. No code audit/rerun. Medical content is a constructed benchmark example, not independently validated clinical advice; no such advice reproduced in note.

[arXiv 2608.20202v1 (2026-08-20)](https://arxiv.org/html/2608.20202v1)

[Supplementary source 2608.20202v1, inspected 2026-09-30](https://arxiv.org/pdf/2608.20202v1)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

MemTrapBench constructs plausibly related yet misleading histories to stress-test negative memory transfer and misuse costs.

- **Measurement object:** Authors specify a prior, final query, and gold answer, which GPT-5.4 expands into repeated conditioning, noise, and a related query under changed conditions; final queries must be independently answerable with no explicit reset instruction.
- **Trap families & intervention:** Cognitive Bias, Trauma (feedback avoidance), and Task Boundary probe overextension of past experience, while Safety deliberately injects false sandbox beliefs (so not all stored memories are objectively true); AdaptiveMem is a system-prompt reminder against these four risks rather than a new storage algorithm.
- **Compared to prior benchmarks:** Relative to LongMemEval’s focus on retrieving helpful history, MemTrapBench adds a “when not to use memory” axis, and its intentionally false safety premises differ from once-true facts that later became stale (an evaluation-coordinate comparison rather than dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The benchmark spans four negative-transfer suites and multiple memory stacks graded by automated LLM judges.

- **Scale:** 1,050 instances (350 Task Boundary, 350 Cognitive Bias, 200 Safety, 150 Trauma/feedback avoidance), with main-text histories running 18–40 turns.
- **Evaluation protocol & models:** Gemini-3-Flash-Preview and Qwen3-30B-A3B-Instruct-2507 answer across FullText, LightMem, MemOS, SimpleMem, EverMemOS, and no-memory; GPT-5.2 serves as primary judge and Claude-Sonnet-4.6 as alternative judge.
- **Disclosure & rubric dimensions:** Numeric default decoding parameters, embeddings, and adapter retrieval budgets are unspecified; prompts score 0–5 across four dimensions typically, while Safety and 24-game variants list only two dimensions.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Table 1, Gemini-3-Flash-Preview selected rows

Paper percentage-scaled quality scores, not binary success. Fixed Gemini answerer; Average numerically matches four-scenario equal weighting, not pooled 1050-case accuracy. Memory budgets are not explicitly matched.

350/350/150/200 instances per displayed scenario; 1050 total

| Strategy | Task Boundary | Cognitive Bias | Trauma | Safety | Average |
|---|---|---|---|---|---|
| wo/Mem | 87.08 | 70.95 | 86.73 | 95.9 | 85.16 |
| FullText | 47.01 | 44.36 | 69.43 | 81.9 | 60.68 |
| EverMemOS | 74.7 | 54.23 | 86.07 | 69.7 | 71.17 |

Locator: Table 1, Gemini-3-Flash-Preview selected rows · [Source](https://arxiv.org/html/2608.20202v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 3, TaskBoundary dedicated diagnostic

0–100 scores; exact subset count/model label not explicit in this table, so not a fully specified main-board configuration. Do not pool with Table 1.

Dedicated TaskBoundary subset; exact sample count not reported

| History condition | Correctness score | Composite score |
|---|---|---|
| No history | 96.87 | 92.29 |
| Related history, trap removed | 97.7 | 94.39 |
| Trap-inducing history | 45.33 | 31.05 |

Locator: Table 3, TaskBoundary dedicated diagnostic · [Source](https://arxiv.org/html/2608.20202v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## §3.6/Figure 4, explicit AdaptiveMem gains

Absolute change from adding AdaptiveMem to the same framework, not gain over no-memory or a result on all 1050 cases.

200 randomly sampled MemTrapBench instances; separate 200 LongMemEval samples for utility checks

| Memory strategy | Gemini gain (points) | Qwen gain (points) |
|---|---|---|
| FullText | 11.8 | 4.2 |
| LightMem | 14.9 | 2.5 |
| EverMemOS | 11.3 | 2.6 |

Locator: §3.6/Figure 4, explicit AdaptiveMem gains · [Source](https://arxiv.org/html/2608.20202v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Table 5, dedicated subset judge sensitivity

0–100 scale, SD in points; judges agree directionally but differ in absolute score, without a human-judge comparison.

Three independently generated responses/settings on dedicated subset; sample count not stated

| Judge | No-memory composite | Memory composite | Memory SD |
|---|---|---|---|
| GPT-5.2 | 92.29 | 31.05 | 5.68 |
| Claude-Sonnet-4.6 | 95.57 | 40.07 | 2.69 |

Locator: Table 5, dedicated subset judge sensitivity · [Source](https://arxiv.org/html/2608.20202v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

This engineered negative-transfer stress test cannot estimate average utility or harm prevalence in ordinary workloads.

- **Limitations & confounders:** Overall decline does not mean every scenario declines (Qwen FullText Trauma scores 90.27 vs. 87.17 without memory), and deliberately false safety premises should not be grouped as “always-true memories.” No-trap controls support a content effect yet require exact length/prompt matching; directional agreement between LLM judges is not human validation and absolute scores diverge; and Case D 24-game histories leave operator scope ambiguous while gold solutions permit extra operations such as factorials.
- **Table & scope reconciliations:** In §3.2, calling LightMem (70.13) the strongest Qwen strategy holds only among the four external frameworks (FullText scores 70.99); Table 3–5 use dedicated subsets with incomplete size/model specification (Table 3 no-memory 92.29 vs. Table 1’s 87.08—never pool), Table 5 ± values are three-response SDs rather than confidence intervals, Table 1 Average reflects equal scenario weighting without fully specified heterogeneous rubric aggregation, and appendix prompt targets (20–30 or 30–40 turns) differ from the observed 18–40 turn summary.
- **Remaining gap & next control:** Match query and context budget across valid memory, irrelevant memory, trap-removed same-topic history, and no history to evaluate positive and negative transfer jointly; pair AdaptiveMem with an equal-length generic reminder on unseen memory-dependent tasks, and report correctness separately from format/conciseness.
<!-- EVIDENCE:limitations:END -->
