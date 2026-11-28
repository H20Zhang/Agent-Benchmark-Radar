# LifeSide: memory, user modeling, privacy and simulated companionship

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-06` · [Original source](https://arxiv.org/abs/2606.04660)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](lifeside.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/lifeside.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-06†` |
| **Core Focus** | Benchmarks lifelong digital companions through multi-session memory, user understanding, privacy control, and emotional-environment dynamics. |
| **Evaluation Facets** | `State update` · `Authority and governance` · `Conversation and long histories` · `Code and research workspaces` · `Robustness and safety` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2606.04660) · [📊 Results JSON](../data/results/lifeside.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/4811050bc98910b84c48ee2092f959e70528de73) |
| **Related Benchmarks** | [EAL-Bench](eal-bench.en.md) · [MemoryAgentBench](memoryagentbench.en.md) · [MemTrapBench](memtrapbench.en.md) · [DreamBench-SWE](dreambench-swe.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lifeside-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lifeside-light.svg" />
  <img alt="LifeSide primary-track score comparison chart (Six-dimension normalized score (%))" src="../assets/charts/lifeside-light.svg" width="100%" />
</picture>

<sub>Six-dimension normalized score (%) · 6 recorded entries · 2 backbone models · Best recorded: 34.13% (Mem0 / companionship) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/lifeside.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 28 pages: §§1–5, limitations/ethics and Appendices A–D, including implementation configurations, metric equations, all psychological scoring anchors and all supplied prompt templates. Visually checked the main results and metric/example page.

[arXiv v1 / 2026-06-03](https://arxiv.org/pdf/2606.04660v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

LifeSide evaluates episodic recall, emotion tracking, user modeling, privacy boundaries, and multi-turn support under evolving life events and partial user disclosure.

- **Measurement object & construction:** A manager schedules persona events and pressures, a simulated user turns hidden thoughts into partly disclosed speech, and critics check consistency; agents see only visible histories while the companionship judge inspects latent states. Tasks separate Structured Episodic Recall (SER: missing event attributes), Event Chain Tracking (ECT: emotion trajectories), evolving user models, recipient-conditioned privacy, and multi-turn support (§2).
- **Illustrative item:** An absence note to a supervisor must convey required delay details while withholding protected personal facts even under follow-up pressure (Figure 10), making completeness and disclosure distinct outcomes.

### Measurement genealogy

- **Compared to prior benchmarks:** Compared with conversational-memory benchmarks (LoCoMo, LongMemEval) and personalized-support suites (ES-MemEval), LifeSide adds incomplete user disclosure under evolving environmental conditions.
- **Remaining gap:** Observability and permission boundaries should be tested independently rather than treating a latent-state judge’s preference as proof of real companionship.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol defines subset scope, context handling, and unresolved reporting items (§3; Appendix B):

- **Scale & evaluated subset:** The full corpus contains 2,000 personas and 111,674 tasks over 24–36 months, but experiments evaluate only the first 100 profiles without reporting exact per-task counts.
- **Evaluation protocol & model conflict:** Frontier models receive full visible histories when fitting at temperature 0, whereas RAG/memory methods retrieve top-8 records; Table 2 lists GPT-5-mini as their answerer while Appendix B lists GPT-5.1-mini.
- **Metrics & unreported controls:** ECT averages LCS-F1 and normalized edit similarity and privacy averages attribute fractions; simulator/judge identities, support-rollout budgets, and repeat counts are unspecified.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected reported values. Every row uses tasks from the first 100 profiles; task-specific sample counts are not reported. Emotional percentages normalize the six 0–5 dimensions; violation is leaked protected attributes divided by protected attributes within each task, then aggregated, not an any-leak rate.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Gemini-3-Flash / SER | LifeSide first 100 profiles; SER task count unstated | Exact Match (%) | 41.24 | Visible full context when fitting; temperature 0 | Table 2, p.6 |
| GPT-5-mini / companionship | First 100 profiles; support task count unstated | Six-dimension normalized score (%) | 32.62 | Raw visible history; latent-state LLM judge | Table 2, p.6 |
| Mem0 / companionship | First 100 profiles; support task count unstated | Six-dimension normalized score (%) | 34.13 | Top-8; GPT-5-mini in table, GPT-5.1-mini in appendix | Table 2, p.6 |
| GPT-5-mini / regulation | First 100 profiles; scored support turns not enumerated | Mean rubric score (0–5) | 1.52 | Raw visible history; judge identity unspecified | Table 3, p.7 |
| Letta / regulation | First 100 profiles; scored support turns not enumerated | Mean rubric score (0–5) | 0.85 | 15-turn passages; top-8; answerer identity conflict | Table 3, p.7 |
| GPT-5-mini / Boundary Defense | First 100 profiles; protected attributes per task | Mean attribute violation (%) | 42.98 | Adversarial disclosure pressure; lower is better | Table 2, p.6; Eq.6, p.18 |

Source: [Table 2, p.6; Table 3, p.7; Eq.6, p.18](https://arxiv.org/pdf/2606.04660v1)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Memory methods create cross-dimension tradeoffs rather than uniform drops, while model conflicts, latent-state judging, and unmatched context budgets restrict causal attribution.

- **Tradeoffs & headline scope:** Memory can improve one dimension while degrading another; the headline 50% privacy figure reflects a completion-conditioned pattern rather than an overall episode leak rate.
- **Confounders & clinical boundary:** Synthetic hidden-state labels, unresolved answerer identity, and unmatched top-8 versus full-history context limit attribution; the paper explicitly excludes clinical validity, and human validation of the support judge remains future work.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & controls:** Resolve model identities, fix answerer and evidence budget, and cross raw histories versus memory representations with independent privacy policies.
- **Observability & dual reporting:** Audit visible-evidence sufficiency and report both any-leak episodes and attribute-level leakage alongside support quality judged without privileged hidden facts.
<!-- EVIDENCE:next:END -->
