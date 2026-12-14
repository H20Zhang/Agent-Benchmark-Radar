# MultiVerse: A Trustworthy Tool-Use Benchmark for Real-World Task Delegation under Harnesses

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-27` · [Original source](https://arxiv.org/html/2611.37957v1)<br>
> **GPT 6 Astra (5-harness mean / OpenHands peak) — Mean Success Rate: 68.6% (70.0% peak)** (best proprietary (59.8% all-3-runs)); **Kimi K3 (5-harness mean / OpenClaw peak) — Mean Success Rate: 49.2% (52.4% peak)** (best open-weight (26.5% all-3-runs))<br>
> <sub>Table 16 and Figure 3 (396 validation tasks averaged equally across ST/IF/MT/MTIF and 5 harnesses over 3 runs = 71,280 attempts, assertion code + 3-vote LLM verifiers). <em>Scores reflect the 396 validation tasks (400 hidden test tasks pending nonprofit board); 29.5% of MT attempts never consult the user, and cross-harness flips reach 24.7% vs. 21.7% rerun variance.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](multiverse.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/multiverse.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🔭 Frontier · `2026-11-27` |
| **Core Focus** | Evaluates cross-service tool-use delegation across 35 simulated real-world services (809 nested tools) and 796 tasks (396 validation, 400 hidden test) spanning single-turn, behavioral-steering, and reticent multi-turn clarification under five agent harnesses (Bare, Hermes, OpenCode, OpenHands, OpenClaw). |
| **Evaluation Facets** | `Function and API calling` · `MCP and multi-tool orchestration` · `Policy and rule compliance` · `Multi-turn user collaboration` · `Multi-step API composition` · `Conversation and long histories` · `Databases and tables` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.37957v1) · [🌐 Project](https://multiverse-benchmark.com/) · [📊 Results JSON](../data/results/multiverse.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/5bd65877bc930ba7e4c0020578bbfcc59c9340a6) |
| **Related Benchmarks** | [Thinkingbox](thinkingbox.en.md) · [τ²-Bench](tau2-bench.en.md) · [ToolSandbox](toolsandbox.en.md) · [Context2Agent Bench](context2agent-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/multiverse-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/multiverse-light.svg" />
  <img alt="MultiVerse primary-track score comparison chart (5-Harness Mean Success (%))" src="../assets/charts/multiverse-light.svg" width="100%" />
</picture>

<sub>5-Harness Mean Success (%) · 18 recorded entries · 10 backbone models · Best recorded: 68.6% (5-Harness Mean (3 runs) / GPT 6 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/multiverse.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper's 11 tool-benchmark design dimensions, 35 simulated services / 809 tools implementation, four task settings (ST/IF/MT/MTIF), human audits of the user simulator and four verifiers, 12-model × 5-harness × 3-run (71,280 attempts) results, Appendix Tables 13–17, and Appendix A Limitations; verified the official project page responds online. No experiment reproduction or access to the 400 hidden test tasks.

[arXiv:2611.37957v1](https://arxiv.org/html/2611.37957v1) · [Official project page](https://multiverse-benchmark.com/)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

MultiVerse shifts tool-use evaluation from isolated single-harness API execution to trustworthy real-world delegation spanning nested multi-service schemas, reticent multi-turn clarification, category-wise behavioral steering, and direct cross-harness evaluation across end-user agent frameworks (Hermes, OpenCode, OpenHands, OpenClaw).

- **35 self-contained simulated services and 809 nested tools:** Implemented from production API specs (Gmail, Calendar, Drive, Slack, WhatsApp, Zendesk, Salesforce, HubSpot, Stripe, Instagram, GitHub, Spotify, etc., released under validated pseudo-names) and verified with 33K passing unit tests (88% statement coverage), the 809 tools average 5.9 leaf parameters (up to 84 leaves nested 7 levels deep in `google_slides.batch_update_presentation`, vs. 3.2 flat leaves in AppWorld) and ship with a desktop inspection GUI.
- **796 tasks across four settings and an audited reticent user simulator:** The suite pairs 396 public validation tasks (100 ST, 97 IF, 100 MT, 99 MTIF) with 400 hidden test tasks maintained by an independent nonprofit, built by ~300 annotators and a 60-person independent QC team. Tasks expose a median of 148.5 tools (up to 324) across 6 services with median 17-call gold solutions; the Gemini 3.5 Flash user simulator answers only direct questions from hidden task facts (97/100 human-audited conversations free of guideline violations).
- **Compared to prior benchmarks:** Auditing 33 prior suites across 11 realism and trustworthiness dimensions (Tables 1–2, including AppWorld, τ²-Bench, GAIA2, AutomationBench, Toolathlon), MultiVerse is the first self-contained sandbox combining complex nested schemas, separate category-wise steering violation metrics, audited user clarification, transient-infra isolation, and full-matrix cross-harness comparisons.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Each attempt must pass all applicable verifiers across four complementary layers: deterministic DB assertion code plus three-vote majority LLM judges (Gemini 3.1 Pro) auditing DB diffs, final user responses, and behavioral instruction rubrics. Human audits of 200 trajectories confirm 97.5% DB-diff, 92.0% final-response, and 100.0% instruction agreement (Table 13), while 394/396 validation tasks are empirically solved at least once.

- **12 models × 5 harnesses × 3 runs (71,280 attempts):** Nine proprietary and three open-weight models (pinned OpenRouter quantizations) run at high reasoning effort across Bare, Hermes, OpenCode, OpenHands, and OpenClaw with a 320-call cap and three full repetitions per configuration. Transient provider/container failures are isolated and retried rather than penalized as agent errors.
- **Separating harness effects from rerun variance:** Headline scores weight ST, IF, MT, and MTIF equally and report three-run mean alongside all-three-runs and at-least-once consistency (Table 16), paired with outcome-flip diagnostics (Table 15) distinguishing harness deltas from rerun stochasticity.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 16: Three-run consistency across 12 models averaged equally over all four settings (ST, IF, MT, MTIF) and five harnesses (Bare, Hermes, OpenCode, OpenHands, OpenClaw; 71,280 attempts on 396 validation tasks): Mean (%), All-three-runs (%), and At-least-once (%).

| System / Model | 5-Harness Mean (%) | All Three Runs (%) | At Least Once (%) |
|---|---|---|---|
| GPT 6 Astra | 68.6 | 59.8 | 76.8 |
| Gemini 3.8 Flash | 65.3 | 52.4 | 76.4 |
| Claude Fable 5 | 65.0 | 51.0 | 77.6 |
| GPT 5.6 Sol | 58.8 | 44.4 | 72.3 |
| GPT 5.4 | 53.9 | 33.9 | 72.9 |
| Gemini 3.5 Flash | 51.4 | 34.8 | 67.3 |
| Kimi K3 | 49.2 | 26.5 | 71.2 |
| Claude Sonnet 5 | 47.6 | 28.0 | 67.7 |
| Gemini 3.1 Pro | 39.6 | 19.7 | 60.2 |
| Claude Opus 4.6 | 38.5 | 24.1 | 53.2 |
| GLM 5.2 | 34.3 | 15.0 | 55.9 |
| DeepSeek V4 Flash | 18.7 | 5.6 | 35.1 |

Source: [Table 16; Figures 3, 4, 5, 6, and 7; Table 15](https://arxiv.org/html/2611.37957v1).

- **What the comparison supports:** `GPT 6 Astra` leads at 68.6% five-harness mean (peaking at 70.0% on both Bare and OpenHands) and 59.8% all-three-runs consistency, ahead of `Gemini 3.8 Flash` (65.3%) and `Claude Fable 5` (65.0%). Top open-weight `Kimi K3` reaches 49.2% mean (peaking at 52.4% under OpenClaw) but drops to 26.5% all-three-runs consistency, exposing a wide reliability gap behind frontier proprietary models.
- **Clarification, steering, and harness interactions:** In MT, 29.5% of attempts terminate in one turn without ever consulting the user (4.7% success vs. 50.5% after a reply). In IF/MTIF failures, 30.6% satisfy all state and response requirements yet violate a behavioral instruction. End-user harnesses average within -0.05 pp of Bare overall, yet swing sharply per model and setting (e.g., OpenHands gains +10.3 pp on MT for Sonnet 5 while losing -10.7 pp for Opus 4.6), with 24.7% cross-harness outcome flips vs. 21.7% rerun variance.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

These results reflect the 396 public validation tasks over documentation-simulated APIs rather than the 400 hidden test tasks, and exclude live backend outages, rate limits, and open-ended human collaboration dynamics.

- **Limitations & confounders:** First, 34 of 35 simulated services were not validated end-to-end against live endpoints and implement partial API surfaces (e.g., 5/40 Google Docs `batchUpdate` requests) with backend error injection disabled. Second, the deliberately reticent Gemini 3.5 Flash user simulator bounds variance but does not model realistic collaborative users. Third, Gemini 3.1 Pro serves as the default judge for three verifiers and human audits were verdict-assisted, creating potential same-family or confirmation bias. Fourth, open-weight models ran via quantized OpenRouter endpoints (`mxfp4`/`fp8`) and harnesses retain distinct built-in system prompts and output-token caps (Tables 9 and 12).
- **Remaining gap & next control:** Future evaluations should publish leaderboard results on the 400 hidden test tasks, re-enable probabilistic API error/quota injection, cross-audit LLM judges with non-Gemini verifiers, and test asynchronous events and multi-principal authorization conflicts.
<!-- EVIDENCE:limitations:END -->
