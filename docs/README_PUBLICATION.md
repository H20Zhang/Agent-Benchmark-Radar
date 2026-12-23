# Benchmark directory and web explorer

The English and Chinese README files list every benchmark once under its domain.
Select a name to open the [web explorer](https://h20zhang.github.io/awesome-agent-benchmarks/)
with that benchmark selected. Links use the canonical ID and the README language,
for example `?lang=zh&benchmark=locomo`. The inspector lives in `explorer/app.js`.

Keep the directory compact. Domain headings carry the label and count.
The timeline and domain scorecards retain summaries, dates, scores and sources.

## Update sources, then generate both languages

1. Update `data/benchmarks.json` and `data/locales/zh/benchmarks.json`, preserving
   source identity, date type/precision and verification dates.
2. Update paired `benchmarks/<id>.md` and `<id>.en.md` when substantive evidence
   changes. Change recipes in `data/recipes.json`; maintain editorial commentary
   in the paired `docs/reading-guide*.md`, not the generated README.
3. Run `node scripts/render-readme.mjs`, then
   `node scripts/render-readme.mjs --check` and
   `python -m unittest discover -s tests -v`.
4. Commit the inputs and every generated projection together. No Astro install,
   build or deployment is required for normal content maintenance.

The standalone renderer (`node scripts/render-readme.mjs`, backed by
`scripts/lib/`) is the sole publication generator; the retired
`web/scripts/sync-publication.mjs` wrapper was removed with `web/`. Citation
refresh regenerates the same projections; it must not reinstate old table
layouts. Discovery scan, citation refresh and result verification dates remain
independent. An editorial rewrite does not advance any of those factual
timestamps.

## Acceptance

The directory checks cover canonical IDs, names, domains, language, and order.
The timeline and domain checks cover chronology, summaries, dates, citations,
and links to benchmark notes and sources.

## Historical result headers

Every benchmark note carries a frozen historical reference directly under its title.
Edit `data/release-references.json`, not generated blocks or current leaderboard data.
The normal renderer updates both languages and `--check` validates them. See
[Historical release references](RELEASE_REFERENCES.md) for version, scope, and missing-evidence rules.
