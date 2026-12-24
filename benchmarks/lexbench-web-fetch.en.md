# LexBench-Web-Fetch

<!-- RELEASE-REFERENCE:START -->
> [!NOTE]
> **Best at release (historical reference)** · `Initial release: 2026-12-17` · [Original source](https://arxiv.org/html/2612.28703v1)<br>
> **Moli (v1.1.31) — TSR (%): 75.56%** (best of 5 configs (97.37% RSR; 72/100 on ARW vs. 15–24/100, yet 0/10 on Documents)); **Chromium (v156 + node-html-markdown) — TSR (%): 58.65%** (runner-up and fastest (5,113 ms mean latency; 97.37% RSR, 38.72 pp RSR-TSR gap))<br>
> <sub>Table 3: LexBench-Web-Fetch v5.0.0 across all 532 live-web tasks (main-content scope, 45s timeout, <=1 retry), reporting programmatic contract TSR (%) and RSR (%). <em>Live URLs drift over time, leader Moli shares affiliation with Webstone/LB-WF maintainers, and full-content scope scores and commercial fetch APIs are not yet reported.</em></sub>
<!-- RELEASE-REFERENCE:END -->

<!-- NOTE-NAV:START -->
[中文](lexbench-web-fetch.md) · **English** &nbsp;|&nbsp; [🏠 Home](../README.md#registry-rag) · [📚 Library](../library/README.en.md) · [🧭 By Facet](../library/by-facet.en.md) · [📊 Structured Results JSON](../data/results/lexbench-web-fetch.json)
<!-- NOTE-NAV:END -->

<!-- BENCHMARK-CARD:START -->
| At a Glance | Specification |
| --- | --- |
| **Area & Stage** | RAG / Agentic Retrieval · 🔭 Frontier · `2026-12-17` |
| **Core Focus** | Live-web content acquisition benchmark (532 tasks across 8 categories in Webstone v5.0.0) using deterministic programmatic acceptance contracts to separate HTTP request success (94.9–97.4% RSR) from usable content delivery (43.4–75.6% TSR) for search and RAG agents. |
| **Evaluation Facets** | `Live and evolving corpora` · `Reliability and robustness` · `Web and live search` · `Execution success` · `Robustness and safety` · `Efficiency and cost` · `Deterministic metric` · `Executable verification` |
| **Primary Artifacts** | [📄 Paper](https://arxiv.org/abs/2612.28703v1) · [💻 Code](https://github.com/lexmount/webstone) · [📦 Data](https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch) · [🏆 Leaderboard](https://webstone.lexmount.io) · [📊 Results JSON](../data/results/lexbench-web-fetch.json) · [📚 Citations: 0](https://www.semanticscholar.org/paper/c75c53accacff6d4f0bafac6a0ecb334e4083c04) |
| **Related Benchmarks** | [Snapshot Compatibility Audit](snapshot-compatibility-audit.en.md) · [EvidenceAgentBench](evidenceagentbench.en.md) · [MERRIN](merrin.en.md) · [EvidenceQuest](evidencequest.en.md) |
<!-- BENCHMARK-CARD:END -->

<!-- BENCHMARK-SCORES:START -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/charts/lexbench-web-fetch-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/charts/lexbench-web-fetch-light.svg" />
  <img alt="LexBench-Web-Fetch primary-track score comparison chart (TSR (%))" src="../assets/charts/lexbench-web-fetch-light.svg" width="100%" />
</picture>

<sub>TSR (%) · 10 recorded entries · Best recorded: 75.56% (Moli (v1.1.31, native Markdown) / Moli v1.1.31) · [Model × Benchmark](../matrix/model-x-benchmark.md) · [Method Adoption](../matrix/method-adoption.md) · [Raw JSON](../data/results/lexbench-web-fetch.json)</sub>
<!-- BENCHMARK-SCORES:END -->

<!-- EVIDENCE:reading:START -->
## Reading scope

Read all 7 sections of the primary paper (covering Table 1 v5.0.0 532-task distribution across 8 categories, Table 2 four-dimension programmatic acceptance contracts, Table 3 five browser-based web-fetching configurations' category passes, TSR, RSR, and mean latency, and Section 4.2 LB-WMB static extraction comparison), and verified the Webstone GitHub repo, Hugging Face dataset, and public leaderboard are accessible online. No independent experiment reproduction.

[arXiv:2612.28703v1](https://arxiv.org/html/2612.28703v1) · [Webstone framework](https://github.com/lexmount/webstone) · [Hugging Face dataset](https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch) · [Official leaderboard](https://webstone.lexmount.io)
<!-- EVIDENCE:reading:END -->

<!-- EVIDENCE:method:START -->
## Measurement object and construction

LexBench-Web-Fetch (LB-WF)—the core benchmark of the Webstone framework's Web Fetch track—sets **standalone live-web content acquisition for search, RAG, and research agents** as its measurement object. It tests whether agent-oriented browsers and web-fetching tools turn live target URLs into usable, contract-compliant Markdown, structured records, media references, or files under real rendering and access challenges, rather than merely returning HTTP 200 status codes.

- **Eight live-web categories & four-dimension acceptance contracts:** Evolved across five versioned releases to **532 live URL tasks in v5.0.0** (Table 1), LB-WF covers Static Webpages (SW, 102), Dynamic Webpages (DW, 100), Popular Websites (PW, 100), Access-Restricted Websites (ARW, 100), Documents (D, 10), Embedded Webpage Media (EWM, 17), Direct Media Files (DMF, 3), and Articles (A, 100). Each task defines programmatic `main` and `full` acceptance contracts (Table 2) verifying Body anchors/facts, Structure fields/counts/links, Resource URLs, and File byte/signature integrity—yielding deterministic 0/1 task pass labels without an LLM judge.
- **Compared to prior benchmarks:** Unlike static HTML extraction suites (CleanEval, WebMainBench, WCXB) that omit live JavaScript rendering and anti-bot barriers, or end-to-end search/web agent suites ([BrowseComp](browsecomp.en.md), [EvoBrowseComp](evobrowsecomp.en.md), [DeepResearch Bench](deepresearch-bench.en.md)) that conflate acquisition failure with LLM reasoning, LB-WF isolates web-fetching infrastructure and explicitly measures the gap between Request Success Rate (`RSR`) and contract-compliant Task Success Rate (`TSR`).
<!-- EVIDENCE:method:END -->

<!-- EVIDENCE:setup:START -->
## Protocol and fair comparison

Webstone decouples method adapters from versioned task contracts and scoring rules, benchmarking five locally deployed browser-based web-fetching configurations under matched timeouts and retry caps alongside the 545-document static HTML companion benchmark LB-WMB.

- **Five local configurations & matched limits:** The evaluated configurations are `Moli (v1.1.31)`, `Chromium (v156.0.8078.108 + node-html-markdown)`, `Lightpanda (v1.0.6)`, `Obscura (v0.2.8)`, and `Kitesurf (Beta, local CDP)`. `Moli`, `Lightpanda`, and `Obscura` use native Markdown conversion, whereas `Chromium` pairs with `node-html-markdown`; thus results measure end-to-end fetching configurations rather than isolated browser engines. All five run LB-WF v5.0.0 under `main-content` scope with identical 45-second timeouts and at most one retry, logging both success rates and mean latency (ms) with retained output evidence.
- **Contract reliability check:** Acceptance contracts are cross-checked across multiple LLMs/agents and anchored to persistent page properties rather than volatile prices or feeds; a human audit covering >10% of tasks confirmed that all reviewed automated acceptance criteria matched intended requirements.
<!-- EVIDENCE:setup:END -->

<!-- EVIDENCE:result-1:START -->
## Selected primary evidence

Table 3: LexBench-Web-Fetch (LB-WF) v5.0.0 across all 532 live-web content acquisition tasks (SW 102, DW 100, PW 100, ARW 100, D 10, EWM 17, DMF 3, A 100) under main-content scope, 45-second timeout, and at most 1 retry across five locally deployed browser-based web-fetching configurations; scored via deterministic programmatic acceptance contracts (no LLM judge), reporting Task Success Rate TSR (%), Request Success Rate RSR (%), per-category passes, and Mean Latency (ms).

| Configuration | SW (102) | DW (100) | PW (100) | ARW (100) | D (10) | EWM (17) | DMF (3) | A (100) | TSR (%) | RSR (%) | Mean Latency (ms) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Moli (v1.1.31) | 91 | 80 | 53 | 72 | 0 | 13 | 3 | 90 | 75.56 | 97.37 | 11,385 |
| Chromium (v156.0.8078.108) | 89 | 71 | 57 | 15 | 0 | 10 | 1 | 69 | 58.65 | 97.37 | 5,113 |
| Lightpanda (v1.0.6) | 83 | 57 | 55 | 24 | 0 | 9 | 3 | 77 | 57.89 | 95.11 | 15,621 |
| Obscura (v0.2.8) | 87 | 44 | 56 | 16 | 0 | 11 | 3 | 84 | 56.58 | 94.92 | 11,322 |
| Kitesurf (Beta) | 71 | 30 | 22 | 18 | 1 | 11 | 1 | 77 | 43.42 | 96.05 | 12,829 |

Table 3 exposes three major bottlenecks in live-web acquisition infrastructure for search and RAG agents: first, **HTTP request success (`RSR`) severely masks content-delivery failure (`TSR`)**—all five systems post `94.92%–97.37%` `RSR`, yet `TSR` spans only **43.42%–75.56%**, creating up to a **52.63 pp** `RSR - TSR` gap on `Kitesurf` (and `38.72 pp` / `38.34 pp` gaps on `Chromium` and `Obscura`) when HTTP 200 responses return empty rendering shells, challenge pages, or stripped content. Second, **category failures are highly skewed**: `Moli` leads at **75.56%** `TSR` (`+16.91 pp` / 90 tasks ahead of runner-up `Chromium` at `58.65%`) primarily through Access-Restricted Websites (`72/100` vs. `15–24/100`) and Dynamic Webpages (`80/100` vs. `30–71/100`), whereas **Documents (D, 10 tasks)** defeat nearly every system (`0/10` for four tools and `1/10` for `Kitesurf`) and Popular Websites cap at `22–57/100`. Third, on the frozen-HTML companion `LB-WMB` (545 documents, Section 4.2), even leading `Moli` scores only `39.40` overall across text, code, formulas, and tables, showing extraction fidelity remains far from solved.

[arXiv:2612.28703v1](https://arxiv.org/html/2612.28703v1)
<!-- EVIDENCE:result-1:END -->

<!-- EVIDENCE:limitations:START -->
## Limits and next control

LexBench-Web-Fetch fills a critical evaluation gap at the live-web acquisition layer of search and RAG agents, yet live-web drift, first-party tool affiliation, small document/media slices, and missing downstream RAG linkage bound interpretation.

- **Limitations & confounders:** Live URLs evolve over time with site redesigns, geoblocking, and anti-bot changes, creating temporal drift across runs; top-scoring `Moli` is built by the same organization (Lexmount) as Webstone/LB-WF, introducing potential first-party benchmark-tool co-optimization bias until third-party web fetchers (e.g., Firecrawl, Jina Reader, Crawl4AI, Playwright) are independently benchmarked; Table 3 compares coupled browser-plus-Markdown stacks rather than isolating browser rendering from HTML-to-Markdown conversion; Documents (`n=10`) and Direct Media Files (`n=3`) are tiny slices, and quantitative results for the `full-content` scope are omitted from the paper.
- **Remaining gap & next control:** LB-WF evaluates stateless single-URL fetching without measuring downstream QA degradation when imperfect fetches feed search agents (e.g., [BrowseComp](browsecomp.en.md) or [DeepResearch Bench](deepresearch-bench.en.md)), nor authenticated multi-step retrieval. Next controls should benchmark independent third-party fetchers across both `main` and `full` scopes with dollar-per-1K-fetch accounting and paired downstream search-agent accuracy.
<!-- EVIDENCE:limitations:END -->

[arXiv:2612.28703v1](https://arxiv.org/html/2612.28703v1) · [GitHub](https://github.com/lexmount/webstone) · [Hugging Face](https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch) · [Leaderboard](https://webstone.lexmount.io)
