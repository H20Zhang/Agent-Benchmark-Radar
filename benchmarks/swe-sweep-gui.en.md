# SWE-sweep-GUI

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-15` · [Original source](https://arxiv.org/html/2612.23840v1)<br>
> **Codex CLI · GPT-6.2-Astra (max) — Overall Discovery Rate (2,312 bugs): 13.06%** (Best overall (21.90% Sys & Data, median 2.4h / 320 calls; 2.47% at low)); **Claude Code · Claude Opus 5.5 (max) — Overall Discovery Rate (2,312 bugs): 7.61%** (Best in Claude Code (best open-weight Kimi K3.1 Pro 3.59%; ~22% union across all 21))<br>
> <sub>Table 2, overall 6-hour black-box bug discovery rate (%) across 110 Linux desktop GUI apps and 2,312 historical reference bugs over 21 configs of 11 frontier models. <em>Confounded harness split (Codex CLI for GPT vs Claude Code for others), recall-only headline metric without precision penalty, and frozen LLM report-matching judge.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-sweep-gui.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-sweep-gui.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-15` |
| **Core Focus** | Long-horizon black-box autonomous GUI software testing benchmark spanning 110 mature Linux desktop applications and 2,312 reproduced historical bugs under 6-hour Harbor VM budgets without source code; across 21 configs of 11 frontier models, top GPT-6.2-Astra (max) discovers only 13.06% of bugs, exposing test-scenario design, GUI control, and audiovisual perception bottlenecks. |
| **Evaluation Facets** | `Debugging and defect repair` · `Test generation and verification` · `Code and research workspaces` · `Multimodal and GUI` · `Retrieval quality` · `Execution success` · `Trajectory quality` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.23840v1) · [💻 Code](https://github.com/Einsia/SWE-sweep-GUI) · [📦 Data](https://huggingface.co/datasets/Einsia/SWE-sweep-GUI) · [📊 Results JSON](../data/results/swe-sweep-gui.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/88606dc7daae457dd063bf687b8243919036f694) |
| **Related Benchmarks** | [CyberPlayground](cyberplayground.en.md) · [VeilPRBench](veilprbench.en.md) · [LiveCodeBench](livecodebench.en.md) · [MedSWE-Bench](medswe-bench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-sweep-gui-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-sweep-gui-light.svg" />
  <img alt="SWE-sweep-GUI primary-track score comparison chart (Discovery Rate (%))" src="../assets/charts/swe-sweep-gui-light.svg" width="100%" />
</picture>

<sub>Discovery Rate (%) · 11 recorded entries · 10 backbone models · Best recorded: 13.06% (Codex CLI (max) / GPT-6.2 Astra) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-sweep-gui.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the complete primary paper HTML full text (arXiv:2612.23840v1 Sections 1–5 and Appendix A taxonomy, covering the 110-app 2,312-bug corpus Table 1, 11-model 21-config main results Table 2, 24-bug information-ladder ablation Table 3, human-vs-LLM judge Dice agreement Table 4, and four-axis bug taxonomy Tables 5–8), and verified the official GitHub repository and Hugging Face dataset online. No independent reproduction.

[arXiv:2612.23840v1](https://arxiv.org/html/2612.23840v1) · [Official benchmark & Harbor harness](https://github.com/Einsia/SWE-sweep-GUI) · [Official Hugging Face dataset](https://huggingface.co/datasets/Einsia/SWE-sweep-GUI)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

SWE-sweep-GUI measures **long-horizon black-box autonomous GUI software testing and bug discovery by coding agents**: given only a deployed Linux desktop application and its user manual—with no source code and no bug hints—the agent has 6 hours to decide what to test, design triggering workflows, judge anomalous behavior, and submit a structured bug report.

- **Peak-bug historical snapshots & four-axis taxonomy:** Curating mature open-source Linux GUI projects (median 2,950 GitHub stars), SWE-sweep-GUI spans **110 applications** balanced across four domains—Engineering & Scientific Computing (26 apps / 555 bugs, e.g., LibreCAD, ParaView), Graphics & Multimedia (28 / 505, e.g., Godot Engine, HandBrake), Office & Documents (28 / 736, e.g., Zotero, Gnumeric), and System & Data Management (28 / 516, e.g., KeePassXC, DB Browser for SQLite). Using SZZ commit tracing to pin each app to the exact commit SHA where coexisting historical bugs peak, the authors reproduce and confirm **2,312 reference bugs** on Linux (91.7% sourced from real issues, PRs, commits, or release notes). Tables 5–8 annotate every bug across 11 functional contracts, 9 symptoms (only 6.1% crashes vs 27.6% wrong results, 24.4% failed actions, 24.0% missing data, 17.0% rendering/audio glitches), 4 reproduction paths (33.0% GUI-only, 41.1% GUI+script), and 7 testing capabilities (80.5% input design, 48.7% data verification, 33.5% state tracking, 24.5% precise GUI control, 23.0% visual/audio perception).
- **Compared to prior benchmarks:** Unlike issue-given bug-fixing suites such as [SWE-bench](swe-bench.en.md), [SWE-bench Multimodal](swe-bench-multimodal.en.md), and [TestSuiteBench](testsuitebench.en.md), source-available discovery suites like SWE-sweep and [CyberPlayground](cyberplayground.en.md), or synthetic web/navigation GUI benchmarks, SWE-sweep-GUI shifts evaluation from executing predetermined tests or reading source code to open-ended black-box test-scenario design on real, long-evolving desktop software.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

SWE-sweep-GUI pairs isolated Harbor virtual machines with a standardized eight-field bug report schema and human-validated semantic judging to score open-ended 6-hour black-box testing quantitatively.

- **6-hour black-box VM protocol & metric:** Each task runs offline inside a Harbor VM where reading or decompiling source code is forbidden, granting up to **6 hours** of autonomous exploration (main configs run a median of 2.4–5.4 hours and 320–660 tool calls). Agents file structured eight-field bug reports (title, preconditions, repro steps, expected behavior & basis, actual behavior, impact, reproducibility), scored by overall **Discovery Rate DR = Σ K_a / 2,312** and per-domain rates.
- **Model matrix & judge validation:** Table 2 evaluates **11 frontier models across 21 model × harness × effort configurations** (2,310 runs total; GPT models use Codex CLI while all 8 other models use Claude Code; 5 models sweep low/high/max effort). Table 4 validates automated bug matching on 40 sampled reports covering 413 reference bugs: inter-human micro-Dice spans **95.24%–98.41%**, `GPT-6-Sol` vs humans reaches **94.57%–95.66%**, `Claude Opus 5.5` vs humans reaches **94.45%–96.03%**, and inter-LLM Dice is 92.32%.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2 (arXiv:2612.23840v1, all 110 mature Linux desktop GUI applications and 2,312 reproduced historical reference bugs under a 6-hour offline black-box testing budget without source code): per-domain discovery rates across Eng. & Sci. (555), Graph. & Media (505), Office & Docs (736), Sys. & Data (516), and overall discovery rate (%) for the primary (highest-effort) configuration of all 11 evaluated models.

| Configuration | Harness | Eng. & Sci. (%) | Graph. & Media (%) | Office & Docs (%) | Sys. & Data (%) | Overall (%) |
|---|---|---|---|---|---|---|
| GPT-6.2-Astra (max) | Codex CLI | 11.71 | 11.09 | 9.24 | 21.90 | 13.06 |
| GPT-6.2-Sol (max) | Codex CLI | 7.21 | 7.72 | 8.02 | 22.29 | 10.94 |
| Claude Opus 5.5 (max) | Claude Code | 5.05 | 4.95 | 4.62 | 17.25 | 7.61 |
| Claude Sonnet 5.5 (max) | Claude Code | 3.60 | 4.36 | 2.45 | 9.69 | 4.76 |
| Kimi K3.1 Pro (max) | Claude Code | 2.16 | 2.57 | 2.17 | 8.14 | 3.59 |
| Tencent HY4 (high) | Claude Code | 2.52 | 1.98 | 1.90 | 7.17 | 3.24 |
| DeepSeek-V4.1-Flash-1017 (max) | Claude Code | 3.24 | 1.78 | 1.22 | 4.65 | 2.60 |
| Qwen4 Max (xhigh) | Claude Code | 1.80 | 1.39 | 1.36 | 4.26 | 2.12 |
| Doubao-Seed-Evolving-1105 (high) | Claude Code | 0.72 | 0.99 | 1.22 | 3.68 | 1.60 |
| GPT-6-Luna (max) | Codex CLI | 0.36 | 0.79 | 0.41 | 3.10 | 1.08 |
| GLM 5.3 Flash (max) | Claude Code | 0.90 | 0.20 | 0.82 | 2.13 | 0.99 |

SWE-sweep-GUI exposes an enormous frontier gap in autonomous software testing: leading `GPT-6.2-Astra (max)` uncovers just **13.06%** of reference bugs, `GPT-6.2-Sol (max)` reaches **10.94%**, `Claude Opus 5.5 (max)` reaches **7.61%**, and all eight remaining models fall below **5%**; pooling all 21 configurations covers only ~**22%** of reference bugs, leaving nearly 80% undiscovered by any system. Reasoning effort lifts discovery monotonically (e.g., `GPT-6.2-Astra`: 2.47% low → 8.35% high → 13.06% max; `Claude Sonnet 5.5`: 0.61% → 2.25% → 4.76%), yet sheer runtime does not explain the gap (`GPT-6.2-Astra` leads in a median 2.4h / 320 calls while 5.4h / 600-call open models remain under 4%). Two diagnostics isolate the core failure modes: (1) the **information-ladder ablation (Table 3, 24 target bugs)** rises from 4.2%/0.0% open-ended to only **25.0%/16.7%** when revealing the target functional area, jumping to **91.7%/70.8%** only when the concrete triggering scenario is supplied—pinpointing test-scenario design as the primary bottleneck; and (2) **capability profiling (Section 3.3)** shows agents excel on artifact/data verification (`GPT-6.2-Astra` 19.5%) while struggling severely on precise GUI control (6.7%) and visual/audio perception (7.7%).

[arXiv:2612.23840v1](https://arxiv.org/html/2612.23840v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

SWE-sweep-GUI establishes a stark, real-world benchmark for shifting coding agents from executing tests to designing tests, yet harness assignment, LLM-based report matching, and recall-only scoring define key limits.

- **Limitations & confounders:** Harness assignment is coupled with model family (`Codex CLI` for GPT models vs `Claude Code` for the remaining eight models), and highest available reasoning tiers differ across providers (`max`, `xhigh`, `high`). Headline scoring measures recall against the 2,312 historical reference bugs without penalizing false-positive reports or crediting uncataloged novel bugs; although Table 4 validates 94.5%–96.0% human–LLM Dice on 40 reports, full-scale judging over 2,310 6-hour trajectories relies on frozen LLM judges with residual ~4%–8% disagreement, runs once per config/app, and uses public historical issues where prior project familiarity cannot be fully ruled out.
- **Remaining gap & next control:** Precision/false-positive control, executable GUI regression-script generation, non-Linux desktop/mobile ecosystems, networked multi-user state, and end-to-end "discover → reproduce → verify patch" QA loops remain unmeasured. Next controls should evaluate precision–recall jointly under a matched GUI harness, require executable reproduction scripts, and add post-cutoff release snapshots.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.23840v1](https://arxiv.org/html/2612.23840v1) · [GitHub](https://github.com/Einsia/SWE-sweep-GUI) · [Dataset](https://huggingface.co/datasets/Einsia/SWE-sweep-GUI)
