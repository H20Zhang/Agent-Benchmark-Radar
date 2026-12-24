# SpaghettiCodeBench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-13` · [Original source](https://arxiv.org/html/2612.25624v1)<br>
> **Codex 0.172.0 · Hy4-Flash — Future Pass@20 (150 tasks): 74.7%** (Highest Future Pass@20 (30/30 Round41, 1.235× Token Tax, 1.787 Structural Burden)); **Codex 0.172.0 · GPT-6.2-Sol — Token Tax & Future Pass@20: 1.089× / 72.0%** (Lowest Token Tax and Structural Burden (1.216), second on Future Pass@20)<br>
> <sub>Table 2, Future Pass@20 and paired Token Tax of 10 builders after 41-round from-zero construction evaluated by a fixed two-maintainer panel on 150 held-out future tasks (20-turn cap, Codex 0.172.0; ref41 control 93.3% / 1.000×). <em>All 30 projects are compact stdlib repos evaluated single-sample in Codex, and both fixed maintainers also appear among the 10 builders.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](spaghetticodebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/spaghetticodebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-13` |
| **Core Focus** | Two-stage maintainability benchmark decoupling 41-round from-zero repository construction (30 families across Python, C, Go, Bash; 1,230 build rounds) from independent third-party maintenance on 150 held-out future tasks under a 20-turn cap; across 10 builders, Future Pass@20 spans 50.3%–74.7% (vs 93.3% ref41) at 1.09×–1.95× Token Tax. |
| **Evaluation Facets** | `Code generation and algorithms` · `Repo-scale engineering and features` · `Multi-language engineering` · `Architecture refactoring and review` · `Code and research workspaces` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.25624v1) · [💻 Code](https://github.com/COOLPKU/SpaghettiCodeBench) · [📊 Results JSON](../data/results/spaghetticodebench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/d2c84fc5cdc937760e105dfff74bc83ea148fca6) |
| **Related Benchmarks** | [Spec2Repo](spec2repo.en.md) · [NL2Repo-Pro](nl2repo-pro.en.md) · [E2E-SWE](e2e-swe.en.md) · [Search-Engine Bench](search-engine-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/spaghetticodebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/spaghetticodebench-light.svg" />
  <img alt="SpaghettiCodeBench primary-track score comparison chart (Future Pass@20 (%))" src="../assets/charts/spaghetticodebench-light.svg" width="100%" />
</picture>

<sub>Future Pass@20 (%) · 20 recorded entries · 10 backbone models · Best recorded: 74.7% (Codex 0.172.0 Builder / HY4 Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/spaghetticodebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary paper HTML full text (arXiv:2612.25624v1 Sections 1–6, Limitations, and Appendices, covering the 30-family corpus Tables 1 & 8, 10-builder main results Table 2, 1,046-failure attribution Table 3, periodic refactoring ablation Table 4, and benchmark taxonomy Table 5), and verified the official GitHub repository online. No independent reproduction.

[arXiv:2612.25624v1](https://arxiv.org/html/2612.25624v1) · [Official code & benchmark](https://github.com/COOLPKU/SpaghettiCodeBench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

SpaghettiCodeBench measures **downstream repository maintainability of agent-built codebases beyond immediate task completion**, operationalizing ISO/IEC 25010 analyzability and modifiability into two concrete downstream outcomes: whether independent maintainers can complete future tasks under a fixed turn budget (`Future Pass@20`), and how much extra token cost they pay compared with a clean reference implementation (`Token Tax`).

- **Two-stage decoupled design & 41-round cumulative build:** To disentangle codebase structural quality from maintainer skill, each project family runs in two strictly separated stages. **Stage 1 (from-zero construction):** a builder starts from an empty workspace `R_0` and implements **41 cumulative rounds** (Round 1 baseline + 40 incremental extensions) in fresh per-round contexts guided only by cumulative instructions and public prefix tests—forcing the repository itself to serve as the sole cross-round memory (with up to 3 bounded repair rounds if Round 41 fails final acceptance). **Stage 2 (independent maintenance):** the frozen built repository and a clean reference `ref41` are handed to a **fixed panel of independent maintainers** in fresh sessions under a strict **20-turn cap** across 5 held-out cross-cutting future tasks graded by hidden tests. The suite spans **30 task families** (26 Python projects plus 4 C/Go/Bash projects drawn from EvoCode-Bench and 20 open-source GitHub repositories including Alembic, Tornado, Starlette, Flask, InfluxDB, and DVC), totaling **1,230 build rounds** and **150 future maintenance tasks**.
- **Compared to prior benchmarks:** Unlike single-issue patch suites such as [SWE-bench](swe-bench.en.md) and [SWE-bench Pro](swe-bench-pro.en.md), single-shot greenfield builds like [Commit0](commit0.en.md) and [NL2Repo-Pro](nl2repo-pro.en.md), or single-agent iterative suites such as [SWE-Refactor-Bench](swe-refactor-bench.en.md) and [RepoClean](repoclean.en.md), SpaghettiCodeBench decouples multi-round from-zero construction from independent third-party maintenance against paired `ref41` controls under an explicit interaction-cost budget.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

SpaghettiCodeBench standardizes the harness, fixes a cross-provider two-maintainer evaluation panel, and pairs every candidate trial against a clean `ref41` control so architectural debt translates directly into measurable downstream pass-rate losses and token overhead.

- **Controlled evaluation protocol:** All **10 builder models** (`Hy4-Flash`, `GPT-6.2-Sol`, `MiniMax-M4`, `DeepSeek-V4.1-Flash-1017`, `ERNIE-5.5-Flash-Preview`, `Step-5`, `GLM-5.3-Flash`, `MiMo-V2.6-Flash`, `Xing4.1-Preview`, `Qwen3.8-Flash`) execute Stage 1 construction, repair, and Stage 2 maintenance inside the same **Codex 0.172.0** harness. Stage 2 uses a fixed panel of two independent maintainers (`DeepSeek-V4.1-Flash-1017` and `GLM-5.3-Flash`) on all 150 future tasks (**3,000 candidate maintenance trials**; the 10 unexecuted trials from the sole repository failing bounded repair remain in the denominator as failures).
- **Primary & diagnostic metrics:** Primary metrics are **Future Pass@20** (maintenance pass rate within 20 turns, higher is better) and **Token Tax** (ratio of total input+output tokens to `ref41` on paired successful edits, lower is better). Diagnostics track pre-repair **Round41 Pass**, pre-repair **Structural Burden** (complexity and duplication relative to `ref41`), and paired **Turn Tax**.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (arXiv:2612.25624v1, 30 task families, 1,230 cumulative build rounds, and 150 held-out future maintenance tasks × 2 fixed independent maintainers totaling 3,000 candidate maintenance trials in Codex 0.172.0 under a 20-turn cap): primary metrics (Future Pass@20 and Token Tax) and diagnostic metrics (Round41 Pass, Structural Burden, Turn Tax) across 10 builder models and the shared clean reference ref41.

| Builder | Future Pass@20 (%) | Token Tax (×) | Round41 Pass | Structural Burden | Turn Tax (×) |
|---|---|---|---|---|---|
| ref41 (shared) | 93.3% | 1.000× | n/a | 1.000 | 1.000× |
| Hy4-Flash | 74.7% | 1.235× | 30/30 | 1.787 | 1.083× |
| GPT-6.2-Sol | 72.0% | 1.089× | 30/30 | 1.216 | 1.000× |
| MiniMax-M4 | 69.3% | 1.393× | 23/30 | 2.303 | 1.125× |
| DeepSeek-V4.1-Flash-1017 | 69.0% | 1.151× | 29/30 | 1.711 | 1.000× |
| ERNIE-5.5-Flash-Preview | 67.3% | 1.149× | 29/30 | 1.589 | 1.054× |
| Step-5 | 66.0% | 1.092× | 23/30 | 1.460 | 1.000× |
| GLM-5.3-Flash | 62.0% | 1.132× | 28/30 | 1.515 | 1.000× |
| MiMo-V2.6-Flash | 60.0% | 1.220× | 30/30 | 2.171 | 1.111× |
| Xing4.1-Preview | 57.3% | 1.218× | 28/30 | 1.755 | 1.072× |
| Qwen3.8-Flash | 50.3% | 1.950× | 27/30 | 2.800 | 1.333× |

Every builder's codebases trail `ref41` (**93.3%**) sharply on downstream maintainability: `Future Pass@20` spans only **50.3% (`Qwen3.8-Flash`) to 74.7% (`Hy4-Flash`)**, while paired successful edits incur **1.089× (`GPT-6.2-Sol`) to 1.950× (`Qwen3.8-Flash`)** `Token Tax`—with 99.0% of excess tokens driven by bloated input context reads. Crucially, **Stage 1 test completion fails to predict maintainability**: `MiMo-V2.6-Flash` scores `30/30` on Round41 Pass alongside `Hy4-Flash` and `GPT-6.2-Sol` yet drops to **60.0%** `Future Pass@20`, trailing `MiniMax-M4` (69.3%, only 23/30 pre-repair); `Future Pass@20` and `Token Tax` correlate only weakly across builders (Spearman ρ=-0.21). Failure attribution across 1,046 executed failures (Table 3) traces **82.1% (859/1,046)** to contract violations and 8.7% to regressions versus just 0.5% pure budget exhaustion. Periodic Stage 1 refactoring on `Qwen3.8-Flash` (Table 4) reduces `Structural Burden` (2.80 → 1.97) and lifts `Future Pass@20` (50.3% → 59.3%), yet leaves `Token Tax` nearly unchanged (1.95× → 1.92×) and remains far below `ref41`.

[arXiv:2612.25624v1](https://arxiv.org/html/2612.25624v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

SpaghettiCodeBench turns agent-generated technical debt into a concrete, decoupled evaluation target with paired reference controls, yet compact standard-library project scale, a single harness, and an overlapping two-maintainer panel bound generalization.

- **Limitations & confounders:** All 30 task families are compact standard-library projects (26 Python projects mostly 100–600 LOC, plus 4 C/Go/Bash repos of 1.3k–2.0k LOC) that fit easily inside modern context windows and exclude third-party dependency ecosystems. The main matrix uses a single harness (Codex), one sample per trial, a fixed 20-turn cap, and two Flash-tier maintainers (`DeepSeek-V4.1-Flash-1017` and `GLM-5.3-Flash`) that also appear among the 10 builders, creating potential self-style familiarity bias. Token/Turn Tax condition strictly on paired successes, intervention ablations test only `Qwen3.8-Flash`, and `Structural Burden` correlates tightly with `Token Tax` across builder means (ρ=0.988) but weakly within task–maintainer pairs (ρ=0.231).
- **Remaining gap & next control:** Human readability, security hygiene, runtime efficiency, multi-context-window repositories, and broader frontier builders (e.g., Claude Opus/Fable, Gemini 4) remain unmeasured. Next controls should scale to multi-file repositories exceeding single context windows, use disjoint cross-family maintainer panels, and test RLVR training rewards incorporating downstream maintenance verification.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.25624v1](https://arxiv.org/html/2612.25624v1) · [GitHub](https://github.com/COOLPKU/SpaghettiCodeBench)
