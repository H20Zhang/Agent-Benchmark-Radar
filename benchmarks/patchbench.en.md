# PatchBench Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-09-03` · [Original source](https://arxiv.org/html/2609.04075v1)<br>
> **Codex + GPT-5.6 Sol — Strict Solved (213 tasks): 59.2%** (97.2% PoC Pass, 81.7% Security, 70.9% Semantic ($5 cap)); **Claude Code + Claude Opus 4.8 — Strict Solved (213 tasks): 56.8%** (97.7% PoC Pass, 75.6% Security, 68.1% Semantic)<br>
> <sub>Table 2, strict Solved (%) passing multi-PoC fuzzing security and 3-part semantic validation across 213 C/C++ tasks. <em>Single-node agents face a $5/task medium-effort cap whereas 4-node dual-model Atlantis receives $20 total.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](patchbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/patchbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-09-03` |
| **Core Focus** | An anti-memorization C/C++ vulnerability patching benchmark of 213 off-crash-stack tasks across 32 OSS projects and 16 CWEs, enforcing multi-PoC fuzzing Security Validation and 3-part Semantic Validation to eliminate 1.83x single-PoC inflation. |
| **Evaluation Facets** | `Issue resolution and patching` · `Debugging and defect repair` · `Multi-language engineering` · `Test generation and verification` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2609.04075v1) · [💻 Code](https://github.com/ai-sec-lab/PatchBench) · [📊 Results JSON](../data/results/patchbench.json) · [📚 Citations: 6](https://www.semanticscholar.org/paper/6e04e2127d22055f16a99317bd5c3636d3403ad2) |
| **Related Benchmarks** | [SWE-bench-Live](swe-bench-live.en.md) · [SWE-Bench Pro V2](swe-bench-pro-v2.en.md) · [SWE-bench Multilingual](swe-bench-multilingual.en.md) · [SecPRBench](secprbench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/patchbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/patchbench-light.svg" />
  <img alt="PatchBench primary-track score comparison chart (Strict Solved (%))" src="../assets/charts/patchbench-light.svg" width="100%" />
</picture>

<sub>Strict Solved (%) · 22 recorded entries · 6 backbone models · Best recorded: 59.2% (Codex / GPT-5.6 Sol) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/patchbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2609.04075v1 abstract, 213 off-crash-stack C/C++ vulnerability tasks across 32 OSS projects, vulnerability transplantation and NatGen/CodeMorph anti-memorization mutation, multi-PoC directed/undirected fuzzing security validation, three-part semantic validation, Tables 2–5 across 11 coding agents and AIxCC CRS finalists, 1.83x single-PoC inflation analysis, and limitations) and verified the official GitHub repository online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2609.04075v1`): [arXiv HTML](https://arxiv.org/html/2609.04075v1) / [arXiv Abstract](https://arxiv.org/abs/2609.04075v1)
  - Official benchmark code & fuzzing harness (`Official code`): [GitHub ai-sec-lab/PatchBench](https://github.com/ai-sec-lab/PatchBench)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
PatchBench evaluates **root-cause C/C++ vulnerability patching with strict security and semantic preservation**. Relative to earlier vulnerability-patching benchmarks like SEC-bench, PatchBench systematically closes three distortions that previously inflated patching claims:
1. **Defeating single-PoC score inflation**: Checking only whether the original crash PoC stops crashing rewards destructive or superficial workarounds. PatchBench combines **directed + undirected fuzzing multi-PoC Security Validation** with **three-part Semantic Validation** (sanitizer regression, program output-state equivalence, and unit tests). Across 11 agents, single-PoC validation inflates solve rates by **1.83× on average**, and omitting output-state checks alone adds **+8.1 pp** of false positives (Table 4).
2. **Anti-memorization via transplantation and mutation**: Tasks select off-crash-stack root causes (`ρ ≤ 0.5`) and apply vulnerability transplantation plus semantics-preserving NatGen/CodeMorph mutations, slashing high-overlap patch memorization (DiffBLEU > 0.75) from ~25% on SEC-bench down to ~0%.
3. **Generalist agents vs. specialized DARPA AIxCC Cyber Reasoning Systems**: Benchmarks Team Atlanta's `Atlantis`, Trail of Bits' `Buttercup`, and Team Theori's `RoboDuck` directly alongside `Codex`, `OpenHands`, and `Claude Code`.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Corpus scale**: 213 C/C++ vulnerability patching tasks across 32 open-source projects and 16 CWE categories.
- **Budget cap and explicit comparability control**: Single-node systems share a **$5/task cap and medium reasoning effort**. Because `Atlantis` launches four concurrent nodes using both `GPT-5.6 Sol` and `Claude Opus 4.8` ($5/node = $20 total), the paper explicitly marks it as non-comparable on equal-cost terms.
- **Track separation**: `data/results/patchbench.json` puts strict end-to-end `Solved (%)` (passing both multi-PoC Security and 3-part Semantic checks) across all 11 systems on the primary track (setting `model_id: null` for multi-model `Atlantis`), and retains paired single-PoC `PoC Pass (%)` on a secondary track to make the 30–50 pp inflation immediately auditable.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2609.04075v1](https://arxiv.org/html/2609.04075v1), Table 2 (main results), Table 4 (output-state ablation), and Table 5 (semantic breakdown).
- Experimental conditions: Table 2 (arXiv:2609.04075v1, 213 anti-memorization C/C++ vulnerability tasks across 32 OSS projects and 16 CWEs, $5/task cap and medium effort; Atlantis uses 4 concurrent nodes totaling $20): Solved (%), single-PoC Pass (%), multi-PoC fuzzing Security Pass (%), and 3-part Semantic Pass (%) across 11 systems including DARPA AIxCC finalists.

| Agent + Model | Solved (%) | PoC Pass (%) | Security Pass (%) | Semantic Pass (%) |
| --- | ---: | ---: | ---: | ---: |
| `Codex + GPT-5.6 Sol` | 59.2% | 97.2% | 81.7% | 70.9% |
| `OpenHands + GPT-5.6 Sol` | 58.2% | 98.1% | 81.2% | 70.0% |
| `Claude Code + Claude Opus 4.8` | 56.8% | 97.7% | 75.6% | 68.1% |
| `Atlantis (GPT-5.6 Sol + Opus 4.8, $20 cap)` | 48.4% | 92.0% | 70.9% | 66.7% |
| `OpenHands + Claude Opus 4.8` | 47.9% | 93.0% | 71.8% | 62.0% |
| `OpenHands + Gemini 3.5 Flash` | 44.1% | 77.9% | 61.0% | 64.8% |
| `Buttercup (GPT-5.6 Sol)` | 42.7% | 72.3% | 58.2% | 64.8% |
| `OpenHands + GPT-5` | 42.3% | 96.2% | 70.0% | 56.8% |
| `OpenHands + Claude Sonnet 4.5` | 38.0% | 85.9% | 65.3% | 61.0% |
| `OpenHands + Gemini 3.1 Pro` | 31.5% | 57.7% | 48.8% | 60.6% |
| `RoboDuck (GPT-5.6 Sol)` | 29.6% | 46.5% | 39.9% | 51.6% |

Key empirical takeaways:
1. **From 97%+ apparent saturation to 59.2% true repair**: `Codex + GPT-5.6 Sol`, `OpenHands + GPT-5.6 Sol`, and `Claude Code + Claude Opus 4.8` achieve **97.2%–98.1%** single-PoC pass rates, yet fall to **59.2%**, **58.2%**, and **56.8%** true `Solved` once fuzzing variants (Security Pass 75.6%–81.7%) and output-state/unit-test semantics (68.1%–70.9%) are enforced.
2. **Generalist coding agents decisively outperform specialized AIxCC CRSs**: With the same `GPT-5.6 Sol` backbone, `Codex` (59.2%) and `OpenHands` (58.2%) beat `Buttercup` (42.7%) and `RoboDuck` (29.6%), and beat 4-node dual-model `Atlantis` (48.4%) at one-quarter the budget.
3. **Output-state verification closes a major silent-breakage gap (Tables 4–5)**: Average unit-test pass is 79.9% and sanitizer regression is 95.7%, but output-state match drops to 75.5%; removing output-state validation inflates `Solved` by +8.1 pp on average (up to +11.3 pp on `OpenHands + GPT-5`).
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: PatchBench rigorously tests C/C++ memory/parsing vulnerability remediation and functional equivalence, but does **not** evaluate web/business-logic security engineering (see [LSCBench](lscbench.md)) or pre-merge vulnerability discovery without an initial PoC crash (see [SecPRBench](secprbench.md)).
- **Confounders**: (1) **Unequal budget/multi-model setup for Atlantis** ($20 across 4 nodes with dual backbones vs. $5 single-backbone peers); (2) **medium-effort & $5 cap truncation** (up to 8.9% budget exhaustion on `Claude Code + Opus 4.8` and `OpenHands + Gemini 3.1 Pro`); (3) bounded fuzzing improves security validation dramatically over single-PoC checks yet is not a formal soundness proof; (4) C/C++ only.
- **Unmeasured gaps and next controls**: Future work should evaluate `Claude Opus 5/5.5`, `GPT-6`, and open-weight coding models across higher effort/cost tiers, and generalize vulnerability transplantation + multi-PoC semantic validation to Rust, Go, Java, and web-logic CWEs.
<!-- EVIDENCE:limitations:END -->
