# RealMem: response consistency in evolving project dialogues

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-01` · [Original source](https://aclanthology.org/2026.findings-acl.703/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](realmem.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/realmem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-01†` |
| **Core Focus** | Evaluates long-term memory over project-oriented cross-session interactions whose goals, artifacts, and relevant state evolve over time. |
| **Evaluation Facets** | `State update` · `Memory-driven action` · `Conversation and long histories` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2026.findings-acl.703/) · [💻 Code](https://github.com/AvatarMemory/RealMemBench) · [📊 Results JSON](../data/results/realmem.json) · [📚 Citations: 25](https://www.semanticscholar.org/paper/0ae281ed1924a8f79642f0828927790e515f0142) |
| **Related Benchmarks** | [LongMemEval](longmemeval.en.md) · [MemGUI-Bench](memgui-bench.en.md) · [MEMLENS](memlens.en.md) · [MemoryAgentBench](memoryagentbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/realmem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/realmem-light.svg" />
  <img alt="RealMem primary-track score comparison chart (Reported QA Score; rubric 0–3, table scaling unspecified)" src="../assets/charts/realmem-light.svg" width="100%" />
</picture>

<sub>Reported QA Score; rubric 0–3, table scaling unspecified · 5 recorded entries · 1 backbone model · Best recorded: 0.804 (Oracle · memory / GPT-4o) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/realmem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 17 proceedings pages, pp.14349–14365: §§1–6, limitations and Appendix A.1–A.6, including scenario definitions, supplementary baselines/judges, human protocol, complete provided cases and scoring prompts. Visually checked Table 2 and inspected the scoring rubric.

[ACL 2026 / 2026-07 / 2026.findings-acl.703](https://aclanthology.org/2026.findings-acl.703.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

RealMem embeds natural follow-up queries inside interleaved evolving project dialogues to measure consistency with the latest project commitments.

- **Measurement object & construction:** Project blueprints drive interleaved session plans where simulated users see current/prior events and the assistant relies on extracted memories and a global schedule, feeding extraction, deduplication, and schedule updates into later dialogue; queries occur mid-dialogue rather than only at the end (§3).
- **Illustrative item:** Extending a trip by two West Coast days under a fixed twelve-day limit requires identifying which prior commitments must change rather than appending destinations (Appendix A.5); QA judging checks consistency with latest relevant memory, not trip execution.

### Measurement genealogy

- **Compared to prior benchmarks:** Relative to LoCoMo’s conversational histories and LongMemEval’s update questions, RealMem targets interleaved project states and in-dialogue continuation requests, with HaluMem as a related consistency reference.
- **Remaining gap:** Executing a plan revision or artifact edit while respecting active commitments remains unmeasured.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol specifies corpus scale, two evidence tracks, and unpinned controls (§5; Appendix A.1):

- **Scale & mix:** The synthetic corpus covers 11 scenarios, over 2,000 sessions, and 1,415 queries, of which only 24 target temporal reasoning.
- **Evaluation protocol & tracks:** GPT-4o-mini extracts memories, GPT-4o-mini or GPT-4o answers, and GPT-4o judges; memory-only uses top-20 entries while session context supplies top-5 associated original sessions (MemoryOS lacks the session track).
- **Unpinned settings:** Embedders and hyperparameters follow each implementation, with exact decoding, context budgets, and repetition counts left unpinned.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected Table 2 facts. Every row uses GPT-4o as answerer and judge, but memory and session tracks expose different evidence. Values are retained on the paper’s reported scale because its mapping from the 0–3 response-consistency rubric is not stated. Oracle is a gold-evidence control.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| LightMem / GPT-4o / session | RealMem; benchmark contains 1,415 evaluated query items | Reported QA Score; rubric 0–3, table scaling unspecified | 0.623 | Top-5 source sessions; GPT-4o judge | Table 2, p.14355 (PDF p.7) |
| Mem0 / GPT-4o / session | RealMem; benchmark contains 1,415 evaluated query items | Reported QA Score; rubric 0–3, table scaling unspecified | 0.609 | Top-5 source sessions; GPT-4o judge | Table 2, p.14355 (PDF p.7) |
| Graph Mem / GPT-4o / session | RealMem; benchmark contains 1,415 evaluated query items | Reported QA Score; rubric 0–3, table scaling unspecified | 0.567 | Top-5 source sessions; GPT-4o judge | Table 2, p.14355 (PDF p.7) |
| MemoryOS / GPT-4o / memory | RealMem; benchmark contains 1,415 evaluated query items | Reported QA Score; rubric 0–3, table scaling unspecified | 0.567 | Top-20 memory entries; GPT-4o judge | Table 2, p.14355 (PDF p.7) |
| Oracle / GPT-4o / memory | RealMem; benchmark contains 1,415 evaluated query items | Reported QA Score; rubric 0–3, table scaling unspecified | 0.804 | Gold relevant memory; not deployable retrieval; GPT-4o judge | Table 2, p.14355 (PDF p.7) |

Source: [Table 2, p.14355 (PDF p.7)](https://aclanthology.org/2026.findings-acl.703.pdf)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Track winners depend on the answerer, while unexplained score scaling and unclear human-validation overlap constrain accuracy claims.

- **Winner & scaling caveats:** With GPT-4o, LightMem—not Graph Mem as prose broadly claims—leads the Table 2 session track; the judge uses a 0–3 rubric whose mapping to fractional table scores is unstated, so scores cannot be read as verified accuracy percentages.
- **Validation & scope limits:** Human validation covers 30 four-way comparisons split 15 each across two annotators with unclear overlap; synthetic proportions do not reflect real-world temporal-task prevalence, and no tool execution is evaluated.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & controls:** Publish item-level rubric scores and normalization rules, then fix answerer, embedder, and context token budgets across tracks.
- **Execution & clustering checks:** Replay identical project revisions in varied orders, score executable plan updates for reappearance of cancelled requirements, and cluster uncertainty by user/project rather than treating queries as independent.
<!-- EVIDENCE:next:END -->
