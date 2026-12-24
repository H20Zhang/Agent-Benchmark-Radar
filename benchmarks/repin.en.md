# RePin

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-01` · [Original source](https://arxiv.org/html/2612.01173v1)<br>
> **GPT-6.1 Sol — E→P Place Tracking (unif. 64): 67.8%** (best proprietary (28.0% on move-group all-3)); **Qwen3.6-27B — E→P Place Tracking (unif. 64): 38.8%** (best open-weight (3.0% on move-group all-3))<br>
> <sub>Table 3 (Uniform 64-frame E->P Place Tracking; human 90.8%) and Table 5 (Move-group all-3 accuracy); 9 VLMs (2 proprietary on 600-Q generation samples, 7 open-weight zero-shot full split). <em>Limited to HD-EPIC kitchen multiple choice, with asymmetric evaluation protocols between proprietary (600-Q generation) and open-weight (full-split logits) models.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](repin.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/repin.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-01` |
| **Core Focus** | Benchmarks interaction-grounded object memory in HD-EPIC egocentric video across 5,669 questions (20,653 question-reference pairs) linking past use events to Instance Identification, out-of-view Place Tracking across object moves, and Direction Estimation. |
| **Evaluation Facets** | `Long-term recall` · `State update` · `Multimodal memory` · `Multimodal and GUI` · `Answer quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.01173v1) · [🌐 Project](https://vjwq.github.io/RePin) · [📊 Results JSON](../data/results/repin.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/4bc99e2cd00e184d04cd27ef05254c6d4c8f10b4) |
| **Related Benchmarks** | [LongMemEval-V2](longmemeval-v2.en.md) · [LifeTrail](lifetrail.en.md) · [AstroMemBench](astromembench.en.md) · [Beyond Recall](beyond-recall.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/repin-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/repin-light.svg" />
  <img alt="RePin primary-track score comparison chart (E→P Place Tracking Accuracy (%))" src="../assets/charts/repin-light.svg" width="100%" />
</picture>

<sub>E→P Place Tracking Accuracy (%) · 18 recorded entries · 9 backbone models · Best recorded: 67.8% (Direct · GPT-6.1 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/repin.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 8 sections of the primary paper covering the E->I->P->D task chain, HD-EPIC construction and human review, main Table 3, frame-budget/selection Table 4, tracking-across-moves Table 5, and Limitations, and verified the project page is online. No experiment reproduction.

[arXiv:2612.01173v1](https://arxiv.org/html/2612.01173v1) · [Project page](https://vjwq.github.io/RePin)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

RePin (Benchmarking Interaction-Grounded Object Memory in Egocentric Video) measures **interaction-grounded episodic object memory and dynamic spatial updating** in egocentric video, diagnosing whether models maintain which specific object instance was used, where it currently rests out of view after moves, and which direction that place lies from the wearer's current viewpoint.

- **Measurement object & E→I→P→D chain:** Built on HD-EPIC egocentric kitchen recordings, RePin contains **5,669 questions and 20,653 question-reference combinations** with human-reviewed components across three linked 4-way multiple-choice tasks along the `Use Event (E) → Instance (I) → Latest Place (P) → Direction (D)` chain: **Instance Identification (ID)** (1,203 Qs, 1,061 objects), **Place Tracking (PT)** (2,880 Qs, 1,066 objects, target out of view), and **Direction Estimation (DE)** (1,586 Qs, 880 objects, 4-direction macro recall). Matched questions on the same object systematically vary target references (event text, instance crop, place image) and video evidence (`none`, `unif.` 64 frames, oracle `key` frames) to test reference sensitivity, cross-task joint accuracy, and post-move memory updating.
- **Compared to prior benchmarks:** Unlike Ego4D VQ3D, HD-EPIC VQA, or [MemEye](memeye.en.md), which supply direct object crops or score tasks in isolation, RePin binds natural past-interaction references to out-of-view location updates and egocentric direction estimation over matched objects alongside a same-input human reference (89.2%–90.8% on 64 frames).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Experiments benchmark 2 proprietary VLMs and 7 open-weight VLMs (8B–31B) across controlled video-evidence regimes, frame budgets, and post-move tracking sequences.

- **Evaluation protocol & controls:** Video frames are resized to `448×448` and presented chronologically with timestamps across three input regimes holding questions and option ordering fixed: `none` (no video, quantifying text-prior guessing), `unif.` (64 frames uniformly sampled up to query time `t` including the query frame), and `key` (oracle annotation-selected frames: 32 around the event for ID; 16 each around event and last put-down for PT/DE). Table 4 sweeps 64 vs. 256 frames and compares MEMO/CLIP 16-frame retrieval against uniform sampling, while Table 5 isolates object-move triplets (`U: old`, `U: new`, and `U: all 3`).
- **Cross-group comparison boundary:** The 7 open-weight VLMs (`Qwen3.6-27B`, `Gemma 4 31B/12B`, `Qwen3.5-9B`, `GLM-4.6V-Flash`, `Qwen3-VL-8B`, `InternVL3.5-8B`) are evaluated zero-shot via first-token option logits (no reasoning trace) on the full 5,669 questions, whereas proprietary `GPT-6.1 Sol` and `Gemini 3.8 Flash` generate full answers on stratified 600-question ID/PT samples and the DE challenge subset.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3 (Uniform 64 frames, generic event wording, 4-choice chance 25%): ID/PT report accuracy (%) and DE reports 4-direction macro recall (%); 7 open-weight VLMs run zero-shot first-token logit scoring on the full 5,669 questions, while 2 proprietary VLMs generate answers on 600-question stratified ID/PT samples and the DE challenge subset; human 64-frame/full-video baselines are ID 89.2/96.7, PT 90.8/96.7, DE 90.0/97.5.

| Model | E→I unif. (%) | E→P unif. (%) | E→P key (%) | I→P unif. (%) | E→D unif. (%) | P→D unif. (%) | Move all 3 (%) |
|---|---|---|---|---|---|---|---|
| GPT-6.1 Sol | 75.0 | 67.8 | 95.3 | 72.7 | 59.1 | 72.9 | 28.0 |
| Gemini 3.8 Flash | 75.8 | 65.2 | 88.0 | 65.7 | 48.3 | 58.1 | 23.5 |
| Qwen3.6-27B | 53.6 | 38.8 | 59.7 | 41.9 | 22.7 | 29.1 | 3.0 |
| GLM-4.6V-Flash | 37.0 | 35.3 | 57.0 | 37.3 | 26.2 | 26.1 | 1.8 |
| Gemma 4 31B | 48.3 | 35.1 | 55.2 | 38.2 | 26.1 | 30.2 | 2.9 |
| Qwen3-VL-8B | 41.4 | 34.9 | 53.2 | 37.5 | 23.0 | 24.9 | 1.6 |
| Qwen3.5-9B | 47.9 | 33.3 | 54.2 | 35.5 | 25.9 | 24.7 | 1.8 |
| InternVL3.5-8B | 28.4 | 30.5 | 49.3 | 28.6 | 23.8 | 22.8 | 0.6 |
| Gemma 4 12B | 37.4 | 29.6 | 37.9 | 30.5 | 23.9 | 24.3 | 1.3 |

On shared 64-frame uniform inputs, humans score 89.2%–90.8% across ID/PT/DE, beating the strongest proprietary VLM `GPT-6.1 Sol` (`E→P` 67.8%, `E→D` 59.1%) by up to 31.7 pp and leaving all 7 open-weight VLMs below 39% on `E→P` and near 25% chance on `DE`. While oracle key frames lift proprietary `E→P` to 88.0%–95.3%, Table 5 shows that after an object moves, `PT` accuracy drops by 13–34 points for 8 of 9 models and 6 of 7 open-weight models pick the old place more often than the new one (`U: all 3` peaks at 28.0% proprietary and 3.0% open-weight). Even given instance images for PT and correct place images for DE, all three linked tasks are answered jointly right for at most 38.9% of objects with proprietary models and 3.1% with open-weight models.

[arXiv:2612.01173v1](https://arxiv.org/html/2612.01173v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

RePin sharply diagnoses post-move memory staleness and cross-task spatial inconsistency in egocentric video, yet single-domain kitchen recordings, open-vs-proprietary protocol asymmetry, and pending code release bound generalizability.

- **Limitations & confounders:** Recordings are restricted to HD-EPIC kitchen routines formatted as 4-way multiple choice rather than diverse environments or open-ended answers. Proprietary models use free-form generation on 600-question stratified subsets and the DE challenge split, whereas open-weight models use zero-shot first-token logits without reasoning traces on the full benchmark, making direct cross-tier comparisons asymmetric. Furthermore, the project page does not yet expose downloadable code/dataset links, and dedicated external spatial-memory agent systems are not benchmarked beyond 16-frame CLIP/MEMO selection.
- **Remaining gap & next control:** Multi-day wearable streams across rooms, open-ended spatial grounding, and interactive re-observation policies remain unmeasured. Next controls should release the full dataset and evaluation suite, align reasoning/sampling protocols across open and proprietary models, and test explicit episodic spatial memory architectures on post-move overwrites.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.01173v1](https://arxiv.org/html/2612.01173v1) · [Project](https://vjwq.github.io/RePin)
