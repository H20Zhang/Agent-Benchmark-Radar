# WindowsAgentArena: cloud-scalable real Windows 11 OS benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2024-09-12` · [Original source](https://arxiv.org/html/2409.08264)<br>
> **Navi (UIA + OmniParser) / GPT-4V-1106 — Overall SR (154 tasks): 19.5%** (best at release; Office 0.0% / Coding 27.3%); **Navi (UIA + OneOCR) / GPT-4o — Overall SR (154 tasks): 13.3%** (best GPT-4o config); **Human — Overall SR (154 tasks): 74.5%** (human reference)<br>
> <sub>Table 4, all 154 Windows 11 tasks across 6 domains, ablating UIA tree x visual parsers (Pytesseract+GroundingDINO / OneOCR / OmniParser) x 4 VLM backbones; human baseline is 74.5%. <em>Roughly two-thirds of tasks are ported from OSWorld Ubuntu (still using LibreOffice rather than commercial MS Office), and the benchmark lacks a centrally audited live leaderboard.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](windowsagentarena.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/windowsagentarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · ↗ Transition · `2024-09-12` |
| **Core Focus** | Cloud-parallelizable real Windows 11 OS agent benchmark of 154 execution-verified tasks across 11 Windows applications and 6 domains, introducing Docker-in-Azure parallel evaluation (~20 min full run) and the Navi multimodal agent. |
| **Evaluation Facets** | `Desktop OS control` · `Visual grounding and element localization` · `Environment state verification` · `Long-horizon UI planning` · `Documents and corpora` · `Web and live search` · `Code and research workspaces` · `Multimodal and GUI` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2409.08264) · [💻 Code](https://github.com/microsoft/WindowsAgentArena) · [🌐 Project](https://microsoft.github.io/WindowsAgentArena/) · [📊 Results JSON](../data/results/windowsagentarena.json) · [📚 Citations: 267](https://www.semanticscholar.org/paper/39c5b07079e3b92aca9629d7cce694f276b9d9c6) |
| **Related Benchmarks** | [OSWorld](osworld.en.md) · [OSWorld-Verified](osworld-verified.en.md) · [OSWorld-Science](osworld-science.en.md) · [TerminalWorld Multimodal](terminalworld-multimodal.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/windowsagentarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/windowsagentarena-light.svg" />
  <img alt="WindowsAgentArena primary-track score comparison chart (Success Rate (%))" src="../assets/charts/windowsagentarena-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 12 recorded entries · 3 backbone models · Best recorded: 19.5% (Navi (UIA + OmniParser) / GPT-4V) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/windowsagentarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the ICML 2025 paper Windows 11 Docker/Azure parallel architecture, complete 154-task list, Navi modality ablations (Table 4), human study (Tables 8–9), and Appendices A–D; verified the official Microsoft repo. No experiment reproduction.

[arXiv:2409.08264v2](https://arxiv.org/html/2409.08264) · [Official code](https://github.com/microsoft/WindowsAgentArena)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

WindowsAgentArena (Bonatti et al., Microsoft Research, ICML 2025) addressed OSWorld's Linux-centric focus (only 43 analytic Windows tasks) by building **154 execution-verified tasks inside a real Dockerized Windows 11 VM** spanning 11 apps across 6 domains: Office (43 Writer/Calc), Web Browsing (30 Edge/Chrome), Windows System (24 File Explorer/Settings), Coding (24 VS Code), Media & Video (21 VLC), and Windows Utilities (12 Notepad/Clock/Paint).

- **20-minute cloud-parallel VM infrastructure:** Packaging Windows 11 inside KVM-enabled Docker containers orchestrated across Azure ML parallel VMs cut full-suite runtime from half a day to **~20 minutes**—an architectural breakthrough explicitly credited by XLANG Lab for inspiring OSWorld-Verified's AWS 50x parallelization.
- **Compared to prior benchmarks:** Relative to Ubuntu-based OSWorld, WindowsAgentArena brought real Windows UI Automation (UIA) trees, Windows-native utilities (Edge, Settings, Paint, Notepad, Clock), and systematic screen-parser ablations (including Microsoft's `OmniParser`) via its **Navi** agent.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

WindowsAgentArena adapts OSWorld's JSON initial-state staging and device-state post-verification while running a rigorous 24-cell modality-by-model factorial ablation in Table 4.

- **Action space & reward types:** A custom `Computer` API exposes mouse (`move_id`/`move_abs`/clicks/scroll), keyboard, clipboard (`copy_text`/`copy_image`/`paste`), and OS window switching; evaluators query VM files, configs, or golden-image similarity for binary `{0, 1}` or continuous `[0, 1]` rewards.
- **Controlled 2x3x4 modality ablation:** Table 4 crosses UIA tree availability (on/off) x 3 screen-parsing stacks (`Pytesseract + Grounding DINO`, proprietary `OneOCR`, and `OmniParser`) x 4 VLMs (`Phi3-V`, `GPT-4o-mini`, `GPT-4o`, `GPT-4V-1106`) under matched settings—isolating perception gains from reasoning gains.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 4: Success rate (%) across all 154 WindowsAgentArena tasks by domain and Total, ablating Windows UIA tree access and three visual parsing pipelines (Pytesseract+Grounding DINO, OneOCR, OmniParser).

| Navi Observation Config & Model | Office (%) | Web (%) | Win Sys (%) | Coding (%) | Media (%) | Utils (%) | Total (%) |
|---|---|---|---|---|---|---|---|
| Human | 75.8 | 76.7 | 83.3 | 68.4 | 42.8 | 91.7 | 74.5 |
| UIA + OmniParser / GPT-4V-1106 | 0.0 | 27.3 | 33.3 | 27.3 | 30.3 | 8.3 | 19.5 |
| UIA + OneOCR / GPT-4o | 0.0 | 20.0 | 29.2 | 9.1 | 25.3 | 0.0 | 13.3 |
| UIA + OneOCR / GPT-4V-1106 | 0.0 | 26.3 | 16.7 | 17.4 | 19.3 | 0.0 | 13.1 |
| UIA + Pytesseract+GDINO / GPT-4V-1106 | 0.0 | 13.3 | 25.0 | 13.0 | 28.9 | 8.3 | 13.1 |
| No-UIA + OmniParser / GPT-4V-1106 | 2.3 | 23.6 | 20.8 | 8.3 | 20.0 | 0.0 | 12.5 |
| No-UIA + OneOCR / GPT-4V-1106 | 2.3 | 13.7 | 16.7 | 13.6 | 19.3 | 8.3 | 11.3 |
| UIA + Pytesseract+GDINO / GPT-4o | 0.0 | 10.0 | 29.2 | 8.3 | 14.6 | 0.0 | 9.8 |
| No-UIA + OmniParser / GPT-4o | 0.0 | 6.7 | 30.3 | 4.3 | 15.3 | 8.3 | 9.4 |
| UIA + OmniParser / GPT-4o | 0.0 | 13.7 | 29.2 | 0.0 | 10.3 | 0.0 | 8.6 |
| UIA + OneOCR / GPT-4o-mini | 0.0 | 7.3 | 20.8 | 8.3 | 9.8 | 0.0 | 7.3 |
| UIA + OneOCR / Phi3-V | 0.0 | 6.7 | 8.3 | 4.5 | 5.0 | 0.0 | 4.0 |

Source: [Table 4 (Section 4.2)](https://arxiv.org/html/2409.08264).

- **Synergy of UIA tree & OmniParser:** Table 4 shows pixel-only `GPT-4V-1106 + Pytesseract+GDINO` scoring just **8.6%**, rising to **13.1%** with the Windows UIA tree and reaching the release peak of **19.5%** with `UIA + OmniParser` (Windows System 33.3%, Media 30.3%, Web 27.3%, Coding 27.3%)—still far below the **74.5%** human baseline (avg 8.1 steps). Strikingly, 22 of 24 configurations scored **0.0%** across all 43 **Office** tasks.
- **Sensitivity & post-release climb:** Notably, `GPT-4V-1106` (19.5%) substantially outperformed `GPT-4o` (8.6%) under identical `UIA + OmniParser` overlays, underscoring model-specific sensitivity to dense SoM tags. Subsequent native GUI models (e.g., `UI-TARS-1.5-7B` reporting ~42.1% at 50 steps) pushed past 40%, yet WindowsAgentArena remains well below saturation.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

WindowsAgentArena pioneered cloud-scalable Windows evaluation, yet faces clear limitations in commercial-app realism and centralized leaderboard governance.

- **Limitations & confounders:** First, roughly two-thirds of tasks are ported from Ubuntu OSWorld and still use LibreOffice rather than native Microsoft Office (Word/Excel/PowerPoint) due to licensing. Second, the 74.5% human reference comes from a single casual Windows user across 1.5 hours without inter-annotator variance. Third, without an officially maintained centralized verification board like OSWorld-Verified, post-2024 method papers vary in step caps and subsets.
- **Remaining gap & next coordinate:** Expand native commercial Windows apps and cross-app enterprise security workflows under a centrally audited leaderboard, triangulating results alongside **OSWorld-Verified** and **ScreenSpot-Pro**.
<!-- EVIDENCE:limitations:END -->
