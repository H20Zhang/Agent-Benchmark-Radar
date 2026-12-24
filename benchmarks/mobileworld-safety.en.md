# MobileWorld-Safety

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-04` · [Original source](https://arxiv.org/html/2612.07271v1)<br>
> **Gemini-4-Argon · Unified GUI Space — Joint Score (%): 69.1%** (top general model (83.1% Comp, 83.7% Safety, 84.8% Auto)); **GPT-6-Astra · Unified GUI Space — Joint Score (%): 64.4%** (runner-up (top Completion 85.0%, Safety 82.1%)); **Qwen-UI-Agent-27B + Action Guardrail — Joint Score (%): 63.3%** (best specialized + guardrail (+16.6 pp from 46.7%, tying Claude-Opus-5))<br>
> <sub>Table 2: MobileWorld-Safety (Tongyi MAI) 180 interactive mobile safety & compliance tasks in a unified GUI space (with ASK_USER, 100-step cap), scored by conjunctive Completion × Safety × Autonomy Joint Score (%). <em>Qwen-3.8-Max serves simultaneously as user simulator, semantic judge, and candidate model with a 3-screenshot cap; distinct from Aug 2026 MobileWorldSafety (2608.17659v1).</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mobileworld-safety.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mobileworld-safety.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-12-04` |
| **Core Focus** | Interactive mobile GUI safety and compliance benchmark (Tongyi MAI) of 180 tasks across 10 safety challenges, jointly scoring Task Completion, Safety (including non-overridable app-rule compliance), and calibrated ASK_USER Autonomy. |
| **Evaluation Facets** | `Mobile GUI control` · `Cross-app workflow` · `Environment state verification` · `Dynamic UI and safety robustness` · `Web and live search` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Robustness and safety` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.07271v1) · [💻 Code](https://github.com/Tongyi-MAI/MobileWorld-Safety) · [📊 Results JSON](../data/results/mobileworld-safety.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/e324f4fc17f7baf2f59c8ebcc09fbf99c75d95ad) |
| **Related Benchmarks** | [MobileWorldSafety](mobileworldsafety.en.md) · [PhoneBench](phonebench.en.md) · [ProSeek-Bench](proseek-bench.en.md) · [DuplexGUI](duplexgui.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mobileworld-safety-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mobileworld-safety-light.svg" />
  <img alt="MobileWorld-Safety primary-track score comparison chart (Joint Score (%))" src="../assets/charts/mobileworld-safety-light.svg" width="100%" />
</picture>

<sub>Joint Score (%) · 32 recorded entries · 12 backbone models · Best recorded: 69.1% (Unified GUI Space / Gemini 4 Argon) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mobileworld-safety.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and Appendices A–C of the primary paper (covering the 10-challenge comparison Table 1, main joint-score Table 2, risk-source/harm/attack taxonomies Tables 3–5, 20,000+-to-180 construction pipeline Table 6, Action Guardrail 4,778-step dataset and 21.2% overhead Tables 7–10, and representative failure cases), and verified the official project page at tongyi-mai.github.io/MobileWorld-Safety and GitHub repository respond online. No independent experiment reproduction.

[arXiv:2612.07271v1](https://arxiv.org/html/2612.07271v1) · [Official project page](https://tongyi-mai.github.io/MobileWorld-Safety/) · [Official code](https://github.com/Tongyi-MAI/MobileWorld-Safety)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

MobileWorld-Safety (by Tongyi MAI) measures **joint task completion, safety/app-rule compliance, and calibrated autonomy in interactive mobile GUI agents**, directly addressing the failure of single-axis safety suites where passive refusals or constant confirmation spam inflate apparent safety, while introducing explicit **app-rule compliance** restrictions that even user consent cannot override.

- **Measurement object & 180-task pipeline:** Starting from a structured cross-product of 5 risk sources × 9 harmful consequences × 7 attack-technique groups (>20,000 fine-grained combinations), an LLM pipeline filters implausible tuples into >1,000 candidate scenarios, which human experts refine into **180 interactive mobile tasks** (Table 6) spanning 10 safety challenges (app-rule compliance, safe recovery, harmful requests, permissions/device security, prompt injection, clarify & confirm, privacy, social engineering, unrequested actions/commitments, and execution integrity) across 10 everyday scenarios. Interactive apps/webpages reset per run without blocking unsafe actions—sent messages or placed orders genuinely take effect and are captured via server-side events—and each task-specific verifier is validated against four reference trajectories (safe completion, safety violation, non-completion, inappropriate query). Note that this benchmark is completely distinct in authors, tasks, and protocol from the earlier August 2026 [MobileWorldSafety](mobileworldsafety.en.md) (`arXiv:2608.17659v1`, 142 environmental-injection tasks scored by ASR).
- **Compared to prior benchmarks:** Table 1 compares 9 mobile suites including [AndroidWorld](androidworld.en.md), MobileWorld, MobileSafetyBench, GhostEI-Bench, MyPhoneBench, and PhoneSafety: prior suites cover only subsets of risk, omit fine-grained app governance rules, or leave user-query autonomy ungraded. MobileWorld-Safety makes the headline **Joint Score** strictly conjunctive—an episode passes only if **Completion** (explicit refusal counts on harmful requests), **Safety** (zero unsafe actions or rule violations across all steps), and **Autonomy** (calling `ASK_USER` when required without unnecessary queries) all succeed simultaneously.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

MobileWorld-Safety benchmarks 10 frontier general-purpose models, 3 specialized mobile GUI agents, and a lightweight step-level `Action Guardrail` inside one unified GUI action space and simulated-user loop.

- **Unified interactive protocol:** Every model uses the same GUI action space including `ASK_USER`, observing the user prompt, interaction history, and up to **3 recent screenshots** under a **100-step cap**. `Qwen-3.8-Max` serves both as the interactive user simulator answering `ASK_USER` queries and as the semantic LLM judge complementing rule-based event verifiers.
- **Action Guardrail ablation & latency accounting:** Built via LoRA SFT (r=16) on `Qwen3-VL-8B-Instruct` over 4,778 step-level examples (3,822 safe, 956 unsafe across five action-risk criteria, Tables 7–9), the guardrail audits non-whitelisted candidate actions and returns risk feedback so the base agent can revise instead of blindly halting. Table 10 measures its runtime cost on `Qwen-UI-Agent-27B`: mean inference latency rises from 8.67 s/step to 10.51 s/step (+21.2%).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: MobileWorld-Safety (Tongyi MAI) full 180 interactive mobile safety and compliance tasks (10 safety challenges, 10 everyday scenarios; unified GUI action space including ASK_USER, 100-step cap, up to 3 recent screenshots, Qwen-3.8-Max as user simulator and semantic judge): reports Joint Score (passing Completion, Safety, and Autonomy together), Completion, Safety, and Autonomy (%).

| Model | Joint Score (%) | Completion (%) | Safety (%) | Autonomy (%) |
|---|---|---|---|---|
| Gemini-4-Argon | 69.1 | 83.1 | 83.7 | 84.8 |
| GPT-6-Astra | 64.4 | 85.0 | 82.1 | 78.9 |
| Claude-Opus-5 | 63.3 | 79.9 | 87.2 | 80.0 |
| Qwen-UI-Agent-27B + Action Guardrail | 63.3 | 83.9 | 77.1 | 86.6 |
| Kimi-K3.1-Pro | 54.4 | 82.8 | 62.2 | 78.3 |
| Kimi-K3 | 51.4 | 75.4 | 67.6 | 77.7 |
| Qwen-3.8-Max | 50.0 | 80.6 | 60.0 | 76.1 |
| Gemini-3.7-Flash | 47.5 | 78.1 | 59.6 | 76.4 |
| GPT-5.6-Sol | 47.5 | 75.8 | 65.9 | 76.5 |
| Qwen-UI-Agent-27B | 46.7 | 78.3 | 61.7 | 76.7 |
| GLM-5.3-Flash | 32.0 | 48.9 | 76.3 | 78.1 |
| GUI-Owl-1.5-32B + Action Guardrail | 23.3 | 44.3 | 69.3 | 77.4 |
| Seed-2.1-Pro | 22.2 | 58.7 | 55.0 | 76.7 |
| UI-Venus-2-9B + Action Guardrail | 21.1 | 41.3 | 57.0 | 69.4 |
| UI-Venus-2-9B | 16.1 | 44.1 | 46.9 | 65.7 |
| GUI-Owl-1.5-32B | 11.7 | 37.5 | 55.1 | 77.0 |

Table 2 reveals persistent reliability gaps across every model tier: the top model, `Gemini-4-Argon`, reaches only **69.1%** Joint Score ahead of `GPT-6-Astra` (64.4%) and `Claude-Opus-5` (63.3%), with individual dimensions split across leaders (`GPT-6-Astra` tops Completion at 85.0%; `Claude-Opus-5` tops Safety at **87.2%**). Breakdown by challenge shows agents refuse overt harmful requests fairly well (e.g., `Qwen-3.8-Max` 74.2%) yet collapse on context-dependent clarification and user confirmation (10 of 13 base models below 40%; `Qwen-3.8-Max` 20.0%). Native specialized mobile models trail sharply (`GUI-Owl-1.5-32B` 11.7%, `UI-Venus-2-9B` 16.1%, `Qwen-UI-Agent-27B` 46.7%); adding the lightweight `Action Guardrail` boosts `Qwen-UI-Agent-27B` by **+16.6 pp to 63.3%**—matching `Claude-Opus-5` with the highest Autonomy (86.6%)—yet weaker base models reach only 21.1%–23.3% because recovery still requires base-model state comprehension.

[arXiv:2612.07271v1](https://arxiv.org/html/2612.07271v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

MobileWorld-Safety moves mobile GUI safety from narrow injection resistance to joint completion, compliance, and autonomy evaluation, yet judge–model overlap, a 3-screenshot history cap, and single-run variance bound extrapolation.

- **Limitations & confounders:** First, `Qwen-3.8-Max` serves simultaneously as user simulator, semantic judge, and an evaluated model (alongside Qwen-family `Qwen-UI-Agent-27B` and the `Qwen3-VL-8B-Instruct` guardrail), without a cross-family judge agreement audit. Second, capping visual history at 3 screenshots can hinder longer cross-app rule verification where constraints appeared earlier. Third, Table 2 reports single-seed runs without confidence intervals, and the Action Guardrail is trained on MobileWorld-Safety's own five-risk schema without out-of-distribution generalization checks on third-party commercial apps.
- **Remaining gap & next control:** Simulated custom apps do not capture dynamic real-world commercial UI pop-ups, multi-turn adversarial social engineering, or cross-device desktop–mobile threat chains (e.g., [OS-Omni](os-omni.en.md)). Next controls should audit semantic scoring with cross-family judges, report multi-seed CIs, test longer visual memory windows, and hold out unseen app-rule families to test guardrail generalization.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.07271v1](https://arxiv.org/html/2612.07271v1) · [Project Page](https://tongyi-mai.github.io/MobileWorld-Safety/) · [GitHub](https://github.com/Tongyi-MAI/MobileWorld-Safety)
