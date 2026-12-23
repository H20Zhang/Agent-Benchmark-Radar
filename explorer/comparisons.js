// A benchmark's per-item best scores may come from different setups. Build
// comparison rows before taking a best score, using primary-track entries only.
const aliases = new Map([['amem','a-mem'], ['long-context','full-context']]);
const unnamed = new Set(['', 'unknown', 'none', 'default', 'standard', 'baseline',
  'paper-baseline', 'agent-baseline', 'best-reported-agent', 'best-baseline', 'base-model']);

function methodKey(entry) {
  const slug = (entry.method_name || '').trim().toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return aliases.get(slug) || slug;
}

function better(entry, previous, lower) {
  return !previous || (lower ? entry.score < previous.score : entry.score > previous.score);
}

export function buildComparisons(benchmarks, directories) {
  for (const dir of Object.values(directories)) {
    dir.setups = [];
    dir.labels = new Map();
  }
  for (const bm of benchmarks) {
    const track = bm.eval?.primary_track;
    if (!track) continue;
    const groups = { models:new Map(), methods:new Map() };
    const lower = track.direction === 'lower';
    function add(tab, item, key, label, entry) {
      const table = groups[tab];
      if (!table.has(key)) table.set(key, {id:bm.id,key,label,lower,entries:new Map()});
      const {entries} = table.get(key);
      if (better(entry, entries.get(item), lower)) entries.set(item, entry);
    }
    for (const entry of track.entries || []) {
      const model = directories.models.records.get(entry.model_id);
      if (!model || !Number.isFinite(entry.score)) continue;
      const key = methodKey(entry);
      if (unnamed.has(key)) continue;
      // Named methods must belong to this benchmark in the curated index.
      // Direct / Base remains a useful model comparison but isn't a method listing.
      const method = directories.methods.records.get(key);
      const named = method?.results.has(bm.id);
      if (!named && !['direct-base','zero-shot','few-shot'].includes(key)) continue;
      add('models', model.id, key, method?.name || entry.method_name, entry);
      if (named) add('methods', key, model.id, model.name, entry);
    }
    for (const tab of ['models','methods']) {
      for (const row of groups[tab].values()) {
        directories[tab].setups.push(row);
        directories[tab].labels.set(row.key,row.label);
      }
    }
  }
}

// Compute the selection list and displayed scores from the same rows.
// Counts are distinct benchmarks even when multiple setups are shared.
export function comparisonData(dir, items, control, inScope, choosing=false) {
  const rows = [], options = new Map(), examples = new Map(), candidates = new Map();
  for (const row of dir.setups) {
    if (!inScope(row.id)) continue;
    const selected = items.filter(item=>row.entries.has(item.id)).length;
    const shared = selected === items.length;
    // A first choice must have a partner. Later choices must overlap every
    // selected item on one row, including the same method or base.
    const eligible=choosing && dir.open
      ? [...row.entries.keys()].filter(id=>dir.records.get(id).open || items.some(item=>item.id===id)).length
      : row.entries.size;
    if (choosing && (!shared || eligible<2)) continue;
    if (eligible>=2 && shared) {
      options.set(row.key, (options.get(row.key)||0)+1);
      if(!examples.has(row.key)) examples.set(row.key,row.id);
    }
    if (control==='any' || (control!=='same' && control!==row.key)) continue;
    if (selected) rows.push({...row, filled:selected});
    for (const [id,entry] of row.entries) {
      if (!candidates.has(id)) candidates.set(id,{results:new Map(),shared:new Set()});
      const candidate=candidates.get(id);
      if (better(entry,candidate.results.get(row.id),row.lower)) {
        candidate.results.set(row.id,entry);
      }
      if (shared) candidate.shared.add(row.id);
    }
  }
  return {rows,options,examples,candidates};
}
