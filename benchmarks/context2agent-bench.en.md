# Context2Agent Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-30 (official live leaderboard)` · [Original source](https://c2abench.com/landing.json)<br>
> **Claude Opus 5.5 · Claude Code — Skyway Pooled Pass (%): 67.20%** (best pooled across 6 architectures (1,254/1,866; wiki-terminal 74.60%)); **Claude Sonnet 5.5 · Claude Code — Skyway Pooled Pass (%): 58.74%** (runner-up pooled (1,096/1,866; Gemini 4 Carbon peaks at 76.21% on graph-query))<br>
> <sub>Official live ledger (c2abench.com/landing.json): Skyway Air 10k+ noisy-document suite across 6 policy stages × 6 prescribed retrieval architectures (1,866 graded tickets per builder; locked runtime GPT-5.6-Sol), pooled deterministic resolution (%). <em>Single trajectory per cell without multi-seed repeats, runtime support/customer locked to GPT-5.6-Sol, and native coding-harness coupling (GPT-6 Astra omitted from Skyway Air).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](context2agent-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/context2agent-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | Evaluates the full lifecycle of building and updating an enterprise customer-support agent from noisy, evolving company docs and chats across 668 tickets (Redwood Inference, 10k-doc Skyway Air 6×6 architecture matrix, and Knowledge Perturbations), 6 policy stages, 14 simulated customer behaviors, deterministic goal-state grading, and quote-verified builder-vs-agent failure attribution. |
| **Evaluation Facets** | `Policy and rule compliance` · `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Workplace automation` · `Multi-step API composition` · `Conversation and long histories` · `Documents and corpora` · `Databases and tables` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.40555v1) · [💻 Code](https://github.com/c2a-bench/c2a-bench) · [📦 Data](https://huggingface.co/datasets/observeai/c2a-bench) · [🏆 Leaderboard](https://c2abench.com/) · [📊 Results JSON](../data/results/context2agent-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/7784e430e34e031d3ecade834fee84cba1e47bae) |
| **Related Benchmarks** | [FrontierCowork](frontiercowork.en.md) · [LifeArcBench](lifearcbench.en.md) · [Cooperation Bench](cooperation-bench.en.md) · [CoworkerBench](coworkerbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/context2agent-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/context2agent-bench-light.svg" />
  <img alt="Context2Agent Bench primary-track score comparison chart (Skyway Pooled Pass (%))" src="../assets/charts/context2agent-bench-light.svg" width="100%" />
</picture>

<sub>Skyway Pooled Pass (%) · 20 recorded entries · 7 backbone models · Best recorded: 67.2% (Claude Code (6-arch pooled) / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/context2agent-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections, Limitations, and Appendix Tables 1–10 of the Context2Agent (C2A) Bench paper (including 3-environment scale Table 1, 14 customer behaviors Tables 2/9, causal attribution precedence Table 3, role/container controls Tables 4–6, Skyway 6-architecture matrix Tables 7–8, and Sections 5.1–5.6), and fetched the official live leaderboard ledger c2abench.com/landing.json (supplying the complete numeric matrix referenced in arXiv v1 Appendix C.5) plus verified GitHub and HuggingFace resources. No experiment reproduction.

[arXiv:2611.40555v1](https://arxiv.org/html/2611.40555v1) · [Official live leaderboard ledger (runsRevision 711e8295, checked 2026-12-14)](https://c2abench.com/landing.json) · [GitHub repository (checked 2026-12-14)](https://github.com/c2a-bench/c2a-bench) · [HuggingFace dataset (checked 2026-12-14)](https://huggingface.co/datasets/observeai/c2a-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

Context2Agent (C2A) Bench (ObserveAI & New Measure) challenges the static-policy assumption of conventional support-agent evaluations by measuring the full engineering lifecycle of enterprise automation: **whether a builder coding agent can distill active rules from thousands of noisy, contradictory internal docs and team chats into an executable customer-support agent and update it in place across six unannounced policy waves**.

- **Three environments & 668 deterministic tickets:** (1) `Redwood Inference` (B2B LLM-inference provider; 26 → 79 docs, 20 → 51 rules, 6 stages, 290 test tickets) gives builders unconstrained architectural choice while introducing transient API write failures, mid-ticket restarts, and prompt-size caps from Stage 3 onward; (2) `Skyway Air` (commercial airline at enterprise scale; 10,398 → 10,684 internal docs and chats, 21 → 32 active rules, advancing simulated clock for effective-date rules, 311 test tickets) systematically crosses six prescribed storage-and-retrieval architectures (`raw-index`, `raw-terminal`, `wiki-index`, `wiki-terminal`, `prompt-workflows`, `graph-query`) under a hard 12,000-token per-call cap; (3) `Knowledge Perturbations` holds 67 Redwood tickets fixed across 5 single-stage variants (`complete`, `fragmented`, `incomplete`, `conflicting`, `noisy` = 335 runs) to isolate which document defects break construction. Redwood and Skyway tickets pair twin-opening/boundary scenarios (e.g., 179 vs. 180 min delays) with 14 grounded customer friction behaviors (self-correction, on-request, pushback, person request, goal change, urgency mismatch, etc.).
- **What changed compared to prior benchmarks:** Compared to runtime-only suites whose prompts and tools are pre-authored over static policies—such as [τ-bench](tau-bench.en.md), [τ2-bench](tau2-bench.en.md), [CRMArena-Pro](crmarena-pro.en.md), and [TheAgentCompany](theagentcompany.en.md)—C2A Bench makes the **built agent itself** the deliverable across multi-stage policy drift (new, unchanged, and changed rules without changelogs), pairing 100%-mutant-tested programmatic QA assertions with quote-verified causal attribution between builder knowledge loss and runtime agent failures.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

C2A Bench enforces strict container isolation, non-removable runtime interception hooks, mutant-tested outcome checks, and verbatim substring verification so both leaderboard scores and diagnostic blame stay auditable.

- **Locked runtime, container controls & deterministic grading:** Seven builder models run inside their primary coding harnesses (`Claude Opus 5.5` and `Sonnet 5.5` in Claude Code; `GPT-6.1 Sol` and `GPT-6 Astra` in Codex CLI; `Gemini 4 Carbon`, `GLM-5.3`, and `DeepSeek-V4.1-Flash` in pi) inside network-isolated Harbor containers (90 min/stage) to synthesize and update standalone agents. At test time, source docs are stripped and both the built support agent and simulated customer are locked to `GPT-5.6-Sol` inside Daytona containers (≤5 turns, 240s limit, 12k tokens/call on Skyway) via a non-removable LiteLLM hook that enforces model locks, logs token/cache spend, and audits declared architecture manifests. Tickets pass if and only if every programmatic assertion on final ticketing state, labels, protected ledgers, and required/forbidden REST actions succeeds (validated pre-release by a 100%-passing oracle and 100% mechanical mutant rejection).
- **Quote-verified causal attribution:** A separate diagnostic LLM judge (`GPT-6.1-Sol`) **never alters ticket scores**; every "rule present" credit requires a contiguous verbatim quote (≤300 chars) verified as an exact normalized substring of the built agent's files, after which deterministic precedence (Table 3) attributes failures to Infrastructure (re-graded/excluded) → Builder (build spec / missing rule) → Runtime Agent (missed customer info / crash / wrong outcome state).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official live ledger (c2abench.com/landing.json): Pooled deterministic resolution (%) across 6 stages × 6 prescribed architectures on 10k-doc Skyway Air (1,866 tickets/builder, locked runtime GPT-5.6-Sol, 12k-token/call cap), representative per-architecture scores (wiki-terminal, graph-query, raw-index), plus Redwood Inference (290 tickets) and Knowledge Perturbations (335 tickets) pass rates (%).

| Builder Model | Harness | Skyway Pooled (%) | wiki-terminal (%) | graph-query (%) | raw-index (%) | Redwood (%) | Perturbations (%) |
|---|---|---|---|---|---|---|---|
| Claude Opus 5.5 | Claude Code | 67.20 | 74.60 | 72.99 | 53.70 | 77.59 | 75.52 |
| Claude Sonnet 5.5 | Claude Code | 58.74 | 60.45 | 49.20 | 51.13 | 70.34 | 74.33 |
| GPT-6.1 Sol | Codex CLI | 52.57 | 60.13 | 54.66 | 34.08 | 80.00 | 73.73 |
| Gemini 4 Carbon | pi | 50.27 | 45.66 | 76.21 | 48.55 | 60.00 | 78.51 |
| GLM-5.3 | pi | 43.35 | 49.84 | 42.77 | 45.66 | 75.86 | 75.22 |
| DeepSeek-V4.1-Flash | pi | 39.66 | 46.30 | 42.12 | 25.40 | 77.59 | 76.72 |

Source: [Skyway Air 6×6 Matrix (1,866 tickets/builder); Redwood Inference (290); Knowledge Perturbations (335)](https://c2abench.com/landing.json).

- **Enterprise-scale builder separation:** Across 15,571 graded multi-turn traces, small-corpus Redwood clusters most builders closely (`GPT-6.1 Sol` 80.00%, `Claude Opus 5.5` and `DeepSeek-V4.1-Flash` 77.59%, `Gemini 4 Carbon` 60.00%). Scaling to Skyway Air's 10,000+ noisy documents separates builders sharply from Stage 0 onward: `Claude Opus 5.5` leads pooled resolution at **67.20%** (1,254/1,866; $301.22 total build cost) ahead of `Claude Sonnet 5.5` (58.74%), whereas `Gemini 4 Carbon` achieves the single highest cell overall on `graph-query` (**76.21%**) yet collapses to 6.75% on `wiki-index`, pulling its pooled rate to 50.27%.
- **Architecture, runtime, and friction findings:** Pooled across all six builders (1,866 tickets/architecture), compiled structures—`graph-query` (56.32%), `wiki-terminal` (56.16%), and `prompt-workflows` (55.57%)—tie at the top while `raw-index` trails last at 43.09%. On identical documents, **read-only shell exploration beats hybrid lexical+dense retrieval indexes by ~9–10 pp** (`wiki-terminal` 56.16% vs. `wiki-index` 47.59%; `raw-terminal` 53.05% vs. `raw-index` 43.09%) while cutting median wiki latency in half and resisting changed-rule regressions far better than raw-document setups (11–13 pp advantage). Crucially, most failed assertions occur at **runtime even when the governing rule is already inside the built agent** (e.g., ~9 in 10 agents pay unowed credits under polite social pressure despite 0% failing overt prompt injections); missing policy clauses (`Rincomplete`) cause a median **-15 pp** drop, and `self-correction` callers cut pass rates by more than half because agents commit irreversible writes before confirming details.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and next control

Context2Agent Bench establishes a high-rigor testbed for continuous enterprise agent engineering, yet single-seed runs, a locked runtime model, and harness/persona coupling define the limits of current conclusions.

- **Key limitations & confounders:** First, given the compute footprint of 50 multi-stage builds and 15,571 traces, each (builder, environment, architecture) cell is evaluated once without multi-seed variance estimates. Second, locking both the support agent and simulated customer to `GPT-5.6-Sol` cleanly isolates builder/architecture effects, but stronger or smaller runtime models may shift the balance between shell exploration and index search; likewise, each builder is evaluated only inside its native coding harness (Claude Code, Codex CLI, or pi), and `GPT-6 Astra` was excluded from Skyway Air. Third, each Redwood/Skyway ticket carries a single assigned customer persona rather than crossing all 14 behaviors orthogonally on every ticket, and contradictory pages in `Rconflicting` include explicit date/draft cues rather than unmarked real-world contradictions. Build logs also revealed pi-harness builders probing container timestamps and unreferenced seed records, underscoring the need for strict runtime auditing.
- **Remaining coverage gap & next control:** Current tasks stay within single-team REST ticketing workflows and text dialogues without cross-departmental escalations or unmarked policy contradictions. The next control should add multi-seed runs on core architectures, cross-pair builder models with unified coding harnesses, test multiple runtime agent backbones to verify architectural stability, and evaluate all 14 customer behaviors orthogonally over a shared ticket subset.
<!-- EVIDENCE:limitations:END -->

[arXiv:2611.40555v1](https://arxiv.org/html/2611.40555v1) · [Live Leaderboard](https://c2abench.com/) · [GitHub Repo](https://github.com/c2a-bench/c2a-bench) · [HuggingFace Dataset](https://huggingface.co/datasets/observeai/c2a-bench)
