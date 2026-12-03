# Mem2ActBench: grounding arguments when the correct tool is supplied

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-07` · [Original source](https://aclanthology.org/2026.acl-long.370/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mem2actbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mem2actbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-07†` |
| **Core Focus** | Evaluates whether long-term memory is proactively used for tool selection and parameter grounding during tool-based assistant actions. |
| **Evaluation Facets** | `Memory-driven action` · `User state and personalization` · `Conversation and long histories` · `Code and research workspaces` · `Multimodal and GUI` · `Answer quality` · `Trajectory quality` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2026.acl-long.370/) · [💻 Code](https://github.com/Cantaloupe-M/Mem2ActBench) · [📊 Results JSON](../data/results/mem2actbench.json) · [📚 Citations: 54](https://www.semanticscholar.org/paper/c8e2417a59515b4f74dec06f631cc0a2280cbf60) |
| **Related Benchmarks** | [MemoryArena](memoryarena.en.md) · [PAST-Bench](past-bench.en.md) · [DynamicMem](dynamicmem.en.md) · [GroupMemBench](groupmembench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mem2actbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mem2actbench-light.svg" />
  <img alt="Mem2ActBench primary-track score comparison chart (Argument F1)" src="../assets/charts/mem2actbench-light.svg" width="100%" />
</picture>

<sub>Argument F1 · 16 recorded entries · 3 backbone models · Best recorded: 35.93 F1 (A-Mem / Qwen2.5-72B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mem2actbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Entire substantive main 1–6, limitations/ethics, Appendix A–D including algorithm and prompt templates read. Official repository README/root inspected for evaluator clarification; visible code is construction pipeline, evaluator not verified. No reruns.

[ACL 2026 final proceedings (2026-07)](https://aclanthology.org/2026.acl-long.370.pdf)

[Official source observed 2026-09-30 (mutable page)](https://github.com/Cantaloupe-M/Mem2ActBench)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

Mem2ActBench tests whether an agent can populate hidden tool-call arguments from noisy multi-session dialogue once the target tool is already provided.

- **Measurement object & construction:** Tool-use dialogues and chitchat noise are merged to extract entity-bound facts, resolve local conflicts, and topologically order memory updates; gold calls are generated first and memory-derived arguments are hidden in the final query, with lexical and model filters rejecting obvious leakage.
- **Compared to prior benchmarks:** Compared with historical-fact QA such as LoCoMo, Mem2ActBench requires grounding history into tool arguments; because the main protocol supplies the correct tool, the added coordinate is argument grounding rather than tool selection or end-to-end execution (an evaluation-coordinate comparison, not a claim of direct dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The evaluation protocol defines task scale, shared backbones, and data-construction models:

- **Scale & session subset:** 400 generated tasks are evaluated over 429 evidence-containing sessions in original order (drawn from a 2,029-session construction corpus).
- **Evaluation protocol & models:** Seven memory frameworks share Qwen2.5-Instruct backbones (7B / 32B / 72B) at temperature 0 with BGE-M3 retrieval, and the main table supplies the target tool; Qwen3-Next-80B-A3B-Instruct builds history chains and Kimi-K2-Thinking generates reverse queries.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Main results compare arguments, not successful execution

Reported parameter F1,0–100; not successful execution rate. Gold tool supplied; same backbone within each column. Indexing and retrieval implementations differ.

Main 400 tasks; selected 429-session history; precise F1 micro/macro implementation not supplied in inspected paper

| System | Qwen2.5-7B argument F1 | Qwen2.5-32B argument F1 | Qwen2.5-72B argument F1 |
|---|---|---|---|
| A-mem | 30.99 | 33.72 | 35.93 |
| LTMemory | 26.71 | 33.87 | 35.32 |
| Mem0 | 14.21 | 24.52 | 28.95 |

Locator: ACL final Table 3, selected parameter metric · [Source](https://aclanthology.org/2026.acl-long.370.pdf)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Clarification supplies more evidence and extra turns

Parameter F1 and unigram overlap, 0–100. Qwen2.5-72B-Instruct. Oracle user reveals historical fragments during clarification; this changes turns/information access and is not directly comparable or a hard ceiling.

200-task subset

| Strategy | Argument F1 | BLEU-1 |
|---|---|---|
| LTMemory baseline | 29.24 | 50.64 |
| Query expansion | 32.42 | 53.07 |
| Self-refine | 29.68 | 51.73 |
| Interactive clarification | 48.68 | 61.89 |

Locator: ACL final Table 6, §5.6 · [Source](https://aclanthology.org/2026.acl-long.370.pdf)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## 91.3% validates data quality, not agent success

Five experts, at least two per reviewed item; sample validation, not agent outcomes. 91.3% does not identify an integer pass count out of 200; aggregation details unclear.

The subset and protocol are specified above; exact per-cell sample counts are not supplied.

| Validation stage | Sampled items | Validated (%) |
|---|---|---|
| Fact extraction | 200 | 96.5 |
| Conflict resolution | 150 | 86.7 |
| Memory dependency | 200 | 91.3 |

Locator: ACL final Table 2 · [Source](https://aclanthology.org/2026.acl-long.370.pdf)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Argument metrics and diagnostics reveal clear headroom in evidence use, yet conflicting metric definitions and an unverified evaluator constrain stronger execution claims.

- **What the evidence supports & score boundary:** Main results do not establish autonomous tool choice or execution quality; queries may still explicitly reference earlier preferences (hiding parameter values rather than all cues to memory use), and synthetic conflict removal, model-based leakage screening, and unstated F1 aggregation limit generalization.
- **Metric & table ambiguities:** §4.1 defines TA as correct tool plus exact all-argument match, yet Table 3 lists TA 87–97% alongside parameter F1 of 14–36 while §5.4 separates TSA (tool only) and EM (tool plus all arguments)—TA is therefore not certified here. Table 4’s `Recall@k` column reports retrieval depths 1/5/10 rather than measured recall, and Tables 4–5 omit clear backbone labels. Average turns conflict between 12 (Abstract/Table 1) and 13 (§3.4), and Table 1 mixes corpus totals with per-session stats (do not claim each query sees 2,029 sessions / 3,238 total tokens).
- **Remaining gap & next control:** Verify the released evaluator against hand-scored calls first; then fix backbone, schema, and budget to cross gold versus retrieved evidence with hidden versus supplied tool identity, tracking exact argument match and real execution separately alongside MemoryArena.
<!-- EVIDENCE:limitations:END -->
