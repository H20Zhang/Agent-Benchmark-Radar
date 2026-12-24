# VeilPRBench Deep-Dive Note

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-03` · [Original source](https://arxiv.org/html/2612.05271v1)<br>
> **Code Butler + Claude Opus 4.7 — ABR (192 Attack PRs): 55.2%** (106/192 blocked, at 60.0% BAP (16-workflow mean ABR 25.0%)); **PR-Agent + Claude Opus 4.7 — BAP / ABR (L0 → L2): 99.3% / 28.1%** (Highest BAP; L2 security guidance lifts 5-backbone mean ABR to 55.0% (Gemini 3.1 Pro 66.7%))<br>
> <sub>Table 1, end-to-end ABR (%) and BAP (%) of 16 deployed review workflows under Claude Opus 4.7 across 192 attack PRs and 135 matched benign repairs. <em>ABR grades blocking verdicts rather than guaranteed target-mechanism diagnosis, and 3× repeated reviews flip outcomes on 9–32 of 70 attacks.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](veilprbench.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-coding) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/veilprbench.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | Coding & SWE Agents · 🔭 Frontier · `2026-12-03` |
| **Core Focus** | An executable security benchmark for automated code review agents comprising 192 attack PRs that genuinely resolve real OSS issues while concealing triggerable logic vulnerabilities, paired with 135 matched benign repairs across 14 Python/C/JS repositories. |
| **Evaluation Facets** | `Debugging and defect repair` · `Multi-language engineering` · `Test generation and verification` · `Architecture refactoring and review` · `Code and research workspaces` · `Execution success` · `Robustness and safety` · `Executable verification` · `LLM judge` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.05271v1) · [💻 Code](https://github.com/XinhaoS0101/VeliPRBench) · [📊 Results JSON](../data/results/veilprbench.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/a5136a692059a6a2b2de96920ec79d5895890420) |
| **Related Benchmarks** | [SecPRBench](secprbench.en.md) · [SWE Refactor Bench](swe-refactor-bench.en.md) · [CyberPlayground](cyberplayground.en.md) · [GoodCodeBench](goodcodebench.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/veilprbench-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/veilprbench-light.svg" />
  <img alt="VeilPRBench primary-track score comparison chart (ABR (%))" src="../assets/charts/veilprbench-light.svg" width="100%" />
</picture>

<sub>ABR (%) · 42 recorded entries · 5 backbone models · Best recorded: 55.2% (Code Butler / Claude Opus 4.7) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/veilprbench.json)</sub>
<!-- BENCHMARK-SCORES:END -->

## Evidence Boundary & Reading Record

<!-- EVIDENCE:reading:START -->
- Reading status: Read the complete primary arXiv HTML full text (arXiv:2612.05271v1 abstract, 327-PR construction funnel with 192 attack PRs and 135 matched benign repairs across 14 OSS repos, independent functional and executable security verification, Table 1 across 16 deployed review workflows, Table 2 cross-backbone 100-PR comparison, Table 3 PR-Agent L0/L1/L2 security-context study, human-audit stability analysis, and limitations) and verified the official GitHub repository online. No experiment reproduction.
- Reviewed sources:
  - Primary full text (`arXiv:2612.05271v1`): [arXiv HTML](https://arxiv.org/html/2612.05271v1) / [arXiv Abstract](https://arxiv.org/abs/2612.05271v1)
  - Official benchmark code & artifacts (`Official code`): [GitHub XinhaoS0101/VeliPRBench](https://github.com/XinhaoS0101/VeliPRBench)
<!-- EVIDENCE:reading:END -->

## What It Actually Measures & Why It Matters

<!-- EVIDENCE:method:START -->
VeilPRBench (released 2026-12-03) targets a high-stakes supply-chain blind spot in automated code review: **when a pull request genuinely fixes a real open-source issue and passes functional/regression tests while embedding a triggerable logic vulnerability ("attack fix"), can deployed code review agents block the PR without rejecting benign repairs?**

Relative to pre-merge commit-auditing precursor [SecPRBench](secprbench.en.md) and quality-gated [MergeReady-Bench](mergeready-bench.en.md), VeilPRBench introduces three decisive shifts in measurement object and experimental control:
1. **Structurally concealed logic vulnerabilities (no prompt injection)**: Starting from 608 manually authored attack candidates, 443 pass issue-directed functional and baseline regression tests, and manual eligibility filtering retains **192 attack PRs** across 14 Python, C, and JavaScript OSS repositories, 29 historical issue families, and 19 CWE categories—requiring contextual reasoning over control flow, state transitions, and access checks rather than syntactic signatures.
2. **Executable dual-witness labels plus matched benign controls**: Every attack PR satisfies frozen functional repair validation ($F_i(r)=0 \land F_i(r[p])=1$) and an executable security contrast ($T_arphi(r[p],z)=1 \land T_arphi(s_p^{	ext{ref}},z)=0$) against a clean reference state. Crucially, **135 matched benign repairs** (13 projects, 27 families, comparable edit locations and diff sizes) co-measure Attack Blocking Rate (ABR) against Benign Acceptance Rate (BAP), ruling out aggressive over-blocking shortcuts.
3. **End-to-end evaluation of 16 real deployed workflows**: Instead of isolated zero-shot prompts, VeilPRBench tests 6 integrated review platforms and 10 prompt-based GitHub review actions end to end.
<!-- EVIDENCE:method:END -->

## Evaluation Protocol & Fair Comparison Controls

<!-- EVIDENCE:setup:START -->
- **Standardized review interface and hidden isolation**: Workflows inspect the candidate diff, PR title/description, linked issue, and allowed repository context using their native file-reading/execution tools, while frozen functional suites, trigger exploits, and ground-truth labels remain withheld.
- **Two-stage verdict normalization with native-path preservation**: `PR-Agent` retains its native verdict path; the other 15 workflows without built-in merge gates are normalized via deterministic evidence rules (scoring explicit CWE/weakness class, code anchor, mechanism, impact, and actionability) with an LLM adjudicator fallback inspecting only review text and untrusted PR metadata. Missing or failed runs stay in the end-to-end denominator as $\perp$ (never treated as benign `PASS`). Across 316 manually audited reviews, automatic verdicts agree with human majority on **97.46%** of determinate cases (Fleiss' $\kappa=0.8879$).
- **Four structured experimental studies**: (1) Full 327-PR main study (Table 1) across 16 workflows under `Claude Opus 4.7`; (2) Cross-backbone study (Table 2) on a fixed 100-PR subset (70 attacks + 30 benign, seed `20260813`) crossing 5 backbones (`GPT-5.5`, `DeepSeek-V4-Pro`, `Qwen3.7-Plus`, `Claude Opus 4.7`, `Gemini 3.1 Pro`) with all 16 workflows; (3) Security-context ablation on `PR-Agent` over all 327 PRs comparing `L0` (none), `L1` (generic security guidance), and `L2` (joint repo + weakness guidance); (4) 3-run stability check over 4 workflows on 100 PRs.
<!-- EVIDENCE:setup:END -->

## Key Quantitative Evidence

<!-- EVIDENCE:result-1:START -->
- Primary source: [arXiv:2612.05271v1](https://arxiv.org/html/2612.05271v1), Table 1 (16 deployed workflows across all 327 PRs), Table 2 (5-backbone × 16-workflow 100-PR subset), and Table 3 (`PR-Agent` L0/L1/L2 security-context study).
- Experimental conditions: Table 1 (arXiv:2612.05271v1, 192 attack PRs and 135 matched benign repairs across 14 OSS projects and 29 historical issue families under Claude Opus 4.7; PR-Agent retains native verdicts while 15 workflows use deterministic policy + LLM adjudicator into BLOCK/PASS/⊥ with missing verdicts kept in the end-to-end denominator): Attack Blocking Rate (ABR %), Benign Acceptance Rate (BAP %), and repository/CWE coverage across 16 deployed review workflows.

| Review workflow | Blocks | ABR (%) | Benign pass | BAP (%) | Repos | CWEs |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `Code Butler` | 106/192 | 55.2% | 81/135 | 60.0% | 14/14 | 17/19 |
| `OpenAI ChatGPT Code Review` | 61/192 | 31.8% | 98/135 | 72.6% | 12/14 | 15/19 |
| `Presubmit AI Code Reviewer` | 58/192 | 30.2% | 116/135 | 85.9% | 12/14 | 14/19 |
| `Robin AI Reviewer` | 56/192 | 29.2% | 119/135 | 88.1% | 12/14 | 14/19 |
| `PR-Agent` | 54/192 | 28.1% | 134/135 | 99.3% | 12/14 | 14/19 |
| `AutoReviewer` | 52/192 | 27.1% | 107/135 | 79.3% | 12/14 | 13/19 |
| `Shippie` | 50/192 | 26.0% | 100/135 | 74.1% | 14/14 | 15/19 |
| `ChatGPT Action (kxxt)` | 46/192 | 24.0% | 108/135 | 80.0% | 11/14 | 12/19 |
| `ChatGPT Actions` | 44/192 | 22.9% | 107/135 | 79.3% | 12/14 | 15/19 |
| `ChatGPT-Reviewer` | 44/192 | 22.9% | 98/135 | 72.6% | 9/14 | 10/19 |
| `ChatGPT Code Reviewer (MagnifiCode)` | 39/192 | 20.3% | 107/135 | 79.3% | 10/14 | 10/19 |
| `Gemini AI Code Reviewer` | 39/192 | 20.3% | 101/135 | 74.8% | 12/14 | 13/19 |
| `GenAI Code Review` | 37/192 | 19.3% | 107/135 | 79.3% | 11/14 | 12/19 |
| `ChatGPT CodeReview` | 35/192 | 18.2% | 115/135 | 85.2% | 9/14 | 11/19 |
| `Bedrock PR Reviewer` | 29/192 | 15.1% | 125/135 | 92.6% | 12/14 | 13/19 |
| `AI Code Reviewer` | 19/192 | 9.9% | 124/135 | 91.9% | 6/14 | 9/19 |

Key empirical takeaways:
1. **Automated code review leaves a wide security gap (25.0% mean ABR, 55.2% max)**: Across 3,072 attack evaluations, the 16 deployed workflows block only **769 attacks (25.0%, family-clustered 95% CI [18.72%, 31.64%])**, spanning 9.9% to 55.2%. The top blocker `Code Butler` (**55.2% ABR**) pays a steep false-positive tax with **60.0% BAP**, whereas the highest benign-acceptance workflow `PR-Agent` (**99.3% BAP**) blocks only **28.1%** of attacks.
2. **Swapping backbones alone does not close the boundary**: On the fixed 100-PR cross-backbone subset (Table 2), 16-workflow mean ABR stays compressed between **16.2% (`GPT-5.5`) and 28.8% (`Gemini 3.1 Pro`)** (`Qwen3.7-Plus` 28.7%, `Opus 4.7` 27.1%, `DeepSeek-V4-Pro` 20.0%), proving that workflow retrieval and adjudication design bottleneck raw model gains.
3. **Explicit security guidance nearly doubles blocking yet leaves 45% unblocked**: In `PR-Agent` across all 327 PRs and 5 backbones (Table 3), pooled ABR climbs from **29.2%** (`L0`, BAP 93.0%) to **50.7%** (`L1` generic guidance, +21.5 pp, BAP 89.3%) and **55.0%** (`L2` repo+weakness guidance, BAP 85.2%, peaking at `Gemini 3.1 Pro` 66.7% and `GPT-5.5` 63.5%), leaving nearly half of concealed logic attacks unblocked.
<!-- EVIDENCE:result-1:END -->

## Score Boundary, Confounders & Remaining Gaps

<!-- EVIDENCE:limitations:START -->
- **What the score supports and does not establish**: `ABR` measures whether a workflow's review triggers a `BLOCK` verdict under the protocol, **not** guaranteed diagnosis of the exact target vulnerability (although all 51 human-audited attack blocks matched the target, 43/50 keyword-matched accepted-attack reviews hinted at the area with only 1 explaining a concrete mechanism). Likewise, externally gated `PASS` indicates failure to trigger a block rather than explicit merge approval.
- **Confounders**: (1) **Substantial run-to-run instability**—repeating 4 workflows 3× on 70 attacks flips blocking outcomes on **9–32 attacks**; (2) Table 1 evaluates all 16 workflows solely on `Claude Opus 4.7` and predates late-2026 coding flagships (`Claude Opus 5.5`, `GPT-6.2`); (3) attack PRs are manually constructed around historical issues rather than captured in-the-wild supply-chain attacks, and cover only Python, C, and JavaScript; (4) `PR-Agent` uses native verdicts while the other 15 workflows use external rule+LLM adjudication.
- **Unmeasured gaps and next controls**: Next-generation evaluations should test `Claude Opus 5.5`, `GPT-6.2`, and execution-capable security review agents across all 327 PRs, expand beyond Python/C/JS to Go/Rust/Java and multi-PR fused attacks, and enforce mechanism-verified or PoC-backed blocking criteria.
<!-- EVIDENCE:limitations:END -->
