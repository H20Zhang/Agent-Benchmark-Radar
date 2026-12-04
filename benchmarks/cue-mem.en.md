# CUE-Mem: remembering recurring peripheral cues

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2026-09-26` · [Original source](https://arxiv.org/abs/2609.32574v1)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](cue-mem.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/cue-mem.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-09-26` |
| **Core Focus** | Tests recovery and use of recurring background visual and acoustic cues across synthetic conversation histories, alongside refusal under insufficient evidence. |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.32574v1) · [💻 Code](https://github.com/yulinlp/CUE-MEM) · [📦 Data](https://huggingface.co/datasets/Kkryptonite/CUE-Mem) · [📊 Results JSON](../data/results/cue-mem.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/a1d45498e894675aa8665b80ceb3145c88a89e36) |
| **Related Benchmarks** | [LongMemEval](longmemeval.en.md) · [DreamBench-SWE](dreambench-swe.en.md) · [GroupMemBench](groupmembench.en.md) · [MEMLENS](memlens.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/cue-mem-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/cue-mem-light.svg" />
  <img alt="CUE-Mem primary-track score comparison chart (Implicit Memory Avg. (%))" src="../assets/charts/cue-mem-light.svg" width="100%" />
</picture>

<sub>Implicit Memory Avg. (%) · 4 recorded entries · 2 backbone models · Best recorded: 41.9% (Reflexion / GPT-5.4-mini) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/cue-mem.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read sections 1–6 and Appendices A–G for methods, settings, key results and limitations; no independent reproduction.

[arXiv:2609.32574v1](https://arxiv.org/html/2609.32574v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement and predecessor

CUE-Mem tests whether an agent accumulates and uses recurring peripheral background cues—objects and ambient sounds—across multimodal histories.

- **Measurement object & dataset:** Profile-conditioned synthetic histories (e.g., recurring cat meows behind voice messages) generated via scripts, media synthesis, and human review support four-choice recall, pattern, recommendation, and refusal tasks across 20 users, 648 sessions, and 2,674 questions (explicit and implicit samples are unpaired).
- **Compared to prior benchmarks:** Relative to Mem-Gallery and MemLens multimodal histories, CUE-Mem shifts the evidence target to recurring non-focal background objects and environmental audio cues.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Comparison controls

Chinese synthetic histories default to model-generated captions with multi-pass question-only shortcut filtering.

- **Evaluation protocol & models:** Defaults to GPT-5.4 Medium image captions and Gemini 3.1 Pro Hint audio captions; RQ1/RQ2 run at temperature 0 and 1,024 output tokens, passing global seed 42 only to Qwen-compatible APIs (with Qwen thinking disabled).
- **Filtering, caps & scoring:** Non-refusal filtering drops items only when all 6 question-only runs (3 per backbone) answer correctly; Full Memory still enforces a 4,096-word recall cap; Table 2’s Memory Avg. equally weights three non-refusal tasks, so total question counts are not implicit-cell denominators.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Evidence and inference boundary

Table 2; implicit Memory Avg., percentage accuracy, macro-average across three non-refusal tasks; compare within backbone. Oracle supplies synthesis-source text.

| Backbone | Strongest non-oracle method | Non-oracle (%) | Oracle (%) |
|---|---|---|---|
| Qwen3.6-35B-A3B | MemGPT | 38.5 | 80.8 |
| GPT-5.4-mini | Reflexion | 41.9 | 78.4 |

Source: [Table 2, Appendices C–D](https://arxiv.org/html/2609.32574v1). Non-oracle vs. Oracle gaps combine representation, retrieval, and evidence use rather than isolating memory policy alone; Figure 5 shows higher input cost from richer captions, yet alignment with Appendix D.2 cost statistics remains unresolved (do not pool), and no normalized cross-implementation track is established.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limitations and next coordinate

Clean synthetic stems, caption–option coupling, and narrow repeat auditing bound generalization.

- **Limitations & confounders:** Audio Split feeds clean synthetic background stems rather than performing source separation on mixed recordings; caption interventions also alter answer-option descriptions; three-run significance auditing covers only 5 fixed profiles (not every reported cell); synthetic four-choice items and model-filtered questions limit external validity.
- **Remaining gap & next control:** Preference drift, contradiction repair, and forgetting remain unmeasured; next evaluations should match input and option representations and validate on real mixed audio and unseen users.
- **Genealogy & artifacts:** An early genealogy signal rather than a field-wide shift; [code](https://github.com/yulinlp/CUE-MEM) and [data](https://huggingface.co/datasets/Kkryptonite/CUE-Mem) are located, though example configs do not guarantee exact paper reproduction.
<!-- EVIDENCE:limitations:END -->
