# RSI4S-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-07` · [Original source](https://arxiv.org/html/2612.10785v1)<br>
> **RSI4S L4 / Gemini-4-Argon — L4 Pairwise Win Share (%): 85.0%** (leads L3 (86.3%) & L4 (85.0%), but improves only 1/6 L5 transfers (65.3%)); **RSI4S L4 / Qwen4-Max — L4 Pairwise Win Share (%): 68.4%** (runner-up at L3 (70.3%) & L4 (68.4%), leads L5 (86.2%) & medicine (87.0%))<br>
> <sub>Table 2: Cohort-relative pairwise win shares (%) across 48 scientific projects for 7 LLMs at L3, L4, and L5. <em>Cohort-relative win share excludes GPT-6/Claude-5 baselines, and L4 Meta self-modification yields no net gain over L3 (47W/6T/38L).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](rsi4s-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/rsi4s-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-07` |
| **Core Focus** | Evaluates three levels of recursive self-improvement across 48 scientific research projects in 5 domains—fixed-Meta program optimization (L3), self-modifying Meta Agent (L4), and cross-task transfer (L5)—showing L4 yields no net gain over L3 and L5 improves only 22/42 transfers. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `ML engineering` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.10785v1) · [💻 Code](https://github.com/PKU-YuanGroup/RSI4S) · [📊 Results JSON](../data/results/rsi4s-bench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/172ae481d1eec0da026e8c26045940062fc4606a) |
| **Related Benchmarks** | [DA-Code](da-code.en.md) · [AutoResearch Arena](autoresearch-arena.en.md) · [DeltaScience](deltascience.en.md) · [RSI-Exam 1.0](rsi-exam.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/rsi4s-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/rsi4s-bench-light.svg" />
  <img alt="RSI4S-Bench primary-track score comparison chart (L4 Pairwise Win Share)" src="../assets/charts/rsi4s-bench-light.svg" width="100%" />
</picture>

<sub>L4 Pairwise Win Share (%) · 21 recorded entries · 4 backbone models · Best recorded: 85% (RSI4S L4 (Self-Modifying Meta) / Gemini 4 Argon) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/rsi4s-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 7 sections and appendices of the primary paper (covering Table 1 modification-target taxonomy, Table 2 seven-model L3/L4/L5 win shares across five domains, Table 3 transfer-chain deltas, Table 4 supplementary geometric/synthetic/thermodynamic checks, Table 5 full 48-project catalog, Table 6 Meta self-modification telemetry, and limitations) and verified the official GitHub repository is online. No independent experiment reproduction.

[arXiv:2612.10785v1](https://arxiv.org/html/2612.10785v1) · [Official code](https://github.com/PKU-YuanGroup/RSI4S)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

RSI4S-Bench (Peking University Shenzhen Graduate School and Peng Cheng Laboratory) measures **three-level recursive self-improvement in scientific research**, separating the ability to perform scientific research well from the ability to improve how one performs research and transfer that evolved agent to new projects.

- **Measurement object & three RSI levels:** Spanning **48 scientific research projects** across five domains (life sciences, chemistry, materials science, environment & energy, and medicine & public health; covering prediction, reconstruction, design/generation, and interactive experimentation), each project starts from limited labeled data and gives agents a shared budget to actively query additional labels/simulations and revise research code. A Meta Agent serves as the improver across three levels: **L3** optimizes the research program under a fixed Meta Agent; **L4** allows the Meta Agent to modify itself; and **L5** transfers evolved agents along two multi-step protein and molecule research chains (6 downstream comparisons).
- **Compared to prior benchmarks:** Relative to fixed-improver scientific and ML suites such as [MLE-bench](mle-bench.en.md), [DeltaScience](deltascience.en.md), [RecurSciBench](recurscibench.en.md), [AI4AI-Bench](ai4ai-bench.en.md), and [RSI-Exam 1.0](rsi-exam.en.md), RSI4S-Bench jointly tests adaptive evidence acquisition, method revision, self-modifying Meta Agents (L4), and cross-project transfer (L5), audited alongside supplementary scientific checks such as PoseBusters geometry, SCScore synthetic complexity, and RNA thermodynamics (Table 4).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

RSI4S-Bench evaluates 7 proprietary and open-weight LLMs under a shared 4-hour per-project budget using cross-project pairwise win shares and tracks Meta self-modification telemetry across 240 L4 runs.

- **Evaluation protocol & aggregation:** The panel spans three proprietary models (`Gemini-4-Argon`, `Qwen4-Max`, `Hunyuan-4`) and four open-weight models (`Kimi-K3.1-Pro`, `Deepseek-4.1-Flash`, `Qwen-3.8-Flash`, `GLM-5.3-Flash`). Because native metrics vary across the 48 scientific projects (AUROC, MCC, Vina kcal/mol, RMSE, F1), Table 2 summarizes overall performance via same-level **Pairwise Win Share (%)** against the other six models across all 48 projects, while Table 3 reports native-unit deltas (`L5 - L4`) along the two transfer chains.
- **Self-modification attribution:** Table 6 logs whether the Meta Agent actually edited itself in 240 L4 runs across five models (91/240 = 37.9% edited), comparing project-level L4 vs. L3 win/tie/loss separately for edited vs. unedited runs.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Pairwise win shares (%) of 7 evaluated LLMs across all 48 RSI4S-Bench scientific projects (5 domains, shared 4-hour budget) at L3 (fixed Meta), L4 (self-modifying Meta), L5 (two transfer chains), and L3/L4 pooled domain columns; win shares are relative across the 7-model cohort rather than absolute saturation.

| Model | L3 (%) | L4 (%) | L5 (%) | Life Sci. | Chemistry | Materials | Env. & Energy | Med. & PH |
|---|---|---|---|---|---|---|---|---|
| Gemini-4-Argon | 86.3 | 85.0 | 65.3 | 93.2 | 79.0 | 86.9 | 85.7 | 79.6 |
| Qwen4-Max | 70.3 | 68.4 | 86.2 | 63.3 | 61.5 | 76.3 | 67.9 | 87.0 |
| Kimi-K3.1-Pro | 50.5 | 52.5 | 51.7 | 51.6 | 57.0 | 53.8 | 38.1 | 53.7 |
| Deepseek-4.1-Flash | 52.1 | 49.6 | 51.4 | 49.7 | 49.2 | 58.8 | 57.1 | 45.4 |
| Qwen-3.8-Flash | 38.4 | 36.4 | 39.1 | 34.4 | 38.0 | 40.3 | 42.9 | 36.1 |
| GLM-5.3-Flash | 31.9 | 36.9 | 25.7 | 33.9 | 33.1 | 24.0 | 46.4 | 33.3 |
| Hunyuan-4 | 20.5 | 21.4 | 30.6 | 24.0 | 32.2 | 10.0 | 11.9 | 14.8 |

The results reveal a stark dissociation between scientific execution and recursive self-improvement: proprietary models lead strongly at L3/L4, with `Gemini-4-Argon` achieving **86.3%** (L3) and **85.0%** (L4) win shares and leading four of five domains (93.2% in life sciences) via staged label acquisition and new scientific representations, while `Qwen4-Max` ranks second at L3/L4 (70.3%/68.4%) and leads both medicine (87.0%) and L5 transfer (**86.2%**). Open-weight leaders `Kimi-K3.1-Pro` (52.5% L4) and `Deepseek-4.1-Flash` (52.1% L3 / 49.6% L4) trail well behind. Crucially, **no model reliably improves how it conducts research**: Table 6 telemetry shows wide variation in L4 self-modification rates (`Qwen4-Max` 79.2% vs. `Gemini-4-Argon` 2.1%), yet edited runs yield only 47 wins / 6 ties / 38 losses vs. L3 (indistinguishable from 72/14/63 for unedited runs), mostly appending prompt rules rather than restructuring algorithms. On L5 transfer (Table 3), evolved agents improve only 22 of 42 downstream comparisons overall and just 1 of 6 for `Gemini-4-Argon` (-23.13 pp on DRD2/QED).

[arXiv:2612.10785v1](https://arxiv.org/html/2612.10785v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

RSI4S-Bench cleanly separates scientific execution (L3), Meta self-modification (L4), and transfer (L5) across 48 projects, yet relative win-share scoring, single-run budgets, and cohort gaps bound generalization.

- **Limitations & confounders:** Headline Pairwise Win Share is cohort-relative across the 7 models (adding stronger models rescales existing scores, and an 85% win share does not imply absolute task saturation). The evaluated cohort omits OpenAI (GPT-6) and Anthropic (Claude 5) frontier baselines. Most configurations run only once under a 4-hour budget without multi-seed variance estimates, and 46 of 48 tasks are offline computational projects derived from published Nature/Science datasets (only 2 use interactive experimental simulators), leaving possible prior-knowledge overlap.
- **Remaining gap & next control:** L5 transfer spans only two short within-domain chains (6 downstream steps total) rather than long cross-domain research trajectories or wet-lab integration. Next controls should add absolute reference-anchored metrics alongside win shares, benchmark GPT-6/Claude-5 families with repeated runs, and test longer cross-domain transfer chains.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.10785v1](https://arxiv.org/html/2612.10785v1) · [GitHub](https://github.com/PKU-YuanGroup/RSI4S)
