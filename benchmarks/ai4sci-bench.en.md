# AI4Sci-Bench

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-08` · [Original source](https://arxiv.org/pdf/2612.13502v1)<br>
> **Codex CLI / GPT-6.2 Astra (high / max) — Pass@1 (%): 24.3%** (35.0% Pass@3 (high) / 33.0% (max); 14.0% / 16.0% Pass^3); **Claude Code / Fable-5.2 (max) — Pass@1 (%): 20.3%** (top Pass@3 at 39.0%, but 5.0% Pass^3 at $342.02/solved task)<br>
> <sub>Table 6: All 100 AI4Sci-Bench scientific analysis tasks (3 attempts/task) across 7 frontier models and 10 reasoning-effort arms. <em>Models are coupled to vendor harnesses with no open-weight baselines; 15 report-contradicting passes stay in Pass@1 and Fable-5.1 incurred 33 safety refusals.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](ai4sci-bench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/ai4sci-bench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-08` |
| **Core Focus** | Benchmarks end-to-end scientific data analysis across 100 PI-contributed tasks in 6 fields (20 known-answer, 41 raw-instrument expert workflows, 39 open problems) graded by offline verifier re-execution against sealed references, where the best frontier agent passes only 24.3% of single attempts. |
| **Evaluation Facets** | `Data code generation` · `End-to-end analytics` · `Data understanding and exploration` · `Statistics and causality` · `Code and research workspaces` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.13502v1) · [💻 Code](https://github.com/scaleapi/ai4sci-benchmark-public) · [📦 Data](https://huggingface.co/datasets/ScaleAI/AI4SCI-bench) · [📊 Results JSON](../data/results/ai4sci-bench.json) · [📚 Citations: 1](https://www.semanticscholar.org/paper/2bbe2270f4c371ca1eea32ce3c5ccc99a5b1239f) |
| **Related Benchmarks** | [FDABench2](fdabench2.en.md) · [matplotgym](matplotgym.en.md) · [DeltaScience](deltascience.en.md) · [HEP-Ex-Bench](hep-ex-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/ai4sci-bench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/ai4sci-bench-light.svg" />
  <img alt="AI4Sci-Bench primary-track score comparison chart (Pass@1)" src="../assets/charts/ai4sci-bench-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 20 recorded entries · 7 backbone models · Best recorded: 24.3% (Codex CLI (high) / GPT-6.2 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/ai4sci-bench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full primary PDF and official LaTeX source with all numeric macros expanded (covering abstract, Tables 1–3 comparison and 3-tier taxonomy, quality criteria and failure taxonomy Table 4, Table 5 ten model-harness arms, main Table 6 results, open-problem findings, pass audits, and limitations) and verified the official GitHub and HuggingFace repositories are online. No independent experiment reproduction.

[arXiv:2612.13502v1](https://arxiv.org/pdf/2612.13502v1) · [Official code](https://github.com/scaleapi/ai4sci-benchmark-public) · [Official dataset](https://huggingface.co/datasets/ScaleAI/AI4SCI-bench)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

Built by Scale AI with scientists and principal investigators from over 10 universities, institutes, and national laboratories, AI4Sci-Bench measures **end-to-end computational scientific data analysis and reasoning**, separating raw file/software execution from the chain of domain decisions required to reach expert-verified scientific findings.

- **Measurement object & three-tier structure:** Its 100 Harbor-packaged tasks span six fields (life sciences, chemistry and materials, clinical and population health, physics, mathematics, and neuroscience), supplying each lab's raw inputs (beating-heart optical recordings, AFM/EM scans, Raman/PL/NMR spectra, 3D electron diffraction tilt series, GWAS/biobank data, clinical extracts, or simulators), domain software, and 1.5–8 hour time limits without prescribing a method. Tasks span **Tier 1 known-answer** (20 tasks built on new splits/parameters to block paper recall), **Tier 2 expert workflows** (41 tasks from raw lab instrument files to expert deliverables), and **Tier 3 open problems** (39 unsettled scientific problems scored on pre-registered milestones by re-running submitted code). Every known-answer task has a runnable reference solution and expert sign-off.
- **Compared to prior benchmarks:** Addressing quality defects exposed in SciCode, ScienceAgentBench, and Terminal-Bench-Science 0.1—and extending [DeltaScience](deltascience.en.md) and [HEP-Ex-Bench](hep-ex-bench.en.md)—AI4Sci-Bench combines raw instrument files, open scientific problems, offline verifier re-execution against sealed references, and post-hoc report-versus-artifact auditing (showing e.g. 8/9 rubric passes vs. 0/9 verifier passes on a microscopy task).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

AI4Sci-Bench evaluates 7 frontier models across 10 reasoning-effort arms (3,000 attempts total) inside isolated sandboxes with strict network allowlists, three runs per task, and post-hoc verifier and report audits.

- **Evaluation protocol & controls:** Four newer models (`GPT-6.2 Astra`, `Fable-5.2`, `Gemini-4 Neon`, `Gemini-4 Carbon`) and three earlier models (`GPT-6 Astra`, `Opus-5.5`, `Fable-5.1`) run in their native developer harnesses (`Codex CLI`, `Claude Code` with a refusal-aware wrapper for Fable-5.2, `Antigravity CLI`, `Gemini CLI`) at `high` effort, plus `max`/`xhigh` arms for three models. Tasks execute under Harbor on Modal or internal Docker runners (typically 4 CPUs, 8–16 GB RAM, or A10G/H100 GPUs), disabling provider search tools and restricting runtime egress to vetted package/literature hosts while the verifier runs completely offline. Each arm gets 3 attempts per task, reporting equal-weighted `Pass@1`, `Pass@3`, `Pass^3` (all three pass), and total API cost per solved task, counting refusals and missing runs as failures.
- **Pass audits & failure taxonomy:** Dual model judges reviewed 2,842/3,000 attempts, removing 3 verifier false positives and 3 post-timeout passes, and flagged 15 passing runs whose written report contradicted the agent's own files (including 9/35 passes for `Gemini-4 Carbon`, which would drop its Pass@1 from 11.7% to 8.7% if excluded). All 2,580 failures are classified into a 6-category, 43-mode taxonomy.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 6: Results across all 100 AI4Sci-Bench end-to-end scientific analysis tasks (6 fields, 3 attempts per task) for 7 frontier models across 10 reasoning-effort arms, reporting Pass@1 (%), Pass@3 (%), Pass^3 (%), and total API cost per solved task (USD), excluding confirmed verifier false positives and post-timeout passes.

| Model & Effort | Pass@1 (%) | Pass@3 (%) | Pass^3 (%) | Cost / Solved |
|---|---|---|---|---|
| GPT-6.2 Astra (high) | 24.3 | 35.0 | 14.0 | $105.83 |
| GPT-6.2 Astra (max) | 24.3 | 33.0 | 16.0 | $138.72 |
| Fable-5.2 (max) | 20.3 | 39.0 | 5.0 | $342.02 |
| Fable-5.2 (high) | 16.7 | 33.0 | 5.0 | $246.48 |
| Gemini-4 Neon (xhigh) | 14.3 | 23.0 | 6.0 | $219.07 |
| Gemini-4 Carbon (high) | 11.7 | 25.0 | 1.0 | $192.81 |
| Gemini-4 Neon (high) | 11.7 | 22.0 | 3.0 | $248.04 |
| Opus-5.5 (high) | 7.3 | 20.0 | 0.0 | $242.31 |
| GPT-6 Astra (high) | 5.7 | 16.0 | 0.0 | $608.47 |
| Fable-5.1 (high) | 3.7 | 11.0 | 0.0 | $512.97 |

AI4Sci-Bench remains deeply unsaturated and exposes a wide reliability gap: `GPT-6.2 Astra` leads single-attempt `Pass@1` at **24.3%** at both high and max effort (+7.7 pp paired edge over `Fable-5.2` high at 16.7%, 95% CI [0.3, 15.3]), yet passes all three attempts (`Pass^3`) on only 14.0%–16.0% of tasks. `Fable-5.2 max` achieves the top `Pass@3` (39.0%) but only 5.0% `Pass^3` at $342.02 per solved task (3.2x `GPT-6.2 Astra` high at $105.83). Across all 100 tasks, **31 tasks are passed by zero of 30 attempts**, and raising reasoning effort yields no statistically significant paired gain for any of the three models. Failure-stage analysis across 2,580 failed runs shows 30% fail first at reading data or running software while **50% fail at decision chains or reaching the result**, led by gaps in scientific knowledge and rigor (24%: 221 uncertainty mischaracterizations, 207 assumption blindness cases). Remarkably, agents still produced two scientifically novel findings: a `Fable-5.1` run uncovered a lower-energy magnetic ground state (-21.6 mRy) for alpha-U2N3 that maintainers reproduced and adopted as the new reference, and `GPT-6.2 Astra` reproduced 4/6 spiral-wave patterns on an unsolved 93-variable cardiac cell problem.

[arXiv:2612.13502v1](https://arxiv.org/pdf/2612.13502v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

AI4Sci-Bench sets an unusually rigorous frontier bar for computational scientific agents, yet coupled developer harnesses, single-expert references, and closed-model-only coverage bound causal attribution.

- **Limitations & confounders:** Every model runs inside its own vendor harness (with a refusal-aware wrapper added for `Fable-5.2`, while provider refusals ended 33 `Fable-5.1` attempts on genetics/clinical tasks), so scores reflect coupled model–harness–policy systems; open-weight models are not evaluated. With only k=3 attempts per task, per-task variance is wide; most Tier 2 tolerances reflect a single contributing expert's practice; two open-problem pattern checks rely partially on a stochastic model judge (with one `GPT-6.2 Astra` run under integrity review); and the 15 passing runs whose reports contradicted their own artifacts remain counted in headline Pass@1. Domain coverage also omits engineering and has sparse math/neuroscience representation.
- **Remaining gap & next control:** Live wet-lab/instrument loops, regulated private clinical cohorts, and lab-confirmed open-problem discoveries remain unmeasured. Next controls should add open-weight frontier agents, matched cross-harness controls, mandatory report-artifact consistency gating in primary Pass@1, and broader engineering/math/neuroscience coverage.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.13502v1](https://arxiv.org/pdf/2612.13502v1) · [GitHub](https://github.com/scaleapi/ai4sci-benchmark-public) · [HuggingFace](https://huggingface.co/datasets/ScaleAI/AI4SCI-bench)
