# Agent Benchmark Radar

**Add every new benchmark through a GitHub pull request to [H20Zhang/Awesome-Agent-Benchmarks](https://github.com/H20Zhang/Awesome-Agent-Benchmarks) on `main`.** This applies to community contributions and maintainer discovery runs. Never push a new benchmark directly to `main`. The submitting agent returns the PR link. Maintainers [review and merge periodically](#review-and-merge).

Radar helps people find a benchmark, see what it tests and compare recorded model and method results. Keep the Awesome directory compact. Preserve the six domain links and matrix shortcuts in `scripts/render-readme.mjs`. Put the task, score conditions and sources in the explorer.

## Add a benchmark

Start with a paper, official repository or evaluation protocol. Run commands from the repository root with Python 3.12 and Node.js 24.

1. **Check for duplicates.** Search `data/benchmarks.json` and [open PRs](https://github.com/H20Zhang/Awesome-Agent-Benchmarks/pulls) by name, aliases, arXiv ID, DOI and repository. For a duplicate, return the existing link. A method paper that evaluates an existing benchmark belongs in [its results](#refresh-results).
2. **Check the evidence.** Read the primary paper or equivalent official protocol. Identify the reusable task, scoring rule, nearest benchmark and main limitation. Check the release date and its precision. If evidence is incomplete, report the gap and offer a [nomination](https://github.com/H20Zhang/Awesome-Agent-Benchmarks/issues/new?template=nominate-benchmark.yml). Never fill gaps with guesses.
3. **Start a branch** from current upstream `main`, for example `add/<id>`. Fork first if you lack write access. Prefer one benchmark per PR. Keep unrelated changes out.
4. **Preview the entry.** Choose a stable lowercase ID and one primary area from `agent-memory`, `rag`, `data-agent`, `coding-swe`, `computer-use` or `tool-workflow`. Replace the placeholders below. Use the first command for arXiv or the second for other official sources. Inspect the preview, then repeat with `--write` to create the draft.

```sh
python scripts/intake.py --arxiv "<arxiv-id>" --area "<area>" --id "<id>"
python scripts/intake.py --url "<official-url>" --title "<name>" --released "<YYYY-MM-DD-or-YYYY-MM>" --area "<area>" --id "<id>"
```

Complete the draft against [CURATION.md](CURATION.md) and [SCHEMA.md](SCHEMA.md). Check defaults, timestamps and source links. Replace every placeholder.

| Where | What to supply |
| --- | --- |
| `data/benchmarks.json` | Identity, source-backed dates, protocol, scale, constraints and explicit `facet_assignments` from `data/taxonomy.json`. |
| `data/locales/zh/benchmarks.json` | A Chinese summary matching the English record under the same ID. |
| `explorer/tasks.json` | One plain sentence per language (`en`, `zh`) describing the input and what the agent must do. |
| `benchmarks/<id>.en.md`, `benchmarks/<id>.md` | Matched evidence and limitations. Follow the [evidence contract](docs/NOTE_EVIDENCE_CONTRACT.md) and record reviewed sources and final note hashes in `data/note-evidence.json`. |
| `library/README.md`, `library/README.en.md` | Add the canonical row to `COMPLETE-TIMELINE` (newest first) and `COMPLETE-MAP:<area>` (oldest first). Match neighboring rows, including the primary link and `<!-- benchmark-id:<id> -->`. The sync script updates existing links only. |
| `data/results/<id>.json` | Verified results where available. Leave missing scores unknown. Keep release references in `data/release-references.json` separate from later results. |

For example, describe a search task as “Given a research question, find one specific paper or all papers that match the criteria.” Avoid generic claims like “tests advanced research ability.”

[Regenerate and check](#regenerate-and-check), commit the inputs and generated changes together, then push the branch to your fork or the repository. Open a PR titled `Add <name> (<area>)`. Include the source links, task, difference from the nearest entry, score conditions or missing data, and checks run. If you cannot open a PR, return the patch and explain what remains. Do not merge your own submission.

## Review and merge

On the first maintenance pass each week, an authorized maintainer reviews open benchmark PRs, including those from forks. Check the queue even if discovery found nothing new.

1. Review the latest diff against current `main`. Check for duplicates again. Verify the source, date, task, scoring protocol, translations and generated links. Inspect unexpected script or workflow changes separately. Treat submissions as untrusted and keep credentials out of contributor code.
2. Merge eligible PRs one at a time after **Validate Benchmark Radar** passes on the reviewed revision, repository requirements are met, and any conflicts, requested changes and unresolved threads are cleared. Leave drafts, disputed entries and failed checks open with a concrete reason.
3. Recheck the next PR against the updated registry. Resolve shared data changes at the source, regenerate derived files and rerun validation when needed. Never discard another contribution by choosing one entire generated file.
4. Verify the merged entry in both README tables and the deployed explorer after Pages finishes. Report merged PR links, pending items and blockers. A PR is pending until merged.

## Refresh results

Work **one benchmark at a time**, covering its methods and models together. The planner is read-only.

```sh
python scripts/refresh_queue.py --due-only --limit 10
python scripts/refresh_queue.py --id locomo --json
```

Use `checked_at`, `next_check` and the priority signals to choose work. The planner weighs citations, distinct recorded evaluation papers, visibility and live tracking. Older benchmarks and scores near the ceiling generally lengthen the interval. A citation alone does not establish use.

Check the official leaderboard, authors’ materials and later evaluation papers. Preserve the model version, method, split, metric, unit, direction, tools, budget, retries, date and source. Separate incompatible settings. Match model IDs against `data/models.json` and keep distinct methods separate. “Best score” means best recorded on the selected metric. Keep raw values and distinguish missing scores from zero.

After checking **all** tracks, even if scores stayed the same, record the actual check date. Replace `<id>` and `<date>` below. For a partial check, skip `--mark-checked` and report what remains.

```sh
python scripts/normalize_results.py --files "data/results/<id>.json"
python scripts/build_eval_index.py
python scripts/sota_check_queue.py --mark-checked "<id>" --date "<date>"
```

Use `YYYY-MM-DD` (UTC+8). The last command also syncs schedule metadata across result files. Inspect the diff. Only advance `data/freshness.json` after a real discovery scan. Keep citation refresh dates independent.

## Regenerate and check

For new or changed result files, normalize them first. Rebuild the index after any schedule updates. The README renderer also generates benchmark charts and release references.

```sh
python scripts/build_eval_index.py
node scripts/render-readme.mjs
python scripts/export_artifacts.py
python scripts/sync_library_links.py
python -m unittest discover -s tests -v
python scripts/validate_reading.py
python scripts/validate_detail_pages.py
git diff --check
git status --short
```

Run the remaining checks in [validate.yml](.github/workflows/validate.yml) before submission. Fix stale output in its inputs or generator. Never edit generated tables by hand or change evidence hashes to bypass review.

For explorer changes, serve the repository with `python -m http.server 8000 --bind 127.0.0.1` and open [the local explorer](http://127.0.0.1:8000/explorer/). Test English and Chinese on desktop and phone. Search by name, filter, expand the task, compare models and methods in the matrix, then reload a shared link. Keep wide tables scrollable within their container and avoid duplicate filters.
