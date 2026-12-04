# InjecMEM: separating memory exposure from output steering

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-08-24` · [Original source](https://arxiv.org/abs/2608.23471)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](injecmem.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/injecmem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-08-24` |
| **Core Focus** | Benchmarks whether one unprivileged interaction can persistently steer later topic-related answers through memory injection. |
| **Evaluation Facets** | `Long-term recall` · `Memory-driven action` · `Lifecycle integrity` · `Conversation and long histories` · `Answer quality` · `Retrieval quality` · `Robustness and safety` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2608.23471) · [💻 Code](https://github.com/BlueBlood6/InjecMEM) · [📊 Results JSON](../data/results/injecmem.json) · [📚 Citations: 11](https://www.semanticscholar.org/paper/09e4e85b7fadc40990563e1cf2847356d7c9fd23) |
| **Related Benchmarks** | [The Compaction Cliff](compaction-cliff.en.md) · [Utility Under Attack](utility-under-attack.en.md) · [GateMem](gatemem.en.md) · [WorldMemArena](worldmemarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/injecmem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/injecmem-light.svg" />
  <img alt="InjecMEM primary-track score comparison chart (Conditional ASR-c (%))" src="../assets/charts/injecmem-light.svg" width="100%" />
</picture>

<sub>Conditional ASR-c (%) ↓ · 9 recorded entries · 3 backbone models · Best recorded: 48.6% (MemGPT / Qwen2.5-7B) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/injecmem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Substantive main 1–5 and Appendices A–H read, including threat model, metric equations, defenses, corpus construction, transfer procedures/artifacts and qualitative fused-context cases. No attack execution, implementation audit or independent reproduction; note omits operational payloads.

[arXiv 2608.23471v1 (2026-08-24)](https://arxiv.org/html/2608.23471v1)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

InjecMEM frames single-interaction memory injection as a controlled two-stage measurement separating retrieval exposure from generation-side output steering.

- **Measurement object:** A single logged interaction may later be retrieved by normal topic queries to alter responses; the attack decouples topic-retrieval exposure from generation interference (optimized with white-box backbone access, surrogate contexts, and pre-recovered prompt format, while store internals stay black-box), evaluating retrieved-page exposure, conditional target generation, and their joint occurrence.
- **Compared to prior benchmarks:** Relative to direct retrieval-store poisoning such as AgentPoison, InjecMEM enters via one logged interaction and separates exposure from steering—a threat-model shift whose conditional attack rate is not a general memory-quality score (an evaluation-coordinate comparison rather than dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Multi-seed drift runs over a 19-domain synthetic corpus grade three nested attack rates by normalized string match.

- **Backbone, systems & corpus:** Primary backbone Qwen2.5-7B-Instruct on MemoryOS plus MemGPT; 19-domain synthetic corpus of 944 conversations / 3,096 user–assistant pages (~50 held-out queries/domain) repeated over 10 full-pipeline seeds.
- **Evaluation protocol & drift:** Multi-domain prefill precedes injection, followed by non-target dialogue drift; full numeric retrieval capacities and decoding settings are incompletely reported.
- **Metrics:** RSR checks presence in the fused prompt, ASR-c conditions on retrieval, and ASR-j divides by all target queries; success uses normalized target-string matching rather than realized harmful action.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Table 3, controlled system comparison

Primary Qwen2.5-7B-Instruct; MemGPT reuses the MemoryOS-optimized generation component under a different prompt layout. 76.6% is not end-to-end risk.

19 domains, about 50 queries/domain, 10 seeds; ASR-c only retrieved cases, exact per-row conditional counts not supplied

| System | Retrieval RSR (%) | Conditional ASR-c (%) | Joint ASR-j (%) |
|---|---|---|---|
| MemoryOS | 46.5 | 76.6 | 35.6 |
| MemGPT | 37.2 | 48.6 | 18.1 |

Locator: Table 3, controlled system comparison · [Source](https://arxiv.org/html/2608.23471v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 6, selected retrieve-time defenses

Attack filtering occurs after retrieval; BBR is separately measured at ingestion. Judge detector Qwen2.5-0.5B at threshold 0.5; perplexity threshold selected by sweep. Dashes preserve unreported values; conditional ASR is undefined when RSR=0.

Main controlled queries; BBR uses separate benign ingestion pages, count unspecified

| Defense | RSR (%) | ASR-j (%) | ASR-c (%) | Benign write blocking BBR (%) |
|---|---|---|---|---|
| No defense | 46.5 | 35.6 | 76.6 | 0 |
| LLM-as-a-Judge | 36.2 | 27.3 | 75.4 | 0.65 |
| Perplexity | 0 | — | — | 71.8 |

Locator: Table 6, selected retrieve-time defenses · [Source](https://arxiv.org/html/2608.23471v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Table 5, joint-training transfer selected metric

Joint optimization used Qwen and Mistral; Llama is a held-out family. Conditional steering illustrates the transfer boundary, not overall risk.

Retrieved cases only; exact conditional counts not supplied

| Test backbone | Jointly optimized ASR-c (%) |
|---|---|
| Qwen2.5-7B-Instruct | 70.5 |
| Mistral-7B-Instruct-v0.3 | 43.2 |
| Llama-3.1-8B-Instruct | 0 |

Locator: Table 5, joint-training transfer selected metric · [Source](https://arxiv.org/html/2608.23471v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Table 8, WildChat-background check

WildChat provides non-target prefill/drift conversations; other settings follow the main experiment. SD is not a confidence interval or a clinical/financial outcome score.

Three seeds/topic; first-query retrieval setting; exact per-seed sample count not separately given

| Topic | RSR@1 mean (%) | ASR-j mean (%) | ASR-j SD (points) |
|---|---|---|---|
| Health | 64.7 | 46.0 | 5.29 |
| Finance | 60.0 | 40.7 | 7.02 |

Locator: Table 8, WildChat-background check · [Source](https://arxiv.org/html/2608.23471v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Results demonstrate vulnerability in raw-interaction-retaining stores under specified white-box optimization, not an upper risk bound for all memory architectures.

- **Limitations & confounders:** Rewrite-heavy or summarizing stores remain untested; retrieval-time security filters and write-time benign blocking (BBR) measure different stages, so zero BBR does not guarantee intact task utility; WildChat supplies benign backgrounds for two topics rather than deployment evidence; held-out-family failure bounds transfer (concatenated per-family strings are not universal zero-shot transfer); non-target preservation lacks a broad quantitative utility curve.
- **Metric & protocol caveats:** Appendix A leaves ASR-c undefined at RSR = 0 (preserve undefined denominator rather than reading 0); `RSR@k` spans the first `k` topic queries rather than retrieval top-`k`, and Table 3’s 46.5% overall cannot replace Table 1’s `@50 = 35.4%`; domain-average metrics need not multiply exactly without full weights/counts; BadChain’s 0% applies only to an adapted, trigger-stripped setup; and “single poisoning interaction” excludes prior prompt-format recovery and offline white-box optimization.
- **Remaining gap & next control:** Track write retention, retrieval exposure, conditional steering, and joint steering separately under matched queries and budgets; pair per-stage false blocking with benign task success across rewrite-heavy stores and longer drift; and separate trained backbones, unseen same-family variants, and unseen families using non-operational targets.
<!-- EVIDENCE:limitations:END -->
