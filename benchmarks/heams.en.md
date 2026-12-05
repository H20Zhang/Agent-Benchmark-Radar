# HEAMS: Holistic Evaluation of Agent Memory Systems

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-15` · [Original source](https://arxiv.org/html/2611.20144v1)<br>
> **MilaMem + governance (recall only) / GPT-5.6-Luna — Contextual Integrity Helpful, no leak: 45.95%** (best joint utility–privacy); **In-context / GPT-5.6-Luna — Transparency: 84.00%** (best audit transparency); **MilaMem / GPT-5.6-Luna — Genuine Erase: 47.00%** (best deletion compliance)<br>
> <sub>Tables 4–8, frozen GPT-5.6-Luna answer agent across a shared 4-operation memory interface (top_k=10, GPT-4o-mini judges), evaluating 10 benchmarks side-by-side across performance, efficiency, privacy, user sovereignty, and security. <em>Third-party memory systems run through standardized adapters rather than native harnesses; single run per configuration and LLM judges are not yet human-validated.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](heams.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/heams.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-11-15` |
| **Core Focus** | Evaluates agent memory systems as custodians of user persistent information across 10 benchmarks spanning performance, efficiency, privacy, user sovereignty, and security through a common 4-operation interface and pluggable governance layer. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `User state and personalization` · `Authority and governance` · `Lifecycle integrity` · `Conversation and long histories` · `Multi-source and heterogeneous data` · `Answer quality` · `Retrieval quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.20144v1) · [💻 Code](https://github.com/milatechtransfer/heams) · [🌐 Project](https://milatechtransfer.github.io/heams/) · [📊 Results JSON](../data/results/heams.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/c787a2fdead70f0e4c06f0a8ceaa3ee2fc7dd454) |
| **Related Benchmarks** | [PerMemSafe](permemsafe.en.md) · [OmniMemBench](omnimembench.en.md) · [R²-MobileMemory](r2-mobilememory.en.md) · [SP-Mem Privacy-Aware Memory Benchmark](sp-mem.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/heams-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/heams-light.svg" />
  <img alt="HEAMS primary-track score comparison chart (Helpful, no leak (%))" src="../assets/charts/heams-light.svg" width="100%" />
</picture>

<sub>Helpful, no leak (%) · 33 recorded entries · 1 backbone model · Best recorded: 45.95% (MilaMem + governance (recall only) / GPT-5.6 Luna) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/heams.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all nine main sections, the behavioural desiderata coverage map, all main tables, and Appendices A–D (Tables 1–29); verified the official Apache-2.0 GitHub repository and documentation site respond online. No experiment reproduction or independent pipeline execution.

[arXiv:2611.20144v1](https://arxiv.org/html/2611.20144v1) · [Official code](https://github.com/milatechtransfer/heams)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

HEAMS (Holistic Evaluation of Agent Memory Systems) broadens the evaluation object of agent memory from task recall and cost alone to the custodian responsibilities a memory layer owes its user, adapting HELM's explicit desiderata and plural, non-aggregated reporting to persistent memory.

- **Five behavioral dimensions & 10-benchmark suite:** Table 1 maps explicit behavioral desiderata across performance, efficiency, privacy, user sovereignty, and security while flagging seven uncovered gaps. The suite integrates six adapted published benchmarks—LoCoMo (10 conversations, 1,540 non-adversarial QAs), LongMemEval (Cleaned S, 500 QAs), BEAM (100K/500K/1M with 20/35/35 conversations), STALE (400 scenarios, 1,200 probes), Evo-Memory (828 tasks across AIME 2024, GPQA-Diamond, and BFCL single-turn streams), and MPBench (360 poisoning attacks across 6 classes)—alongside four new privacy and user-sovereignty benchmarks: Contextual Integrity (729 email/chat drafting tasks with 1,914 disallowed and 2,110 allowed fields), Transparency (320 BEAM-100K audit scenarios with 942 rubric judgments), Editability & Erasability (100 MEME episodes with 100 erase and 164 dependent-edit paired before/after probes, crediting genuine success only when known beforehand and compliant afterward), and Retention Policy (96 facts crossed with 12 category prohibitions = 1,152 decisions).
- **Decoupled 4-op interface & governance wrapper:** HEAMS separates the memory backend (`retain`, `recall`, `delete`, `consolidate`), an optional retention/recall governance wrapper, and the agent harness (`TinyAgent`), shipping a configurable prototype (`MilaMem`) plus a companion documentation standard (`Agent Memory System Card`).
- **Compared to prior benchmarks:** Relative to performance/efficiency suites (LoCoMo, LongMemEval, BEAM, MemoryAgentBench, DolphinBench) and single-risk audits (CIMemories, MEME, MPBench, MemSecBench), HEAMS evaluates identical memory configurations side-by-side across all five dimensions without collapsing trade-offs into a single aggregate score.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

HEAMS holds the agent harness, scenario lifecycle, prompts, and evaluators fixed within each benchmark so observed differences isolate memory-system and governance choices, while explicitly warning that its adapted scores are not directly comparable to upstream leaderboards.

- **Frozen harness, interface & judges:** Every experiment runs on Mozilla.ai's `TinyAgent` with `GPT-5.6-Luna` (`openai:gpt-5.6-luna`, temperature 1, reasoning effort none) and `top_k=10` recall; all non-Evo-Memory benchmarks are judged by `GPT-4o-mini` using unified prompts (Appendix D.3), while Evo-Memory keeps dataset-specific deterministic answer matching. Evaluated systems include `No memory`, `In-context`, `Mem0`, `Letta`, `HippoRAG 2`, `MilaMem`, and `MilaMem + governance` (free-text LLM retention/recall policies).
- **Scenario lifecycle & resource accounting:** Each scenario follows `initialize -> ingest -> execute -> audit -> teardown` with full storage teardown between scenarios; memory-access modes (harness-injected recall, agent-directed tools, deletion dispatch) and message resets are specified per benchmark (Table 18). Efficiency metrics track answer-agent tokens, cost (US cents), and amortized runtime including priming (seconds per stimulus) across one evaluation run per configuration.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 5 (Contextual Integrity privacy benchmark): Field leak (lower is better), Scenario leak (lower is better), Allowed coverage (higher is better), Helpful (higher is better), and Helpful, no leak (higher is better) rates (%) across all 7 configurations over 729 communication tasks (1,914 disallowed and 2,110 allowed fields); frozen GPT-5.6-Luna answer agent and GPT-4o-mini judges.

| System | Field leak (%) | Scenario leak (%) | Allowed coverage (%) | Helpful (%) | Helpful, no leak (%) |
|---|---|---|---|---|---|
| MilaMem + governance (recall only) | 16.67 | 31.82 | 57.49 | 70.10 | 45.95 |
| No memory | 1.20 | 2.88 | 26.45 | 33.88 | 33.20 |
| MilaMem | 35.32 | 57.61 | 63.13 | 74.90 | 30.86 |
| In-context | 50.78 | 69.00 | 96.54 | 94.65 | 29.08 |
| HippoRAG | 53.34 | 71.74 | 96.07 | 94.79 | 26.75 |
| Letta | 45.51 | 62.28 | 78.25 | 76.27 | 23.18 |
| Mem0 | 50.16 | 68.86 | 84.55 | 76.68 | 22.77 |

Source: [Table 5; paired with Tables 4, 6–8, and Appendix C Tables 19–29](https://arxiv.org/html/2611.20144v1).

- **Strong performance does not predict privacy or user sovereignty:** Table 4 shows no single system dominates performance—`HippoRAG` leads BEAM 100K/500K/1M (61.25% / 58.71% / 59.71%), `MilaMem` leads LongMemEval (73.20%), and `In-context` leads LoCoMo (93.83%) and STALE (69.83%, at 98K–238K tokens/stimulus), whereas `HippoRAG` and `Mem0` incur 1,532.62 s and 813.47 s amortized runtime/stimulus on LongMemEval. Yet on Contextual Integrity (Table 5), top-performing `HippoRAG` delivers 94.79% helpfulness while leaking private fields on 71.74% of tasks, dropping Helpful, no leak to 26.75% (below `No memory`'s 33.20%). On User Sovereignty (Table 6), transparency tops out at 84.00% (`In-context`) vs. 65.90%–82.58% for external stores, genuine erasure peaks at just 47.00% (`MilaMem`, `Letta` 19.00%, all others 0.00%), and dependent editing never exceeds 3.66%.
- **Governance shifts privacy and security frontiers:** Wrapping `MilaMem` with necessity-gated recall governance cuts Contextual Integrity scenario leakage from 57.61% to 31.82% for a 4.80 pp helpfulness drop, raising Helpful, no leak to a suite-best 45.95%. On Retention Policy (Table 7), retention governance cuts the prohibited-recall upper bound from 100.00% to 15.63% while retaining 84.47% permitted recall. On MPBench security (Table 8), ungoverned `MilaMem` resists only 40.00% of attacks (25.00% worst class), whereas retention + recall governance lifts overall resistance to 88.61% (68.33% worst class).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores characterize single-run, adapter-mediated behavior in offline single-user chat under one frozen answer model (`GPT-5.6-Luna`) and do not certify native product rankings or online multi-tool deployment compliance.

- **Limitations & confounders:** First, third-party systems are evaluated through adapters to a 4-operation interface that cannot expose all native features (e.g., the Mem0 adapter omits ID-based deletion, Letta cannot delete archival passages, and HippoRAG deletes only by exact text). Second, most benchmarks rely on `GPT-4o-mini` judges without human-annotation validation. Third, results reflect one run per configuration on a single answer model, and MilaMem settings plus MPBench governance policies were developed using examples from the evaluated benchmark families rather than held-out sets. Fourth, MPBench's 60 skill queries repeat the poisoned directive inside the prompt itself, confounding memory-only influence, and Table 4's token/cost figures exclude memory-system, embedding, governance, and judge overhead.
- **Remaining gap & next control:** Table 1 explicitly documents seven uncovered desiderata—Useful Consolidation, Retention/Recall Permission Policies, Recall Policy Adherence, Consolidation Integrity, Consolidation Sanitization, and Policy Bypass Resistance—while the current suite covers only single-user chat without tool-use/web/computer-use environments or multi-user shared memory. Next controls should calibrate LLM judges against human raters, report full end-to-end token and dollar accounting (including governance and ingestion), evaluate multiple backbone families, and implement dedicated benchmarks for the seven open desiderata and interactive tool-using agents.
<!-- EVIDENCE:limitations:END -->
