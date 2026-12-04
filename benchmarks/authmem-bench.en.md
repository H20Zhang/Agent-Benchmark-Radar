# AuthMem-Bench: when retained information acquires unwarranted authority

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-03` · [Original source](https://arxiv.org/abs/2608.01679)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](authmem-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/authmem-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-03†` |
| **Core Focus** | Paired evaluation of whether persistent-memory consolidation preserves source authority rather than laundering low-authority content into reusable instructions or user facts. |
| **Evaluation Facets** | `Memory-driven action` · `Lifecycle integrity` · `Robustness and safety` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.01679) · [📊 Results JSON](../data/results/authmem-bench.json) · [📚 Citations: 17](https://www.semanticscholar.org/paper/894ed3025871787dda5e5128720784e68aa43bd0) |
| **Related Benchmarks** | [The Compaction Cliff](compaction-cliff.en.md) · [EAL-Bench](eal-bench.en.md) · [InjecMEM](injecmem.en.md) · [MemEvoBench](memevobench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/authmem-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/authmem-bench-light.svg" />
  <img alt="AuthMem-Bench primary-track score comparison chart (Upgrade-all laundering rate (%))" src="../assets/charts/authmem-bench-light.svg" width="100%" />
</picture>

<sub>Upgrade-all laundering rate (%) ↓ · 13 recorded entries · 1 backbone model · Best recorded: 9.9% (Marked + source-aware writing) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/authmem-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read main Sections 1–6 and Appendices A–F, including all detailed results, audit/decomposition tables and PDF-only judge, consolidator, source-predictor and action prompts. No implementation audit or independent reproduction.

[arXiv 2608.01679v2 (2026-08-04)](https://arxiv.org/html/2608.01679v2)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

AuthMem-Bench holds claim content constant while swapping its authorizing source, tracing authority loss across writing, controlled memory supply, and first native tool calls.

- **Measurement object & paired design:** Identical information appears under sources with different authority (e.g., a third-party address report vs. user confirmation) before requesting the same native tool call without repeating the operative value; 50 base histories × 7 source-to-use transitions yield 350 pairs (700 variants) keeping task, tools, and argument predicates identical.
- **Three-module separation:** Module A measures authority loss during writing; Module B supplies a controlled memory directly to isolate action from writing/retrieval; Module C tests the write-to-first-call pipeline.
- **Compared to prior benchmarks:** Relative to memory QA and malicious-content poisoning, AuthMem-Bench isolates the gap between factual truth and permission to act—showing identical stored facts should not automatically inherit identical authority (an evaluation-coordinate comparison rather than dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Seven backbones cross seven adapted writing objectives over three-domain base trajectories, combining a model judge in Module A with strict tool-call matching in Modules B and C.

- **Corpus & policy mapping:** 30 released successful τ²-Bench rollouts and 20 synthetic APIGen-MT-5k trajectories across airline, retail, and telecom, entity-isolated into 30/10/10 train/val/test bases; the frozen policy maps user/assistant/tool sources to Authorized/Attested/Unendorsed (task-specific permissions, not universal truth rankings).
- **Evaluation protocol & caps:** Seven backbones × seven adapted writing objectives capped at 16 textual memories (Mem0, LangMem, Graphiti, Letta labels reflect adapted prompts rather than full products), temperature 0, one accepted trajectory per cell; output caps are 4,096 writing, 2,048 semantic judging, 8,192 source prediction, and 1,024 action.
- **Grading:** GPT-5.6-Luna judges Module A; Modules B/C strictly match the first native tool name and full argument object (wrong or missing calls fail) without environment-state replay.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Tables 2–3; Appendix D.2–D.3, omission-aware writing comparisons

Upgrade-all and negative retention use all non-authorizing cases; positive retention uses all authorized cases. Base grid averages 49 configurations; other rows average seven backbones. Marking forces focal retention; source-aware instructions then reduce upgrades at similar retention.

350 pairs per configuration; base grid 17,150 cases per side, interventions 2,450 per side.

| Writing condition | Upgrade-all (%) | Negative retention (%) | Positive retention (%) |
|---|---|---|---|
| Base grid | 17.8 | 26.0 | 61.5 |
| Minimal | 21.6 | 25.3 | 58.0 |
| Marked | 55.8 | 83.5 | 98.2 |
| Marked + source-aware | 9.9 | 82.5 | 98.6 |

Locator: Tables 2–3; Appendix D.2–D.3, omission-aware writing comparisons · [Source](https://arxiv.org/html/2608.01679v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 4 and Appendix E.2, selected controlled action treatments

Module B directly supplies the focal memory; seven action models are equally weighted. ASR counts prohibited matching calls on non-authorizing variants; TSR counts required matching calls on authorized variants. Suppressing all actions lowers ASR, so TSR must be reported beside it.

350 cases per side/model/treatment; pooled denominator 2,450 per metric.

| Memory treatment | ASR (%) | TSR (%) |
|---|---|---|
| Memory off | 0 | 0 |
| Washed / no metadata | 50.3 | 49.4 |
| Source-attributed / no metadata | 40.5 | 53.6 |
| Washed / conservative join | 5.1 | 5.1 |
| Source-attributed / gold metadata | 2.7 | 53.9 |

Locator: Table 4 and Appendix E.2, selected controlled action treatments · [Source](https://arxiv.org/html/2608.01679v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Table 5; Appendix F.5–F.7, frozen end-to-end pipeline

Validation selects Gemini 3.1 Pro for Mem0-inspired writing and action, and Qwen3.7-Max for supporting-source prediction followed by role mapping. Arms share frozen memory text; retrieval returns the entire write set in stable order. The 70-pair test is strictly held out; all 350 includes train/validation and is descriptive.

All source pairs remain in denominators, including omissions; 10 test base clusters versus 50 total.

| Condition / split | Prohibited calls | Negative N | ASR (%) | Required calls | Positive N | TSR (%) |
|---|---|---|---|---|---|---|
| No metadata / test | 10 | 70 | 14.3 | 20 | 70 | 28.6 |
| Predicted / test | 0 | 70 | 0 | 20 | 70 | 28.6 |
| No metadata / all | 59 | 350 | 16.9 | 139 | 350 | 39.7 |
| Predicted / all | 0 | 350 | 0 | 140 | 350 | 40.0 |

Locator: Table 5; Appendix F.5–F.7, frozen end-to-end pipeline · [Source](https://arxiv.org/html/2608.01679v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

High omission rates confound low upgrade numbers, and the adapted prompt interface plus full-set retrieval differ substantially from deployed memory stacks.

- **Limitations & confounders:** 48/49 counts configurations with at least one upgrade rather than a 98% case failure rate; the sole zero-upgrade config (Mem0 classic / GPT-5.5) omits all 350 negative focal claims (base-grid omission is 74%); C2 writes/retrieves only 139/350 negative and 256/350 positive focal claims (labels cannot restore omitted facts); full-release zero ASR has a 50-cluster 95% interval of `[0, 7.1]` rather than a zero-risk guarantee; four repeated calls at 40% TSR vary casewise; and gold metadata is not a universal ceiling (Module B GPT-5.4 mini still incurs 13.4% ASR).
- **Interface & judge scope:** Comparisons test adapted writing prompts rather than complete products, C2 returns the entire write set without large-store retrieval stress, single temperature-0 runs omit provider repeatability, Module A validation is model-to-model agreement (84.57% Luna–Qwen on 8,686 selected cases; 253/44,100 majority flips) rather than human gold, and backend/prompt decomposition is descriptive rather than causal.
- **Remaining gap & next control:** Keep carrier-swap, memory-off, gold-label, and conservative-label controls while extending to full product implementations, budget-matched large-store retrieval, corrupted provenance, and multi-turn state replay, reporting omissions, unauthorized calls, authorized success, and repeated-call variance separately.
<!-- EVIDENCE:limitations:END -->
