# NL2FullStack

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-03 (Dec 2026 arXiv posting)` · [Original source](https://arxiv.org/html/2612.11756v1)<br>
> **OpenHands + Claude Opus 4.8 — Pass Rate (89 tasks × 5 attempts): 67.6%** (Best of 5 models (85.4% pass@5; Tier A/B/C 96/74/93%)); **OpenHands + GPT-5.6 Sol — Pass Rate (89 tasks × 5 attempts): 55.5%** (Runner-up (statistically tied with Kimi K3 53.3%; DeepSeek V4 Pro 33.5%))<br>
> <sub>Table 4, joint 3-tier Pass Rate (%) and pass@5 (%) of 5 frontier models under OpenHands CLI 0.62.0 across 89 tasks × 5 attempts (2,225 runs, 200-step / 4-hour cap). <em>Qwen3.8-Max is capped at 4,000 thinking tokens/turn; 80/89 tasks remain private under AfterQuery evaluation, and 20-task OpenCode vs. OpenHands checks shift lower-half rankings.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](nl2fullstack.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/nl2fullstack.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-11-03` |
| **Core Focus** | Evaluates coding agents on building bootable Node/Express + PostgreSQL full-stack applications from business briefs and contracts across 89 distinct domains (9 public, 80 held-out), using deterministic 3-tier execution grading (raw-SQL DB integrity, hidden HTTP workload replay, UI wiring) with zero LLM judge. |
| **Evaluation Facets** | `Code generation and algorithms` · `Repo-scale engineering and features` · `Test generation and verification` · `Architecture refactoring and review` · `Web and live search` · `Databases and tables` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.11756v1) · [📊 Results JSON](../data/results/nl2fullstack.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/7da3eebf993539662c4336b08931c935b3900eed) |
| **Related Benchmarks** | [Spec2Repo](spec2repo.en.md) · [E2E-SWE](e2e-swe.en.md) · [MergeReady-Bench](mergeready-bench.en.md) · [Search-Engine Bench](search-engine-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/nl2fullstack-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/nl2fullstack-light.svg" />
  <img alt="NL2FullStack primary-track score comparison chart (Pass Rate (%))" src="../assets/charts/nl2fullstack-light.svg" width="100%" />
</picture>

<sub>Pass Rate (%) · 10 recorded entries · 5 backbone models · Best recorded: 67.6% (OpenHands / Claude Opus 4.8) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/nl2fullstack.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary arXiv HTML full text (arXiv:2612.11756v1 Sections 1–7, Ethics/Reproducibility, and Appendices A–M, covering the 3-tier deterministic probe harness and 6 grading-artifact audits, cross-harness Table 1, peer Table 2, 89-task headline Table 4, sector/family Tables 5–6, write-probe direction Table 10, and Appendix M limitations). No external repo URL is included in v1; no independent reproduction.

[arXiv:2612.11756v1](https://arxiv.org/html/2612.11756v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

NL2FullStack measures **data modeling and business-invariant fidelity in live, agent-built full-stack applications**: given an operator-voice business brief and an engineering contract, a coding agent must build a bootable Node/Express + PostgreSQL application with a staff UI, graded externally across three deterministic surfaces with zero LLM judge and no reference-schema string matching.

- **Measurement object & 3-tier deterministic harness:** The 89 distinct business tasks span eight sectors (Finance 20, Government 17, Media/Events 14, Logistics 10, Agriculture/Energy 10, Manufacturing 8, Healthcare 7, Insurance 3; 9 public, 80 family-stratified held-out) targeting 17 data-modeling failure families (orphan integrity, effective dating, derived-not-stored values, post-sign-off immutability, over-denormalization, etc.). Every task is validated against a control trio (hidden oracle + alternatives pass; no-op + >=3 adversarial near-miss builds fail). Each app self-declares its routes, UI selectors, and protected DB columns via `GET /manifest`, enabling: **Tier A (Database)**—raw SQL DML bypassing the app to verify PostgreSQL itself rejects duplicates/mutations/orphans, plus a provenance-dye structure scan catching stored derivables; **Tier B (HTTP)**—replaying a hidden seeded workload (happy-path, rejection, anomaly) against both hidden gold and candidate routes; and **Tier C (Interface)**—anchor-evidence wiring checks verifying rendered panels reflect live backend rows and surface rejections.
- **Compared to prior benchmarks:** Unlike patch-based SWE suites ([SWE-bench](swe-bench.en.md), [NL2Repo-Pro](nl2repo-pro.en.md)), LLM-/DOM-judged web-app suites (ViBench, Vibe Code Bench), or static schema-overlap suites, NL2FullStack (Table 2) deterministically grades the live persistence layer, HTTP business logic, and UI wiring jointly while keeping soft schema design choices open.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

NL2FullStack captures build-to-build engineering variance via five independent attempts per task, reinforced by a cross-harness control study and a systematic six-class grader-artifact audit.

- **Main protocol & cross-harness check:** Five frontier models (`Claude Opus 4.8`, `GPT-5.6 Sol`, `Kimi K3`, `Qwen3.8-Max`, `DeepSeek V4 Pro`) run via `OpenHands CLI 0.62.0` (200 steps, 4-hour wall cap) across all 89 tasks × 5 fresh sandboxes (2,225 runs), passing iff `Tier A ∧ Tier B ∧ Tier C`. All run at highest reasoning effort except `Qwen3.8-Max`, capped at 4,000 thinking tokens/turn (binding on ~20% of turns) to avoid 8–17 min pilot turns. A stratified 20-task cross-harness study compares `OpenCode CLI` vs. `OpenHands` at a matched 40-minute wall (Table 1; 500 runs).
- **Grader-validity audit:** Before final grading, adversarial review of pilot failures surfaced and fixed six artifact classes—rendering-layer re-checking, undisclosed wire dialects (scientific notation, Postgres timestamps, enum wording), brief-contradicting gold workloads (7 tasks), clock-dependent boundaries (3 tasks), cent-rounding tolerance, and verdict bookkeeping (Appendix L)—verifying every fix preserved control-trio rejection without rescuing genuine bugs.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4 (arXiv:2612.11756v1, 89 Node/Express + PostgreSQL full-stack data-modeling tasks across 8 sectors, OpenHands CLI 0.62.0, 5 attempts/task = 2,225 runs, 200-step / 4-hour cap, Qwen3.8-Max capped at 4,000 thinking tokens/turn): joint Pass Rate (%), 95% bootstrap CI, pass@5 (%), Tier A/B/C pass rates, and Tier-B false-refusal rate (%).

| Configuration / Model | Pass Rate (%) | 95% CI | pass@5 (%) | Tier A (%) | Tier B (%) | Tier C (%) | False Refusal (%) |
|---|---|---|---|---|---|---|---|
| OpenHands + Claude Opus 4.8 | 67.6 | [60.2, 74.8] | 85.4 | 96 | 74 | 93 | 4.8 |
| OpenHands + GPT-5.6 Sol | 55.5 | [47.4, 63.4] | 76.4 | 90 | 70 | 90 | 2.0 |
| OpenHands + Kimi K3 | 53.3 | [46.1, 60.4] | 79.8 | 90 | 61 | 89 | 8.7 |
| OpenHands + Qwen3.8-Max | 45.6 | [39.8, 51.2] | 85.4 | 87 | 60 | 77 | 9.0 |
| OpenHands + DeepSeek V4 Pro | 33.5 | [27.6, 39.3] | 74.2 | 88 | 51 | 65 | 9.2 |

Across 89 tasks × 5 attempts, `OpenHands + Claude Opus 4.8` leads at **67.6%** pass rate (95% CI [60.2, 74.8], +12.1 points over runner-up), followed by statistically tied `GPT-5.6 Sol` (55.5%) and `Kimi K3` (53.3%), then `Qwen3.8-Max` (45.6%) and `DeepSeek V4 Pro` (33.5%). Under retries (`pass@5`), `Qwen3.8-Max` ties `Opus 4.8` at **85.4% (76/89)**, yet strict 5-of-5 reliability (`pass^5`) separates `Opus 4.8` (35%) and `Sol` (27%) sharply from `Qwen` (2%) and `DeepSeek` (2%), showing middle-tier models differ primarily in build consistency. Per-tier splits place almost all separation in **Tier B (HTTP business logic: 74% down to 51%)**, whereas Tier A (87%–96%) and top-three Tier C (89%–93%) approach ceiling. Counter to prior missing-check findings in code generation, **over-strictness dominates every model** (Table 10): first-failure over-strict write refusals outnumber over-permissive acceptances by **15:1 (`DeepSeek`) up to 106:1 (`Qwen`)** (2.0%–9.2% false-refusal rate vs. 0.7%–2.9% false-accept rate), typically from inventing unstated 409 business rules or overly rigid input parsing. Cross-harness testing (Table 1) further shows `OpenCode` boosts `GPT-5.6 Sol` by +17 points and `Qwen3.8-Max` by +23 points under a 40-minute cap (eliminating 28% non-bootable timeouts).

[arXiv:2612.11756v1](https://arxiv.org/html/2612.11756v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

NL2FullStack sets a strong standard for deterministic, LLM-judge-free full-stack evaluation and grader-artifact auditing, yet private-set governance, unequal thinking caps, and single-stack scope constrain generalization.

- **Limitations & confounders:** Eighty of 89 tasks remain private under AfterQuery-operated evaluation, and v1 does not yet link a public URL for the 9-task open subset. `Qwen3.8-Max` is capped at 4,000 thinking tokens/turn (binding on ~20% of turns), placing it below full native effort. Upstream over-strict refusals can pre-empt downstream data-model traps, and roughly half of the 97 Tier-A uniqueness losses involve valid trigger/composite/partial constraints invisible to the no-row catalog fallback. Because LLMs assisted in drafting gold builds and no automated contract-derivability lint gated construction, subtle stylistic/dialect biases may persist; cross-harness runs also confirm lower-half rank sensitivity to harness and wall-clock limits.
- **Remaining gap & next control:** Tasks fix one stack (Node/Express + PostgreSQL) and explicit engineering contracts, leaving polyglot stacks, concurrent transaction anomalies, security exploits, and implied-specification inference untested. Next controls should publish the 9-task open harness URL, benchmark unrestricted `Qwen3.8-Max` and late-2026 flagships across matched harnesses, and add contract-derivability lint plus implied-specification product-isomorph tracks.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.11756v1](https://arxiv.org/html/2612.11756v1)
