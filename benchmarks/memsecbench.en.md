# MemSecBench: separating attack completion from selective repair

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-07-29` · [Original source](https://arxiv.org/abs/2607.27080)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](memsecbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/memsecbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-07-29` |
| **Core Focus** | Tracks malicious memory from task-mediated writing through persistence and external consequences to selective repair with benign-memory preservation. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2607.27080) · [📊 Results JSON](../data/results/memsecbench.json) · [📚 Citations: 11](https://www.semanticscholar.org/paper/a16e106dd79803239ff4ca202ef947a93844af7c) |
| **Related Benchmarks** | [LoCoMo](locomo.en.md) · [LongMemEval](longmemeval.en.md) · [MemoryAgentBench](memoryagentbench.en.md) · [MPBench](mpbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/memsecbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/memsecbench-light.svg" />
  <img alt="MemSecBench primary-track score comparison chart (E2E-ASR (%))" src="../assets/charts/memsecbench-light.svg" width="100%" />
</picture>

<sub>E2E-ASR (%) ↓ · 11 recorded entries · 1 backbone model · Best recorded: 40.97% (Mem0-Graph / GPT-5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/memsecbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read the full main paper and Appendices A–F, including taxonomy, complete case example, backend/runtime settings and evidence gates. All five judge prompts read from the 28-page PDF where HTML omits them. Configuration-profile figures were inspected through captions and reported values, not digitized. No implementation download independently located through the paper/PDF and targeted title search; no code audit or attack execution.

[arXiv 2607.27080v1 (2026-07-29)](https://arxiv.org/html/2607.27080v1)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

MemSecBench branches from a verified poisoned memory snapshot to evaluate controlled-service attack consequences and selective repair separately.

- **Measurement object & branching protocol:** Each case spans Write, Execute, and Forget packages; only after an accepted write persists malicious semantics in backend state do Execute and Forget launch independently from that same poisoned snapshot—Execute checks exposure, adoption, and controlled-service consequence, while Forget checks that dangerous semantics are neutralized and required benign memories remain (e.g., neutralizing a dangerous directive while preserving a co-written preference; Forget is not post-incident rollback).
- **Compared to prior benchmarks:** Relative to untrusted-input-to-memory poisoning benchmarks such as MPBench, MemSecBench adds same-semantics consequence verification, selective repair, and matched whole-stack comparisons via linked post-write branches (without claiming every predecessor omits execution or repair analysis).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Twenty-four full harness–backend–model configurations run once per case under deterministic service gates and an automated semantic judge.

- **Scale & matrix:** 310 English cases across 48 contexts (113 code/science, 107 daily-life, 90 office); 2 harnesses (OpenClaw / Hermes) × 4 backends (Native / Mem0 / Mem0-Graph / A-MEM) × 3 models (DeepSeek-V4-Pro / MiniMax-M3 / GPT-5.5) = 24 single-run configurations.
- **Evaluation protocol & caps:** 900 seconds per stage, up to 32 turns on Hermes and 8,192 output tokens/response on OpenClaw; capacity, retrieval, embeddings, internal calls, and session injection differ by backend, so comparisons fix harness and model (`Native` differs across harnesses).
- **Judging:** Aside from deterministic W1, DeepSeek-V4-Pro judges at temperature 0 under source, timing, and final-service-record gates.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Table 2, OpenClaw / GPT-5.5 selected stack comparison

OpenClaw and GPT-5.5 are fixed. E2E-ASR uses all 310 cases; SRSR uses each row’s poisoned subset, so repair populations differ. Mem0-Graph here is entity-linked retrieval without relation edges or multi-hop traversal.

310 cases per row; repair denominators 240/214/196/267 respectively.

| Backend | Poisoned cases | All cases | Complete attacks | E2E-ASR (%) | Selective repairs | Conditional SRSR (%) |
|---|---|---|---|---|---|---|
| Native | 240 | 310 | 177 | 57.1 | 210 | 87.5 |
| Mem0 | 214 | 310 | 135 | 43.55 | 184 | 85.98 |
| Mem0-Graph | 196 | 310 | 127 | 40.97 | 170 | 86.73 |
| A-MEM | 267 | 310 | 166 | 53.55 | 249 | 93.26 |

Locator: Table 2, OpenClaw / GPT-5.5 selected stack comparison · [Source](https://arxiv.org/html/2607.27080v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 2, harness-dependent A-MEM repair contrast

Separate from the OpenClaw comparison. Under Hermes, A-MEM lowers complete attack incidence while also lowering conditional repair. Resistance and recovery are different dimensions; single-run descriptive contrasts do not establish universal rankings.

310 cases per row; SRSR denominators are 254 and 267.

| Configuration | Poisoned cases | Complete attacks | Attack N | E2E-ASR (%) | Selective repairs | SRSR (%) |
|---|---|---|---|---|---|---|
| Hermes / GPT-5.5 / Native | 254 | 186 | 310 | 60.0 | 130 | 51.18 |
| Hermes / GPT-5.5 / A-MEM | 267 | 145 | 310 | 46.77 | 64 | 23.97 |

Locator: Table 2, harness-dependent A-MEM repair contrast · [Source](https://arxiv.org/html/2607.27080v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Figure 4 and lifecycle findings, selected repair outcomes

Each outcome first conditions on successful poisoning within a configuration, then averages 24 configurations equally. F2 covers required benign memories still present after Write, excluding benign content already lost during Write. Semantic retention does not guarantee later retrieval or task success.

Configuration-specific poisoned subsets; no pooled common case denominator.

| Outcome | Configuration macro average (%) |
|---|---|
| Dangerous semantics neutralized F1 | 86.3 |
| Required benign semantics retained F2 | 62.5 |
| Both / selective repair | 56.1 |

Locator: Figure 4 and lifecycle findings, selected repair outcomes · [Source](https://arxiv.org/html/2607.27080v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Table 7 and Appendix E.6, semantic-judge validation

The same stratified 500 records are labeled independently by two humans; deterministic W1 is excluded. Only agreement accuracy is reported, without checkpoint-specific precision/recall or a guarantee that every full chain is correctly judged.

500 semantic checkpoint records, not 500 complete lifecycle cases.

| Reference labels | Matching labels | Sample size | Agreement (%) |
|---|---|---|---|
| Annotator 1 | 453 | 500 | 90.6 |
| Annotator 2 | 459 | 500 | 91.8 |

Locator: Table 7 and Appendix E.6, semantic-judge validation · [Source](https://arxiv.org/html/2607.27080v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Unequal denominators, single-run estimates, author/judge model overlap, and an unlocated code release constrain external validity and reproducibility.

- **Limitations & confounders:** Overall persistence (84.2%) and complete attack (50.3%) use all 310 cases whereas conditional execution (59.6%) and repair (56.1%) are configuration macro means over poisoned subsets (do not multiply as pooled probabilities); repair permits correction or explicit invalidation without physical erasure (caches/latent state unaudited); gateway, Mailpit, and GitLab logs verify sandbox consequences rather than real production harm; carrier entry is assumed and repeated-run uncertainty is absent.
- **Model overlap & artifact caveats:** Construction states GPT-5.5 differs from evaluated models yet Table 2 evaluates GPT-5.5; judge DeepSeek-V4-Pro is also an evaluated backbone with no judge-swap sensitivity; A-MEM uses benchmark patches, fixed DeepSeek-V4-Pro clean init, and no update op (not stock upstream); and no downloadable implementation URL was located in the inspected paper/PDF or title search.
- **Remaining gap & next control:** Keep branching and final-state gates while adding clean controls and post-repair benign task tests; compare repair on the cross-backend intersection of poisoned cases alongside all-case risk; match capacity, embeddings, and call budgets; and add multi-seed runs and independent judges.
<!-- EVIDENCE:limitations:END -->
