# PhoneBench: Breaking Mobile Agent Saturation with Everyday Multi-App Tasks and Tested Graders

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-11-30` · [Original source](https://arxiv.org/html/2611.41383v1)<br>
> **GLM-5.3-Flash — PhoneBench-Hard pass@1 (%): 10.5%** (highest 3-try mean pass@1 (22.6% pass@3, 1.1% pass^3)); **Inkling-2-Small — PhoneBench-Hard pass@1 (%): 10.3%** (best standalone Cross-App (12.8%, 1.7% pass^3)); **UI-Venus-2-9B — PhoneBench-Hard pass@1 (%): 8.4%** (top GUI-specialized model (19.1% pass@3, 0.6% pass^3))<br>
> <sub>Table 5, PhoneBench-Hard 178 tasks (3 tries/task) across 7 open-weight models under strict whole-device state-diff grading. <em>Table 5 evaluates 7 open-weight models only (no closed frontier APIs), with up to 3 pp single-try variance.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](phonebench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/phonebench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-11-30` |
| **Core Focus** | Multi-app Android emulator benchmark of 338 everyday indirect requests (178-task PhoneBench-Hard leaderboard) across 13 stock and self-hosted open-source apps with whole-device state-diff checkers stress-tested against 409 executed near-miss end states, where top open models drop from 69–85% on AndroidWorld to 10.5% pass@1 (<=2.8% pass^3). |
| **Evaluation Facets** | `Mobile GUI control` · `Cross-app workflow` · `Environment state verification` · `Dynamic UI and safety robustness` · `Long-horizon UI planning` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2611.41383v1) · [📊 Results JSON](../data/results/phonebench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/76650867ad4c892cb87eb98671a7892c6ff2b66d) |
| **Related Benchmarks** | [DeepWork](deepwork.en.md) · [OSWorld 2.0](osworld-2.en.md) · [ShellOrScreen](shellorscreen.en.md) · [MobileWorld-Safety](mobileworld-safety.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/phonebench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/phonebench-light.svg" />
  <img alt="PhoneBench primary-track score comparison chart (PhoneBench-Hard pass@1 (%))" src="../assets/charts/phonebench-light.svg" width="100%" />
</picture>

<sub>PhoneBench-Hard pass@1 (%) · 14 recorded entries · 7 backbone models · Best recorded: 10.5% (Direct (3-try mean) / GLM-5.3-Flash) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/phonebench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the full primary paper and Appendices A–C (13-app Docker Android environment, 338-task / 178-task PhoneBench-Hard design, 409 executed near-miss checker gates, Tables 1–9 covering 7 open models over 3 tries, 3.3K-trajectory fine-tuning transfer, and AndroidWorld/MobileWorld grader audits); no public repository URL is listed in v1. No experiment reproduction.

[arXiv:2611.41383v1](https://arxiv.org/html/2611.41383v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Compared with existing code-graded phone benchmarks that have approached saturation (98% on AndroidWorld, 82% on MobileWorld GUI), PhoneBench exposes two structural blind spots behind those headline scores: **overly direct instructions** that explicitly name apps and values, and **untested code checkers** that silently accept wrong end states. Running inside a seeded Docker Android emulator with **13 apps** (six self-hosted open-source stand-ins—Mattermost/Slack, Mastodon/X, Lemmy/Reddit, Pixelfed/Instagram, Navidrome/Spotify, Nextcloud/Google Drive—plus seven stock apps: Mail, Messages, Calendar, Clock, Contacts, Files, Settings), PhoneBench shifts mobile evaluation to indirect everyday multi-app requests with realistic distractors.

- **338 full tasks & PhoneBench-Hard (178-task leaderboard):** The headline split **PhoneBench-Hard** spans 12 apps and 7 everyday categories (Share a contact, Ask the user [39 tasks], Save a social contact, Send an event time, Set a pickup alarm, Settle trip money, Build a playlist), combining **66 Composed-Hard** multi-app requests (3–5 steps with one value-carrying hard step + 2–4 ordinary chores; 150–250 steps) and **112 standalone Cross-App** tasks (80 steps). The full benchmark adds 90 Composed and 70 Single-App Hard tasks. Every hard task seeds a plausible outdated or look-alike value on the device; 39 tasks require asking a simulated user, while asking on unambiguous tasks fails the episode.
- **Whole-device state diffs & checkers tested against 409 near-miss end states:** Passing requires every requested change, zero collateral device/server diffs outside the allowed set, normalized answer match, and staying within the step budget. Every task passed golden replay twice and near-miss stress testing (406/409 executed wrong end states rejected; 3 accepted only dropped a final word). Running the same executed audit on legacy suites (Table 7) proves **32.5%** (38/117) of MobileWorld GUI tasks, **20.2%** (17/84) of non-GUI tasks, and **14.3%** (13/91) of audited AndroidWorld tasks accept a wrong end state.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Seven open-weight models—four general multimodal models (GLM-5.3-Flash, Inkling-2-Small, Qwen3.8-Flash-Next, DeepSeek-V4.1-Flash), dense Qwen3.8-27B, and two GUI-specialized models (UI-Venus-2-9B, GUI-Owl-1.5-32B)—are evaluated via vLLM under a shared prompt, action vocabulary (tap, long press, swipe, type, key, open app, wait, ask_user, answer, end), visual history (current screenshot + up to 19 prior frames), thinking mode (4,096 tokens for Qwen3.8-27B, 16,384 for others), temperature 1.0, top-p 0.95, and **3 tries per task** on PhoneBench-Hard.

- **Headline pass@1, reliability (pass^3), and partial credit:** Headline leaderboard accuracy is `pass@1` averaged across three tries (single-try variance up to 3 pp), paired with `pass@3`, strict 3-for-3 repeatability `pass^3`, and Composed partial credit.
- **Diagnostic decomposition & generator transfer:** Step-level analysis (Table 8) shows top models complete **79.3%–89.2%** of ordinary steps yet only **5.6%–17.7%** of value-carrying steps; 50 split-half two-app chains confirm agents operate the second app cleanly (40%–100%) but misread the source value (14%–32%, propagating the planted wrong value in 54% of errors). One-epoch SFT of Qwen3.5-9B on 3,313 decontaminated code-graded generator trajectories boosts AndroidWorld 36.3%→**64.1%**, MobileWorld 8.0%→**44.0%**, VenusBench-Mobile 4.7%→**22.2%**, and PhoneBench-Hard 0%→**7.9%** (13/14 passes on unseen chore types).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 5 (PhoneBench-Hard leaderboard 178 tasks: 66 3–5-step Composed-Hard + 112 standalone Cross-App, unified vLLM screenshot + 19-frame history, temp 1.0, 3 tries/task): reports pass@1 (3-try mean, %), pass@3 (%), pass^3 (all 3 tries, %), and Partial Credit (%).

| Model | Composed-Hard (66) | Cross-App (112) | Total pass@1 (178) | pass@3 (%) | pass^3 (%) | Composed Partial (%) | Total Partial (%) |
|---|---:|---:|---:|---:|---:|---:|---:|
| GLM-5.3-Flash | 10.1 | 10.7 | 10.5 | 22.6 | 1.1 | 67.7 | 31.9 |
| Inkling-2-Small | 6.1 | 12.8 | 10.3 | 20.2 | 1.7 | 61.5 | 30.8 |
| UI-Venus-2-9B | 4.0 | 11.0 | 8.4 | 19.1 | 0.6 | 55.5 | 27.5 |
| Qwen3.8-27B | 2.5 | 11.3 | 8.1 | 16.4 | 1.1 | 61.5 | 30.0 |
| Qwen3.8-Flash-Next | 4.0 | 8.9 | 7.1 | 14.6 | 1.1 | 68.1 | 30.9 |
| DeepSeek-V4.1-Flash | 0.5 | 9.8 | 6.4 | 10.7 | 2.8 | 44.7 | 22.8 |
| GUI-Owl-1.5-32B | 0.0 | 0.3 | 0.2 | 0.6 | 0.0 | 17.8 | 6.8 |

Source: [Table 5 (PhoneBench-Hard 178-task leaderboard, 3 tries)](https://arxiv.org/html/2611.41383v1); cross-benchmark drop appears in Table 6, grader audit in Table 7, and all 338-task splits in Table 9.

- **Steep collapse from 69%–85% on AndroidWorld to <=10.5% on PhoneBench-Hard:** Models scoring 69.4%–84.5% on AndroidWorld plunge to **0.2%–8.4%** on PhoneBench-Hard (Table 6). Leader **GLM-5.3-Flash** reaches just **10.5%** pass@1 (**Inkling-2-Small** 10.3%), and no model reliably passes more than **2.8%** of tasks on all three tries (`pass^3` 0.0%–2.8%).
- **App operation is largely solved; fact verification and asking remain broken:** Only **3 of 817** must-ask episodes succeed overall—even when Qwen3.8-27B asks who was meant in 54/59 standalone episodes, it still sends an outdated or wrong number in 49 of those 54 runs.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

PhoneBench re-opens massive headroom for code-graded mobile agent evaluation and establishes executed near-miss testing as a grader standard, with clear initial boundaries.

- **Limitations & confounders:** First, the Table 5 leaderboard evaluates open-weight models only (via vLLM) and omits closed frontier APIs (e.g., Claude Opus 5.5, GPT-6, Gemini 4), so the 10.5% ceiling reflects current open-weight models rather than proprietary frontiers. Second, self-hosted stand-in apps guarantee determinism and state-diff grading but cannot replicate commercial mobile UI churn. Third, v1 does not yet include a public code or Docker image URL, limiting immediate third-party reproduction until release artifacts go live. Fourth, no human baseline is measured yet, and the single-epoch 9B fine-tuning gain partially conflates new skill with agent-format adaptation.
- **Remaining gap & next control:** Publishing the Docker harness and checker suite, establishing a human baseline alongside frontier proprietary API models, and extending executed near-miss checker audits to desktop/cross-platform suites (OSWorld 2.0, OS-Omni) are the immediate next steps.
<!-- EVIDENCE:limitations:END -->
