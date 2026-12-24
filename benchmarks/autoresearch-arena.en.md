# AutoResearch Arena

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-07` · [Original source](https://arxiv.org/html/2612.10395v1)<br>
> **ARIS (4-backbone pool) — Normalized Best b_T (0–1): 0.450** (100% availability (20/20); leads MountainCar at 93.68 (DeepSeek-V4)); **DrClaw (4-backbone pool) — Normalized Best b_T (0–1): 0.418** (best ECC 0.725 / SC 0.825, TDC AUROC 0.8493, and PsyDef F1 0.2282)<br>
> <sub>Tables 5, 6, A4–A6: 7 native research frameworks × 5 tasks × 4 backbones (140 conditions, 125 valid) across normalized trajectory peak, availability, and 6D process profiles. <em>Compute budgets and retries are unmatched across frameworks, and 6D process scores use a single LLM judge without human ground truth (dual-judge κ=0.355–0.694).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](autoresearch-arena.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/autoresearch-arena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-07` |
| **Core Focus** | Evidence-linked benchmark for autonomous ML and computational research agents across 5 tasks (4 from-scratch, 1 PPO starter), 7 native-workflow frameworks, and 4 backbones (140 conditions, 125 valid), pairing task scores with trajectories, 6D process audits, and reliability checks. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `ML engineering` · `Code and research workspaces` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.10395v1) · [💻 Code](https://github.com/agentos-openlab/researchclaweval-arena) · [🏆 Leaderboard](https://agentos-openlab.github.io/autoresearch-arena/) · [📊 Results JSON](../data/results/autoresearch-arena.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/18bc2bd596ae0c5c8947b1c218d547868668fc61) |
| **Related Benchmarks** | [RSI-Exam 1.0](rsi-exam.en.md) · [DA-Code](da-code.en.md) · [DeltaScience](deltascience.en.md) · [RSI4S-Bench](rsi4s-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/autoresearch-arena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/autoresearch-arena-light.svg" />
  <img alt="AutoResearch Arena primary-track score comparison chart (Normalized Best b_T (0–1))" src="../assets/charts/autoresearch-arena-light.svg" width="100%" />
</picture>

<sub>Normalized Best b_T (0–1) · 29 recorded entries · 3 backbone models · Best recorded: 0.45 (ARIS) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/autoresearch-arena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 7 sections and Appendices A.1–A.5 of the primary paper (covering Table 1 benchmark comparison, Table 2 six-dimensional process rubric and evidence roles, Table 3 five computational research task contracts, Table 4 seven framework architectures, Tables 5–6 availability and per-task outcomes across 140 conditions, Tables 7–8 dual-judge reliability and trajectory recording-sensitivity audits, and Appendix Tables A1–A7 shared-subset process profiles, normalized trajectory metrics, and wall-clock runtimes), and verified the official GitHub repository, leaderboard Markdown, and interactive website online. No independent experiment reproduction.

[arXiv:2612.10395v1](https://arxiv.org/html/2612.10395v1) · [Official code & archive](https://github.com/agentos-openlab/researchclaweval-arena) · [Interactive leaderboard](https://agentos-openlab.github.io/autoresearch-arena/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

AutoResearch Arena measures **evidence-linked computational research execution across heterogeneous autonomous research-agent frameworks**, preserving each framework's native recursive mechanisms (tree search, persistent memory, reusable skills, research wikis) via shared task contracts and adapters rather than forcing systems into a uniform benchmark-controlled loop.

- **Predominantly baseline-free suite & four source-linked evidence roles:** The benchmark spans **five computational/ML research tasks** (Table 3)—four initialized completely from scratch without starter code (`ARC-WBE-2026` neural weight white-box activation estimation, lower is better; `BabyLM-10M` Strict-Small language modeling validation perplexity, lower is better; `PsyDefDetect` dialogue defense-mechanism 8-class Macro-F1; `TDC-ADMET-Tox` hidden-label molecular toxicity mean AUROC) and one with a frozen MLGym PPO starter (`MountainCar-Continuous` mean reward). Native-entry adapters map each system's outputs into four inspectable, path-referenced roles (`plan`, `experiment trace`, `final report`, `execution logs`), powering a six-dimensional process rubric (Table 2: Plan Quality `PQ`, Plan–Execution Alignment `PEA`, Execution Robustness `ER`, Observation Use `OU`, Evidence–Conclusion Closure `ECC`, and State Consistency `SC`).
- **Compared to prior benchmarks:** Unlike baseline-conditioned engineering suites such as [MLAgentBench](mlagentbench.en.md), [MLE-bench](mle-bench.en.md), [DeltaML-Bench](deltaml-bench.en.md), and [RSI-Exam 1.0](rsi-exam.en.md) that focus on endpoint scores over starter repositories, AutoResearch Arena prioritizes from-scratch implementations, tracks valid result availability explicitly, links claims to source artifacts, and embeds built-in recording-sensitivity and cross-judge reliability audits.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

AutoResearch Arena evaluates seven frameworks across four backbones (140 conditions) using multi-view reporting and explicit reliability audits.

- **140-condition design & multi-view metrics:** Seven frameworks (`AI-Researcher`, `AI-Scientist-v2`, `ARIS`, `AutoResearchClaw`, `DeepScientist`, `DrClaw`, `EvoScientist`; plus post-snapshot `VeriLoop` on the live repo leaderboard) are paired with `GPT-6-Luna`, `GPT-5.6-Luna`, `DeepSeek-V4`, and `Kimi-K2.6`. Runs execute end to end without matched compute caps or retry limits; raw task scores are kept per task rather than collapsed (Table 6; BabyLM separated by validation protocol), accompanied by Result Availability (Table 5), anchor-normalized trajectory summaries `b_0 / b_T / AUP / UR` on `[0, 1]` (Table A5), archived `DeepSeek-V4.1-Flash` six-dimension profiles over 10 shared task–model conditions (Table A4), and wall-clock runtimes (Table A6).
- **Measurement reliability audits:** A matched-input dual-judge study (`deepseek-v4-flash` vs. `gpt-6-luna`, 722 paired ratings across 137 conditions, Table 7) yields exact agreement 0.515–0.634 and quadratic weighted `Cohen's κ = 0.355–0.694` (highest on PEA `0.694`, lowest on ER `0.355`). A trajectory recording audit over 61 multi-point traces (Table 8) shows duplicating logged points changes `UR` on 32/61 trajectories by up to `0.667`, establishing that `AUP`/`UR` reflect native logging cadence rather than compute-normalized efficiency.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Summary of Tables 5, A4, A5, and A6: 7 heterogeneous autonomous research frameworks × 5 tasks (4 from-scratch baseline-free + 1 MountainCar PPO starter code) × 4 backbones (GPT-6-Luna, GPT-5.6-Luna, DeepSeek-V4, Kimi-K2.6) totaling 140 conditions (125 valid outcomes); Availability divides by 20 conditions/framework, normalized best performance b_T (0–1 over fixed poor/good task anchors), AUP, and UR average over each framework's eligible trajectories (varying subsets), ECC and SC report archived DeepSeek-V4.1-Flash single-judge means over the shared 10-condition subset, and Median Runtime reports active wall-clock seconds.

| Framework | Availability (%) | Norm. Best b_T (0–1) | AUP | UR | ECC (10-cond.) | SC (10-cond.) | Median Runtime (s) |
|---|---|---|---|---|---|---|---|
| ARIS | 100.0 | 0.450 | 0.321 | 0.436 | 0.700 | 0.575 | 888.1 |
| DrClaw | 95.0 | 0.418 | 0.255 | 0.361 | 0.725 | 0.825 | 540.4 |
| DeepScientist | 95.0 | 0.410 | 0.302 | 0.396 | 0.625 | 0.500 | 2631.8 |
| EvoScientist | 90.0 | 0.377 | 0.307 | 0.463 | 0.650 | 0.675 | 1008.4 |
| AutoResearchClaw | 90.0 | 0.367 | 0.198 | 0.229 | 0.500 | 0.125 | 9743.3 |
| AI-Scientist-v2 | 80.0 | 0.362 | 0.625 | 0.433 | 0.525 | 0.375 | 4706.6 |
| AI-Researcher | 75.0 | 0.272 | 0.071 | 0.000 | 0.575 | 0.450 | 3827.0 |

Three empirical findings stand out. First, **no single framework dominates across tasks and models**: across 125 valid outcomes out of 140 conditions (89.3%), `ARIS` achieves 100% availability and the top mean normalized peak `b_T` (**0.450**, leading MountainCar at 93.68 and ARC at `8.55e-07` with DeepSeek-V4), whereas `DrClaw` leads PsyDefDetect (**0.2282** with Kimi-K2.6) and TDC-ADMET-Tox (**0.8493** with DeepSeek-V4; post-snapshot `VeriLoop` hits 0.8644 with GPT-6-Luna) while posting the highest `ECC` (0.725), `SC` (0.825), and fastest median runtime (540.4 s). Second, **longer runs do not yield stronger rigor**: `AutoResearchClaw` runs ~10× longer at the median (9,743.3 s) than ARIS or EvoScientist yet scores lowest on `ER` (0.175) and `SC` (0.125). Third, **competitive scores mask closure breakdowns**: Appendix A.4's source-linked audit of an ARIS/GPT-5.6-Luna ARC run (score 0.0909) uncovers a label-free prediction mean misreported as error (OU), a sensitivity claim made despite near-zero `1.83e-19` Gaussian variance (ECC), and an un-retested final estimator edit (SC).

[arXiv:2612.10395v1](https://arxiv.org/html/2612.10395v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

AutoResearch Arena pioneers source-linked workflow evaluation and self-auditing measurement discipline for research agents, yet unmatched compute budgets, LLM-only process labels, and a five-task footprint limit causal rankings.

- **Limitations & confounders:** Because frameworks run natively without standardized compute budgets, retry limits, or environment pins, cross-framework differences represent observational associations rather than matched-budget rankings. Trajectory aggregates (`b_T`, `AUP`, `UR`) average over framework-specific eligible condition sets and depend strongly on native logging granularity (Table 8). Six-dimensional process scores come from a single archived LLM judge (`DeepSeek-V4.1-Flash`) without human-expert ground truth (dual-judge agreement `κ=0.355–0.694` with stricter ER eligibility). On `BabyLM-10M`, heterogeneous validation setups prevent joint perplexity ranking across frameworks.
- **Remaining gap & next control:** The suite includes only five ML/computational tasks (omitting multi-source empirical data science, wet-lab interfaces, and Claude/Gemini backbone families) and lacks explicit API/GPU cost accounting. Next controls should enforce upfront budget/retry logging, calibrate six-dimensional rubrics against human-expert annotations, and standardize host-side evaluators on BabyLM.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.10395v1](https://arxiv.org/html/2612.10395v1) · [GitHub](https://github.com/agentos-openlab/researchclaweval-arena) · [Leaderboard](https://agentos-openlab.github.io/autoresearch-arena/)
