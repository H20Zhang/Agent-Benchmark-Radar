# Online-Mind2Web: 136-site live-web & WebJudge evaluation benchmark

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2025-04-02` · [Original source](https://arxiv.org/html/2504.01382)<br>
> **OpenAI Operator (CUA) — Human Eval SR: 61.3%** (best at release; WebJudge(o4-mini) 58.3%); **Claude Computer Use 3.7 — Human Eval SR: 56.3%** (runner-up; GPT-4o agents 28%–31%)<br>
> <sub>Table 2, initial release Human Evaluation SR (%) and WebJudge (GPT-4o / o4-mini / 7B) agreement across 300 live tasks on 136 websites for six frontier web agents. <em>By Dec 2026 the official human-verified leaderboard climbed to 97.7% (Hark Handoff) and 97.3% (Navigator n1.5), with open MolmoWeb2-27B at 72.7%; WebJudge o4-mini vs. GPT-6-Luna tracks must not be mixed.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](online-mind2web.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/online-mind2web.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · ↗ Transition · `2025-04-02` |
| **Core Focus** | Live-web evolution of Mind2Web comprising 300 audited, non-CAPTCHA tasks across 136 popular real websites (Easy/Medium/Hard) paired with independent human verification and the WebJudge key-screenshot auto-evaluator. |
| **Evaluation Facets** | `Web action execution` · `Visual grounding and element localization` · `Dynamic UI and safety robustness` · `Long-horizon UI planning` · `Web and live search` · `Multimodal and GUI` · `Answer quality` · `Execution success` · `Efficiency and cost` · `LLM judge` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2504.01382) · [💻 Code](https://github.com/OSU-NLP-Group/Online-Mind2Web) · [📦 Data](https://huggingface.co/datasets/osunlp/Online-Mind2Web) · [🏆 Leaderboard](https://huggingface.co/spaces/osunlp/Online_Mind2Web_Leaderboard) · [📊 Results JSON](../data/results/online-mind2web.json) · [📚 Citations: 224](https://www.semanticscholar.org/paper/e17d67990721add9597890e777cb337ef9a20973) |
| **Related Benchmarks** | [Odysseys](odysseys.en.md) · [WebVoyager](webvoyager.en.md) · [CAP](cap.en.md) · [VisualWebArena](visualwebarena.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/online-mind2web-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/online-mind2web-light.svg" />
  <img alt="Online-Mind2Web primary-track score comparison chart (Human-Verified SR (%))" src="../assets/charts/online-mind2web-light.svg" width="100%" />
</picture>

<sub>Human-Verified SR (%) · 21 recorded entries · 7 backbone models · Best recorded: 97.7% (Hark / Hark Handoff) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/online-mind2web.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper 300-task curation, WebJudge key-point/key-screenshot auto-evaluator, Tables 1–5 (including AgentRewardBench transfer), and Appendices A–H; parsed all official HuggingFace Space leaderboard CSVs (human, WebJudge o4-mini, and WebJudge GPT-6-Luna as of 2026-12-05). No experiment reproduction.

[arXiv:2504.01382v4](https://arxiv.org/html/2504.01382) · [Official code](https://github.com/OSU-NLP-Group/Online-Mind2Web) · [Official HF Leaderboard (2026-12-05)](https://huggingface.co/spaces/osunlp/Online_Mind2Web_Leaderboard)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

Online-Mind2Web (Xue et al., OSU NLP & UC Berkeley, Apr 2, 2025) confronted the 'illusion of progress' in web agents: auditing 650 original Mind2Web tasks showed **47%** were invalid or outdated, while WebVoyager's auto-evaluator suffered from severe false positives when agents hallucinated completion.

- **300 audited tasks across 136 live sites:** Filtering out ambiguous, obsolete, and strong-CAPTCHA tasks, the authors curated 167 verified + 24 rewritten Mind2Web tasks, 34 Mind2Web-Live tasks, and 75 new high-traffic tasks—spanning **136 unique websites across 12 domains** stratified into Easy, Medium, and Hard tiers by reference length.
- **Compared to prior benchmarks & WebJudge:** Relative to offline Mind2Web and 15-site WebVoyager, Online-Mind2Web scales live diversity ~9x and introduces three-stage **WebJudge** (extract key requirements -> filter key intermediate screenshots -> judge outcome from screenshots + action history), achieving **85.7%** (`o4-mini`) and **87.0%** (`WebJudge-7B`) human agreement vs. 73.9%–78.7% for WebVoyager's evaluator.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

The official Hugging Face Online-Mind2Web Leaderboard enforces rigorous multi-evaluator separation.

- **Separate human & auto-judge tracks plus verification flags:** The space maintains distinct CSVs for **Human-Verified** runs (audited by OSU NLP, Halluminate, and Careerflow.ai), **WebJudge (o4-mini)**, and **WebJudge (GPT-6-Luna)**, flagging vendor self-reports as `Verified=False` (e.g., `GPT-5.4` 92.8% and `Eko-V2` 78.0%—excluded from our verified tracks).
- **Google Search shortcut confounder:** Appendix Table B.3 shows permitting external Google Search lifts Browser-Use from 26% to 31% (+5pp), illustrating why navigation constraints and live-web evaluation dates must be tracked alongside scores.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: Initial release Human Evaluation SR (%) alongside WebJudge (GPT-4o, o4-mini, and WebJudge-7B) SR (%) and human Agreement Rate (AR %) across 300 live tasks on 136 websites.

| Web Agent | Human SR (%) | WebJudge(o4-mini) SR (%) | o4-mini AR (%) | WebJudge-7B SR (%) | 7B AR (%) |
|---|---|---|---|---|---|
| OpenAI Operator | 61.3 | 58.3 | 83.7 | 59.0 | 86.3 |
| Claude Computer Use 3.7 | 56.3 | 47.3 | 82.3 | 48.7 | 84.3 |
| SeeAct (GPT-4o) | 30.7 | 30.0 | 85.3 | 28.0 | 86.0 |
| Browser Use (GPT-4o) | 30.0 | 26.0 | 89.3 | 24.3 | 88.3 |
| Claude Computer Use 3.5 | 29.0 | 24.0 | 87.0 | 26.0 | 89.7 |
| Agent-E (GPT-4o) | 28.0 | 27.0 | 86.3 | 26.0 | 87.3 |

Source: [Table 2 (Section 4.2)](https://arxiv.org/html/2504.01382).

- **Deflating the 2025 '90% illusion':** Table 2 human evaluation dropped mainstream GPT-4o web frameworks to ~30% (`SeeAct` **30.7%**, `Browser Use` **30.0%**, `Claude 3.5 CUA` **29.0%**, `Agent-E` **28.0%**; Hard tier just 6.8%–14.9%), with only native computer-use models `OpenAI Operator` (**61.3%**) and `Claude 3.7 CUA` (**56.3%**) surpassing 55%.
- **Rapid 2025–2026 saturation on commercial systems:** Official human-verified scores surged rapidly: `Google Computer Use / Gemini 2.5` (**69.0%**, Sep 2025) -> `Navigator / n1-preview` (**78.7%**, Nov 2025) -> `ACT-2 / GPT-5.4` (**92.7%**, Aug 2026) -> `Navigator / n1.5-latest` (**97.3%**, Jun 2026) -> `Hark / Hark Handoff` (**97.7%**, 100% on Easy & Hard, Aug 2026). Open-weight `MolmoWeb2-27B` reached **72.7%** human-verified on Dec 2, 2026 (75.3% under WebJudge GPT-6-Luna), highlighting a ~25pp open-vs-closed frontier gap.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

Online-Mind2Web raised the bar for live-web benchmarking, yet 97.7% commercial saturation in 2026 exposes clear structural bounds.

- **Limitations & confounders:** First, all 300 tasks target non-login, non-CAPTCHA public browsing, omitting authenticated transactions, destructive state changes, and enterprise permissions. Second, submissions span 21 months (Mar 2025–Dec 2026) of continuous real-website drift across 136 domains. Third, even calibrated `WebJudge` caps at ~85%–87% human agreement, creating noise above 90%. Fourth, top proprietary systems (`Hark Handoff`, `Navigator n1.5`) do not disclose full multi-model orchestration or retry budgets.
- **Remaining gap & next coordinate:** Retain Online-Mind2Web on quarterly tracking—especially for open-weight web agents like `MolmoWeb2`—while pushing frontier web evaluation toward authenticated, transactional, multi-session, and safety-critical web workflows.
<!-- EVIDENCE:limitations:END -->
