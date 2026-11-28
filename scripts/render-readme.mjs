import {spawnSync} from 'node:child_process';
/** README is the primary publication surface. This uses only Node's standard library. */
import {readFileSync, writeFileSync, existsSync, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve, dirname} from 'node:path';
import {loadRegistry} from './lib/registry.mjs';
import {loadChineseSummaries} from './lib/readme-localization.mjs';
import {publicationWindow} from './lib/publication.mjs';
import {chronological, releaseDate, inReleaseWindow, isoDay} from './lib/release-time.mjs';
import {loadAllResultSets} from './lib/results.mjs';
import {generateAssets} from './render-assets.mjs';

const root=resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read=(p)=>readFileSync(resolve(root,p),'utf8').replace(/\r\n/g,'\n');
const has=(p)=>existsSync(resolve(root,p));
const records=[...loadRegistry()], chinese=loadChineseSummaries(), results=loadAllResultSets();
const period=publicationWindow(), byId=new Map(records.map(x=>[x.id,x]));
const recipes=JSON.parse(read('data/recipes.json'));
const taxonomy=JSON.parse(read('data/taxonomy.json'));
const opportunities=JSON.parse(read('data/opportunities.json'));
const frontierShifts=JSON.parse(read('data/frontier_shifts.json'));
const genealogy=JSON.parse(read('data/genealogy.json'));
const evalSummary=JSON.parse(read('data/eval-summary.json'));
const evalBenchmarks=evalSummary.benchmarks||{};
const evalTotals=evalSummary.totals||{};
const matrixGroups=evalSummary.matrix_groups||[];
const areas=['agent-memory','rag','data-agent'];
const suffix={'agent-memory':'memory','rag':'rag','data-agent':'data'};
const names={'agent-memory':'Agent Memory',rag:'RAG / Agentic Retrieval','data-agent':'Data Agents'};
const dot={'agent-memory':'🟣',rag:'🟢','data-agent':'🟠'};
const short={zh:{'agent-memory':'🟣 记忆',rag:'🟢 检索','data-agent':'🟠 数据'},en:{'agent-memory':'🟣 Memory',rag:'🟢 Retrieval','data-agent':'🟠 Data'}};
const roleEmoji={foundation:'🏛️',transition:'↗',frontier:'🔭',precursor:'📜'};
const roleShort={
  zh:{foundation:'奠基',transition:'过渡',frontier:'前沿',precursor:'先驱'},
  en:{foundation:'Foundation',transition:'Transition',frontier:'Frontier',precursor:'Precursor'},
};
const evalShort={
  zh:{executable:'可执行验证',deterministic:'确定性指标','llm-judge':'LLM Judge',human:'人工评估'},
  en:{executable:'Executable',deterministic:'Deterministic','llm-judge':'LLM Judge',human:'Human'},
};
const groupColHeader={
  'gpt-5':'GPT-5/5.5',
  claude:'Claude 4/5',
  'gemini-3':'Gemini 3',
  'o-series':'o3/o4-mini',
  deepseek:'DeepSeek',
  qwen:'Qwen',
  'gpt-4':'GPT-4o/4.1',
  'gemini-2-5':'Gemini 2.5',
};
const sourceKindLabels={
  en:{'benchmark-paper':'Paper','method-paper':'Method','official-leaderboard':'Board','third-party-audit':'Audit'},
  zh:{'benchmark-paper':'原论文','method-paper':'方法论文','official-leaderboard':'官方榜','third-party-audit':'第三方复现'},
};
const clean=s=>String(s??'').replaceAll('|','&#124;').replace(/\n+/g,' ');
const cleanLinkLabel=s=>clean(s).replaceAll('[','&#91;').replaceAll(']','&#93;');
const safeHref=u=>String(u??'').trim().replaceAll('(','%28').replaceAll(')','%29');
const primary=x=>x.artifacts.paper||x.artifacts.project||x.artifacts.code||x.artifacts.data;
const note=(x,lang,prefix='')=>`${prefix}benchmarks/${x.id}${lang==='en'?'.en':''}.md`;
const modelMatrixFile=(lang,prefix='')=>`${prefix}matrix/model-x-benchmark${lang==='zh'?'.zh-CN':''}.md`;
const adoptionFile=(lang,prefix='')=>`${prefix}matrix/method-adoption${lang==='zh'?'.zh-CN':''}.md`;
const summary=(x,lang)=>lang==='zh'?chinese.get(x.id):x.summary;
const block=(name,body)=>`<!-- ${name}:START -->\n\n${body.trim()}\n\n<!-- ${name}:END -->`;
const anchor=id=>`<a id="${id}"></a>`;
const back=lang=>lang==='zh'?'[回到顶部](#top)':'[Back to top](#top)';
const optLink=(label,relPath)=>has(relPath)?`[${label}](${relPath})`:`\`${relPath}\``;

const facetedRecords=records.filter(x=>x.facet_assignments&&Object.keys(x.facet_assignments).length>0);
const openExecutableRecords=chronological(
  records.filter(x=>x.artifacts?.code&&x.artifacts?.data&&(x.facet_assignments?.evaluator||[]).some(e=>e==='executable'||e==='deterministic')),
);
const withGroupCount=records.filter(x=>Object.keys(evalBenchmarks[x.id]?.sota_by_group||{}).length>0).length;
const flagshipIds=areas.flatMap(a=>(evalSummary.flagship_ids?.[a]||[]).slice(0,8)).filter(id=>byId.has(id));
const enCount=(n,singular,plural)=>`${n} ${n===1?singular:plural}`;

function trunc(str,maxLen=18) {
  const s=String(str??'').replace(/\s+/g,' ').trim();
  if(s.length<=maxLen) return s;
  return `${s.slice(0,Math.max(1,maxLen-1)).replace(/[\s·,/(\-…]+$/,'')}…`;
}
function fmtNum(score) {
  if(typeof score!=='number'||!Number.isFinite(score)) return '—';
  const v=Object.is(score,-0)?0:score;
  const abs=Math.abs(v);
  let str;
  if(abs>0&&abs<0.01) str=v.toFixed(4);
  else if(abs>=0.01&&abs<1) str=v.toFixed(3);
  else if(Number.isInteger(v)) str=String(v);
  else str=v.toFixed(2);
  return str.replace(/(\.\d*?[1-9])0+$/,'$1').replace(/\.0+$/,'');
}
function fmtScore(score,unit='') {
  if(typeof score!=='number'||!Number.isFinite(score)) return '—';
  const num=fmtNum(score);
  const u=String(unit||'').trim();
  if(!u||/^(?:normalized )?score$/i.test(u)) return num;
  if(u==='%') return `${num}%`;
  if(/^points?$/i.test(u)) return `${num} pts`;
  return `${num} ${u}`;
}
function bestAttribution(best,maxMethod=18,maxModel=16) {
  if(!best) return '';
  const m=String(best.method_name||'').trim();
  const mod=String(best.model_display||'').trim();
  const hasModel=Boolean(mod&&mod!=='—');
  const hasMethod=Boolean(m&&m!=='—'&&m!=='Direct / Base');
  if(hasMethod&&hasModel) {
    if(m.toLowerCase().includes(mod.toLowerCase())) return trunc(m,maxMethod+maxModel);
    return `${trunc(m,maxMethod)} · ${trunc(mod,maxModel)}`;
  }
  if(hasModel) return trunc(mod,maxMethod+maxModel);
  if(hasMethod) return trunc(m,maxMethod+maxModel);
  return trunc(m||'Direct',maxMethod+maxModel);
}
function saturationBar(ev) {
  const pct=ev?.best_recorded?.normalized_pct;
  if(typeof pct!=='number'||!Number.isFinite(pct)) return '—';
  const clamped=Math.max(0,Math.min(100,pct));
  const filled=Math.round(clamped/10);
  const bar='▓'.repeat(filled)+'░'.repeat(10-filled);
  const arrow=ev?.primary_track?.direction==='lower'?' ↓':'';
  return `\`${bar}\` ${Math.round(clamped)}%${arrow}`;
}
function sourceKindBadges(kinds,lang) {
  const labels=sourceKindLabels[lang]||sourceKindLabels.en;
  const unique=[...new Set(kinds||[])];
  return unique.map(k=>`\`${labels[k]||k}\``).join(' · ')||'—';
}

function dateCell(x,lang) {
  const d=releaseDate(x), labels=lang==='zh'?{publication_at:'发表',data_release_at:'数据'}:{publication_at:'publication',data_release_at:'data'};
  let text=d.date+(d.field==='legacy_recorded_at'?'†':'');
  if(labels[d.field]) text+=` (${labels[d.field]})`;
  return `[${text}](${d.source||primary(x)})`;
}
function resources(x,lang) {
  const icons={paper:'📄',code:'💻',data:'📦',project:'🌐',leaderboard:'🏆'};
  const labels=lang==='zh'?{paper:'论文',code:'代码',data:'数据',project:'项目',leaderboard:'榜单'}:{paper:'Paper',code:'Code',data:'Data',project:'Project',leaderboard:'Board'};
  const seen=new Set();
  return Object.entries(labels).filter(([key])=>x.artifacts[key]&&!seen.has(x.artifacts[key])&&seen.add(x.artifacts[key])).map(([key,label])=>{
    const u=new URL(x.artifacts[key]);
    let icon=icons[key];
    if(key==='paper'&&u.hostname==='github.com'&&!/\.pdf$/i.test(u.pathname)){icon='📦';label=lang==='zh'?'仓库':'Repo';}
    else if(key==='paper'&&u.hostname==='huggingface.co'){icon='📦';label=lang==='zh'?'数据':'Data';}
    const text=lang==='zh'?label.split('').join('&#8288;'):label;
    return `[${icon} ${text}](${x.artifacts[key]})`;
  }).join(' · ')||'—';
}
function identity(x,lang,prefix='') { return `[${clean(x.name)}](${note(x,lang,prefix)}) <!-- benchmark-id:${x.id} -->`; }
function dateLegend(lang) {
  return lang==='zh'
    ? '> [!NOTE]\n> 日期链接到来源。**†** 为首发时间待核验的历史记录；仅有月份时不补造日期。'
    : '> [!NOTE]\n> Dates link to sources. **†** marks a historical date, not a verified first release; month-only dates retain their precision.';
}
function pictureWithPrefix(name,lang,alt,prefix='') {
  return `<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="${prefix}assets/${name}-${lang}-dark.svg" />\n  <source media="(prefers-color-scheme: light)" srcset="${prefix}assets/${name}-${lang}-light.svg" />\n  <img alt="${alt}" src="${prefix}assets/${name}-${lang}-light.svg" width="100%" />\n</picture>`;
}
function intro(lang) {
  const zh=lang==='zh';
  const scanBadge=period.asOf.replace(/-/g,'--');
  const topLangBar=zh
    ? '[English](README.md) · **简体中文**'
    : '**English** · [简体中文](README.zh-CN.md)';
  const langBadge=zh
    ? `[![English](https://img.shields.io/badge/Language-English-0F172A?style=flat-square&labelColor=334155)](README.md)`
    : `[![简体中文](https://img.shields.io/badge/Language-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-0F172A?style=flat-square&labelColor=334155)](README.zh-CN.md)`;
  const countBadge=`[![Benchmarks](https://img.shields.io/badge/Benchmarks-${records.length}-4F46E5?style=flat-square&labelColor=1E293B)](#all-benchmarks)`;
  const scanBadgeMd=`[![Discovery Scan](https://img.shields.io/badge/Discovery%20Scan-${scanBadge}-0D9488?style=flat-square&labelColor=1E293B)](#release-timeline)`;
  const ciBadge=`[![Validate](https://github.com/H20Zhang/Agent-Benchmark-Radar/actions/workflows/validate.yml/badge.svg)](https://github.com/H20Zhang/Agent-Benchmark-Radar/actions/workflows/validate.yml)`;
  const exportTarget=has('exports/benchmarks.bib')?'exports/benchmarks.bib':'#reading-paths';
  const exportBadge=`[![Exports](https://img.shields.io/badge/Exports-BibTeX%20%7C%20CSV%20%7C%20llms.txt-D97706?style=flat-square&labelColor=1E293B)](${exportTarget})`;
  const contribTarget=has('CONTRIBUTING.md')?'CONTRIBUTING.md':'CURATION.md';
  const contribBadge=`[![Contributing](https://img.shields.io/badge/Contributing-PRs%20Welcome-0284C7?style=flat-square&labelColor=1E293B)](${contribTarget})`;

  const heroAlt=zh
    ? `Agent Benchmark Radar 双语实证评测雷达（${records.length} 个基准，发现扫描 ${period.asOf}）`
    : `Agent Benchmark Radar bilingual evidence-first registry (${records.length} benchmarks, discovery scan ${period.asOf})`;
  const overviewAlt=zh
    ? 'Agent Benchmark Radar 领域分布、年度月度发布节奏与证据覆盖概览'
    : 'Agent Benchmark Radar domain balance, yearly release cadence, and evidence coverage overview';

  const navPrimary=[
    zh?'[核心基准总览](#flagship-overview)':'[Flagship overview](#flagship-overview)',
    zh?'[近期时间轴](#release-timeline)':'[Recent timeline](#release-timeline)',
    ...areas.map(a=>`[${names[a]} (${records.filter(x=>x.area===a).length})](#registry-${suffix[a]})`),
  ].join(' · ');

  const navSecondary=zh
    ? [
        `[模型 × 基准矩阵](${modelMatrixFile('zh')})`,
        `[论文方法图谱](${adoptionFile('zh')})`,
        `[多维标签索引](library/by-facet.md)`,
        `[评测组合](library/evaluation-recipes.md)`,
        `[研究空缺与谱系](docs/opportunities.md)`,
        `[交互式看板](explorer/README.md)`,
      ].join(' · ')
    : [
        `[Model × Benchmark](${modelMatrixFile('en')})`,
        `[Method Adoption](${adoptionFile('en')})`,
        `[Facet Index](library/by-facet.en.md)`,
        `[Eval Recipes](library/evaluation-recipes.en.md)`,
        `[Opportunities](docs/opportunities.en.md)`,
        `[Interactive Explorer](explorer/README.md)`,
      ].join(' · ');

  const quickExports=[
    optLink('**BibTeX**','exports/benchmarks.bib'),
    optLink('**CSV**','exports/benchmarks.csv'),
    optLink('**llms.txt**','llms.txt'),
  ].join(' · ');

  const quickStart=zh
    ? `| 🏆 核心基准与 SOTA | 🧩 模型 × 基准矩阵 | 🔬 论文方法与进展 | 🧭 交互看板与导出 |
|---|---|---|---|
| 直看下方[**${flagshipIds.length} 个旗舰基准总览**](#flagship-overview)与模型热力图，快速把握三领域进度与饱和度 | 查阅[**完整模型 × 基准矩阵**](${modelMatrixFile('zh')})（${withGroupCount} 基准 × ${matrixGroups.length} 模型族 · ${evalTotals.unique_models} 独立模型） | 浏览[**论文方法采用图谱**](${adoptionFile('zh')})（${evalTotals.benchmarks_with_results} 基准 · ${evalTotals.total_entries} 条成绩 · ${evalTotals.unique_methods} 种方法） | 启动[**零构建交互式看板**](explorer/README.md)，或一键获取 ${quickExports} |`
    : `| 🏆 Flagship & SOTA | 🧩 Model × Benchmark | 🔬 Methods & Progress | 🧭 Explorer & Exports |
|---|---|---|---|
| Scan the [**${flagshipIds.length} flagship benchmarks**](#flagship-overview) & SOTA heatmap below for scores and saturation | Open the [**Model × Benchmark Matrix**](${modelMatrixFile('en')}) (${withGroupCount} benchmarks × ${matrixGroups.length} model families · ${evalTotals.unique_models} models) | Explore the [**Method Adoption Atlas**](${adoptionFile('en')}) (${evalTotals.benchmarks_with_results} benchmarks · ${evalTotals.total_entries} entries · ${evalTotals.unique_methods} methods) | Launch the [**zero-build Explorer**](explorer/README.md), or pull ${quickExports} |`;

  return `${anchor('top')}

<div align="center">

${topLangBar}

${pictureWithPrefix('hero',lang,heroAlt)}

${langBadge}
${countBadge}
${scanBadgeMd}
${ciBadge}
${exportBadge}
${contribBadge}

${zh?'按时间与领域查找 Agent 评测基准，直接进入论文、代码与双语评测解读。':'Find agent benchmarks by date and research area, with direct links to papers, code, and bilingual evaluation notes.'}

${zh?'[English](README.md) · **简体中文**':'**English** · [简体中文](README.zh-CN.md)'} · **${records.length} ${zh?'个基准':'benchmarks'}** · ${zh?'发现扫描':'Discovery scan'} **${period.asOf}**

${navPrimary}<br />
${navSecondary}

</div>

${quickStart}

<div align="center">

${pictureWithPrefix('overview',lang,overviewAlt)}

</div>

${zh?'名称链接到双语解读；论文、代码和数据可直接访问。':'Names open bilingual reading notes; papers, code, and datasets are directly accessible.'}`;
}
function flagshipOverview(lang) {
  const zh=lang==='zh';
  const modelMatrixAlt=zh
    ? 'Agent Benchmark Radar 模型家族 × 旗舰基准 SOTA 热力矩阵'
    : 'Agent Benchmark Radar model family by flagship benchmark SOTA heatmap';
  const hubLinks=zh
    ? `[完整模型 × 基准矩阵 →](${modelMatrixFile('zh')}) · [论文方法图谱与图表 →](${adoptionFile('zh')}) · [启动交互式看板 →](explorer/README.md)`
    : `[Full Model × Benchmark Matrix →](${modelMatrixFile('en')}) · [Method Adoption & Charts →](${adoptionFile('en')}) · [Launch Interactive Explorer →](explorer/README.md)`;

  const rows=flagshipIds.map(id=>{
    const x=byId.get(id), ev=evalBenchmarks[id];
    const rIcon=roleEmoji[x.evolution_role]||'🔭';
    const primaryEval=x.facet_assignments?.evaluator?.[0];
    const stageEval=primaryEval?(evalShort[lang][primaryEval]||primaryEval):(roleShort[lang][x.evolution_role]||x.evolution_role);
    let evalCell='—';
    if(ev&&ev.entry_count>0){
      evalCell=zh
        ? `${ev.entry_count} 条${ev.unique_models>0?` / ${ev.unique_models} 模型`:''}`
        : `${enCount(ev.entry_count,'entry','entries')}${ev.unique_models>0?` / ${enCount(ev.unique_models,'model','models')}`:''}`;
    }
    let bestCell='—';
    if(ev?.best_recorded){
      const best=ev.best_recorded;
      const unit=ev.primary_track?.unit||'';
      const range=ev.primary_track?.range;
      const lb=ev.launch_baseline;
      let prefix='';
      if(lb&&typeof lb.score==='number'&&Number.isFinite(lb.score)&&Math.abs(lb.score-best.score)>1e-6){
        const sameScale=!Array.isArray(range)||(lb.score>=range[0]&&lb.score<=range[1]);
        if(sameScale) prefix=`${fmtScore(lb.score,unit)} → `;
      }
      const attr=bestAttribution(best,18,16);
      const attrLink=best.source?`[${cleanLinkLabel(attr)}](${safeHref(best.source)})`:clean(attr);
      bestCell=`${prefix}**${fmtScore(best.score,unit)}** (${attrLink})`;
    }
    return `| [**${clean(x.name)}**](${note(x,lang)})<br><sub>${short[lang][x.area]}</sub> | ${rIcon} ${clean(stageEval)} | ${resources(x,lang)} | ${evalCell} | ${bestCell} | ${saturationBar(ev)} |`;
  });

  return `${anchor('flagship-overview')}
## ${zh?'核心基准总览与模型 SOTA':'Flagship Overview & Model SOTA'}

${zh?`精选三领域共 **${flagshipIds.length} 个旗舰基准**（每领域 8 项），呈现主轨道已记录最佳成绩、被测覆盖度与原生指标饱和度（🏛️ 奠基 · ↗ 过渡 · 🔭 前沿）。`:`Curated **${flagshipIds.length} flagship benchmarks** (top 8 per domain) tracking primary-track recorded scores, evaluated breadth, and native-scale saturation (🏛️ Foundation · ↗ Transition · 🔭 Frontier).`}

${pictureWithPrefix('model-matrix',lang,modelMatrixAlt)}

${hubLinks}

| ${zh?'基准 | 阶段与验证 | 资料 | 被测数 | 已记录最佳（模型 / 方法） | 饱和度':'Benchmark | Stage & Eval | Artifacts | Evaluated | Recorded Best (Model / Method) | Saturation'} |
|---|---|---|---|---|---|
${rows.join('\n')}

${back(lang)}`;
}
function recent(lang) {
  const zh=lang==='zh', items=chronological(records).filter(x=>inReleaseWindow(x,period.recent));
  const months=[...new Set(items.map(x=>releaseDate(x).date.slice(0,7)))];
  const latestAlt=zh
    ? `最近六个月发布雷达（${isoDay(period.recent.start)} — ${period.asOf}，共 ${items.length} 项）`
    : `Last six months release radar (${isoDay(period.recent.start)} — ${period.asOf}, ${items.length} records)`;
  const table=months.map(month=>{
    const subset=items.filter(x=>releaseDate(x).date.startsWith(month));
    return `${anchor('month-'+month)}\n### ${month} · ${subset.length} ${zh?'项':subset.length===1?'record':'records'}\n\n| ${zh?'时间 | Benchmark | 考察内容 | 资&#8288;料':'Time | Benchmark | What it measures | Sources'} |\n|---|---|---|---|\n${subset.map(x=>`| ${dateCell(x,lang)} | ${identity(x,lang)}<br><sub>${short[lang][x.area]}</sub> | ${clean(summary(x,lang))} | ${resources(x,lang)} |`).join('\n')}`;
  }).join('\n\n');
  return `${anchor('release-timeline')}\n${anchor('timeline')}${anchor('latest')}${anchor('periods')}\n## ${zh?'最近六个月':'Last six months'}\n\n**${isoDay(period.recent.start)} — ${period.asOf}** · ${items.length} ${zh?'项；月份精度的边界记录按区间重叠纳入。':'records; month-only boundary records are included by interval overlap.'}\n\n${pictureWithPrefix('latest-radar',lang,latestAlt)}\n\n${months.map(m=>`[${m}](#month-${m})`).join(' · ')}\n\n${dateLegend(lang)}\n\n${block('TABLE-FIRST:RECENT',table)}\n\n${back(lang)}`;
}
function fullTables(lang) {
  const zh=lang==='zh';
  const matched=records.filter(x=>x.citations?.status==='ok');
  const dates=matched.map(x=>x.citations.updated_at).sort();
  const stamp=dates[0]===dates.at(-1)?dates[0]:`${dates[0]} — ${dates.at(-1)}`;
  const sourceNames=[...new Set(matched.map(x=>x.citations.source))].sort().map(s=>s==='openalex'?'OpenAlex':'Semantic Scholar').join(' / ')||'Semantic Scholar';
  const colLabel=sourceNames==='Semantic Scholar'?(zh?'引用数 (S2)':'Citations (S2)'):(zh?'引用数':'Citations');
  const landscapeAlt=zh
    ? `Agent Benchmark Radar 三领域演进全景（${records.length} 个基准，覆盖奠基、过渡与前沿阶段）`
    : `Agent Benchmark Radar three-domain evolution landscape (${records.length} benchmarks across foundation, transition, and frontier stages)`;
  let text=`${anchor('field-map')}${anchor('all-benchmarks')}\n## ${zh?'按领域浏览全部基准':'All benchmarks by area'}\n\n${zh?`全部 ${records.length} 个基准均在本页，按日期倒序；旧基准不会因时间较早而被移除。`:`All ${records.length} benchmarks remain on this page, newest first. Older benchmarks are retained.`}\n\n${pictureWithPrefix('landscape',lang,landscapeAlt)}\n\n${block('CITATION-META',zh?`> [!NOTE]\n> 引用数来自 ${sourceNames}，已匹配记录的核验日期为 **${stamp}**。\`—\` 是未知，\`0\` 是已核验零引用；引用数仅供背景参考。`:`> [!NOTE]\n> Citations come from ${sourceNames}; matched records were checked **${stamp}**. \`—\` means unknown; \`0\` is a verified zero. Counts are background context, not a ranking.`)}\n\n`;
  for(const a of areas){
    const subset=chronological(records.filter(x=>x.area===a));
    const rows=subset.map(x=>{
      const c=x.citations, cite=c?.status==='ok'?`[${c.count.toLocaleString('en-US')}](${c.url})`:'—';
      return `| ${dateCell(x,lang)} | ${identity(x,lang)} | ${clean(summary(x,lang))} | ${resources(x,lang)} | ${cite} |`;
    });
    text+=`${anchor('benchmark-'+suffix[a])}${anchor('registry-'+suffix[a])}\n### ${dot[a]} ${names[a]} · ${subset.length}\n\n${block('TABLE-FIRST:AREA:'+a,`| ${zh?`时间 | Benchmark | 考察内容 | 资&#8288;料 | ${colLabel}`:`Time | Benchmark | What it measures | Sources | ${colLabel}`} |\n|---|---|---|---|---:|\n${rows.join('\n')}`)}\n\n${back(lang)}\n\n`;
  }
  return text.trim();
}
function further(lang) {
  const zh=lang==='zh', s=zh?'':'.en';
  const exportLinks=[
    optLink('BibTeX','exports/benchmarks.bib'),
    optLink('CSV','exports/benchmarks.csv'),
    optLink('llms.txt','llms.txt'),
  ].join(' · ');
  const governanceLinks=[
    `[${zh?'收录规则':'Curation'}](CURATION.md)`,
    `[${zh?'日期与证据规范':'Schema'}](SCHEMA.md)`,
    ...(has('CONTRIBUTING.md')?[`[${zh?'贡献指南':'Contributing'}](CONTRIBUTING.md)`]:[]),
    `[${zh?'维护说明':'Maintenance'}](docs/README_PUBLICATION.md)`,
  ].join(' · ');

  const gridRows=zh
    ? [
        `| [**模型 × 基准 SOTA 矩阵**](${modelMatrixFile('zh')}) | ${withGroupCount} 基准 × ${matrixGroups.length} 模型族 · ${evalTotals.unique_models} 独立模型 | 按三领域展开完整模型家族 SOTA 矩阵与单模型评测覆盖排行，每格直达原论文出处 |`,
        `| [**论文方法采用与进展图谱**](${adoptionFile('zh')}) | ${evalTotals.benchmarks_with_results} 基准 · ${evalTotals.total_entries} 条成绩 · ${evalTotals.unique_methods} 种方法 | 追踪跨基准论文方法覆盖广度，以及全部 ${evalTotals.benchmarks_with_results} 个基准的首发基线、最佳记录与独立图表 |`,
        `| [**零构建交互式评测看板**](explorer/README.md) | 本地 / GitHub Pages 零依赖 Web 看板 | 即时多维搜索筛选、交互式 SOTA 热力矩阵、单基准柱状图可视化与详情抽屉 |`,
        `| [**按研究问题选评测**](library/evaluation-recipes.md) | ${recipes.length} 个评测组合 | 按研究主张给出 Core 与 Complement 组合、适用边界及下一步验证 |`,
        `| [**多维标签与可执行索引**](library/by-facet.md) | ${facetedRecords.length} 项已标注 · ${openExecutableRecords.length} 项开源可执行 | 按验证方式、评测环境、评测目标与领域能力交叉检索 |`,
        `| [**研究空缺、前沿迁移与谱系**](docs/opportunities.md) | ${opportunities.length} 项空缺 · ${frontierShifts.length} 项迁移 · 3 领域谱系 | 梳理尚未被充分评测的问题坐标、结构性变化与演进脉络 |`,
        `| [**编辑阅读指南与能力地图**](docs/reading-guide.md) | 3 幅领域能力图 | 编辑观察与能力演进地图，与原始基准表分开阅读 |`,
        `| [**结构化结果来源索引**](library/results.md) | ${results.size} 个基准 | 查看各基准结构化轨道、核验日期与原始 JSON，不在首页混排分数 |`,
        `| [**周期研究摘要**](digests/README.md) | 周度与月度归档 | 按入库时间闭环的周期综合摘要，追踪评价对象变化 |`,
        `| [**完整 Library**](library/README.md) | 全部 ${records.length} 项 | 完整时间线与三领域演进归档索引 |`,
        `| **机器可读导出** | ${exportLinks} | 面向论文引用、表格分析与 LLM 检索的标准导出格式 |`,
      ]
    : [
        `| [**Model × Benchmark SOTA Matrix**](${modelMatrixFile('en')}) | ${withGroupCount} benchmarks × ${matrixGroups.length} model families · ${evalTotals.unique_models} models | Full three-domain model-family SOTA matrices and individual model coverage leaderboard with primary sources |`,
        `| [**Paper / Method Adoption & Progress**](${adoptionFile('en')}) | ${evalTotals.benchmarks_with_results} benchmarks · ${evalTotals.total_entries} recorded results · ${evalTotals.unique_methods} methods | Cross-benchmark method adoption atlas plus per-benchmark launch baselines, best scores, and charts |`,
        `| [**Interactive Zero-Build Explorer**](explorer/README.md) | Local / GitHub Pages zero-dependency web app | Interactive search, multi-facet filters, clickable SOTA matrix, and per-benchmark score visualizer |`,
        `| [**Evaluation recipes**](library/evaluation-recipes.en.md) | ${recipes.length} suites | Core and Complement suites by research claim, with claim boundaries and next validations |`,
        `| [**Multi-dimension facet index**](library/by-facet.en.md) | ${facetedRecords.length} tagged · ${openExecutableRecords.length} open & executable | Cross-slice by evaluator type, environment, objective, and domain capabilities |`,
        `| [**Opportunities, shifts & genealogy**](docs/opportunities.en.md) | ${opportunities.length} gaps · ${frontierShifts.length} shifts · 3-area atlas | Open evaluation coordinates, structural frontier shifts, and foundation-to-frontier lineage |`,
        `| [**Editorial reading guide**](docs/reading-guide.en.md) | 3 capability maps | Editorial observations and capability maps, separated from raw benchmark tables |`,
        `| [**Result source index**](library/results.en.md) | ${results.size} benchmarks | Structured tracks, verification dates, and raw JSON sources; no cross-benchmark ranking on root |`,
        `| [**Research compactions**](digests/README.md) | Weekly & monthly digests | Immutable closed-period syntheses tracking changes in evaluation objects |`,
        `| [**Full Library**](library/README.en.md) | All ${records.length} benchmarks | Complete chronological and three-area evolution archive |`,
        `| **Machine-readable exports** | ${exportLinks} | Standard exports for citation managers, spreadsheets, and LLM indexing |`,
      ];

  const familyLine=zh
    ? '**Research Radar 姊妹库（专题方法）：** [Agent Memory](https://github.com/H20Zhang/Agent-Memory-Radar#field-map) · [Agentic RAG](https://github.com/H20Zhang/Agentic-RAG-Radar#field-map) · [Data Agent](https://github.com/H20Zhang/Data-Agent-Radar#field-map)'
    : '**Sibling Research Radars (methods):** [Agent Memory](https://github.com/H20Zhang/Agent-Memory-Radar#field-map) · [Agentic RAG](https://github.com/H20Zhang/Agentic-RAG-Radar#field-map) · [Data Agent](https://github.com/H20Zhang/Data-Agent-Radar#field-map)';

  const dumbbellAlt=zh
    ? 'Agent Benchmark Radar 核心基准首发基线与已记录最佳成绩演进哑铃图'
    : 'Agent Benchmark Radar flagship benchmark launch baseline to recorded best progress dumbbell chart';
  const adoptionAlt=zh
    ? 'Agent Benchmark Radar 跨基准论文方法与框架覆盖广度图谱'
    : 'Agent Benchmark Radar cross-benchmark paper and method adoption chart';
  const matrixAlt=zh
    ? 'Agent Benchmark Radar 评测验证方式与评测环境多维覆盖矩阵'
    : 'Agent Benchmark Radar evaluator and environment taxonomy coverage matrix';

  return `${anchor('reading-paths')}
## ${zh?'选评测与深入阅读':'Selection and further reading'}

> [!NOTE]
> ${zh?'以下页面与图表为辅助阅读与检索工具，不是基准质量排名；正式实验仍需核对任务、模型、工具、预算和判分协议。':'These surfaces and charts are reading and navigation aids, not benchmark quality rankings. Verify tasks, models, tools, budgets, and scoring protocols before running an evaluation.'}

### ${zh?'成绩演进：首发基线 → 已记录最佳':'Score Progress: Launch Baseline → Recorded Best'}

${pictureWithPrefix('progress-dumbbell',lang,dumbbellAlt)}

### ${zh?'跨基准论文方法与框架采用广度':'Cross-Benchmark Method & Framework Adoption'}

${pictureWithPrefix('method-adoption',lang,adoptionAlt)}

### ${zh?'验证方式与评测环境多维覆盖矩阵':'Evaluator & Environment Taxonomy Coverage'}

${pictureWithPrefix('taxonomy-matrix',lang,matrixAlt)}

${anchor('evaluation-recipes')}${anchor('recipe-memory')}${anchor('recipe-rag')}${anchor('recipe-data')}
${anchor('frontier-signals')}${anchor('frontier')}${anchor('changes')}${anchor('evolution')}${anchor('evaluation-frontiers')}
${anchor('result-snapshots')}
${anchor('library')}

| ${zh?'阅读与导出入口 | 覆盖范围 | 说明':'Surface | Coverage | Purpose'} |
|---|---|---|
${gridRows.join('\n')}

${familyLine}

---

${zh?'README 现为主阅读入口；独立网站已停用。':'The README is the primary reading surface; the standalone website is retired.'} ${governanceLinks}

${back(lang)}`;
}
function recipePage(lang){
  const zh=lang==='zh', s=zh?'':'.en', filename=zh?'README.zh-CN.md':'README.md';
  const nav=[
    `[${zh?'返回主入口':'Back to main README'}](../${filename}#evaluation-recipes)`,
    zh?'[English](evaluation-recipes.en.md)':'[中文](evaluation-recipes.md)',
    `[${zh?'模型 × 基准矩阵':'Model × Benchmark'}](${modelMatrixFile(lang,'../')})`,
    `[${zh?'论文方法图谱':'Method Adoption'}](${adoptionFile(lang,'../')})`,
    `[${zh?'多维标签索引':'Facet index'}](by-facet${s}.md)`,
    `[${zh?'研究空缺与谱系':'Opportunities & genealogy'}](../docs/opportunities${s}.md)`,
    `[${zh?'结果来源索引':'Result sources'}](results${s}.md)`,
  ].join(' · ');
  const jumps=areas.map(a=>`[${names[a]} (${recipes.filter(r=>r.area===a).length})](#recipe-${suffix[a]})`).join(' · ');

  return `${anchor('top')}
# ${zh?'按研究问题选评测':'Choose evaluations by research question'}

${nav}

${jumps}

> [!NOTE]
> ${zh?'这些组合是编辑建议，不自动证明某个研究主张。Core 是核心评测，Complement 是补充评测；更换组合或协议后需重新核验支持范围。':'These suites are editorial suggestions, not automatic evidence for a claim. Core and Complement have different roles. Changing the selection or protocol requires revalidating the supported claim.'}

${block('EVALUATION-RECIPES',areas.map(a=>`${anchor('recipe-'+suffix[a])}\n## ${names[a]}\n\n| ${zh?'研究问题 | 核心（Core） | 补充（Complement） | 支持范围与下一步':'Research question | Core | Complement | Claim boundary and next validation'} |\n|---|---|---|---|\n${recipes.filter(r=>r.area===a).map(r=>`| **${clean(r.claim[lang])}** | ${r.core.map(id=>`[${byId.get(id).name}](${note(byId.get(id),lang,'../')})`).join(' · ')} | ${r.complement.map(id=>`[${byId.get(id).name}](${note(byId.get(id),lang,'../')})`).join(' · ')} | ${clean(r.claim_boundary[lang])}<br>${zh?'下一步：':'Next: '}${clean(r.next_validation[lang])} |`).join('\n')}`).join('\n\n'))}

${back(lang)}
`;
}
function resultPage(lang){
  const zh=lang==='zh', s=zh?'':'.en', readmeName=zh?'README.zh-CN.md':'README.md';
  const labels=zh?{'paper-snapshot':'论文快照','verified-snapshot':'来源快照',live:'榜单快照'}:{'paper-snapshot':'Paper snapshot','verified-snapshot':'Source snapshot',live:'Leaderboard snapshot'};
  const nav=[
    `[${zh?'返回主入口':'Back to main README'}](../${readmeName}#result-snapshots)`,
    zh?'[English](results.en.md)':'[中文](results.md)',
    `[${zh?'模型 × 基准矩阵':'Model × Benchmark'}](${modelMatrixFile(lang,'../')})`,
    `[${zh?'论文方法图谱':'Method Adoption'}](${adoptionFile(lang,'../')})`,
    `[${zh?'评测组合':'Evaluation recipes'}](evaluation-recipes${s}.md)`,
    `[${zh?'多维标签索引':'Facet index'}](by-facet${s}.md)`,
    `[${zh?'研究空缺与谱系':'Opportunities & genealogy'}](../docs/opportunities${s}.md)`,
  ].join(' · ');
  const counts={live:0,'verified-snapshot':0,'paper-snapshot':0};
  for(const r of results.values()) counts[r.tracking_status]=(counts[r.tracking_status]||0)+1;
  const breakdown=Object.entries(labels).map(([k,v])=>`**${v}**: ${counts[k]||0}`).join(' · ');

  const rows=chronological(records.filter(x=>results.has(x.id))).map(x=>{
    const r=results.get(x.id);
    return `| ${identity(x,lang,'../')} | ${labels[r.tracking_status]} | ${r.tracks.length} | ${r.verified_at} | [JSON](../data/results/${x.id}.json) |`;
  });
  return `${anchor('top')}
# ${zh?'结果来源索引':'Result source index'}

${nav}

> [!NOTE]
> ${zh?`${results.size} 个基准已有结构化结果。点击基准名称阅读分数、适用条件及局限；JSON 保留各轨道的原始来源与已记录条件。核验日期不等于榜单实时更新，单条结果不代表当前最佳。`:`${results.size} benchmarks have structured results. Open each note for scores, conditions, and limitations; JSON preserves the source and recorded conditions for each track. Verification dates are not live refresh times, and one recorded result is not a current best.`}

${breakdown}

| Benchmark | ${zh?'来源类型 | 轨道数 | 结果核验 | 原始记录':'Source type | Tracks | Result verified | Raw record'} |
|---|---|---:|---|---|
${rows.join('\n')}

${back(lang)}
`;
}
function facetPage(lang){
  const zh=lang==='zh', s=zh?'':'.en', readmeName=zh?'README.zh-CN.md':'README.md';
  const nav=[
    `[${zh?'返回主入口':'Back to main README'}](../${readmeName}#reading-paths)`,
    zh?'[English](by-facet.en.md)':'[中文](by-facet.md)',
    `[${zh?'模型 × 基准矩阵':'Model × Benchmark'}](${modelMatrixFile(lang,'../')})`,
    `[${zh?'论文方法图谱':'Method Adoption'}](${adoptionFile(lang,'../')})`,
    `[${zh?'评测组合':'Evaluation recipes'}](evaluation-recipes${s}.md)`,
    `[${zh?'研究空缺与谱系':'Opportunities & genealogy'}](../docs/opportunities${s}.md)`,
    `[${zh?'结果来源索引':'Result sources'}](results${s}.md)`,
  ].join(' · ');

  const facetOrder=['evaluator','environment','objective','memory-capability','rag-capability','data-capability'];
  const facetMap=new Map(taxonomy.facets.map(f=>[f.id,f]));
  const orderedFacets=facetOrder.map(id=>facetMap.get(id)).filter(Boolean);
  const evaluatorLabels=new Map((facetMap.get('evaluator')?.options||[]).map(o=>[o.id,o.label[lang]]));

  const toc=[
    `[${zh?`开源且可执行就绪 (${openExecutableRecords.length})`:`Open & Executable Ready (${openExecutableRecords.length})`}](#open-executable-ready)`,
    ...orderedFacets.map(f=>`[${f.label[lang]}](#facet-${f.id})`),
  ].join(' · ');

  const unfaceted=records.length-facetedRecords.length;
  const coverageNote=zh
    ? `当前已有 **${facetedRecords.length} / ${records.length}** 个基准完成多维标签标注（其余 ${unfaceted} 项待补充标注，仍可在主 README 完整列表中浏览）。标签用于快速缩小候选集合，不替代对原始协议的核对。`
    : `**${facetedRecords.length} / ${records.length}** benchmarks currently carry structured facet annotations (${unfaceted} remaining records await facet tagging and are listed in the main README). Facets narrow candidate selection and do not replace protocol review.`;

  const openExecRows=openExecutableRecords.map(x=>{
    const evals=(x.facet_assignments?.evaluator||[]).map(id=>evaluatorLabels.get(id)||id).join(', ');
    return `| ${dateCell(x,lang)} | [${clean(x.name)}](${note(x,lang,'../')}) | ${short[lang][x.area]} | ${clean(evals)} | ${resources(x,lang)} |`;
  });

  const facetSections=orderedFacets.map(facet=>{
    const pool=facet.area?chronological(records.filter(x=>x.area===facet.area)):chronological(records);
    const rows=facet.options.map(opt=>{
      const matched=pool.filter(x=>(x.facet_assignments?.[facet.id]||[]).includes(opt.id));
      const links=matched.map(x=>`[${clean(x.name)}](${note(x,lang,'../')})`).join(' · ')||'—';
      return `| **${clean(opt.label[lang])}** | ${matched.length} | ${links} |`;
    });
    const scopeHint=facet.area
      ? (zh?`适用领域：${names[facet.area]}`:`Area scope: ${names[facet.area]}`)
      : (zh?'跨三领域通用维度':'Cross-domain dimension');
    return `${anchor('facet-'+facet.id)}
## ${facet.label[lang]}

_${scopeHint}_

| ${zh?'标签 | 数量 | 基准列表（按发布时间倒序）':'Facet | Count | Benchmarks (newest first)'} |
|---|---:|---|
${rows.join('\n')}

${back(lang)}`;
  });

  const matrixAlt=zh
    ? 'Agent Benchmark Radar 评测验证方式与评测环境多维覆盖矩阵'
    : 'Agent Benchmark Radar evaluator and environment taxonomy coverage matrix';

  return `${anchor('top')}
# ${zh?'多维标签与可执行索引':'Multi-Dimension Facet & Executable Index'}

${nav}

> [!NOTE]
> ${coverageNote}

${pictureWithPrefix('taxonomy-matrix',lang,matrixAlt,'../')}

${toc}

${anchor('open-executable-ready')}
## ${zh?`开源且可执行就绪 · ${openExecutableRecords.length}`:`Open & Executable Ready · ${openExecutableRecords.length}`}

${zh?'同时具备**公开代码仓库**、**公开数据集**以及**可执行验证或确定性指标**的基准，适合快速复现与回归测试：':'Benchmarks with **public code**, **public datasets**, and **executable or deterministic evaluation**, ready for reproducible runs:'}

| ${zh?'时间 | Benchmark | 领域 | 验证方式 | 资料':'Time | Benchmark | Area | Evaluator | Sources'} |
|---|---|---|---|---|
${openExecRows.join('\n')}

${back(lang)}

${facetSections.join('\n\n')}
`;
}
function opportunitiesPage(lang){
  const zh=lang==='zh', s=zh?'':'.en', readmeName=zh?'README.zh-CN.md':'README.md';
  const nav=[
    `[${zh?'返回主入口':'Back to main README'}](../${readmeName}#evaluation-frontiers)`,
    zh?'[English](opportunities.en.md)':'[中文](opportunities.md)',
    `[${zh?'模型 × 基准矩阵':'Model × Benchmark'}](${modelMatrixFile(lang,'../')})`,
    `[${zh?'论文方法图谱':'Method Adoption'}](${adoptionFile(lang,'../')})`,
    `[${zh?'编辑阅读指南':'Reading guide'}](reading-guide${s}.md)`,
    `[${zh?'评测组合':'Evaluation recipes'}](../library/evaluation-recipes${s}.md)`,
    `[${zh?'多维标签索引':'Facet index'}](../library/by-facet${s}.md)`,
  ].join(' · ');

  const toc=[
    `[${zh?`前沿结构迁移 (${frontierShifts.length})`:`Frontier Shifts (${frontierShifts.length})`}](#frontier-shifts)`,
    `[${zh?`开放研究空缺 (${opportunities.length})`:`Open Research Opportunities (${opportunities.length})`}](#open-opportunities)`,
    `[${zh?'三领域演进谱系 (3)':'Three-Domain Genealogy Atlas (3)'}](#genealogy-atlas)`,
  ].join(' · ');

  const linkBench=(ids,withDate=false)=>ids.map(id=>{
    const x=byId.get(id);
    if(!x) return id;
    const tag=withDate?` (${releaseDate(x).date.slice(0,7)})`:'';
    return `[${clean(x.name)}](${note(x,lang,'../')})${tag}`;
  }).join(' · ');

  const confLabel=c=>zh?({high:'高',medium:'中',low:'低'}[c]||c):({high:'High',medium:'Medium',low:'Low'}[c]||c);
  const roleLabel=r=>zh?({foundation:'奠基（Foundation）',transition:'过渡（Transition）',frontier:'前沿（Frontier）'}[r]||r):({foundation:'Foundation',transition:'Transition',frontier:'Frontier'}[r]||r);

  const shiftRows=frontierShifts.map(item=>`| ${names[item.area]} | ${item.period} | **${clean(item.title[lang])}** | ${clean(item.delta[lang])}<br>**${zh?'影响：':'Consequence: '}**${clean(item.consequence[lang])} | ${linkBench(item.benchmarks)} | ${item.verified_at} |`);

  const oppSummaryRows=opportunities.map(item=>`| ${names[item.area]} | [**${clean(item.title[lang])}**](#opp-${item.id}) | ${confLabel(item.confidence)} | ${linkBench(item.benchmarks)} | ${item.verified_at} |`);

  const oppCards=opportunities.map(item=>`${anchor('opp-'+item.id)}
### ${item.title[lang]}

**${names[item.area]}** · ${zh?'置信度':'Confidence'}: \`${confLabel(item.confidence)}\` · ${zh?'核验日期':'Verified'}: \`${item.verified_at}\`

- **${zh?'为什么重要':'Why it matters'}:** ${item.why_it_matters[lang]}
- **${zh?'现有覆盖':'Current coverage'}:** ${item.current_coverage[lang]}
- **${zh?'下一评测坐标':'Next coordinate'}:** ${item.next_coordinate[lang]}
- **${zh?'候选评测设计':'Candidate evaluation'}:** ${item.candidate_evaluation[lang]}
- **${zh?'关联基准':'Linked benchmarks'}:** ${linkBench(item.benchmarks,true)}`);

  const genealogySections=genealogy.areas.map(area=>{
    const rows=area.stages.map(stage=>`| **${clean(stage.label[lang])}** | ${roleLabel(stage.role)} | ${linkBench(stage.benchmarks,true)} |`);
    return `${anchor('genealogy-'+suffix[area.id])}
### ${names[area.id]}

> ${area.thesis[lang]}

| ${zh?'阶段 | 演进角色 | 代表基准':'Stage | Role | Representative benchmarks'} |
|---|---|---|
${rows.join('\n')}`;
  });

  const landscapeAlt=zh
    ? `Agent Benchmark Radar 三领域演进全景（${records.length} 个基准，覆盖奠基、过渡与前沿阶段）`
    : `Agent Benchmark Radar three-domain evolution landscape (${records.length} benchmarks across foundation, transition, and frontier stages)`;

  return `${anchor('top')}
# ${zh?'研究空缺、前沿迁移与评测谱系':'Research Opportunities, Frontier Shifts & Genealogy Atlas'}

${nav}

${toc}

> [!NOTE]
> ${zh?'本页基于结构化编辑数据（`data/frontier_shifts.json`、`data/opportunities.json`、`data/genealogy.json`）自动生成，旨在帮助研究者定位尚未被充分覆盖的评测坐标；各项均附核验日期与关联基准，不构成基准质量排名。':'Generated from structured editorial data (`data/frontier_shifts.json`, `data/opportunities.json`, `data/genealogy.json`) to help researchers locate under-covered evaluation coordinates. Each entry carries a verification date and linked benchmarks and is not a quality ranking.'}

${pictureWithPrefix('landscape',lang,landscapeAlt,'../')}

${anchor('frontier-shifts')}
## ${zh?`前沿结构迁移 · ${frontierShifts.length}`:`Frontier Shifts · ${frontierShifts.length}`}

| ${zh?'领域 | 周期 | 迁移主题 | 变化与研究影响 | 关联基准 | 核验':'Area | Period | Shift | Delta & consequence | Linked benchmarks | Verified'} |
|---|---|---|---|---|---|
${shiftRows.join('\n')}

${back(lang)}

${anchor('open-opportunities')}
## ${zh?`开放研究空缺 · ${opportunities.length}`:`Open Research Opportunities · ${opportunities.length}`}

| ${zh?'领域 | 研究空缺 | 置信度 | 关联基准 | 核验':'Area | Opportunity | Confidence | Linked benchmarks | Verified'} |
|---|---|---|---|---|
${oppSummaryRows.join('\n')}

${oppCards.join('\n\n')}

${back(lang)}

${anchor('genealogy-atlas')}
## ${zh?'三领域演进谱系':'Three-Domain Genealogy Atlas'}

${genealogySections.join('\n\n')}

${back(lang)}
`;
}
function matrixModelPage(lang){
  const zh=lang==='zh', s=zh?'':'.en', readmeName=zh?'README.zh-CN.md':'README.md';
  const nav=[
    `[${zh?'返回主入口':'Back to main README'}](../${readmeName}#flagship-overview)`,
    zh?'[English](model-x-benchmark.md)':'[简体中文](model-x-benchmark.zh-CN.md)',
    `[${zh?'论文方法图谱':'Method Adoption'}](${zh?'method-adoption.zh-CN.md':'method-adoption.md'})`,
    `[${zh?'结果来源索引':'Result Sources'}](../library/results${s}.md)`,
    `[${zh?'多维标签索引':'Facet Index'}](../library/by-facet${s}.md)`,
    `[${zh?'交互式看板':'Interactive Explorer'}](../explorer/README.md)`,
  ].join(' · ');

  const areaBuckets=new Map();
  for(const a of areas){
    const subset=records
      .filter(x=>x.area===a&&Object.keys(evalBenchmarks[x.id]?.sota_by_group||{}).length>=1)
      .sort((left,right)=>{
        const lc=Object.keys(evalBenchmarks[left.id]?.sota_by_group||{}).length;
        const rc=Object.keys(evalBenchmarks[right.id]?.sota_by_group||{}).length;
        return rc-lc||releaseDate(right).date.localeCompare(releaseDate(left).date)||left.name.localeCompare(right.name);
      });
    areaBuckets.set(a,subset);
  }

  const topModels=(evalSummary.models||[]).slice(0,35);
  const jumps=[
    ...areas.map(a=>`[${dot[a]} ${names[a]} (${areaBuckets.get(a).length})](#matrix-${suffix[a]})`),
    `[${zh?`单模型评测覆盖排行 (Top ${topModels.length})`:`Individual Model Coverage (Top ${topModels.length})`}](#model-leaderboard)`,
  ].join(' · ');

  const modelMatrixAlt=zh
    ? 'Agent Benchmark Radar 模型家族 × 旗舰基准 SOTA 热力矩阵'
    : 'Agent Benchmark Radar model family by flagship benchmark SOTA heatmap';

  const groupHeaders=matrixGroups.map(g=>groupColHeader[g.id]||g.label);
  const headerLine=`| ${zh?'基准（指标）':'Benchmark (Metric)'} | ${groupHeaders.join(' | ')} | ${zh?'已记录最佳':'Best Recorded'} |`;
  const sepLine=`|---|${matrixGroups.map(()=>':---:').join('|')}|:---:|`;

  const domainSections=areas.map(a=>{
    const subset=areaBuckets.get(a);
    const rows=subset.map(x=>{
      const ev=evalBenchmarks[x.id];
      const unit=ev?.primary_track?.unit||'';
      const metricLabel=ev?.primary_track?.metric_label||'';
      const dirArrow=ev?.primary_track?.direction==='lower'?' ↓':'';
      const col1=`[**${clean(x.name)}**](${note(x,lang,'../')})<br><sub>${clean(trunc(metricLabel,28))}${dirArrow}</sub>`;
      const groupCells=matrixGroups.map(g=>{
        const cell=ev?.sota_by_group?.[g.id];
        if(!cell) return '—';
        const scoreStr=fmtScore(cell.score,unit);
        const rawLabel=(cell.method_name&&cell.method_name!=='Direct / Base')
          ? cell.method_name
          : (cell.model_display&&cell.model_display!=='—'?cell.model_display:(cell.method_name||'Direct'));
        const shortLabel=trunc(rawLabel,18);
        const sub=cell.source?`[${cleanLinkLabel(shortLabel)}](${safeHref(cell.source)})`:clean(shortLabel);
        return `**${scoreStr}**<br><sub>${sub}</sub>`;
      });
      let bestCol='—';
      if(ev?.best_recorded){
        const best=ev.best_recorded;
        const scoreStr=fmtScore(best.score,unit);
        const shortLabel=trunc(bestAttribution(best,14,12),18);
        const sub=best.source?`[${cleanLinkLabel(shortLabel)}](${safeHref(best.source)})`:clean(shortLabel);
        bestCol=`**${scoreStr}**<br><sub>${sub}</sub>`;
      }
      return `| ${col1} | ${groupCells.join(' | ')} | ${bestCol} |`;
    });

    return `${anchor('matrix-'+suffix[a])}
## ${dot[a]} ${names[a]} · ${subset.length}

${headerLine}
${sepLine}
${rows.join('\n')}

${back(lang)}`;
  });

  const modelRows=topModels.map(m=>{
    const weights=zh?(m.open_weights?'`开源`':'`闭源`'):(m.open_weights?'`Open`':'`Closed`');
    const ids=(m.benchmarks||[]).filter(id=>byId.has(id));
    const shown=ids.slice(0,8).map(id=>`[${clean(byId.get(id).name)}](${note(byId.get(id),lang,'../')})`).join(' · ');
    const extra=ids.length>8?` · *+${ids.length-8}*`:'';
    const benchList=shown?`${shown}${extra}`:'—';
    return `| **${clean(m.display)}** | ${clean(m.family)} | ${weights} | **${m.benchmark_count}** | ${benchList} |`;
  });

  return `${anchor('top')}
# ${zh?'模型 × 基准 SOTA 矩阵':'Model × Benchmark SOTA Matrix'}

${nav}

> [!NOTE]
> ${zh?'**可比性说明：** 每个单元格展示该基准主可比轨道原生指标下、**对应底座模型家族的已记录最高成绩**（`↓` 表示越低越好）。`—` 表示暂未录入可比记录（绝不代表零分）。点击任意方法或模型标签即可核验原始论文或官方榜单；不同协议与指标不做跨行平均。':'**Comparability rules:** Each cell shows the **highest recorded score using that backbone model family** on the benchmark\'s primary comparable track and native metric (`↓` marks lower-is-better). `—` means not yet recorded (never zero). Click any method or model label to verify the primary source paper or official board; scores are never averaged across incompatible protocols.'}

${zh?`**${withGroupCount}** 个含模型族成绩基准 × **${matrixGroups.length}** 个模型族 · **${evalTotals.unique_models}** 个独立底座模型 · 发现扫描 **${period.asOf}**`:`**${withGroupCount}** benchmarks with model-family scores × **${matrixGroups.length}** model families · **${evalTotals.unique_models}** individual models · Discovery scan **${period.asOf}**`}

${pictureWithPrefix('model-matrix',lang,modelMatrixAlt,'../')}

${jumps}

${domainSections.join('\n\n')}

${anchor('model-leaderboard')}
## ${zh?`单底座模型评测覆盖排行（Top ${topModels.length}）`:`Individual Backbone Model Coverage (Top ${topModels.length} Models)`}

${zh?`按在结构化结果中被评测过的基准数量降序排列（展示全部 ${evalTotals.unique_models} 个独立模型中的前 ${topModels.length} 项）：`:`Ranked by number of benchmarks with recorded evaluation entries (top ${topModels.length} of ${evalTotals.unique_models} distinct models):`}

| ${zh?'模型 | 家族 | 权重 | 基准数 | 已评测基准':'Model | Family | Weights | Benchmarks | Evaluated Benchmarks'} |
|---|---|---|---:|---|
${modelRows.join('\n')}

${back(lang)}
`;
}
function matrixAdoptionPage(lang){
  const zh=lang==='zh', s=zh?'':'.en', readmeName=zh?'README.zh-CN.md':'README.md';
  const nav=[
    `[${zh?'返回主入口':'Back to main README'}](../${readmeName}#flagship-overview)`,
    zh?'[English](method-adoption.md)':'[简体中文](method-adoption.zh-CN.md)',
    `[${zh?'模型 × 基准矩阵':'Model × Benchmark'}](${zh?'model-x-benchmark.zh-CN.md':'model-x-benchmark.md'})`,
    `[${zh?'结果来源索引':'Result Sources'}](../library/results${s}.md)`,
    `[${zh?'多维标签索引':'Facet Index'}](../library/by-facet${s}.md)`,
    `[${zh?'交互式看板':'Interactive Explorer'}](../explorer/README.md)`,
  ].join(' · ');

  const crossMethods=(evalSummary.methods||[])
    .filter(m=>m.benchmark_count>=2)
    .sort((a,b)=>b.benchmark_count-a.benchmark_count||a.name.localeCompare(b.name));

  const areaBuckets=new Map();
  for(const a of areas){
    areaBuckets.set(a,chronological(records.filter(x=>x.area===a&&evalBenchmarks[x.id]?.has_results)));
  }

  const jumps=[
    `[${zh?`跨基准方法与框架 (${crossMethods.length})`:`Cross-Benchmark Methods (${crossMethods.length})`}](#cross-methods)`,
    ...areas.map(a=>`[${dot[a]} ${names[a]} (${areaBuckets.get(a).length})](#adoption-${suffix[a]})`),
  ].join(' · ');

  const adoptionAlt=zh
    ? 'Agent Benchmark Radar 跨基准论文方法与框架覆盖广度图谱'
    : 'Agent Benchmark Radar cross-benchmark paper and method adoption chart';
  const dumbbellAlt=zh
    ? 'Agent Benchmark Radar 核心基准首发基线与已记录最佳成绩演进哑铃图'
    : 'Agent Benchmark Radar flagship benchmark launch baseline to recorded best progress dumbbell chart';

  const crossRows=crossMethods.map(m=>{
    const items=(m.benchmarks||[]).map(b=>{
      const rec=byId.get(b.benchmark_id);
      const bmLink=rec?`[${clean(rec.name)}](${note(rec,lang,'../')})`:clean(b.benchmark_name);
      const scoreStr=fmtScore(b.score,b.unit);
      const scorePart=b.source?`[${cleanLinkLabel(scoreStr)}](${safeHref(b.source)})`:scoreStr;
      return `${bmLink}: ${scorePart}`;
    }).join(' · ');
    return `| **${clean(m.name)}** | **${m.benchmark_count}** | ${items||'—'} |`;
  });

  const domainSections=areas.map(a=>{
    const subset=areaBuckets.get(a);
    const rows=subset.map(x=>{
      const ev=evalBenchmarks[x.id];
      const unit=ev?.primary_track?.unit||'';
      const range=ev?.primary_track?.range;
      const metricLabel=ev?.primary_track?.metric_label||'';
      const dirArrow=ev?.primary_track?.direction==='lower'?' ↓':'';
      const col1=`[**${clean(x.name)}**](${note(x,lang,'../')})<br><sub>${clean(trunc(metricLabel,28))}${dirArrow}</sub>`;
      const testedCol=zh
        ? `${ev.entry_count} 条${ev.unique_models>0?`<br><sub>${ev.unique_models} 模型</sub>`:''}`
        : `${enCount(ev.entry_count,'entry','entries')}${ev.unique_models>0?`<br><sub>${enCount(ev.unique_models,'model','models')}</sub>`:''}`;
      const sourcesCol=sourceKindBadges(ev.source_kinds,lang);

      let launchCol='—';
      const lb=ev?.launch_baseline;
      if(lb&&typeof lb.score==='number'&&Number.isFinite(lb.score)){
        const sameScale=!Array.isArray(range)||(lb.score>=range[0]&&lb.score<=range[1]);
        const lbScore=sameScale?fmtScore(lb.score,unit):fmtNum(lb.score);
        const sys=lb.system?trunc(lb.system,24):'';
        if(sys){
          const sysSub=lb.source?`[${cleanLinkLabel(sys)}](${safeHref(lb.source)})`:clean(sys);
          launchCol=`${lbScore}<br><sub>${sysSub}</sub>`;
        } else {
          launchCol=lb.source?`[${cleanLinkLabel(lbScore)}](${safeHref(lb.source)})`:lbScore;
        }
      }

      let bestCol='—';
      if(ev?.best_recorded){
        const best=ev.best_recorded;
        const bestScore=fmtScore(best.score,unit);
        const attr=bestAttribution(best,18,16);
        const sub=best.source?`[${cleanLinkLabel(attr)}](${safeHref(best.source)})`:clean(attr);
        bestCol=`**${bestScore}**<br><sub>${sub}</sub>`;
      }

      const hasChart=ev.has_chart===true&&Array.isArray(ev.primary_track?.entries)&&ev.primary_track.entries.some(e=>e&&typeof e.score==='number'&&Number.isFinite(e.score));
      const chartCol=hasChart
        ? `[📊 ${zh?'图表':'Chart'}](../assets/charts/${x.id}-light.svg) · [JSON](../data/results/${x.id}.json)`
        : `[JSON](../data/results/${x.id}.json)`;
      return `| ${col1} | ${testedCol} | ${sourcesCol} | ${launchCol} | ${bestCol} | ${chartCol} |`;
    });

    return `${anchor('adoption-'+suffix[a])}
## ${dot[a]} ${names[a]} · ${subset.length}

| ${zh?'基准 | 被测统计 | 来源类型 | 首发基线 | 已记录最佳（方法 · 模型） | 图表与 JSON':'Benchmark | Tested | Sources | Launch Baseline | Best Recorded (Method · Model) | Chart & JSON'} |
|---|---:|---|---|---|---|
${rows.join('\n')}

${back(lang)}`;
  });

  return `${anchor('top')}
# ${zh?'论文方法采用图谱与基准进展总览':'Paper / Method Adoption Atlas & Benchmark Progress'}

${nav}

> [!NOTE]
> ${zh?`**范围与证据边界：** 本页基于 \`data/eval-summary.json\` 汇总 **${evalTotals.benchmarks_with_results} / ${evalTotals.benchmarks}** 个含结构化结果基准上的 **${evalTotals.total_entries}** 条评测记录与 **${evalTotals.unique_methods}** 种方法/框架。所有成绩均保留原生主轨道指标（\`↓\` 表示越低越好）并直达原始论文、官方榜单或第三方复现出处；覆盖基准数反映收录广度而非综合排名。`:`**Scope & evidence boundaries:** Aggregated from \`data/eval-summary.json\` across **${evalTotals.benchmarks_with_results} / ${evalTotals.benchmarks}** benchmarks with structured results, **${evalTotals.total_entries}** recorded entries, and **${evalTotals.unique_methods}** distinct methods/frameworks. Every score retains its native primary-track metric (\`↓\` = lower is better) and links directly to its original paper, leaderboard, or audit source; adoption count reflects coverage breadth, not quality rank.`}

${pictureWithPrefix('method-adoption',lang,adoptionAlt,'../')}

${pictureWithPrefix('progress-dumbbell',lang,dumbbellAlt,'../')}

${jumps}

${anchor('cross-methods')}
## ${zh?`跨基准方法与框架 · ${crossMethods.length}`:`Cross-Benchmark Methods & Frameworks · ${crossMethods.length}`}

${zh?'在 2 个及以上基准的主可比轨道中出现的方法、系统与基线（点击分数直达原始出处）：':'Methods, systems, and baselines evaluated across 2 or more benchmarks (click any score to verify its source):'}

| ${zh?'方法 / 框架 | 覆盖基准数 | 已测基准与已记录成绩':'Method | Benchmarks Tested | Evaluated Benchmarks & Recorded Scores'} |
|---|---:|---|
${crossRows.join('\n')}

${back(lang)}

${domainSections.join('\n\n')}
`;
}

function resolvePython() {
  const candidates=[
    ...(process.env.PYTHON?[[process.env.PYTHON,[]]]:[]),
    ['python3',[]],
    ['python',[]],
    ['py',['-3']],
  ];
  for(const [cmd,prefix] of candidates){
    const probe=spawnSync(cmd,[...prefix,'--version'],{stdio:'pipe'});
    if(!probe.error&&probe.status===0) return {cmd,prefix};
  }
  return {cmd:process.env.PYTHON||'python3',prefix:[]};
}

const isCheck=process.argv.includes('--check');
const assetResult=generateAssets(root,records,period,results,{check:isCheck});
const outputs=new Map();
for(const lang of ['zh','en']){
  const s=lang==='en'?'.en':'';
  const readmePath=lang==='zh'?'README.zh-CN.md':'README.md';
  outputs.set(readmePath,`${block('ONBOARDING',intro(lang))}\n\n${flagshipOverview(lang)}\n\n${recent(lang)}\n\n${fullTables(lang)}\n\n${further(lang)}\n`);
  outputs.set(modelMatrixFile(lang),matrixModelPage(lang));
  outputs.set(adoptionFile(lang),matrixAdoptionPage(lang));
  outputs.set(`library/evaluation-recipes${s}.md`,recipePage(lang));
  outputs.set(`library/results${s}.md`,resultPage(lang));
  outputs.set(`library/by-facet${s}.md`,facetPage(lang));
  outputs.set(`docs/opportunities${s}.md`,opportunitiesPage(lang));
}
const stale=[...assetResult.stale];
for(const [path,value] of outputs){
  const abs=resolve(root,path);
  if(!existsSync(abs)||read(path)!==value){
    stale.push(path);
    if(!isCheck){
      mkdirSync(dirname(abs),{recursive:true});
      writeFileSync(abs,value,'utf8');
    }
  }
}
if(isCheck&&stale.length){console.error('Stale README projections: '+stale.join(', '));process.exitCode=1;}
else console.log(`README projections ${isCheck?'verified':'updated'}: ${records.length} benchmarks, ${results.size} result sets, ${outputs.size} Markdown surfaces, ${assetResult.files.length} SVG assets; scan remains ${period.asOf}.`);

const chartArgs=[resolve(root,'scripts/render-benchmark-charts.mjs')];
if(isCheck) chartArgs.push('--check');
const chartCheck=spawnSync(process.execPath,chartArgs,{cwd:root,stdio:'inherit'});
if(chartCheck.error){console.error(chartCheck.error.message);process.exitCode=1;}
else if(chartCheck.status!==0){process.exitCode=chartCheck.status||1;}

// FROZEN-RELEASE-REFERENCES: frozen editorial data, not current scores.
const py=resolvePython();
const releaseArgs=[...py.prefix,resolve(root,'scripts/render-release-references.py')];
if(isCheck) releaseArgs.push('--check');
const releaseCheck=spawnSync(py.cmd,releaseArgs,{cwd:root,stdio:'inherit'});
if(releaseCheck.error){console.error(releaseCheck.error.message);process.exitCode=1;}
else if(releaseCheck.status!==0){process.exitCode=releaseCheck.status||1;}
