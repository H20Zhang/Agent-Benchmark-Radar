# GAIA: A Foundational Benchmark for General AI Assistants

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2023-11-21` · [Original source](https://arxiv.org/html/2311.12983)<br>
> **Human annotators — Overall Accuracy: 92%** (human reference (L1 93.9 / L2 91.8 / L3 87.3)); **GPT-4 + plugins* — Overall Accuracy: 15%** (initial best system (L1 30.3 / L2 9.7 / L3 0.0)); **AutoGPT (GPT-4) — Level 1 Accuracy: 14.4%** (L2 0.4% / L3 0.0%)<br>
> <sub>Paper Table 4 and Abstract across 466 questions (Level 1: 146, Level 2: 245, Level 3: 75), quasi-exact match for initial baselines and human annotators. <em>GPT-4 + plugins* relied on manual plugin selection and non-reproducible closed endpoints; while live 2026 multi-model ensembles now reach 94.35%, they are not directly comparable to controlled single-model baselines.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](gaia.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-tool) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/gaia.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Tool-Use & Enterprise Workflows · 🏛️ Foundation · `2023-11-21` |
| **Core Focus** | Evaluates general AI assistants on 466 real-world, conceptually simple yet multi-step questions requiring web browsing, multimodal file reading, code execution, and tool coordination graded by quasi-exact match. |
| **Evaluation Facets** | `Function and API calling` · `Workplace automation` · `Documents and corpora` · `Web and live search` · `Multimodal and GUI` · `Multi-source and heterogeneous data` · `Answer quality` · `Execution success` · `Efficiency and cost` · `Deterministic metric` · `Human evaluation` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2311.12983) · [📦 Data](https://huggingface.co/datasets/gaia-benchmark/GAIA) · [🏆 Leaderboard](https://huggingface.co/spaces/gaia-benchmark/leaderboard) · [📊 Results JSON](../data/results/gaia.json) · [📚 Citations: 1,507](https://www.semanticscholar.org/paper/ab8169d6e4dfabfe7c30ebec1bb871bf3e1551cd) |
| **Related Benchmarks** | [AssistantBench](assistantbench.en.md) · [MCP-Bench](mcp-bench.en.md) · [MCP-Universe](mcp-universe.en.md) · [FrontierCowork](frontiercowork.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/gaia-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/gaia-light.svg" />
  <img alt="GAIA primary-track score comparison chart (GAIA Test Accuracy (%))" src="../assets/charts/gaia-light.svg" width="100%" />
</picture>

<sub>GAIA Test Accuracy (%) · 23 recorded entries · 8 backbone models · Best recorded: 94.35% (Keen AgenticOS V1.1 (DeepSeek/Kimi/Claude) / Multi-model ensemble) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/gaia.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read the primary paper method, three-level question design, double-validation statistics, Tables 1–4, and Sections 5–6 discussion/limitations; directly fetched and audited the official HuggingFace GAIA leaderboard dataset (4,261 Test rows and 96 Validation rows). No experiment reproduction.

[arXiv:2311.12983](https://arxiv.org/html/2311.12983) · [Official HF GAIA Leaderboard (verified 2026-12-05)](https://huggingface.co/spaces/gaia-benchmark/leaderboard)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## What changes in the measurement

GAIA (General AI Assistants; Meta, Hugging Face, and AutoGPT) established the modern foundation for general multi-tool assistant evaluation by targeting questions that are conceptually straightforward for humans yet require real-world web browsing, multimodal file reading, code execution, and multi-step tool coordination.

- **Three difficulty levels & double validation:** The corpus contains **466** human-authored tasks (165 public Validation + 301 hidden-answer Test) across Level 1 (146 tasks, <=5 steps, single tool), Level 2 (245 tasks, 5–10 steps, multi-tool coordination), and Level 3 (75 tasks, long-horizon open-ended research). From 623 drafts independently verified by two annotators each (1,246 annotations), 68% passed consensus filtering, establishing a **92%** human baseline (L1 93.9%, L2 91.8%, L3 87.3%).
- **Deterministic quasi-exact match:** Every task has a single unambiguous factual answer (number, short string, or comma-separated list), enabling fast, judge-free quasi-exact-match scoring with type-specific normalization.
- **Compared to prior benchmarks:** Moving beyond static exam datasets (MMLU/ToolQA) and brittle REST-API wrappers (ToolBench), GAIA unified live web search, PDF/spreadsheet/image/audio attachments, and code execution behind a hidden test leaderboard that tracked agent progress across 2024–2026.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Official scoring runs on HuggingFace Spaces against the 301 hidden-answer Test questions (L1 93, L2 159, L3 49), while the 165 Validation questions and answers remain public for development.

- **Strict Test vs. Validation separation:** Because public Validation answers carry contamination and overfitting risk (with unattributed anonymous entries reaching 99.39%), our primary track strictly records verified 301-task hidden Test submissions, isolating the Validation split and 2023 paper Table 4 baselines on separate secondary tracks.
- **Unconstrained system-level protocol:** GAIA intentionally leaves the model stack, search APIs, browser tools, multi-model routing, and monetary budget unconstrained, checking only the normalized `FINAL ANSWER`. Leaderboard rankings therefore capture end-to-end system ceilings—for instance, single-backbone `Langfun Agent v4.0 (Gemini 3 Pro)` scores 78.07%, whereas every >93% entry in 2026 relies on multi-family model ensembles.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Official HuggingFace GAIA 2023 Test leaderboard (301 hidden-answer tasks: L1 93, L2 159, L3 49; quasi-exact match, verified 2026-12-05), paired with the 2023 paper baselines for historical progression.

| System / Model | Test Overall (%) | Level 1 (%) | Level 2 (%) | Level 3 (%) |
|---|---|---|---|---|
| Keen AgenticOS V1.1 (2026-11) | 94.35 | 97.85 | 93.71 | 89.80 |
| OmniSeek_Preview_v1.2 (2026-11) | 94.02 | 98.92 | 92.45 | 89.80 |
| Kun Agent v1.1 (2026-11) | 94.02 | 98.92 | 90.57 | 95.92 |
| Ops-Agentic-Search-2.0 (2026-09) | 93.69 | 98.92 | 93.08 | 85.71 |
| h2oGPTe Agent v1.6.44 (2025-11) | 83.72 | 91.40 | 85.53 | 63.27 |
| Langfun Agent v4.0 / Gemini 3 Pro (2025-12) | 78.07 | 86.02 | 75.47 | 71.43 |
| h2oGPTe Agent v1.6.27 / Claude 3.7 Sonnet (2025-03) | 74.75 | 86.02 | 74.84 | 53.06 |
| open Deep Research / o1 (2025-02) | 49.83 | 62.37 | 47.80 | 32.65 |
| Hugging Face Agents / GPT-4o (2024-06) | 33.22 | 49.46 | 28.30 | 18.37 |

Source: [gaia-benchmark/results_public (2023 Test split, verified 2026-12-05) & Paper Table 4](https://huggingface.co/spaces/gaia-benchmark/leaderboard).

- **Three-year climb from 15% to 94.35% (saturation):** At release in November 2023, `GPT-4 + plugins*` achieved ~15% overall (L1 30.3%, L2 9.7%, L3 0.0%) and `AutoGPT (GPT-4)` scored 14.4% on L1 and 0.4% on L2. Through 2025, agent frameworks rapidly climbed through `open Deep Research / o1` (49.83%), `h2oGPTe / Claude 3.7 Sonnet` (74.75%), `Langfun v4.0 / Gemini 3 Pro` (78.07%), and `h2oGPTe v1.6.44` (83.72%). By November 2026, `Keen AgenticOS V1.1` reached **94.35%** on hidden Test (L1 97.85%, L2 93.71%, L3 89.80%) alongside `OmniSeek_Preview_v1.2` and `Kun Agent v1.1` at **94.02%** (L3 95.92%), surpassing the 92% human baseline and placing GAIA 2023 firmly in the **saturated** tier.
- **Ensemble vs. single-model confounding:** Every >93% submission combines multiple proprietary and open-weight families with opaque retry and search-routing logic; scores do not translate directly to single-model tool proficiency under matched cost budgets.
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next coordinate

GAIA 2023's >94% ceiling confirms that frontier multi-model search agents have largely solved 2023 read-only factual research tasks, but it does not establish single-model efficiency or stateful enterprise reliability.

- **Limitations & confounders:** First, **answer-only grading**—as noted in Section 6, quasi-exact match ignores reasoning traces, tool efficiency, and dollar cost, allowing expensive multi-model retries to win. Second, **open-web decay & contamination**—live web pages cited by 2023 questions change or vanish over time while static historical facts enter pretraining corpora. Third, **read-only scope**—GAIA does not test persistent state modifications, side-effect safety, policy compliance, or multi-turn user collaboration.
- **Remaining gap & next control:** Post-saturation general-assistant evaluation needs cost-controlled trajectory audits, fresh time-anchored web benchmarks (AssistantBench), and stateful write-action enterprise environments (AppWorld, TheAgentCompany, MCP-Universe).
<!-- EVIDENCE:limitations:END -->
