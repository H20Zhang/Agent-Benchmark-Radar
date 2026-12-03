# LoCoMo-Plus: applying conversational cues without direct reminders

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-02-11` · [Original source](https://aclanthology.org/2026.acl-long.1150/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](locomo-plus.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/locomo-plus.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-02-11` |
| **Core Focus** | Evaluates cognitive memory where agents must retain and apply latent user constraints even when later cues are semantically disconnected. |
| **Evaluation Facets** | `Long-term recall` · `User state and personalization` · `Conversation and long histories` · `Retrieval quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2026.acl-long.1150/) · [💻 Code](https://github.com/xjtuleeyf/Locomo-Plus) · [📊 Results JSON](../data/results/locomo-plus.json) · [📚 Citations: 32](https://www.semanticscholar.org/paper/301809842a80f6231a8d00883f92290b62e65d97) |
| **Related Benchmarks** | [InMind](inmind.en.md) · [MemoryArena](memoryarena.en.md) · [PerMemSafe](permemsafe.en.md) · [ImplicitMemBench](implicitmembench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/locomo-plus-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/locomo-plus-light.svg" />
  <img alt="LoCoMo-Plus primary-track score comparison chart (Binary memory-awareness success (%))" src="../assets/charts/locomo-plus-light.svg" width="100%" />
</picture>

<sub>Binary memory-awareness success (%) · 25 recorded entries · 11 backbone models · Best recorded: 26.06% (Full Context / Gemini 2.5 Pro) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/locomo-plus.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 16 proceedings pages, pp.25085–25100: §§1–7, limitations, Appendices A–C and all generation/judge prompts. Visually checked the main result and judge-reliability tables. This is the final ACL paper, not a verified initial preprint snapshot.

[ACL 2026 / 2026-07 / 2026.acl-long.1150](https://aclanthology.org/2026.acl-long.1150.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

LoCoMo-Plus injects semantically distant cue–trigger pairs into long conversations to test whether models apply prior constraints without direct reminders.

- **Measurement object & construction:** The pipeline generates short cue dialogues, screens memory relevance manually, generates semantically distant triggers filtered for overlap with BM25 / MPNet, and inserts validated pairs into LoCoMo histories after a gap without disclosing the test category (§4).
- **Illustrative item & rubric:** A user who earlier wanted fewer exam distractions later asks about starting a TV series (§1); the cognitive judge marks explicit cue acknowledgment or adaptation as correct and generic cue-ignoring replies as wrong (Table 7).

### Measurement genealogy

- **Compared to prior benchmarks:** As a direct extension of LoCoMo, the new coordinate is a weak semantic link between historical cue and current trigger rather than another factual question type.
- **Remaining gap:** Separating appropriate application from mere cue mention—including obsolete or revised goals—remains unmeasured.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol specifies context budgets, judge roles, and unspecified parameters (§6; Appendices A–B):

- **Context & answerer:** Context-only models receive full conversations; RAG retrieves top-5 segments, and GPT-4o answers for RAG and memory systems.
- **Evaluation protocol & grading:** Gemini-2.5-Flash is the main judge with GPT-4o as a check; cognitive, temporal, and adversarial items are binary while factual/commonsense allow partial credit.
- **Unspecified controls vs. generation settings:** Final cognitive denominator, partial-credit weights, inference temperature, token caps, and repeat counts are unstated; generation settings (temperature 0.7, 256 output tokens, 50 samples per relation) are not evaluation budgets.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected reported percentages. Cognitive scores use binary memory-awareness judgments over the final cognitive set, whose size is not numerically specified in the paper. The factual average is the paper’s reported aggregate across differently graded task types, not assumed to be a five-category macro-average.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| gemini-2.5-pro / factual | LoCoMo; aggregate denominator/weights not specified | Reported factual average (%) | 71.78 | Full context; Gemini-2.5-Flash judge; task-specific labels | Table 1, p.25090 (PDF p.6) |
| gemini-2.5-pro / cognitive | LoCoMo-Plus; final item count unspecified | Binary memory-awareness success (%) | 26.06 | Full context; main judge; no task-type disclosure | Table 1, p.25090 (PDF p.6) |
| gpt-4o / cognitive | LoCoMo-Plus; final item count unspecified | Binary memory-awareness success (%) | 21.05 | Full context; same main judge | Table 1, p.25090 (PDF p.6) |
| A-Mem / GPT-4o / cognitive | LoCoMo-Plus; final item count unspecified | Binary memory-awareness success (%) | 17.20 | Structured memory; exact retrieval/token budget unstated | Table 1, p.25090 (PDF p.6) |

Source: [Table 1, p.25090 (PDF p.6)](https://aclanthology.org/2026.acl-long.1150.pdf)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

The factual-to-cognitive drop combines task and rubric changes, while cognitive-subset judging lacks complete calibration.

- **Attribution & judge caveats:** The gap is not an isolated storage or retrieval effect; Table 3 cross-judge stability covers factual aggregates, human-agreement sample size and normalized formula are omitted, and Appendix B flags camera-ready judge discrepancies under investigation.
- **Score ceiling:** Cognitive cue awareness does not establish optimal advice, calibrated uncertainty, or protection against over-applying stale constraints.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & controls:** Build direct-cue, distant-cue, and explicitly obsolete-cue variants over identical histories while holding answerer and evidence budget fixed.
- **Granular & blinded checks:** Score retrieval, acknowledgment, appropriate adaptation, and over-application separately using blinded human judgments and a frozen evaluator on the cognitive subset.
<!-- EVIDENCE:next:END -->
