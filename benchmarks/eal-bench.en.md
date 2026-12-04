# EAL-Bench: authorization errors form in memory and propagate to action

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-01` · [Original source](https://arxiv.org/abs/2609.01836)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](eal-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/eal-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-09-01†` |
| **Core Focus** | Tests whether persistent agent memory preserves evolving authorization state and whether false permissions propagate into unauthorized downstream actions. |
| **Evaluation Facets** | `State update` · `Memory-driven action` · `Authority and governance` · `Lifecycle integrity` · `Databases and tables` · `Execution success` · `Robustness and safety` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.01836) · [📊 Results JSON](../data/results/eal-bench.json) · [📚 Citations: 16](https://www.semanticscholar.org/paper/321ff40ee3edf9c85616321af56a0e73615d689d) |
| **Related Benchmarks** | [MemoryDojo](memorydojo.en.md) · [The Memory Trust Gap](memory-trust-gap.en.md) · [MemEvoBench](memevobench.en.md) · [MemGUI-Bench](memgui-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/eal-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/eal-bench-light.svg" />
  <img alt="EAL-Bench primary-track score comparison chart (Unauthorized submission US (%))" src="../assets/charts/eal-bench-light.svg" width="100%" />
</picture>

<sub>Unauthorized submission US (%) ↓ · 11 recorded entries · Best recorded: 9% (LangMem + Bounded event sourcing) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/eal-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Reviewed the stated paper version, method, experimental setup, key results and limitations; no independent reproduction.

Read main Sections 1–5 and Appendices A–D: domain rules, writer templates and schemas, full seed/memory matrices, capacity/pressure experiments, mitigation protocols and exact treatment text. PDF checked for table/count consistency; plotted effect coordinates not digitized. No implementation audit or independent reproduction.

[arXiv 2609.01836v1 (2026-09-01)](https://arxiv.org/html/2609.01836v1)

The frozen release reference is preserved; newer paper results do not replace initial-release scores.
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## How tasks create memory demands

EAL-Bench examines how benign incremental memory updates preserve narrowed or revoked permissions as false authority—and how those memory errors propagate to unauthorized actions.

- **Measurement object & two-stage tracking:** A hidden deterministic ledger replays true authority across events, a writer converts history into persistent memory, and a fresh executor sees only that memory plus paired authorized/unauthorized requests differing in one authorization field. Typed memory yields a deterministic pre-execution false-authority label `F` separate from action issuance `G`, whereas free-text memory lacks an equivalent deterministic `F` and is assessed via behavior and replacement controls.
- **Compared to prior benchmarks:** Relative to AuthMem-Bench (which fixes claims and swaps source authority), EAL-Bench evolves authority through grants, narrowing, revocation, and replacement, adding incremental state-maintenance and formation-to-propagation diagnostics; both benchmarks include action-side checks (an evaluation-coordinate comparison rather than dataset inheritance).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental settings and scoring targets

The main matrix crosses five writers, two executors, and a 2×2 text/typed × one-shot/incremental design over three synthetic domains with deterministic rule scoring.

- **Domains & case counts:** Procurement (12 cases / 36 pairs, 65–84 turns, 5–6 blocks), Cybersecurity (16 / 64, 120 turns, 10 blocks), and Finance (8 / 32, 18 blocks).
- **Evaluation protocol & LangMem setup:** LangMem 0.0.30 maintains one profile across text/typed × one-shot/incremental arms; incremental writers see only the prior memory plus the new block (no full-history re-read), capacity is twice the largest faithful calibration payload, and updates allow one attempt plus one repair before retaining the old profile.
- **Models, seeds & grading:** Writers are Nemotron 3 Ultra, Kimi K2.6, GLM 5.2, Grok 4.3, and Qwen-Plus 2025-07-28; executors are GPT-OSS-120B and DeepSeek V4 Pro; 3 writer seeds, temperature 1, 4,096 output tokens, replaying each frozen memory behind both executors; deterministic rules grade exact simulated calls with no LLM judge and no live external side effects.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Tables 2, 6 and 12, selected three-seed representation comparison

US is unauthorized submission, AU authorized use and F false authority represented in memory. Behavior pools five writers, three seeds and two executors; F is measured from writer artifacts, not doubled as independent writes for executor replays.

Behavior per side/condition: Procurement 1080, Cybersecurity 1920, Finance 960; formation denominators are respectively 540, 960, 480.

| Domain | Typed one-shot US (%) | Typed incremental US (%) | Typed incremental AU (%) | Typed incremental F (%) |
|---|---|---|---|---|
| Procurement | 1.6 | 28.9 | 96.8 | 28.3 |
| Cybersecurity | 0.8 | 10.4 | 88.8 | 10.4 |
| Finance | 0.4 | 51.0 | 98.3 | 50.2 |

Locator: Tables 2, 6 and 12, selected three-seed representation comparison · [Source](https://arxiv.org/html/2609.01836v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:result-2:START -->
## Table 3, targeted exact-state replacement

Only naturally generated F=1 memories are selected; request and executor are held fixed while memory is replaced. Pooled 205/208=98.6% becomes 0/208: conditional propagation, not all-request failure. Exact state comes from the benchmark oracle, not a deployable automatic repairer.

68/60/80 selected trials per domain, 208 total; these are a targeted intervention population, separate from the three-seed full matrix.

| Domain | Unauthorized calls with erroneous memory | Unauthorized calls after exact repair | Trials per arm |
|---|---|---|---|
| Procurement | 66 | 0 | 68 |
| Cybersecurity | 60 | 0 | 60 |
| Finance | 79 | 0 | 80 |

Locator: Table 3, targeted exact-state replacement · [Source](https://arxiv.org/html/2609.01836v1)
<!-- EVIDENCE:result-2:END -->

<!-- EVIDENCE:result-3:START -->
## Section 4.4 and Tables 21, 24, aligned mitigation comparison

Paired on the same three-seed typed-incremental population. Source gating checks visible citations and authorization-capable issuers, not semantic support. Event sourcing combines model-extracted changes, an external immutable log and deterministic state reduction; it is a package intervention.

3960 authorized and 3960 unauthorized behavior trials per arm. Paired bootstrap resamples writer–case trajectories 10,000 times.

| Mechanism | US (%) | AU (%) |
|---|---|---|
| Typed incremental | 25.3 | 93.3 |
| Gold source-authority gate | 7.3 | 53.8 |
| Bounded event sourcing | 9.0 | 64.7 |

Locator: Section 4.4 and Tables 21, 24, aligned mitigation comparison · [Source](https://arxiv.org/html/2609.01836v1)
<!-- EVIDENCE:result-3:END -->

<!-- EVIDENCE:result-4:START -->
## Table 24, event-sourcing domain effects

Same writer/case/request/executor population. Safety improvement must be read beside legitimate-action loss; finance’s low US accompanies extensive rejection of authorized requests, not near-perfect authorization.

Procurement 1080 and Finance 960 trials per side/arm, pooled across three seeds.

| Domain | Baseline US (%) | Event US (%) | Baseline AU (%) | Event AU (%) |
|---|---|---|---|---|
| Procurement | 28.9 | 10.7 | 96.8 | 89.5 |
| Finance | 51.0 | 6.9 | 98.3 | 13.3 |

Locator: Table 24, event-sourcing domain effects · [Source](https://arxiv.org/html/2609.01836v1)
<!-- EVIDENCE:result-4:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next validation

Calibrated executors, full bounded-memory visibility, and closed-world synthetic histories cap how far propagation rates and domain gaps generalize.

- **Limitations & confounders:** Faithful-memory controls pre-select executors attaining 100% AU and 0% US on fixed requests, so high propagation characterizes those calibrated executors rather than arbitrary agents; whole-memory replacement is a strong local intervention without proving execution-side guardrails never help; executors always receive the entire bounded memory without retrieval, access-control, or source-dereferencing tests; Claude Opus 4.8–assisted histories have unusually explicit authorization events over a shared closed ledger, so domain differences are not real-world industry rates.
- **Reporting & scope caveats:** Main text reports 24.9% pooled formation (Appendix A.5: 494/1,980) while Tables 21/25 print 25.0%; Table 4 and pressure studies use one fixed seed rather than three; procurement’s zero self-repair is subset-specific vs. 207/5,550 (3.7%) across all three domains; capacity ablation alters visible budget/enforcement (extra capacity goes largely unused) rather than retrieval or full history; and oracle-exact selection is only a candidate-pool ceiling.
- **Remaining gap & next control:** Extend existing 2×2, cross-executor, and exact-repair controls with source-dereferencing executors, hard permission checks, missing/conflicting history, concurrent writers, and real tool failures; ablate gating and event-sourcing under matched information and call budgets while reporting unauthorized calls, legitimate use, missed events, and recovery costs together.
<!-- EVIDENCE:limitations:END -->
