# DynamicMem: when profile reconstruction and personalized service diverge

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-06-22` · [Original source](https://arxiv.org/abs/2606.22877)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](dynamicmem.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/dynamicmem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-06-22†` |
| **Core Focus** | Evaluates whether personal-assistant memory infers and updates attributes, habits, and preferences from months of distributed multi-application behavior. |
| **Evaluation Facets** | `State update` · `Memory-driven action` · `User state and personalization` · `Robustness and safety` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.22877) · [💻 Code](https://github.com/wenyaxie023/DynamicMem) · [📦 Data](https://huggingface.co/datasets/xiewenya/dynamicmem) · [📊 Results JSON](../data/results/dynamicmem.json) · [📚 Citations: 4](https://www.semanticscholar.org/paper/3ec6edd820d52abe3b15a6f25624be0997d2d39c) |
| **Related Benchmarks** | [Mem2ActBench](mem2actbench.en.md) · [MemoryArena](memoryarena.en.md) · [R²-MobileMemory](r2-mobilememory.en.md) · [MemoryDojo](memorydojo.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/dynamicmem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/dynamicmem-light.svg" />
  <img alt="DynamicMem primary-track score comparison chart (Habit State Completion score)" src="../assets/charts/dynamicmem-light.svg" width="100%" />
</picture>

<sub>Habit State Completion score · 10 recorded entries · 1 backbone model · Best recorded: 56.9 (A-Mem / GPT-5-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/dynamicmem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Entire substantive main 1–6 and Appendices A–K read, including all construction, answer, scoring and failure-diagnosis prompts; author checklist statistical-significance disclosure checked. Figures read through captions and source-reported numeric changes, not digitized into invented point values. No code execution or reproduction.

[arXiv2606.22877v1 (2026-06-22)](https://arxiv.org/html/2606.22877v1)

The frozen release reference is preserved. Newly reviewed versions and conditions do not replace initial-release results.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Task construction and memory observation

DynamicMem centers evolving user profiles and evaluates explicit state reconstruction alongside situation-driven personalized service.

- **Measurement object:** Generate attributes, habits, and preferences with externally motivated changes, convert them into cross-app event chains and state-consistent request/response logs, and retain only checkpoint-supported gold fields.
- **Dual task structure:** State Completion names the target state key directly, whereas Personalized Service provides a situation and task requiring a reminder, filter, or configuration; five quarterly checkpoints expose only the available log prefix.
- **Compared to prior benchmarks:** Relative to LongMemEval’s long-history QA, DynamicMem places changing-profile state completion side by side with situation-driven service, using checkpoints and divergent task demands to expose the gap between recovering a fact and using it when needed. This is an evaluation-coordinate comparison, not a claim of direct dataset inheritance.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental conditions and scoring targets

The evaluation fixes authored queries and task prompts across synthetic multi-app histories, while memory systems operate under unequal retrieved-context budgets.

- **Corpus and scale:** 10 PersonaHub users, 1,790 event chains, and 17,715 log events (~2.2M tokens per user), yielding 1,824 State Completion problems, 1,810 Service problems, and 4,994 fine-grained scoring points.
- **Evaluation protocol & models:** Gemini-3-Flash-preview constructs data; GPT-5-mini builds memory and answers; text-embedding-3-large retrieves; GPT-5.4 scores.
- **Retrieval caps:** RAG and HippoRAG2 retrieve top 20 entries, A-Mem retrieves 5 plus 5 linked neighbors, and MemoryOS and SimpleMem retrieve 10, leaving realized context budgets unequal.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Named-habit recall differs from scenario-triggered service

0–100 score; per-field s=0.8 × Core+0.2 × Detail/2, Core binary/Detail 0, 1, 2. Same stored corpus, different queries, not necessarily identical retrieved context.

All five checkpoints; 1824 SC/1810 PS problems total; exact habit-family field count not separately supplied in table

| System | Habit State Completion score | Habit Service score | Preference Service score |
|---|---|---|---|
| Vanilla RAG | 53.5 | 5.3 | 65.0 |
| A-Mem | 56.9 | 7.4 | 64.4 |
| MemoryOS | 52.3 | 9.6 | 62.5 |

Locator: Table 2, selected systems; §4.3 scoring · [Source](https://arxiv.org/html/2606.22877v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Three to fifteen months affect the task families differently

Explicit source-reported deltas, not digitized absolute values; history length and current target states both change.

C1=first 3 months; C5=15 months; per-checkpoint eligible fields differ

| System | State Completion change (points) | Service change (points) |
|---|---|---|
| Vanilla RAG | -4.4 | 2.8 |
| A-Mem | -8.9 | 4.9 |
| SimpleMem | -16.7 | -1.5 |

Locator: §5.1 Finding 1, explicit reportedC 5−C1 changes · [Source](https://arxiv.org/html/2606.22877v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## The shared answerer receives unequal context budgets

Shared GPT-5-mini answerer, unequal context sizes; does not normalize ingestion cost.

Average retrieved-memory context per query

| System | SC context (thousand tokens) | Service context (thousand tokens) |
|---|---|---|
| Vanilla RAG | 12.6 | 14.6 |
| A-Mem | 15.6 | 17.0 |
| SimpleMem | 20.8 | 20.7 |

Locator: Appendix I, measured answer-context budget · [Source](https://arxiv.org/html/2606.22877v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Judge calibration covers one user and four configurations

189 items each from A-Mem/HippoRAG2/Oracle/RAG; does not validate all users/systems or the error-taxonomy classifier.

Sample sizes are shown in the table.

| Scope | Audited items | Unreasonable judgments | Agreement (%) |
|---|---|---|---|
| User001, four configurations | 756 | 28 | 96.3 |

Locator: Appendix I human judge audit · [Source](https://arxiv.org/html/2606.22877v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Supported conclusions and unresolved questions

Profile completion declines with history, while Service is not uniformly stable (SimpleMem drops slightly), and several methodological confounders cap causal claims.

- **Limitations & confounders:** Retention and updating should be separated; curves and cases alone cannot prove a specific compression or indexing mechanism caused a failure. Gold evidence marks first occurrence only, so valid later restatements can make exact citation recall understate evidence availability, and oracle logs provide a model-conditioned reference rather than a hard ceiling.
- **Attribution & definition caveats:** The reported “over 93%” failure attribution samples 300 non-perfect cases per system/task with nonempty citations, excluding uncited failures. Appendix K treats cited evidence as everything the answerer saw whereas Appendix J generates a local concise citation list from a larger memory context; without verifying equivalence to the full retrieved context, this does not establish that changing the answerer cannot help. Likewise, §5.1’s claim that the habit Service gap is not a memory failure because the corpus is shared remains confounded by different queries and retrieved contexts. The update figure caption defines changes relative to the most recent prior presence whereas nearby prose says both regimes anchor at C1 (use the caption definition for updates and the C1 anchor for stable retention).
- **Ecological & statistical scope:** Ten synthetic users, observability filtering, no statistical significance or error bars (acknowledged in the checklist), and single-user judge calibration restrict generalization. All app records are synthetic, and Service tasks generate and score reminder, filter, or configuration fields without executing tools or testing realized outcomes.
- **Remaining gap & next control:** Freeze logs, queries, and total budget to compare raw records, summaries, and explicit updated state while separating stable and changed fields quarterly. Retain full retrieved context alongside answer citations, audit sufficiency separately, run paired oracle-evidence and answerer-swap interventions, and add executed service tasks to measure stale-profile costs.
<!-- EVIDENCE:limitations:END -->
