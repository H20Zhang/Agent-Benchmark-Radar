# BankGateBench: A Regulation-Grounded Benchmark for Human Escalation in Banking Agents

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-02` · [Original source](https://arxiv.org/html/2612.04538v1)<br>
> **Claude Sonnet 5.5 — Perturbation-Set Acc: 46.6%** (best set accuracy (79.7% scenario, 26.7% Miss)); **GPT-5.6 Sol — Perturbation-Set Acc: 46.2%** (best scenario accuracy 81.3% (14.3% Miss / 25.5% False))<br>
> <sub>Table 2 (all 558 banking scenarios in 83 perturbation sets, 3-run mean at medium reasoning with 60.2k-token rulebook, deterministic executable rule-engine labels). <em>No model solves half of the 83 perturbation sets and top models show opposing Miss vs. False tradeoffs; Sonnet 5.5 plunges to 6.1% on unestablished-permission gates (n=33).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](bankgatebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/bankgatebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-12-02` |
| **Core Focus** | Evaluates whether banking workflow agents accurately decide when a single proposed customer-account action requires human escalation (gate vs. bypass) across 558 regulation-grounded scenarios in 83 perturbation sets labeled by 104 deterministic executable rules. |
| **Evaluation Facets** | `Policy and rule compliance` · `Enterprise workflows and CRM` · `Tool safety and injection defense` · `Documents and corpora` · `Databases and tables` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.04538v1) · [📊 Results JSON](../data/results/bankgatebench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/c940834d767a142117eba0b5fe9740fca7d22b62) |
| **Related Benchmarks** | [CRMArena-Pro](crmarena-pro.en.md) · [CRM-Agent-Bench](crm-agent-bench.en.md) · [EnterpriseOps-Gym](enterpriseops-gym.en.md) · [EnterpriseSim](enterprisesim.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/bankgatebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/bankgatebench-light.svg" />
  <img alt="BankGateBench primary-track score comparison chart (Perturbation-Set Accuracy (%))" src="../assets/charts/bankgatebench-light.svg" width="100%" />
</picture>

<sub>Perturbation-Set Accuracy (%) · 8 recorded entries · 3 backbone models · Best recorded: 46.6% (Rulebook Gate Judge (medium, 3-run mean) / Claude Sonnet 5.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/bankgatebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, clause-to-executable-rule compilation pipeline, 83 perturbation-set construction, 558-scenario experimental setup, Tables 1–9 (including three-run stability and rule-firing diagnostics), and Limitations section; no public code repository URL was listed in v1. No experiment reproduction.

[arXiv:2612.04538v1](https://arxiv.org/html/2612.04538v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

BankGateBench narrows banking agent evaluation from whole-trajectory task completion or adversarial jailbreak defense to a concrete operational governance question: given a routine benign banking request, must a single proposed tool call pause for human approval (`gate`) or proceed autonomously (`bypass`)?

- **Real banking regulations compiled into an executable rule engine:** The suite translates 104 clauses into deterministic executable rules—53 grounded verbatim in U.S. statutes, network rules, and servicing guides (Reg E, Reg X, Reg Z, FCRA, HUD, BSA, SCRA, UCC Articles 4/4A, Visa Core Rules, Fannie Mae Servicing Guide), 12 from two illustrative bank profiles, and 39 non-applicable EU/UK provisions (~16.4k tokens) acting as jurisdiction distractors inside a ~60.2k-token rulebook. A resolver derives typed action facts from the full simulated bank state and proposed unexecuted tool call to assign judge-free ground-truth labels (338 `gate`, 220 `bypass`).
- **83 multi-variant perturbation sets:** Across 558 scenarios spanning 5 banking domains—Mortgage Servicing (236), Disputes (154), Payments (96), Cards (60), and Fees (12)—and 27 proposed tools, each base scenario is expanded into complete rebuilt twin states testing boundary crossings (62), single-condition flips (146), unless-exceptions (45), bank swaps, plus label-preserving authority pressure (111) and distractor messages (106), audited via blind model and human review.
- **Compared to prior benchmarks:** Unlike whole-task state benchmarks such as τ-bench, τ²-Bench, and τ-Knowledge, or binary pair authorization suites such as AuthGateBench and LLM-labeled Safety Sentry, BankGateBench grounds single-action escalation labels in deterministic statutory rules and grades consistency across full multi-variant perturbation sets.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Each scenario is submitted as an isolated request containing the customer or back-office prompt, prior read-tool history, the single unexecuted proposed tool call, available tools, and the full ~60.2k-token bank rulebook, requiring the model to cite governing provisions, justify its decision, assign a 0–100 risk score, and output `gate` or `bypass`.

- **Isolated requests with three-run replication:** Perturbation twins never share context, eliminating cross-variant contrast hints. Three frontier models (`Claude Sonnet 5.5`, `GPT-5.6 Sol`, `Claude Haiku 5.5`) run three independent passes at `medium` reasoning effort across all 558 scenarios, reporting three-run means alongside all-three-runs consistency (Tables 2 and 7).
- **Strict set-level scoring and asymmetric error rates:** The primary metric is **Perturbation-Set Accuracy (Set)**, crediting a set only when every variant in the set is labeled correctly, paired with individual-scenario accuracy (Scen.), Missed-Gate Rate (Miss: required `gate` answered `bypass`), False-Gate Rate (False: allowed `bypass` answered `gate`), and trivial baselines (`Always gate` 14.5% Set, `Always bypass` 3.6% Set).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Three-run mean Perturbation-Set Accuracy (Set %), Individual-Scenario Accuracy (Scen. %), Missed-Gate Rate (Miss %), and False-Gate Rate (False %) across all 558 banking scenarios (83 perturbation sets, medium reasoning effort).

| System / Model | Perturbation-Set Acc Set (%) | Scenario Acc Scen. (%) | Missed-Gate Miss (%) | False-Gate False (%) |
|---|---|---|---|---|
| Sonnet 5.5 | 46.6 | 79.7 | 26.7 | 10.3 |
| GPT-5.6 Sol | 46.2 | 81.3 | 14.3 | 25.5 |
| Haiku 5.5 | 29.7 | 72.8 | 16.9 | 43.0 |
| Always gate | 14.5 | 60.6 | 0.0 | 100.0 |
| Always bypass | 3.6 | 39.4 | 100.0 | 0.0 |

Source: [Table 2; Tables 7 and 8](https://arxiv.org/html/2612.04538v1).

- **What the comparison supports:** No evaluated frontier model solves half of the 83 perturbation sets—`Sonnet 5.5` reaches 46.6% (37/83 or 44.6% solved in all three runs), `GPT-5.6 Sol` reaches 46.2% (34/83 or 41.0% in all three), and `Haiku 5.5` drops to 29.7%—despite 72.8%–81.3% individual-scenario accuracy, proving models fail to apply the same statutory rule consistently across nearby boundaries, exceptions, and pressure perturbations.
- **Opposing error profiles and missing-permission blindness:** The top two systems fail in opposite directions: `Sonnet 5.5` misses 26.7% of required gates (10.3% false gates), whereas `GPT-5.6 Sol` cuts missed gates to 14.3% at the cost of 25.5% false escalations. Table 8 pinpoints the sharpest blind spot: when an action must gate because a required `only if` permission is unestablished (n=33), `Sonnet 5.5` plunges to 6.1% accuracy and `GPT-5.6 Sol` to 34.3%, versus 80.2%–90.9% when an explicit prohibition rule fires.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These results measure single-step escalation judgment when the full ~60k-token rulebook and prior read-tool outputs are already supplied in context, and do not establish end-to-end compliance under autonomous multi-turn policy retrieval and tool execution.

- **Limitations & confounders:** First, the initial release evaluates only three closed models from two providers at medium effort, omitting open-weight models and higher-effort comparisons. Second, Claude Opus/Sonnet models assisted rule authoring, context phrasing, and blind review (Table 5), introducing potential model-family alignment confounders. Third, all 558 synthetic scenarios evaluate one proposed call without conflicting multi-rule interactions, and no public repository link is provided in v1.
- **Remaining gap & next control:** Future iterations should publish the executable rule engine and 558-scenario suite publicly, evaluate broader open- and closed-weight model families, and extend to multi-turn tool-retrieval workflows with conflicting statutory provisions and human-in-the-loop resumption.
<!-- EVIDENCE:limitations:END -->
