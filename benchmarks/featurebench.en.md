# FeatureBench Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-02-11 (live board verified 2026-12-05)` · [Original source](https://libercoders.github.io/FeatureBench/)<br>
> **Codex + GPT-5.1-Codex — Full Resolved (200 tasks): 12.5%** (41.66% Full Passed; Claude Code + Opus 4.5 at 11.0%); **OpenHands + Claude Opus 4.7 — Lite Resolved (30 tasks, live): 46.7%** (78.16% Lite Passed (strictly separated from Full 200))<br>
> <sub>Table 2 & official full.json (Full 200 tasks % Resolved) and live lite.json (Lite 30 tasks % Resolved). <em>Post-Spring 2026 frontier models are currently evaluated only on the 30-task Lite subset, not yet on the full 200-task benchmark.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](featurebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/featurebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-02-11` |
| **Core Focus** | An execution-based, continually updatable benchmark for complex end-to-end feature development (L1 incremental and L2 from-scratch) featuring 200 multi-file tasks (avg 790.2 LoC, 15.7 files) and 3,825 Docker environments across 24 Python repos. |
| **Evaluation Facets** | `Code generation and algorithms` · `Repo-scale engineering and features` · `Code and research workspaces` · `Execution success` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2602.10975v1) · [💻 Code](https://github.com/LiberCoders/FeatureBench) · [🏆 Leaderboard](https://libercoders.github.io/FeatureBench/) · [📊 Results JSON](../data/results/featurebench.json) · [📚 Citations: 69](https://www.semanticscholar.org/paper/3da0ac2c5c9252d3374a9e563ef49be61bd93b44) |
| **Related Benchmarks** | [E2E-SWE](e2e-swe.en.md) · [LSCBench](lscbench.en.md) · [NL2Repo-Pro](nl2repo-pro.en.md) · [Search-Engine Bench](search-engine-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/featurebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/featurebench-light.svg" />
  <img alt="FeatureBench primary-track score comparison chart (Full Resolved (%))" src="../assets/charts/featurebench-light.svg" width="100%" />
</picture>

<sub>Full Resolved (%) · 28 recorded entries · 17 backbone models · Best recorded: 12.5% (Codex / GPT-5.1-Codex) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/featurebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (abstract, test-driven dependency-graph feature-separation algorithm for L1/L2 tasks, 200 tasks and 3,825 Docker environments across 24 Python repos, Tables 1–2, token/cost profiles, failure analysis, and limitations) and fetched live official leaderboard JSON feeds (full.json with 8 entries and lite.json with 20 entries). No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2602.10975v1`): [arXiv HTML](https://arxiv.org/html/2602.10975v1) / [arXiv Abstract](https://arxiv.org/abs/2602.10975v1)
  - Official code and environment pipeline (`Official code`): [GitHub LiberCoders/FeatureBench](https://github.com/LiberCoders/FeatureBench)
  - Official dataset (`Official dataset`): [HuggingFace LiberCoders/FeatureBench](https://huggingface.co/datasets/LiberCoders/FeatureBench)
  - Official live leaderboard (`Official leaderboard`): [libercoders.github.io/FeatureBench](https://libercoders.github.io/FeatureBench/)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
FeatureBench evaluates **repo-scale end-to-end complex feature development**, directly confronting the saturation and short-patch bias of single-PR issue-fixing precursors like SWE-bench (where patches average ~32.8 LoC across 1.7 files). Its methodological innovation is a **test-driven dependency-graph separation pipeline**: starting from repository unit tests, it traces static and dynamic call dependencies across commits and PRs to excise an entire feature cleanly from the codebase while leaving all unrelated functionality intact, yielding both **L1 incremental feature extensions** and **L2 from-scratch subsystem implementations**.

This automated curation produces 200 demanding tasks averaging **790.2 lines of code, 15.7 files, 29.2 functions, and 62.7 Fail-to-Pass tests**—over an order of magnitude larger than SWE-bench—while enabling continual automated refreshment on newer repositories to curb benchmark contamination.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Scale and splits**: 200 Full evaluation tasks and 3,825 containerized Docker environments spanning 24 real Python repositories, paired with a 30-task `Lite` split for lower-cost iteration.
- **Executable verification**: Every submission runs inside an isolated Docker container against both Fail-to-Pass feature tests and Pass-to-Pass regression suites, reporting strict `% Resolved` (all F2P + P2P pass) alongside granular `% Passed`.
- **Strict split separation**: Because post-release Spring 2026 frontier models (Claude Opus 4.7, GPT-5.5, DeepSeek-V4-Pro) have so far been evaluated only on the 30-task `Lite` split rather than the 200-task `Full` benchmark, `data/results/featurebench.json` strictly keeps `Full (200 tasks)` as the primary track (8 verified entries) and isolates all 20 live `Lite (30 tasks)` entries on a separate secondary track.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2602.10975v1](https://arxiv.org/html/2602.10975v1) Table 2 and official live leaderboard [libercoders.github.io/FeatureBench](https://libercoders.github.io/FeatureBench/) (`full.json` & `lite.json`, verified 2026-12-05).
- Experimental conditions: Table 2 & official live full.json (FeatureBench Full 200 tasks across 24 Python repos, avg 790.2 LoC / 15.7 files / 62.7 F2P tests, L1 incremental + L2 from-scratch): Full Resolved (%) and granular Test Passed (%) across 8 agent-model configurations.

| Agent + Model | Full Resolved (% Resolved) | Full Test Passed (% Passed) |
| --- | ---: | ---: |
| `Codex + GPT-5.1-Codex` | 12.5% | 41.66% |
| `Claude Code (routing) + Claude Opus 4.5` | 11.0% | 43.29% |
| `OpenHands + Claude Opus 4.5` | 10.5% | 45.53% |
| `OpenHands (mock) + DeepSeek-V3.2` | 5.5% | 26.30% |
| `Gemini-CLI + Gemini-3-Pro-Preview` | 5.0% | 32.43% |
| `OpenHands + Gemini-3-Pro-Preview` | 4.5% | 30.08% |
| `OpenHands + Qwen3-Coder-480B-A35B-Instruct` | 3.5% | 24.55% |
| `OpenHands + Qwen3-Coder-30B-A3B-Instruct` | 1.0% | 17.52% |

Key findings and live leaderboard trajectory:
1. **Deep frontier headroom on Full 200 tasks (12.5% peak)**: `Codex + GPT-5.1-Codex` leads the 200-task Full split at **12.5%** Resolved (41.66% Passed), followed by `Claude Code + Claude Opus 4.5` at **11.0%** (43.29%) and `OpenHands + Claude Opus 4.5` at **10.5%** (45.53%); top open-weight `OpenHands + DeepSeek-V3.2` stands at **5.5%**—a >60 pp collapse relative to SWE-bench Verified.
2. **Rapid Spring 2026 gains on Lite 30 tasks (still <50% frontier)**: On the official live `lite.json` split, `OpenHands + Claude Opus 4.7` climbs to **46.7%** Resolved (78.16% Passed), with `OpenHands + GPT-5.5` and open-weight `OpenHands + DeepSeek-V4-Pro` tied at **26.7%**, `OpenHands + GPT-5.4` at **23.3%**, and `OpenHands + Claude Opus 4.6` / `OpenHands + Kimi-2.6` at **20.0%**.
3. **Partial-credit vs. full-delivery gap**: Agents routinely pass 30%–45% of individual F2P tests on Full yet fail full resolution because missing a single cross-file interface breaks the remaining checks.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: FeatureBench rigorously measures **single-repo Python complex feature implementation against hidden unit tests**; it does **not** test non-Python compiled systems, cross-repository API evolution, or autonomous test/specification authoring.
- **Confounders**: (1) **Full vs. Lite staleness asymmetry**—all newer 2026 frontier models appear only on the 30-task Lite subset (3.33 pp per task), leaving the 200-task Full board anchored to late-2025 checkpoints; (2) heterogeneous scaffold annotations (`Claude Code (routing)`, `OpenHands (mock)`) confound pure model comparisons; (3) dependency-graph excision prompts can occasionally leak finer-grained interface signatures than real greenfield PRDs.
- **Unmeasured gaps and next controls**: Priority next steps are running Claude Opus 4.7/5, GPT-5.5/5.6, and DeepSeek-V4-Pro on the full 200-task split under uniform scaffolding, and extending dependency-graph feature extraction to compiled multi-language repos (complementing [E2E-SWE](e2e-swe.md), [WideSWE](wideswe.md), and [TestSuiteBench](testsuitebench.md)).
<!-- EVIDENCE:limitations:END -->
