# Agent Benchmark Radar — Interactive Explorer / 交互式评测浏览器

Zero-build, zero-dependency, bilingual (**English / 简体中文**), Light/Dark adaptive static web explorer for **Agent Benchmark Radar**.

零构建、零外部依赖、支持 **English / 简体中文** 与浅色/深色主题自适应的 **Agent Benchmark Radar** 静态交互式评测浏览器。

- **Live Web App (English):** https://h20zhang.github.io/Awesome-Agent-Benchmarks/
- **在线交互网页（简体中文）：** https://h20zhang.github.io/Awesome-Agent-Benchmarks/?lang=zh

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

## Compare scores / 对比成绩

| View / 视图 | How to use it / 使用方式 |
| --- | --- |
| Benchmarks / 基准 | Search by name or task. Use Filters for domain and date on mobile. Choose the order next to search or tap a column heading. 手机端点「筛选」选领域和时间。点搜索框右侧的排序项或表头调整顺序。 |
| Methods / 方法 | [Compare Mem0 and A-Mem on LifeTrail](https://h20zhang.github.io/Awesome-Agent-Benchmarks/explorer/?tab=methods&on=lifetrail&item=mem0&item=a-mem&scores=1). Each row shares a base model. 点「同一底座」可固定整张表的底座模型。 |
| Models / 模型 | [Compare GPT-4o and Gemini 2.5 Pro with the same method](https://h20zhang.github.io/Awesome-Agent-Benchmarks/explorer/?tab=models&method=multi-turn-tool-agent&item=gpt-4o&item=gemini-2-5-pro&scores=1). 点「同一方法」可固定整张表的方法。 |

Resetting filters keeps the current order. In Models and Methods, tap the name or number column to sort. With a benchmark selected, the number column shows its score.

重置筛选会保留排序。模型和方法列表可以点名称或数字列的表头排序。选定基准后，数字列显示该基准的成绩。

Select **Compare** and choose two or more items. Each row uses one benchmark’s primary metric. Multiple shared setups get separate rows. Counts refer to distinct benchmarks. **Matrix** starts with the best available score per column and supports the same setup picker. Stronger shading marks better results within each row, including metrics where lower is better. Select a score for its source.

在「对比」中选择两项或更多。每行使用同一基准的主指标，不同组合分行显示，基准数去重。「矩阵」默认显示各列最佳成绩，也可以固定条件。同一行内，底色越深成绩越好。点击分数查看来源。

Three selections fit side by side on a phone. Swipe wider tables or use the arrows in the first column.

手机上可并排查看三项。宽表可横滑，也可以点首列表头的箭头逐列查看。

Matched names do not guarantee identical splits, budgets or tool access. Check the original sources. With an unrestricted selection, columns may use different setups.

即使模型和方法名称相同，数据划分、预算和工具权限仍可能有差别，请核对原文。选择「不限」时，各列成绩可能来自不同设置。

## Share a view / 分享视图

Copy the current URL to share the selection. 复制当前网址即可分享对比结果。

- `tab=overview&domain=agent-memory&window=6m&sort=date-desc` shows the last six months of memory benchmarks, newest first.
- `tab=models` or `tab=methods` with repeated `item=<id>` and `scores=1` opens the score table.
- `base=<model-id>` fixes a model in Methods. `method=<method-id>` fixes a method in Models. `same` matches within each row and `any` takes the best score per item.
- `on=<benchmark-id>` limits the comparison to a benchmark. `shared=0` includes incomplete rows.
- `benchmark=<id>` opens the benchmark details. `lang=en` or `lang=zh` sets the language.

## Client-Side Data Sources / 前端数据源

All data is fetched directly from canonical repository JSON files relative to `explorer/`:

- `../data/eval-summary.json` — canonical evaluation analytics, SOTA matrices, primary scores, models, and methods
- `../data/benchmarks.json` — canonical benchmark metadata, evidence boundaries, artifacts, and citations
- `../data/locales/zh/benchmarks.json` — Chinese benchmark summaries
- `../data/taxonomy.json` — bilingual evaluation facet taxonomy

---

## Files / 文件结构

- `explorer/index.html` — semantic HTML5 shell with inline anti-FOUC theme initialization
- `explorer/style.css` — adaptive Light/Dark editorial design system aligned with repository SVG palettes
- `explorer/app.js` — pure ES module application with strict HTML escaping (`escHtml`) and URL sanitization (`safeUrl`)
- `explorer/comparisons.js` — matches primary results by benchmark, method and model before selecting scores
- `explorer/README.md` — usage and architecture guide
