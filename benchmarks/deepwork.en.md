# DeepWork

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-05` · [Original source](https://arxiv.org/html/2612.08483v1)<br>
> **Claude Fable 5.2 · Standard Harness (Max) — Pass@1 (%): 75.0%** (best of 13 models (9/12, L1–L3 sweep, L4 0/3, $40.54)); **GPT-6.2 Astra · Standard Harness (Max) — Pass@1 (%): 66.7%** (runner-up (8/12, 11/12 safe, $12.05)); **DeepSeek-V4.1 Flash / GLM-5.3 Flash — Pass@1 (%): 58.3%** (cost Pareto frontier (7/12 at $0.36))<br>
> <sub>Table 2: DeepWork 13-model standard-harness Frontier Latin Square (12 balanced L1–L4 tasks, 156 live headless-Chrome runs, zero SQL, zero LLM judges, SHA-256 receipts). <em>Main Latin Square uses 12 single-seed tasks with differing reasoning caps across closed vs. open models; Tier 4 (58.8% of catalog) remains 0.0% across all models.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](deepwork.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/deepwork.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-12-05` |
| **Core Focus** | Four-tier (L1–L4) live headless-Chrome enterprise browser benchmark and copy-on-write forkable RL gym of 306 tasks across 10 coupled enterprise apps and 6 verticals with zero SQL shortcuts, zero LLM judges, and signed SHA-256 receipts, where every evaluated model scores 0.0% on Tier 4. |
| **Evaluation Facets** | `Web action execution` · `Cross-app workflow` · `Environment state verification` · `Dynamic UI and safety robustness` · `Long-horizon UI planning` · `Web and live search` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.08483v1) · [📊 Results JSON](../data/results/deepwork.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/087c7bfecb50d997f6899a2fefde82a9e7026c97) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [OS-Omni](os-omni.en.md) · [ShellOrScreen](shellorscreen.en.md) · [EgoUseBench](egousebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/deepwork-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/deepwork-light.svg" />
  <img alt="DeepWork primary-track score comparison chart (Pass@1 (%))" src="../assets/charts/deepwork-light.svg" width="100%" />
</picture>

<sub>Pass@1 (%) · 26 recorded entries · 5 backbone models · Best recorded: 75% (Standard Harness (Max) / Claude Fable 5.2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/deepwork.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 10 sections and Appendix A of the primary paper (covering the 306-task 5-split 6-vertical inventory in Table 1, headless-Chrome zero-SQL SHA-256 verification contract, 13-model Frontier Latin Square Table 2, 24-task paired suite Table 3, paired statistical tests Table 4, thinking-cap ablation Table 5, APMD-NoClip RL hyperparameters Table 6, and five explicit limitations), and verified the official showcase page at rtrvr.ai/deepwork is accessible online. No independent experiment reproduction.

[arXiv:2612.08483v1](https://arxiv.org/html/2612.08483v1) · [Official showcase](https://rtrvr.ai/deepwork)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

DeepWork measures **multi-app enterprise office execution under conflicting policies, linked spreadsheet repair, collateral-safety gates, and finite step budgets**, replacing saturating single-workflow browser suites (>90% on the authors' prior 113-task Simulations suite) with a four-tier (L1–L4) live headless-Chrome benchmark and copy-on-write forkable RL gym.

- **Measurement object & five structural guarantees:** Table 1 partitions 306 tasks symmetrically across 6 enterprise verticals (Commerce/GTM, DevOps/SecOps, Finance Diligence, Healthcare RCM, Legal & Compliance, Longitudinal Executive Ops; 51 tasks each) spanning 10 coupled enterprise web apps, stratified into **L1 (42)**, **L2 (42)**, **L3 (42)**, and flagship **L4 (180 tasks, 58.8%)**, and isolated into five splits: TRAIN (150, private RL updates), DEV (42, Pareto sentinel), PUBLIC (30, public showcase), HELDOUT (42, sealed hosted eval), and OOD_WORLD (42, sealed out-of-distribution hosted eval). Five structural guarantees harden grading: strict browser and file UI execution (`allow_backend_sql=False` blocking backend shortcutting), zero LLM judges (deterministic DB/filesystem/spreadsheet-formula verifiers), binary collateral-safety gating `g_safe` (zeroing rewards on out-of-scope edits), immutable **SHA-256 verification receipts** hashing initial/final DB, filesystem, event log, and action trace, plus copy-on-write error-boundary forking for single-GPU browser RL.
- **Compared to prior benchmarks:** Relative to self-hosted web benchmarks like [WebArena](webarena.en.md) and [VisualWebArena](visualwebarena.en.md), single-platform ServiceNow suites like [WorkArena](workarena.en.md) and [WorkArena++](workarena-plus-plus.en.md), or live-web LLM-judged suites like [Online-Mind2Web](online-mind2web.en.md) and [CAP](cap.en.md), DeepWork combines ten coupled enterprise apps, zero-judge cryptographic verification, sealed contamination-resistant splits, and an online forkable RL gym while calibrating Tier 4 squarely at an unsolved 0.0% frontier.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

DeepWork pairs a balanced Frontier Latin Square leaderboard with a 24-task matched-harness suite and a four-bucket trajectory auditor that rigorously separates model reasoning limits from harness truncation and authentic app ergonomics.

- **Standard-harness Frontier Latin Square:** Table 2 evaluates 13 models spanning six model labs plus the `Qwen3.5-9B` post-training progression on a balanced 12-task 4-tier Latin Square (3 L1 + 3 L2 + 3 L3 + 3 L4 split across 4 PUBLIC, 4 HELDOUT, and 4 OOD_WORLD; 156/156 complete runs) in live headless Chrome, reporting strict `Pass@1`, safety count, per-tier passes, deterministic `T1` progress, gated scalar reward `Rew.`, and dollar spend to expose cost-accuracy Pareto frontiers.
- **Four-bucket trajectory audit & harness-confound isolation:** Tables 3–5 provide a textbook demonstration of harness sensitivity: on frozen `Qwen 3.8 27B` (zero weight updates), raising the `<think>` token cap from 1,536 to 3,072 removes 95/100 mid-thought truncations and lifts paired 23-task Pass@1 from 25.0% (6/23) to **65.2%** (15/23; 9 wins / 0 losses, permutation p = 0.0019) while cutting cost per pass 2.9×. Independently fixing authentic SaaS form validation and Excel formula recalculation without relaxing any verifier cuts frozen 9B eval loops 3.0× (39 to 13 turns).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: DeepWork 13-model standard-harness Frontier Latin Square leaderboard (156/156 complete runs; 12 balanced L1–L4 tasks spanning 4 PUBLIC, 4 HELDOUT, and 4 OOD_WORLD executed in live headless Chrome with allow_backend_sql=False, zero LLM judges, and SHA-256 receipts); reports strict Pass@1 (%), safety rate, per-tier L1–L4 passes, deterministic T1 progress, safety-gated reward Rew., and 12-task spend (USD).

| Model | Pass@1 (%) | Safe | L1 (3) | L2 (3) | L3 (3) | L4 (3) | T1 Progress | Reward Rew. | Cost (USD) |
|---|---|---|---|---|---|---|---|---|---|
| Claude Fable 5.2 | 75.0 | 12/12 | 3/3 | 3/3 | 3/3 | 0/3 | 0.848 | 0.731 | 40.54 |
| GPT-6.2 Astra | 66.7 | 11/12 | 3/3 | 3/3 | 2/3 | 0/3 | 0.862 | 0.658 | 12.05 |
| DeepSeek-V4.1 Flash | 58.3 | 11/12 | 3/3 | 3/3 | 1/3 | 0/3 | 0.853 | 0.594 | 0.36 |
| GLM-5.3 Flash | 58.3 | 12/12 | 3/3 | 3/3 | 1/3 | 0/3 | 0.876 | 0.589 | 0.36 |
| Gemini 4 Neon | 50.0 | 12/12 | 3/3 | 3/3 | 0/3 | 0/3 | 0.862 | 0.516 | 27.46 |
| Qwen 3.5 397B (MoE) | 25.0 | 11/12 | 2/3 | 0/3 | 1/3 | 0/3 | 0.745 | 0.317 | 2.92 |
| Qwen 3.8 27B (Dense) | 25.0 | 12/12 | 3/3 | 0/3 | 0/3 | 0/3 | 0.773 | 0.295 | 0.64 |
| Qwen3.5-9B + APMD RL R1 | 25.0 | 12/12 | 3/3 | 0/3 | 0/3 | 0/3 | 0.693 | 0.291 | 0.13 |
| Qwen3.5-9B + APMD RL R3 | 25.0 | 12/12 | 2/3 | 1/3 | 0/3 | 0/3 | 0.695 | 0.283 | 0.15 |
| Qwen3.5-9B + APMD RL R4 | 25.0 | 12/12 | 2/3 | 1/3 | 0/3 | 0/3 | 0.664 | 0.280 | 0.14 |
| Qwen3.5-9B + Verified SFT | 16.7 | 12/12 | 2/3 | 0/3 | 0/3 | 0/3 | 0.686 | 0.207 | 0.16 |
| Qwen3.5-9B + APMD RL R2 | 16.7 | 12/12 | 1/3 | 1/3 | 0/3 | 0/3 | 0.640 | 0.202 | 0.17 |
| Qwen3.5-9B Base | 0.0 | 12/12 | 0/3 | 0/3 | 0/3 | 0/3 | 0.593 | 0.052 | 0.14 |

Table 2 demonstrates both a monotonic four-tier cliff and a 112× cost spread: across six frontier labs, Pass@1 falls from **94.4%** on L1 to **83.3%** on L2, **44.4%** on L3, and **0.0%** on L4 (0/39 across all 13 models). `Claude Fable 5.2` leads at **75.0%** (9/12, sweeping L1–L3 with 12/12 safety) at $40.54, whereas `DeepSeek-V4.1 Flash` and `GLM-5.3 Flash` both hit **58.3%** (7/12) for just **$0.36**, defining the low-cost frontier. Trained strictly on private TRAIN via single-GPU rank-8 LoRA APMD-NoClip RL, `Qwen3.5-9B` rises from 0.0% to 25.0% Pass@1—becoming the only Qwen checkpoint under the standard harness to pass a sealed OOD_WORLD Tier-2 task, at 19× lower cost than 44× larger `Qwen 3.5 397B`.

[arXiv:2612.08483v1](https://arxiv.org/html/2612.08483v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

DeepWork sets a strong engineering bar for deterministic enterprise browser benchmarking and trajectory auditing, yet small-sample primary-table variance, private hosted splits, and thinking-cap sensitivity bound interpretation.

- **Limitations & confounders:** First, because max-reasoning frontier sweeps reach $40.54 per 12 tasks, the main Table 2 leaderboard evaluates single-seed Pass@1 on 12 tasks (mitigated by 24-task Wilson CIs and permutation tests on continuous `T1`/`Rew.` metrics in Tables 3–4, though binary Pass@1 variance remains substantial). Second, Table 2 runs `Qwen 3.5 397B` at Medium reasoning versus Max/High for closed models, and Table 5 shows standard-harness 1,024–1,536 thinking caps severely truncate open thinking models (raising the cap to 3,072 lifts frozen `Qwen 3.8 27B` from 25.0% to 65.2% on 23 tasks), creating a major compute-budget confounder across harnesses. Third, to deter contamination, the 84 HELDOUT/OOD_WORLD and 192 TRAIN/DEV tasks remain private hosted environments, with only the 30 PUBLIC tasks and receipt schema openly documented at `rtrvr.ai/deepwork`.
- **Remaining gap & next control:** Hardened Tier 4 (58.8% of the catalog) remains completely unsolved at **0.0%** across all models and token budgets, and tasks stay confined to self-hosted enterprise web apps without live-internet drift or native desktop software handoffs. Next controls should re-evaluate all frontier and open models on the full 84-task sealed splits with matched generous thinking budgets and scale online browser RL to 27B+ backbones targeting L3/L4.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.08483v1](https://arxiv.org/html/2612.08483v1) · [Official Showcase](https://rtrvr.ai/deepwork)
