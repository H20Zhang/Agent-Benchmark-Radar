# WebArena: reproducible self-hosted web environment foundation

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2023-07-25` · [Original source](https://arxiv.org/html/2307.13854)<br>
> **GPT-4 (CoT, no UA hint) — Overall SR: 14.41%** (achievable 13.02% / unachievable 44.44%); **Human — Overall SR: 78.24%** (human reference)<br>
> <sub>Table 2, end-to-end task success rate (SR %) across all 812 WebArena tasks using accessibility-tree observations with CoT and unachievable-task (UA) hint ablations; human baseline is 78.24%. <em>Later live leaderboard highs above 86% incorporate custom coding/MCP harnesses or site-adapted workflows and differ substantially from the original paper's zero-shot browser-only protocol.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](webarena.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-gui) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/webarena.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Computer-Use & GUI Agents · 🏛️ Foundation · `2023-07-25` |
| **Core Focus** | Reproducible self-hosted Docker web benchmark spanning e-commerce, GitLab, Reddit-like forums, CMS admin, OpenStreetMap, and Wikipedia with 812 long-horizon tasks graded by programmatic state and functional correctness checks. |
| **Evaluation Facets** | `Web action execution` · `Cross-app workflow` · `Environment state verification` · `Long-horizon UI planning` · `Web and live search` · `Multimodal and GUI` · `Answer quality` · `Execution success` · `Deterministic metric` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2307.13854) · [💻 Code](https://github.com/web-arena-x/webarena) · [🌐 Project](https://webarena.dev/) · [🏆 Leaderboard](https://docs.google.com/spreadsheets/d/1M801lEpBbKSNwP-vDBkC_pF7LdyGU1f_ufZb_NWNBZQ/edit?usp=sharing) · [📊 Results JSON](../data/results/webarena.json) · [📚 Citations: 2,685](https://www.semanticscholar.org/paper/e41482f4ee984f17382f6cdd900df094d928be06) |
| **Related Benchmarks** | [OSWorld 2.0](osworld-2.en.md) · [OS-Omni](os-omni.en.md) · [WorkArena++](workarena-plus-plus.en.md) · [MyPCBench](mypcbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/webarena-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/webarena-light.svg" />
  <img alt="WebArena primary-track score comparison chart (Success Rate (%))" src="../assets/charts/webarena-light.svg" width="100%" />
</picture>

<sub>Success Rate (%) · 18 recorded entries · 10 backbone models · Best recorded: 86.1% (Narada AI Code) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/webarena.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the ICLR 2024 paper environment architecture, 812-task curation, programmatic reward functions, Tables 1–6, and error analysis; verified the official GitHub repo and live Google Sheet leaderboard (2026-12-05). No experiment reproduction.

[arXiv:2307.13854v4](https://arxiv.org/html/2307.13854) · [Official code](https://github.com/web-arena-x/webarena) · [Official WebArena Leaderboard (2026-12-05)](https://docs.google.com/spreadsheets/d/1M801lEpBbKSNwP-vDBkC_pF7LdyGU1f_ufZb_NWNBZQ/edit?usp=sharing)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

WebArena (Zhou et al., ICLR 2024) deploys four fully functional open-source web applications in self-hosted Docker containers—e-commerce (OneStopShop/Magento), collaborative coding (GitLab), social forums (Postmill/Reddit clone), and a CMS admin dashboard—paired with OpenStreetMap, offline Wikipedia, and utilities, curating 812 reproducible tasks from 241 templates.

- **Outcome-based functional verification:** Rejecting Mind2Web's rigid step-by-step trace matching, WebArena scores only functional task outcomes: information-seeking tasks (`r_info`) use `exact_match`, `must_include`, or `GPT-4` `fuzzy_match`, while navigation and content/configuration tasks (`r_prog`) programmatically inspect live URLs, backend databases, APIs, or DOM state. Unachievable tasks explicitly test abstention against hallucinated completion.
- **Compared to prior benchmarks:** WebArena simultaneously solves MiniWoB++'s synthetic simplicity and Mind2Web's offline non-interactivity, enabling free multi-tab exploration and error recovery inside a deterministic resettable cluster that became the field's canonical web-agent yardstick.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Fair comparison on WebArena requires strictly separating the original zero-shot browser protocol, the open community leaderboard, and standardized BrowserGym evaluations.

- **Observation & prompting sensitivity:** Original paper baselines observe linearized accessibility trees plus URLs over a 12-action Playwright interface. Table 2 demonstrates stark prompt sensitivity: adding an explicit unachievable-task hint boosts `GPT-4` unachievable accuracy from 44.44% to 77.78% but causes over-refusal on achievable tasks (13.02% down to 8.63%), lowering overall SR from 14.41% to 11.70%.
- **Leaderboard scaffold divergence:** The live official Google Sheet (55 entries as of 2026-12-05) spans browser-only agents, code/API hybrids (`Claude Code + GBOX MCP`, `Narada AI Code`), and site-adapted memory systems (`ColorBrowserAgent`). By contrast, the standardized BrowserGym harness evaluates general-purpose browser scaffolds (`GenericAgent / Claude 3.7 Sonnet` at 44.6%, `A3-Qwen3.5-9B` at 42.1%); mixing custom code-tool harnesses with browser-only runs confounds backbone comparison.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 2: End-to-end task success rate (SR %) across all 812 WebArena tasks split by achievable (SR_AC) and unachievable (SR_UA) intents under self-hosted Docker sites with accessibility-tree observations, ablating CoT and UA hint.

| Model & Prompt Configuration | Overall SR (%) | Achievable SR_AC (%) | Unachievable SR_UA (%) |
|---|---|---|---|
| text-bison-001 (CoT + UA hint) | 5.05 | 4.00 | 27.78 |
| GPT-3.5 (no CoT + UA hint) | 6.41 | 4.90 | 38.89 |
| GPT-3.5 (CoT + UA hint) | 8.75 | 6.44 | 58.33 |
| GPT-4 (CoT + UA hint) | 11.70 | 8.63 | 77.78 |
| GPT-3.5 (no CoT, no UA hint) | 5.10 | 4.90 | 8.33 |
| GPT-3.5 (CoT, no UA hint) | 6.16 | 6.06 | 8.33 |
| GPT-4 (CoT, no UA hint) | 14.41 | 13.02 | 44.44 |
| Human | 78.24 | 77.30 | 100.00 |

Source: [Table 2 (Section 5)](https://arxiv.org/html/2307.13854).

- **Launch baseline to 2026 saturation:** At release, `GPT-4 (CoT, no UA hint)` achieved just **14.41%** against a 78.24% human baseline, solving all variants on only 4 of 61 templates. Over three years the official leaderboard climbed rapidly: `OpenAI Operator` (58.1%, Jan 2025), `IBM CUGA` (61.7%, Feb 2025), `Claude Code + GBOX MCP` (68.0%, Oct 2025), `ColorBrowserAgent` (71.2%, Dec 2025), `OpAgent` (71.6%, Jan 2026), open-weights `WebTactix / DeepSeek-V3.2` (**74.3%**, Feb 2026), and `Narada AI Code` (**86.1%**, Sep 2026)—crossing both the 80% saturation threshold and the 78.24% human baseline.
- **What the scores support:** The 86.1% peak reflects full agentic systems equipped with code execution or site-adaptive orchestration rather than pure browser-only generalization (where BrowserGym generic scaffolds still sit around 42%–45%). Subsequent audits also flagged evaluator brittleness in substring matching and LLM `fuzzy_match`.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

WebArena has transitioned from an unsolved foundational yardstick to a saturated four-site benchmark where top scores heavily reflect custom code/tool scaffolding.

- **Limitations & confounders:** First, nearly all 812 tasks are solvable via text-only accessibility trees, leaving visual perception untested. Second, four fixed self-hosted sites invite site-specific workflow tuning, memorized heuristics, or API/code bypasses of the GUI. Third, `fuzzy_match` relies on a legacy LLM judge (`gpt-4-0613`) alongside brittle keyword rules that cause false negatives/positives. Fourth, static containers omit CAPTCHAs, dynamic layouts, and real-web drift.
- **Remaining gap & next coordinate:** Evaluate visually grounded web tasks on **VisualWebArena** (54.0% SOTA, still climbing), open live-web generalization on **Online-Mind2Web**, compositional enterprise reasoning on **WorkArena++**, and multi-app desktop OS control on **OSWorld-Verified**.
<!-- EVIDENCE:limitations:END -->
