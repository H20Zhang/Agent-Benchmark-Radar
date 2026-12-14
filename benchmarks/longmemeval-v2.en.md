# LongMemEval-V2: workflows and file tools for action-history retrieval

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-05` · [Original source](https://arxiv.org/abs/2605.12493)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](longmemeval-v2.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/longmemeval-v2.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-05†` |
| **Core Focus** | Evaluates whether memory systems internalize environment-specific experience from large web-agent trajectory histories. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Multimodal memory` · `Web and live search` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Answer quality` · `Retrieval quality` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2605.12493) · [💻 Code](https://github.com/xiaowu0162/LongMemEval-V2) · [📊 Results JSON](../data/results/longmemeval-v2.json) · [📚 Citations: 46](https://www.semanticscholar.org/paper/0a664e226ad908e615063af230a87cfeaeee5d94) |
| **Related Benchmarks** | [LifeTrail](lifetrail.en.md) · [OmniMemBench](omnimembench.en.md) · [AstroMemBench](astromembench.en.md) · [R²-MobileMemory](r2-mobilememory.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/longmemeval-v2-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/longmemeval-v2-light.svg" />
  <img alt="LongMemEval-V2 primary-track score comparison chart (Accuracy)" src="../assets/charts/longmemeval-v2-light.svg" width="100%" />
</picture>

<sub>Accuracy (%) · 34 recorded entries · 3 backbone models · Best recorded: 81.37% (OPS-Agentic-Memory-v1 / GPT-5.4-mini + DeepSeek-V4-Pro (agent controller); Qwen3.5-9B (fixed reader)) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/longmemeval-v2.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Substantive main 1–6 and Appendices A–E including annotation, evaluation rubrics, full listed controller/sandbox prompts, ablations, qualitative evidence and limitations. Printed numeric tables inspected; graphical curves and screenshot pixels not independently remeasured. No code/execution run.

[arXiv 2605.12493v1 (2026-05-12)](https://arxiv.org/html/2605.12493v1)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

LongMemEval-V2 shifts long-term memory QA onto large web-trajectory archives and compares retrieval pools against file- and coding-tool workflows.

- **Measurement object & construction:** Pre-collected web trajectories are ingested sequentially, compact multimodal evidence is gathered, and a fixed reader answers 451 questions spanning static state, dynamic changes, workflows, gotchas, and false-premise awareness; AgentRunbook-R uses state/event/note pools, whereas AgentRunbook-C searches files via manifests, workflow instructions, and inspection helpers.
- **Compared to prior benchmarks:** Compared with original LongMemEval’s dialogue QA, LongMemEval-V2 centers user–agent tool-use histories and compares file/coding workflows against retrieval; changed questions and controllers prevent direct cross-version subtraction (an evaluation-coordinate comparison, not a claim of direct dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The evaluation protocol defines archive tiers, controllers, and grading controls:

- **History tiers:** Small uses domain-shared 100-trajectory haystacks (~25M tokens); Medium uses roughly 500 trajectories per question (~115M tokens).
- **Evaluation protocol & controllers:** The fixed reader is Qwen3.5-9B (200K-token cap, temperature 0.6, top-p 0.95); the R controller uses Qwen3.5-9B thinking with Qwen3-Embedding-8B, the coding controller uses GPT-5.4-mini xhigh in Codex 0.117.0, and query concurrency is capped at 3.
- **Scoring:** Structured answers use exact/rule matching, while GPT-5.2 medium judges gotcha and false-premise answers.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Main comparisons also change the controller

Answer accuracy and query latency; not lifecycle cost or browser task success. Shared reader and cap; controller models differ by family. C versus Codex is the closer matched controller comparison.

451 questions per tier; overall includes premise questions

| System | Small accuracy (%) | Small query latency (s) | Medium accuracy (%) | Medium query latency (s) |
|---|---|---|---|---|
| RAG: query→slice+notes | 51.0 | 0.2 | 45.9 | 0.3 |
| AgentRunbook-R | 58.6 | 26.9 | 57.0 | 25.8 |
| Codex | 69.9 | 177.2 | 68.7 | 185.8 |
| AgentRunbook-C | 74.9 | 108.3 | 70.1 | 139.9 |

Locator: Table 2, main methods · [Source](https://arxiv.org/html/2605.12493v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Helper functions do not improve every split

 Same coding controller; helpers improve Small but their removal slightly improves Medium, so no blanket accuracy benefit.

The subset and protocol are specified above; exact per-cell sample counts are not supplied.

| System | Small accuracy (%) | Medium accuracy (%) |
|---|---|---|
| AgentRunbook-C | 74.9 | 70.1 |
| AgentRunbook-C without workflow | 70.1 | 64.1 |
| AgentRunbook-C without helper functions | 71.4 | 71.8 |

Locator: Table 2, C ablations · [Source](https://arxiv.org/html/2605.12493v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Oracle evidence uses a different question subset

 Direct QA, not context-gathering; evidence selection and notes change inputs. Not a hard ceiling for main score.

Non-premise/ non-abstention subset, distinct from full 451-question main results; exact count not stated in this table

| System | Direct oracle trajectories (%) | Oracle slices+notes (%) |
|---|---|---|
| Qwen3.5-9B (thinking) | 59.6 | 82.5 |
| GPT-5.4-mini (medium) | 65.3 | 86.3 |

Locator: Figure 4/tabulated pilot, Appendix B · [Source](https://arxiv.org/html/2605.12493v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

File scaffolding improves the measured accuracy/latency tradeoff, yet live task execution and lifelong-update gains remain untested, and selection/metadata caveats apply.

- **What the evidence supports & score boundary:** AgentRunbook-C preserves raw trajectories and gathers evidence (up to 20 states and 200K context tokens) rather than compressing the archive; questions are filtered to defeat no-history frontier models, limiting natural-traffic prevalence claims; `UNKNOWN` scores 0, gotchas accept one correct noncontradictory insight, and premise rubrics accept stating inability to verify the live instance.
- **Reporting & metadata caveats:** Table 1 lists 100–498 sessions while prose targets ~500, so report approximately 500 rather than exact per-item size; two-tier means 72.5 / 69.3 / 48.5 refer to C / Codex / slice+notes (48.5 excludes AgentRunbook-R at 57.8); query templates include `question_type` and `original_goals` metadata, requiring input-parity checks across baselines before causal attribution.
- **Remaining gap & next control:** Compare R and C under the same controller and cost budget, separating insertion, query, and reader costs; preserve identical Small/Medium evidence seeds, test new environments, and add executable downstream tasks with and without history.
<!-- EVIDENCE:limitations:END -->
