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
const areas=['agent-memory','rag','data-agent','coding-swe','computer-use','tool-workflow'];
const suffix={'agent-memory':'memory',rag:'rag','data-agent':'data','coding-swe':'coding','computer-use':'gui','tool-workflow':'tool'};
const names={
  'agent-memory':'Agent Memory',
  rag:'RAG / Agentic Retrieval',
  'data-agent':'Data Agents',
  'coding-swe':'Coding & SWE Agents',
  'computer-use':'Computer-Use & GUI Agents',
  'tool-workflow':'Tool-Use & Enterprise Workflows',
};
const dot={'agent-memory':'🟣',rag:'🟢','data-agent':'🟠','coding-swe':'🔵','computer-use':'🩷','tool-workflow':'🟡'};
const short={
  zh:{'agent-memory':'🟣 记忆',rag:'🟢 检索','data-agent':'🟠 数据','coding-swe':'🔵 编程','computer-use':'🩷 界面','tool-workflow':'🟡 工具'},
  en:{'agent-memory':'🟣 Memory',rag:'🟢 Retrieval','data-agent':'🟠 Data','coding-swe':'🔵 Coding','computer-use':'🩷 GUI','tool-workflow':'🟡 Tool'},
};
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
const readmeFile=(lang,prefix='')=>`${prefix}${lang==='zh'?'README.zh-CN.md':'README.md'}`;
const modelMatrixFile=(lang,prefix='')=>`${prefix}matrix/model-x-benchmark${lang==='zh'?'.zh-CN':''}.md`;
const adoptionFile=(lang,prefix='')=>`${prefix}matrix/method-adoption${lang==='zh'?'.zh-CN':''}.md`;
const timelineFile=(lang,prefix='')=>`${prefix}library/timeline${lang==='en'?'.en':''}.md`;
const facetFile=(lang,prefix='')=>`${prefix}library/by-facet${lang==='en'?'.en':''}.md`;
const oppFile=(lang,prefix='')=>`${prefix}docs/opportunities${lang==='en'?'.en':''}.md`;
const frontierFile=(lang,prefix='')=>`${prefix}views/frontier${lang==='zh'?'.zh-CN':''}.md`;
const mostTestedFile=(lang,prefix='')=>`${prefix}views/most-tested${lang==='zh'?'.zh-CN':''}.md`;
const domainFile=(area,lang,prefix='')=>`${prefix}domains/${suffix[area]}${lang==='zh'?'.zh-CN':''}.md`;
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
const recentItems=chronological(records).filter(x=>inReleaseWindow(x,period.recent));
const enCount=(n,singular,plural)=>`${n} ${n===1?singular:plural}`;
const tierOrder=['frontier','climbing','saturated','unbounded'];
const validTiers=new Set(tierOrder);
const tierHeadings={
  en:{
    frontier:'🔵 Frontier / Open Headroom (<50%)',
    climbing:'🟡 Active Climb (50–80%)',
    saturated:'🔴 Near-Saturated (≥80%)',
    unbounded:'⚪ Unbounded Metric / Protocol-Only',
  },
  zh:{
    frontier:'🔵 前沿未解（<50%）',
    climbing:'🟡 活跃攻坚（50–80%）',
    saturated:'🔴 近饱和（≥80%）',
    unbounded:'⚪ 无界指标 / 纯协议',
  },
};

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
function hasBenchmarkChart(ev) {
  return (
    ev?.has_chart===true&&
    Boolean(ev.primary_track)&&
    Array.isArray(ev.primary_track.entries)&&
    ev.primary_track.entries.some(e=>e&&typeof e.score==='number'&&Number.isFinite(e.score))
  );
}
function getSaturationPct(ev) {
  if(!ev) return null;
  if(Object.prototype.hasOwnProperty.call(ev,'saturation_pct')) {
    return typeof ev.saturation_pct==='number'&&Number.isFinite(ev.saturation_pct)
      ? Math.max(0,Math.min(100,ev.saturation_pct))
      : null;
  }
  const pct=ev?.best_recorded?.normalized_pct;
  if(typeof pct!=='number'||!Number.isFinite(pct)) return null;
  const raw=ev?.primary_track?.direction==='lower'?100-pct:pct;
  return Math.max(0,Math.min(100,raw));
}
function getSaturationTier(ev) {
  if(ev?.saturation_tier&&validTiers.has(ev.saturation_tier)) return ev.saturation_tier;
  const pct=getSaturationPct(ev);
  if(pct===null) return 'unbounded';
  if(pct<50) return 'frontier';
  if(pct<80) return 'climbing';
  return 'saturated';
}
function countTiers(items) {
  const counts={frontier:0,climbing:0,saturated:0,unbounded:0};
  for(const x of items) {
    const t=getSaturationTier(evalBenchmarks[x.id]);
    counts[t]=(counts[t]||0)+1;
  }
  return counts;
}
function saturationCell(ev,lang) {
  const zh=lang==='zh';
  const satPct=getSaturationPct(ev);
  const tier=getSaturationTier(ev);
  if(typeof satPct!=='number'||!Number.isFinite(satPct)) return '⚪ —';
  const clamped=Math.max(0,Math.min(100,satPct));
  const filled=Math.round(clamped/10);
  const bar='▓'.repeat(filled)+'░'.repeat(10-filled);
  const tierDot=tier==='frontier'?'🔵':tier==='climbing'?'🟡':'🔴';
  if(ev?.primary_track?.direction==='lower'&&ev?.best_recorded) {
    return `${tierDot} \`${bar}\` **${Math.round(clamped)}%**<br><sub>🛡️ ${zh?'已解/防御':'solved'} (${fmtScore(ev.best_recorded.score,ev.primary_track?.unit||'')} ↓)</sub>`;
  }
  return `${tierDot} \`${bar}\` **${Math.round(clamped)}%**`;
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
function compactResources(x,lang,prefix='',ev=null) {
  const icons={paper:'📄',code:'💻',data:'📦',project:'🌐',leaderboard:'🏆'};
  const seen=new Set();
  const parts=[];
  for(const [key,baseIcon] of Object.entries(icons)) {
    const url=x.artifacts?.[key];
    if(!url||seen.has(url)) continue;
    seen.add(url);
    let icon=baseIcon;
    if(key==='paper') {
      try {
        const u=new URL(url);
        if((u.hostname==='github.com'&&!/\.pdf$/i.test(u.pathname))||u.hostname==='huggingface.co') icon='📦';
      } catch {}
    }
    parts.push(`[${icon}](${url})`);
  }
  if(hasBenchmarkChart(ev)) {
    parts.push(`[📊](${prefix}assets/charts/${x.id}-light.svg)`);
  }
  return parts.join(' ')||'—';
}
function scorecardHeader(lang) {
  return lang==='zh'
    ? '| Benchmark & 核心考察 | 发布 & 阶段 | 资料 & 引用 | 被测广度 | 进展（首发 → 当前最佳） | 饱和度 |\n|---|---|---|---|---|---|'
    : '| Benchmark & Summary | Release & Eval | Artifacts & Cites | Tested | Recorded Best (Model / Method) | Saturation |\n|---|---|---|---|---|---|';
}
function scorecardRow(x,lang,{prefix='',showDomain=false}={}) {
  const zh=lang==='zh', ev=evalBenchmarks[x.id];
  const newMark=inReleaseWindow(x,period.recent)?' 🆕':'';
  const domainPrefix=showDomain?`${short[lang][x.area]} · `:'';
  const col1=`[**${clean(x.name)}**](${note(x,lang,prefix)}) <!-- benchmark-id:${x.id} -->${newMark}<br><sub>${domainPrefix}${clean(summary(x,lang))}</sub>`;

  const rIcon=roleEmoji[x.evolution_role]||'🔭';
  const primaryEval=x.facet_assignments?.evaluator?.[0];
  const stageEval=primaryEval?(evalShort[lang][primaryEval]||primaryEval):(roleShort[lang][x.evolution_role]||x.evolution_role||(zh?'前沿':'Frontier'));
  const col2=`${dateCell(x,lang)}<br><sub>${rIcon} ${clean(stageEval)}</sub>`;

  const c=x.citations;
  const cite=c?.status==='ok'?`[${c.count.toLocaleString('en-US')}](${c.url})`:'—';
  const col3=`${compactResources(x,lang,prefix,ev)}<br><sub>📚 ${cite}</sub>`;

  let col4='—';
  if(ev&&ev.entry_count>0) {
    const top=zh?`${ev.entry_count} 条`:enCount(ev.entry_count,'entry','entries');
    let sub='';
    if(ev.unique_models>0) sub=`<br><sub>${zh?`${ev.unique_models} 模型`:enCount(ev.unique_models,'model','models')}</sub>`;
    else if(ev.source_kinds?.length) sub=`<br><sub>${sourceKindBadges(ev.source_kinds,lang)}</sub>`;
    col4=`${top}${sub}`;
  }

  let col5='—';
  if(ev?.best_recorded) {
    const best=ev.best_recorded;
    const unit=ev.primary_track?.unit||'';
    const range=ev.primary_track?.range;
    const dir=ev.primary_track?.direction||'higher';
    const lb=ev.launch_baseline;
    let prefixStr='';
    if(
      lb&&
      typeof lb.score==='number'&&
      Number.isFinite(lb.score)&&
      typeof best.score==='number'&&
      Number.isFinite(best.score)&&
      Math.abs(lb.score-best.score)>1e-6&&
      (!Array.isArray(range)||(lb.score>=range[0]&&lb.score<=range[1]))
    ) {
      prefixStr=`${fmtScore(lb.score,unit)} → `;
    }
    const attr=bestAttribution(best,18,16);
    const attrLink=best.source?`[${cleanLinkLabel(attr)}](${safeHref(best.source)})`:clean(attr);
    const metricLabel=trunc(ev.primary_track?.metric_label||'',22);
    const metricPart=metricLabel?` · ${clean(metricLabel)}`:'';
    col5=`${prefixStr}**${fmtScore(best.score,unit)}${dir==='lower'?' ↓':''}**<br><sub>${attrLink}${metricPart}</sub>`;
  }

  const col6=saturationCell(ev,lang);
  return `| ${col1} | ${col2} | ${col3} | ${col4} | ${col5} | ${col6} |`;
}
function identity(x,lang,prefix='') { return `[${clean(x.name)}](${note(x,lang,prefix)}) <!-- benchmark-id:${x.id} -->`; }
function pictureWithPrefix(name,lang,alt,prefix='') {
  return `<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="${prefix}assets/${name}-${lang}-dark.svg" />\n  <source media="(prefers-color-scheme: light)" srcset="${prefix}assets/${name}-${lang}-light.svg" />\n  <img alt="${alt}" src="${prefix}assets/${name}-${lang}-light.svg" width="100%" />\n</picture>`;
}
const LIVE_EXPLORER_URL='https://h20zhang.github.io/Agent-Benchmark-Radar/';
const liveExplorerHref=(lang)=>lang==='zh'?`${LIVE_EXPLORER_URL}?lang=zh`:LIVE_EXPLORER_URL;
function viewSwitcher(lang,active,prefix='',langSwitch='') {
  const zh=lang==='zh';
  const frontierCount=records.filter(x=>getSaturationTier(evalBenchmarks[x.id])==='frontier').length;
  const item=(key,label,href)=>key===active?`**${label}**`:`[${label}](${href})`;
  const col1=[
    item('saturation',zh?'🎯 按饱和度':'🎯 By Saturation',readmeFile(lang,prefix)),
    item('frontier',zh?`🔥 前沿 <50% (${frontierCount})`:`🔥 Frontier <50% (${frontierCount})`,frontierFile(lang,prefix)),
    item('timeline',zh?`📅 按时间 (${records.length})`:`📅 By Time (${records.length})`,timelineFile(lang,prefix)),
    item('popular',zh?'📈 热度/引用':'📈 Most Tested',mostTestedFile(lang,prefix)),
    item('facets',zh?`⚙️ 可执行 (${openExecutableRecords.length})`:`⚙️ Executable (${openExecutableRecords.length})`,facetFile(lang,prefix)),
  ].join(' · ');
  const col2=[
    item('model-matrix',zh?'🧩 模型 × 基准':'🧩 Model × Benchmark',modelMatrixFile(lang,prefix)),
    item('method-adoption',zh?'🔬 方法图谱':'🔬 Method Adoption',adoptionFile(lang,prefix)),
    item('opportunities',zh?'🔭 研究空缺':'🔭 Opportunities',oppFile(lang,prefix)),
    `[🌐 ${zh?'在线网页':'Live Explorer'}](${liveExplorerHref(lang)})`,
    ...(langSwitch?[langSwitch]:[]),
  ].join(' · ');
  if(prefix==='') {
    const areaShort={
      'agent-memory':zh?'🟣 记忆':'🟣 Memory',
      rag:zh?'🟢 检索':'🟢 RAG',
      'data-agent':zh?'🟠 数据':'🟠 Data',
      'coding-swe':zh?'🔵 编程':'🔵 Coding',
      'computer-use':zh?'🩷 界面':'🩷 GUI',
      'tool-workflow':zh?'🟡 工具':'🟡 Tool',
    };
    const col3=areas
      .map(a=>`[${areaShort[a]} (${records.filter(x=>x.area===a).length})](#registry-${suffix[a]})`)
      .join(' · ');
    return `| ${zh?'🎯 视图切换 | 🧩 矩阵与网页 | 🧭 六大领域':'🎯 Views | 🧩 Matrices & Web | 🧭 6 Domains'} |\n|---|---|---|\n| ${col1} | ${col2} | ${col3} |`;
  }
  return `| ${zh?'🎯 视图切换 | 🧩 矩阵与网页':'🎯 Views | 🧩 Matrices & Web'} |\n|---|---|\n| ${col1} | ${col2} |`;
}
function intro(lang) {
  const zh=lang==='zh';
  const scanBadge=period.asOf.replace(/-/g,'--');
  const topLangBar=zh
    ? `[English](README.md) · **简体中文** · **[🌐 在线交互网页 ↗](${liveExplorerHref('zh')})**`
    : `**English** · [简体中文](README.zh-CN.md) · **[🌐 Live Web Explorer ↗](${liveExplorerHref('en')})**`;
  const webBadge=`[![Live Explorer](https://img.shields.io/badge/Live%20Web-Explorer-0EA5E9?style=flat-square&labelColor=1E293B)](${liveExplorerHref(lang)})`;
  const countBadge=`[![Benchmarks](https://img.shields.io/badge/Benchmarks-${records.length}-4F46E5?style=flat-square&labelColor=1E293B)](#all-benchmarks)`;
  const scanBadgeMd=`[![Discovery Scan](https://img.shields.io/badge/Discovery%20Scan-${scanBadge}-0D9488?style=flat-square&labelColor=1E293B)](${timelineFile(lang)})`;
  const ciBadge=`[![Validate](https://github.com/H20Zhang/Agent-Benchmark-Radar/actions/workflows/validate.yml/badge.svg)](https://github.com/H20Zhang/Agent-Benchmark-Radar/actions/workflows/validate.yml)`;
  const exportTarget=has('exports/benchmarks.bib')?'exports/benchmarks.bib':'#reading-paths';
  const exportBadge=`[![Exports](https://img.shields.io/badge/Exports-BibTeX%20%7C%20CSV%20%7C%20llms.txt-D97706?style=flat-square&labelColor=1E293B)](${exportTarget})`;

  const heroAlt=zh
    ? `Agent Benchmark Radar 双语实证评测雷达（${records.length} 个基准，发现扫描 ${period.asOf}）`
    : `Agent Benchmark Radar bilingual evidence-first registry (${records.length} benchmarks, discovery scan ${period.asOf})`;

  const frontierCount=records.filter(x=>getSaturationTier(evalBenchmarks[x.id])==='frontier').length;
  const example=note(byId.get('autoresearchbench'),lang);
  const guide=zh ? `## 快速上手 · 无需安装

1. 打开[前沿基准列表](${frontierFile(lang)})，查看饱和度低于 50% 的 ${frontierCount} 个基准。
2. 以 [AutoResearchBench](${example}) 为例，看看它如何评测查找指定论文和找全相关论文这两种能力。
3. 查看[原论文表 2](https://arxiv.org/html/2604.25256v1) 中的 ReAct 结果。发布时，Deep Research 的最高准确率为 9.39%，Wide Research 的最高集合交并比（IoU）为 9.31%。

## 如何挑选基准

- [按发布时间浏览](${timelineFile(lang)})，跟踪六个领域的新基准。
- [按评测方式和环境筛选](${facetFile(lang)})，判断能否在自己的环境中复现。
- [对照模型与基准](${modelMatrixFile(lang)})，找出在同一基准上有结果的候选基线。
- [查看方法图谱](${adoptionFile(lang)})，了解哪些方法已在多个基准上接受评测。` : `## Quick start · No installation required

1. Open the [Frontier list](${frontierFile(lang)}) to see ${frontierCount} benchmarks below 50% saturation.
2. Try [AutoResearchBench](${example}). It tests whether an agent can find a specific paper or retrieve a complete set of relevant papers.
3. Check the ReAct results in [Table 2 of the paper](https://arxiv.org/html/2604.25256v1). At release, the best scores were 9.39% accuracy on Deep Research and 9.31% set overlap (IoU) on Wide Research.

## Choose a benchmark

- [Browse by release date](${timelineFile(lang)}) to spot new benchmarks across six domains.
- [Filter by evaluator and environment](${facetFile(lang)}) to check what you can reproduce.
- [Compare model coverage](${modelMatrixFile(lang)}) to find baselines tested on the same benchmark.
- [Trace methods across benchmarks](${adoptionFile(lang)}) to see where each approach has been evaluated.`;

  return `${anchor('top')}

<div align="center">

${topLangBar}

${pictureWithPrefix('hero',lang,heroAlt)}

${webBadge}
${countBadge}
${scanBadgeMd}
${ciBadge}
${exportBadge}
</div>

${zh?'**Agent Benchmark Radar** 帮你挑选仍有提升空间的 Agent 评测基准，并核对已有结果的指标、实验设置和原始出处。':'**Agent Benchmark Radar** helps you find agent benchmarks with room for improvement and check the metrics, experimental setup, and sources behind reported scores.'}

${guide}

${viewSwitcher(lang,'saturation','')}`;
}
function flagshipOverview(lang) {
  return anchor('flagship-overview');
}
function recent(lang) {
  const zh=lang==='zh';
  const latestItems=chronological(records).slice(0,12);
  const rows=latestItems.map(x=>scorecardRow(x,lang,{prefix:'',showDomain:true}));
  const heading=zh
    ? `## 🆕 最新入库与发布动态（最新 ${latestItems.length} 项）`
    : `## 🆕 Latest Benchmarks (Newest ${latestItems.length})`;
  const sub=zh
    ? `跨六大领域按发布时间倒序速览最新基准 · [📅 查看全部 ${records.length} 项完整时间线](${timelineFile('zh')}) · [🌐 在线交互网页全量检索](${liveExplorerHref('zh')})`
    : `Newest benchmarks across all six domains · [📅 Full ${records.length}-benchmark timeline](${timelineFile('en')}) · [🌐 Search all in Live Explorer](${liveExplorerHref('en')})`;
  return `${anchor('release-timeline')}${anchor('timeline')}${anchor('latest')}${anchor('periods')}
${heading}

${sub}

${block('TABLE-FIRST:LATEST',`${scorecardHeader(lang)}\n${rows.join('\n')}`)}

${back(lang)}`;
}
function domainSpotlightItems(area) {
  const subset=records.filter(x=>x.area===area);
  const curated=(evalSummary.flagship_ids?.[area]||[]).filter(id=>subset.some(x=>x.id===id));
  let flagshipPool=curated.map(id=>byId.get(id)).filter(Boolean);
  if(flagshipPool.length<6) {
    const picked=new Set(flagshipPool.map(x=>x.id));
    const extras=[...subset]
      .filter(x=>!picked.has(x.id))
      .sort((a,b)=>{
        const ea=evalBenchmarks[a.id]||{}, eb=evalBenchmarks[b.id]||{};
        return (b.importance||0)-(a.importance||0)
          || (eb.entry_count||0)-(ea.entry_count||0)
          || ((b.citations?.count||0)-(a.citations?.count||0))
          || releaseDate(b).date.localeCompare(releaseDate(a).date)
          || a.name.localeCompare(b.name);
      });
    flagshipPool=[...flagshipPool,...extras.slice(0,6-flagshipPool.length)];
  }
  const flagships=chronological(flagshipPool.slice(0,8));
  const flagshipIds=new Set(flagships.map(x=>x.id));
  const frontierRemainder=chronological(
    subset.filter(x=>!flagshipIds.has(x.id)&&getSaturationTier(evalBenchmarks[x.id])==='frontier'),
  );
  return {subset,flagships,frontierRemainder};
}
function fullTables(lang) {
  const zh=lang==='zh';
  const matched=records.filter(x=>x.citations?.status==='ok');
  const dates=matched.map(x=>x.citations.updated_at).sort();
  const stamp=dates[0]===dates.at(-1)?dates[0]:`${dates[0]} — ${dates.at(-1)}`;
  const sourceNames=[...new Set(matched.map(x=>x.citations.source))].sort().map(s=>s==='openalex'?'OpenAlex':'Semantic Scholar').join(' / ')||'Semantic Scholar';

  const allTiers=countTiers(records);
  const sched=evalTotals.sota_schedule||{};
  const schedSummary=zh
    ? ` · SOTA 巡检调度：\`${sched.biweekly||0}\` 双周 / \`${sched.monthly||0}\` 月度 / \`${sched.quarterly||0}\` 低频季检 / \`${sched.paused||0}\` 已饱和暂停`
    : ` · SOTA schedule: \`${sched.biweekly||0}\` biweekly / \`${sched.monthly||0}\` monthly / \`${sched.quarterly||0}\` quarterly / \`${sched.paused||0}\` paused`;
  const overallSummary=zh
    ? `**${records.length} 个基准** · 🔵 **${allTiers.frontier}** 前沿（<50%） · 🟡 **${allTiers.climbing}** 攻坚（50–80%） · 🔴 **${allTiers.saturated}** 近饱和（≥80%） · ⚪ **${allTiers.unbounded}** 无界 · 扫描 **${period.asOf}**（${isoDay(period.recent.start)} — ${period.asOf}：${recentItems.length} 🆕）${schedSummary}`
    : `**${records.length} benchmarks** · 🔵 **${allTiers.frontier}** Frontier (<50%) · 🟡 **${allTiers.climbing}** Climb (50–80%) · 🔴 **${allTiers.saturated}** Saturated (≥80%) · ⚪ **${allTiers.unbounded}** Unbounded · Scan **${period.asOf}** (${isoDay(period.recent.start)} — ${period.asOf}: ${recentItems.length} 🆕)${schedSummary}`;

  const citationMetaBody=zh
    ? `> [!NOTE]\n> **v6 首页精简视图：** 首页每个领域仅展示 **⭐ Flagship 核心坐标** 与 **🔵 Frontier (<50%) 未饱和榜单**；点击各领域标题旁的「完整分域表」可查看 100% 全量四梯队总表，或进入 [🌐 在线交互网页](${liveExplorerHref('zh')}) 进行全量多维检索。\n>\n> **图例：** 🔵 \`<50%\` 前沿未解 · 🟡 \`50–80%\` 活跃攻坚 · 🔴 \`≥80%\` 近饱和 · ⚪ 无界/纯协议 · 🆕 近六个月发布 · 🛡️ 越低越好 · **†** 首发时间待核验 · \`—\` 未知（绝不代表 \`0\`）。引用来自 ${sourceNames}（核验 **${stamp}**）。`
    : `> [!NOTE]\n> **v6 Focused Landing View:** Each domain section below spotlights **⭐ Flagship coordinates** and **🔵 Frontier (<50%) unsolved benchmarks**. Open any domain's dedicated full table (\`domains/*.md\`) for the complete 4-tier registry, or use the [🌐 Live Web Explorer](${liveExplorerHref('en')}) for instant full-registry search and filtering.\n>\n> **Legend:** 🔵 \`<50%\` Frontier · 🟡 \`50–80%\` Active Climb · 🔴 \`≥80%\` Near-Saturated · ⚪ Unbounded/Protocol · 🆕 Last 6m · 🛡️ Lower-is-better · **†** Unverified historical date · \`—\` Unknown/N/A, never \`0\`. Citations via ${sourceNames} (checked **${stamp}**).`;

  const domainTabRow=areas
    .map(a=>`[${dot[a]} ${names[a]} (${records.filter(x=>x.area===a).length})](${domainFile(a,lang)})`)
    .join(' · ');

  let text=`${anchor('field-map')}${anchor('all-benchmarks')}\n## ${zh?'六大领域核心与未饱和前沿榜单（Flagship + Frontier <50%）':'Six-Domain Flagship & Frontier (<50%) Scorecard'}\n\n${overallSummary}\n\n${zh?'**📋 完整分域全表：** ':'**📋 Full Domain Tables:** '}${domainTabRow}\n\n${block('CITATION-META',citationMetaBody)}\n\n`;

  for(const a of areas){
    const {subset,flagships,frontierRemainder}=domainSpotlightItems(a);
    const areaTiers=countTiers(subset);
    const fullHref=domainFile(a,lang);
    const areaBreakdown=zh
      ? `🔵 ${areaTiers.frontier} 前沿 · 🟡 ${areaTiers.climbing} 攻坚 · 🔴 ${areaTiers.saturated} 近饱和 · ⚪ ${areaTiers.unbounded} 无界 — [**📋 查看本域全部 ${subset.length} 项完整表 ↗**](${fullHref}) · [模型矩阵](${modelMatrixFile('zh')}#matrix-${suffix[a]}) · [方法图谱](${adoptionFile('zh')}#adoption-${suffix[a]})`
      : `🔵 ${areaTiers.frontier} Frontier · 🟡 ${areaTiers.climbing} Climb · 🔴 ${areaTiers.saturated} Saturated · ⚪ ${areaTiers.unbounded} Unbounded — [**📋 Full ${names[a]} Table (${subset.length}) ↗**](${fullHref}) · [Model Matrix](${modelMatrixFile('en')}#matrix-${suffix[a]}) · [Method Adoption](${adoptionFile('en')}#adoption-${suffix[a]})`;

    const blocks=[];
    if(flagships.length>0){
      const rows=flagships.map(x=>scorecardRow(x,lang));
      blocks.push(`#### ⭐ ${zh?'Flagship 核心坐标':'Flagship Coordinates'} · ${flagships.length}\n\n${scorecardHeader(lang)}\n${rows.join('\n')}`);
    }
    if(frontierRemainder.length>0){
      const rows=frontierRemainder.map(x=>scorecardRow(x,lang));
      blocks.push(`#### ${tierHeadings[lang].frontier} · ${frontierRemainder.length}\n\n${scorecardHeader(lang)}\n${rows.join('\n')}`);
    }
    const blockBody=blocks.length>0
      ? blocks.join('\n\n')
      : (zh?`_该领域已纳入 v6 六大领域架构，首批经典里程碑与 2026 前沿基准即将入库。_`:`_Registered in the v6 six-domain architecture; inaugural classic landmarks and 2026 frontier benchmarks are queued for intake._`);

    const hiddenCount=Math.max(0,subset.length-flagships.length-frontierRemainder.length);
    const footerCta=hiddenCount>0
      ? (zh
        ? `> ➡️ 另有 **${hiddenCount}** 项攻坚/近饱和/无界基准收录于 [**📋 ${names[a]} 完整全表（共 ${subset.length} 项）**](${fullHref})，或在 [**🌐 Web Explorer**](${liveExplorerHref('zh')}) 中按维度筛选。`
        : `> ➡️ **${hiddenCount}** additional climbing, saturated, and unbounded benchmarks are tracked in the [**📋 complete ${names[a]} table (${subset.length} total)**](${fullHref}) and searchable in the [**🌐 Live Web Explorer**](${liveExplorerHref('en')}).`)
      : '';

    text+=`${anchor('benchmark-'+suffix[a])}${anchor('registry-'+suffix[a])}\n### ${dot[a]} ${names[a]} · ${subset.length}\n\n${areaBreakdown}\n\n${block('TABLE-FIRST:AREA:'+a,blockBody)}\n\n${footerCta?footerCta+'\n\n':''}${back(lang)}\n\n`;
  }
  return text.trim();
}
function domainPage(area,lang) {
  const zh=lang==='zh';
  const subset=records.filter(x=>x.area===area);
  const areaTiers=countTiers(subset);
  const langToggle=zh
    ? `[English](${suffix[area]}.md)`
    : `[简体中文](${suffix[area]}.zh-CN.md)`;
  const nav=viewSwitcher(lang,'domain-'+area,'../',langToggle);
  const domainTabs=areas
    .map(a=>{
      const cnt=records.filter(x=>x.area===a).length;
      const lbl=`${dot[a]} ${names[a]} (${cnt})`;
      return a===area?`**${lbl}**`:`[${lbl}](${suffix[a]}${zh?'.zh-CN':''}.md)`;
    })
    .join(' · ');

  const tierBlocks=[];
  for(const tier of tierOrder){
    const tierItems=chronological(subset.filter(x=>getSaturationTier(evalBenchmarks[x.id])===tier));
    if(tierItems.length===0) continue;
    const rows=tierItems.map(x=>scorecardRow(x,lang,{prefix:'../'}));
    tierBlocks.push(`### ${tierHeadings[lang][tier]} · ${tierItems.length}\n\n${scorecardHeader(lang)}\n${rows.join('\n')}`);
  }
  const fullBody=tierBlocks.length>0
    ? tierBlocks.join('\n\n')
    : (zh?`_该领域暂无已入库基准，首批经典里程碑与 2026 前沿基准即将入库。_`:`_No benchmarks indexed in this domain yet; inaugural classic landmarks and 2026 frontier benchmarks are queued for intake._`);

  const statsLine=zh
    ? `**${subset.length} 个基准** · 🔵 ${areaTiers.frontier} 前沿（<50%） · 🟡 ${areaTiers.climbing} 攻坚（50–80%） · 🔴 ${areaTiers.saturated} 近饱和（≥80%） · ⚪ ${areaTiers.unbounded} 无界 · [🧩 本域模型矩阵](${modelMatrixFile('zh','../')}#matrix-${suffix[area]}) · [🔬 本域方法图谱](${adoptionFile('zh','../')}#adoption-${suffix[area]}) · [🏠 返回精简主页](../README.zh-CN.md#registry-${suffix[area]})`
    : `**${subset.length} benchmarks** · 🔵 ${areaTiers.frontier} Frontier (<50%) · 🟡 ${areaTiers.climbing} Climb (50–80%) · 🔴 ${areaTiers.saturated} Saturated (≥80%) · ⚪ ${areaTiers.unbounded} Unbounded · [🧩 Domain Model Matrix](${modelMatrixFile('en','../')}#matrix-${suffix[area]}) · [🔬 Domain Method Adoption](${adoptionFile('en','../')}#adoption-${suffix[area]}) · [🏠 Back to Main README](../README.md#registry-${suffix[area]})`;

  return `${anchor('top')}
# ${dot[area]} ${names[area]} · ${zh?`完整饱和度榜单（${subset.length} 项）`:`Complete Saturation Registry (${subset.length})`}

${nav}

**${zh?'🧭 六大领域切换':'🧭 Switch Domain'}:** ${domainTabs}

${statsLine}

${block('DOMAIN-FULL:AREA:'+area,fullBody)}

${back(lang)}
`;
}
function further(lang) {
  const zh=lang==='zh';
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
        `| [**🔥 前沿未解（<50% 饱和度）**](${frontierFile('zh')}) | ${records.filter(x=>getSaturationTier(evalBenchmarks[x.id])==='frontier').length} 个基准 | 预过滤全部低饱和前沿难题，按最难优先排序（2% → 47%），一眼锁定高空间研究方向 |`,
        `| [**📅 按发布时间浏览全部基准**](${timelineFile('zh')}) | 全部 ${records.length} 项（近 6 月按月 + 历史按年） | 与首页完全一致的 6 列饱和度评分表，一键在「按饱和度」与「按时间」间切换 |`,
        `| [**📈 按评测热度与引用排序**](${mostTestedFile('zh')}) | Top 50 评测最热 + Top 50 最高引用 | 预排序对比社区最常评测的活跃基准与学术高引经典基石 |`,
        `| [**模型 × 基准 SOTA 矩阵**](${modelMatrixFile('zh')}) | ${withGroupCount} 基准 × ${matrixGroups.length} 模型族 · ${evalTotals.unique_models} 独立模型 | 按三领域展开完整模型家族 SOTA 矩阵与单模型评测覆盖排行，每格直达原论文出处 |`,
        `| [**论文方法采用与进展图谱**](${adoptionFile('zh')}) | ${evalTotals.benchmarks_with_results} 基准 · ${evalTotals.total_entries} 条成绩 · ${evalTotals.unique_methods} 种方法 | 追踪跨基准论文方法覆盖广度，以及全部 ${evalTotals.benchmarks_with_results} 个基准的首发基线、最佳记录与独立图表 |`,
        `| [**🌐 在线交互网页（GitHub Pages）**](${liveExplorerHref('zh')}) | 零构建静态 Web 看板（[离线运行说明](explorer/README.md)） | 自由搜索、多维饱和度筛选、交互式 Model × Benchmark 热力图与单基准成绩可视化 |`,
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
        `| [**🔥 Frontier Unsolved (<50%)**](${frontierFile('en')}) | ${records.filter(x=>getSaturationTier(evalBenchmarks[x.id])==='frontier').length} benchmarks | Pre-filtered open-headroom benchmarks sorted hardest-first (2% → 47%) across all three domains |`,
        `| [**📅 All Benchmarks by Release Time**](${timelineFile('en')}) | All ${records.length} benchmarks (${recentItems.length} recent by month + ${records.length-recentItems.length} earlier by year) | Identical 6-column saturation scorecard sorted newest-first — one click between By Saturation and By Time |`,
        `| [**📈 Most Tested & Most Cited**](${mostTestedFile('en')}) | Top 50 evaluated + Top 50 cited | Pre-sorted views ranking community evaluation activity and citation landmarks |`,
        `| [**Model × Benchmark SOTA Matrix**](${modelMatrixFile('en')}) | ${withGroupCount} benchmarks × ${matrixGroups.length} model families · ${evalTotals.unique_models} models | Full three-domain model-family SOTA matrices and individual model coverage leaderboard with primary sources |`,
        `| [**Paper / Method Adoption & Progress**](${adoptionFile('en')}) | ${evalTotals.benchmarks_with_results} benchmarks · ${evalTotals.total_entries} recorded results · ${evalTotals.unique_methods} methods | Cross-benchmark method adoption atlas plus per-benchmark launch baselines, best scores, and charts |`,
        `| [**🌐 Live Web Explorer (GitHub Pages)**](${liveExplorerHref('en')}) | Zero-build static web app ([local guide](explorer/README.md)) | Free-form search, saturation filters, interactive SOTA matrix, and per-benchmark score visualizer |`,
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

  return `${anchor('reading-paths')}
## ${zh?'选评测与深入阅读':'Selection and further reading'}

> [!NOTE]
> ${zh?'以下页面为辅助阅读与检索工具，不是基准质量排名；正式实验仍需核对任务、模型、工具、预算和判分协议。':'These surfaces are reading and navigation aids, not benchmark quality rankings. Verify tasks, models, tools, budgets, and scoring protocols before running an evaluation.'}

${anchor('evaluation-recipes')}${anchor('recipe-memory')}${anchor('recipe-rag')}${anchor('recipe-data')}${anchor('recipe-coding')}${anchor('recipe-gui')}${anchor('recipe-tool')}
${anchor('frontier-signals')}${anchor('frontier')}${anchor('changes')}${anchor('evolution')}${anchor('evaluation-frontiers')}
${anchor('result-snapshots')}
${anchor('library')}

| ${zh?'阅读与导出入口 | 覆盖范围 | 说明':'Surface | Coverage | Purpose'} |
|---|---|---|
${gridRows.join('\n')}

${familyLine}

---

${zh?`README 为主注册表入口，同时提供[在线交互网页](${liveExplorerHref('zh')})（零构建 GitHub Pages）。`:`The README is the primary registry surface, paired with the [Live Web Explorer](${liveExplorerHref('en')}) (zero-build GitHub Pages).`} ${governanceLinks}

${back(lang)}`;
}
function timelinePage(lang) {
  const zh=lang==='zh', s=zh?'':'.en', readmeName=zh?'README.zh-CN.md':'README.md';
  const items=recentItems;
  const recentIdSet=new Set(items.map(x=>x.id));
  const earlierItems=chronological(records).filter(x=>!recentIdSet.has(x.id));
  const months=[...new Set(items.map(x=>releaseDate(x).date.slice(0,7)))];

  const yearBucket=(x)=>{
    const y=Number(releaseDate(x).date.slice(0,4));
    if(y>=2026) return '2026';
    if(y===2025) return '2025';
    if(y===2024) return '2024';
    if(y===2023) return '2023';
    return 'legacy';
  };
  const yearOrder=['2026','2025','2024','2023','legacy'];
  const yearTitle=(k)=>k==='legacy'?(zh?'2022 及更早':'2022 & Earlier'):k;

  const viewNav=viewSwitcher(lang,'timeline','../',zh?'[English](timeline.en.md)':'[简体中文](timeline.md)');

  const latestAlt=zh
    ? `最近六个月发布雷达（${isoDay(period.recent.start)} — ${period.asOf}，共 ${items.length} 项）`
    : `Last six months release radar (${isoDay(period.recent.start)} — ${period.asOf}, ${items.length} records)`;

  const legend=zh
    ? '> [!NOTE]\n> **图例：** 🔵 `<50%` 前沿未解 · 🟡 `50–80%` 活跃攻坚 · 🔴 `≥80%` 近饱和 · ⚪ 无界/纯协议 · 🆕 近六个月发布 · 🛡️ 越低越好（条形展示已解/防御比例） · **†** 首发时间待核验的历史记录 · `—` 未知或暂无记录（绝不代表 `0`）。日期链接到原始出处，月份精度的边界记录按区间重叠纳入。'
    : '> [!NOTE]\n> **Legend:** 🔵 `<50%` Frontier · 🟡 `50–80%` Active Climb · 🔴 `≥80%` Near-Saturated · ⚪ Unbounded/Protocol · 🆕 Last 6m · 🛡️ Lower-is-better (bar tracks solved/defended progress) · **†** Unverified historical date · `—` Unknown/N/A, never `0`. Dates link to sources; month-only boundary records are included by interval overlap.';

  const tables=months.map(month=>{
    const subset=items.filter(x=>releaseDate(x).date.startsWith(month));
    const rows=subset.map(x=>scorecardRow(x,lang,{prefix:'../',showDomain:true}));
    return `${anchor('month-'+month)}\n### ${month} · ${subset.length} ${zh?'项':subset.length===1?'record':'records'}\n\n${scorecardHeader(lang)}\n${rows.join('\n')}`;
  }).join('\n\n');

  const activeYears=yearOrder.filter(k=>earlierItems.some(x=>yearBucket(x)===k));
  const earlierTables=activeYears.map(k=>{
    const subset=earlierItems.filter(x=>yearBucket(x)===k);
    const rows=subset.map(x=>scorecardRow(x,lang,{prefix:'../',showDomain:true}));
    return `${anchor('year-'+k)}\n### ${yearTitle(k)} · ${subset.length} ${zh?'项':subset.length===1?'record':'records'}\n\n${scorecardHeader(lang)}\n${rows.join('\n')}`;
  }).join('\n\n');

  const jumpStrip=[
    `[${zh?`近六个月 (${items.length})`:`Last 6 Months (${items.length})`}](#recent-6m)`,
    ...months.map(m=>`[${m}](#month-${m})`),
    `[${zh?`更早归档 (${earlierItems.length})`:`Earlier Archive (${earlierItems.length})`}](#earlier-archive)`,
    ...activeYears.map(k=>`[${yearTitle(k)}](#year-${k})`),
  ].join(' · ');

  return `${anchor('top')}
# ${zh?`按发布时间浏览全部基准（${records.length} 项）`:`All Benchmarks by Release Time (${records.length})`}

${viewNav}

${jumpStrip}

${legend}

${anchor('recent-6m')}
## ${zh?`近六个月（${isoDay(period.recent.start)} — ${period.asOf}）· ${items.length} 项`:`Last Six Months (${isoDay(period.recent.start)} — ${period.asOf}) · ${items.length}`}

${pictureWithPrefix('latest-radar',lang,latestAlt,'../')}

${block('TABLE-FIRST:RECENT',tables)}

${back(lang)}

${anchor('earlier-archive')}
## ${zh?`更早基准归档（按年份倒序）· ${earlierItems.length} 项`:`Earlier Benchmarks by Year · ${earlierItems.length}`}

${earlierTables}

${back(lang)}
`;
}
function recipePage(lang){
  const zh=lang==='zh', s=zh?'':'.en', filename=zh?'README.zh-CN.md':'README.md';
  const nav=[
    `[${zh?'返回主入口':'Back to main README'}](../${filename}#evaluation-recipes)`,
    zh?'[English](evaluation-recipes.en.md)':'[中文](evaluation-recipes.md)',
    `[${zh?'近 6 月时间轴':'Last 6m Timeline'}](timeline${s}.md)`,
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
    `[${zh?'近 6 月时间轴':'Last 6m Timeline'}](timeline${s}.md)`,
    `[${zh?'模型 × 基准矩阵':'Model × Benchmark'}](${modelMatrixFile(lang,'../')})`,
    `[${zh?'论文方法图谱':'Method Adoption'}](${adoptionFile(lang,'../')})`,
    `[${zh?'评测组合':'Evaluation recipes'}](evaluation-recipes${s}.md)`,
    `[${zh?'多维标签索引':'Facet index'}](by-facet${s}.md)`,
    `[${zh?'研究空缺与谱系':'Opportunities & genealogy'}](../docs/opportunities${s}.md)`,
  ].join(' · ');
  const counts={live:0,'verified-snapshot':0,'paper-snapshot':0};
  const cadCounts={biweekly:0,monthly:0,quarterly:0,paused:0,unscheduled:0};
  for(const r of results.values()) {
    counts[r.tracking_status]=(counts[r.tracking_status]||0)+1;
    const cad=r.sota_check_cadence||'unscheduled';
    cadCounts[cad]=(cadCounts[cad]||0)+1;
  }
  const cadLabels=zh
    ? {weekly:'每周',biweekly:'双周 (14d)',monthly:'月度 (30d)',quarterly:'低频季检 (90d)',paused:'已饱和暂停',unscheduled:'未排期'}
    : {weekly:'Weekly',biweekly:'Biweekly (14d)',monthly:'Monthly (30d)',quarterly:'Quarterly (90d)',paused:'Paused (sat.)',unscheduled:'Unscheduled'};
  const breakdown=Object.entries(labels).map(([k,v])=>`**${v}**: ${counts[k]||0}`).join(' · ')
    + ' &nbsp;|&nbsp; '
    + (zh?'**SOTA 巡检：** ':'**SOTA Schedule:** ')
    + ['biweekly','monthly','quarterly','paused'].map(k=>`${cadLabels[k]} \`${cadCounts[k]||0}\``).join(' · ');

  const rows=chronological(records.filter(x=>results.has(x.id))).map(x=>{
    const r=results.get(x.id);
    const cad=cadLabels[r.sota_check_cadence||'unscheduled']||r.sota_check_cadence||'—';
    const checked=r.sota_checked_at||r.verified_at||'—';
    const nextCheck=r.next_sota_check_at||'—';
    return `| ${identity(x,lang,'../')} | ${labels[r.tracking_status]} | ${r.tracks.length} | ${checked} | ${cad} | ${nextCheck} | [JSON](../data/results/${x.id}.json) |`;
  });
  return `${anchor('top')}
# ${zh?'结果来源与 SOTA 巡检调度索引':'Result Sources & SOTA Inspection Schedule'}

${nav}

> [!NOTE]
> ${zh?`${results.size} 个基准已有结构化结果。SOTA 巡检按饱和度自动排期：已饱和（≥80%）基准默认暂停例行巡检（少数标志性活榜保持 90 天低频复查），前沿/攻坚基准按 14–30 天错峰核验。`:`${results.size} benchmarks carry structured results. SOTA inspection is saturation-aware: saturated (≥80%) benchmarks default to paused (with iconic live boards on a 90-day quarterly override), while frontier and climbing benchmarks refresh on staggered 14–30 day schedules.`}

${breakdown}

| Benchmark | ${zh?'来源类型 | 轨道数 | 上次检查 | 巡检周期 | 下次检查 | 原始记录':'Source type | Tracks | Last Checked | Cadence | Next Check | Raw record'} |
|---|---|---:|---|---|---|---|
${rows.join('\n')}

${back(lang)}
`;
}
function facetPage(lang){
  const zh=lang==='zh', s=zh?'':'.en';
  const nav=viewSwitcher(lang,'facets','../',zh?'[English](by-facet.en.md)':'[简体中文](by-facet.md)');

  const facetOrder=['evaluator','environment','objective','memory-capability','rag-capability','data-capability','coding-capability','gui-capability','tool-capability'];
  const facetMap=new Map(taxonomy.facets.map(f=>[f.id,f]));
  const orderedFacets=facetOrder.map(id=>facetMap.get(id)).filter(Boolean);

  const toc=[
    `[${zh?`开源且可执行就绪 (${openExecutableRecords.length})`:`Open & Executable Ready (${openExecutableRecords.length})`}](#open-executable-ready)`,
    ...orderedFacets.map(f=>`[${f.label[lang]}](#facet-${f.id})`),
  ].join(' · ');

  const unfaceted=records.length-facetedRecords.length;
  const coverageNote=zh
    ? `当前已有 **${facetedRecords.length} / ${records.length}** 个基准完成多维标签标注（其余 ${unfaceted} 项待补充标注，仍可在主 README 完整列表中浏览）。标签用于快速缩小候选集合，不替代对原始协议的核对。`
    : `**${facetedRecords.length} / ${records.length}** benchmarks currently carry structured facet annotations (${unfaceted} remaining records await facet tagging and are listed in the main README). Facets narrow candidate selection and do not replace protocol review.`;

  const tierRank={frontier:0,climbing:1,saturated:2,unbounded:3};
  const openExecSorted=[...openExecutableRecords].sort((a,b)=>{
    const ta=tierRank[getSaturationTier(evalBenchmarks[a.id])]??3;
    const tb=tierRank[getSaturationTier(evalBenchmarks[b.id])]??3;
    if(ta!==tb) return ta-tb;
    const sa=getSaturationPct(evalBenchmarks[a.id])??999;
    const sb=getSaturationPct(evalBenchmarks[b.id])??999;
    return sa-sb||releaseDate(b).date.localeCompare(releaseDate(a).date)||a.name.localeCompare(b.name);
  });
  const openExecRows=openExecSorted.map(x=>scorecardRow(x,lang,{prefix:'../',showDomain:true}));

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
## ${zh?`开源且可执行就绪（按低饱和优先排序）· ${openExecutableRecords.length}`:`Open & Executable Ready (Hardest First) · ${openExecutableRecords.length}`}

${zh?'同时具备**公开代码仓库**、**公开数据集**以及**可执行验证或确定性指标**的基准，按低饱和前沿难题优先排序，适合快速复现与回归测试：':'Benchmarks with **public code**, **public datasets**, and **executable or deterministic evaluation**, sorted lowest-saturation first for immediate reproducible runs:'}

${scorecardHeader(lang)}
${openExecRows.join('\n')}

${back(lang)}

${facetSections.join('\n\n')}
`;
}
function opportunitiesPage(lang){
  const zh=lang==='zh';
  const nav=viewSwitcher(lang,'opportunities','../',zh?'[English](opportunities.en.md)':'[简体中文](opportunities.md)');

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

  const overviewAlt=zh
    ? 'Agent Benchmark Radar 领域分布、年度月度发布节奏与证据覆盖概览'
    : 'Agent Benchmark Radar domain balance, yearly release cadence, and evidence coverage overview';
  const landscapeAlt=zh
    ? `Agent Benchmark Radar 三领域演进全景（${records.length} 个基准，覆盖奠基、过渡与前沿阶段）`
    : `Agent Benchmark Radar three-domain evolution landscape (${records.length} benchmarks across foundation, transition, and frontier stages)`;

  return `${anchor('top')}
# ${zh?'研究空缺、前沿迁移与评测谱系':'Research Opportunities, Frontier Shifts & Genealogy Atlas'}

${nav}

${toc}

> [!NOTE]
> ${zh?'本页基于结构化编辑数据（`data/frontier_shifts.json`、`data/opportunities.json`、`data/genealogy.json`）自动生成，旨在帮助研究者定位尚未被充分覆盖的评测坐标；各项均附核验日期与关联基准，不构成基准质量排名。':'Generated from structured editorial data (`data/frontier_shifts.json`, `data/opportunities.json`, `data/genealogy.json`) to help researchers locate under-covered evaluation coordinates. Each entry carries a verification date and linked benchmarks and is not a quality ranking.'}

${pictureWithPrefix('overview',lang,overviewAlt,'../')}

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
  const zh=lang==='zh';
  const nav=viewSwitcher(lang,'model-matrix','../',zh?'[English](model-x-benchmark.md)':'[简体中文](model-x-benchmark.zh-CN.md)');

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
  const zh=lang==='zh';
  const nav=viewSwitcher(lang,'method-adoption','../',zh?'[English](method-adoption.md)':'[简体中文](method-adoption.zh-CN.md)');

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

      const chartCol=hasBenchmarkChart(ev)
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

function frontierPage(lang) {
  const zh=lang==='zh';
  const nav=viewSwitcher(lang,'frontier','../',zh?'[English](frontier.md)':'[简体中文](frontier.zh-CN.md)');
  const frontierItems=records
    .filter(x=>getSaturationTier(evalBenchmarks[x.id])==='frontier')
    .sort((a,b)=>(getSaturationPct(evalBenchmarks[a.id])??999)-(getSaturationPct(evalBenchmarks[b.id])??999)||releaseDate(b).date.localeCompare(releaseDate(a).date)||a.name.localeCompare(b.name));
  const byAreaCount=areas.map(a=>`${dot[a]} ${frontierItems.filter(x=>x.area===a).length} ${names[a]}`).join(' · ');
  const recentCount=frontierItems.filter(x=>inReleaseWindow(x,period.recent)).length;
  const openCodeCount=frontierItems.filter(x=>Boolean(x.artifacts?.code)).length;
  const rows=frontierItems.map(x=>scorecardRow(x,lang,{prefix:'../',showDomain:true}));
  const legend=zh
    ? '> [!NOTE]\n> **预过滤视图（仅保留 `<50%` 前沿未解基准）：** 跨三领域按**饱和度从低到高（最难优先）**连续排序。所有进度条严格基于各基准主可比轨道的原生指标计算，点模型/方法名直达原始论文或榜单出处。'
    : '> [!NOTE]\n> **Pre-filtered view (`<50%` saturation only):** Cross-domain open-headroom benchmarks sorted **lowest saturation first (hardest first)**. Every bar tracks the benchmark\'s primary comparable native metric; click any method or model to inspect its primary source.';

  return `${anchor('top')}
# ${zh?`🔥 前沿未解基准（饱和度 <50% · 共 ${frontierItems.length} 项）`:`🔥 Frontier Unsolved Benchmarks (<50% Saturation · ${frontierItems.length})`}

${nav}

${byAreaCount} · **${recentCount}** 🆕 ${zh?'近 6 月新发':'last 6m'} · **${openCodeCount}** 💻 ${zh?'开源代码':'with code'}

${legend}

${scorecardHeader(lang)}
${rows.join('\n')}

${back(lang)}
`;
}
function mostTestedPage(lang) {
  const zh=lang==='zh';
  const nav=viewSwitcher(lang,'popular','../',zh?'[English](most-tested.md)':'[简体中文](most-tested.zh-CN.md)');

  const evaluatedSorted=records
    .filter(x=>(evalBenchmarks[x.id]?.entry_count||0)>0)
    .sort((a,b)=>{
      const ea=evalBenchmarks[a.id]||{}, eb=evalBenchmarks[b.id]||{};
      const ca=a.citations?.status==='ok'?a.citations.count:-1;
      const cb=b.citations?.status==='ok'?b.citations.count:-1;
      return (eb.entry_count||0)-(ea.entry_count||0)||(eb.unique_models||0)-(ea.unique_models||0)||cb-ca||a.name.localeCompare(b.name);
    })
    .slice(0,50);

  const citedSorted=records
    .filter(x=>x.citations?.status==='ok')
    .sort((a,b)=>(b.citations.count-a.citations.count)||releaseDate(b).date.localeCompare(releaseDate(a).date)||a.name.localeCompare(b.name))
    .slice(0,50);

  const evalRows=evaluatedSorted.map(x=>scorecardRow(x,lang,{prefix:'../',showDomain:true}));
  const citeRows=citedSorted.map(x=>scorecardRow(x,lang,{prefix:'../',showDomain:true}));

  const jumps=zh
    ? `[最受评测关注（Top ${evaluatedSorted.length}）](#most-evaluated) · [最高学术引用经典（Top ${citedSorted.length}）](#most-cited)`
    : `[Most Evaluated (Top ${evaluatedSorted.length})](#most-evaluated) · [Most Cited Landmarks (Top ${citedSorted.length})](#most-cited)`;

  const legend=zh
    ? '> [!NOTE]\n> **预排序视图：** 上半段按结构化记录条目数与覆盖模型数降序，反映社区评测活跃度；下半段按 Semantic Scholar / OpenAlex 核验引用数降序，反映历史影响力（均不构成基准质量排名）。'
    : '> [!NOTE]\n> **Pre-sorted views:** Top table ranks benchmarks by recorded evaluation entries and model breadth; bottom table ranks by verified Semantic Scholar / OpenAlex citations (context only, not a quality ranking).';

  return `${anchor('top')}
# ${zh?'📈 按评测热度与学术引用排序':'📈 Most Tested & Most Cited Benchmarks'}

${nav}

${jumps}

${legend}

${anchor('most-evaluated')}
## ${zh?`社区评测最活跃（Top ${evaluatedSorted.length}）`:`Most Evaluated Benchmarks (Top ${evaluatedSorted.length})`}

${scorecardHeader(lang)}
${evalRows.join('\n')}

${back(lang)}

${anchor('most-cited')}
## ${zh?`最高引用经典基准（Top ${citedSorted.length}）`:`Most Cited Landmarks (Top ${citedSorted.length})`}

${scorecardHeader(lang)}
${citeRows.join('\n')}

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
  outputs.set(readmePath,`${block('ONBOARDING',intro(lang))}\n\n${flagshipOverview(lang)}\n\n${recent(lang)}\n\n${fullTables(lang)}\n\n${further(lang)}\n`);
  for(const a of areas){
    outputs.set(domainFile(a,lang),domainPage(a,lang));
  }
  outputs.set(frontierFile(lang),frontierPage(lang));
  outputs.set(mostTestedFile(lang),mostTestedPage(lang));
  outputs.set(timelineFile(lang),timelinePage(lang));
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
