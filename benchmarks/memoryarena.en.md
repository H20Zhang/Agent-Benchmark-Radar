# MemoryArena: cross-session action dependencies and strict success

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-02-18` · [Original source](https://arxiv.org/abs/2602.16313)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memoryarena.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memoryarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-02-18†` |
| **Core Focus** | Evaluates memory inside multi-session Memory-Agent-Environment loops where earlier actions and feedback must be distilled and used to guide later actions. |
| **Evaluation Facets** | `Long-term recall` · `Memory-driven action` · `User state and personalization` · `Conversation and long histories` · `Web and live search` · `Code and research workspaces` · `Multimodal and GUI` · `Retrieval quality` · `Execution success` · `Trajectory quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2602.16313) · [💻 Code](https://github.com/ZexueHe/MemoryArena) · [📊 Results JSON](../data/results/memoryarena.json) · [📚 Citations: 111](https://www.semanticscholar.org/paper/a7729d9ef14fdbf69ed1a53a0c75a70407760ca5) |
| **Related Benchmarks** | [Mem2ActBench](mem2actbench.en.md) · [PAST-Bench](past-bench.en.md) · [R²-MobileMemory](r2-mobilememory.en.md) · [WorldMemArena](worldmemarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memoryarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memoryarena-light.svg" />
  <img alt="MemoryArena primary-track score comparison chart (All-Task Avg SR)" src="../assets/charts/memoryarena-light.svg" width="100%" />
</picture>

<sub>All-Task Avg SR · 30 recorded entries · 6 backbone models · Best recorded: 0.2 (Text-Embedding-3-Small RAG) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memoryarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Main 1–5 and substantive Appendix A–C methods/results read. PDF prompts 8–11 and case-study excerpts 12–19 inspected; long illustrative mathematical derivations not independently proof-checked or fully rederived. Figure curves not digitized.

[arXiv 2602.16313v2 (2026-09-17)](https://arxiv.org/html/2602.16313v2)

[Supplementary source 2602.16313v2, inspected 2026-09-30](https://arxiv.org/pdf/2602.16313v2)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

MemoryArena shifts multi-session memory from passive QA to interdependent action sequences, testing whether prior interaction traces sustain later task execution.

- **Measurement object & construction:** Memory resets per task group; agents execute interdependent subtasks across sessions, store interaction traces, and retrieve them to continue acting—enforcing compatibility in shopping, cross-person constraints in travel, cumulative conditions in search, and intermediate derivations in formal reasoning.
- **Compared to prior benchmarks:** Compared with LongMemEval’s historical QA, MemoryArena turns prior subtask outcomes into inputs for subsequent actions scored over dependent task groups; the added coordinate is cross-session action dependence rather than context length alone, though some search subquestions still require memory-off controls to verify dependence (an evaluation-coordinate comparison, not a claim of direct dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The evaluation protocol specifies task-group scale, retrieval timing, and per-domain action budgets:

- **Scale & denominators:** v2 spans 701 task groups and 4,850 subtasks: 150 shopping, 270 travel, 221 search, 40 math, and 20 physics groups.
- **Evaluation protocol & budgets:** Appendix B uses session-start retrieval even though general equations permit action-level retrieval; shopping allows 20 rounds/item and 4,096 output tokens, travel allows 30 tool steps/person, and formal reasoning allows 8,192 output tokens at temperature 0.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## External memory helps some tasks and hurts others

Fractions in [0,1]; PS averages passed-subtask fractions per group; sPS additionally averages satisfied constraints within each subtask. Same Claude-Sonnet-4.6 task agent. Memory representations/access differ; no universal winner. Search/formal SR scores final answers, while shopping/travel require globally valid output.

Shopping 150, travel 270, search 221, math 40, physics 20 groups, per v2 Table 2; reported rounded fractions

| System | Shopping SR | Shopping PS | Travel SR | Travel sPS | Search SR | Math SR | Physics SR |
|---|---|---|---|---|---|---|---|
| Claude-Sonnet-4.6 / Long context | 0.13 | 0.79 | 0.0 | 0.89 | 0.06 | 0.37 | 0.4 |
| Claude-Sonnet-4.6 / Text-Embedding-3-Small | 0.04 | 0.55 | 0.0 | 0.42 | 0.27 | 0.37 | 0.63 |
| Claude-Sonnet-4.6 / MemoRAG | 0.01 | 0.54 | 0.0 | 0.47 | 0.35 | 0.3 | 0.5 |

Locator: v2 Table 5, Appendix C.1 · [Source](https://arxiv.org/html/2602.16313v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Conditional constraint accuracy declines without reaching zero

Conditional constraint pass rate, [0,1]. Observed decline remains nonzero at L4. This is not unconditional whole-trip success or proof that only reasoning failed.

Group-travel constraints conditional on previous correct constraints; counts per level not supplied

| Condition | L0 | L1 | L2 | L3 | L4 |
|---|---|---|---|---|---|
| Long-context memory | 0.48 | 0.29 | 0.21 | 0.18 | 0.15 |

Locator: v2 Table 7, Appendix C.3 · [Source](https://arxiv.org/html/2602.16313v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## An approximate oracle intervention is already reported

Long-context task score and delta on [0,1] scale. Inject gold prior outcomes plus LLM-distilled workflows. Approximate oracle changes evidence and presentation, so it is not a hard upper bound.

Exact intervention sample counts/model identifier not specified in Table 8

| Task | Original score | Reported absolute delta |
|---|---|---|
| Group travel | 0.0 | 0.05 |
| Progressive search | 0.06 | 0.05 |

Locator: v2 Table 8, Appendix C.3 · [Source](https://arxiv.org/html/2602.16313v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

External memory shows sharp cross-domain tradeoffs under the same task agent, while end-to-end scores entangle memory, action execution, and reasoning.

- **What the evidence supports & score boundary:** External memory improves search while hurting shopping, and zero strict travel success coexists with high soft constraint satisfaction; search and formal reasoning score only the final subtask whereas shopping and travel require globally valid outputs; approximate-oracle gains narrow diagnosis without substituting for matched interventions.
- **Table & protocol caveats:** Table 3 / caption GPT-5.1-mini conflicts with §4.1 GPT-5-mini (hence cleanly labeled Claude-Sonnet-4.6 rows are used here); Table 7 shows L4 = 0.15 rather than prose’s “eventually zero”; Table 8 math original (0.26) differs from Table 3 long-context (0.21) and should not be merged; equations state action-level retrieval while Appendix B implements session-level retrieval; progressive-search decomposition prompts ask self-contained subqueries and the final prompt includes the full original question, so dependency necessity needs no-history checks.
- **Remaining gap & next control:** Run identical task seeds across no-history, raw-history, learned-memory, and gold-outcome-plus-workflow conditions with matched action/retrieval budgets to log acquisition versus use failures; pair with LoCoMo for recall and MemProbe for controlled preservation/update checks.
<!-- EVIDENCE:limitations:END -->
