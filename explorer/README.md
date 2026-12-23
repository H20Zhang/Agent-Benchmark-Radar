# Agent Benchmark Radar — Interactive Explorer / 交互式评测浏览器

Zero-build, zero-dependency, bilingual (**English / 简体中文**), Light/Dark adaptive static web explorer for **Agent Benchmark Radar**.

零构建、零外部依赖、支持 **English / 简体中文** 与浅色/深色主题自适应的 **Agent Benchmark Radar** 静态交互式评测浏览器。

- **Live Web App (English):** https://h20zhang.github.io/awesome-agent-benchmarks/
- **在线交互网页（简体中文）：** https://h20zhang.github.io/awesome-agent-benchmarks/?lang=zh

---

## Quick Local Preview / 一行命令本地预览

From the **repository root**, start any static HTTP server (browsers restrict `fetch()` on `file://` URLs):

在**仓库根目录**启动任意静态文件服务器（浏览器安全策略会阻止 `file://` 下的 `fetch()`）：

```bash
python -m http.server 8000
```

Then open:

然后访问：

- English (default): `http://localhost:8000/explorer/`
- 简体中文: `http://localhost:8000/explorer/?lang=zh`

No `npm install`, no bundler, and no external CDN scripts are required — works 100% offline and directly on GitHub Pages.

无需 `npm install`、无需打包构建、无任何外部 CDN 依赖，可完全离线运行，也可直接通过 GitHub Pages 托管。

---

## Features & Views / 功能视图

| View / 视图 | Highlights / 核心能力 |
| --- | --- |
| **1. Master Overview (`总览表`)** | Instant search across names, summaries, capabilities, models, and methods (`/` shortcut); filter by Domain, **Saturation Tier** (`🔵 Frontier <50%` · `🟡 Climbing 50–80%` · `🔴 Saturated ≥80%` · `⚪ Unbounded` with live counts, matching the README v5 Scorecard), Stage, Evaluator, Open Code + Data, Has Scores, and Flagship; sort by Saturation Tier, Saturation % (Low↔High), Release Date, Tested Count, or Citations; inline Saturation badges, visual progress bars, and native `↓` score pills for lower-is-better metrics. |
| **2. Model × Benchmark Matrix (`模型 × 基准矩阵`)** | Interactive SOTA heatmap across model groups (`Flagship` / `All with Model Scores`, `All Models` / `Open-Weights Only`), clickable cells for exact model/method/split/source evidence, plus searchable Individual Model Coverage Leaderboard. |
| **3. Method & Score Visualizer (`方法覆盖与成绩可视化`)** | Split-pane explorer switching between **By Benchmark** (interactive inline SVG bar chart colored by model family with Launch Baseline reference line, comparability boundaries, and full entry table) and **By Method** (cross-benchmark adoption and direct sources). |
| **4. Latest Benchmarks Radar (`最新基准雷达`)** | `30d / 90d / 6m / All` time windows matching repository interval-overlap semantics, interactive stacked monthly momentum SVG chart (click any bar to filter by month), and newest benchmark cards with saturation badges and progress bars. |
| **Benchmark Inspector Drawer (`基准详情抽屉`)** | Click any benchmark to inspect bilingual summaries, saturation tier & progress bar, scale, facets, measurement strength, coverage gaps, confounders, embedded score chart, and direct links to reading notes (`../benchmarks/<id>(.en).md`) and raw JSON (`../data/results/<id>.json`). |

---

## URL Parameters / URL 快捷参数

- `?lang=en` or `?lang=zh` — switch interface language (persisted in `localStorage`)
- `?tab=overview|matrix|visualizer|latest` — jump directly to a view
- `?saturation=frontier|climbing|saturated|unbounded` — pre-filter the Master Overview by saturation tier (按饱和度分层预筛选总览表)
- `?benchmark=<id>` — open the Benchmark Inspector drawer for a specific benchmark (e.g. `?benchmark=locomo`)

---

## Client-Side Data Sources / 前端数据源

All data is fetched directly from canonical repository JSON files relative to `explorer/`:

- `../data/eval-summary.json` — canonical evaluation analytics, SOTA matrices, saturation metrics (`saturation_pct`, `saturation_tier`, `totals.saturation_tiers` matching the README v5 Scorecard), models, and methods
- `../data/benchmarks.json` — canonical benchmark metadata, evidence boundaries, artifacts, and citations
- `../data/locales/zh/benchmarks.json` — Chinese benchmark summaries
- `../data/taxonomy.json` — bilingual evaluation facet taxonomy

---

## Files / 文件结构

- `explorer/index.html` — semantic HTML5 shell with inline anti-FOUC theme initialization
- `explorer/style.css` — adaptive Light/Dark editorial design system aligned with repository SVG palettes
- `explorer/app.js` — pure ES module application with strict HTML escaping (`escHtml`) and URL sanitization (`safeUrl`)
- `explorer/README.md` — usage and architecture guide
