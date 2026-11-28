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
const areas=['agent-memory','rag','data-agent'];
const suffix={'agent-memory':'memory','rag':'rag','data-agent':'data'};
const names={'agent-memory':'Agent Memory',rag:'RAG / Agentic Retrieval','data-agent':'Data Agents'};
const dot={'agent-memory':'🟣',rag:'🟢','data-agent':'🟠'};
const short={zh:{'agent-memory':'🟣 记忆',rag:'🟢 检索','data-agent':'🟠 数据'},en:{'agent-memory':'🟣 Memory',rag:'🟢 Retrieval','data-agent':'🟠 Data'}};
const clean=s=>String(s??'').replaceAll('|','&#124;').replace(/\n+/g,' ');
const primary=x=>x.artifacts.paper||x.artifacts.project||x.artifacts.code||x.artifacts.data;
const note=(x,lang,prefix='')=>`${prefix}benchmarks/${x.id}${lang==='en'?'.en':''}.md`;
const summary=(x,lang)=>lang==='zh'?chinese.get(x.id):x.summary;
const block=(name,body)=>`<!-- ${name}:START -->\n\n${body.trim()}\n\n<!-- ${name}:END -->`;
const anchor=id=>`<a id="${id}"></a>`;
const back=lang=>lang==='zh'?'[回到顶部](#top)':'[Back to top](#top)';
const optLink=(label,relPath)=>has(relPath)?`[${label}](${relPath})`:`\`${relPath}\``;

const facetedRecords=records.filter(x=>x.facet_assignments&&Object.keys(x.facet_assignments).length>0);
const openExecutableRecords=chronological(
  records.filter(x=>x.artifacts?.code&&x.artifacts?.data&&(x.facet_assignments?.evaluator||[]).some(e=>e==='executable'||e==='deterministic')),
);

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
  const zh=lang==='zh', s=zh?'':'.en';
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
    zh?'[近期时间轴](#release-timeline)':'[Recent timeline](#release-timeline)',
    ...areas.map(a=>`[${names[a]} (${records.filter(x=>x.area===a).length})](#registry-${suffix[a]})`),
  ].join(' · ');

  const navSecondary=[
    `[${zh?'多维标签索引':'Facet index'}](library/by-facet${s}.md)`,
    `[${zh?'评测组合':'Eval recipes'}](library/evaluation-recipes${s}.md)`,
    `[${zh?'研究空缺与谱系':'Opportunities & genealogy'}](docs/opportunities${s}.md)`,
    `[${zh?'周期摘要':'Digests'}](digests/README.md)`,
  ].join(' · ');

  const quickExports=[
    optLink('**BibTeX**','exports/benchmarks.bib'),
    optLink('**CSV**','exports/benchmarks.csv'),
    optLink('**llms.txt**','llms.txt'),
  ].join(' · ');

  const quickStart=zh
    ? `| ⏱️ 找最新基准 | 🧭 按条件筛选 | 🔬 读深度评测 | 🤖 引用与集成 |
|---|---|---|---|
| 直看下方[**近六个月可视化时间轴**](#release-timeline)，一眼定位各领域最新动态 | 用[**多维标签索引**](library/by-facet.md)与[**${recipes.length} 个评测组合**](library/evaluation-recipes.md)快速缩小范围 | 点任意基准名进入 **${records.length*2} 篇双语笔记**（含速览卡、原文表与局限边界） | 一键获取 ${quickExports} |`
    : `| ⏱️ Track Latest | 🧭 Filter by Need | 🔬 Read Evidence | 🤖 Cite & Integrate |
|---|---|---|---|
| Scan the [**6-month visual timeline**](#release-timeline) below to spot new releases by domain | Narrow choices via the [**facet matrix**](library/by-facet.en.md) and [**${recipes.length} eval recipes**](library/evaluation-recipes.en.md) | Click any name for **${records.length*2} bilingual notes** with spec cards, primary tables & caveats | Pull ${quickExports} directly |`;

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

  const matrixAlt=zh
    ? 'Agent Benchmark Radar 评测验证方式与评测环境多维覆盖矩阵'
    : 'Agent Benchmark Radar evaluator and environment taxonomy coverage matrix';

  return `${anchor('reading-paths')}
## ${zh?'选评测与深入阅读':'Selection and further reading'}

> [!NOTE]
> ${zh?'以下页面为辅助阅读与检索工具，不是基准质量排名；正式实验仍需核对任务、模型、工具、预算和判分协议。':'These surfaces are reading and navigation aids, not benchmark quality rankings. Verify tasks, models, tools, budgets, and scoring protocols before running an evaluation.'}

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
  outputs.set(readmePath,`${block('ONBOARDING',intro(lang))}\n\n${recent(lang)}\n\n${fullTables(lang)}\n\n${further(lang)}\n`);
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
else console.log(`README projections ${isCheck?'verified':'updated'}: ${records.length} benchmarks, ${results.size} result sets, ${assetResult.files.length} SVG assets; scan remains ${period.asOf}.`);

// FROZEN-RELEASE-REFERENCES: frozen editorial data, not current scores.
const py=resolvePython();
const releaseArgs=[...py.prefix,resolve(root,'scripts/render-release-references.py')];
if(isCheck) releaseArgs.push('--check');
const releaseCheck=spawnSync(py.cmd,releaseArgs,{cwd:root,stdio:'inherit'});
if(releaseCheck.error){console.error(releaseCheck.error.message);process.exitCode=1;}
else if(releaseCheck.status!==0){process.exitCode=releaseCheck.status||1;}
