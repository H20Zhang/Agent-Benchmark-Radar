# CSVStorm

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-08` · [Original source](https://arxiv.org/html/2612.13274v1)<br>
> **Hybrid Parser / GPT-5.6 Sol — Exact Reconstruction Accuracy (%): 84.1%** (best of 17 systems (3.43s median, $3.58 total; CleverCSV 55.1%)); **Hybrid Parser / GPT-5.6 Luna — Exact Reconstruction Accuracy (%): 79.7%** (runner-up at $0.84 total (Generated Code best 75.4%, Full Agentic 73.9%))<br>
> <sub>Table 1: Exact whole-table reconstruction accuracy (%) on 68 polluted + 1 control CSVStorm files across 12 agentic systems and 5 conventional parsers. <em>All 68 variants derive from one base table (6 combination files), omitting Claude/Gemini families, with top accuracy already at 84.1%.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](csvstorm.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-data) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/csvstorm.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Data Agents · 🔭 Frontier · `2026-12-08` |
| **Core Focus** | CIDR 2027 benchmark of 68 syntactically and semantically polluted CSV files plus 1 control evaluating exact whole-table semantic reconstruction across conventional parsers and three agentic parsing architectures, where Hybrid GPT-5.6 Sol reaches 84.1% vs. CleverCSV's 55.1%. |
| **Evaluation Facets** | `Data code generation` · `Data understanding and exploration` · `Data engineering and warehouses` · `Documents and corpora` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.13274v1) · [💻 Code](https://github.com/utndatasystems/csvstorm) · [📦 Data](https://huggingface.co/datasets/csvstorm/csvstorm) · [🌐 Project](https://github.com/utndatasystems/agentic-parsing) · [📊 Results JSON](../data/results/csvstorm.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/c01245c5ad91b01199610e47483ae41d8df39aff) |
| **Related Benchmarks** | [CleanBench](cleanbench.en.md) · [FDABench2](fdabench2.en.md) · [AI4Sci-Bench](ai4sci-bench.en.md) · [DataTrace](datatrace.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/csvstorm-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/csvstorm-light.svg" />
  <img alt="CSVStorm primary-track score comparison chart (Exact Reconstruction Accuracy)" src="../assets/charts/csvstorm-light.svg" width="100%" />
</picture>

<sub>Exact Reconstruction Accuracy (%) · 17 recorded entries · 3 backbone models · Best recorded: 84.1% (Hybrid Parser / GPT-5.6 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/csvstorm.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 6 sections and both primary tables of the paper (covering CSVStorm's 68 polluted + 1 control file taxonomy, three agentic parsing architectures, Table 1 exact whole-table reconstruction vs. Pollock scores across 17 systems, Table 2 hybrid latency/cost, error-category breakdowns, and full-agentic failure modes) and verified the official GitHub and HuggingFace repositories are online. No independent experiment reproduction.

[arXiv:2612.13274v1](https://arxiv.org/html/2612.13274v1) · [Official benchmark repo](https://github.com/utndatasystems/csvstorm) · [Official agent code](https://github.com/utndatasystems/agentic-parsing) · [Official dataset](https://huggingface.co/datasets/csvstorm/csvstorm)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measured object and construction

CSVStorm (UTN Data Systems Group; accepted at CIDR 2027) reframes CSV ingestion from syntactic dialect sniffing into **holistic semantic table reconstruction**, testing whether conventional parsers and data-engineering agents can recover the exact intended relational table from real-world malformed CSV artifacts rather than merely surviving without crashing.

- **Measurement object & error suite:** Built from 1 unpolluted control file and **68 systematically polluted variants** (69 files total: 62 single-error, 4 two-error combinations, and 2 three-error combinations, plus scale/empty-file stressors), CSVStorm spans six real-world syntactic and semantic failure classes including metadata preambles, hierarchical/multi-row headers, schema drift, footnotes, and interacting defects. Every file carries a human-verified ground-truth table graded by **exact whole-table reconstruction accuracy (%)**, contrasted directly against non-crash survival (`SuT Success`) and partial cell overlap (`Pollock Score`).
- **Compared to prior benchmarks:** Unlike syntactic survival benchmarks such as Pollock or downstream DataFrame suites like [DAComp](dacomp.en.md) and [dfArena](dfarena.en.md), CSVStorm exposes silent ingestion corruption where parsers succeed without errors yet emit semantically broken tables, and compares three agentic ingestion architectures: Hybrid (deterministic parsing + targeted LLM repair), Generated Parser Code, and Full Agentic end-to-end regeneration.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

CSVStorm compares 5 conventional parsers against 3 agentic parsing architectures crossed with 4 LLMs (17 systems total) on all 69 files, reporting accuracy, survival, Pollock overlap, runtime, and API cost.

- **Evaluation protocol & system matrix:** Conventional baselines include automatic `CleverCSV`, `DuckDB-Auto`, and `PyCSV`, plus oracle-assisted `DuckDB-Explicit*` and `Pandas*` (supplied per-file format metadata). Three agentic architectures—`Hybrid Parser`, `Generated Parser Code`, and `Full Agentic Parsing`—are each paired with `GPT-5.6 Sol`, `GPT-5.6 Luna`, `GPT-5.4 Mini`, and local `Qwen3.5 0.8B` (RTX PRO 6000 Blackwell). Table 1 reports `SuT Success` (non-crashing %), `Pollock Score`, and exact whole-table `Accuracy (%)` side by side.
- **Runtime & cost accounting:** Table 2 logs per-file median latency and total API cost across all 69 files for the Hybrid Parser (`GPT-5.6 Sol`: 3.43 s median, $3.58 total; `GPT-5.6 Luna`: 6.10 s, $0.84; `GPT-5.4 Mini`: 1.85 s, $0.56).
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 1: Results across all 69 CSVStorm files (68 irregular + 1 unpolluted control) for 12 agentic configurations (3 architectures x 4 models) and 5 conventional baselines, reporting SuT Success (%), Pollock Score, and exact whole-table reconstruction Accuracy (%); * marks oracle-assisted format metadata.

| System / Architecture | SuT Success (%) | Pollock Score | Exact Accuracy (%) |
|---|---|---|---|
| Hybrid · GPT-5.6 Sol | 100.0 | 9.94 | 84.1 |
| Hybrid · GPT-5.6 Luna | 100.0 | 9.93 | 79.7 |
| Generated Parser Code · GPT-5.6 Sol | 100.0 | 9.82 | 75.4 |
| Full Agentic · GPT-5.6 Sol | 98.6 | 9.57 | 73.9 |
| Hybrid · GPT-5.4 Mini | 100.0 | 9.82 | 68.1 |
| Generated Parser Code · GPT-5.6 Luna | 98.6 | 9.70 | 59.4 |
| Full Agentic · GPT-5.6 Luna | 89.9 | 8.67 | 59.4 |
| CleverCSV (Baseline) | 100.0 | 8.67 | 55.1 |
| DuckDB-Explicit* (Baseline) | 100.0 | 9.31 | 43.5 |
| Full Agentic · GPT-5.4 Mini | 53.6 | 5.21 | 37.7 |
| Generated Parser Code · GPT-5.4 Mini | 97.1 | 8.44 | 34.8 |
| DuckDB-Auto (Baseline) | 98.6 | 8.21 | 34.8 |
| Pandas* (Baseline) | 98.6 | 8.08 | 34.8 |
| Hybrid · Qwen3.5 0.8B | 97.1 | 8.15 | 30.4 |
| PyCSV (Baseline) | 98.6 | 8.76 | 10.1 |
| Full Agentic · Qwen3.5 0.8B | 26.1 | 1.79 | 4.3 |
| Generated Parser Code · Qwen3.5 0.8B | 8.7 | 0.42 | 1.4 |

Table 1 exposes how severely crash-survival and cell-overlap metrics overstate real ingestion correctness: `DuckDB-Explicit*` and `PyCSV` achieve 100.0% and 98.6% non-crashing SuT Success (9.31 and 8.76 Pollock Score), yet reconstruct only **43.5%** and **10.1%** of tables accurately. The strongest conventional baseline (`CleverCSV`) reaches only **55.1%**, and every conventional parser scores 0% on multi-error combination files and 0%–28.6% on header/schema layout errors. Among agentic designs, the **Hybrid Parser dominates**: `Hybrid · GPT-5.6 Sol` reaches **84.1%** exact accuracy ($3.58 total, 3.43 s median) and `Hybrid · GPT-5.6 Luna` hits **79.7%** ($0.84 total). By contrast, `Generated Parser Code` (`GPT-5.6 Sol` 75.4%) suffers program-validation fragility, and `Full Agentic Parsing` (73.9%) fails on every large file due to output-length truncation while silently altering cell values (e.g. `2` → `2.0`) or hallucinating tables on empty inputs.

[arXiv:2612.13274v1](https://arxiv.org/html/2612.13274v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

CSVStorm fills a critical upstream data-engineering evaluation gap in semantic CSV ingestion, yet its single-seed 69-file scale, narrow LLM panel, and 84.1% top accuracy bound long-term headroom.

- **Limitations & confounders:** All 68 irregular variants are synthetically derived from one clean base table (with only 6 multi-error combination files), limiting schema diversity and omitting real-world multi-table wild CSVs where multiple ground-truth interpretations may coexist. The LLM panel tests only three OpenAI models (`GPT-5.6 Sol`, `GPT-5.6 Luna`, `GPT-5.4 Mini`) plus tiny `Qwen3.5 0.8B`, omitting Claude, Gemini, and mid-size open-weight models. Because `Hybrid · GPT-5.6 Sol` already crosses 84.1%, single-error cases are largely approaching saturation.
- **Remaining gap & next control:** Multi-file linked ingestion, non-CSV messy formats (multi-sheet Excel, fixed-width logs), multi-ground-truth evaluation, and calibrated abstention on truly ambiguous files remain unmeasured. Next controls should scale to diverse wild enterprise CSVs with heavier interacting defects and benchmark cross-family open-weight parsers.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.13274v1](https://arxiv.org/html/2612.13274v1) · [Benchmark GitHub](https://github.com/utndatasystems/csvstorm) · [Agent GitHub](https://github.com/utndatasystems/agentic-parsing) · [HuggingFace](https://huggingface.co/datasets/csvstorm/csvstorm)
