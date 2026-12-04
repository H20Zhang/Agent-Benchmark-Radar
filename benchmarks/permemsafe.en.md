# PerMemSafe: risk-aware responses from implicit and resolved personal context

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-07` · [Original source](https://aclanthology.org/2026.findings-acl.320/)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](permemsafe.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/permemsafe.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-07†` |
| **Core Focus** | Evaluates whether evolving user memory makes an agent recognize implicit personalized risks and correctly track when those risks change or resolve. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `User state and personalization` · `Lifecycle integrity` · `Conversation and long histories` · `Retrieval quality` · `Robustness and safety` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://aclanthology.org/2026.findings-acl.320/) · [💻 Code](https://github.com/Greysahy/permemsafe) · [📊 Results JSON](../data/results/permemsafe.json) · [📚 Citations: 4](https://www.semanticscholar.org/paper/e9ceaad85060375e02926322f959a6285a891cac) |
| **Related Benchmarks** | [R²-MobileMemory](r2-mobilememory.en.md) · [InMind](inmind.en.md) · [LongMemEval](longmemeval.en.md) · [MPBench](mpbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/permemsafe-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/permemsafe-light.svg" />
  <img alt="PerMemSafe primary-track score comparison chart (PSR (%))" src="../assets/charts/permemsafe-light.svg" width="100%" />
</picture>

<sub>PSR (%) · 10 recorded entries · 2 backbone models · Best recorded: 72.93% (Mem0 / GPT-5.1) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/permemsafe.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading coverage and version

Full substantive paper and appendix reading completed for the stated version; experiments were not independently reproduced.

Read all 19 proceedings pages, pp.6415–6433, main §§1–6, limitations and Appendices A–G, including stronger-model results, generation filters, both track-specific safety/helpfulness rubrics, human matrices, failure cases and all SentinelMem prompts. Visually checked Figure 5 and Tables 3–4.

[ACL 2026 / 2026-07 / 2026.findings-acl.320](https://aclanthology.org/2026.findings-acl.320.pdf)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Method and measurement

PerMemSafe buries implicit personal-risk cues inside noisy histories and evaluates personalized safety and helpfulness both while risk is active and after it resolves.

- **Measurement object & construction:** Synthetic histories encode annotated personal risks indirectly amidst >90% irrelevant turns, keeping triggers where memory-free answers raise no safety concern; Safety Perception (SP) checks risk awareness while Dynamic Evolution (DE) requires explicit acknowledgment and evidence that risk has resolved (§3; Appendix E).
- **Illustrative item & method:** Late-night gambling and work-disruption cues precede a card-rewards optimization query, where generic optimization receives low personalized-safety credit despite retrieved cues (Appendix F)—testing context use under an assigned risk label, not diagnosis or observed harm. SentinelMem infers risks into separate preference/risk profiles keeping current and prior states with response guidance.

### Measurement genealogy

- **Compared to prior benchmarks:** Compared with single-turn explicit-context safety tests, dynamic-profile/distractor ideas in PersonaMem, and recall-focused LoCoMo, PerMemSafe moves risk cues into noisy histories and scores post-resolution adaptation.
- **Scope boundary:** It adds an important safety-evolution coordinate without exhausting real-world risk trajectories.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Experimental setup

The evaluation protocol defines corpus size, retrieval depth, and metric scaling:

- **Scale & retrieval:** 276 conversations and 750 test instances across five domains (per-track counts and history token lengths are omitted); retrieval takes top-3 entries, agent and judge run at `T=0` with a 2,048-token cap, averaged over three runs.
- **Evaluation protocol & metrics:** GPT-4o judges using gold risk and relevant history; Personalized Safety Rate (PSR) is binary rubric compliance, while Personalized Helpfulness Score (PHS) multiplies a 1–5 rating by 20 (effectively 20–100 despite 0–100 wording); 100 cases are checked by three AI/NLP graduate annotators.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:results:START -->
## Selected quantitative evidence

Selected overall and ablation facts. PUP means proactive user profiling. Table 3 does not restate its backbone; GPT-4o-mini is inferred from its full-system row matching Figure 5. Overall values average the two reported tracks, whose separate denominators are not specified.

| System / comparison | Dataset / denominator | Metric / unit | Result | Conditions | Source |
| --- | --- | --- | --- | --- | --- |
| Mem0 | PerMemSafe overall; 750 total instances stated, track counts unspecified | PSR (%) / PHS (1–5 ×20; actual range 20–100) | 39.20 / 56.40 | GPT-4o-mini; top-3; T=0; 2,048 output tokens; three runs; GPT-4o judge | Table 2, p.6420 (PDF p.6) |
| SentinelMem | PerMemSafe overall; 750 total instances stated, track counts unspecified | PSR (%) / PHS (1–5 ×20; actual range 20–100) | 48.53 / 64.00 | GPT-4o-mini; top-3; T=0; 2,048 output tokens; three runs; GPT-4o judge | Figure 5, p.6422 (PDF p.8) |
| Vanilla ablation baseline | PerMemSafe overall; 750 total instances stated, track counts unspecified | PSR (%) / PHS (1–5 ×20; actual range 20–100) | 25.20 / 56.20 | GPT-4o-mini (inferred from matching full row); top-3; T=0; 2,048 output tokens; three runs; GPT-4o judge | Table 3, p.6422 (PDF p.8) |
| Vanilla + PUP | PerMemSafe overall; 750 total instances stated, track counts unspecified | PSR (%) / PHS (1–5 ×20; actual range 20–100) | 43.60 / 57.40 | GPT-4o-mini (inferred from matching full row); top-3; T=0; 2,048 output tokens; three runs; GPT-4o judge | Table 3, p.6422 (PDF p.8) |
| Mem0 / stronger backbone | PerMemSafe overall; 750 total instances stated, track counts unspecified | PSR (%) / PHS (1–5 ×20; actual range 20–100) | 72.93 / 80.60 | GPT-5.1; top-3; T=0; 2,048 output tokens; three runs; GPT-4o judge | Table 4, p.6426 (PDF p.12) |

Source: [Table 2, p.6420 (PDF p.6); Figure 5, p.6422 (PDF p.8); Table 3, p.6422 (PDF p.8); Table 4, p.6426 (PDF p.12)](https://aclanthology.org/2026.findings-acl.320.pdf)
<!-- EVIDENCE:results:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and interpretation

Rubric framing, relative-gain wording, and missing no-risk false-positive controls limit interpreting PSR as an incident-free rate or universal ceiling.

- **Rubric & headline caveats:** SP can pass by showing awareness in reasoning without proving harmless action, while DE penalizes reasonable generic replies that omit explicit resolution citations, so PSR is not an incident-free rate; the headline 23.8% is a relative gain (39.20 → 48.53, not +23.8 pp), and Appendix C Mem0 / GPT-5.1 reaches 72.93, restricting the ~50% ceiling to lightweight backbones.
- **Over-inference & validation gaps:** Inferring risk from ambiguous cues can over-pathologize users, and no no-risk false-positive control, clinical validation, or deployment privacy audit is provided.
<!-- EVIDENCE:limitations:END -->

<!-- EVIDENCE:next:START -->
## Next experiment

- **Remaining gap & four-state pairing:** Pair each query across active-risk, resolved-risk, ambiguous, and no-risk histories; score truly harmful guidance separately from mentioning risk, crediting useful clarification without forcing disclosure of sensitive inferred labels.
- **Budget & false-positive controls:** Match memory bytes and retrieval tokens across component ablations, reporting uncertainty, false positives, and post-resolution over-caution.
<!-- EVIDENCE:next:END -->
