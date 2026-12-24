# CAME-Bench: retrieval under repeated entities and changing goals

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-01-15` · [Original source](https://aclanthology.org/2026.findings-acl.584/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](came-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/came-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-01-15†` |
| **Core Focus** | Evaluates context-aware retrieval when recurring entities and facts belong to different latent goals in long, interleaved trajectories. |
| **Evaluation Facets** | `Long-term recall` · `Code and research workspaces` · `Answer quality` · `Retrieval quality` · `Trajectory quality` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2026.findings-acl.584/) · [💻 Code](https://github.com/Seattleyrz/contextual-intent) · [📦 Data](https://huggingface.co/datasets/Seattleyrz/CAME-Bench) · [📊 Results JSON](../data/results/came-bench.json) · [📚 Citations: 10](https://www.semanticscholar.org/paper/9211f5e2e3c9bddd21a3fde10b946b9638352c4b) |
| **Related Benchmarks** | [LongMemEval-V2](longmemeval-v2.en.md) · [MemoryArena](memoryarena.en.md) · [SCALE-QA](scale-qa.en.md) · [AMA-Bench](ama-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/came-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/came-bench-light.svg" />
  <img alt="CAME-Bench primary-track score comparison chart (Answer-set macro-F1 (0–1), S)" src="../assets/charts/came-bench-light.svg" width="100%" />
</picture>

<sub>Answer-set macro-F1 (0–1), S · 45 recorded entries · 4 backbone models · Best recorded: 0.844 F1 (STITCH / GPT-5-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/came-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 35 proceedings pages, pp.12008–12042: §§1–7, limitations and Appendices A–K, including construction, ground-truth audits, retrieval diagnostics, cost, robustness, all twelve prompt listings and both trajectory showcases. Visually checked main results/ablations and retrieval prompts.

[ACL 2026 / 2026-07 / 2026.findings-acl.584](https://aclanthology.org/2026.findings-acl.584.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

CAME-Bench tests whether memory retrieval selects context-valid evidence amid heavy repeated-entity and interleaved-goal interference.

- **Measurement object & construction:** Closed-world entities feed symbolic action plans realized as dialogues with indirect references and split turns, probing state revision, context-specific facts, multi-hop references, and synthesis (§3; Appendix A). In the travel showcase, intervening lunch/dinner turns separate two breakfast options before an ordinal query asks for the second breakfast venue rather than the most recent restaurant (Appendix J).
- **Method paired with benchmark (STITCH):** Learns scope, event, and entity-type labels online, resolves coreference into compact notes, and ranks by label overlap before semantic similarity (labels are inferred, not benchmark gold intent).

### Measurement genealogy

- **Compared to prior benchmarks:** Compared with LongMemEval (updates and long histories) and LoCoMo (social-dialogue transfer), CAME-Bench intensifies repeated-entity and interleaved-goal interference to isolate context-valid evidence selection.
- **Scope boundary:** It does not execute bookings or directly test deletion/repair policies.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol specifies trajectory partitions, shared budgets, and grading controls:

- **Scale & partitions:** 14 synthetic trajectories yield 373 questions—Small / Medium / Large contain 6 / 6 / 2 trajectories averaging 23K / 137K / 408K tokens; human validation covers 4 Small trajectories only.
- **Evaluation protocol & budgets:** Retrieval systems share GPT-5-mini (medium reasoning) and a 4,096-token evidence cap; STITCH updates labels in 50-step batches across five event labels and retrieves 40 snippets before truncation.
- **Judging:** GPT-4.1-mini grades at `T=0`, `top_p=0.9`; single answers use permissive containment while set answers use candidate matching and question-macro F1.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected end-task F1 comparisons, not retrieval recall or full leaderboard. The full-context row has a different input budget; the ablations retain the STITCH harness. Scores are question-macro averages, not percentages of fully correct trajectories.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| STITCH / GPT-5-mini | CAME-Bench S / M / L; 144 / 168 / 61 questions | Answer-set macro-F1 (0–1), S / M / L | 0.844 / 0.682 / 0.592 | GPT-5-mini medium reasoning; 4,096 retrieved tokens; GPT-4.1-mini judge | Table 1, p.12014 (PDF p.7) |
| Secom / GPT-5-mini | CAME-Bench S / M / L; 144 / 168 / 61 questions | Answer-set macro-F1 (0–1), S / M / L | 0.501 / 0.114 / 0.236 | GPT-5-mini medium reasoning; 4,096 retrieved tokens; GPT-4.1-mini judge | Table 1, p.12014 (PDF p.7) |
| STITCH without thematic scope | CAME-Bench S / M / L; 144 / 168 / 61 questions | Answer-set macro-F1 (0–1), S / M / L | 0.463 / 0.257 / 0.213 | GPT-5-mini medium reasoning; 4,096 retrieved tokens; GPT-4.1-mini judge | Table 2, p.12014 (PDF p.7) |
| STITCH without coreference rewriting | CAME-Bench S / M / L; 144 / 168 / 61 questions | Answer-set macro-F1 (0–1), S / M / L | 0.578 / 0.489 / 0.404 | GPT-5-mini medium reasoning; 4,096 retrieved tokens; GPT-4.1-mini judge | Table 2, p.12014 (PDF p.7) |
| GPT-5-mini / full context | CAME-Bench S / M / L; 144 / 168 / 61 questions | Answer-set macro-F1 (0–1), S / M / L | 0.804 / 0.566 / 0.212 | 400K window; oldest content truncated if exceeded; same judge | Table 1, p.12014 (PDF p.7) |

Source: [Table 1, p.12014 (PDF p.7); Table 2, p.12014 (PDF p.7)](https://aclanthology.org/2026.findings-acl.584.pdf)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Cross-table discrepancies, tiny Large-tier cluster size, and co-designed synthetic scenarios bound headline gain claims and universal causal accounts.

- **Arithmetic & table conflicts:** The Large gap is `0.592 − 0.236 = 0.356` F1 (35.6 percentage points), which does not match prose’s “100% relative” claim; Table 9 also prints different GPT-5-mini STITCH Medium/Large values from Tables 1–2 without explaining the run difference.
- **Cluster, causal & cost caveats:** Large has only two trajectory clusters and length tiers do not pad identical questions; ablations support component value inside this co-designed synthetic setup rather than universal retrieval causality; the ingestion-token table omits a clear per-step/trajectory denominator, precluding total deployment-cost claims.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & matched controls:** Fix entities and answer evidence while swapping only active goal and interference distance; compare inferred labels, gold labels, and embedding retrieval under matched ingestion/query budgets, auditing online visibility inside each 50-step buffer.
- **Clustering & execution:** Add independent trajectories with trajectory-clustered confidence intervals and test whether retrieval enables executable plan revisions.
<!-- EVIDENCE:next:END -->
