# OSWorld-Science: Computer-Use Agents for Learning and Operating Scientific Software

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-09-30` · [Original source](https://arxiv.org/html/2609.39903v1)<br>
> **Claude Fable 5.1 — Mean Partial Score (146 tasks): 73.7%** (release best (56.8% binary, 3 VOID)); **Claude Opus 5 — Mean Partial Score (146 tasks): 57.9%** (runner-up (46.6% binary)); **GPT-6 Astra — Mean Partial Score (146 tasks): 57.4%** (frugal top-tier (45.9% binary, 12.3K out tokens))<br>
> <sub>OSWorld-Science v2026.09 full 146 tasks (paper Section 4 / Fig. 3(b) and official results_146.json) across 12 VLMs at default reasoning effort. <em>83.6% (122/146) of tasks allow CLI execution, letting models bypass GUI in domains like statistics; uneven domain shares and 1920×1080 coordinate-frame mismatches strongly affect weaker models.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](osworld-science.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/osworld-science.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🔭 Frontier · `2026-09-30` |
| **Core Focus** | Evaluates computer-use agents on 146 scientist-designed tasks across 7 scientific domains and 14 specialized software suites (QuPath, ChemDraw, ASKCOS, SAS/R, OpenFOAM, ANSYS, QGIS, etc.) with artifact-based partial-credit verification and GUI/CLI harness ablations. |
| **Evaluation Facets** | `Desktop OS control` · `Visual grounding and element localization` · `Environment state verification` · `Long-horizon UI planning` · `Documents and corpora` · `Code and research workspaces` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Execution success` · `Trajectory quality` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.39903v1) · [💻 Code](https://github.com/DiscoAILab/OSWorld-Science) · [📦 Data](https://huggingface.co/datasets/SciAILab/OSWorld-Science-data) · [🌐 Project](https://discoailab.github.io/osworld-science-page/) · [📊 Results JSON](../data/results/osworld-science.json) · [📚 Citations: 8](https://www.semanticscholar.org/paper/5405a44e58f5674466ab15f4d717b55824b02141) |
| **Related Benchmarks** | [WindowsAgentArena](windowsagentarena.en.md) · [OSWorld](osworld.en.md) · [OSWorld-Verified](osworld-verified.en.md) · [TerminalWorld Multimodal](terminalworld-multimodal.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/osworld-science-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/osworld-science-light.svg" />
  <img alt="OSWorld-Science primary-track score comparison chart (Mean Partial Score (%))" src="../assets/charts/osworld-science-light.svg" width="100%" />
</picture>

<sub>Mean Partial Score (%) · 19 recorded entries · 12 backbone models · Best recorded: 73.7% (OSWorld-Science Harness / Claude Fable 5.1) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/osworld-science.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, 7-domain / 14-software task distribution, Section 4 results, Tables 1–25 ablations and failure audits; verified the official project page (`osciData.js` full 12-model payload), GitHub repo, and HuggingFace dataset respond online. No experiment reproduction.

[arXiv:2609.39903v1](https://arxiv.org/html/2609.39903v1) · [Official leaderboard (v2026.09, 146 tasks)](https://discoailab.github.io/osworld-science-page/) · [Official code](https://github.com/DiscoAILab/OSWorld-Science)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Relative to everyday desktop suites (OSWorld) and pure-CLI scientific suites (Terminal-Bench-Science), OSWorld-Science brings computer-use evaluation into real domain-scientist software suites by requiring agents to interpret specialized visual interfaces and produce quantitatively verifiable scientific artifacts.

- **7 scientific domains, 14 software suites, 146 expert tasks:** Co-designed with practicing scientists around high-value research workflows, the v2026.09 suite covers 146 tasks (expanded to 164 on GitHub): Chemistry 43 (29.5%, ChemDraw, ASKCOS, PDFViewer), Physics 31 (21.2%, OpenFOAM, ANSYS Fluent, CIAO+DS9), Medicine 26 (17.8%, QuPath pathology, Weasis, 3D Slicer), Statistics 20 (13.7%, SAS/R), Biology 18 (12.3%, EEGLAB, PyMOL/MNOVA), GIS 6 (4.1%, QGIS), and Linguistics 2 (1.4%, Praat).
- **Deterministic artifact partial credit & watermarking:** All 146 tasks require screenshot observations, with 122 (83.6%) supporting hybrid GUI+CLI actions and 24 (16.4%) strictly GUI-only. Execution-based graders directly parse molecular graphs, segmentation masks, FITS tables, CFD fields, GIS shapefiles, and Praat TextGrids on a `[0, 1]` partial-credit scale (with VOID runs scored 0) and embed contamination watermarks.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Twelve proprietary and open multimodal models are evaluated under default reasoning effort on the shared OSWorld scientific harness across all 146 tasks (GPT-5.6 sol omits 6 QGIS tasks).

- **Controlled harness sweeps (Tables 1–7):** On 23 QuPath pathology tasks (`QuPath-Bench`, 100-step cap), the authors run controlled sweeps over Claude Opus 5 and Sonnet 5 across reasoning effort (`low` → `max`: Opus 5 rises 42.7% → 59.7% at ~10× output tokens), screenshot history window (`w=1,3,5,10,15`, peaking at `w=10` = 57.0% for Opus 5), and six prompt languages (English, Chinese, Japanese, Spanish, French, Thai: Opus 5 spans 29.7% in Chinese to 53.1% in Japanese).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

OSWorld-Science v2026.09 full 146 tasks (default reasoning effort, VOID runs scored 0; paper Section 4 / Fig. 3(b) matched verbatim to official results_146.json): mean partial score (%), binary accuracy (%), VOID count, and mean output tokens/task.

| Model | Partial Score (%) | Binary Accuracy (%) | VOID Runs | Out Tokens/Task |
|---|---|---|---|---|
| Claude Fable 5.1 | 73.7 | 56.8 | 3 | 21020 |
| Claude Opus 5 | 57.9 | 46.6 | 9 | 80000 |
| GPT-6 Astra | 57.4 | 45.9 | 4 | 12298 |
| GPT-5.6 sol | 50.1 | 39.7 | 8 | 14044 |
| GPT-5.6 terra | 31.8 | 20.5 | 11 | 19006 |
| Kimi K3 | 30.2 | 22.6 | 58 | 109298 |
| Claude Sonnet 5 | 26.3 | 20.5 | 73 | 63844 |
| GPT-5.6 luna | 22.6 | 14.4 | 19 | 22515 |
| Gemini 3.1 Pro | 17.2 | 13.7 | 79 | 156737 |
| Qwen-CUA | 15.8 | 8.2 | 90 | 41189 |
| Qwen3.7-Plus | 15.2 | 8.2 | 93 | 29028 |
| MiniMax M3 | 13.0 | 6.8 | 84 | 27503 |

Source: [Paper Section 4 / Figure 3(b)](https://arxiv.org/html/2609.39903v1) and [Official v2026.09 leaderboard (`results_146.json`)](https://discoailab.github.io/osworld-science-page/).

- **What the comparison supports:** `Claude Fable 5.1` leads decisively at 73.7% partial score (56.8% binary, 3 VOID runs, ~21K out tokens), ahead of `Claude Opus 5` (57.9%) and frugal `GPT-6 Astra` (57.4% at ~12.3K out tokens). Per-domain breakdowns invert rankings sharply: chemistry caps out at ~44% (Fable 5.1) and ~39% (Opus 5), whereas GPT-6 Astra leads medical imaging and GIS (~69%) and scores 100% on linguistics yet drops to ~6% in chemistry.
- **No-deliverable collapse & CLI bypass:** Table 8 shows only 402/1,530 runs (26.3%) earn full credit, while **60.6% (667/1,100)** of non-full runs produce no graded artifact at all (90% in ANSYS, 73% in OpenFOAM). Table 14 reveals 214/240 statistics runs bypass SAS Studio/RStudio GUIs via shell commands, and Table 12 traces 18/53 GIS failures to `1920×1080` coordinate-frame mismatches in weaker models.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

OSWorld-Science pairs authentic scientific artifacts with rigorous trajectory forensics, yet domain imbalance and CLI shortcuts bound headline score interpretation.

- **Limitations & confounders:** First, task counts are skewed across domains (43 Chemistry vs 2 Linguistics), making micro-averages heavily chemistry-weighted. Second, 83.6% of tasks allow CLI access, letting strong models bypass scientific GUIs via shell scripts in statistics and OpenFOAM rather than demonstrating visual software mastery. Third, licensed software (ANSYS, Mnova) restricts full open trajectory release. Fourth, coordinate-frame miscalibration (`1920×1080`) severely depresses weaker models' visual grounding scores independent of scientific reasoning.
- **Remaining gap & next control:** Future evaluations should report domain-macro-averaged scores alongside strict GUI-only vs GUI+CLI tracks, verify standardized pixel coordinate prompts across models, and expand underrepresented domains and iterative simulation-analysis workflows.
<!-- EVIDENCE:limitations:END -->
