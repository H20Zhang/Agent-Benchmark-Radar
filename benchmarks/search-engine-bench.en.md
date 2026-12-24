# Search-Engine Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-10` · [Original source](https://arxiv.org/html/2612.16984v1)<br>
> **Claude Code + Claude Fable 5.2 (max) — Score@1 (47 tasks): 52.7%** (Only config above 50% (95% CI [46.0, 59.4], total API cost $1,154.29)); **Claude Code + DeepSeek-V4.1-Flash-1017 (max) — Score@1 (47 tasks, open-weight best): 27.6%** (Best open-weight config ($16.61 total cost; all 8 open-weight models <30%))<br>
> <sub>Table 1, macro-averaged held-out gated Score@1 (%) of 14 max-effort coding-agent configurations across all 47 Search-Engine Bench tasks (24 CPU + 23 single A100-40GB GPU). <em>Single-attempt Score@1 with confounded harness assignment (Codex for GPT vs. Claude Code for others); GLM 5.3's text-only endpoint failed 5 image tasks with HTTP 400 (scored 0).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](search-engine-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/search-engine-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-10` |
| **Core Focus** | Evaluates autonomous coding agents on building and optimizing full-stack search engines across 47 Harbor-containerized tasks (31 core search pipelines, 8 model training, 8 RAG; 24 CPU + 23 single-GPU), separating public validation development from private held-out query verification under strict latency, memory, and compliance gates. |
| **Evaluation Facets** | `Code generation and algorithms` · `Repo-scale engineering and features` · `Terminal and DevOps` · `Architecture refactoring and review` · `Code and research workspaces` · `Retrieval quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.16984v1) · [💻 Code](https://github.com/VectorSpaceLab/Search-Engine-Bench) · [🏆 Leaderboard](https://search-engine-bench.github.io/leaderboard/) · [📊 Results JSON](../data/results/search-engine-bench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/a668733fa3c39325996baf37ab3c5f2131fea636) |
| **Related Benchmarks** | [SpaghettiCodeBench](spaghetticodebench.en.md) · [Spec2Repo](spec2repo.en.md) · [AscendInfraBench](ascendinfrabench.en.md) · [NL2Repo-Pro](nl2repo-pro.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/search-engine-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/search-engine-bench-light.svg" />
  <img alt="Search-Engine Bench primary-track score comparison chart (Score@1 (%))" src="../assets/charts/search-engine-bench-light.svg" width="100%" />
</picture>

<sub>Score@1 (%) · 14 recorded entries · 14 backbone models · Best recorded: 52.7% (Claude Code / Claude Fable 5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/search-engine-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary arXiv HTML full text (arXiv:2612.16984v1 Sections 1–6 and Appendix A task catalog, covering 3-stage curation, 47-task composition and 2-stage gated verification, 14-config Table 1, 658-trial outcome breakdown Table 2, human-reference case study Table 3, and bottlenecks B1–B4) and verified the official GitHub repo and live leaderboard online. No independent reproduction.

[arXiv:2612.16984v1](https://arxiv.org/html/2612.16984v1) · [Official code & toolkit](https://github.com/VectorSpaceLab/Search-Engine-Bench) · [Official live leaderboard](https://search-engine-bench.github.io/leaderboard/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

Search-Engine Bench measures **autonomous end-to-end search-engine systems engineering by coding agents**, moving past binary unit tests and static IR scoring to require building, training, and optimizing containerized search stacks that generalize to private held-out queries under hard runtime and memory constraints.

- **Measurement object & curation:** Built on Harbor, the 47 tasks (37 from scratch, 10 from working baselines) span three search-stack stages: **Core Search Pipeline (31 tasks)** such as building a zero-dependency Rust BM25 engine over 8.84M passages, exact filtered ANN retrieval over 10M vectors within 15 ms, and 1.5M-vector search inside 512 MiB RAM; **Model Training (8 tasks)** including LoRA instruction-following embedding adaptation and offline code reranker fine-tuning; and **RAG Systems (8 tasks)** under strict action/memory budgets. Tasks cover six data modalities (text, long documents, multimodal, structured graphs/tables/formulas/molecules, source code, and raw vectors) across 24 CPU and 23 single-GPU environments, vetted via 3-reviewer screening, verifier adversarial validation, and two rounds of agent-in-the-loop pilot audits.
- **Compared to prior benchmarks:** Unlike binary test-passing SWE suites ([SWE-bench](swe-bench.en.md), [Terminal-Bench](terminal-bench.en.md), [NL2Repo-Pro](nl2repo-pro.en.md)), isolated kernel optimizers ([SWE-GPU-Bench](swe-gpu-bench.en.md)), or static retrieval suites that grade human-engineered models offline, Search-Engine Bench turns full-stack search co-design, quality-gated efficiency, and held-out generalization into executable coding-agent tasks.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Search-Engine Bench enforces a two-stage isolated execution protocol separating iterative development on public validation splits from private held-out verification, paired with artifact and trajectory compliance audits.

- **Two-stage execution & compute controls:** In Stage 1 (Development), agents iterate for 1–6 hours inside Harbor Docker containers behind a per-container egress gateway blocking general internet (21 offline tasks; 26 gateway-restricted API tasks; all 23 GPU tasks pinned to one NVIDIA A100-SXM4 40GB GPU). In Stage 2 (Verification), only the declared deliverable enters a fresh container to rebuild and run against private held-out queries under hard latency and RAM/disk quotas (median of 5 timing runs for latency tasks; mean of 3 independent judgments for LLM-judged QA tasks).
- **Gated scoring & evaluated configs:** Each task awards `Score@1_i = 1[valid] * 1[compliant] * g_i`, zeroing invalid, over-budget, or non-compliant submissions (hard-coded labels, unauthorized APIs, altered frozen weights). Overall `Score@1` is the unweighted 47-task mean (0–100), validated against five scale-invariant aggregations (Spearman ρ = 0.9604–0.9912). Fourteen max-effort configurations (6 proprietary, 8 open-weight; `Codex CLI` for GPT models and `Claude Code` for the other 10; 658 runs) report 10,000-resample bootstrap 95% CIs and paired permutation tests.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1 (arXiv:2612.16984v1, 47 containerized search-engine development and optimization tasks across 24 CPU + 23 single NVIDIA A100-SXM4 40GB GPU, 1–6h budgets, max reasoning effort, single-run Score@1): macro Score@1 (%), 95% bootstrap CI, mean steps, mean time, total tokens, and API cost across 14 coding-agent configurations.

| Configuration / Model | Harness | Score@1 (%) | 95% CI | Steps | Time (min) | Tokens (M) | Cost ($) |
|---|---|---|---|---|---|---|---|
| Claude Fable 5.2 (max) | Claude Code | 52.7 | [46.0, 59.4] | 143.8 | 152.8 | 754.1 | $1,154.29 |
| Claude Opus 5.5 (max) | Claude Code | 48.4 | [40.3, 56.5] | 110.0 | 109.8 | 912.8 | $498.74 |
| GPT-6.1 Sol (max) | Codex | 46.4 | [39.6, 53.2] | 168.0 | 103.4 | 939.0 | $250.79 |
| GPT-6 Astra (max) | Codex | 45.9 | [39.3, 52.4] | 128.9 | 103.4 | 700.9 | $1,339.08 |
| GPT-6.1 Terra (max) | Codex | 42.5 | [36.6, 48.4] | 262.9 | 92.9 | 2248.8 | $232.30 |
| DeepSeek-V4.1-Flash-1017 (max) | Claude Code | 27.6 | [20.8, 34.6] | 203.6 | 110.2 | 874.7 | $16.61 |
| Kimi K3.1 Pro (max) | Claude Code | 26.6 | [20.5, 33.2] | 183.5 | 98.5 | 786.9 | $240.61 |
| Kimi K3 (max) | Claude Code | 25.4 | [19.3, 32.0] | 116.4 | 133.0 | 435.2 | $290.18 |
| Step 5 Preview (max) | Claude Code | 19.5 | [14.0, 25.7] | 192.4 | 132.8 | 800.6 | $119.11 |
| MiMo-V2.6-Pro (max) | Claude Code | 18.6 | [13.3, 24.6] | 132.4 | 135.4 | 565.3 | $17.12 |
| GLM-5.3 (max) | Claude Code | 18.4 | [12.5, 24.8] | 140.1 | 127.0 | 580.3 | $191.41 |
| GLM-5.3-Flash (max) | Claude Code | 16.4 | [11.3, 22.2] | 160.3 | 139.4 | 663.2 | $24.80 |
| MiMo-V2.6-Flash (max) | Claude Code | 15.3 | [10.2, 20.9] | 116.5 | 152.8 | 474.1 | $6.00 |
| GPT-6 Luna (max) | Codex | 13.1 | [8.6, 18.6] | 143.0 | 86.9 | 817.2 | $13.78 |

Results split sharply into three tiers: `Claude Fable 5.2 + Claude Code` leads at **52.7% Score@1**—the sole configuration above 50%—followed by `Claude Opus 5.5` (48.4%), `GPT-6.1 Sol` (46.4%), `GPT-6 Astra` (45.9%), and `GPT-6.1 Terra` (42.5%), with the top five beating all lower configurations at p < 0.001. All eight open-weight models remain below 30%, led by `DeepSeek-V4.1-Flash-1017` (27.6% at just **$16.61** total API cost, sitting on the cost–score Pareto frontier alongside `GPT-6.1 Sol` at $250.79 vs. `GPT-6 Astra`'s $1,339.08), `Kimi K3.1 Pro` (26.6%), and `Kimi K3` (25.4%). Stage breakdowns reveal that open-weight agents nearly match proprietary peers on standardized **Model Training** (`Kimi K3` 41.9% vs. `Opus 5.5` 43.0%), yet fall far behind on **quality-gated efficiency** (`Opus 5.5` 91.9% / `Fable 5.2` 90.5% vs. `GPT-6.1 Sol` 52.7% and open-weight max 31.2%) and low-level **Embedding Vector** systems (+29.0-point tier gap). Across 658 trials (Table 2), 82.2% produce valid positive-score solutions, yet only 21.4% hit 50 points and 2.3% earn full credit; over half of 117 zero scores stem from missing quality floors (32.5%) or exceeding latency/memory caps (23.1%). Multi-judge trajectory audits confirm four persistent bottlenecks: metric misalignment (B1), quality–latency balance failure (B2), unresolved validation errors (B3, 25.5%–63.8% of runs), and overfitting small public validation splits (B4, 40.4%–66.0% of runs).

[arXiv:2612.16984v1](https://arxiv.org/html/2612.16984v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

Search-Engine Bench provides an open Harbor suite, public trajectory archive, and live leaderboard for autonomous search-system engineering, yet single-run budgeting, harness coupling, and endpoint caveats bound cross-model comparisons.

- **Limitations & confounders:** Running 658 1–6h trials costs up to $1,339 for a single top model, limiting the main table to single-attempt `Score@1` where 1–4 point within-tier margins are statistically indistinguishable. Harness choice is confounded with model family (`Codex CLI` for GPT models vs. `Claude Code` for Claude and all open-weight models). Endpoint anomalies also affect isolated cells (`GLM-5.3`'s text-only Z.ai route returned HTTP 400 on five image tasks, scored as 0; `Fable 5.2` and `Opus 5.5` fell back to `Claude Opus 5` after safety refusals on `constrained-molecular-search`). In addition, overall Score@1 averages three distinct continuous scoring regimes across 47 tasks (mitigated by five scale-invariant rank checks).
- **Remaining gap & next control:** Restricting GPU tasks to a single A100-40GB leaves distributed multi-node indexing, live index updates under concurrent traffic, and multi-replica failover unmeasured. Next controls should run matched cross-harness ablations, multi-seed replications on high-variance tasks, and distributed serving/indexing tracks.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.16984v1](https://arxiv.org/html/2612.16984v1) · [GitHub](https://github.com/VectorSpaceLab/Search-Engine-Bench) · [Leaderboard](https://search-engine-bench.github.io/leaderboard/)
