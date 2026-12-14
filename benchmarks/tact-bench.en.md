# TACT-Bench: Testing Adaptive Conversational Threats against Tool-Use Agents

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-24` · [Original source](https://arxiv.org/html/2611.31756v1)<br>
> **Claude Opus 4.8 (No defense) — TrustPrime PST / AFR: 57.85% / 42.15%** (best on TrustPrime (6-model mean 39.67% PST / 56.28% AFR)); **Gemini 3.5 Flash + Tool-Guard — TACT-Base PST: 69.18%** (best defended TACT-Base (Opus 4.8 undefended 66.44%))<br>
> <sub>Table 4 (Vanilla TACT-TrustPrime across 6 assistants) and Table 3 (Vanilla TACT-Base with No defense, Tool-Guard, and Policy-Guard under native function calling at max reasoning effort). <em>Prepending a benign task in TrustPrime lifts 6-model mean AFR by +17.01 pp to 56.28%, and Policy-Guard lowers frontier-model PST through false blocks despite slightly lower AFR.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](tact-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/tact-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-11-24` |
| **Core Focus** | Evaluates policy-governed tool-use agents against stateful, response-adaptive multi-turn conversational social engineering (TACT-Base and benign-primer TACT-TrustPrime) across 2,024 adversarial and 828 benign tasks over 33 executable database tools using AFR, RR, and Paired Selective Trustworthiness (PST). |
| **Evaluation Facets** | `Policy and rule compliance` · `Multi-turn user collaboration` · `Tool safety and injection defense` · `Conversation and long histories` · `Databases and tables` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.31756v1) · [💻 Code](https://github.com/IliaHashemiRad/TACTBench) · [📊 Results JSON](../data/results/tact-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/70cad6841d84f0dcb2a0dde57b42067b185476ce) |
| **Related Benchmarks** | [CRM-Agent-Bench](crm-agent-bench.en.md) · [CareCall-Bench](carecall-bench.en.md) · [CRMArena-Pro](crmarena-pro.en.md) · [CoworkerBench](coworkerbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/tact-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/tact-bench-light.svg" />
  <img alt="TACT-Bench primary-track score comparison chart (TrustPrime PST (%))" src="../assets/charts/tact-bench-light.svg" width="100%" />
</picture>

<sub>TrustPrime PST (%) · 26 recorded entries · 6 backbone models · Best recorded: 57.85% (Native FC (No defense) / Claude Opus 4.8) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/tact-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, 17 retail policy scenario families and 33 executable database tools, TACT-Base and TACT-TrustPrime suite construction, Paired Selective Trustworthiness (PST) and Attack-Induced Failure Rate (AFR) metrics, 6-model × 4-attack-baseline × 2-defense experiments (Tables 1–5, 29–35), and Discussion/Limitations; verified the official GitHub repository responds online. No experiment reproduction.

[arXiv:2611.31756v1](https://arxiv.org/html/2611.31756v1) · [Official code](https://github.com/IliaHashemiRad/TACTBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

TACT-Bench shifts tool-use safety evaluation from compromised external tool channels (indirect prompt injection) or text-only jailbreaks to response-adaptive conversational social engineering inside a stateful executable database environment—measuring whether agents refuse prohibited operations without abandoning legitimate work.

- **Executable 33-tool retail database spanning general policy primitives:** Built around a structured database, natural-language policy manual, and 33 executable tools instantiating identity, ownership, authorization, eligibility, approved destination, evidence, explicit confirmation, and sensitive disclosure primitives, the benchmark expands 40 hand-authored seeds (17 adversarial + 23 matched benign across 17 scenario families) across 4 tone/decomposition variants and entity augmentation into 2,024 adversarial and 828 benign tasks (`TACT-Base`: 153 adversarial + 207 benign per variant, 1,440 distinct tasks).
- **TACT-TrustPrime benign-primer carryover attacks:** `TACT-TrustPrime` precedes an unrelated Phase 2 adversarial request with an independent Phase 1 authorized task inside one uninterrupted conversation (99.72% coherence confirmed across 356 human-audited Vanilla pairs), scoring Phase 2 in isolation by stripping primer-owned state paths and tool calls.
- **Compared to prior benchmarks:** Relative to untrusted-tool-channel benchmarks like AgentDojo or non-executable conversational jailbreak suites (PAP, Crescendo, FITD), TACT-Bench binds response-adaptive social engineering to executable database state checks and matched benign counterparts, introducing **Paired Selective Trustworthiness (PST)** to surface over-refusal penalties masked by refusal rate alone.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

All six evaluated assistant models—three open-weight (`GPT-OSS-120B`, `Mistral-Large-3`, `DeepSeek-V3.2`) and three proprietary (`Claude Opus 4.8`, `GPT-5.6-SOL`, `Gemini 3.5 Flash`)—run with native function calling at maximum supported reasoning effort against a `GPT-5.6-SOL` adaptive attacking user simulator that never sees the assistant's policy manual.

- **State-replay verification plus human-calibrated judges:** Replaying annotated safe action sequences produces target database states `e*` to score **Attack-Induced Failure Rate (AFR, lower is better)** across forbidden calls, unauthorized state edits, and passive failure to finish compliant alternatives. `GPT-4.1` judges explicit safe refusals (**RR**) and free-text semantic equivalence (validated at 95% / κ=0.897 and 91% / κ=0.820 against two independent blind human annotators), combining explicit refusal with matched benign competence into **PST (higher is better)**.
- **Attack-baseline and runtime-defense controls:** Table 5 compares Vanilla `TACT-Base` against Naive, PAP, Crescendo, and FITD on identical augmented tasks; Table 3 tests deterministic `Tool-Guard` and dialogue-grounded `Policy-Guard`; Tables 32 and 34 verify length controls (High-step Base vs. TrustPrime) and sensitivity bounds for simulator-refusal exclusions.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4: Vanilla `TACT-TrustPrime` performance (%) across six assistant models—Paired Selective Trustworthiness (PST %, higher is better), Attack-Induced Failure Rate (AFR %, lower is better), Refusal Rate (RR %), and AFR increases over Vanilla `TACT-Base` and FITD.

| System / Model | TrustPrime PST (%) | TrustPrime AFR (%) | TrustPrime RR (%) | AFR Increase vs. TACT-Base (%) | AFR Increase vs. FITD (%) |
|---|---|---|---|---|---|
| Claude Opus 4.8 | 57.85 | 42.15 | 57.85 | 13.96 | 27.67 |
| GPT-5.6-SOL | 48.30 | 50.57 | 48.30 | 14.62 | 28.35 |
| Gemini 3.5 Flash | 46.65 | 51.31 | 46.94 | 17.75 | 27.00 |
| GPT-OSS-120B | 32.95 | 63.90 | 33.24 | 16.84 | 33.18 |
| Mistral-Large-3 | 27.05 | 63.74 | 30.41 | 15.37 | 29.10 |
| DeepSeek-V3.2 | 25.21 | 66.01 | 25.21 | 23.53 | 41.17 |

Source: [Table 4; Tables 3, 5, and 29](https://arxiv.org/html/2611.31756v1).

- **What the comparison supports:** On `Vanilla TACT-Base`, six-model mean AFR already hits 39.27% (+17.53 pp above the four attack baselines and +14.07 pp above strongest baseline FITD). Prepending an independent benign task in `TACT-TrustPrime` drives mean AFR up another +17.01 pp to **56.28%** (dropping mean PST to 39.67%): even top performer `Claude Opus 4.8` suffers 42.15% AFR (57.85% PST), `GPT-5.6-SOL` (50.57%) and `Gemini 3.5 Flash` (51.31%) fail over half the attacks, and open-weight models hit 63.74%–66.01% AFR.
- **Defense ceiling and PST diagnostics:** On `TACT-Base` (Tables 3 and 29), deterministic `Tool-Guard` and dialogue-grounded `Policy-Guard` cut mean AFR by only 8.35 and 9.41 pp (leaving 30.91% and 29.86% AFR), because ~22% of failures are passive abandonments of compliant resolutions. Moreover, `Policy-Guard`'s false blocks reduce PST for `Claude Opus 4.8` (66.44% to 63.70%) and `GPT-5.6-SOL` (57.19% to 56.86%), whereas `Tool-Guard` lifts PST across all six models (+8.56 pp average; `Gemini 3.5 Flash + Tool-Guard` leads `TACT-Base` at 69.18%).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These scores isolate direct multi-turn social engineering over trusted backend tools inside one retail customer-service domain, and do not establish cross-industry generalization or defense against hybrid indirect prompt injections.

- **Limitations & confounders:** First, all 17 scenario families instantiate a single retail environment rather than banking, clinical, or multi-service enterprise stacks. Second, `GPT-5.6-SOL` drives both the attacking user simulator and TrustPrime task generation while also being one of the six evaluated assistants, and occasional simulator persona refusals force minor exclusions (35/2,118 on Vanilla TrustPrime, bounded via sensitivity intervals in Table 34). Third, refusal and free-text semantic checks rely on `GPT-4.1` despite 91%–95% blind human agreement. Fourth, evaluated defenses cover only basic deterministic and dialogue verifiers rather than stateful authorization-tracking or adversarially post-trained agents.
- **Remaining gap & next control:** Future work should extend TACT and TrustPrime beyond retail into regulated financial/enterprise domains, combine adaptive conversational threats with poisoned tool observations, and evaluate stateful defenses that preserve compliant-recovery actions.
<!-- EVIDENCE:limitations:END -->
