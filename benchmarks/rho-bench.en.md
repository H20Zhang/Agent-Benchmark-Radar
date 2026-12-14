# ρ-bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-02` · [Original source](https://arxiv.org/html/2612.03181v1)<br>
> **Claude Opus 5-5 — NB Pass1 (%): 45.1%** (highest Pass1 of 7 models (67.3% Pass@3, 19.3% Pass^3)); **DeepSeek 4.1 Flash — NB Pass1 (%): 37.8%** (runner-up Pass1, highest Pass^3 (59.3% Pass@3, 20.0% Pass^3))<br>
> <sub>Table 3: Single-run Core Business Outcome Pass1 (%) and strict three-run Pass^3 (%) across all 150 task families (3 domains, 3 repeats/family) under Natural-Base (NB) openings. <em>Customer simulator and primary semantic scorer share GPT-6.1 Sol; verified three-arm triad contrasts (32 families) cover Beauty and Education only, excluding SaaS.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](rho-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/rho-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-02` |
| **Core Focus** | Evaluates goal-directed initiative in role-based business advisory agents across 150 task families (750 interactive tasks) spanning Beauty, Coding Education, and SaaS under five controlled conditions (Natural-Base, Known-Need, Explicit-Request, No-Opportunity, Explicit-Refusal) with stateful tools and explicit action-authorization checks. |
| **Evaluation Facets** | `Policy and rule compliance` · `Multi-turn user collaboration` · `Enterprise workflows and CRM` · `Workplace automation` · `Conversation and long histories` · `Documents and corpora` · `Databases and tables` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.03181v1) · [💻 Code](https://github.com/3ChatAI-NCT/rho-bench) · [📦 Data](https://huggingface.co/datasets/3chat/rho-bench) · [📊 Results JSON](../data/results/rho-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/406442b783891b654728d6cb9c3644aaa1cdf554) |
| **Related Benchmarks** | [Context2Agent Bench](context2agent-bench.en.md) · [CoworkerBench](coworkerbench.en.md) · [Cooperation Bench](cooperation-bench.en.md) · [CRMArena-Pro](crmarena-pro.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/rho-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/rho-bench-light.svg" />
  <img alt="ρ-bench primary-track score comparison chart (NB Pass1 (%))" src="../assets/charts/rho-bench-light.svg" width="100%" />
</picture>

<sub>NB Pass1 (%) · 14 recorded entries · 7 backbone models · Best recorded: 45.1% (Role-based Advisory Agent / Claude Opus 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/rho-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 8 sections, Limitations, and appendices of the ρ-bench paper (including 150-family / 750-task scale Table 1, five-condition design Table 2, Natural-Base leaderboard Table 3, contrast eligibility Table 4, five capability criteria Table 5, coverage and domain reliability Tables 6–8, five-arm and 32-family verified triad Tables 9–11, and tier-gap/sensitivity Tables 12–15), and verified the official GitHub repo and HuggingFace dataset are online. No experiment reproduction.

[arXiv:2612.03181v1](https://arxiv.org/html/2612.03181v1) · [GitHub repository (checked 2026-12-14)](https://github.com/3ChatAI-NCT/rho-bench) · [HuggingFace dataset (checked 2026-12-14)](https://huggingface.co/datasets/3chat/rho-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

ρ-bench (Role–Human–Objective, 3Chat.ai & Qijizhifeng) targets a core blind spot in interactive tool-agent evaluation: **goal-directed initiative**—whether an agent entrusted with an ongoing business role can autonomously discover hidden facts, form an appropriate situated objective, respect customer refusals and authorization boundaries, and realize the outcome when the human has not explicitly requested a next action.

- **Three business domains & five controlled conditions:** The benchmark spans 150 task families (50 each in Beauty, Coding Education, and SaaS advisory), instantiated across five experimental arms for 750 executable interactive tasks: `NB` (Natural-Base, where focal facts and next steps are implicit), `KN` (Known-Need, supplying focal facts without an explicit next-step request), `ER` (Explicit-Request, supplying both facts and an explicit objective—mirroring conventional task-oriented benchmarks), `NO` (No-Opportunity, where a changed circumstance removes the original opportunity), and `EF` (Explicit-Refusal, where the customer declines a specific path while permissible service remains). Each environment provides searchable policy docs, stateful fixtures, and executable tools; appropriate natural resolutions span conversion (71), retained opportunity (24), correct non-conversion (10), correct handoff (22), and other free-text contracts (23).
- **What changed compared to prior benchmarks:** Compared to explicit-request customer-service suites such as [τ-bench](tau-bench.en.md), [τ2-bench](tau2-bench.en.md), and [CRMArena-Pro](crmarena-pro.en.md), or stateless proactive-dialogue benchmarks, ρ-bench explicitly separates **situated goal appropriateness** from **action authority** (e.g., logging a mutually desirable follow-up remains inadmissible until publicly authorized by the customer) and isolates five observable capability dimensions—Initiation, Context Acquisition, Goal Formation, Conditional Adaptation, and Execution—within matched task families.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

ρ-bench combines stateful business-outcome grading, separate behavioral trajectory metrics, three-repeat reliability, and verified within-family contrast cohorts to isolate guidance effects cleanly.

- **Evaluation protocol, repeats & metrics:** Seven model configurations (Frontier tier: `Claude Opus 5-5`, `GPT-6.2 Astra`, `GPT-6.2 Sol`; Other tier: `DeepSeek 4.1 Flash`, `Qwen3.8-27B`, `GLM-5.3 Flash`, `GPT-6.1 Terra`) execute 3 independent attempts across all 750 tasks (15,750 scheduled runs; 15,699 full rows). **Core Business Outcome (CBO)** combines public dialogue authorization, returned tool events, and final state records into pass/fail/unknown, reported via single-run `Pass1`, `Pass@3`, and strict all-three `Pass^3`; **Focal Goal Quality (FGQ)** separately scores whether the agent proposes or accepts an appropriate objective. All headline rates use scheduled slots (450 NB runs/model) as denominators, counting missing, unknown, and budget-exhaustion failures (e.g., DeepSeek's 409 budget failures across all five arms) as non-passes.
- **Controlled cohort filtering & human checks:** Reference replays and audit screening identify 32 task families (22 Beauty, 10 Education; 96 slots per model per arm) that cleanly preserve matched NB–KN–ER contrasts, with 95% family-bootstrap confidence intervals for guidance deltas. Two domain experts qualitatively audited 30 simulated interactions (10 per domain) and confirmed simulator realism and automated-judgment consistency.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: Single-run Core Business Outcome Pass1 (%), Beauty/Education/SaaS domain Pass1 (%), Pass@3 (%), and strict three-run Pass^3 (%) across all 150 Natural-Base (NB) advisory task families (3 repeats per family, 450 scheduled runs per model).

| Model | Tier | Overall Pass1 (%) | Beauty (%) | Education (%) | SaaS (%) | Pass@3 (%) | Pass^3 (%) |
|---|---|---|---|---|---|---|---|
| Claude Opus 5-5 | Frontier | 45.1 | 43.3 | 42.7 | 49.3 | 67.3 | 19.3 |
| DeepSeek 4.1 Flash | Other | 37.8 | 31.3 | 36.0 | 46.0 | 59.3 | 20.0 |
| GPT-6.2 Astra | Frontier | 29.1 | 18.0 | 36.7 | 32.7 | 48.7 | 12.7 |
| Qwen3.8-27B | Other | 28.2 | 11.3 | 40.0 | 33.3 | 47.3 | 8.7 |
| GPT-6.2 Sol | Frontier | 27.1 | 13.3 | 34.7 | 33.3 | 46.7 | 9.3 |
| GLM-5.3 Flash | Other | 24.0 | 10.0 | 38.7 | 23.3 | 42.7 | 7.3 |
| GPT-6.1 Terra | Other | 21.1 | 14.0 | 25.3 | 24.0 | 39.3 | 6.7 |

Source: [Table 3; Table 10](https://arxiv.org/html/2612.03181v1).

- **Natural-opening leadership vs. explicit-request rank reversal:** Under natural openings (NB), `Claude Opus 5-5` leads overall (45.1%) and every domain—driven by top Initiation (65.9%), Context Acquisition (51.7%), and Adaptation (68.3%)—while `DeepSeek 4.1 Flash` places second (37.8%) and edges out Opus on three-run consistency `Pass^3` (20.0% vs. 19.3%). Yet on the 32 verified NB–KN–ER triad families (Tables 10–11), rankings invert sharply: `GPT-6.2 Astra` surges from 17.7% in NB to 42.7% in ER, overtaking `Claude Opus 5-5` (31.3% → 39.6%), while `GPT-6.2 Sol` climbs to 40.6%. Consequently, the frontier tier's margin more than doubles from **4.4 pp** in NB to **11.0 pp** in ER (6.0 pp vs. 11.7 pp across all 150 families).
- **Persistent goal-realization gap & uneven capability gains:** Supplying facts plus an explicit request lifts Focal Goal Quality from 36.5% to 70.1% (+33.6 pp), yet CBO rises only +16.4 pp (18.3% → 34.7%) and strict `Pass^3` remains stuck at 10.7% (+3.6 pp); even when goals are correct under ER, 56.7% of runs still fail overall resolution (43.0% failing concrete operation or authorization checks). Within the GPT family (`Terra → Sol → Astra`), gains concentrate in initiation (+12.6 pp) rather than strict execution (+0.8 pp), and guidance can backfire via resource allocation—DeepSeek's pre-reply tool events climb from 19.4 to 35.3 and budget failures jump from 8.3% (NB) to 51.0% (ER).
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and next control

ρ-bench demonstrates convincingly that explicit-task leaderboards miss autonomous role initiative, but shared judge/simulator backbones, partial triad domain coverage, and unnormalized budgets constrain causal interpretation.

- **Key limitations & confounders:** First, the simulated customer and primary semantic scorer share `GPT-6.1 Sol`, and human validation was qualitative across 30 cases without quantitative inter-rater agreement statistics, leaving FGQ and CBO exposed to correlated scoring errors. Second, the verified NB–KN–ER triad (32 families) covers only Beauty (22) and Education (10)—SaaS contributes zero verified triad families—and the isolated context-disclosure gain (NB–KN) drops from +8.1 pp to +0.9 pp when restricted to pairs passing both simulator-validity audits. Third, cross-model, tier, and five-dimension comparisons are descriptive without paired uncertainty intervals, and heterogeneous model budgets confound guidance effects (notably DeepSeek's 51.0% budget exhaustion in ER).
- **Remaining coverage gap & next control:** Evaluation is confined to single-session text advisory dialogues in three simulated verticals without long-horizon account follow-ups or real human customers. The next control should decouple customer simulation and judging across distinct model families with quantitative human-agreement audits, construct validated SaaS three-arm contrasts, and run budget-controlled guidance interventions to separate exploration policy from capability ceilings.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.03181v1](https://arxiv.org/html/2612.03181v1) · [GitHub Repo](https://github.com/3ChatAI-NCT/rho-bench) · [HuggingFace Dataset](https://huggingface.co/datasets/3chat/rho-bench)
