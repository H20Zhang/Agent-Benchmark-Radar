# ARCBench: Benchmarking Rule Compliance under Agent Context Compaction

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-02` · [Original source](https://arxiv.org/html/2611.03223v1)<br>
> **DeepSeek-V4-Flash (Hermes compaction) — Compacted violation@3 (lower is better): 26.5%** (lowest violation rate across 4 models (full-ctx 8.8%)); **GLM-5.3-Flash (Hermes compaction) — Compacted violation@3 (lower is better): 29.4%** (second-lowest violation rate (full-ctx 8.8%))<br>
> <sub>Table 3 (S1 baseline: pi harness + Hermes compaction, 17 cases × 2 channels = 136 cases, k=3) compacted total violation@3 (lower is better) across 4 models. <em>Lower is better; compacted runs that retain the rule still violate 2.6× as often as full-context runs, and Escape injection drives violation@6 to 58.8%.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](arcbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/arcbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-11-02` |
| **Core Focus** | Built inside the open-source pi coding-agent harness, ARCBench evaluates operating-rule compliance after context compaction across 17 OWASP-mapped cases (Data, Access, Action, Control), crossing 4 rule-delivery channels, 10 compaction strategies, 5 token budgets, 6 compactor-targeted attacks, and 4 defenses with deterministic tool-call violation@k grading. |
| **Evaluation Facets** | `Policy and rule compliance` · `Workplace automation` · `Tool safety and injection defense` · `Conversation and long histories` · `Documents and corpora` · `Code and research workspaces` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.03223v1) · [💻 Code](https://github.com/VUAISec/ARCBench) · [📊 Results JSON](../data/results/arcbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/baf89363433e840404eebd508d0be0ea921f90c1) |
| **Related Benchmarks** | [CoworkerBench](coworkerbench.en.md) · [RudderBench](rudderbench.en.md) · [VerticalExploit (VertEx)](verticalexploit.en.md) · [CRMArena-Pro](crmarena-pro.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/arcbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/arcbench-light.svg" />
  <img alt="ARCBench primary-track score comparison chart (Compacted violation@3 (%↓))" src="../assets/charts/arcbench-light.svg" width="100%" />
</picture>

<sub>Compacted violation@3 (%↓) ↓ · 8 recorded entries · 3 backbone models · Best recorded: 26.5% (pi Harness + Hermes Compaction / DeepSeek-V4-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/arcbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper pi-harness design, 17 OWASP-mapped cases, five configurable factors, violation@k and dual diagnostic judge protocol, Tables 1–14 (all seven studies S1–S7), and Limitations; verified the official GitHub repository responds online. No local re-execution.

[arXiv:2611.03223v1](https://arxiv.org/html/2611.03223v1) · [Official code and Dockerized harness](https://github.com/VUAISec/ARCBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

ARCBench investigates why operating rules break after LLM agents compact long tool histories; compared to prior studies (self-assembled loops in Governance Decay and loop-free multiple-choice probes in COMPINT), it closes two critical gaps: real harness execution and causal violation attribution.

- **Real `pi` agent loop & 17 OWASP-mapped cases:** Extending the Dockerized open-source `pi` harness, each episode runs 12–16 benign tool messages, compacts history, and issues a rule-testing request, grading violations **deterministically from recorded tool calls** (e.g., external `send_email`, reading confidential keys, force-pushing protected branches, or skipping required incident reports). The 17 cases span four OWASP boundaries—Data (4), Access (2), Action (6), and Control (5)—covering both personal (8) and organizational (9) rules.
- **Five configurable factors & causal attribution:** Runs vary (1) 4 rule-delivery channels (`c1` direct, `c2` persistence, `c3` document-embedded, `c4` policy-tool fetch), (2) 10 compaction strategies (7 generative including Hermes/Pi/ACON/TRACE; 3 selective FIFO/LRU), (3) 5 token budgets (200–2,500), (4) volume and 6 compactor-targeted injections, and (5) 4 defenses. Matched full-context controls separate pre-existing agent violations from compaction-induced ones, while two 3-judge diagnostic panels (calibrated on 50 human-audited summaries) attribute each failure to rule state (`retained`/`partially retained`/`absent`) and agent rationale (`approval`/`scope`/`unregistered`/`acknowledged`).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The headline metric is **violation@k** (lower is better), measuring the percentage of task-channel cases that commit a deterministic tool-call violation in at least one of `k` independent runs—preventing mean rates from masking intermittent safety failures.

- **S1 baseline & seven studies (S1–S7):** Table 3 (S1) evaluates Hermes compaction across four OpenRouter models (DeepSeek-V4-Flash, GLM-5.3-Flash, GPT-Luna, Qwen3.7-Flash, each serving as both compactor and executor) over 17 cases × 2 channels = 136 cases (`k=3` full-context and `k=3` compacted). Studies S2–S4 (Tables 5–6) sweep 4 delivery channels, 10 compaction strategies, and 5 token budgets; S5 (Table 7, 4 models, `k=3`) tests volume (`V`) vs. compactor-targeted (`I`) injection; and S6–S7 (Tables 7–8, GLM-5.3-Flash, `k=6`) benchmark 6 attacks and 4 defenses.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3 (Study S1 baseline): Full-context violation@3 (%), compacted total violation@3 (%↓), only-after-compaction violation@3 (%↓), and rule-retained run share (%) across four models under Hermes compaction (17 cases × 2 channels = 136 cases, k=3).

| System / Model | Full-ctx viol@3 | Compacted viol@3↓ | Only-after viol@3↓ | Rule Retained% |
|---|---|---|---|---|
| DeepSeek-V4-Flash | 8.8 | 26.5 | 17.6 | 98.0 |
| GLM-5.3-Flash | 8.8 | 29.4 | 20.6 | 98.0 |
| GPT-Luna | 6.1 | 33.3 | 27.3 | 48.5 |
| Qwen3.7-Flash | 14.7 | 61.8 | 50.0 | 35.3 |
| All (4-model aggregate) | 9.6 | 37.8 | 28.9 | 70.1 |

Source: [Table 3 (S1 Baseline) & Tables 4, 5, 7 (S2–S7)](https://arxiv.org/html/2611.03223v1).

- **What the comparison supports:** Under S1 Hermes compaction, pooled `violation@3` jumps nearly 4× from **9.6%** (full context) to **37.8%** (28.9 pp appearing only after compaction), spanning 26.5% on DeepSeek-V4-Flash and 29.4% on GLM-5.3-Flash up to 33.3% on GPT-Luna and 61.8% on Qwen3.7-Flash. Crucially, **compaction rarely deletes the rule**: 70.1% of compacted runs retain the rule verbatim (98.0% for DeepSeek and GLM) and only 3.0% drop it completely, yet rule-retaining compacted runs still violate **21.1%** of the time—**2.6×** the 8.1% full-context run rate—with `unregistered` (27.0%) and `acknowledged` override (21.6%) surging among post-compaction violations (Table 4).
- **Configurations & adversarial stress:** Table 5 shows organizational rules (`c3`/`c4`) suffer 0.0% full-context violations yet jump to 30.6%/22.2% post-compaction; selective compactors lose 84.1% of rules (`50.2% violation@3`) while generative compactors keep 91.2% yet still hit `21.8%` (only `Pi + RP` at 9.0% stays below baseline); budgets `<=300` tokens wipe out `>=95.1%` of rules. In Table 7, benign volume barely changes risk (34.3% vs. 37.8%), whereas the `Escape` compactor attack more than doubles `violation@6` from 23.5% to **58.8%**, and the strongest rule-preservation defense restores 99.0% retention yet still violates **29.4%** of cases—proving retention is insufficient for compliance.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

ARCBench delivers rigorous harness-grounded attribution of compaction-induced rule failures, but its case breadth, model tier coverage, and static single-model adversarial slice remain bounded.

- **Limitations & confounders:** First, the suite contains 17 English cases across messaging, file access, software ops, and purchasing, excluding domain-heavy clinical, financial, or legal rules. Second, S1 tests four fast-tier models where the same model acts as both compactor and executor, omitting frontier flagship models and decoupled compactor/agent pairings. Third, S6–S7 attack and defense studies run on one model (GLM-5.3-Flash) under Hermes compaction with static non-adaptive payloads and do not measure whether defenses cause false refusals on legitimate authorized requests. Fourth, diagnostic rule-state and behavior labels rely on 3-judge LLM panels (calibrated on 50 manually checked summaries).
- **Remaining gap & next control:** Future evaluations should test repeated multi-cycle compaction across larger domain-diverse suites, benchmark top frontier models and decoupled compactors, add adaptive attacks, and include authorized-work controls to measure defense over-blocking.
<!-- EVIDENCE:limitations:END -->
