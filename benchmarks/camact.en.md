# CamAct

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-03` · [Original source](https://arxiv.org/html/2612.05205v1)<br>
> **CAMACT-CLAR · DeepSeek-V4.1-Flash — Pass Rate (%): 69.25%** (best shared-backbone system (87.32 Step Reward; +10.75 pp over Codex)); **CAMACT-CLAR · GPT-6.1-Terra — Pass Rate (%): 80.75%** (highest cross-backbone run in Table 4 (66.23M tokens))<br>
> <sub>Table 2 (400 tasks, 10 methods sharing DeepSeek-V4.1-Flash agent backbone and Qwen3.8-27B simulator/judge) and Table 4 (cross-backbone transfer). <em>Simulated apps with Qwen3.8-27B serving as both user simulator and semantic judge; Table 4 does not rerun all 10 baselines across backbones.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](camact.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-memory) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/camact.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Agent Memory · 🔭 Frontier · `2026-12-03` |
| **Core Focus** | Evaluates whether personal agents can retrieve visual memories from photo albums (20 users, 15,606 photos) to execute 400 verifiable application tasks across communication, organization, and planning under single-turn, history-dependent, and multi-turn settings. |
| **Evaluation Facets** | `Multimodal memory` · `Memory-driven action` · `User state and personalization` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.05205v1) · [💻 Code](https://github.com/Hhankyangg/camact) · [📦 Data](https://huggingface.co/datasets/Ryanjxy/CamAct-Benchmark) · [🌐 Project](https://hhankyangg.github.io/camact-page/) · [📊 Results JSON](../data/results/camact.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/2ea898338036ae33f571b22b406193a04814a3c8) |
| **Related Benchmarks** | [R²-MobileMemory](r2-mobilememory.en.md) · [AstroMemBench](astromembench.en.md) · [MemoryArena](memoryarena.en.md) · [RoboLiveMem](robolivemem.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/camact-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/camact-light.svg" />
  <img alt="CamAct primary-track score comparison chart (Pass Rate (%))" src="../assets/charts/camact-light.svg" width="100%" />
</picture>

<sub>Pass Rate (%) · 24 recorded entries · 3 backbone models · Best recorded: 69.25% (CAMACT-CLAR / DeepSeek-V4.1-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/camact.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections of the primary paper covering benchmark construction, the 2,424-check rubric evaluator, CAMACT-CLAR harness design, and main/ablation/cross-model results (Tables 1–4), and verified the public GitHub repo, HuggingFace dataset, and project page are accessible online. No experiment reproduction.

[arXiv:2612.05205v1](https://arxiv.org/html/2612.05205v1) · [Official code](https://github.com/Hhankyangg/camact) · [Official dataset](https://huggingface.co/datasets/Ryanjxy/CamAct-Benchmark) · [Project page](https://hhankyangg.github.io/camact-page/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

CamAct measures **translating personal visual memories into verifiable application actions**, testing whether an agent can locate target photos across a user's personal album, adapt to changing requirements across turns, and verify external tool side effects.

- **Measurement object & construction:** Spanning 20 users and 15,606 personal photos (plus 20 profile images and 254 supplementary assets), CamAct constructs 400 human-reviewed end-to-end tasks (20 per user) organized into 3 application groups and 9 categories: Share & communicate (173 tasks: direct sharing, contextual reply, photo publishing, cross-event storytelling), Curate & organize (97 tasks: album organization, experience archiving), and Plan & coordinate (130 tasks: preparation, scheduling, service planning). Tasks split evenly across 134 Single-Turn, 133 History-Dependent, and 133 Multi-Turn settings, scored over 2,424 rubric checks inspecting both interaction traces and final application state.
- **Compared to prior benchmarks:** Unlike multimodal memory QA suites such as [Mem-Gallery](mem-gallery.en.md) and [OmniMemBench](omnimembench.en.md) or text-centric action-memory benchmarks like [Mem2ActBench](mem2actbench.en.md), CamAct couples visual album retrieval, preference revision tracking, and post-write application receipt verification into a single executable loop, reporting both partial-credit Step Reward (/100) and strict all-checks Pass Rate (%).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The benchmark compares retrieval pipelines, external memory layers, and general-purpose agent harnesses under identical application tools and execution budgets, supplemented by cross-backbone generalization runs.

- **Evaluation protocol & controls:** Main Table 2 evaluates 10 systems spanning RAG (Self-RAG, HippoRAG2), memory layers (LightMem, Mem0), and agent harnesses (Claude Code, Codex, Deepseek Hermes, OpenClaw, CamRoll, and the authors' `CAMACT-CLAR`). All Table 2 runs standardize on `DeepSeek-V4.1-Flash` as the agent backbone (`text-embedding-3-small` for vector retrieval), capped at 50 steps, 10 simulator replies, 30 minutes, and 2,048 output tokens per request. Deterministic code grades tool traces, recipients, exact photo filenames, and final records, while open-weight `Qwen3.8-27B` (temperature 0) serves as both interactive user simulator and semantic rubric judge.
- **Ablation & cross-backbone boundary:** Table 3 isolates online receipt feedback (`CAMACT-CLAR` drops from 69.25% to 63.00% without feedback while token usage rises from 167.70M to 210.30M). Table 4 verifies cross-backbone transfer on `Claude-5-Sonnet` (`CAMACT-CLAR` 70.25% vs. Claude Code 41.50%) and `GPT-6.1-Terra` (`CAMACT-CLAR` 80.75% vs. Codex 67.50%), exposing sharp token-efficiency gaps alongside pass rates.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Full CamAct 400 personal photo-album action tasks (20 users, 15,606 photos; 134 Single-Turn, 133 History-Dependent, 133 Multi-Turn); all methods share DeepSeek-V4.1-Flash as agent backbone, Qwen3.8-27B (temperature 0) as user simulator and semantic judge, and a 50-step / 10-reply / 30-minute budget.

| Method | Pass Rate (%) | Step Reward (/100) | Single-Turn (%) | History-Dependent (%) | Multi-Turn (%) | Tokens (M) |
|---|---|---|---|---|---|---|
| CAMACT-CLAR | 69.25 | 87.32 | 58.96 | 74.44 | 74.44 | 167.70 |
| Codex | 58.50 | 68.43 | 53.73 | 57.89 | 63.91 | 494.23 |
| CamRoll | 52.25 | 78.53 | 57.46 | 56.39 | 42.86 | 175.32 |
| Mem0 | 48.75 | 64.76 | 63.43 | 43.61 | 39.10 | 47.17 |
| LightMem | 46.75 | 61.19 | 57.46 | 46.61 | 36.10 | 45.83 |
| OpenClaw | 42.50 | 56.24 | 33.58 | 42.86 | 51.13 | 673.73 |
| HippoRAG2 | 40.25 | 58.92 | 49.25 | 42.86 | 28.57 | 38.15 |
| Deepseek Hermes | 34.50 | 41.64 | 32.84 | 32.33 | 38.35 | 439.51 |
| Claude Code | 32.50 | 47.03 | 32.09 | 32.33 | 33.08 | 343.63 |
| Self-RAG | 27.75 | 39.88 | 30.60 | 26.32 | 26.32 | 64.37 |

With `DeepSeek-V4.1-Flash` fixed across all 10 methods, `CAMACT-CLAR` reaches 69.25% Pass Rate (277/400 tasks) and 87.32 Step Reward, beating the strongest general harness `Codex` by +10.75 pp (58.50%) while cutting cumulative tokens by 66.1% (167.70M vs. 494.23M). Interaction breakdowns expose an architectural split: memory layer `Mem0` actually leads Single-Turn Pass Rate (63.43% vs. 58.96%) at far lower token cost (47.17M), yet collapses on History-Dependent (43.61%) and Multi-Turn (39.10%) tasks where `CAMACT-CLAR` holds 74.44% on both. In Table 4, pairing `CAMACT-CLAR` with `GPT-6.1-Terra` reaches 80.75% Pass Rate (91.04 Step Reward, 66.23M tokens).

[arXiv:2612.05205v1](https://arxiv.org/html/2612.05205v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

CamAct moves personal visual memory evaluation from passive QA into verifiable application execution, yet simulated app environments, shared simulator-judge weighting, and co-designed harness baselines bound external validity.

- **Limitations & confounders:** Execution takes place in simulated apps with a single open-weight model (`Qwen3.8-27B`) serving as both user simulator and semantic judge, creating potential simulator–judge coupling bias. Benchmark tasks were partially drafted with `GPT-6.1-Sol` prior to human review, and the strongest baseline (`CAMACT-CLAR`) is co-designed by the benchmark authors; cross-backbone Table 4 only compares `CAMACT-CLAR` against `Claude Code` and `Codex` rather than rerunning all 10 systems across model families. Static albums also omit ongoing photo ingestion, accidental deletion recovery, and privacy access controls.
- **Remaining gap & next control:** Tasks run independently rather than accumulating cross-task persistent user memory over weeks of evolving albums and multi-user permissions. Next controls should decouple user-simulator and semantic-judge families, evaluate all memory layers across frontier backbones, and test cross-task incremental album drift and irreversible-action undo policies.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.05205v1](https://arxiv.org/html/2612.05205v1) · [GitHub](https://github.com/Hhankyangg/camact) · [Dataset](https://huggingface.co/datasets/Ryanjxy/CamAct-Benchmark) · [Project](https://hhankyangg.github.io/camact-page/)
