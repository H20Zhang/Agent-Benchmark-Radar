# SWE-rebench V2 Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-02-27 (verified against arXiv v2)` · [Original source](https://arxiv.org/html/2602.23866v2)<br>
> **mini-SWE-agent + Claude Opus 4.5 — Overall pass@1 (300 tasks, 5 langs): 25.2%** (32.7% pass@3 (Py 36.1% / Rust 28.9% / JS 26.7% / Scala 19.4% / Go 15.0%)); **mini-SWE-agent + GLM-4.7 — Overall pass@1 (300 tasks, 5 langs): 21.3%** (Best open-weight model (26.7% pass@3))<br>
> <sub>Table 6, Overall pass@1 and pass@3 (%) on the 300-task 5-language diagnostic split (60 each Py/JS/Go/Rust/Scala, mini-SWE-agent, 3 runs). <em>Benchmarks 5 of 20 languages under lightweight mini-SWE-agent only, and public RL release exposes tasks to future training contamination.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](swe-rebench-v2.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/swe-rebench-v2.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-02-27` |
| **Core Focus** | A language-agnostic automated pipeline and 32,079-task containerized SWE dataset (plus 120,000+ PR tasks) spanning 20 programming languages and 3,617 repositories with 3x stability checks and instance-level confounder metadata. |
| **Evaluation Facets** | `Issue resolution and patching` · `Repo-scale engineering and features` · `Multi-language engineering` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2602.23866v2) · [📊 Results JSON](../data/results/swe-rebench-v2.json) · [📚 Citations: 48](https://www.semanticscholar.org/paper/8bff3fa8e598b9d0d48aec015965a0c752327792) |
| **Related Benchmarks** | [SWE-bench-Live](swe-bench-live.en.md) · [SWE-bench Pro](swe-bench-pro.en.md) · [Multi-SWE-bench](multi-swe-bench.en.md) · [SWE-bench Multilingual](swe-bench-multilingual.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/swe-rebench-v2-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/swe-rebench-v2-light.svg" />
  <img alt="SWE-rebench V2 primary-track score comparison chart (Overall pass@1 (%))" src="../assets/charts/swe-rebench-v2-light.svg" width="100%" />
</picture>

<sub>Overall pass@1 (%) · 14 recorded entries · 7 backbone models · Best recorded: 25.2% (mini-SWE-agent / Claude Opus 4.5) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/swe-rebench-v2.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2602.23866v2 abstract, language-agnostic harvesting and interactive setup synthesis pipeline, 3x stability validation, 3-judge clarity ensemble, instance-level A/B1/B2/B3 diagnostic taxonomy, Tables 1–7 including the 5-language 300-task diagnostic study, and limitations) and verified the official HuggingFace dataset online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2602.23866v2`): [arXiv HTML v2](https://arxiv.org/html/2602.23866v2) / [arXiv v2](https://arxiv.org/abs/2602.23866v2) / [arXiv v1](https://arxiv.org/abs/2602.23866v1)
  - Official dataset (`Official dataset`): [HuggingFace nebius/SWE-rebench-V2](https://huggingface.co/datasets/nebius/SWE-rebench-V2)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
SWE-rebench V2 builds a **language-agnostic, massively scalable containerized SWE benchmark and RL environment suite** spanning 20 programming languages and 3,617 repositories. Relative to Python-centric precursors like SWE-bench and SWE-rebench V1 that depended on language-specific scripts, V2 automates environment construction end to end: (1) an interactive `mini-SWE-agent` backed by `Qwen3-Coder-480B` synthesizes repo-specific installation and test commands across arbitrary languages; (2) every candidate passes **3× execution stability validation** (failing pre-patch and passing post-patch deterministically); (3) a three-model LLM judge ensemble (`gpt-oss-120b`, `GLM-4.7`, `DeepSeek-V3.2`) filters unsound instances calibrated against human SWE-bench Verified labels; and (4) each task ships with instance-level diagnostic codes (`Code A` clean vs. `Code B1/B2/B3` underspecified descriptions, overly restrictive tests, or environment noise).

This pipeline yields **32,079 stable containerized tasks with pre-built Docker images (26.36 TiB total)** across 20 languages, supplemented by 120,000+ PR-derived executable tasks with installation scripts and fail-to-pass tests.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Corpus scale**: 32,079 fully containerized tasks across 20 languages and 3,617 repos (26.36 TiB Docker images) plus 120,000+ PR-derived tasks.
- **5-language 300-task diagnostic split (Table 6)**: Draws 60 tasks each from Python, JavaScript, Go, Rust, and Scala (n=300), holding the lightweight `mini-SWE-agent` scaffold constant across 3 independent runs per model to report unbiased `pass@1` and `pass@3`.
- **Diagnostic metadata validation (Table 7)**: A matched 60-task `Code A` vs. `Code B*` contrast confirms that 5 frontier models solve 14.0%–28.0% (`pass@1`) on `Code A` versus only 0.0%–6.0% on `Code B*`, proving the metadata cleanly separates genuine solvability from benchmark noise.
- **Track separation**: `data/results/swe-rebench-v2.json` records Table 6 overall `pass@1 (%)` on the primary track and paired `pass@3 (%)` on a separate secondary track.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2602.23866v2](https://arxiv.org/html/2602.23866v2), Table 6 (300-task 5-language diagnostic study) and Table 7 (`Code A` vs. `Code B*`).
- Experimental conditions: Table 6 (arXiv:2602.23866v2, 300-task 5-language diagnostic split with 60 tasks each in Python/JS/Go/Rust/Scala under uniform mini-SWE-agent across 3 independent runs): per-language and overall pass@1 (%) and pass@3 (%) for 7 models.

| Model | Py (%) | JS (%) | Go (%) | Rust (%) | Scala (%) | Overall pass@1 (%) | Overall pass@3 (%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `Claude Opus 4.5` | 36.1 | 26.7 | 15.0 | 28.9 | 19.4 | 25.2 | 32.7 |
| `GLM-4.7` | 27.2 | 26.1 | 17.2 | 24.4 | 11.7 | 21.3 | 26.7 |
| `MiniMax-M2.1` | 26.1 | 26.1 | 15.6 | 20.6 | 7.8 | 19.2 | 27.0 |
| `Gemini 3 Flash` | 25.6 | 25.0 | 11.7 | 21.1 | 7.2 | 18.1 | 27.7 |
| `DeepSeek-V3.2` | 23.3 | 24.4 | 12.2 | 21.7 | 5.6 | 17.4 | 25.0 |
| `GPT-5.2 (medium)` | 20.6 | 24.4 | 11.1 | 21.7 | 7.2 | 17.0 | 25.0 |
| `gpt-oss-120b` | 8.9 | 13.3 | 9.4 | 9.4 | 2.8 | 8.8 | 14.3 |

Key empirical takeaways:
1. **Substantial multilingual frontier headroom (25.2% peak pass@1)**: `Claude Opus 4.5` leads overall at **25.2%** `pass@1` (32.7% `pass@3`), with open-weight `GLM-4.7` (**21.3%**) and `MiniMax-M2.1` (**19.2%**) outperforming `Gemini 3 Flash` (18.1%), `DeepSeek-V3.2` (17.4%), and `GPT-5.2 (medium)` (17.0%).
2. **Sharp cross-language imbalance**: Models perform dramatically better on Python (20.6%–36.1%) and JS (24.4%–26.7%) than on Go (11.1%–17.2%) and Scala (5.6%–19.4%, where every model except Opus 4.5 falls below 12%), exposing heavy training skew toward high-resource ecosystems.
3. **Pass@3 headroom**: Three-sample evaluation adds +5.4 to +9.6 pp across models (peaking at 32.7% for Opus 4.5), leaving >67% of tasks unsolved even across multiple attempts.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: Table 6 establishes controlled cross-language performance on 5 languages under a minimal `mini-SWE-agent` harness; it does **not** measure all 20 languages or peak performance under heavy commercial coding scaffolds. Moreover, because the 32K dataset is explicitly released for RL training, public tasks carry high future contamination risk if reused unguarded as a test benchmark.
- **Confounders**: (1) LLM clarity judges exhibit high precision (0.75–0.83) but low recall (0.10–0.24 in Tables 4–5), allowing some noisy `B*` instances to slip through automated filtering; (2) `GPT-5.2` is tested at `medium` reasoning effort inside `mini-SWE-agent` rather than its native Codex harness; (3) the 26.36 TiB Docker footprint creates steep infrastructure barriers for full-scale independent reproduction.
- **Unmeasured gaps and next controls**: Future work should designate a time-quarantined held-out test split across all 20 languages (including C/C++/Java/PHP/Ruby), evaluate 2026 frontier models across both minimal and native harnesses, and pair results with audited static benchmarks like [SWE-Bench Pro V2](swe-bench-pro-v2.md) and [E2E-SWE](e2e-swe.md).
<!-- EVIDENCE:limitations:END -->
