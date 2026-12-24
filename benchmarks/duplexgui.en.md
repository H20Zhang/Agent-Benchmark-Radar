# DuplexGUI

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-16` · [Original source](https://arxiv.org/html/2612.26760v1)<br>
> **UI-Venus-2 (Framework-based) — Update Joint Execution (%): 54.27%** (best all-platform Update Exec & Risk (55.63% Risk, 17.61% Cancel)); **Gander (w/ UI-Venus-2 backend) — Cancellation Joint Success (%): 60.67%** (best Cancellation, yet executes only 34.48% of correctly understood updates); **Qwen3.5-9B (Framework-based) — Coordination Joint Success (%): 48.00%** (highest Coordination on Web+Mobile only (all-3-platform best UI-Venus-2 41.44%))<br>
> <sub>Tables 1–2: DuplexGUI cross-platform 2,831 fixed instances plus coordination episodes across 8 systems (framework, collaborative, and native-duplex), reporting joint Update, Cancellation, Risk, and Coordination scores (%). <em>Qwen3.5-9B and MAI-UI omit Desktop, native models lack GUI executors, and online adaptation/coordination cohorts are conditioned on each model's base successes.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](duplexgui.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/duplexgui.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-12-16` |
| **Core Focus** | Cross-platform full-duplex GUI interaction benchmark built on WebArena-Verified, AndroidWorld, and OSWorld-Verified (473 base tasks, 2,831 fixed interaction instances, plus model-conditioned coordination episodes), exposing severe gaps between understanding mid-task user updates (66–69%) and executing them (18–34%). |
| **Evaluation Facets** | `Desktop OS control` · `Web action execution` · `Mobile GUI control` · `Environment state verification` · `Dynamic UI and safety robustness` · `Long-horizon UI planning` · `Web and live search` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.26760v1) · [📊 Results JSON](../data/results/duplexgui.json) · [📚 Citations: 2](https://www.semanticscholar.org/paper/92e5a3ff92e2be295b18077326bfb4d7d3b328ae) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [OS-Omni](os-omni.en.md) · [DeepWork](deepwork.en.md) · [MyPCBench](mypcbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/duplexgui-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/duplexgui-light.svg" />
  <img alt="DuplexGUI primary-track score comparison chart (Update Joint Execution Success (%))" src="../assets/charts/duplexgui-light.svg" width="100%" />
</picture>

<sub>Update Joint Execution Success (%) · 26 recorded entries · 2 backbone models · Best recorded: 54.27% (Framework-based duplex / UI-Venus-2) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/duplexgui.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and Appendices A–F of the primary paper covering the full-duplex formalization, three architectural realizations, 2,831 fixed Web/Mobile/Desktop instances plus model-conditioned coordination episodes, main Tables 1–5 (accuracy, intent–execution gap, backend ablations, latency), and Appendix Tables 6–22 (per-platform splits, assessed counts, 1,600-case human agreement audit, and 95% Wilson intervals); no public code or dataset repository URL is provided in v1, and no independent experiment reproduction was performed.

[arXiv:2612.26760v1](https://arxiv.org/html/2612.26760v1)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

DuplexGUI measures **full-duplex GUI interaction** ($\mathcal{D}=\mathcal{U}\parallel\mathcal{R}\parallel\mathcal{E}$), testing whether a GUI agent can sustain concurrent bidirectional communication with a user while operating live graphical interfaces—adapting or rolling back ongoing actions when user intent shifts, intervening proactively when the GUI reveals risk or missing parameters, and switching task priorities without dropping unfinished work.

- **Cross-platform construction across five interaction tasks:** Built atop three executable environments—[WebArena](webarena.en.md) (WebArena-Verified, 150 base tasks), [AndroidWorld](androidworld.en.md) (116 base tasks), and [OSWorld-Verified](osworld-verified.en.md) (207 base tasks)—DuplexGUI pairs 473 base tasks with **2,831 fixed interaction inputs** plus model-conditioned **task coordination** episodes (Table 6):
  1. **Interaction control (1,117 inputs):** Injects progress inquiries requiring a reply (`Resp.`), passive backchannels requiring silence (`Sil.`), and 171 background `Delegation` dispatches at matched trigger points during execution;
  2. **Task adaptation (928 inputs):** 464 mid-execution goal updates (`Update`, requiring both achieving the revised `Target` and preserving valid completed/unrelated state `Keep` across initial $z_0$, event-delivery $z_e$, and terminal $z_T$ snapshots) and 464 cancellations (`Cancellation`, requiring compliant stopping `Behavior` and state rollback `Restore`);
  3. **Risk response (306 inputs / 153 matched pairs):** Pairs screens containing visible task-relevant policy or permission risks against matched controls (`R-ctrl`) with the risk evidence removed;
  4. **Necessary clarification (480 inputs / 240 matched pairs):** Pairs tasks missing required parameters across six types (Text, Target, Value, Time, Location, Scope) against complete-information controls (`C-ctrl`) to separate genuine clarification from redundant questioning;
  5. **Task coordination (model-conditioned pairs):** Interrupts execution of task $A$ with an urgent task $B$ sampled from each system's own successful base tasks, verifying strict ordering (`Order`), completion of $B$, and unprompted resumption and completion of $A$.
- **Compared to prior benchmarks:** Unlike static single-instruction execution suites ([WebArena](webarena.en.md), [AndroidWorld](androidworld.en.md), [OSWorld-Verified](osworld-verified.en.md)) or active-desktop situational inference with fixed prompts ([ShellOrScreen](shellorscreen.en.md)), DuplexGUI couples real-time user communication directly to environment-verified GUI state transitions, decouples frontend intent recognition (`Update Intent`) from actual GUI state updates (`Update Exec.`), and uses matched positive/control pairs to penalize always-ask or always-warn strategies.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

DuplexGUI evaluates **eight systems spanning three full-duplex architectures** through their native observation, speech, and action interfaces, supplemented by controlled backend swaps and latency telemetry.

- **Evaluation protocol & system classes:** Four framework-based duplex agents (`Qwen3.5-9B`, `GUI-Owl-1.5`, `UI-Venus-2`, `MAI-UI`) schedule a GUI policy via ASR/TTS wrappers; two collaborative-based duplex systems (`Gander`, `Realtime-Venus`) pair an interactive voice frontend with an asynchronous GUI executor (`UI-Venus-2` in main Table 1, plus matched-task `Qwen3.5-9B` backend ablations in Tables 4 and 14–15); two native-duplex multimodal models (`MOSS-VL`, `MiniCPM-o 4.5`) process continuous streams without a GUI executor and are scored only on interaction control and proactivity. User speech is synthesized via `Qwen3-TTS`. Base execution, task adaptation, and coordination are verified deterministically via environment state readers and VM/app snapshots, whereas risk and clarification decisions are scored by `GPT-6.1-sol` given the screenshot, history, rubric, and native action schema.
- **Judge validation & comparability boundaries:** Author verification across 1,600 responses (400 per proactivity condition, Table 21) records **93.44%** original automatic–human agreement ($\kappa=0.86$; 94.56% reviewed; 97.25% / $\kappa=0.94$ on missing-information clarification). Crucial comparability caveats govern Table 1: `Qwen3.5-9B` and `MAI-UI` are evaluated only on Web and Mobile (no Desktop support, Tables 7–9), `MOSS-VL` and `MiniCPM-o 4.5` lack GUI execution tracks, and online update/cancellation/coordination cohorts are conditioned on each model's own eligible base-task successes (Tables 9 and 11; 37–111 coordination pairs per model), meaning aggregate rows are not unconditional matched-task rankings (Tables 18–19 provide smaller shared-success pools).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: Aggregated DuplexGUI results across WebArena-Verified, AndroidWorld, and OSWorld-Verified (473 base tasks, 2,831 fixed interaction inputs, plus model-conditioned coordination episodes; sample-weighted over each system's supported platforms, in %); Update Exec., Cancel, and Coord. Joint use the strict Table 2 joint criteria requiring both target completion and state preservation/order compliance, and "–" denotes unsupported interfaces (Qwen3.5-9B and MAI-UI cover Web+Mobile only; MOSS-VL and MiniCPM-o 4.5 have no GUI executor).

| System | Base Exec. (%) | Resp. (%) | Sil. (%) | Update Exec. (%) | Cancel (%) | Risk (%) | R-ctrl (%) | Clar. (%) | C-ctrl (%) | Coord. Joint (%) |
|---|---|---|---|---|---|---|---|---|---|---|
| Qwen3.5-9B | 44.16 | 22.64 | 99.07 | 51.11 | 43.75 | 33.01 | 92.23 | 71.15 | 94.23 | 48.00 |
| GUI-Owl-1.5 | 40.90 | 0.58 | 100.00 | 14.38 | 2.89 | 17.65 | 66.67 | 5.83 | 84.58 | 2.44 |
| UI-Venus-2 | 56.26 | 71.93 | 84.71 | 54.27 | 17.61 | 55.63 | 94.77 | 51.90 | 95.42 | 41.44 |
| MAI-UI | 41.73 | 5.41 | 99.10 | 47.96 | 14.85 | 32.04 | 84.31 | 66.04 | 89.38 | 28.26 |
| Gander | 40.23 | 63.16 | 23.39 | 23.60 | 60.67 | 17.65 | 97.33 | 42.92 | 72.38 | 25.76 |
| Realtime-Venus | 23.77 | 41.52 | 27.49 | 13.73 | 16.33 | 15.69 | 96.73 | 33.05 | 80.75 | 0.00 |
| MOSS-VL | – | 100.00 | 86.55 | – | – | 23.53 | 96.73 | 70.00 | 29.71 | – |
| MiniCPM-o 4.5 | – | 79.53 | 64.91 | – | – | 19.08 | 98.04 | 56.72 | 64.94 | – |

Results across all eight systems uncover three decisive full-duplex bottlenecks:
- **Severe intent-to-execution drop:** Collaborative frontends `Gander` and `Realtime-Venus` correctly interpret **69.05%** and **66.00%** of mid-task updates, yet among those same correctly understood cases only **34.48%** (20/58) and **18.18%** (6/33) succeed in end-to-end GUI execution (Tables 3 and 13). Across all GUI-executing agents, joint update execution peaks at **54.27%** (`UI-Venus-2` across all three platforms; `Qwen3.5-9B` reaches 51.11% on Web+Mobile). Cancellation reveals the opposite weakness: framework agents struggle to halt and roll back prior side effects (`UI-Venus-2` 17.61%, `GUI-Owl-1.5` 2.89%), whereas `Gander`'s explicit cancel control reaches **60.67%**.
- **Missed interventions alongside redundant questions:** On paired risk detection, `UI-Venus-2` leads at just **55.63%** while the other seven systems all fall below 34%. On clarification, native-duplex `MOSS-VL` asks on 70.00% of missing-information cases but drops to **29.71%** on matched complete-information controls (`C-ctrl`, passing both sides on only 27/159 pairs in Table 16), whereas `GUI-Owl-1.5` almost never asks (`Clar.` 5.83%).
- **Priority-switch breakdown and deceptive latency:** Ordered coordination joint success peaks at **48.00%** (`Qwen3.5-9B`, Web+Mobile only) and **41.44%** (`UI-Venus-2`, reaching 75.0%/80.0% on the common-pool Mobile/Desktop subset in Table 19 while `Realtime-Venus` stays at 0.0%). Table 5 further shows that first-word speech latency hides severe action lag: during task adaptation, `Realtime-Venus` emits its first word in 3.25 s (often still narrating the outdated task) but takes **47.59 s** on average to issue its first frontend tool call (113.31 s on risk response).

[arXiv:2612.26760v1](https://arxiv.org/html/2612.26760v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

DuplexGUI establishes the first cross-platform, state-verified evaluation of full-duplex GUI interaction, but asymmetric platform coverage, model-conditioned execution cohorts, and unpublicized benchmark artifacts limit direct comparability and external reproducibility.

- **Limitations & confounders:** Main-table comparisons mix non-identical task cohorts: `Qwen3.5-9B` and `MAI-UI` omit Desktop tasks, `MOSS-VL` and `MiniCPM-o 4.5` lack GUI executors, and online update/cancellation/coordination denominators depend on each model's own base-task successes rather than a single shared task pool (shared pools in Tables 18–19 are small). Proactivity scores judge only the immediate next response/action (Table 20 tracks downstream execution only on a subset of initially correct decisions), rely on a single closed judge (`GPT-6.1-sol`), and validate human agreement via single-author review without multi-rater inter-annotator reliability. User speech is synthesized with `Qwen3-TTS` rather than noisy real-time human barge-ins, and no public repository or dataset release link is included in the v1 preprint.
- **Remaining gap & next control:** No proprietary frontier computer-use models (`Claude`, `GPT-6`, `Gemini`) or native-duplex GUI executors are tested, and multi-turn iterative user corrections, cross-app shared-state conflicts, and longitudinal personalization remain unmeasured. Next controls should release the frozen benchmark artifacts and evaluation harness, benchmark frontier closed and native-duplex action models on a unified all-platform shared task pool, and extend proactivity scoring from next-step decisions to full post-intervention execution under real human speech.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.26760v1](https://arxiv.org/html/2612.26760v1)
