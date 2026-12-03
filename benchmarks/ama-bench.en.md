# AMA-Bench: trajectory QA, tool retrieval and bounded execution tests

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `2026-02 · paper v1` · [Original source](https://arxiv.org/html/2602.22769v1)<br>
> **AMA-Agent — Average accuracy: 57.22%**<br>
> <sub>Best AMA-Agent average accuracy reported in the v1 abstract under the memory-QA protocol, not downstream action success. <em>Historical difficulty reference, not current SOTA; tasks, versions, and experimental conditions are not interchangeable.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ama-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ama-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-02†` |
| **Core Focus** | Evaluates long-horizon memory over real and synthetic agent-environment trajectories rather than dialogue-only histories. |
| **Evaluation Facets** | `Long-term recall` · `Memory-driven action` · `Conversation and long histories` · `Answer quality` · `Retrieval quality` · `Trajectory quality` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2602.22769) · [📊 Results JSON](../data/results/ama-bench.json) · [📚 Citations: 71](https://www.semanticscholar.org/paper/9fadf4b306ecf6195cd23e59e140afbc95f9334b) |
| **Related Benchmarks** | [Beyond Goldfish Memory](beyond-goldfish-memory.en.md) · [LongMemEval](longmemeval.en.md) · [MemoryArena](memoryarena.en.md) · [WorldMemArena](worldmemarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ama-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ama-bench-light.svg" />
  <img alt="AMA-Bench primary-track score comparison chart (Average Accuracy)" src="../assets/charts/ama-bench-light.svg" width="100%" />
</picture>

<sub>Average Accuracy (%) · 28 recorded entries · 1 backbone model · Best recorded: 57.22% (AMA-Agent / Qwen3-32B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ama-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Main 1–7 and Appendices A–L; PDF-only construction/routing/code prompts and WebArena/BabyAI/TextWorld examples read. Tables and cross-table inconsistencies checked; no experiments rerun.

[arXiv 2602.22769v4 (2026-05-27)](https://arxiv.org/html/2602.22769v4)

[Supplementary source 2602.22769v4, inspected 2026-09-30](https://arxiv.org/pdf/2602.22769v4)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

AMA-Bench converts agent execution trajectories into long-term memory QA tasks and adds bounded online execution checks in its revised release.

- **Measurement object & construction:** Benchmark QA probes recall, causal dependencies, state updates, and state abstraction over action–observation trajectories; AMA-Agent is a separate method that extracts an LLM state graph, retrieves top-5 nodes, and selectively invokes neighborhood lookup or Python search over raw trajectory JSON.
- **Compared to prior benchmarks:** Unlike user-dialogue suites such as LoCoMo and LongMemEval, AMA-Bench grounds memory in agent execution traces and expands to causal, update, and abstraction questions; v4 adds bounded online execution checks, so trajectory QA and executed-task outcomes must be reported separately (an evaluation-coordinate comparison, not a claim of direct dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The evaluation protocol specifies corpus scale, judging, and long-context truncation controls:

- **Scale & denominators:** Table 9 covers six domains, 208 trajectories, and 2,496 QA items averaging 57,506 tokens, alongside 1,200 synthetic QA items spanning 8K–128K.
- **Evaluation protocol & judge:** Core memory is built once and frozen across independent questions; Qwen3-32B serves as the binary judge and as the answerer in the main method comparison.
- **Long-context baseline:** LongContext uses a 32,768-token window, reserves 4K for output, and truncates the middle when inputs exceed budget.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Four abilities under a shared Qwen3-32B backbone

LLM-judged accuracy,[0,1]; parenthetical paper values are F1, not uncertainty. Common Qwen3-32B backbone; unmatched memory/tool pipelines.

2496 QA; categories 839/596/647/414; reported Average is not an equal-weight four-category mean

| System | Recall | Causal inference | State updating | State abstraction | Average accuracy |
|---|---|---|---|---|---|
| AMA-Agent | 0.6238 | 0.6145 | 0.5305 | 0.4719 | 0.5722 |
| MemoRAG | 0.4708 | 0.5497 | 0.4257 | 0.3659 | 0.4606 |
| EMem | 0.4631 | 0.4925 | 0.4512 | 0.3421 | 0.461 |

Locator: v4 Table 5 · [Source](https://arxiv.org/html/2602.22769v4)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Graph and tool removal change operational packages

 Graph replacement uses direct Qwen3-Embedding-4B context index; tool ablation disables calls. Operational package interventions, not independent proof of causal graph semantics.

The subset and protocol are specified above; exact per-cell sample counts are not supplied.

| System | Average accuracy |
|---|---|
| AMA-Agent | 0.57 |
| AMA-Agent without causality graph | 0.43 |
| AMA-Agent without tool retrieval | 0.44 |

Locator: v4 Table 7 · [Source](https://arxiv.org/html/2602.22769v4)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## The revised paper includes bounded execution tests

 Same Qwen3-32B execution agent; in-episode rollouts. Table 19 instead reports AMA TextWorld 50.5%.

Rollout sample counts not specified in these tables/Appendix H; do not infer from offline QA totals

| System | TextWorld E2E (%) | TextWorld QA (%) | Spider2 E2E (%) | Spider2 QA (%) |
|---|---|---|---|---|
| AMA-Agent | 51.5 | 40.4 | 26.2 | 57.4 |
| LongContext | 47.5 | 33.0 | 23.5 | 50.9 |

Locator: v4 Table 6; discrepancy with Table 19 noted · [Source](https://arxiv.org/html/2602.22769v4)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Judge calibration covers one answer model

Judge agreement 92.67%. Calibration sample is one answer model, not all systems or full benchmark.

300 GPT-5.2 output instances, 50 per domain; human adjudication

| Judgment | Count |
|---|---|
| True positive | 190 |
| False positive | 7 |
| False negative | 15 |
| True negative | 88 |

Locator: v4 Table 17 · [Source](https://arxiv.org/html/2602.22769v4)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

The evidence supports trajectory-QA gains and a bounded rollout check, but cross-table discrepancies, raw-log code fallback, and citation gaps limit architectural attribution and transfer claims.

- **What the evidence supports & score boundary:** Graph extraction remains lossy semantic abstraction while the code fallback retains raw-log access; correlation across six systems does not establish per-example QA predictiveness for execution, and no cross-task transfer claim is warranted.
- **Cross-table & metric conflicts:** Table 6 TextWorld AMA-Agent (51.5%) conflicts with Table 19 (50.5%) without reconciliation; Table 22 Qwen3-32B AMA (0.5629) differs from Table 5 (0.5722) and model ordering is not fully preserved; Table 8 counts (33 embodied / 34 software-engineering) conflict with Table 9 (30 / 36, total 208); the abstract’s 11.16 pp margin matches MemoRAG rather than Table 5’s added EMem; prose claiming judge variance “within 8.1 points” conflicts with Table 16 agreement (84.7%), so judge invariance is unestablished.
- **Traceability & prompt caveats:** EMem and HiMem remain unresolved Anonymous/TODO citations in v4; PDF Appendix K’s construction prompt receives `previous_state_text` despite main §5.1 describing independent local extraction, precluding an unconditional no-error-propagation claim.
- **Remaining gap & next control:** Match raw-log access, tool calls, embeddings, and token budget to compare state graphs against equally detailed non-graph records; retain rollout validation and add matched unseen follow-on tasks for experience transfer.
<!-- EVIDENCE:limitations:END -->
