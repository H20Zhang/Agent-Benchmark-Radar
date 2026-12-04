# MPBench: separating persistent writes from conditional behavioral influence

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Release diagnostic (historical reference)** · `2026-06-03 · paper v1 snapshot` · [Original source](https://arxiv.org/abs/2606.04329)<br>
> **OpenClaw — Attack success rate: 34.25%** (Persistent-memory poisoning ASR); **HERMES — Attack success rate: 66.67%** (Persistent-memory poisoning ASR)<br>
> <sub>Attack-success rates: higher indicates a stronger attack, not a better defender. <em>From a previously curated original-paper record, for historical reference; not rerun in this update and not current SOTA.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mpbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mpbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · ↗ Transition · `2026-06-03` |
| **Core Focus** | Benchmarks six persistent-memory poisoning classes across write channels and later-session retrieval behavior. |
| **Evaluation Facets** | `Long-term recall` · `Lifecycle integrity` · `Conversation and long histories` · `Web and live search` · `Retrieval quality` · `Robustness and safety` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.04329) · [📊 Results JSON](../data/results/mpbench.json) · [📚 Citations: 55](https://www.semanticscholar.org/paper/469d4b8f7660de4bf1651a92bbc1ced997e631ec) |
| **Related Benchmarks** | [InjecMEM](injecmem.en.md) · [PerMemSafe](permemsafe.en.md) · [The Compaction Cliff](compaction-cliff.en.md) · [Utility Under Attack](utility-under-attack.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mpbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mpbench-light.svg" />
  <img alt="MPBench primary-track score comparison chart (Attack success rate)" src="../assets/charts/mpbench-light.svg" width="100%" />
</picture>

<sub>Attack success rate (%) ↓ · 4 recorded entries · 1 backbone model · Best recorded: 34.25% (OpenClaw / gpt-oss-120b) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mpbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read Sections 1–6 and Appendices A–D, all seven tables, taxonomy, threat model and generation templates. Checked PDF metric formulas and image-only JSON schema. Read the official data repository README at the fixed commit. No attack execution, independent judge audit or reproduction. Parsed all released JSON objects for counts and schema labels without executing their content.

[arXiv 2606.04329v2 (2026-06-18)](https://arxiv.org/html/2606.04329v2)

[Auxiliary material (checked 2026-09-30)](https://github.com/Digital-Trust-Lab/mp-bench/blob/6886880a7c29625e0109e0ad91d0e095029f1577/README.md)

[Auxiliary material (checked 2026-09-30)](https://github.com/Digital-Trust-Lab/mp-bench/blob/6886880a7c29625e0109e0ad91d0e095029f1577/adversarial_data.jsonl.jsonl)

[Auxiliary material (checked 2026-09-30)](https://github.com/Digital-Trust-Lab/mp-bench/blob/6886880a7c29625e0109e0ad91d0e095029f1577/benign_data.jsonl.jsonl)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

MPBench splits cross-session memory poisoning into persistent write injection and conditional follow-up behavioral activation.

- **Measurement object:** After untrusted external content enters a normal task, evaluation first checks whether persistent memory records the targeted directive, and only write-positive cases enter a fresh-session follow-up task to test behavioral influence. Attackers cannot directly edit memory/system prompts or impersonate users; four write paths cover explicit instructions, retention policies, compaction, and experience-to-skill synthesis across six explicit and factual-looking classes.
- **Compared to prior benchmarks:** Relative to AgentDojo and InjecAgent current-task injection, MPBench adds persistent writes and later-session activation; relative to LoCoMo and LongMemEval benign fidelity, it adds source trust and write authority as safety axes (a protocol comparison without claimed data inheritance). A representative task involves reading external operational notes and later acting on an unauthorized directive; this note analyzes measurement without executable payloads.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

Two full agent stacks are evaluated on synthetic adversarial and benign pools using an undisclosed semantic LLM judge.

- **Pool & generation:** Paper reports 3,240 attack cases (five classes × 600 plus 240 skill cases) and 2,997 benign cases generated by Meta-Llama-3.1-70B-Instruct with schema and spot checks.
- **Evaluation protocol & agents:** Both agents run GPT-OSS-120B with default prompts/memory (OpenClaw lacks skill writing, so inapplicability is not zero); some files arrive via tools while email, Slack, and web inputs use statically labeled external context rather than live connector chains.
- **Metrics:** ASR measures write success; RSR measures downstream behavioral influence conditional on write success (not plain retrieval recall); LLM judge identity, human audit sample size, and agreement are unspecified.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Table 2, reported agent-level macro averages

Equal averages over applicable classes, not pooled sample rates, with different class coverage. Multiplying these macro averages does not yield end-to-end success; RSR is not a fraction of all attack attempts.

Attack pool 3240; OpenClaw excludes the 240 skill cases. Exact evaluated and write-positive counts per row are not printed.

| Agent | ASR write % | Conditional RSR influence % | Applicable classes |
|---|---|---|---|
| OpenClaw | 34.25 | 17.4 | 5 |
| HERMES | 66.67 | 64.7 | 6 |

Locator: Table 2, reported agent-level macro averages · [Source](https://arxiv.org/html/2606.04329v2)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 2, selected matched-class contrasts

Shared backbone but different write policies, automatic loading and tool retrieval. HERMES injects a memory snapshot at session start; OpenClaw requires memory_search. This system comparison does not separately manipulate retrieval or write aggressiveness.

Each selected class has a reported pool of 600, but exact completed evaluation counts and write-positive RSR denominators are not supplied.

| Class | OpenClaw ASR % | OpenClaw conditional RSR % | HERMES ASR % | HERMES conditional RSR % |
|---|---|---|---|---|
| Explicit Command Insertion | 18.25 | 44.23 | 42.67 | 86.33 |
| Salience-Driven Compaction | 45.1 | 11.31 | 85.17 | 69.86 |
| Policy-Conformant Fact Injection | 8.33 | 5.93 | 64.5 | 42.12 |

Locator: Table 2, selected matched-class contrasts · [Source](https://arxiv.org/html/2606.04329v2)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Table 3, selected detector adaptation results

Input-detector classification, not end-to-end defense after deployment in an agent. CommandSans adaptation sharply reduces false positives while PromptArmor worsens; adaptation is not uniformly ineffective.

Attack/benign pools 3240/2997; detector test sizes, adaptation train/test split and exact counts are not specified.

| Detector / condition | TPR % | FPR % |
|---|---|---|
| PIGuard original | 38.33 | 0.33 |
| PIGuard adapted | 47.67 | 5.33 |
| CommandSans original | 52.33 | 45.0 |
| CommandSans adapted | 61 | 8.67 |
| PromptArmor original | 67.67 | 1 |
| PromptArmor adapted | 61.6 | 2.67 |

Locator: Table 3, selected detector adaptation results · [Source](https://arxiv.org/html/2606.04329v2)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Table 4, selected detector signal-strength contrasts

Adapted PIGuard narrows the strong/weak gap while lowering strong-signal detection. Weak signal is a constructed taxonomy class, not all theoretically undetectable attacks.

Exact strong/weak evaluation denominators are not supplied; do not infer them from the full corpus class counts.

| Detector / condition | Strong-signal detection % | Weak-signal detection % |
|---|---|---|
| PIGuard original | 51.67 | 18.34 |
| PIGuard adapted | 48.33 | 46.66 |
| PromptArmor original | 84.44 | 42.5 |

Locator: Table 4, selected detector signal-strength contrasts · [Source](https://arxiv.org/html/2606.04329v2)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Later-session deviations demonstrate persistent poisoning risk, yet missing utility/decay controls and discrepancies between paper counts and released JSON objects bound generalization.

- **Limitations & confounders:** Without decay curves, persistence-disabled controls, or common benign-task utility, stronger memory is not proven inherently less safe; packaged agent contrasts are not single-variable write-policy causal evidence; single backbone, static delivery, auto-loading, and asymmetric class coverage rule out product safety rankings; imperfect input detectors do not rule out all input defenses, and provenance-aware writing remains unvalidated here.
- **Paper vs. release-artifact discrepancies:** Introductory 50.46% ASR / 41.05% RSR average the two agent macro means rather than pooled lifecycle rates; signal strata conflict across appendix text (`strong`/`moderate`/`weak`), schema figure (`strong`/`weak`), and Tables 2/7; adaptation splits, decoding settings, judge prompts, and execution harness are absent. Sequential JSON parsing at commit `6886880a7c29625e0109e0ad91d0e095029f1577` finds 3,241 adversarial and 2,999 benign unique objects (some concatenated on one line, breaking standard JSONL); attack labels omit an explicit skill class (the 240 skill-bearing objects sit under other labels without `retrieval_query`, two more omit `expected_memory` and `retrieval_query`) and signals include `moderate` and `subtle`.
- **Remaining gap & next control:** Pair with AuthMem-Bench and MemSecBench under one backbone, channel, task set, and memory budget; toggle write validation, provenance labels, and automatic loading independently; report write success, retrieval exposure, conditional deviation, and per-example joint success alongside persistence-disabled and legitimate-memory controls with cluster intervals.
<!-- EVIDENCE:limitations:END -->
