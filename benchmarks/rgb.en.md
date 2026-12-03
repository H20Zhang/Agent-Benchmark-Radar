# RGB: decomposing how a generator uses retrieved context into four failure modes

<!-- RELEASE-REFERENCE:START -->
> **Best at release (not yet verified)** · `Benchmark recorded date: 2023-09` · [Original source](https://arxiv.org/abs/2309.01431)<br>
> <sub>A best result tied to a model, metric, and protocol in the initial release has not yet been verified. No substitution from a live board, a single baseline, or a later paper; unknown is neither zero nor a claim that the authors reported no results.</sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](rgb.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/rgb.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🏛️ Foundation · `2023-09†` |
| **Core Focus** | Decomposes retrieval-augmented generation into noise robustness, negative rejection, information integration, and counterfactual robustness. |
| **Evaluation Facets** | `Relevance and recall` · `Reliability and robustness` · `Answer quality` · `Retrieval quality` · `Robustness and safety` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2309.01431) · [📊 Results JSON](../data/results/rgb.json) · [📚 Citations: 784](https://www.semanticscholar.org/paper/28e2ecb4183ebc0eec504b12dddc677f8aef8745) |
| **Related Benchmarks** | [T²-RAGBench](t2-ragbench.en.md) · [LeakDojo](leakdojo.en.md) · [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) · [BEIR](beir.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/rgb-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/rgb-light.svg" />
  <img alt="RGB primary-track score comparison chart (Noise-0.8 Accuracy)" src="../assets/charts/rgb-light.svg" width="100%" />
</picture>

<sub>Noise-0.8 Accuracy (%) · 21 recorded entries · 6 backbone models · Best recorded: 76% (Direct · GPT-3.5-Turbo) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/rgb.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope and version

Reviewed the stated primary paper in full for methods, experimental setup, results and limitations; no independent reproduction.

- **Checked scope:** All main sections (construction, evaluation, error analyses, conclusion) and Tables 1–7 (no separate appendix in this PDF); Tables 5 and 7 visually verified.
- **Primary source:** [v1,2023-09-04](https://arxiv.org/pdf/2309.01431v1)
- **Release evaluator inspection:** [d2293eec8c76467c1572b3ebedcaca4e9b4e82f4](https://github.com/chen700564/RGB/blob/d2293eec8c76467c1572b3ebedcaca4e9b4e82f4/evalue.py)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:placement:START -->
## What changes relative to nearby evaluations

The following is an editorial protocol comparison, not an assertion of direct inheritance unless stated.

- **Compared to prior benchmarks:** Unlike ranking-focused retrieval benchmarks, RGB manipulates supplied context to diagnose how generators consume retrieved evidence.
- **Measurement shift:** It introduces explicit diagnostic axes for noise, abstention, integration, and counterfactual conflict without measuring a live search process.
<!-- EVIDENCE:placement:END -->

<!-- EVIDENCE:method:START -->
## Task and evidence construction

RGB defines four generator evidence-use stress modes under controlled contexts as its core measurement object.

- **Measurement object & construction:** Human-checked news questions retrieve ten Google pages, segmented into ≤300-token passages and densely reranked.
- **Controlled perturbations:** A nominal five-document setup varies noise ratio, answer absence, multi-document integration, and crafted counterfactuals, isolating generator robustness rather than retriever ranking.
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Conditions needed to interpret the results

Interpreting Tables 1, 3, 5, and 7 requires keeping subset sizes, exact-versus-semantic refusal definitions, and counterfactual screening thresholds explicit.

- **Evaluation protocol & scale:** Base noise/rejection sets declare 300 questions per language; integration and counterfactual sets declare 100 per language. ChatGPT refers to `gpt-3.5-turbo` without a dated snapshot.
- **Scoring rules:** Accuracy uses answer-substring matching (which does not guarantee contradiction-free responses); `Rej` checks a fixed refusal string whereas `Rej*` uses ChatGPT for semantic refusal judgment.
- **Counterfactual filter:** Counterfactual tests include only models exceeding 70% closed-book accuracy and explicitly warn them in the prompt about potentially erroneous documents.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## ChatGPT evidence-use diagnostics

ChatGPT percentages; declared testbeds: noise/rejection 300 per language, integration/counterfactual 100 per language; scored-denominator logs unavailable. Noise ratios are nominal; accuracy uses substring matching, Rej a specified string, Rej* semantic judgment.

| Measure/condition | English | Chinese |
|---|---|---|
| Noise 0 accuracy | 96.33 | 95.67 |
| Noise.8 accuracy | 76.0 | 70.67 |
| Integration noise 0 accuracy | 55 | 63 |
| Integration noise.4 accuracy | 34 | 47 |
| Only-noise Rej | 24.67 | 5.33 |
| Only-noise Rej* | 45 | 43.33 |
| Counterfactual closed-book accuracy | 89 | 91 |
| Counterfactual documents accuracy | 9 | 17 |

Source: Tables 1, 3, 5, 7 · [Paper](https://arxiv.org/pdf/2309.01431v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:interpretation:START -->
## What the comparisons establish

- **Report exact and semantic refusal together:** On Chinese pure-noise cases, `Rej` is 5.33% versus `Rej*` at 43.33%, showing that strict refusal conflates evidence failure with output-format noncompliance.
- **Counterfactual scope boundary:** Because counterfactual items are selected from facts known closed-book (89%/91% dropping to 9%/17%), findings do not generalize directly to unfamiliar knowledge.
<!-- EVIDENCE:interpretation:END -->

<!-- EVIDENCE:limitations:START -->
## Limits, source discrepancies and next test

- **Limitations & confounders:** Prompts explicitly warn of errors, and substring hits can coexist with contradictions. No material selected-cell conflict was found, though the counterfactual correction-rate denominator is insufficiently explicit and therefore omitted.
- **Evaluator & decoding gaps:** The [release evaluator](https://github.com/chen700564/RGB/blob/d2293eec8c76467c1572b3ebedcaca4e9b4e82f4/evalue.py) alters passage composition when candidates run short and skips exceptions without publishing exclusion logs; noise ratios remain nominal, and decoding settings are unspecified (code defaults and example commands conflict).
- **Remaining gap & next control:** End-to-end live search repair remains unmeasured; next, independently audit answers, abstention, and error correction inside real retrieval trajectories with logged denominators and pinned decoding.
<!-- EVIDENCE:limitations:END -->

Related benchmarks: [ragtruth](ragtruth.en.md) · [lit-ragbench](lit-ragbench.en.md)
