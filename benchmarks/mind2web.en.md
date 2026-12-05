# Mind2Web: foundational generalist benchmark across real-world websites

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2023-06-09` · [Original source](https://arxiv.org/html/2306.06070)<br>
> **MindAct / Flan-T5-XL — Cross-Task Step SR: 52.0%** (Cross-Website 38.9% / Cross-Domain 39.6%); **MindAct / Flan-T5-L — Cross-Task Task SR: 7.1%** (best full-task exact match on Cross-Task)<br>
> <sub>Table 2, full Mind2Web test splits (Cross-Task, Cross-Website, Cross-Domain) using DeBERTa-v3-base candidate ranking + MindAct multiple-choice prediction; GPT-4* evaluated on 50-task subsets with top-10 candidates. <em>Offline single-reference matching penalizes valid alternative paths, and GPT-4* was evaluated only on 50-task subsets rather than the full test splits.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](mind2web.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/mind2web.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🏛️ Foundation · `2023-06-09` |
| **Core Focus** | First large-scale real-world generalist web agent dataset with 2,350 crowdsourced multi-step tasks across 137 real websites and 31 domains, introducing Cross-Task, Cross-Website, and Cross-Domain generalization splits. |
| **Evaluation Facets** | `Web action execution` · `Visual grounding and element localization` · `Web and live search` · `Offline execution traces` · `Execution success` · `Trajectory quality` · `Deterministic metric` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2306.06070) · [💻 Code](https://github.com/OSU-NLP-Group/Mind2Web) · [📦 Data](https://huggingface.co/datasets/osunlp/Mind2Web) · [🌐 Project](https://osu-nlp-group.github.io/Mind2Web/) · [📊 Results JSON](../data/results/mind2web.json) · [📚 Citations: 1,752](https://www.semanticscholar.org/paper/58f8925a8b87054ad0635a6398a7fe24935b1604) |
| **Related Benchmarks** | [IGG](igg.en.md) · [ScreenSpot](screenspot.en.md) · [VisualWebArena](visualwebarena.en.md) · [ScreenSpot-Efficiency](screenspot-efficiency.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/mind2web-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/mind2web-light.svg" />
  <img alt="Mind2Web primary-track score comparison chart (Cross-Task Step SR (%))" src="../assets/charts/mind2web-light.svg" width="100%" />
</picture>

<sub>Cross-Task Step SR (%) · 16 recorded entries · 3 backbone models · Best recorded: 52% (MindAct / Flan-T5-XL) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/mind2web.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the NeurIPS 2023 paper dataset construction, MindAct two-stage method, Tables 1–7, Limitations, and Appendices B–D; verified the official GitHub repo and HuggingFace dataset. No experiment reproduction.

[arXiv:2306.06070v3](https://arxiv.org/html/2306.06070) · [Official code](https://github.com/OSU-NLP-Group/Mind2Web) · [Official dataset](https://huggingface.co/datasets/osunlp/Mind2Web)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Mind2Web (Deng et al., NeurIPS 2023) broke web-agent research out of toy simulators (MiniWoB++ averaging 28 DOM elements; WebShop on a single store with 38 elements) onto 137 live production websites spanning 31 domains (5 top-level categories), curating 2,350 open-ended tasks averaging 1,135 raw HTML elements per page and 7.3 actions per trajectory.

- **Real-website snapshots & three-tier generalization:** Each episode pairs a high-level user goal with complete webpage DOM snapshots, screenshots, and verified `(Target Element, Operation)` traces (`Click`, `Type`, `Select Option`) collected via a two-stage Playwright annotator. Test splits explicitly separate **Cross-Task** (new tasks on seen sites), **Cross-Website** (unseen sites in seen domains), and **Cross-Domain** (entirely unseen domains).
- **Compared to prior benchmarks:** Relative to MiniWoB++ and WebShop, Mind2Web made noisy real-world HTML grounding and out-of-domain generalization measurable for the first time, while its offline single-trace limitation directly catalyzed self-hosted executable sandboxes (WebArena) and live-web evaluation (WebVoyager, Online-Mind2Web).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Evaluation relies on two-stage candidate filtering plus teacher-forced step-wise scoring, requiring careful tracking of preprocessing recall and subset differences.

- **HTML pruning & MindAct pipeline:** Heuristic visibility/semantic filtering reduces average elements per page from 1,135 to 580 (94.7% target recall on train), followed by a fine-tuned `DeBERTa-v3-base` candidate ranker and multiple-choice action prediction with fine-tuned `Flan-T5` (B/L/XL) or 3-shot LLMs (`GPT-3.5`, `GPT-4`).
- **Metrics & subset control:** Every step conditions on ground-truth action history and reports macro-averaged Element Accuracy, Operation F1, Step Success Rate (both element and operation correct), and strict full-task SR (all steps correct). Crucially, `GPT-4*` in Table 2 ran only on 50-task subsets per split with top-10 candidates; Appendix Table 7 provides matched 50-task comparisons showing preserved rankings but 4–7pp absolute shifts relative to full splits.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Macro-averaged Element Accuracy (Ele. Acc), Step Success Rate (Step SR), and full-task Success Rate (SR, %) across Cross-Task, Cross-Website, and Cross-Domain splits; GPT-4* uses 50-task subsets with top-10 candidates.

| Method & Model | Cross-Task Step SR (%) | Cross-Task SR (%) | Cross-Web Step SR (%) | Cross-Web SR (%) | Cross-Dom Step SR (%) | Cross-Dom SR (%) |
|---|---|---|---|---|---|---|
| Classification (DeBERTa-B) | - | - | - | - | - | - |
| Generation (Flan-T5-B) | 17.5 | 0.0 | 11.0 | 0.0 | 11.9 | 0.4 |
| MindAct w/ Flan-T5-B | 41.0 | 4.0 | 29.5 | 1.7 | 31.6 | 1.6 |
| MindAct w/ Flan-T5-L | 50.3 | 7.1 | 35.3 | 1.1 | 37.3 | 2.7 |
| MindAct w/ Flan-T5-XL | 52.0 | 5.2 | 38.9 | 5.1 | 39.6 | 2.9 |
| MindAct w/ GPT-3.5 | 17.4 | 0.8 | 16.2 | 0.6 | 18.6 | 1.0 |
| MindAct w/ GPT-4* | 36.2 | 2.0 | 30.1 | 2.0 | 26.4 | 2.0 |

Source: [Table 2 (Section 4.3)](https://arxiv.org/html/2306.06070).

- **Core quantitative findings:** Table 2 shows direct generation (`Flan-T5-B`) collapsing to near-zero full-task SR (0.0% / 0.0% / 0.4%), while two-stage `MindAct w/ Flan-T5-XL` lifts Step SR to **52.0%** (Cross-Task), **38.9%** (Cross-Website), and **39.6%** (Cross-Domain)—still exposing a **13.1pp generalization drop** on unseen websites and a tight 2.9%–7.1% full-task exact-match ceiling. Table 6 further shows zero-shot `Flan-T5-XL` scoring only 10.8% / 7.8% / 11.7%, demonstrating weak zero-shot HTML grounding in 2023 models.
- **Subsequent multimodal baselines:** Later visual-grounding works (e.g., SeeClick reaching 25.5% / 16.4% / 20.8% Step SR without HTML; Navi `GPT-4o Image+SoM` reaching 45.2% average Step SR in Bonatti et al. 2024) substantially narrowed the HTML-free gap, yet remained bounded by offline single-path evaluation.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

Mind2Web established real-website dataset curation, but its offline replay design means high Step SR does not establish closed-loop online web competence.

- **Limitations & confounders:** First, teacher-forced single-reference scoring rejects valid alternative paths and cannot evaluate closed-loop exploration or error recovery. Second, sites are predominantly U.S. English websites annotated via MTurk, limiting linguistic and regional generality. Third, baseline MindAct ignored rendered visual screenshots. Fourth, real websites drift rapidly: OSU's own 2025 Online-Mind2Web audit of 650 sampled Mind2Web tasks found **47%** were already invalid or had outdated ground-truth trajectories.
- **Remaining gap & next coordinate:** Treat offline Mind2Web as a historical grounding/ranking benchmark and training corpus; evaluate end-to-end online execution via **Online-Mind2Web** (live sites with human/WebJudge grading) and reproducible stateful sandboxes (**WebArena**, **VisualWebArena**).
<!-- EVIDENCE:limitations:END -->
