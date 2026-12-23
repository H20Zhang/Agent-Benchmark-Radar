/**
 * Agent Benchmark Radar — Zero-Build Interactive Evaluation Explorer
 * Pure ES Modules · Zero external dependencies · Bilingual EN / 中文 · Light / Dark
 */

import {buildComparisons, comparisonData} from './comparisons.js?v=examples-1';

const DATA_PATHS = {
  evalSummary: '../data/eval-summary.json',
  benchmarks: '../data/benchmarks.json',
  zhLocales: '../data/locales/zh/benchmarks.json',
  taxonomy: '../data/taxonomy.json',
};

const AREAS = ['agent-memory', 'rag', 'data-agent', 'coding-swe', 'computer-use', 'tool-workflow'];
const AREA_COLOR_VAR = {
  'agent-memory': 'var(--memory)',
  rag: 'var(--rag)',
  'data-agent': 'var(--data)',
  'coding-swe': 'var(--coding)',
  'computer-use': 'var(--gui)',
  'tool-workflow': 'var(--tool)',
};
const STAGES = ['foundation', 'transition', 'frontier', 'precursor'];
const EVALUATORS = ['executable', 'deterministic', 'llm-judge', 'human'];
const SATURATION_TIERS = ['frontier', 'climbing', 'saturated', 'unbounded'];
const OVERVIEW_SORT_OPTIONS = [
  'sat-asc', 'sat-desc', 'date-desc', 'date-asc', 'name-asc', 'name-desc',
  'tested-desc', 'tested-asc', 'citations-desc', 'citations-asc',
];
const DIRECTORY_SORTS = ['name-asc','name-desc','value-desc','value-asc'];

const FAMILY_COLORS = {
  OpenAI: 'var(--fam-openai)',
  Anthropic: 'var(--fam-anthropic)',
  Google: 'var(--fam-google)',
  DeepSeek: 'var(--fam-deepseek)',
  Qwen: 'var(--fam-qwen)',
  Meta: 'var(--fam-meta)',
  Other: 'var(--fam-other)',
};

const I18N = {
  en: {
    brand: { badge: 'Interactive Explorer' },
    topbar: { readme: 'GitHub', themeToggle: 'Toggle light / dark theme' },
    hero: {
      eyebrow: 'EVIDENCE-FIRST BENCHMARK TELEMETRY · ZERO-BUILD',
      title: 'Explore Full-Stack LLM Agent Evaluations Across 6 Domains',
      subtitle: 'Filter benchmarks by domain, best score, stage, evaluator, and open artifacts; inspect model-by-benchmark SOTA matrices and track method adoption with direct primary sources.',
    },
    kpi: {
      benchmarks: 'Total Benchmarks',
      withScores: 'With Structured Scores',
      entries: 'Recorded Evaluations',
      models: 'Distinct Models',
      methods: 'Distinct Methods',
      scanDate: 'Discovery Scan',
      tracksSub: 'tracks tracked',
      coverageSub: 'registry coverage',
      modelsSub: 'across primary tracks',
      methodsSub: 'papers & frameworks',
      scanSub: 'latest evidence snapshot',
    },
    tabs: {
      overview: 'Benchmarks',
      matrix: 'Models',
      visualizer: 'Methods',
      latest: 'Latest',
    },
    domains: {
      all: 'All Domains',
      'agent-memory': 'Agent Memory',
      rag: 'RAG / Retrieval',
      'data-agent': 'Data Agents',
      'coding-swe': 'Coding & SWE',
      'computer-use': 'Computer-Use / GUI',
      'tool-workflow': 'Tool & Workflows',
      short: {
        'agent-memory': 'Memory',
        rag: 'Retrieval',
        'data-agent': 'Data',
        'coding-swe': 'Coding',
        'computer-use': 'GUI',
        'tool-workflow': 'Tool',
      },
    },
    stages: {
      all: 'All',
      foundation: 'Foundation',
      transition: 'Transition',
      frontier: 'Frontier',
      precursor: 'Precursor',
    },
    evaluators: {
      all: 'All',
      executable: 'Executable',
      deterministic: 'Deterministic',
      'llm-judge': 'LLM Judge',
      human: 'Human',
    },
    filters: {
      more: 'More filters',
      domain: 'Domain',
      saturation: 'Best score',
      stage: 'Stage',
      evaluator: 'Evaluator',
      quick: 'Quick',
      sortBy: 'Sort benchmarks by',
      openCodeData: 'Open Code + Data',
      hasScores: 'Has Scores',
      flagshipOnly: 'Flagship Only',
    },
    saturation: {
      all: 'All',
      pills: {
        frontier: '🔵 Frontier (<50%)',
        climbing: '🟡 Climbing (50–80%)',
        saturated: '🔴 Saturated (≥80%)',
        unbounded: '⚪ Unbounded',
      },
      badges: {
        frontier: '🔵 Frontier',
        climbing: '🟡 Climbing',
        saturated: '🔴 Saturated',
        unbounded: '⚪ Unbounded',
      },
      solvedTag: 'normalized',
      nativeLowerHint: 'Lower is better (native score)',
      unboundedNote: 'Unbounded / protocol',
      noScore: 'No structured score',
      kpiTitle: (f, c, s, u) =>
        `Frontier (<50%): ${f} · Climbing (50–80%): ${c} · Saturated (≥80%): ${s} · Unbounded: ${u}`,
    },
    sortOptions: {
      'name-asc': 'Name A–Z',
      'name-desc': 'Name Z–A',
      'sat-asc': 'Lowest score first',
      'sat-desc': 'Highest score first',
      'date-desc': 'Newest first',
      'date-asc': 'Oldest first',
      'tested-desc': 'Most results',
      'tested-asc': 'Fewest results',
      'citations-desc': 'Most cited',
      'citations-asc': 'Least cited',
    },
    common: {
      resetFilters: 'Reset',
      all: 'All',
      openWeights: 'Open',
      closedWeights: 'Proprietary',
      flagship: 'Flagship',
      higherBetter: 'Higher is better',
      lowerBetter: 'Lower is better',
      source: 'Source',
      openSource: 'Open Source',
      noData: '—',
      benchmarksCount: (n) => `${n} benchmark${n === 1 ? '' : 's'}`,
      entriesCount: (n) => `${n} entr${n === 1 ? 'y' : 'ies'}`,
      methodsCount: (n) => `${n} method${n === 1 ? '' : 's'}`,
      modelsCount: (n) => `${n} model${n === 1 ? '' : 's'}`,
      showingOf: (a, b) => a === b ? `${b} benchmarks` : `${a} / ${b}`,
      copied: 'Copied!',
    },
    overview: {
      searchPlaceholder: 'Search benchmarks',
      emptyTitle: 'No benchmarks match your filters',
      emptyBody: 'Try clearing a filter pill or broadening your search query.',
    },
    table: {
      benchmark: 'Benchmark',
      stage: 'Stage',
      summary: 'What it measures',
      artifacts: 'Links',
      date: 'Date',
      citations: 'Citations',
      methods: 'Methods',
      tested: 'Results',
      scoreRange: 'Launch → Best',
      saturationScore: 'Best score',
      scoreGuide: 'How is it scored?',
      scoreExplanation: 'Best score shows the best recorded result on the primary metric, scaled to 0–100% so higher is better. A 10% error rate appears as 90%. A dash means no scaled score is available. Select a benchmark for its original scores.',
    },
    artifacts: {
      paper: 'Paper',
      repo: 'Repo',
      code: 'Code',
      data: 'Data',
      leaderboard: 'Board',
      project: 'Project',
      rawJson: 'Results JSON',
    },
    matrix: {
      rows: 'Benchmarks',
      columns: 'Models',
      flagship: 'Flagship',
      allScored: 'All with Model Scores',
      allModels: 'All Models',
      openWeights: 'Open-Weights Only',
      filterRows: 'Search benchmarks',
      caveat: 'Best per group. Darker means better within a row. Methods may differ.',
      heatLow: 'Weaker',
      heatHigh: 'Stronger',
      summary: (rows, cols, filled) => `${rows} benchmarks × ${cols} model groups · ${filled} results`,
      emptyTitle: 'No matrix cells match the active filters',
      emptyBody: 'Switch from Flagship to All with Model Scores or broaden the domain filter.',
      modelLeaderboardTitle: 'Model coverage',
      modelLeaderboardSub: 'Ranked by number of benchmarks with recorded evaluation entries.',
      searchModels: 'Search models or families...',
      colModel: 'Model',
      colFamily: 'Family',
      colGroup: 'Matrix Group',
      colCoverage: 'Benchmarks',
      colBenchmarks: 'Evaluated Benchmarks',
      modelEmptyTitle: 'No models match your filter',
      modelEmptyBody: 'Try another model name or toggle off Open-Weights Only.',
      cellBenchmark: 'Benchmark',
      cellTrack: 'Primary Track',
      cellSplit: 'Split',
      cellMetric: 'Metric',
      cellModelGroup: 'Model Group',
      cellExactModel: 'Exact Model',
      cellMethod: 'Method',
      cellDate: 'Recorded Date',
      cellInspectBtn: 'Inspect Full Benchmark',
      cellVisualizeBtn: 'Visualize All Methods',
      cellSourceBtn: 'Open Source Paper / Board',
    },
    viz: {
      byBenchmark: 'By Benchmark',
      byMethod: 'By Method',
      searchPlaceholder: 'Filter list...',
      rankedByEntries: (n) => `${n} benchmarks ranked by tested methods`,
      rankedByAdoption: (n) => `${n} methods ranked by cross-benchmark adoption`,
      selectPromptTitle: 'Select a benchmark or method',
      selectPromptBody: 'Choose an item from the left pane to visualize its recorded scores and source provenance.',
      trackLabel: 'Track',
      splitLabel: 'Split',
      metricLabel: 'Metric',
      directionLabel: 'Direction',
      verifiedLabel: 'Verified',
      launchBaseline: 'Launch baseline',
      openWeightsOutline: 'Dashed border = Open-weights',
      comparabilityTitle: 'Comparability & Scientific Boundaries',
      measurementStrength: 'Measurement Strength',
      coverageGap: 'Coverage Gap',
      confounders: 'Known Confounders',
      allEntriesTitle: 'All Recorded Primary-Track Entries',
      colRank: '#',
      colMethod: 'Method',
      colModel: 'Model',
      colFamily: 'Family',
      colScore: 'Score',
      colDate: 'Date',
      colSourceKind: 'Provenance',
      colSource: 'Source',
      methodAcross: (n) => `Evaluated across ${n} benchmark${n === 1 ? '' : 's'}`,
      methodChartNote: 'Each bar shows that benchmark\'s native primary metric (normalized bar length when scale is bounded; metrics are not interchangeable across rows).',
      methodTableTitle: 'Benchmark Evaluations for This Method',
      colBenchmark: 'Benchmark',
      colDomain: 'Domain',
      inspectBtn: 'Inspect Benchmark',
      rawJsonBtn: 'Raw JSON',
      noEntries: 'No structured primary-track entries recorded for this benchmark yet.',
      status: {
        'verified-snapshot': 'Verified snapshot',
        'paper-snapshot': 'Paper snapshot',
        live: 'Live leaderboard',
      },
      sourceKinds: {
        'benchmark-paper': 'Benchmark paper',
        'method-paper': 'Method paper',
        'official-leaderboard': 'Official board',
        'third-party-audit': '3rd-party audit',
      },
    },
    latest: {
      window: 'Time Window',
      w30d: '30 Days',
      w90d: '90 Days',
      w6m: '6 Months',
      wAll: 'All dates',
      momentumTitle: 'Monthly releases',
      momentumSub: (count, peakMonth, peakCount) =>
        peakMonth
          ? `${count} releases in view · Peak: ${peakMonth} (${peakCount}) · Click any bar to filter by month`
          : `${count} releases in view`,
      gridHeading: (count, month) =>
        month ? `Benchmarks in ${month} (${count})` : `Newest Benchmarks (${count})`,
      dateLegend: '† Historical record date',
      emptyTitle: 'No benchmarks in this window',
      emptyBody: 'Expand the time window or switch domain filters.',
      clearMonth: 'Clear month',
      bestLabel: 'Best',
    },
    inspector: {
      copyLink: 'Copy Link',
      overviewSection: 'Overview & Evaluation Coordinates',
      scale: 'Scale & Denominators',
      capabilities: 'Capabilities',
      environment: 'Environment',
      protocol: 'Protocol',
      facets: 'Taxonomy Facets',
      evidenceSection: 'Evidence Boundaries & Confounders',
      scoresSection: 'Primary Track Scores',
      openInVisualizer: 'Open in Full Visualizer',
      noScoresTitle: 'No structured leaderboard snapshot yet',
      citations: 'Citations',
      releaseProvenance: {
        first_public_at: 'Verified first public release',
        publication_at: 'Publication date',
        data_release_at: 'Data release date',
        legacy_recorded_at: 'Historical recorded date (†)',
      },
    },
    footer: {
    },
    errors: {
      fileProtocolTitle: 'Local HTTP server required to load JSON data',
      fileProtocolBody: 'Browsers block fetch() on file:// URLs. Run python -m http.server 8000 from the repository root, then open http://localhost:8000/explorer/.',
      loadFailedTitle: 'Failed to load registry data',
      loadFailedBody: 'Ensure data/benchmarks.json and data/eval-summary.json exist and are served over HTTP.',
      partialEvalWarn: 'Note: data/eval-summary.json could not be loaded; displaying benchmark registry metadata without aggregated score analytics.',
    },
  },

  zh: {
    brand: { badge: '交互式评测浏览器' },
    topbar: { readme: 'GitHub', themeToggle: '切换浅色 / 深色主题' },
    hero: {
      eyebrow: '实证优先 · 零构建评测遥测面板',
      title: '探索六大数字世界 LLM Agent 评测基准',
      subtitle: '按领域、最佳得分分层、演进阶段、验证方式与开源资产即时筛选基准；透视「模型 × 基准」SOTA 热力矩阵，并直达原始论文与结果快照。',
    },
    kpi: {
      benchmarks: '收录基准总数',
      withScores: '含结构化成绩',
      entries: '评测记录条数',
      models: '覆盖独立模型',
      methods: '覆盖方法与框架',
      scanDate: '最新发现扫描',
      tracksSub: '条主/子评测轨道',
      coverageSub: '结构化覆盖率',
      modelsSub: '跨主轨道模型去重',
      methodsSub: '论文与系统方法',
      scanSub: '最新证据快照日期',
    },
    tabs: {
      overview: '基准',
      matrix: '模型',
      visualizer: '方法',
      latest: '最新',
    },
    domains: {
      all: '全部领域',
      'agent-memory': 'Agent Memory',
      rag: 'RAG / 检索',
      'data-agent': 'Data Agents',
      'coding-swe': 'Coding / SWE',
      'computer-use': 'Computer-Use / GUI',
      'tool-workflow': 'Tool & 工作流',
      short: {
        'agent-memory': '记忆',
        rag: '检索',
        'data-agent': '数据',
        'coding-swe': '编程',
        'computer-use': '界面',
        'tool-workflow': '工具',
      },
    },
    stages: {
      all: '全部',
      foundation: '奠基',
      transition: '过渡',
      frontier: '前沿',
      precursor: '先驱',
    },
    evaluators: {
      all: '全部',
      executable: '可执行验证',
      deterministic: '确定性指标',
      'llm-judge': 'LLM Judge',
      human: '人工评估',
    },
    filters: {
      more: '更多筛选',
      domain: '领域',
      saturation: '最佳得分',
      stage: '阶段',
      evaluator: '验证方式',
      quick: '快捷筛选',
      sortBy: '基准排序',
      openCodeData: '仅开源代码+数据',
      hasScores: '仅含结构化成绩',
      flagshipOnly: '仅旗舰基准',
    },
    saturation: {
      all: '全部',
      pills: {
        frontier: '🔵 前沿未解 (<50%)',
        climbing: '🟡 活跃攻坚 (50–80%)',
        saturated: '🔴 近饱和 (≥80%)',
        unbounded: '⚪ 无界/纯协议',
      },
      badges: {
        frontier: '🔵 前沿未解',
        climbing: '🟡 活跃攻坚',
        saturated: '🔴 近饱和',
        unbounded: '⚪ 无界/纯协议',
      },
      solvedTag: '换算后',
      nativeLowerHint: '越低越好（原生分数）',
      unboundedNote: '无界 / 纯协议',
      noScore: '暂无结构化成绩',
      kpiTitle: (f, c, s, u) =>
        `前沿未解 (<50%): ${f} · 活跃攻坚 (50–80%): ${c} · 近饱和 (≥80%): ${s} · 无界/纯协议: ${u}`,
    },
    sortOptions: {
      'name-asc': '名称 A–Z',
      'name-desc': '名称 Z–A',
      'sat-asc': '低分优先',
      'sat-desc': '高分优先',
      'date-desc': '最新发布',
      'date-asc': '最早发布',
      'tested-desc': '结果最多',
      'tested-asc': '结果最少',
      'citations-desc': '引用最多',
      'citations-asc': '引用最少',
    },
    common: {
      resetFilters: '重置',
      all: '全部',
      openWeights: '开源权重',
      closedWeights: '闭源',
      flagship: '旗舰',
      higherBetter: '越高越好',
      lowerBetter: '越低越好',
      source: '来源',
      openSource: '打开来源',
      noData: '—',
      benchmarksCount: (n) => `${n} 个基准`,
      entriesCount: (n) => `${n} 条记录`,
      methodsCount: (n) => `${n} 个方法`,
      modelsCount: (n) => `${n} 个模型`,
      showingOf: (a, b) => a === b ? `${b} 项基准` : `${a} / ${b}`,
      copied: '已复制链接',
    },
    overview: {
      searchPlaceholder: '搜索基准',
      emptyTitle: '没有符合当前筛选条件的基准',
      emptyBody: '请尝试取消部分筛选标签或放宽搜索关键词。',
    },
    table: {
      benchmark: '基准名称',
      stage: '阶段',
      summary: '考察内容',
      artifacts: '资源',
      date: '发布时间',
      citations: '引用数',
      methods: '评测方法数',
      tested: '结果数',
      scoreRange: '首发基线 → 最高分',
      saturationScore: '最佳得分',
      scoreGuide: '得分怎么算？',
      scoreExplanation: '取各基准主指标的最佳记录，统一换算为 0–100%，越高越好。例如，错误率 10% 显示为 90%。横线表示暂无可换算的成绩。点开基准可查看原始分数。',
    },
    artifacts: {
      paper: '论文',
      repo: '仓库',
      code: '代码',
      data: '数据',
      leaderboard: '榜单',
      project: '项目',
      rawJson: '结果 JSON',
    },
    matrix: {
      rows: '基准范围',
      columns: '模型范围',
      flagship: '旗舰基准',
      allScored: '全部含模型成绩',
      allModels: '全部模型组',
      openWeights: '仅开源权重',
      filterRows: '搜索基准名称…',
      caveat: '各组取最佳成绩，方法可能不同。同一行颜色越深，成绩越好。',
      heatLow: '本行较弱',
      heatHigh: '较优',
      summary: (rows, cols, filled) => `${rows} 个基准 × ${cols} 个模型组 · ${filled} 条成绩`,
      emptyTitle: '当前筛选下无匹配矩阵记录',
      emptyBody: '可切换为「全部含模型成绩」或放宽领域筛选。',
      modelLeaderboardTitle: '单模型评测覆盖排行',
      modelLeaderboardSub: '按在结构化结果中被评测过的基准数量排序。',
      searchModels: '搜索模型或家族…',
      colModel: '模型名称',
      colFamily: '模型家族',
      colGroup: '矩阵分组',
      colCoverage: '基准覆盖数',
      colBenchmarks: '已测基准列表',
      modelEmptyTitle: '无匹配模型',
      modelEmptyBody: '请尝试更换搜索词或取消「仅开源权重」筛选。',
      cellBenchmark: '基准',
      cellTrack: '主轨道',
      cellSplit: '测试切分',
      cellMetric: '评价指标',
      cellModelGroup: '模型分组',
      cellExactModel: '具体模型',
      cellMethod: '方法 / 系统',
      cellDate: '记录日期',
      cellInspectBtn: '查看完整基准详情',
      cellVisualizeBtn: '对比该基准全部方法',
      cellSourceBtn: '直达出处论文 / 榜单',
    },
    viz: {
      byBenchmark: '按基准',
      byMethod: '按方法',
      searchPlaceholder: '快速过滤列表…',
      rankedByEntries: (n) => `${n} 个含成绩基准（按已测方法数排序）`,
      rankedByAdoption: (n) => `${n} 个方法（按跨基准覆盖数排序）`,
      selectPromptTitle: '请选择一个基准或方法',
      selectPromptBody: '从左侧列表中任选一项，即可查看主轨道成绩柱状图与原始出处。',
      trackLabel: '主轨道',
      splitLabel: '数据切分',
      metricLabel: '指标',
      directionLabel: '方向',
      verifiedLabel: '核验日期',
      launchBaseline: '首发参考基线',
      openWeightsOutline: '虚线描边 = 开源权重模型',
      comparabilityTitle: '可比性边界与混杂因素',
      measurementStrength: '测量优势',
      coverageGap: '覆盖局限',
      confounders: '已知混杂因素',
      allEntriesTitle: '主轨道全部评测记录',
      colRank: '#',
      colMethod: '方法 / 系统',
      colModel: '底座模型',
      colFamily: '家族',
      colScore: '分数',
      colDate: '日期',
      colSourceKind: '来源类型',
      colSource: '出处',
      methodAcross: (n) => `已在 ${n} 个基准上记录评测成绩`,
      methodChartNote: '每行展示该方法在对应基准主轨道的原生指标（有界指标按归一化比例绘制，不同基准分数不可横向混算）。',
      methodTableTitle: '该方法覆盖的所有基准成绩',
      colBenchmark: '基准',
      colDomain: '领域',
      inspectBtn: '基准详情卡',
      rawJsonBtn: '原始 JSON',
      noEntries: '该基准暂未录入结构化主轨道评测记录。',
      status: {
        'verified-snapshot': '已核验快照',
        'paper-snapshot': '论文快照',
        live: '实时榜单',
      },
      sourceKinds: {
        'benchmark-paper': '基准原论文',
        'method-paper': '方法论文',
        'official-leaderboard': '官方榜单',
        'third-party-audit': '第三方复现',
      },
    },
    latest: {
      window: '时间窗口',
      w30d: '近 30 天',
      w90d: '近 90 天',
      w6m: '近 6 个月',
      wAll: '全部时间',
      momentumTitle: '每月发布量',
      momentumSub: (count, peakMonth, peakCount) =>
        peakMonth
          ? `当前窗口共 ${count} 项 · 峰值：${peakMonth}（${peakCount} 项）· 点击柱条可按月筛选`
          : `当前窗口共 ${count} 项`,
      gridHeading: (count, month) =>
        month ? `${month} 发布的基准（${count} 项）` : `最新收录基准（${count} 项）`,
      dateLegend: '† 历史记录日期',
      emptyTitle: '该时间窗口内暂无匹配基准',
      emptyBody: '请扩大时间窗口或切换领域筛选。',
      clearMonth: '清除月份筛选',
      bestLabel: '最高分',
    },
    inspector: {
      copyLink: '复制链接',
      overviewSection: '概览与评测坐标',
      scale: '规模与分母',
      capabilities: '考察能力',
      environment: '评测环境',
      protocol: '评测协议',
      facets: '多维分类标签',
      evidenceSection: '证据边界与混杂因素',
      scoresSection: '主轨道评测成绩',
      openInVisualizer: '在可视化器中展开',
      noScoresTitle: '暂未录入结构化榜单快照',
      citations: '引用数',
      releaseProvenance: {
        first_public_at: '已核验最早公开版本',
        publication_at: '正式发表时间',
        data_release_at: '数据公开时间',
        legacy_recorded_at: '历史记录日期（†）',
      },
    },
    footer: {
    },
    errors: {
      fileProtocolTitle: '需要通过本地 HTTP 服务器访问以加载 JSON 数据',
      fileProtocolBody: '浏览器出于安全限制会阻止 file:// 协议的 fetch() 请求。请在仓库根目录运行 python -m http.server 8000，然后打开 http://localhost:8000/explorer/。',
      loadFailedTitle: '加载基准数据失败',
      loadFailedBody: '请确认 data/benchmarks.json 与 data/eval-summary.json 存在并通过 HTTP 静态服务提供访问。',
      partialEvalWarn: '提示：未能加载 data/eval-summary.json，当前仅展示基准注册表元数据（不含聚合分数统计）。',
    },
  },
};

/* ==========================================================================
   Application State
   ========================================================================== */
const state = {
  lang: 'en',
  activeTab: 'overview',
  asOfDate: '2026-11-17',

  evalSummary: null,
  benchmarks: [],
  byId: new Map(),
  taxonomy: { facets: [] },
  facetLabels: new Map(), // optionId -> { zh, en }
  matrixGroups: [],
  flagshipSet: new Set(),

  overview: {
    search: '',
    domain: 'all',
    saturation: 'all',
    stage: 'all',
    evaluator: 'all',
    code:false, data:false, board:false,
    objective:'all', environment:'all', capability:'all', minModels:'all',
    hasScores: false,
    flagshipOnly: false,
    sort: 'sat-asc',
  },

  matrix: { scope: 'all', weights: 'all', search: '' },
  latest: { window: 'all', selectedMonth: null },

  inspectorId: null,
  cellModalData: null,
};

/* ==========================================================================
   Security & Formatting Utilities
   ========================================================================== */
const ESC_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);
}

function safeUrl(url) {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (/^https?:\/\/[^\s<>"']+$/i.test(trimmed)) return trimmed;
  if (/^\.\.?\/[a-zA-Z0-9._\-/]+$/.test(trimmed)) return trimmed;
  return '';
}

function t(path, ...args) {
  const dict = I18N[state.lang] || I18N.en;
  const parts = path.split('.');
  let cur = dict;
  for (const p of parts) {
    if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
      cur = cur[p];
    } else {
      cur = null;
      break;
    }
  }
  if (cur == null) {
    let fallback = I18N.en;
    for (const p of parts) {
      fallback = fallback?.[p];
    }
    cur = fallback ?? path;
  }
  return typeof cur === 'function' ? cur(...args) : cur;
}

function formatNum(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '—';
  return value.toLocaleString(state.lang === 'zh' ? 'zh-CN' : 'en-US');
}

function formatScoreValue(score) {
  if (typeof score !== 'number' || !Number.isFinite(score)) return '—';
  const abs = Math.abs(score);
  let str;
  if (abs > 0 && abs < 1) {
    str = score.toFixed(3);
  } else if (Number.isInteger(score)) {
    str = String(score);
  } else {
    str = score.toFixed(2);
  }
  return str.replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '');
}

// Some legacy splits contain serialized bilingual dictionaries.
function splitText(track) {
  const split = track?.split;
  return typeof split === 'string' && !split.trim().startsWith('{') ? split : '';
}

function formatScore(score, unit = '') {
  if (typeof score !== 'number' || !Number.isFinite(score)) return '—';
  const num = formatScoreValue(score);
  const u = String(unit || '').trim();
  if (!u) return num;
  if (u === '%') return `${num}%`;
  return `${num} ${u}`;
}

function getNormalizedPct(item, track) {
  if (item && typeof item.normalized_pct === 'number' && Number.isFinite(item.normalized_pct)) {
    return Math.max(0, Math.min(100, item.normalized_pct));
  }
  if (item && typeof item.score === 'number' && Number.isFinite(item.score)) {
    const range = track?.range;
    if (Array.isArray(range) && range.length === 2 && range[1] > range[0]) {
      const rawPct = ((item.score - range[0]) / (range[1] - range[0])) * 100;
      const pct = track?.direction === 'lower' ? 100 - rawPct : rawPct;
      return Math.max(0, Math.min(100, pct));
    }
    if (track?.unit === '%' && item.score >= 0 && item.score <= 100) {
      return track?.direction === 'lower' ? 100 - item.score : item.score;
    }
  }
  return null;
}

// A stronger shade indicates a better score within this row, including error rates.
function rowHeat(scores,lower) {
  const low=Math.min(...scores), high=Math.max(...scores);
  const best=lower?low:high;
  return {best, gap:high-low, shade(score) {
    if(low===high) return '';
    const strength=(lower?high-score:score-low)/(high-low);
    return 'heat-'+(1+Math.round(4*strength));
  }};
}

function familyColor(family) {
  return FAMILY_COLORS[family] || FAMILY_COLORS.Other;
}

function safeArea(area) {
  return AREAS.includes(area) ? area : 'agent-memory';
}

function deriveSaturationTier(pct) {
  if (typeof pct !== 'number' || !Number.isFinite(pct)) return 'unbounded';
  if (pct < 50) return 'frontier';
  if (pct < 80) return 'climbing';
  return 'saturated';
}

function resolveSaturation(ev) {
  const hasExplicit =
    ev &&
    (Object.prototype.hasOwnProperty.call(ev, 'saturation_pct') ||
      Object.prototype.hasOwnProperty.call(ev, 'saturation_tier'));

  if (hasExplicit) {
    const pct =
      typeof ev.saturation_pct === 'number' && Number.isFinite(ev.saturation_pct)
        ? Math.max(0, Math.min(100, ev.saturation_pct))
        : null;
    const tier = SATURATION_TIERS.includes(ev.saturation_tier)
      ? ev.saturation_tier
      : deriveSaturationTier(pct);
    return { saturationPct: pct, saturationTier: tier };
  }

  const fallbackPct = getNormalizedPct(ev?.best_recorded, ev?.primary_track);
  return {
    saturationPct: fallbackPct,
    saturationTier: deriveSaturationTier(fallbackPct),
  };
}

function formatSaturationPct(pct) {
  if (typeof pct !== 'number' || !Number.isFinite(pct)) return '—';
  const rounded = Math.round(pct * 10) / 10;
  return `${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)}%`;
}

function domainLabel(area, short = false) {
  if (short) return t(`domains.short.${area}`);
  return t(`domains.${area}`);
}

function stageLabel(role) {
  return t(`stages.${role || 'frontier'}`);
}

const GITHUB_BLOB_BASE = 'https://github.com/H20Zhang/awesome-agent-benchmarks/blob/main/';

function repoDocHref(relPath) {
  const host = typeof window !== 'undefined' && window.location ? window.location.hostname : '';
  if (host.endsWith('github.io')) {
    return `${GITHUB_BLOB_BASE}${relPath}`;
  }
  return `../${relPath}`;
}

function rawResultPath(id) {
  return `../data/results/${encodeURIComponent(id)}.json`;
}

/* ==========================================================================
   Date Utilities (Preserving Source Precision — Mirrors lib/release-time.mjs)
   ========================================================================== */
function dateInterval(value) {
  const s = String(value || '').trim();
  if (/^\d{4}$/.test(s)) {
    const year = Number(s);
    return {
      start: Date.UTC(year, 0, 1),
      end: Date.UTC(year, 11, 31),
      precision: 'year',
    };
  }
  if (!/^\d{4}-\d{2}(?:-\d{2})?$/.test(s)) {
    return null;
  }
  const [year, month, day] = s.split('-').map(Number);
  if (month < 1 || month > 12) return null;
  const endDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const safeDay = day !== undefined ? Math.min(Math.max(day, 1), endDay) : undefined;
  return {
    start: Date.UTC(year, month - 1, safeDay ?? 1),
    end: Date.UTC(year, month - 1, safeDay ?? endDay),
    precision: safeDay === undefined ? 'month' : 'day',
  };
}

function resolveReleaseDate(item) {
  for (const field of ['first_public_at', 'publication_at', 'data_release_at']) {
    if (item[field]) {
      const ev = item.release_date_evidence?.[field] || {};
      return {
        date: String(item[field]),
        field,
        isLegacy: false,
        source: ev.source || '',
      };
    }
  }
  const legacy = item.release_date_evidence?.legacy_recorded_at || {};
  const d = String(legacy.date || item.released || '');
  return {
    date: d,
    field: 'legacy_recorded_at',
    isLegacy: true,
    source: legacy.source || '',
  };
}

function calendarWindow(asOf, months) {
  const endInt = dateInterval(asOf);
  if (!endInt) return null;
  const end = endInt.end;
  const d = new Date(end);
  const first = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - months, 1));
  const lastDay = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const day = Math.min(d.getUTCDate(), lastDay);
  return {
    start: Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), day),
    end,
  };
}

function dayWindow(asOf, days) {
  const endInt = dateInterval(asOf);
  if (!endInt) return null;
  return {
    start: endInt.end - (days - 1) * 86400000,
    end: endInt.end,
  };
}

function isoDay(ts) {
  return new Date(ts).toISOString().slice(0, 10);
}

function inReleaseWindow(bm, win) {
  if (!win) return true;
  const interval = dateInterval(bm.release.date);
  if (!interval) return false;
  return interval.end >= win.start && interval.start <= win.end;
}

function monthKeyFromDate(dateStr) {
  const m = String(dateStr || '').match(/^(\d{4}-\d{2})/);
  return m ? m[1] : null;
}

/* ==========================================================================
   Artifact Links Builder
   ========================================================================== */
function extractArtifacts(bm) {
  const raw = bm.artifacts || {};
  const keys = ['paper', 'code', 'data', 'leaderboard', 'project'];
  const seen = new Set();
  const list = [];

  for (const key of keys) {
    const rawUrl = raw[key] || (key === 'paper' ? raw.preprint : null) || (key === 'data' ? raw.dataset : null) || (key === 'code' ? raw.repo : null);
    const url = safeUrl(rawUrl);
    if (!url || seen.has(url)) continue;
    seen.add(url);

    let kind = key;
    if (key === 'paper') {
      try {
        const u = new URL(url);
        if (u.hostname === 'github.com' && !/\.pdf$/i.test(u.pathname)) kind = 'repo';
        else if (u.hostname === 'huggingface.co') kind = 'data';
      } catch {
        // ignore URL parse error
      }
    }
    list.push({ kind, url });
  }
  return list;
}

/* ==========================================================================
   Data Fetching & Normalization
   ========================================================================== */
async function fetchJson(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} loading ${url}`);
  }
  return res.json();
}

async function loadAllData() {
  if (window.location.protocol === 'file:') {
    showBanner(
      `<strong>${escHtml(t('errors.fileProtocolTitle'))}</strong><br>${escHtml(t('errors.fileProtocolBody'))}`
    );
    return false;
  }

  const [evalRes, bmRes, zhRes, taxRes, taskRes] = await Promise.allSettled([
    fetchJson(DATA_PATHS.evalSummary),
    fetchJson(DATA_PATHS.benchmarks),
    fetchJson(DATA_PATHS.zhLocales),
    fetchJson(DATA_PATHS.taxonomy),
    fetchJson('./tasks.json'),
  ]);

  if (bmRes.status !== 'fulfilled' || !Array.isArray(bmRes.value)) {
    showBanner(
      `<strong>${escHtml(t('errors.loadFailedTitle'))}</strong><br>${escHtml(t('errors.loadFailedBody'))}`
    );
    return false;
  }

  const rawBenchmarks = bmRes.value;
  const zhLocales = zhRes.status === 'fulfilled' && zhRes.value ? zhRes.value : {};
  const taxonomy = taxRes.status === 'fulfilled' && taxRes.value ? taxRes.value : { facets: [] };
  const evalSummary = evalRes.status === 'fulfilled' && evalRes.value ? evalRes.value : null;

  if (!evalSummary) {
    showBanner(escHtml(t('errors.partialEvalWarn')));
  }

  state.evalSummary = evalSummary;
  state.taxonomy = taxonomy;

  // Index taxonomy option labels
  state.facetLabels.clear();
  for (const facet of taxonomy.facets || []) {
    for (const opt of facet.options || []) {
      if (opt?.id && opt?.label) {
        state.facetLabels.set(opt.id, opt.label);
      }
    }
  }

  for (const key of ['objective','environment','capability']) {
    queryOptions[key]=taxonomy.facets.filter(f=>key==='capability'?f.area:f.id===key)
      .flatMap(f=>f.options.map(o=>o.id));
  }
  // Flagship IDs
  state.flagshipSet.clear();
  if (evalSummary?.flagship_ids && typeof evalSummary.flagship_ids === 'object') {
    for (const ids of Object.values(evalSummary.flagship_ids)) {
      if (Array.isArray(ids)) {
        for (const id of ids) state.flagshipSet.add(id);
      }
    }
  }

  state.matrixGroups = Array.isArray(evalSummary?.matrix_groups) ? evalSummary.matrix_groups : [];

  const evalByBm = evalSummary?.benchmarks || {};
  const enriched = [];
  let maxDate = '';

  for (const raw of rawBenchmarks) {
    if (!raw || !raw.id) continue;
    const ev = evalByBm[raw.id] || null;
    const release = resolveReleaseDate(raw);
    if (release.date > maxDate) maxDate = release.date;

    const task=taskRes.value?.[raw.id];
    const zhSum = zhLocales?.[raw.id]?.summary || '';
    const artifacts = raw.artifacts || {};
    const resources = {code:safeUrl(artifacts.code || artifacts.repo), data:safeUrl(artifacts.data || artifacts.dataset), board:safeUrl(artifacts.leaderboard)};
    const modelCount = Object.values(ev?.sota_by_model||{}).filter(e=>Number.isFinite(e.score)).length;
    const evaluators = Array.isArray(raw.facet_assignments?.evaluator) ? raw.facet_assignments.evaluator : [];
    const citationCount = typeof raw.citations?.count === 'number' ? raw.citations.count : null;

    const entries = Array.isArray(ev?.primary_track?.entries) ? ev.primary_track.entries : [];
    const testedCount = typeof ev?.entry_count === 'number' ? ev.entry_count : entries.length;
    const methodCount =
      typeof ev?.unique_methods === 'number'
        ? ev.unique_methods
        : testedCount;
    const { saturationPct, saturationTier } = resolveSaturation(ev);

    const isFlagship = state.flagshipSet.size > 0 ? state.flagshipSet.has(raw.id) : (raw.importance || 0) >= 5;

    // Build searchable text blob including models and methods
    const searchParts = [
      raw.id,
      raw.name,
      raw.area,
      raw.evolution_role,
      raw.summary, task?.zh, task?.en,
      zhSum,
      raw.scale,
      ...(raw.capabilities || []),
      ...(raw.environment || []),
      ...(raw.protocol || []),
      ...(ev?.primary_track?.entries || []).flatMap((e) => [e.method_name, e.model_display, e.model_id, e.model_family]),
      ...Object.values(ev?.sota_by_group || {}).flatMap((s) => [s?.method_name, s?.model_display, s?.model_id]),
    ];

    const record = {
      ...raw,
      area: safeArea(raw.area),
      zhSummary: zhSum, task,
      release,
      eval: ev,
      hasResults: Boolean(ev && (ev.has_results || entries.length > 0 || ev.best_recorded)),
      resources, modelCount,
      evaluators,
      citationCount,
      testedCount,
      methodCount,
      saturationPct,
      saturationTier,
      isFlagship,
      searchBlob: searchParts.filter(Boolean).join(' ').toLowerCase(),
      nameKeys: [raw.id,raw.name,...entries.flatMap(e=>[e.method_name,e.model_display,e.model_id])]
        .filter(Boolean).map(searchKey).join(' '),
    };

    enriched.push(record);
    state.byId.set(record.id, record);
  }

  // Sort default newest first
  enriched.sort((a, b) => b.release.date.localeCompare(a.release.date) || a.name.localeCompare(b.name));
  state.benchmarks = enriched;

  state.asOfDate = evalSummary?.generated_from_scan || (maxDate.length === 10 ? maxDate : '2026-11-17');

  buildDirectories();
  return true;
}

function showBanner(html) {
  const el = document.getElementById('status-banner');
  if (!el) return;
  el.innerHTML = html;
  el.hidden = false;
}

/* ==========================================================================
   i18n & Theme Management
   ========================================================================== */
function getInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'zh' || paramLang === 'en') return paramLang;
    const saved = localStorage.getItem('abr-lang');
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {
    // ignore
  }
  return 'en';
}

function setLang(lang, updateUrl = true) {
  state.lang = lang === 'zh' ? 'zh' : 'en';
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  document.title =
    state.lang === 'zh'
      ? 'Agent Benchmark Radar — 交互式评测浏览器'
      : 'Agent Benchmark Radar — Interactive Evaluation Explorer';
  try {
    localStorage.setItem('abr-lang', state.lang);
  } catch {
    // ignore
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === state.lang));
  });

  const readmeLink = document.getElementById('readme-link');
  if (readmeLink) {
    readmeLink.href = repoDocHref(state.lang === 'zh' ? 'README.zh-CN.md' : 'README.md');
  }

  applyStaticI18n();
  document.querySelectorAll('.phone-sheet .icon-btn').forEach(el=>el.setAttribute('aria-label',cn('关闭','Close')));
  if (updateUrl) syncUrlParams();

  if (state.benchmarks.length > 0) {
    renderAll();
    if (state.inspectorId) renderInspector(state.inspectorId);
    if (state.cellModalData) renderCellModal(state.cellModalData);
  }
}

function applyStaticI18n() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (typeof val === 'string') el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if (typeof val === 'string') el.setAttribute('placeholder', val);
  });
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.setAttribute('title', t('topbar.themeToggle'));
}

function toggleTheme() {
  const cur = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('abr-theme', next);
  } catch {
    // ignore
  }
}

const queryOptions = { domain: AREAS, saturation: SATURATION_TIERS, stage: STAGES, evaluator: EVALUATORS };
const quickOptions = ['code','data','board','hasScores','flagshipOnly'];
const facetKeys = ['objective','environment','capability','minModels','saturation','evaluator'];
queryOptions.minModels=['2+','5+','10+','20+'];
const defaults = { ...state.overview };

function readFilters(params) {
  const f = state.overview;
  for (const [key, values] of Object.entries(queryOptions)) {
    const value = params.get(key);
    f[key] = values.includes(value) ? value : defaults[key];
  }
  for (const key of quickOptions) f[key] = params.get(key) === '1';
  if(params.get('openCodeData')==='1') f.code=f.data=true;
  f.search = params.get('q') || '';
  document.getElementById('overview-search').value = f.search;
  showFilters(false);
}

// Only the active view's controls belong in the address. Inactive views keep
// their own searches in memory; domain is the one shared filter.
function pushView() {
  history.pushState(null, '', location.href);
}
function syncUrlParams() {
  const url = new URL(location.href);
  const params = url.searchParams;
  url.hash='';
  for(const k of [...Object.keys(queryOptions),...quickOptions,'sort','openCodeData','q','window','month','scope','weights','on','item','scores','shared','choose','benchmark','base','method']) params.delete(k);
  params.set('lang',state.lang);
  params.set('tab',state.activeTab);
  if(state.inspectorId) params.set('benchmark',state.inspectorId);
  if(state.overview.domain!=='all') params.set('domain',state.overview.domain);
  if(state.activeTab==='overview') {
    if(state.overview.sort!==defaults.sort) params.set('sort',state.overview.sort);
    for(const k of Object.keys(queryOptions)) if(state.overview[k]!==defaults[k]) params.set(k,state.overview[k]);
    for(const k of quickOptions) if(state.overview[k]) params.set(k,'1');
    if(state.overview.search) params.set('q',state.overview.search);
    if(state.latest.window!=='all') params.set('window',state.latest.window);
    if(state.latest.selectedMonth) params.set('month',state.latest.selectedMonth);
  } else if(state.activeTab==='matrix') {
    if(state.matrix.search) params.set('q',state.matrix.search);
    if(state.matrix.scope==='flagship') params.set('scope','flagship');
    if(state.matrix.weights==='open') params.set('weights','open');
  } else {
    const dir=currentDirectory();
    if(dir) {
      if (['list','choose','matrix'].includes(dir.view)) {
        if(dir.search) params.set('q',dir.search);
        if(dir.view!=='matrix' && dir.order) params.set('sort',dir.order);
        if(dir.open) params.set('weights','open');
      }
      if(scopeId) params.set('on',scopeId);
      if(['choose','compare','matrix'].includes(dir.view) && dir.control!==defaultControl(dir.view)) {
        params.set(state.activeTab==='models'?'method':'base',dir.control);
      }
      if(dir.view==='choose') params.set('choose','1');
      const ids = dir.view==='detail' ? [dir.detail] : ['choose','compare'].includes(dir.view) ? dir.ids : [];
      for(const id of ids) params.append('item',id);
      if(['detail','compare','matrix'].includes(dir.view)) {
        params.set('scores','1');
        if(dir.shared) params.set('shared','1');
        else if(dir.view==='compare') params.set('shared','0');
      }
    }
  }
  if(url.href!==location.href) history.replaceState(history.state,'',url);
}

function restoreView() {
  const p=new URLSearchParams(location.search);
  let tab=p.get('tab') || location.hash.slice(1) || 'overview';
  if(tab==='visualizer') tab='methods';
  if(tab==='latest') {
    tab='overview';
    if(!p.has('sort')) p.set('sort','date-desc');
    if(!p.has('window')) p.set('window','6m');
  }
  if(!['overview','models','methods','matrix'].includes(tab)) tab='overview';
  state.overview.domain=AREAS.includes(p.get('domain'))?p.get('domain'):'all';
  if(tab==='overview') {
    readFilters(p);
    state.overview.sort=OVERVIEW_SORT_OPTIONS.includes(p.get('sort')) ? p.get('sort') : defaults.sort;
    state.latest.window=['30d','90d','6m'].includes(p.get('window'))?p.get('window'):'all';
    state.latest.selectedMonth=/^\d{4}-\d{2}$/.test(p.get('month'))?p.get('month'):null;
  } else if(tab==='matrix') {
    state.matrix.search=p.get('q') || '';
    state.matrix.weights=p.get('weights')==='open'?'open':'all';
    state.matrix.scope=p.get('scope')==='flagship'?'flagship':'all';
  } else {
    const dir=directories[tab];
    scopeId=state.byId.has(p.get('on')) && activeDomain(p.get('on')) ? p.get('on') : '';
    const ids=[...new Set(p.getAll('item'))].filter(id=>dir.records.has(id));
    const scores=p.get('scores')==='1' && (ids.length || !p.has('item'));
    dir.search=p.get('q') || '';
    dir.order=DIRECTORY_SORTS.includes(p.get('sort')) ? p.get('sort') : '';
    dir.open=tab==='models' && p.get('weights')==='open';
    dir.view=scores ? (ids.length>1?'compare':ids.length?'detail':'matrix')
      : (p.get('choose')==='1'||ids.length?'choose':'list');
    dir.detail=dir.view==='detail' ? ids[0] : null;
    dir.ids=dir.view==='detail' ? [] : ids;
    dir.shared=dir.view==='compare' ? p.get('shared')!=='0' : dir.view==='matrix' && p.get('shared')==='1';
    const control=p.get(tab==='models'?'method':'base');
    dir.control=['choose','compare','matrix'].includes(dir.view) &&
      (control==='same' || control==='any' || dir.labels.has(control)) ? control : defaultControl(dir.view);
    dir.filtersOpen=false;
  }
  const id=p.get('benchmark');
  if(state.inspectorId) closeInspector(true,false);
  if(state.cellModalData) closeCellModal();
  setActiveTab(tab,false);
  if(state.byId.has(id)) openInspector(id,false);
}

/* ==========================================================================
   KPI Telemetry Strip & Tab Counters
   ========================================================================== */
function renderTelemetry() {
  const stamp = document.getElementById('scan-date');
  if (stamp) stamp.textContent = t('kpi.scanDate') + ' · ' + state.asOfDate;

  // Tab badge counts
  const setTabCount = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };
  setTabCount('tab-count-overview', state.benchmarks.length);
  setTabCount('tab-count-models', directories.models?.records.size || 0);
  setTabCount('tab-count-methods', directories.methods?.records.size || 0);
}

/* ==========================================================================
   TAB 1: Master Overview
   ========================================================================== */
function searchKey(value) {
  return value.toLowerCase().replace(/[\s._‐‑‒–—-]+/g,'');
}
function matchesTerm(text,term) {
  if(text.includes(term)) return true;
  const key=searchKey(term);
  return !!key && searchKey(text).includes(key);
}

function matchesOverviewFilters(bm, { ignoreSaturation = false, ignoreDomain = false, ignoreMonth = false } = {}) {
  const f = state.overview;
  const q = f.search.trim().toLowerCase();
  if (!inReleaseWindow(bm, getLatestWindow())) return false;
  if (!ignoreMonth && state.latest.selectedMonth && monthKeyFromDate(bm.release.date)!==state.latest.selectedMonth) return false;
  if (!ignoreDomain && f.domain !== 'all' && bm.area !== f.domain) return false;
  if (!ignoreSaturation && f.saturation !== 'all' && bm.saturationTier !== f.saturation) return false;
  if (f.stage !== 'all' && bm.evolution_role !== f.stage) return false;
  if (f.evaluator !== 'all' && !bm.evaluators.includes(f.evaluator)) return false;
  if (['code','data','board'].some(k=>f[k]&&!bm.resources[k])) return false;
  if (f.minModels!=='all' && bm.modelCount<parseInt(f.minModels,10)) return false;
  for(const key of ['environment','objective','capability']) {
    if(f[key]==='all') continue;
    const facet=key==='capability'?state.taxonomy.facets.find(facet=>facet.area===f.domain)?.id:key;
    if(!bm.facet_assignments?.[facet]?.includes(f[key])) return false;
  }
  if (f.hasScores && !bm.hasResults) return false;
  if (f.flagshipOnly && !bm.isFlagship) return false;
  if (q && !q.split(/\s+/).every(token => {
    const key=searchKey(token);
    return bm.searchBlob.includes(token) || (key && bm.nameKeys.includes(key));
  })) return false;
  return true;
}

const compactView = matchMedia('(max-width: 740px)');
function showFilters(open) {
  const filters = document.getElementById('overview-filters');
  const sheet = document.getElementById('filter-sheet');
  const trigger = document.getElementById('expand-filters');
  trigger.setAttribute('aria-expanded', String(open));
  filters.hidden = !open;
  if (!open) {
    if (sheet.open) sheet.close();
    const line=filters.querySelector('.results-line');
    if(line) document.querySelector('#panel-overview .control-surface').after(line);
    document.getElementById('filter-slot').append(filters);
  } else if (compactView.matches) {
    sheet.querySelector('h2').textContent = cn('筛选基准', 'Filter benchmarks');
    document.getElementById('reset-advanced').textContent = t('common.resetFilters');
    filters.prepend(document.querySelector('#panel-overview .results-line'));
    sheet.querySelector('footer').before(filters);
    sheet.showModal();
    filters.scrollTop = 0;
  }
}

// Both pickers support text search, including on a small screen.
function controlButton(dir,control) {
  const models=state.activeTab==='models';
  const same=models?cn('同一方法','Same method'):cn('同一底座','Same base');
  const any=models?cn('不限方法','Any method'):cn('不限底座','Any base');
  const field=models?cn('固定方法','Fix method'):cn('固定底座模型','Fix base model');
  const label=control==='same'?same:control==='any'?any:dir.labels.get(control);
  const btn=document.createElement('button');
  btn.id='setup-open';
  btn.type='button';
  btn.setAttribute('aria-haspopup','dialog');
  btn.setAttribute('aria-controls','scope-sheet');
  btn.setAttribute('aria-label',field+' · '+label);
  btn.title=field+' · '+label;
  btn.innerHTML=`<span>${escHtml(label)}</span>`;
  return btn;
}

function setupChoices(dir,models) {
  const grouped=[...dir.options].sort(([a,n],[b,m])=>m-n || dir.labels.get(a).localeCompare(dir.labels.get(b)));
  const data=[
    ['same',models?cn('每行使用相同方法','Same method per row'):cn('每行使用相同底座','Same base model per row')],
    ['any',models?cn('不限方法，取各模型最佳成绩','Any method · best per model'):cn('不限底座，取各方法最佳成绩','Any base · best per method')],
    ...grouped.map(([key,count])=>[key,dir.labels.get(key),count]),
  ];
  if (dir.labels.has(dir.control) && !dir.options.has(dir.control)) data.push([dir.control,dir.labels.get(dir.control),0]);
  return data.map(([value,text,count])=>({
    value,text,count,selected:dir.control===value,
    example:count===1 && !scopeId ? state.byId.get(dir.examples.get(value))?.name : '',
  }));
}

function bindPicker() {
  const sheet=document.getElementById('scope-sheet');
  const input=document.getElementById('scope-search');
  const choices=document.getElementById('scope-choices');
  let options=[], setup=false;
  function filterOptions() {
    const q=input.value.toLowerCase().trim();
    const matches=options.filter(o=>!q || matchesTerm([o.text,o.value,o.example].join(' ').toLowerCase(),q));
    if(q) matches.sort((a,b)=>Number(searchKey(b.text)===searchKey(q))-Number(searchKey(a.text)===searchKey(q)));
    choices.innerHTML=matches.map(o=>`<button type="button" data-scope-id="${escHtml(o.value)}" aria-pressed="${o.selected}">
      <span>${escHtml(o.text)}${o.count!=null?` <small>(${o.count})</small>`:''}${o.example?`<small class="setup-example">${escHtml(o.example)}</small>`:''}</span></button>`).join('')
      || `<p>${cn('没有匹配项','No matches')}</p>`;
    choices.scrollTop=0;
  }
  document.getElementById('directory').addEventListener('click',e=>{
    const button=e.target.closest('#scope-open,#setup-open');
    if(!button) return;
    const dir=currentDirectory();
    const models=state.activeTab==='models';
    setup=button.id==='setup-open';
    options=setup ? setupChoices(dir,models) : [...document.getElementById('index-benchmark').options];
    sheet.querySelector('h2').textContent=setup ? (models?cn('固定方法','Fix method'):cn('固定底座模型','Fix base model'))
      : (state.overview.domain==='all'?cn('选择基准','Choose a benchmark'):domainLabel(state.overview.domain,true)+cn('基准',' benchmarks'));
    input.value='';
    input.autofocus=!compactView.matches;
    input.placeholder=setup?(models?cn('搜索方法','Search methods'):cn('搜索底座模型','Search base models')):cn('搜索基准','Search benchmarks');
    input.setAttribute('aria-label',input.placeholder);
    document.getElementById('setup-hint').hidden=!setup;
    document.getElementById('setup-hint').textContent=cn('括号内为可对比的基准数','Counts show benchmarks with comparable scores.');
    filterOptions();
    sheet.showModal();
    if(!compactView.matches) input.focus();
  });
  input.addEventListener('input',filterOptions);
  choices.addEventListener('click',e=>{
    const button=e.target.closest('[data-scope-id]');
    if(!button) return;
    const dir=currentDirectory();
    if(setup) {
      dir.control=button.dataset.scopeId;
      dir.shared=dir.view==='compare';
    } else scopeId=button.dataset.scopeId;
    sheet.close();
    renderDirectory();
    document.getElementById(setup?'setup-open':'scope-open')?.focus({preventScroll:true});
  });
  sheet.addEventListener('close',()=>choices.replaceChildren());
}

function bindTouchControls() {
  bindPicker();
  new ResizeObserver(() => {
    const details=document.querySelectorAll('#overview-tbody .task-detail td');
    if(!details.length) return;
    const count=visibleColumnCount();
    if(count) details.forEach(td=>{if(td.colSpan!==count) td.colSpan=count});
  }).observe(document.getElementById('overview-table'));
  const sheet = document.getElementById('filter-sheet');
  sheet.addEventListener('close', () => {
    if (!sheet.open) showFilters(false);
  });
  document.getElementById('reset-advanced').addEventListener('click', () => {
    state.overview.domain='all';
    state.latest.window='all';
    state.latest.selectedMonth=null;
    resetAdvanced();
    renderOverviewTable();
  });
  document.getElementById('apply-filters').addEventListener('click', () => sheet.close());
  for (const dialog of document.querySelectorAll('.phone-sheet')) {
    dialog.addEventListener('click', e => {
      if (e.target === dialog && e.clientY < dialog.getBoundingClientRect().top) dialog.close();
    });
  }
  for(const input of document.querySelectorAll('input[type=search]')) {
    input.enterKeyHint = 'done';
    input.autocapitalize = 'off';
    input.setAttribute('autocorrect','off');
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.isComposing && compactView.matches) input.blur();
    });
  }
  compactView.addEventListener('change', () => {
    showFilters(false);
    document.getElementById('scope-sheet').close();
    if (!directories.models) return;
    renderActiveTab();
  });
}


function filterSelect(id, key, options) {
  const el = document.getElementById(id);
  el.setAttribute('aria-label', t('filters.' + key));
  el.innerHTML = Object.entries(options).map(([value, label]) =>
    `<option value="${value}">${escHtml(label)}</option>`).join('');
  el.value = state.overview[key];
}

function availableFacets() {
  const get = id => state.taxonomy.facets.find(f => f.id===id);
  const domain = state.taxonomy.facets.find(f => f.area===state.overview.domain);
  const labels = f => Object.fromEntries((f?.options||[]).map(o=>[o.id,o.label[state.lang]]));
  const opts = values => ({all:t('common.all'),...values});
  return [
    ...(domain ? [['capability',cn('具体能力','Capability'),opts(labels(domain))]] : []),
    ['environment',cn('任务环境','Environment'),opts(labels(get('environment')))],
    ['objective',cn('评测目标','Objective'),opts(labels(get('objective')))],
    ['evaluator',cn('评分方式','Grading'),opts(labels(get('evaluator')))],
    ['minModels',cn('有成绩的模型数','Models with scores'),opts({'2+':'2+', '5+':'5+', '10+':'10+', '20+':'20+'})],
    ['saturation',cn('最佳得分范围','Best score range'),opts({
      frontier:'< 50%',climbing:'50% – < 80%',saturated:'≥ 80%',unbounded:cn('无可比数值','Unscaled')})],
  ];
}

function resetAdvanced() {
  for (const k of [...facetKeys,'stage',...quickOptions]) state.overview[k]=defaults[k];
}

function renderAdvanced() {
  const f = state.overview;
  const facets=availableFacets();
  const active = [];
  const resourceLabels = {
    code:cn('代码','Code'),data:cn('数据集','Dataset'),board:cn('排行榜','Leaderboard'),
    hasScores:t('filters.hasScores'),flagshipOnly:t('filters.flagshipOnly')
  };
  document.getElementById('filter-toggles').innerHTML=['code','data','board'].map(k=>
    `<button type="button" class="pill-btn${f[k]?' is-active':''}" data-filter-toggle="${k}" aria-pressed="${f[k]}">${resourceLabels[k]}</button>`).join('');
  document.getElementById('resources-title').textContent=cn('包含资源','Resources');
  for(const k of quickOptions) if(f[k]) active.push([k,resourceLabels[k]]);
  if(f.stage!=='all') active.push(['stage',t('stages.'+f.stage)]);
  document.getElementById('facet-selects').innerHTML=facets.map(([key,label,options])=>{
    if(f[key]!=='all') active.push([key,key==='minModels'?options[f[key]]+cn(' 个模型',' models'):options[f[key]]]);
    return `<label>${label}<select class="sort-select" data-facet="${key}">${Object.entries(options).map(([value,name])=>
      `<option value="${escHtml(value)}"${f[key]===value?' selected':''}>${escHtml(name)}</option>`).join('')}</select></label>`;
  }).join('');
  if(compactView.matches) {
    if(f.domain!=='all') active.unshift(['domain',domainLabel(f.domain,true)]);
    if(state.latest.window!=='all') active.push(['window',document.querySelector('#window-select option:checked').textContent]);
  }
  const chips = document.getElementById('active-facets');
  chips.hidden=!active.length;
  chips.innerHTML=active.map(([key,label])=>`<button type="button" data-unset="${key}">${escHtml(label)} ×</button>`).join('');
  const extra = document.getElementById('expand-filters');
  extra.classList.toggle('has-options',active.length>0);
  const label=cn('筛选','Filters')+(active.length?` (${active.length})`:'');
  extra.querySelector('span').textContent=label;
  extra.setAttribute('aria-label',label);
}


function renderOverviewFilters() {
  const domainEl = document.getElementById('filter-domain');
  if (domainEl) {
    const domainPool = state.benchmarks.filter((bm) => matchesOverviewFilters(bm, { ignoreDomain: true }));
    const counts = {
      all: domainPool.length,
      ...Object.fromEntries(AREAS.map((a) => [a, domainPool.filter((b) => b.area === a).length])),
    };
    filterSelect('domain-select', 'domain', {
      all: state.lang === 'zh' ? '全部领域' : 'All domains',
      ...Object.fromEntries(AREAS.map(a => [a, domainLabel(a, true)])),
    });
    domainEl.innerHTML = ['all', ...AREAS]
      .map((d) => {
        const isActive = state.overview.domain === d;
        const active = isActive ? ' is-active' : '';
        const label = d === 'all' ? t('common.all') : domainLabel(d, true);
        return `<button type="button" class="pill-btn domain-${d}${active}" aria-pressed="${isActive}" data-filter-domain="${d}">${escHtml(label)} <span class="pill-count">${counts[d]}</span></button>`;
      })
      .join('');
  }

  renderAdvanced();

}

// The sort control stays outside the mobile filter sheet, including after resize.
function renderOverviewOrder() {
  const sortEl=document.getElementById('overview-sort');
  const key=state.overview.sort;
  document.getElementById('overview-search').placeholder=compactView.matches
    ? cn('搜索基准','Search') : t('overview.searchPlaceholder');
  if(sortEl.dataset.lang!==state.lang) {
    sortEl.dataset.lang=state.lang;
    document.getElementById('overview-search').setAttribute('aria-label',t('overview.searchPlaceholder'));
    document.getElementById('overview-search-clear').setAttribute('aria-label',cn('清除搜索','Clear search'));
    sortEl.setAttribute('aria-label',t('filters.sortBy'));
    sortEl.innerHTML=OVERVIEW_SORT_OPTIONS.map(k=>
      `<option value="${k}">${escHtml(t('sortOptions.'+k))}</option>`).join('');
  }
  sortEl.value=key;
  const [field,direction]=key.split('-');
  const label=t('sortOptions.'+key);
  const short={sat:'Score',date:'Date',name:'Name',tested:'Results',citations:'Citations'};
  document.getElementById('order-caption').textContent=compactView.matches && state.lang==='en'
    ? short[field]+(direction==='asc'?' ↑':' ↓') : label;
  sortEl.title=t('filters.sortBy')+' · '+label;
}

function getFilteredOverview() {
  const sortKey = state.overview.sort;
  const list = state.benchmarks.filter((bm) => matchesOverviewFilters(bm));

  const tieBreak = (a, b) => b.release.date.localeCompare(a.release.date) || a.name.localeCompare(b.name);
  const cmpNullable = (av, bv, dir, a, b) => {
    const aNull = av === null || av === undefined || !Number.isFinite(av);
    const bNull = bv === null || bv === undefined || !Number.isFinite(bv);
    if (aNull && bNull) return tieBreak(a, b);
    if (aNull) return 1;
    if (bNull) return -1;
    if (av === bv) return tieBreak(a, b);
    return dir * (av - bv);
  };

  return [...list].sort((a, b) => {
    if (sortKey === 'name-asc') return a.name.localeCompare(b.name);
    if (sortKey === 'name-desc') return b.name.localeCompare(a.name);
    if (sortKey === 'sat-asc') {
      return cmpNullable(a.saturationPct, b.saturationPct, 1, a, b);
    }
    if (sortKey === 'sat-desc') {
      return cmpNullable(a.saturationPct, b.saturationPct, -1, a, b);
    }
    if (sortKey === 'date-desc') {
      return b.release.date.localeCompare(a.release.date) || a.name.localeCompare(b.name);
    }
    if (sortKey === 'date-asc') {
      return a.release.date.localeCompare(b.release.date) || a.name.localeCompare(b.name);
    }
    if (sortKey === 'tested-desc') {
      return cmpNullable(a.testedCount > 0 ? a.testedCount : null, b.testedCount > 0 ? b.testedCount : null, -1, a, b);
    }
    if (sortKey === 'tested-asc') {
      return cmpNullable(a.testedCount > 0 ? a.testedCount : null, b.testedCount > 0 ? b.testedCount : null, 1, a, b);
    }
    if (sortKey === 'citations-desc') {
      return cmpNullable(a.citationCount, b.citationCount, -1, a, b);
    }
    if (sortKey === 'citations-asc') {
      return cmpNullable(a.citationCount, b.citationCount, 1, a, b);
    }
    return tieBreak(a, b);
  });
}

function renderOverviewTable() {
  const f=state.overview;
  if (f.capability!=='all' && !state.taxonomy.facets.some(d=>d.area===f.domain && d.options.some(o=>o.id===f.capability))) f.capability='all';
  renderTimeline();
  syncUrlParams();
  const guide = document.getElementById('score-guide');
  guide.title = t('table.scoreGuide');
  guide.setAttribute('aria-label', guide.title);
  renderOverviewOrder();

  renderOverviewFilters();
  const rows = getFilteredOverview();
  const total = formatNum(rows.length);
  document.getElementById('apply-filters').textContent = cn(`查看 ${total} 项结果`, `Show ${total} ${rows.length === 1 ? 'result' : 'results'}`);

  const countEl = document.getElementById('overview-count');
  if (countEl) {
    countEl.textContent = t('common.showingOf', rows.length, state.benchmarks.length);
    countEl.hidden = rows.length === state.benchmarks.length;
  }

  const hasAnyFilter = state.latest.window!=='all' || !!state.latest.selectedMonth ||
    Boolean(state.overview.search.trim()) ||
    state.overview.domain !== 'all' ||
    [...facetKeys,'stage'].some(k=>f[k]!=='all') || quickOptions.some(k=>f[k]);

  const resetBtn = document.getElementById('overview-reset');
  if (resetBtn) resetBtn.hidden = !hasAnyFilter;

  const clearBtn = document.getElementById('overview-search-clear');
  if (clearBtn) clearBtn.hidden = !state.overview.search;

  // Update sort indicators
  document.querySelectorAll('#overview-table .sort-btn').forEach((btn) => {
    const key = btn.dataset.sort;
    const ind = btn.querySelector('.sort-ind');
    if (!ind) return;
    const cur = state.overview.sort;
    const field = key === 'saturation' ? 'sat' : key;
    const active = cur.startsWith(field + '-');
    const asc = cur.endsWith('-asc');
    ind.textContent = active ? (asc ? '↑' : '↓') : '↕';
    const th = btn.closest('th');
    if (active) th.setAttribute('aria-sort', asc ? 'ascending' : 'descending');
    else th.removeAttribute('aria-sort');
  });

  const tbody = document.getElementById('overview-tbody');
  const emptyEl = document.getElementById('overview-empty');
  if (!tbody || !emptyEl) return;

  if (rows.length === 0) {
    tbody.innerHTML = '';
    emptyEl.innerHTML = `<strong>${escHtml(t('overview.emptyTitle'))}</strong>${escHtml(t('overview.emptyBody'))}`;
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  tbody.innerHTML = benchmarkRows(rows);
}

function taskText(bm) {
  return bm.task?.[state.lang] || (state.lang==='zh' && bm.zhSummary) || bm.summary || '';
}

function moreButton(bm) {
  return `<button type="button" class="task-more" data-more="${escHtml(bm.id)}" aria-expanded="false" aria-label="${escHtml(cn('展开任务','More about')+' · '+bm.name)}">${cn('更多','More')}</button>`;
}

function visibleColumnCount() {
  return [...document.querySelectorAll('#overview-table thead th')].filter(el=>el.offsetWidth).length;
}

function toggleTask(button) {
  const row=button.closest('tr');
  const bm=state.byId.get(button.dataset.more);
  const opening=button.getAttribute('aria-expanded')!=='true';
  for (const control of row.querySelectorAll('.task-more')) {
    control.setAttribute('aria-expanded',String(opening));
    control.textContent=opening?cn('收起','Less'):cn('更多','More');
    control.setAttribute('aria-label',(opening?cn('收起','Collapse'):cn('展开任务','More about'))+' · '+bm.name);
  }
  if (!opening) {
    row.nextElementSibling?.remove();
    return;
  }
  const track=bm.eval?.primary_track;
  const metric=track?.label?.[state.lang] || track?.metric_label;
  const grading=bm.evaluators.map(k=>state.facetLabels.get(k)?.[state.lang] || k).join(' · ');
  const domainFacet=state.taxonomy.facets.find(f=>f.area===bm.area);
  const skill=domainFacet?.options.filter(o=>bm.facet_assignments?.[domainFacet.id]?.includes(o.id)).map(o=>o.label[state.lang]).join(' · ');
  const details=document.createElement('tr');
  details.className='task-detail';
  details.innerHTML=`<td colspan="${visibleColumnCount()}">
      <div class="expanded-task">
        <p class="compact-task">${escHtml(taskText(bm))}</p>
        ${skill?`<p><strong>${cn('具体能力','Skills')}</strong> ${escHtml(skill)}</p>`:''}
        ${metric?`<p><strong>${cn('主指标','Metric')}</strong> ${escHtml(metric)} ${track.direction==='lower'?'↓':'↑'}</p>`:''}
        ${grading?`<p><strong>${cn('评分方式','Grading')}</strong> ${escHtml(grading)}</p>`:''}
        <button type="button" data-open-inspector="${escHtml(bm.id)}">${cn('成绩与来源','Results and sources')} →</button>
      </div>
    </td>`;
  row.after(details);
}

function benchmarkRows(rows) {
  return rows.map((bm) => {
      const sum = taskText(bm);
      const links = extractArtifacts(bm).filter(a => ['paper','repo','code','data','leaderboard'].includes(a.kind)).slice(0,2)
        .map(a => `<a data-stop-row="true" href="${escHtml(a.url)}" target="_blank" rel="noopener noreferrer">${escHtml(t('artifacts.' + a.kind))}</a>`).join(' ');
      const dateDisplay = bm.release.date + (bm.release.isLegacy ? '†' : '');
      const testedTitle = bm.testedCount
        ? `${t('common.entriesCount', bm.testedCount)} · ${t('common.methodsCount', bm.methodCount)}`
        : '';

      return `
        <tr class="is-clickable" data-open-inspector="${escHtml(bm.id)}">
          <td class="col-name sticky-col">
            <div class="bm-cell-title">
              <div>
                <button type="button" class="bm-name-btn" data-open-inspector="${escHtml(bm.id)}">${breakableName(bm.name)}</button>
                <div class="bm-sub-meta">
                  <span class="domain-tag"><i class="domain-dot ${bm.area}" aria-hidden="true"></i>${escHtml(domainLabel(bm.area, true))}</span><span class="compact-date">· ${escHtml(dateDisplay)}</span>${moreButton(bm)}
                </div>
              </div>
            </div>
          </td>
          <td class="col-summary">
            <div class="summary-text"><span>${escHtml(sum)}</span>${moreButton(bm)}</div>
          </td>
          <td class="col-date">
            <span class="num-cell">${escHtml(dateDisplay)}</span>
          </td>
          <td class="col-methods">
            <span class="num-cell${bm.testedCount ? '' : ' num-muted'}"${testedTitle ? ` title="${escHtml(testedTitle)}"` : ''}>${bm.testedCount ? escHtml(formatNum(bm.testedCount)) : '—'}</span>
          </td>
          <td class="col-score">
            <div class="sat-inline">
            <span class="num-cell">${Number.isFinite(bm.saturationPct) ? escHtml(formatSaturationPct(bm.saturationPct)) : '—'}</span></div>
          </td>
          <td class="col-links">${links || '—'}</td>
        </tr>
      `;
    })
    .join('');
}

/* ==========================================================================
   TAB 2: Model x Benchmark SOTA Matrix + Model Coverage Leaderboard
   ========================================================================== */
// The first column stays visible. Fit full score columns, including three-way
// comparisons on phones, and make off-screen columns reachable without a swipe.
let releaseColumns;
function fitColumns(table,compare=false) {
  releaseColumns?.();
  const scroller=table.parentElement;
  const corner=table.tHead.rows[0]?.cells[0];
  const count=table.tHead.rows[0]?.cells.length-1;
  if(!corner || !count) return;
  const nav=document.createElement('span');
  nav.className='column-pager';
  nav.innerHTML=`<button type="button" aria-label="${cn('上一列','Previous column')}">‹</button>
    <span aria-live="polite" aria-atomic="true"></span>
    <button type="button" aria-label="${cn('下一列','Next column')}">›</button>`;
  corner.append(nav);
  const [prev,range,next]=nav.children;
  let step=0,visible=0;
  function update() {
    if(!step || nav.hidden) return;
    const first=Math.max(0,Math.min(count-visible,Math.round(scroller.scrollLeft/step)));
    const label=(visible===1?first+1:`${first+1}–${first+visible}`)+'/'+count;
    if(range.textContent!==label) range.textContent=label;
    prev.setAttribute('aria-disabled',String(first===0));
    next.setAttribute('aria-disabled',String(first+visible===count));
  }
  function move(offset) {
    const index=Math.round(scroller.scrollLeft/step)+offset;
    scroller.scrollTo({left:index*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  prev.onclick=()=>move(-1);
  next.onclick=()=>move(1);
  function layout() {
    const width=scroller.clientWidth;
    if(!width) return;
    const phone=compactView.matches;
    const compactThree=phone && compare && count===3;
    const single=count===1;
    const small=(count<=3 && compare) || single;
    const group=table.id==='matrix-table';
    const phoneRatio=compactThree ? 0.345 : single ? 0.51 : 0.37;
    const label=phone ? Math.min(192, Math.round(width*phoneRatio))
      : small ? Math.round(width*(count===3 ? 0.39 : 0.48))
      : Math.min(group?190:232,Math.round(width*0.26));
    const minWidth=phone ? (width<350?78:98) : group?108:127;
    visible=small ? count : Math.min(count,Math.max(1,Math.floor((width-label)/minWidth)));
    const start=step?Math.round(scroller.scrollLeft/step):0;
    step=(width-label)/visible;
    nav.hidden=count===visible;
    scroller.classList.toggle('paged',!nav.hidden);
    table.classList.toggle('compact-three',compactThree);
    scroller.style.setProperty('--label-width',label+'px');
    table.style.width=(label+step*count)+'px';
    scroller.scrollLeft=start*step;
    update();
  }
  const observer=new ResizeObserver(layout);
  observer.observe(scroller);
  scroller.addEventListener('scroll',update,{passive:true});
  releaseColumns=()=>{
    observer.disconnect();
    scroller.removeEventListener('scroll',update);
    releaseColumns=null;
  };
  layout();
}

function renderMatrixView() {
  document.getElementById('matrix-search').value=state.matrix.search;
  document.getElementById('matrix-search').placeholder=cn('搜索基准','Search benchmarks');
  document.getElementById('matrix-search').setAttribute('aria-label',cn('搜索基准','Search benchmarks'));
  renderViewSwitch(directories.models,true);
  document.getElementById('matrix-filters').hidden=compactView.matches && !state.matrix.filtersOpen;
  syncUrlParams();
  // Domain pills
  const domainEl = document.getElementById('matrix-domain-pills');
  if (domainEl) {
    domainEl.innerHTML = ['all', ...AREAS]
      .map((d) => {
        const active = state.overview.domain === d ? ' is-active' : '';
        const label = d === 'all' ? t('common.all') : domainLabel(d, true);
        return `<button type="button" class="pill-btn domain-${d}${active}" data-matrix-domain="${d}" aria-pressed="${!!active}">${escHtml(label)}</button>`;
      })
      .join('');
  }

  // Segmented controls sync
  document.querySelectorAll('#matrix-scope-seg .seg-btn').forEach((btn) => {
    const active=btn.dataset.scope===state.matrix.scope;
    btn.classList.toggle('is-active',active);
    btn.setAttribute('aria-pressed',String(active));
  });
  document.querySelectorAll('#matrix-weights-seg .seg-btn').forEach((btn) => {
    const active=btn.dataset.weights===state.matrix.weights;
    btn.classList.toggle('is-active',active);
    btn.setAttribute('aria-pressed',String(active));
  });

  // Visible columns (matrix_groups)
  const groups = state.matrixGroups.filter((g) => (state.matrix.weights === 'open' ? Boolean(g.open_weights) : true));

  // Candidate rows
  const q = state.matrix.search.trim().toLowerCase();
  const exact = q && state.benchmarks.find(b=>[b.id,b.name.toLowerCase()].includes(q));
  const rows = state.benchmarks.filter((bm) => {
    if (state.overview.domain !== 'all' && bm.area !== state.overview.domain) return false;
    const sota = bm.eval?.sota_by_group || {};
    const hasAnyCol = groups.some((g) => sota[g.id] && typeof sota[g.id].score === 'number');
    if (!hasAnyCol) return false;
    if (state.matrix.scope === 'flagship' && !bm.isFlagship) return false;
    if (exact && bm !== exact) return false;
    if (q && !matchesTerm(bm.name.toLowerCase(),q) && !matchesTerm(bm.id,q)) return false;
    return true;
  });

  // Omit empty groups so a narrow screen starts with actual results.
  const cols = groups.filter(g => rows.some(b => Number.isFinite(b.eval?.sota_by_group?.[g.id]?.score)));
  // Sort matrix rows by domain then number of populated columns desc then importance desc
  const areaOrder = Object.fromEntries(AREAS.map((a, idx) => [a, idx]));
  rows.sort((a, b) => {
    const ao = areaOrder[a.area] ?? 9;
    const bo = areaOrder[b.area] ?? 9;
    if (ao !== bo) return ao - bo;
    const ac = cols.filter((g) => a.eval?.sota_by_group?.[g.id]).length;
    const bc = cols.filter((g) => b.eval?.sota_by_group?.[g.id]).length;
    if (bc !== ac) return bc - ac;
    return (b.importance || 0) - (a.importance || 0) || a.name.localeCompare(b.name);
  });

  const thead = document.getElementById('matrix-thead');
  const tbody = document.getElementById('matrix-tbody');
  const emptyEl = document.getElementById('matrix-empty');
  const summaryEl = document.getElementById('matrix-summary-text');

  if (!thead || !tbody || !emptyEl) return;

  const groupTable=thead.closest('table');
  groupTable.hidden=!rows.length;
  groupTable.parentElement.scrollLeft=0;
  releaseColumns?.();
  // Count per column coverage across visible rows
  let totalFilled = 0;
  thead.closest('table').style.setProperty('--groups', Math.max(1, cols.length));
  const colCounts = cols.map((g) => {
    let c = 0;
    for (const bm of rows) {
      if (bm.eval?.sota_by_group?.[g.id] && typeof bm.eval.sota_by_group[g.id].score === 'number') {
        c += 1;
        totalFilled += 1;
      }
    }
    return c;
  });

  if (summaryEl) {
    summaryEl.textContent = t('matrix.summary', rows.length, cols.length, totalFilled);
  }

  thead.innerHTML = `
    <tr>
      <th class="sticky-col">${escHtml(t('table.benchmark'))}</th>
      ${cols
        .map(
          (g, idx) => `
          <th>
            <span class="matrix-col-label">${escHtml(g.label)}</span>
            <span class="matrix-col-sub" title="${escHtml(g.family || '')}">

              ${g.open_weights ? `<span class="open-badge">${escHtml(t('common.openWeights'))}</span>` : ''}
              <span>${colCounts[idx]} ${state.lang === "zh" ? "项" : "rows"}</span>
            </span>
          </th>
        `
        )
        .join('')}
    </tr>
  `;

  if (rows.length === 0 || cols.length === 0) {
    tbody.innerHTML = '';
    emptyEl.innerHTML = `<strong>${escHtml(t('matrix.emptyTitle'))}</strong>${escHtml(t('matrix.emptyBody'))}`;
    emptyEl.hidden = false;
  } else {
    emptyEl.hidden = true;
    tbody.innerHTML = rows
      .map((bm) => {
        const track = bm.eval?.primary_track;
        const unit = track?.unit || '%';
        const direction = track?.direction || 'higher';
        const sota = bm.eval?.sota_by_group || {};

        const scores=cols.map(g=>sota[g.id]?.score).filter(Number.isFinite);
        const heat=rowHeat(scores,direction==='lower');
        const dirTag = direction === 'lower' ? ' ↓' : ' ↑';
        const metricHint = track?.metric_label ? `${track.metric_label}${dirTag}` : unit;

        const cellsHtml = cols
          .map((g) => {
            const cell = sota[g.id];
            if (!cell || typeof cell.score !== 'number') {
              return `<td class="heat-empty">—</td>`;
            }
            const hCls=heat.shade(cell.score);
            const isBest=hCls && cell.score===heat.best ? ' is-row-best' : '';
            const methodShort = cell.method_name || cell.model_display || '';
            return `
              <td>
                <button
                  type="button"
                  class="heat-cell-btn ${hCls}${isBest}"
                  data-cell-bm="${escHtml(bm.id)}"
                  data-cell-group="${escHtml(g.id)}"
                  title="${escHtml(bm.name)} · ${escHtml(g.label)}: ${escHtml(formatScore(cell.score, unit))} (${escHtml(methodShort)})"
                >
                  <span class="heat-score">${escHtml(formatScore(cell.score, unit==='score'?'':unit))}</span>
                  <span class="heat-method">${escHtml(methodShort)}</span>
                </button>
              </td>
            `;
          })
          .join('');

        return `
          <tr>
            <td class="sticky-col">
              <div class="matrix-row-bm">
                <span class="domain-dot ${bm.area}"></span>
                <div>
                  <button type="button" class="bm-name-btn" data-open-inspector="${escHtml(bm.id)}">${breakableName(bm.name)}</button>
                  <div class="matrix-row-meta">${escHtml(metricHint)}</div>
                </div>
              </div>
            </td>
            ${cellsHtml}
          </tr>
        `;
      })
      .join('');
    fitColumns(groupTable);
  }
}

// The two indexes use the same benchmark keys. Keep coverage separate from
// primary scores: some models were only evaluated on secondary tracks.
const directories = {};
const cn = (zh, en) => state.lang === 'zh' ? zh : en;
function buildDirectories() {
  for (const tab of ['models','methods']) {
    const models = tab === 'models';
    const records = new Map();
    for (const item of state.evalSummary?.[tab] || []) {
      const results = new Map();
      for (const entry of item.benchmarks) {
        const id = models ? entry : entry.benchmark_id;
        const bm = state.byId.get(id);
        if (!bm) continue;
        results.set(id, models ? bm.eval?.sota_by_model?.[item.id] ?? null : entry);
      }
      const name = item.display || item.name || item.id;
      records.set(item.id, {id:item.id, name, family:item.family, open:item.open_weights, results,
        search:[name,item.id,item.family].join(' ').toLowerCase()});
    }
    directories[tab] = { records, search:'', order:'', ids:[], view:'list', shared:false, open:false, control:'same', filtersOpen:false };
  }
  buildComparisons(state.benchmarks,directories);
}
const currentDirectory = () => directories[state.activeTab];
let scopeId = '';
function activeDomain(id) {
  return state.overview.domain === 'all' || state.byId.get(id)?.area === state.overview.domain;
}
function directoryLink(item) {
  return `<button type="button" class="index-name" data-results="${escHtml(item.id)}">${escHtml(item.name)}</button>`;
}
function breakableName(value) {
  return escHtml(value).replace(/([a-z0-9])([A-Z])/g,'$1<wbr>$2');
}
function benchmarkLink(id) {
  return `<button type="button" class="index-name" data-open-inspector="${escHtml(id)}">${breakableName(state.byId.get(id).name)}</button>`;
}
function scoreContext(entry) {
  return state.activeTab === 'models' ? entry?.method_name : entry?.model_display;
}
function resultCell(item,id,entry=item.results.get(id),showContext=true) {
  if (!Number.isFinite(entry?.score)) return '—';
  const track = state.byId.get(id).eval?.primary_track;
  const unit=entry.unit || track?.unit || '';
  const score = escHtml(formatScore(entry.score,['score','0-1','0–1','0-100','0–100'].includes(unit)?'':unit));
  const source = safeUrl(entry.source);
  const context = showContext ? scoreContext(entry) : '';
  return `${source ? `<a href="${escHtml(source)}" target="_blank" rel="noopener noreferrer">${score} ↗</a>` : score}
    ${context ? `<small>${escHtml(context)}</small>` : ''}`;
}
function inScope(id) { return activeDomain(id) && (!scopeId || id === scopeId); }
// Without a manual selection, take the six most widely scored items in the
// current scope. Choosing columns freezes them across domain changes.
function suggestedColumns(dir,records) {
  const q=dir.search.trim().toLowerCase().split(/\s+/);
  const counts=[];
  for(const m of records) {
    if(dir.open && !m.open || !q.every(token=>matchesTerm(m.search,token))) continue;
    let n=0;
    for(const [id,entry] of m.results) if(inScope(id) && Number.isFinite(entry?.score)) n++;
    if(n) {
      const score=m.results.get(scopeId)?.score;
      const lower=state.byId.get(scopeId)?.eval?.primary_track?.direction==='lower';
      counts.push([m,scopeId?(lower?-score:score):n]);
    }
  }
  return counts.sort((a,b)=>b[1]-a[1] || a[0].name.localeCompare(b[0].name)).slice(0,6).map(([m])=>m);
}

function scoredIds(item) {
  return [...item.results.keys()].filter(id=>inScope(id) && Number.isFinite(item.results.get(id)?.score));
}

function sharedIds(items) {
  if(!items.length) return [];
  return scoredIds(items[0]).filter(id=>items.every(m=>Number.isFinite(m.results.get(id)?.score)));
}

// Differences are in the native metric. Favor smaller values for error rates and costs.
function matrixCells(items,id,entries,matched,pair) {
  const track=state.byId.get(id).eval?.primary_track;
  const values=items.map(m=>entries.get(m.id)?.score);
  const scores=values.filter(Number.isFinite);
  const lower=track?.direction==='lower';
  const heat=rowHeat(scores,lower);
  return items.map((m,i)=>{
    const s=values[i];
    if(!Number.isFinite(s)) return '<td class="no-result">—</td>';
    const shade=heat.shade(s);
    const color=!shade || (!matched && currentDirectory().view==='compare')?'':` style="--shade:var(--${shade}-bg)"`;
    let delta='';
    if(pair && matched && shade && s===heat.best) {
      const difference=formatScoreValue(heat.gap);
      const suffix=track?.unit==='%' ? ' pp' : '';
      const title=suffix?cn('分差（百分点）','Difference in percentage points'):cn('分差','Score difference');
      if(difference!=='0') delta=`<small class="score-delta" title="${title}">${lower?'−':'+'}${difference}${suffix}</small>`;
    }
    const best=matched && shade && s===heat.best;
    return `<td><div class="matrix-value${best?' row-winner':''}"${color}>${resultCell(m,id,entries.get(m.id),!matched)}${delta}</div></td>`;
  }).join('');
}

function defaultControl(view) { return view==='matrix'?'any':'same'; }

// Keep all model views reachable from the same navigation, including group results.
function renderViewSwitch(dir,models) {
  const groups=state.activeTab==='matrix';
  const view=document.getElementById(groups?'group-views':'directory-views');
  const compare=['choose','compare'].includes(dir.view);
  const tab=(action,label,active)=>`<button type="button" data-index-action="${action}" aria-pressed="${!groups && active}">${label}</button>`;
  const filters=cn('筛选','Filters');
  const domain=state.overview.domain!=='all' && domainLabel(state.overview.domain,true);
  const applied=(groups ? [
    domain, state.matrix.scope==='flagship' && t('matrix.flagship'),
    state.matrix.weights==='open' && cn('开放权重','Open weights')
  ] : [
    scopeId && state.byId.get(scopeId)?.name,domain,
    dir.open && ['list','choose','matrix'].includes(dir.view) && cn('开放权重','Open weights'),
  ]).filter(Boolean);
  const expanded=groups?state.matrix.filtersOpen:dir.filtersOpen;
  const caption=applied.length && !expanded ? applied[0]+(applied.length>1?' +'+(applied.length-1):'') : filters;
  const badge=dir.ids.length && (!compare || groups) ? ' ('+dir.ids.length+')' : '';
  view.innerHTML=[
    tab('list',cn('列表','List'),dir.view==='list'||dir.view==='detail'),
    tab('compare',cn('对比','Compare')+badge,compare),
    tab('matrix',cn('矩阵','Matrix'),dir.view==='matrix'),
    models?`<button type="button" ${groups?'':'id="group-switch"'} aria-pressed="${groups}">${cn('模型组','Groups')}</button>`:'',
    compactView.matches?`<button type="button" id="${groups?'group':'directory'}-filters" aria-controls="${groups?'matrix-filters':'index-controls'}" aria-expanded="${!!expanded}" aria-label="${escHtml([filters,...applied].join(' · '))}" class="view-filter${applied.length?' has-options':''}">
      ${document.querySelector('#expand-filters svg').outerHTML}<span>${escHtml(caption)}</span></button>`:'',
  ].join('');
}

function leaveGroups(action) {
  const dir=directories.models;
  if(scopeId && !activeDomain(scopeId)) scopeId='';
  dir.filtersOpen=false;
  dir.open=state.matrix.weights==='open';
  if(action==='compare' && dir.view==='matrix' && dir.control==='any') dir.control='same';
  dir.view=action==='compare'?(dir.ids.length>=2?'compare':'choose'):action;
  if(dir.view==='matrix' && !dir.labels.has(dir.control)) dir.control='any';
  if(dir.view==='choose' && !dir.ids.length) dir.control='same';
  dir.shared=dir.view==='compare';
  setActiveTab('models');
  document.querySelector('#directory-views [aria-pressed=true]')?.focus({preventScroll:true});
}

function renderScores(results,dir,selected,empty,control,projection) {
  const auto=dir.view==='matrix';
  const compare=dir.view==='compare';
  const detail=dir.view==='detail';
  const models=state.activeTab==='models';
  const matched=control!=='any';
  const fixed=matched && control!=='same';
  const setupName=models?cn('方法','Method'):cn('底座模型','Base model');
  const add=models?cn('添加模型','Add model'):cn('添加方法','Add method');
  const anySetup=models?cn('不限方法','Any method'):cn('不限底座','Any base model');
  const rows=matched ? projection.rows :
    [...new Set(selected.flatMap(item=>[...item.results.keys()]))].filter(inScope).map(id=>{
      const entries=new Map();
      for(const item of selected) {
        const entry=item.results.get(id);
        if(Number.isFinite(entry?.score)) entries.set(item.id,entry);
      }
      return {id,entries,filled:entries.size};
    });
  const pool=auto?rows.filter(row=>row.filled):rows;
  const common=pool.filter(row=>row.filled>=(auto?2:selected.length));
  const commonCount=new Set(common.map(row=>row.id)).size;
  const showCommon=dir.shared && selected.length>1;
  const shown=(showCommon?common:pool).sort((a,b)=>b.filled-a.filled ||
    state.byId.get(a.id).name.localeCompare(state.byId.get(b.id).name) ||
    (a.label||'').localeCompare(b.label||''));
  const pair=compare && selected.length===2;
  const mode=auto ? cn('至少两列','2+ scores') : cn('共同基准','Shared');
  const title=auto ? (scopeId?cn(`得分前 ${selected.length}`,`Top ${selected.length} by score`):cn(`覆盖前 ${selected.length}`,`Top ${selected.length} by coverage`))
    : detail ? escHtml(selected[0]?.name||'') : '';
  const headers=selected.map(m=>{
    const name=escHtml(m.name);
    const remove=compare ? `<button type="button" class="remove-column" data-select-item="${escHtml(m.id)}" aria-label="${cn('移除 ','Remove ')}${name}">×</button>`:'';
    return `<th scope="col"><div class="score-heading"><span>${name}</span>${remove}</div></th>`;
  }).join('');
  const body=shown.map(({id,label,entries},index)=>{
    const track=state.byId.get(id).eval?.primary_track;
    const metric=escHtml(track?.metric_label || '');
    const setup=label && !fixed ? `<small class="row-setup">${escHtml(label)}</small>`:'';
    const continuation=setup && shown[index-1]?.id===id;
    return `<tr${continuation?' class="continued"':''}><td><div class="score-identity">${benchmarkLink(id)}${setup}<small class="score-metric">${metric} ${track?.direction==='lower'?'↓':track?.direction==='higher'?'↑':''}</small></div></td>
      ${matrixCells(selected,id,entries,matched,pair)}</tr>`;
  }).join('');
  const mixed=models?cn('各列方法可能不同','Methods may differ'):cn('各列底座可能不同','Base models may differ');
  const hint=detail?'':matched ? (fixed?'':cn('每行固定','Each row uses the same ')+setupName.toLowerCase())
    : cn('各列取最佳成绩，','Best per column · ')+mixed;
  const fallback=!matched ? empty : models
    ? cn('没有在同一基准上使用相同方法的成绩。','No scores share a benchmark and method.')
    : cn('没有在同一基准上使用相同底座的成绩。','No scores share a benchmark and base model.');
  const noRows=`<div class="empty-state">${!pool.length && scopeId || !selected.length ? empty : fallback}
    ${matched && selected.length?`<button type="button" data-index-action="any">${anySetup} →</button>`:''}</div>`;
  const notes=[
    auto && matched ? hint : '',
    shown.some(row=>row.filled<selected.length) ? cn('— 表示无记录','— No record') : '',
    showCommon && compare && shown.length>commonCount ? cn(`${commonCount} 个基准，${shown.length} 组对比`,`${commonCount} benchmarks · ${shown.length} comparisons`) : '',
    cn('点击分数查看来源','Select a score for its source'),
    pair && matched && shown.some(row=>state.byId.get(row.id).eval.primary_track.unit==='%') ? cn('pp 表示百分点','pp = percentage points') : '',
  ].filter(Boolean).join(' · ');
  results.innerHTML=`<div class="index-meta comparison-tools">
    ${title?`<strong>${title}</strong>`:''}
    ${selected.length>1?`<label><input type="checkbox" id="index-common" ${showCommon?'checked':''}> ${mode} (${commonCount})</label>`:''}
    ${auto?'':`<button type="button" data-index-action="add" aria-label="${add}">＋ ${compactView.matches?cn('添加','Add'):add}</button>`}
    ${compare?`<button type="button" data-index-action="clear">${cn('清空','Clear')}</button>`:''}
  </div>
  ${selected.length?`<div class="index-scroll score-scroll"><table class="scores-grid${compare?' comparing':''}${detail?' single':''}"><thead><tr>
      <th scope="col"><div class="score-identity"><span>${t('table.benchmark')}</span>${matched&&!fixed?`<small class="setup-title">${setupName}</small>`:''}</div></th>${headers}</tr></thead>
      <tbody>${body}</tbody></table></div>`:''}
  ${shown.length?`<p class="index-note">${notes}</p>`:noRows}`;
  if(selected.length) fitColumns(results.querySelector('.scores-grid'),compare);
  if(compare) results.querySelector('.comparison-tools').prepend(controlButton(dir,control));
  if(!matched && (auto || compare) && shown.length) {
    results.querySelector('.comparison-tools').insertAdjacentHTML('afterend',`<p class="index-note">${hint}</p>`);
  }
}

function renderDirectory() {
  releaseColumns?.();
  const tab = state.activeTab;
  const dir = currentDirectory();
  dir.lastScope = scopeId;
  const models = tab === 'models';
  const target = document.getElementById('directory');
  const input = document.getElementById('directory-search');
  input.placeholder=models?cn('搜索模型','Search models'):cn('搜索方法','Search methods');
  if(dir.view==='choose' && compactView.matches) {
    input.placeholder=models?cn('搜索并选择模型','Find a model'):cn('搜索并选择方法','Find a method');
  }
  input.setAttribute('aria-label',input.placeholder);
  if (input.value !== dir.search) input.value = dir.search;
  const auto=dir.view==='matrix';
  const choosing=dir.view==='choose';
  const listFilters=dir.view==='list'||choosing||auto;
  const queryBar=target.querySelector('.directory-query');
  queryBar.hidden=!listFilters;
  queryBar.querySelector('#setup-open')?.remove();
  if(choosing || auto) queryBar.append(controlButton(dir,dir.control));
  target.classList.toggle('pick-mode',choosing);
  renderViewSwitch(dir,models);
  const controls = document.getElementById('index-controls');
  controls.hidden=compactView.matches && !dir.filtersOpen;
  const domain = state.overview.domain;
  const domainButtons = ['all',...AREAS].map(d => `<button type="button" data-area="${d}" aria-pressed="${d===domain}">${escHtml(d==='all'?t('common.all'):domainLabel(d,true))}</button>`).join('');
  const bmOptions = state.benchmarks.filter(b=>activeDomain(b.id) && b.hasResults)
    .sort((a,b)=>a.name.localeCompare(b.name))
    .map(b=>`<option value="${escHtml(b.id)}" ${scopeId===b.id?'selected':''}>${escHtml(b.name)}</option>`).join('');
  controls.innerHTML = `<div class="index-domains">${domainButtons}</div>
    <div class="scope-tools">
      <select id="index-benchmark" class="sort-select" aria-label="${t('table.benchmark')}"><option value="">${cn('全部基准','All benchmarks')}</option>${bmOptions}</select>
      <button type="button" id="scope-open" aria-haspopup="dialog" aria-controls="scope-sheet"><span>${escHtml(state.byId.get(scopeId)?.name || cn('全部基准','All benchmarks'))}</span></button>
      ${models&&listFilters?`<label><input type="checkbox" id="index-open" ${dir.open?'checked':''}> ${cn('仅开放权重','Open weights')}</label>`:''}
      ${domain!=='all'||scopeId||(listFilters && (dir.search||dir.open))?`<button data-index-action="reset">${t('common.resetFilters')}</button>`:''}
    </div>`;
  const selected=dir.ids.map(id=>dir.records.get(id)).filter(Boolean);
  const control=choosing||auto||dir.view==='compare' ? dir.control : 'any';
  const projection=choosing || auto || dir.view==='compare'
    ? comparisonData(dir,auto?[]:selected,control,inScope,choosing) : null;
  dir.options=projection?.options;
  dir.examples=projection?.examples;
  const records=control==='any' || dir.view==='compare' ? dir.records.values()
    : [...projection.candidates].map(([id,c])=>({...dir.records.get(id),results:c.results,sharedMatches:c.shared}));
  const tools=document.getElementById('index-selection');
  tools.hidden=!choosing || !selected.length;
  tools.classList.toggle('picking',choosing);
  tools.innerHTML=tools.hidden?'':`<div class="chosen-list">${selected.map(m=>`<button type="button" class="chosen" data-select-item="${escHtml(m.id)}" aria-label="${escHtml(cn('移除 ','Remove ')+m.name)}">${escHtml(m.name)} ×</button>`).join('')}</div>
    ${selected.length>1?`<button type="button" class="index-go" data-index-action="scores">${cn('返回对比','View comparison')} →</button>`:`<span>${cn('再选一项','Select one more')}</span>`}`;
  const results=document.getElementById('index-results');
  const empty=choosing && control!=='any'
    ? `${cn('当前筛选下没有可配对的结果。','No matching pairs for these filters.')}
       <button type="button" data-index-action="any">${models?cn('不限方法','Any method'):cn('不限底座','Any base model')} →</button>`
    : cn('没有匹配的记录，请更换搜索词或清除筛选。','No matching records. Try another search or reset the filters.');
  if(auto || dir.view==='compare' || dir.view==='detail') {
    const columns=auto?suggestedColumns(dir,records):dir.view==='detail'?[dir.records.get(dir.detail)]:selected;
    const scores=auto && control!=='any' ? comparisonData(dir,columns,control,inScope) : projection;
    renderScores(results,dir,columns,empty,control,scores);
    syncUrlParams();
    return;
  }
  if(choosing && !compactView.matches) {
    const hint = selected.length
      ? (scopeId || dir.order ? cn('选择要加入对比的项目。','Select an item to add.') : cn('优先显示有更多共同基准的选项。','Sorted by number of benchmarks with scores in common.'))
      : (models ? cn('选择两个模型，逐行对比成绩。','Select two models to compare their scores.') : cn('选择两种方法，逐行对比成绩。','Select two methods to compare their scores.'));
    controls.insertAdjacentHTML('beforeend',`<span class="pick-help">${hint}</span>`);
  }
  const query=dir.search.trim().toLowerCase();
  const tokens=query.split(/\s+/);
  const scoped=state.byId.get(scopeId);
  const metric=scoped?.eval?.primary_track;
  const lower=metric?.direction==='lower';
  const rows=[];
  const overlap=choosing && selected.length>0 && !scoped;
  const shared=overlap ? sharedIds(selected) : [];
  for (const m of records) {
    if (dir.open && !m.open) continue;
    if (choosing && dir.ids.includes(m.id)) continue;
    if (query && !tokens.every(token=>matchesTerm(m.search,token))) continue;
    const ids=choosing ? scoredIds(m) : [...m.results.keys()].filter(inScope);
    const score=m.results.get(scopeId)?.score;
    const matches=m.sharedMatches ? [...m.sharedMatches] : shared.filter(id=>Number.isFinite(m.results.get(id)?.score));
    const value=scoped ? score : overlap ? matches.length : ids.length;
    if (ids.length) rows.push({m,ids,matches,value});
  }
  // The numeric header sorts the displayed value, not the total across other filters.
  const order=dir.order || (scoped && lower ? 'value-asc' : 'value-desc');
  const [field,direction]=order.split('-');
  const sign=direction==='asc'?1:-1;
  rows.sort((a,b)=>{
    const names=a.m.name.localeCompare(b.m.name);
    if(field==='name') return sign*names;
    const missing=Number(!Number.isFinite(a.value))-Number(!Number.isFinite(b.value));
    return missing || sign*(a.value-b.value) || names;
  });
  function header(key,label) {
    const active=key===field;
    const first=key==='name' || (scoped && lower) ? 'asc' : 'desc';
    const next=active ? (direction==='asc'?'desc':'asc') : first;
    const aria=active?` aria-sort="${direction==='asc'?'ascending':'descending'}"`:'';
    const arrow=active?(direction==='asc'?'↑':'↓'):'↕';
    return `<th scope="col"${aria}><button type="button" data-order="${key}-${next}">${label} <span aria-hidden="true">${arrow}</span></button></th>`;
  }
  const head=models?cn('模型','Model'):cn('方法','Method');
  const description=scoped?`<div class="index-meta"><span>${escHtml(metric?.metric_label || t('filters.saturation'))} ${lower?'↓':'↑'}</span>
    ${rows.some(r=>!Number.isFinite(r.value))?`<span>${cn('— 未收录主指标成绩','— No primary score recorded')}</span>`:''}</div>`:'';
  results.innerHTML = description + (rows.length ? `<div class="index-scroll"><table class="index-table${scoped?' scoped':''}"><thead><tr>
      ${header('name',head+' ('+formatNum(rows.length)+')')}
      <th class="examples">${scoped?(models?cn('方法','Method'):cn('底座模型','Base model')):overlap?cn('共同基准示例','Shared benchmarks'):cn('评测基准示例','Example benchmarks')}</th>
      ${header('value',scoped?cn('原始成绩','Score'):overlap?cn('共同基准','Shared'):cn('基准数','Benchmarks'))}</tr></thead>
      <tbody>${rows.map(({m,ids,matches})=>{
        const on=dir.ids.includes(m.id);
        const label=escHtml((on?cn('移出对比','Remove from comparison'):cn('加入对比','Compare'))+' · '+m.name);
        return `<tr><td><div class="item-head"><button class="pick" type="button" data-select-item="${escHtml(m.id)}" aria-label="${label}" title="${label}" aria-pressed="${on}"></button>
          <div>${directoryLink(m)}${models?`<small>${escHtml(m.family || '')}${m.open?' · '+cn('开放权重','Open weights'):''}</small>`:''}</div></div></td>
          <td class="examples">${scoped?escHtml(scoreContext(m.results.get(scopeId)) || '—'):(overlap?matches:ids).slice(0,3).map(benchmarkLink).join(' · ') || '—'}</td>
          <td>${scoped?resultCell(m,scopeId):`<button data-results="${escHtml(m.id)}">${overlap?matches.length:ids.length} ${choosing?"":"›"}</button>`}</td></tr>`;
      }).join('')}</tbody></table></div>` : `<div class="empty-state">${empty}</div>`);
  syncUrlParams();
}

// Reuse the table's ordering and labels. Text wraps independently of bar length.
function renderScoreChart(bm, entries, names) {
  const track = bm.eval.primary_track;
  const unit = track.unit || '';
  const baseline = bm.eval.launch_baseline?.score;
  const scores = entries.map(e => e.score);
  if (Number.isFinite(baseline)) scores.push(baseline);
  const [min, max] = track.range?.length === 2 ? track.range
    : [Math.min(0, ...scores), Math.max(1, ...scores) * 1.08];
  const percent = score => Math.max(0, Math.min(100, 100 * (score - min) / Math.max(1e-9, max - min)));
  const reference = Number.isFinite(baseline)
    ? `<line x1="${percent(baseline)}%" x2="${percent(baseline)}%" y1="0" y2="14" stroke="var(--data)" stroke-width="2" stroke-dasharray="4 2"/>` : '';
  const bars = entries.map((entry, i) => {
    const src = safeUrl(entry.source);
    const score = formatScore(entry.score, unit);
    const tip = JSON.stringify({
      title: entry.method_name || names[i], model: entry.model_display,
      family: entry.model_family, open: entry.open_weights, score, date: entry.date,
      kind: entry.source_kind ? t(`viz.sourceKinds.${entry.source_kind}`) : '',
    });
    const outline = entry.open_weights ? ' stroke="var(--text)" stroke-opacity=".6" stroke-dasharray="3 2"' : '';
    const tag = src ? 'a' : 'div';
    const link = src ? ` href="${escHtml(src)}" target="_blank" rel="noopener noreferrer"` : '';
    return `<${tag}${link} class="score-bar" data-tooltip="${escHtml(tip)}">
      <span>${escHtml(names[i] || '—')}</span><strong>${escHtml(score)}${src?' ↗':''}</strong>
      <svg width="100%" height="14" aria-hidden="true">
        <rect y="3" width="100%" height="8" rx="3" fill="var(--surface-subtle)"/>
        <rect y="3" width="${percent(entry.score)}%" height="8" rx="3" fill="${familyColor(entry.model_family)}" fill-opacity=".88"${outline}/>
        ${reference}
      </svg>
    </${tag}>`;
  }).join('');

  // Used families legend
  const usedFamilies = [...new Set(entries.map((e) => e.model_family || 'Other'))];
  const hasOpen = entries.some((e) => e.open_weights);
  const legendHtml = `
    <div class="family-legend">
      ${usedFamilies
        .map(
          (fam) => `
          <span class="legend-item">
            <span class="legend-swatch" style="background:${familyColor(fam)}"></span>
            ${escHtml(fam)}
          </span>
        `
        )
        .join('')}
      ${reference ? `<span class="legend-item"><span class="legend-dash"></span>${escHtml(t('viz.launchBaseline'))} ${escHtml(formatScore(baseline, unit))}</span>` : ''}
      ${hasOpen ? `<span class="legend-item">${escHtml(t('viz.openWeightsOutline'))}</span>` : ''}
    </div>
  `;
  return `${legendHtml}${bars}
    <div class="score-scale"><span>${escHtml(formatScore(min,unit))}</span><span>${escHtml(formatScore(max,unit))}</span></div>`;
}

function getLatestWindow() {
  if (state.latest.window === '30d') return dayWindow(state.asOfDate, 30);
  if (state.latest.window === '90d') return dayWindow(state.asOfDate, 90);
  if (state.latest.window === '6m') return calendarWindow(state.asOfDate, 6);
  return null;
}

function renderTimeline() {
  const select=document.getElementById('window-select');
  select.setAttribute('aria-label',t('latest.window'));
  select.value=state.latest.window;
  const win=getLatestWindow();
  document.querySelector('.window-info').hidden=!win;
  if(!win) { state.latest.selectedMonth=null; return; }
  const inWindow=state.benchmarks.filter(bm=>matchesOverviewFilters(bm,{ignoreMonth:true}));
  // Window range caption
  const metaEl = document.getElementById('latest-window-meta');
  if (metaEl) {
    const rangeStr = win ? `${isoDay(win.start)} — ${isoDay(win.end)}` : `≤ ${state.asOfDate}`;
    metaEl.textContent = `${rangeStr} · ${t('common.benchmarksCount', inWindow.length)}`;
  }

  // Group into monthly buckets (filling continuous months for bounded windows)
  const buckets = new Map();
  if (win) {
    const startD = new Date(win.start);
    const endD = new Date(win.end);
    let y = startD.getUTCFullYear();
    let mo = startD.getUTCMonth();
    const endY = endD.getUTCFullYear();
    const endMo = endD.getUTCMonth();
    while (y < endY || (y === endY && mo <= endMo)) {
      const mk = `${y}-${String(mo + 1).padStart(2, '0')}`;
      buckets.set(mk, { month: mk, ...Object.fromEntries(AREAS.map((a) => [a, 0])), total: 0 });
      mo += 1;
      if (mo > 11) {
        mo = 0;
        y += 1;
      }
    }
  }
  for (const bm of inWindow) {
    const mk = monthKeyFromDate(bm.release.date);
    if (!mk) continue;
    if (!buckets.has(mk)) {
      buckets.set(mk, { month: mk, ...Object.fromEntries(AREAS.map((a) => [a, 0])), total: 0 });
    }
    const b = buckets.get(mk);
    if (b[bm.area] !== undefined) b[bm.area] += 1;
    b.total += 1;
  }

  // Ensure continuous months for 6m/90d/30d windows; cap to recent 18 months for "all"
  let monthsArr = [...buckets.values()].sort((a, b) => a.month.localeCompare(b.month));
  if (state.latest.window === 'all' && monthsArr.length > 18) {
    monthsArr = monthsArr.slice(-18);
  }

  // Validate selectedMonth still exists
  if (state.latest.selectedMonth && !buckets.has(state.latest.selectedMonth)) {
    state.latest.selectedMonth = null;
  }

  // Peak calculation
  let peak = null;
  for (const m of monthsArr) {
    if (!peak || m.total > peak.total) peak = m;
  }

  const momSubEl = document.getElementById('latest-momentum-sub');
  if (momSubEl) {
    momSubEl.textContent = t('latest.momentumSub', inWindow.length, peak?.month || '', peak?.total || 0);
  }

  // Legend counts
  const legEl = document.getElementById('latest-chart-legend');
  if (legEl) {
    const totalsByArea = Object.fromEntries(AREAS.map((a) => [a, 0]));
    for (const bm of inWindow) {
      if (totalsByArea[bm.area] !== undefined) totalsByArea[bm.area] += 1;
    }
    legEl.innerHTML = AREAS.map(
      (a) => `<span class="legend-item"><span class="domain-dot ${a}"></span>${escHtml(domainLabel(a, true))} (${totalsByArea[a]})</span>`
    ).join('');
  }

  // Active month chip
  const chipEl = document.getElementById('latest-month-chip');
  if (chipEl) {
    if (state.latest.selectedMonth) {
      chipEl.innerHTML = `${escHtml(state.latest.selectedMonth)} <button type="button" id="clear-month-btn" aria-label="${escHtml(t('latest.clearMonth'))}">&times;</button>`;
      chipEl.hidden = false;
    } else {
      chipEl.hidden = true;
    }
  }

  renderMomentumChart(monthsArr, peak?.month || null);

}

function renderMomentumChart(monthsArr, peakMonth) {
  const wrap = document.getElementById('latest-momentum-chart');
  if (!wrap) return;

  if (monthsArr.length === 0) {
    wrap.innerHTML = `<div class="empty-state" style="padding:20px;">${escHtml(t('latest.emptyTitle'))}</div>`;
    return;
  }

  const width = 960;
  const height = 228;
  const padLeft = 42;
  const padRight = 18;
  const padTop = 26;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxVal = Math.max(1, ...monthsArr.map((m) => m.total));
  const step = maxVal <= 8 ? 2 : maxVal <= 20 ? 4 : 10;
  const yMax = Math.ceil(maxVal / step) * step;
  const yMid = yMax / 2;

  const slotW = plotW / monthsArr.length;
  const barW = Math.min(44, Math.max(14, slotW * 0.56));

  const yScale = (v) => padTop + plotH - (v / yMax) * plotH;

  const gridSvg = [yMax, yMid, 0]
    .map((val) => {
      const y = yScale(val);
      return `
        <line x1="${padLeft}" y1="${y.toFixed(1)}" x2="${width - padRight}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-width="1" ${val === 0 ? '' : 'stroke-dasharray="3 3"'} />
        <text x="${padLeft - 8}" y="${(y + 3.5).toFixed(1)}" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10" text-anchor="end">${val}</text>
      `;
    })
    .join('');

  const clipDefs = [];
  const barsSvg = monthsArr
    .map((m, idx) => {
      const cx = padLeft + slotW * idx + slotW / 2;
      const bx = cx - barW / 2;
      const totalH = (m.total / yMax) * plotH;
      const topY = padTop + plotH - totalH;
      const isSelected = state.latest.selectedMonth === m.month;
      const isPeak = m.month === peakMonth;
      const clipId = `mom-clip-${idx}`;

      if (m.total > 0) {
        clipDefs.push(
          `<clipPath id="${clipId}"><rect x="${bx.toFixed(1)}" y="${topY.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(2, totalH).toFixed(1)}" rx="4" /></clipPath>`
        );
      }

      let cursorY = padTop + plotH;
      const segRects = AREAS.map((area) => {
        const cnt = m[area] || 0;
        if (cnt <= 0) return '';
        const h = (cnt / yMax) * plotH;
        cursorY -= h;
        return `<rect x="${bx.toFixed(1)}" y="${cursorY.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="${AREA_COLOR_VAR[area]}" fill-opacity="0.92" />`;
      }).join('');

      const tipPayload = JSON.stringify({
        title: m.month,
        total: m.total,
        counts: Object.fromEntries(AREAS.map((a) => [a, m[a] || 0])),
        isMonth: true,
      });

      const shortLbl = m.month.slice(2); // YY-MM

      return `
        <g class="month-bar-group${isSelected ? ' is-selected' : ''}" data-select-month="${escHtml(m.month)}" data-tooltip="${escHtml(tipPayload)}" tabindex="0" role="button" aria-label="${escHtml(m.month)}: ${m.total}">
          <rect class="month-hover-bg" x="${(cx - slotW * 0.44).toFixed(1)}" y="${padTop - 8}" width="${(slotW * 0.88).toFixed(1)}" height="${plotH + 34}" rx="6" fill="transparent" />
          ${
            m.total > 0
              ? `<g clip-path="url(#${clipId})">${segRects}</g>`
              : ''
          }
          <text x="${cx.toFixed(1)}" y="${(topY - 6).toFixed(1)}" fill="${isPeak || isSelected ? 'var(--text)' : 'var(--text-secondary)'}" font-family="var(--font-mono)" font-size="10.5" font-weight="${isPeak || isSelected ? '800' : '600'}" text-anchor="middle">${m.total}</text>
          <text x="${cx.toFixed(1)}" y="${height - 12}" fill="${isPeak || isSelected ? 'var(--text)' : 'var(--text-muted)'}" font-family="var(--font-mono)" font-size="10" font-weight="${isPeak || isSelected ? '700' : '500'}" text-anchor="middle">${escHtml(shortLbl)}</text>
        </g>
      `;
    })
    .join('');

  wrap.innerHTML = `
    <svg class="svg-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escHtml(t('latest.momentumTitle'))}">
      <defs>${clipDefs.join('')}</defs>
      ${gridSvg}
      ${barsSvg}
    </svg>
  `;
}

/* ==========================================================================
   Slide-Over Benchmark Inspector Drawer
   ========================================================================== */
let returnFocus, openedFrom;
function openInspector(id, push = true) {
  const bm = state.byId.get(id);
  if (!bm) return;
  if (!state.inspectorId) {
    returnFocus = document.activeElement;
    openedFrom=push ? location.href : null;
    if (push) history.pushState({ inspector: true }, '', location.href);
  }
  state.inspectorId = id;
  renderInspector(id);
  document.getElementById('inspector-body').scrollTop = 0;

  const backdrop = document.getElementById('inspector-backdrop');
  if (backdrop) {
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  syncUrlParams();
  document.getElementById('inspector-close')?.focus();
}

function closeInspector(fromHistory = false, sync = true) {
  if (fromHistory !== true && history.state?.inspector) {
    history.back();
    return;
  }
  state.inspectorId = null;
  const backdrop = document.getElementById('inspector-backdrop');
  if (backdrop) backdrop.hidden = true;
  if (!state.cellModalData) document.body.style.overflow = '';
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  if(sync) syncUrlParams();
}

function renderInspector(id) {
  const bm = state.byId.get(id);
  if (!bm) return;

  const headerMeta = document.getElementById('inspector-header-meta');
  const body = document.getElementById('inspector-body');
  if (!headerMeta || !body) return;

  document.getElementById('inspector-close').setAttribute('aria-label',cn('关闭','Close'));
  const track = bm.eval?.primary_track;
  const lower = track?.direction === 'lower';
  const rows = (track?.entries || []).filter(e => Number.isFinite(e.score))
    .sort((a,b) => lower ? a.score - b.score : b.score - a.score);
  const links = extractArtifacts(bm).map(a =>
    `<a class="inspector-link-btn" href="${escHtml(a.url)}" target="_blank" rel="noopener noreferrer">${escHtml(t('artifacts.' + a.kind))} ↗</a>`
  ).join('');
  headerMeta.innerHTML = `<span class="domain-dot ${bm.area}"></span>
    <strong>${escHtml(domainLabel(bm.area,true))}</strong>`;
  const models=rows.map(e=>e.model_display || e.model_id || '');
  const methods=rows.map(e=>e.method_name || e.method || e.id || '');
  const distinct=values=>new Set(values.filter(Boolean)).size;
  // Give the varying field its own column. Print shared context once above the table.
  const oneMethod=!!methods[0] && methods.every(m=>m===methods[0]);
  const oneModel=!!models[0] && models.every(m=>m===models[0]);
  const hasModels=models.some(Boolean);
  const modelLabel=cn('模型','Model'), methodLabel=cn('方法','Method');
  const modelColumn={label:modelLabel,values:models};
  const methodColumn={label:methodLabel,values:methods};
  const modelFirst=hasModels && (oneMethod || distinct(models)>distinct(methods));
  const columns=!hasModels || (oneModel && !oneMethod) ? [methodColumn] :
    oneMethod ? [modelColumn] : modelFirst ? [modelColumn,methodColumn] : [methodColumn,modelColumn];
  const shared=columns.length===1 && hasModels ? (oneMethod?methodColumn:modelColumn) : null;
  const metric=track?.label?.[state.lang] || track?.metric_label || t('inspector.scoresSection');
  const info=[metric];
  if(shared && shared.values[0]!=='Direct / Base' && !metric.toLowerCase().includes(shared.values[0].toLowerCase())) {
    info.push(shared.label+' · '+shared.values[0]);
  }
  const date=bm.release.date;
  const dateVaries=rows.some(e=>e.date!==rows[0]?.date);
  const commonDate=!dateVaries && rows[0]?.date && rows[0].date!==bm.release.date
    ? cn(' · 记录于 ',' · Recorded ')+escHtml(rows[0].date) : '';
  const names=rows.map((entry,i)=>columns.map(c=>c.values[i]).filter(Boolean).join(' · '));
  const resultRows=rows.map((entry,index)=>{
    const source=safeUrl(entry.source);
    const score=escHtml(formatScore(entry.score,track.unit || ''));
    const name=names[index];
    const label=escHtml([name,score,t('common.source')].join(' · '));
    return `<tr>${columns.map(c=>`<td>${escHtml(c.values[index] || '—')}</td>`).join('')}
      ${dateVaries?`<td class="record-date">${escHtml(entry.date || '—')}</td>`:''}
      <td class="record-score">${source?`<a aria-label="${label}" href="${escHtml(source)}" target="_blank" rel="noopener noreferrer">${score} ↗</a>`:score}</td></tr>`;
  }).join('');
  const related=['models','methods'].map(tab=>{
    let n=0;
    for(const item of directories[tab].records.values()) {
      if(Number.isFinite(item.results.get(id)?.score) && ++n===2) break;
    }
    if(n<2) return '';
    const label=tab==='models'?cn('对比模型','Compare models'):cn('对比方法','Compare methods');
    return `<button type="button" data-related="${tab}">${label} →</button>`;
  }).join('');
  const direction=t(lower?'common.lowerBetter':'common.higherBetter');
  const recordCount=cn(`${rows.length} 条成绩`,`${rows.length} ${rows.length===1?'result':'results'}`);
  body.innerHTML=`
    <div>
      <h2 class="inspector-title" id="inspector-title">${escHtml(bm.name)}</h2>
      <div class="inspector-meta-line">${escHtml(date)} · ${escHtml(t('inspector.releaseProvenance.'+bm.release.field))}</div>
    </div>
    <p class="inspector-summary">${escHtml(taskText(bm))}</p>
    ${links || related?`<div class="inspector-actions">
      ${links?`<div class="inspector-links">${links}</div>`:''}
      ${related?`<div class="related-links">${related}</div>`:''}
    </div>`:''}
    ${rows.length?`<section class="source-results">
      <h3>${escHtml(info.join(' · '))}</h3>
      <div class="result-caption"><span>${recordCount} · ${escHtml(direction)}${commonDate}</span>
      ${rows.length>1?`<button type="button" id="chart-toggle" aria-expanded="false" aria-controls="result-chart">${cn('查看图表','Show chart')}</button>`:''}</div>
      <div class="score-chart" id="result-chart" hidden></div>
      <table aria-label="${escHtml(metric)}">
        <thead><tr>${columns.map(c=>`<th scope="col">${c.label}</th>`).join('')}
          ${dateVaries?`<th class="record-date" scope="col">${cn('日期','Date')}</th>`:''}
          <th class="record-score" scope="col" aria-sort="${lower?'ascending':'descending'}">${cn('分数','Score')}</th>
        </tr></thead><tbody>${resultRows}</tbody>
      </table>
    </section>`:`<p class="section-sub">${escHtml(t('inspector.noScoresTitle'))}</p>`}`;
  body.querySelector('#chart-toggle')?.addEventListener('click',({currentTarget:button})=>{
    const chart=body.querySelector('#result-chart');
    if(!chart.hasChildNodes()) chart.innerHTML=renderScoreChart(bm,rows,names);
    chart.hidden=!chart.hidden;
    button.setAttribute('aria-expanded',String(!chart.hidden));
    button.textContent=chart.hidden?cn('查看图表','Show chart'):cn('收起图表','Hide chart');
  });
}

/* ==========================================================================
   Matrix Cell Evidence Modal
   ========================================================================== */
let cellFocus;
function openCellModal(bmId, groupId) {
  const bm = state.byId.get(bmId);
  const group = state.matrixGroups.find((g) => g.id === groupId);
  const cell = bm?.eval?.sota_by_group?.[groupId];
  if (!bm || !cell) return;

  cellFocus=document.activeElement;
  state.cellModalData = { bmId, groupId, groupLabel: group?.label || groupId, openWeights: Boolean(group?.open_weights) };
  renderCellModal(state.cellModalData);

  const backdrop = document.getElementById('cell-modal-backdrop');
  if (backdrop) {
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  document.getElementById('cell-modal-close')?.focus();
}

function closeCellModal() {
  state.cellModalData = null;
  const backdrop = document.getElementById('cell-modal-backdrop');
  if (backdrop) backdrop.hidden = true;
  if (!state.inspectorId) document.body.style.overflow = '';
  if(cellFocus?.isConnected) cellFocus.focus({preventScroll:true});
  cellFocus=null;
}

function renderCellModal(data) {
  const bm = state.byId.get(data.bmId);
  const cell = bm?.eval?.sota_by_group?.[data.groupId];
  if (!bm || !cell) return;

  const track = bm.eval?.primary_track;
  const unit = track?.unit || '%';
  const trackLabel = track?.label?.[state.lang] || track?.label?.en || track?.track_id || '—';
  const src = safeUrl(cell.source);

  const titleEl = document.getElementById('cell-modal-title');
  const bodyEl = document.getElementById('cell-modal-body');
  if (!titleEl || !bodyEl) return;

  titleEl.textContent = `${bm.name} × ${data.groupLabel}`;

  bodyEl.innerHTML = `
    <div class="cell-hero-score">
      <div>
        <div class="kpi-label">${escHtml(track?.metric_label || t('matrix.cellMetric'))}</div>
        <div class="cell-score-big">${escHtml(formatScore(cell.score, unit))}</div>
      </div>
      <div style="text-align:right;">
        <span class="domain-badge ${bm.area}"><span class="domain-dot ${bm.area}"></span>${escHtml(domainLabel(bm.area, true))}</span>
        ${data.openWeights ? `<div style="margin-top:6px;"><span class="open-badge">${escHtml(t('common.openWeights'))}</span></div>` : ''}
      </div>
    </div>

    <div class="kv-list">
      <div class="kv-k">${escHtml(t('matrix.cellExactModel'))}</div>
      <div class="kv-v">${escHtml(cell.model_display || cell.model_id || data.groupLabel)}</div>

      <div class="kv-k">${escHtml(t('matrix.cellMethod'))}</div>
      <div class="kv-v">${escHtml(cell.method_name || '—')}</div>

      <div class="kv-k">${escHtml(t('matrix.cellTrack'))}</div>
      <div class="kv-v">${escHtml(trackLabel)}</div>

      <div class="kv-k">${escHtml(t('matrix.cellSplit'))}</div>
      <div class="kv-v">${escHtml(splitText(track) || '—')}</div>

      <div class="kv-k">${escHtml(t('matrix.cellDate'))}</div>
      <div class="kv-v mono">${escHtml(cell.date || bm.eval?.verified_at || '—')}</div>
    </div>

    <div class="cell-modal-actions">
      ${src ? `<a class="btn-primary" href="${escHtml(src)}" target="_blank" rel="noopener noreferrer">${escHtml(t('matrix.cellSourceBtn'))} ↗</a>` : ''}
      <button type="button" class="btn-ghost btn-sm" id="cell-inspect-bm">${escHtml(t('matrix.cellInspectBtn'))}</button>
    </div>
  `;

  document.getElementById('cell-inspect-bm')?.addEventListener('click', () => {
    const id = data.bmId;
    closeCellModal();
    openInspector(id);
  });

}

function setActiveTab(tab, push = true) {
  if (!directories.models) return;
  if (push) pushView();
  releaseColumns?.();
  if(tab!=='matrix') document.getElementById('group-views').replaceChildren();
  state.activeTab = tab;
  const isIndex=!!currentDirectory();
  const panelId=isIndex?'directory':'panel-'+tab;
  document.querySelectorAll('#primary-tabs .tab-btn').forEach(btn=>{
    const active=btn.dataset.tab===(tab==='matrix'?'models':tab);
    btn.classList.toggle('is-active',active);
    btn.setAttribute('aria-selected',String(active));
    btn.setAttribute('aria-controls',btn.dataset.tab==='overview'?'panel-overview':btn.dataset.tab==='models' && tab==='matrix'?'panel-matrix':'directory');
  });
  document.querySelectorAll('.tab-panel').forEach(panel=>{
    panel.classList.toggle('is-active',panel.id===panelId);
    panel.hidden=panel.id!==panelId;
  });
  if(isIndex) {
    document.getElementById('directory').setAttribute('aria-labelledby','tab-'+tab);
    if(scopeId && !activeDomain(scopeId)) scopeId='';
  }
  renderActiveTab();
  if(push) window.scrollTo(0,0);
}

function renderActiveTab() {
  if (state.activeTab==='overview') renderOverviewTable();
  else if (state.activeTab==='matrix') renderMatrixView();
  else renderDirectory();
}

function renderAll() {
  renderTelemetry();
  renderActiveTab();
}

/* ==========================================================================
   Floating SVG Chart Tooltip
   ========================================================================== */
const tooltipEl = document.getElementById('chart-tooltip');

function showTooltip(rawJson, clientX, clientY) {
  if (!tooltipEl || !rawJson) return;
  let info;
  try {
    info = JSON.parse(rawJson);
  } catch {
    return;
  }

  if (info.isMonth) {
    const countsObj = info.counts || {
      'agent-memory': info.memory || 0,
      rag: info.rag || 0,
      'data-agent': info.data || 0,
    };
    const rowsHtml = AREAS.filter((a) => (countsObj[a] || 0) > 0)
      .map((a) => `<div class="chart-tooltip-row"><span>${escHtml(domainLabel(a, true))}</span><strong class="mono">${escHtml(countsObj[a])}</strong></div>`)
      .join('');
    tooltipEl.innerHTML = `
      <div class="chart-tooltip-title mono">${escHtml(info.title)} · ${escHtml(info.total)}</div>
      ${rowsHtml}
    `;
  } else {
    tooltipEl.innerHTML = `
      <div class="chart-tooltip-title">${escHtml(info.title)}</div>
      <div class="chart-tooltip-row"><span>${escHtml(t('viz.colScore'))}</span><strong class="mono">${escHtml(info.score)}</strong></div>
      ${info.model && info.model !== '—' ? `<div class="chart-tooltip-row"><span>${escHtml(t('viz.colModel'))}</span><span>${escHtml(info.model)}</span></div>` : ''}
      ${info.family ? `<div class="chart-tooltip-row"><span>${escHtml(t('viz.colFamily'))}</span><span>${escHtml(info.family)}${info.open ? ' · ' + escHtml(t('common.openWeights')) : ''}</span></div>` : ''}
      ${info.date && info.date !== '—' ? `<div class="chart-tooltip-row"><span>${escHtml(t('viz.colDate'))}</span><span class="mono">${escHtml(info.date)}</span></div>` : ''}
      ${info.kind ? `<div class="chart-tooltip-row"><span>${escHtml(t('viz.colSourceKind'))}</span><span>${escHtml(info.kind)}</span></div>` : ''}
    `;
  }

  tooltipEl.hidden = false;
  positionTooltip(clientX, clientY);
}

function positionTooltip(x, y) {
  if (!tooltipEl || tooltipEl.hidden) return;
  const pad = 14;
  const rect = tooltipEl.getBoundingClientRect();
  let left = x + pad;
  let top = y + pad;
  if (left + rect.width > window.innerWidth - 10) {
    left = Math.max(10, x - rect.width - pad);
  }
  if (top + rect.height > window.innerHeight - 10) {
    top = Math.max(10, y - rect.height - pad);
  }
  tooltipEl.style.left = `${left}px`;
  tooltipEl.style.top = `${top}px`;
}

function hideTooltip() {
  if (tooltipEl) tooltipEl.hidden = true;
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */
function bindDirectory() {
  const root = document.getElementById('directory');
  root.querySelector('input').addEventListener('input', e => {
    currentDirectory().search = e.target.value;
    renderDirectory();
  });
  root.addEventListener('change', e => {
    const dir = currentDirectory();
    if (e.target.id === 'index-benchmark') scopeId = e.target.value;
    else if (e.target.id === 'index-open') dir.open = e.target.checked;
    else if (e.target.id === 'index-common') dir.shared = e.target.checked;
    else return;
    renderDirectory();
  });
  root.addEventListener('click', e => {
    const button=e.target.closest('button');
    if(!button) {
      // In the picker the whole label cell selects the item.
      if ((compactView.matches || currentDirectory().view==='choose') && !e.target.closest('a')) {
        e.target.closest('td:first-child')?.querySelector('.index-name')?.click();
      }
      return;
    }
    const dir=currentDirectory();
    const {area,selectItem,results,indexAction}=button.dataset;
    let scrollTop=false;
    if(button.dataset.order) {
      dir.order=button.dataset.order;
      renderDirectory();
      root.querySelector('th[aria-sort] button[data-order]')?.focus({preventScroll:true});
      return;
    }
    if(button.id==='directory-filters') {
      dir.filtersOpen=!dir.filtersOpen;
      document.getElementById('index-controls').hidden=!dir.filtersOpen;
      renderViewSwitch(dir,state.activeTab==='models');
      document.getElementById('directory-filters').focus({preventScroll:true});
      return;
    } else if(area) {
      state.overview.domain=area;
      if(scopeId && !activeDomain(scopeId)) scopeId='';
    } else if(selectItem || (results && dir.view==='choose')) {
      const id=selectItem || results;
      const remove=dir.ids.includes(id);
      const next=remove ? dir.ids.filter(v=>v!==id) : [...dir.ids,id];
      // A second choice opens the common scores immediately. A third can be added in place.
      const comparing=next.length>1 && (dir.view==='compare' || !remove);
      if(dir.view!=='choose' || comparing) pushView();
      if(dir.view==='list' && !dir.ids.length) dir.control='same';
      dir.ids=next;
      dir.filtersOpen=false;
      dir.view=comparing?'compare':'choose';
      dir.search='';
      dir.shared=comparing && (!remove || dir.shared);
      scrollTop=true;
    } else if(results) {
      pushView();
      dir.control='same';
      dir.detail=results;
      dir.view='detail';
      dir.ids=[];
      dir.shared=false;
      scrollTop=true;
    } else if(indexAction==='reset') {
      state.overview.domain='all';
      scopeId='';
      dir.search='';
      dir.open=false;
    } else if(indexAction==='any') {
      dir.control='any';
      dir.shared=false;
    } else if(indexAction) {
      if(indexAction===dir.view || (indexAction==='compare' && dir.view==='choose' && dir.ids.length<2)) return;
      pushView();
      if(indexAction==='add' || indexAction==='compare' || indexAction==='clear') {
        if(dir.view==='detail') dir.ids=[dir.detail];
        if(indexAction==='clear') dir.ids=[];
        if(indexAction==='clear' || dir.view==='detail' || (dir.view==='matrix' && dir.control==='any')) dir.control='same';
        if(dir.ids.length || indexAction==='clear') dir.search='';
        dir.view=indexAction==='compare' && dir.ids.length>1 ? 'compare' : 'choose';
      } else if(indexAction==='scores') {
        dir.view='compare';
      } else {
        // A filtered list and its automatic matrix share the same search.
        if(!['matrix','list','detail'].includes(dir.view)) dir.search='';
        if(indexAction==='matrix' && !dir.labels.has(dir.control)) dir.control='any';
        if(indexAction==='list' && !dir.ids.length) dir.control='same';
        dir.view=indexAction;
      }
      dir.shared=dir.view==='compare';
      dir.filtersOpen=false;
      scrollTop=true;
    } else if(button.id==='group-switch') {
      state.matrix.weights=dir.open?'open':'all';
      state.matrix.search=scopeId ? state.byId.get(scopeId).name : '';
      if(scopeId) state.matrix.scope='all';
      setActiveTab('matrix');
      return;
    } else return;
    renderDirectory();
    if(scrollTop) {
      window.scrollTo(0,0);
      if(dir.view==='choose') {
        const strip=root.querySelector('.chosen-list');
        if(strip) strip.scrollLeft=strip.scrollWidth;
        if(!compactView.matches || e.detail===0) root.querySelector('input').focus({preventScroll:true});
      } else if(e.detail===0) {
        root.querySelector('#directory-views [aria-pressed=true]')?.focus({preventScroll:true});
      }
    }
  });
  document.getElementById('group-views').addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(!button) return;
    if(button.id==='group-filters') {
      state.matrix.filtersOpen=!state.matrix.filtersOpen;
      document.getElementById('matrix-filters').hidden=!state.matrix.filtersOpen;
      renderViewSwitch(directories.models,true);
      document.getElementById('group-filters').focus({preventScroll:true});
    } else if(button.dataset.indexAction) leaveGroups(button.dataset.indexAction);
  });
  document.getElementById('inspector-body').addEventListener('click',e=>{
    const dest=e.target.closest('[data-related]')?.dataset.related;
    if(!dest) return;
    scopeId=state.inspectorId;
    if(!activeDomain(scopeId)) state.overview.domain='all';
    const matched=directories[dest].setups.some(row=>row.id===scopeId && row.entries.size>=2);
    Object.assign(directories[dest],{view:'choose',ids:[],search:'',open:false,shared:false,control:matched?'same':'any',order:'',filtersOpen:false});
    // Keep the drawer in history so Back returns to this exact result.
    closeInspector(true, false);
    setActiveTab(dest);
  });
}

function bindEvents() {
  const guide = document.getElementById('score-guide');
  guide.addEventListener('click', () => {
    const explanation = document.getElementById('score-explanation');
    explanation.hidden = !explanation.hidden;
    guide.setAttribute('aria-expanded', String(!explanation.hidden));
  });
  window.addEventListener('popstate', () => {
    if (!state.benchmarks.length) return;
    const previous=new URL(location.href);
    const drawer=previous.searchParams.get('benchmark');
    if (state.inspectorId && !drawer && openedFrom===previous.href) {
      closeInspector(true);
    } else restoreView();
  });
  bindDirectory();
  bindTouchControls();
  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  document.getElementById('primary-tabs').addEventListener('keydown',e=>{
    const active=e.target.closest('[role=tab]');
    const keys=['Home','End','ArrowRight','ArrowLeft'];
    if(!active || !keys.includes(e.key)) return;
    e.preventDefault();
    const tabs=[...e.currentTarget.querySelectorAll('[role=tab]')];
    const i=tabs.indexOf(active)+(e.key==='ArrowLeft'?-1:1);
    const target=tabs[e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+tabs.length)%tabs.length];
    target.focus();
    target.click();
  });

  // Theme toggle
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  // System color scheme live updates (only if no explicit manual preference saved)
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (ev) => {
      try {
        if (!localStorage.getItem('abr-theme')) {
          document.documentElement.dataset.theme = ev.matches ? 'dark' : 'light';
        }
      } catch {
        // ignore
      }
    });
  }

  // Brand home
  document.getElementById('brand-home')?.addEventListener('click', (e) => {
    e.preventDefault();
    setActiveTab('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Tabs
  document.getElementById('primary-tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (compactView.matches && btn?.dataset.tab===state.activeTab) window.scrollTo(0,0);
    if (directories.models && btn?.dataset.tab && state.activeTab !== btn.dataset.tab) {
      if(state.activeTab==='overview' && directories[btn.dataset.tab]) {
        const q=state.overview.search.trim().toLowerCase();
        const match=searchKey(q) && state.benchmarks.find(b=>b.hasResults && matchesOverviewFilters(b) &&
          (searchKey(b.name)===searchKey(q) || searchKey(b.id)===searchKey(q)));
        scopeId=match?.id || '';
        if(match) Object.assign(directories[btn.dataset.tab],{view:'list',search:'',open:false,ids:[],shared:false,control:'same',order:'',filtersOpen:false});
      }
      const dest=directories[btn.dataset.tab];
      if(dest && scopeId && dest.lastScope!==scopeId) {
        Object.assign(dest,{view:'list',ids:[],shared:false,search:'',open:false,control:'same',order:'',filtersOpen:false});
      }
      setActiveTab(btn.dataset.tab);
      window.scrollTo(0, 0);
    }
  });

  // Tab 1: Overview search & filters
  const ovSearch = document.getElementById('overview-search');
  ovSearch?.addEventListener('input', (e) => {
    state.overview.search = e.target.value;
    renderOverviewTable();
  });

  document.getElementById('overview-search-clear')?.addEventListener('click', () => {
    state.overview.search = '';
    if (ovSearch) ovSearch.value = '';
    renderOverviewTable();
    ovSearch?.focus();
  });

  document.getElementById('overview-reset')?.addEventListener('click', () => {
    state.overview.search = '';
    state.latest.window='all';
    state.latest.selectedMonth=null;
    showFilters(false);
    state.overview.domain = 'all';
    resetAdvanced();
    if (ovSearch) ovSearch.value = '';
    renderOverviewTable();
  });

  document.getElementById('overview-sort')?.addEventListener('change', (e) => {
    const val = e.target.value;
    if (OVERVIEW_SORT_OPTIONS.includes(val)) {
      state.overview.sort = val;
      renderOverviewTable();
    }
  });

  document.getElementById('expand-filters').addEventListener('click', () => {
    showFilters(document.getElementById('overview-filters').hidden);
  });
  document.getElementById('domain-select').addEventListener('change', e=>{
    state.overview.domain=e.target.value;
    renderOverviewTable();
  });
  document.getElementById('facet-selects').addEventListener('change',e=>{
    const key=e.target.dataset.facet;
    if (!facetKeys.includes(key)) return;
    state.overview[key]=e.target.value;
    renderOverviewTable();
    document.querySelector(`[data-facet="${key}"]`)?.focus({preventScroll:true});
  });
  document.getElementById('panel-overview').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.filterDomain) {
      state.overview.domain = btn.dataset.filterDomain;
      renderOverviewTable();
    } else if (btn.dataset.unset) {
      if(btn.dataset.unset==='window') {
        state.latest.window='all';
        state.latest.selectedMonth=null;
      } else state.overview[btn.dataset.unset] = defaults[btn.dataset.unset];
      renderOverviewTable();
    } else if (btn.dataset.filterToggle) {
      const k = btn.dataset.filterToggle;
      state.overview[k] = !state.overview[k];
      renderOverviewTable();
    }
  });

  document.querySelector('#overview-table thead')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.sort-btn');
    if (!btn?.dataset.sort) return;
    const col = btn.dataset.sort;
    const cur = state.overview.sort;
    const field = col === 'saturation' ? 'sat' : col;
    const first = field === 'name' || field === 'sat' ? 'asc' : 'desc';
    const next = cur === field + '-asc' ? 'desc' : cur === field + '-desc' ? 'asc' : first;
    state.overview.sort = field + '-' + next;
    renderOverviewTable();
  });

  // Tab 2: Matrix controls
  document.getElementById('matrix-domain-pills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-matrix-domain]');
    if (!btn) return;
    state.overview.domain = btn.dataset.matrixDomain;
    renderMatrixView();
  });

  document.getElementById('matrix-scope-seg')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-scope]');
    if (!btn) return;
    state.matrix.scope = btn.dataset.scope;
    renderMatrixView();
  });

  document.getElementById('matrix-weights-seg')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-weights]');
    if (!btn) return;
    state.matrix.weights = btn.dataset.weights;
    renderMatrixView();
  });

  document.getElementById('matrix-search')?.addEventListener('input', (e) => {
    state.matrix.search = e.target.value;
    renderMatrixView();
  });

  document.getElementById('window-select').addEventListener('change',e=>{
    state.latest.window=e.target.value;
    state.latest.selectedMonth=null;
    renderOverviewTable();
  });

  document.getElementById('latest-month-chip')?.addEventListener('click', (e) => {
    if (e.target.closest('#clear-month-btn')) {
      state.latest.selectedMonth = null;
      renderOverviewTable();
    }
  });

  // Delegate clicks on dynamic table rows and charts.
  document.addEventListener('click', (e) => {
    const more = e.target.closest('[data-more]');
    if (more) {
      toggleTask(more);
      return;
    }
    // External links inside clickable rows should NOT open inspector
    if (e.target.closest('[data-stop-row="true"]')) return;

    const cellBtn = e.target.closest('[data-cell-bm][data-cell-group]');
    if (cellBtn) {
      openCellModal(cellBtn.dataset.cellBm, cellBtn.dataset.cellGroup);
      return;
    }

    const inspTrigger = e.target.closest('[data-open-inspector]');
    if (inspTrigger) {
      if (inspTrigger.closest("dialog")) inspTrigger.closest("dialog").close();
      openInspector(inspTrigger.dataset.openInspector);
      return;
    }

    const monthBar = e.target.closest('.month-bar-group');
    if (monthBar?.dataset.selectMonth) {
      const m = monthBar.dataset.selectMonth;
      state.latest.selectedMonth = state.latest.selectedMonth === m ? null : m;
      hideTooltip();
      renderOverviewTable();
    }
  });

  // SVG Tooltip delegation
  document.addEventListener('mousemove', (e) => {
    const target = e.target.closest('[data-tooltip]');
    if (target) {
      showTooltip(target.dataset.tooltip, e.clientX, e.clientY);
    } else {
      hideTooltip();
    }
  });

  document.addEventListener('mouseleave', () => hideTooltip());

  // Modals close & backdrop click
  document.getElementById('inspector-close')?.addEventListener('click', closeInspector);
  document.getElementById('inspector-backdrop')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeInspector();
  });

  document.getElementById('cell-modal-close')?.addEventListener('click', closeCellModal);
  document.getElementById('cell-modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeCellModal();
  });

  // Copy permalink inside Inspector
  let copyTimer;
  document.getElementById('inspector-copy-link')?.addEventListener('click', async (e) => {
    const btn=e.currentTarget;
    const link=new URL(location.origin + location.pathname);
    link.searchParams.set('lang',state.lang);
    link.searchParams.set('benchmark',state.inspectorId);
    clearTimeout(copyTimer);
    try {
      await navigator.clipboard.writeText(link.href);
      btn.textContent=t('common.copied');
    } catch {
      window.prompt(cn('复制基准链接','Copy benchmark link'),link.href);
    }
    copyTimer=setTimeout(()=>{btn.textContent=t('inspector.copyLink');},1500);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if(e.key==='Tab' && (state.inspectorId || state.cellModalData)) {
      const panel=document.getElementById(state.cellModalData?'cell-modal':'inspector-drawer');
      const items=[...panel.querySelectorAll('a[href],button:not(:disabled),[tabindex="0"]')].filter(el=>el.getClientRects().length);
      const index=items.indexOf(document.activeElement);
      if(items.length && (index<0 || index===(e.shiftKey?0:items.length-1))) {
        e.preventDefault();
        items[e.shiftKey?items.length-1:0].focus();
      }
      return;
    }
    if (e.key === 'Escape') {
      if (state.cellModalData) {
        closeCellModal();
      } else if (state.inspectorId) {
        closeInspector();
      }
      return;
    }

    // Activate focused month bar with Enter or Space
    if ((e.key === 'Enter' || e.key === ' ') && e.target?.closest) {
      const mBar = e.target.closest('.month-bar-group');
      if (mBar?.dataset.selectMonth) {
        e.preventDefault();
        const m = mBar.dataset.selectMonth;
        state.latest.selectedMonth = state.latest.selectedMonth === m ? null : m;
        renderOverviewTable();
        return;
      }
    }

    const tag = document.activeElement?.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable;
    if (isTyping) return;

    if (e.key === '/' && !document.querySelector('.phone-sheet[open]')) {
      e.preventDefault();
      if(state.inspectorId || state.cellModalData) return;
      const inputId = state.activeTab==='overview' ? 'overview-search' : state.activeTab==='matrix' ? 'matrix-search' : 'directory-search';
      if (inputId) document.getElementById(inputId)?.focus();
    }
  });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
async function init() {
  bindEvents();

  const initialLang = getInitialLang();
  setLang(initialLang, false);

  const ok = await loadAllData();
  if (!ok) return;

  renderTelemetry();
  restoreView();
}

init();
