import {spawnSync} from 'node:child_process';
/** The README indexes benchmarks and links to the web explorer. This uses only Node's standard library. */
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
const LIVE_EXPLORER_URL='https://h20zhang.github.io/Awesome-Agent-Benchmarks/';
const liveExplorerHref=(lang)=>lang==='zh'?`${LIVE_EXPLORER_URL}?lang=zh`:LIVE_EXPLORER_URL;
function domainLinks(lang,current=null) {
  const labels=lang==='zh'?['记忆','检索','数据','编程','界面','工具']:['Memory','RAG','Data','Coding','GUI','Tools'];
  const links=areas.map((a,i)=>{
    const label=labels[i];
    if(a===current) return `**${label}**`;
    const href=current ? `${suffix[a]}${lang==='zh'?'.zh-CN':''}.md` : `#registry-${suffix[a]}`;
    return `[${label}](${href})`;
  });
  return links.join(' · ');
}
function viewSwitcher(lang,active,prefix='',langSwitch='') {
  const zh=lang==='zh';
  const item=(key,label,href)=>key===active?`**${label}**`:`[${label}](${href})`;
  const home=[
    item('saturation',zh?'首页':'Home',readmeFile(lang,prefix)),
    `[${zh?'在线检索':'Live Explorer'}](${liveExplorerHref(lang)})`,
    langSwitch,
  ].filter(Boolean);
  const browse=[
    item('frontier',zh?'前沿':'Frontier',frontierFile(lang,prefix)),
    item('timeline',zh?'时间线':'Timeline',timelineFile(lang,prefix)),
    item('popular',zh?'评测热度':'Most tested',mostTestedFile(lang,prefix)),
    item('facets',zh?'可执行':'Executable',facetFile(lang,prefix)+'#open-executable-ready'),
  ];
  const analyze=[
    item('model-matrix',zh?'模型':'Models',modelMatrixFile(lang,prefix)),
    item('method-adoption',zh?'方法':'Methods',adoptionFile(lang,prefix)),
    item('opportunities',zh?'研究机会':'Research gaps',oppFile(lang,prefix)+'#open-opportunities'),
  ];
  return `${home.join(' · ')}

**${zh?'浏览':'Browse'}** · ${browse.join(' · ')}<br>
**${zh?'分析':'Analyze'}** · ${analyze.join(' · ')}`;
}
function intro(lang) {
  const zh=lang==='zh';
  const web=LIVE_EXPLORER_URL+'?lang='+lang;
  const links=[
    [zh?'搜索基准':'Benchmarks',web],
    [zh?'对比模型':'Models',web+'&tab=models&scores=1'],
    [zh?'对比方法':'Methods',web+'&tab=methods&scores=1'],
    [zh?'English':'简体中文',zh?'README.md':'README.zh-CN.md'],
  ];
  const shortcuts=links.map(([label,url])=>`[${label}](${url})`).join(' · ');
  const description=zh
    ? `按任务查找**智能体评测基准**，对比模型与方法的得分，查看每项结果的原始出处。`
    : `Find **AI agent benchmarks** by task, compare models and methods side by side, and trace scores back to their sources.`;
  return `${anchor('top')}

# Awesome Agent Benchmarks [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> ${description}

**${shortcuts}**

${zh?'把基准的论文或仓库链接发给你的 Agent，让它按 [agent.md](agent.md) 提交 PR。':'Give your agent a benchmark paper or repo link and ask it to open a PR using [agent.md](agent.md).'}`;
}

const directoryTopics={
  'agent-memory':{
    en:['Agent Memory','Recall past chats.'],
    zh:['智能体记忆','回忆过去的对话。'],
  },
  'rag':{
    en:['Retrieval & RAG','Find evidence.'],
    zh:['检索与 RAG','查找证据并回答问题。'],
  },
  'data-agent':{
    en:['Data Analysis','Query databases.'],
    zh:['数据分析','查询数据库，分析表格。'],
  },
  'coding-swe':{
    en:['Coding','Write code and fix bugs.'],
    zh:['编程与软件工程','编程与调试。'],
  },
  'computer-use':{
    en:['Computer Use','Navigate apps.'],
    zh:['界面操作','操作网页和应用。'],
  },
  'tool-workflow':{
    en:['Tool Use','Chain API calls.'],
    zh:['工具调用与工作流','调用多个 API。'],
  },
};

function directory(lang) {
  const zh=lang==='zh';
  const base=LIVE_EXPLORER_URL+'?lang='+lang+'&benchmark=';
  const groups=areas.map(area=>{
    const [label,task]=directoryTopics[area][lang];
    return {area,label,task,items:chronological(records.filter(x=>x.area===area))};
  });
  const contents=groups.map(({area,label,task,items})=>
    `- [${label}](#registry-${suffix[area]}) (${items.length}) — ${task}`
  ).join('\n');
  const sections=groups.map(({area,label,items})=>{
    const rows=items.map(x=>{
      const date=releaseDate(x);
      const pct=getSaturationPct(evalBenchmarks[x.id]);
      const value=pct===null?'—':Number(pct.toFixed(1))+'%';
      const url=base+encodeURIComponent(x.id);
      return `| [${clean(x.name)}](${url}) | ${date.date}${date.field==='legacy_recorded_at'?'†':''} | ${value} |`;
    });
    const header=zh?'| 基准 | 日期 | 最佳得分 |':'| Benchmark | Date | Best score |';
    const table=[header,'|:---|:---|---:|',...rows].join('\n');
    return `${anchor('benchmark-'+suffix[area])}${anchor('registry-'+suffix[area])}

## ${label} (${items.length})

${block('DIRECTORY:'+area,table)}

[${zh?'↑ 返回目录':'↑ Contents'}](#all-benchmarks) · [${zh?'对比本领域基准':'Compare benchmarks in this domain'}](${LIVE_EXPLORER_URL}?lang=${lang}&domain=${area}&sort=date-desc)`;
  });
  return `${anchor('flagship-overview')}${anchor('release-timeline')}${anchor('timeline')}${anchor('latest')}${anchor('periods')}
${anchor('field-map')}${anchor('all-benchmarks')}

## ${zh?'基准目录':'Benchmarks'} (${records.length})

${contents}
- [${zh?'资源与数据':'Resources'}](#reading-paths) · [${zh?'参与贡献':'Contributing'}](#contribute)

${zh?'按发布时间倒序排列，点击基准名查看任务、成绩和出处。[得分说明](#score-guide)':'Newest releases first. Select a benchmark for tasks, results and sources. [How to read scores](#score-guide)'}

${sections.join('\n\n')}`;
}

function domainPage(area,lang) {
  const zh=lang==='zh';
  const subset=records.filter(x=>x.area===area);
  const areaTiers=countTiers(subset);
  const langToggle=zh
    ? `[English](${suffix[area]}.md)`
    : `[简体中文](${suffix[area]}.zh-CN.md)`;
  const nav=viewSwitcher(lang,'domain-'+area,'../',langToggle);
  const domainTabs=domainLinks(lang,area);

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

**${zh?'领域':'Domains'}** · ${domainTabs}

${statsLine}

${block('DOMAIN-FULL:AREA:'+area,fullBody)}

${back(lang)}
`;
}
function further(lang) {
  const zh=lang==='zh';
  const ext=zh?'':'.en';
  const web=LIVE_EXPLORER_URL+'?lang='+lang;
  const related=[
    ['Agent Memory','Agent-Memory-Radar'],
    ['Agentic RAG','Agentic-RAG-Radar'],
    ['Data Agent','Data-Agent-Radar'],
  ].map(([name,repo])=>`[${name}](https://github.com/H20Zhang/${repo}#field-map)`).join(' · ');
  return `${anchor('reading-paths')}

## ${zh?'资源与数据':'Resources'}

${anchor('evaluation-recipes')}${anchor('recipe-memory')}${anchor('recipe-rag')}${anchor('recipe-data')}${anchor('recipe-coding')}${anchor('recipe-gui')}${anchor('recipe-tool')}
${anchor('frontier-signals')}${anchor('frontier')}${anchor('changes')}${anchor('evolution')}${anchor('evaluation-frontiers')}
${anchor('result-snapshots')}${anchor('library')}${anchor('score-guide')}

${zh?'**最佳得分**是当前收录的主指标最佳成绩，统一换算到 0–100%，越高越好。例如，10% 的错误率显示为 90%。不同基准的分数不能直接排名。† 表示沿用历史记录日期，— 表示暂无可比成绩。':'**Best score** shows the best recorded result on the primary metric. Scores are scaled to 0–100%, where higher is better. A 10% error rate appears as 90%. Compare scores only within the same task and protocol. † marks a historical record date. — means no comparable score.'}

- **${zh?'筛选基准':'Find benchmarks'}** · [${zh?'最新发布':'New releases'}](${web}&sort=date-desc) · [${zh?'最佳得分低于 50%':'Best score below 50%'}](${web}&saturation=frontier) · [${zh?'代码和数据公开':'Open code & data'}](${web}&openCodeData=1)
- **${zh?'GitHub 目录':'Browse on GitHub'}** · [${zh?'时间线':'Timeline'}](${timelineFile(lang)}) · [${zh?'低分基准':'Frontier'}](${frontierFile(lang)}) · [${zh?'可运行':'Executable'}](${facetFile(lang)}#open-executable-ready) · [${zh?'评测热度':'Most tested'}](${mostTestedFile(lang)})
- **${zh?'矩阵与分析':'Matrices & analysis'}** · [${zh?'模型 × 基准':'Model × benchmark'}](${modelMatrixFile(lang)}) · [${zh?'方法使用情况':'Method adoption'}](${adoptionFile(lang)}) · [${zh?'研究机会':'Research gaps'}](${oppFile(lang)}#open-opportunities) · [${zh?'评测组合':'Evaluation recipes'}](library/evaluation-recipes${ext}.md)
- **${zh?'下载数据':'Download'}** · [CSV](exports/benchmarks.csv) · [BibTeX](exports/benchmarks.bib) · [llms.txt](llms.txt)
- **${zh?'相关项目':'Related lists'}** · ${related}

[![${zh?'上次检索新基准':'Last discovery scan'}](https://img.shields.io/badge/Discovery%20Scan-${period.asOf.replace(/-/g,'--')}-0D9488?style=flat-square&labelColor=1E293B)](${timelineFile(lang)})

${anchor('contribute')}

## ${zh?'参与贡献':'Contributing'}

${zh?'欢迎[提名基准](https://github.com/H20Zhang/Awesome-Agent-Benchmarks/issues/new?template=nominate-benchmark.yml)，或按 [agent.md](agent.md) 提交 PR。请附上原始论文或官方项目链接，说明任务和评分方式。':'[Nominate a benchmark](https://github.com/H20Zhang/Awesome-Agent-Benchmarks/issues/new?template=nominate-benchmark.yml) or [open a pull request](agent.md). Include the paper or official project link, the task and how it is scored.'}

[${zh?'贡献指南':'Contributing guide'}](CONTRIBUTING.md) · [${zh?'收录规则':'Curation'}](CURATION.md) · [${zh?'数据格式':'Schema'}](SCHEMA.md) · [${zh?'维护说明':'Maintenance'}](docs/README_PUBLICATION.md)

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
  outputs.set(readmePath,`${block('ONBOARDING',intro(lang))}\n\n${directory(lang)}\n\n${further(lang)}\n`);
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
