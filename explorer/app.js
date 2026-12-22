/**
 * Agent Benchmark Radar — Zero-Build Interactive Evaluation Explorer
 * Pure ES Modules · Zero external dependencies · Bilingual EN / 中文 · Light / Dark
 */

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
const SATURATION_TIER_RANK = { frontier: 0, climbing: 1, saturated: 2, unbounded: 3 };
const OVERVIEW_SORT_OPTIONS = [
  'tier-asc',
  'sat-asc',
  'sat-desc',
  'date-desc',
  'date-asc',
  'tested-asc',
  'citations-asc',
  'tested-desc',
  'citations-desc',
];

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
      subtitle: 'Filter benchmarks by domain, saturation tier, stage, evaluator, and open artifacts; inspect model-by-benchmark SOTA matrices and track method adoption with direct primary sources.',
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
      saturation: 'Saturation',
      stage: 'Stage',
      evaluator: 'Evaluator',
      quick: 'Quick',
      sortBy: 'Sort',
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
      solvedTag: 'solved',
      nativeLowerHint: 'Lower is better (native score)',
      unboundedNote: 'Unbounded / protocol',
      noScore: 'No structured score',
      kpiTitle: (f, c, s, u) =>
        `Frontier (<50%): ${f} · Climbing (50–80%): ${c} · Saturated (≥80%): ${s} · Unbounded: ${u}`,
    },
    sortOptions: {
      'tier-asc': 'Saturation Tier (Frontier → Saturated)',
      'sat-asc': 'Saturation % (Low → High)',
      'sat-desc': 'Saturation % (High → Low)',
      'date-desc': 'Release Date (Newest)',
      'date-asc': 'Release Date (Oldest)',
      'tested-desc': 'Tested Count',
      'tested-asc': 'Tested Count (Low → High)',
      'citations-desc': 'Citations',
      'citations-asc': 'Citations (Low → High)',
    },
    common: {
      resetFilters: 'Reset filters',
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
      showingOf: (a, b) => `Showing ${a} of ${b} benchmarks`,
      copied: 'Copied!',
    },
    overview: {
      searchPlaceholder: 'Search benchmark, capability, model, or method...',
      emptyTitle: 'No benchmarks match your filters',
      emptyBody: 'Try clearing a filter pill or broadening your search query.',
    },
    table: {
      benchmark: 'Benchmark',
      stage: 'Stage',
      summary: 'What it measures',
      artifacts: 'Artifacts',
      date: 'Date',
      citations: 'Citations',
      methods: 'Methods',
      tested: 'Results',
      scoreRange: 'Launch → Best',
      saturationScore: 'Saturation',
    },
    artifacts: {
      paper: 'Paper',
      repo: 'Repo',
      code: 'Code',
      data: 'Data',
      leaderboard: 'Board',
      project: 'Project',
      note: 'Note',
      rawJson: 'Results JSON',
    },
    matrix: {
      rows: 'Benchmarks',
      columns: 'Models',
      flagship: 'Flagship',
      allScored: 'All with Model Scores',
      allModels: 'All Models',
      openWeights: 'Open-Weights Only',
      filterRows: 'Filter rows...',
      caveat: "Each cell reports the best recorded score on that benchmark's primary track and native metric. Click any cell for exact model, method, split, date, and source paper. Scores are not averaged across incompatible metrics.",
      heatLow: 'Lower',
      heatHigh: 'Higher (%)',
      summary: (rows, cols, filled) => `${rows} benchmarks × ${cols} model groups · ${filled} recorded SOTA cells`,
      emptyTitle: 'No matrix cells match the active filters',
      emptyBody: 'Switch from Flagship to All with Model Scores or broaden the domain filter.',
      modelLeaderboardTitle: 'Individual Model Coverage Leaderboard',
      modelLeaderboardSub: 'Ranked by number of benchmarks with recorded evaluation entries.',
      searchModels: 'Search models or families...',
      colModel: 'Model',
      colFamily: 'Family',
      colGroup: 'Matrix Group',
      colCoverage: 'Benchmark Coverage',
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
      clickBarHint: 'Hover for details · Click any bar to open source',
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
      wAll: 'All',
      momentumTitle: 'Monthly Release Momentum',
      momentumSub: (count, peakMonth, peakCount) =>
        peakMonth
          ? `${count} releases in view · Peak: ${peakMonth} (${peakCount}) · Click any bar to filter by month`
          : `${count} releases in view`,
      gridHeading: (count, month) =>
        month ? `Benchmarks in ${month} (${count})` : `Newest Benchmarks (${count})`,
      dateLegend: '† marks historical date not yet classified as first public release; month-only dates retain source precision.',
      emptyTitle: 'No benchmarks in this window',
      emptyBody: 'Expand the time window or switch domain filters.',
      clearMonth: 'Clear month',
      readingNote: 'Reading Note',
      bestLabel: 'Best',
    },
    inspector: {
      copyLink: 'Copy Link',
      readNoteEn: 'Reading Note (EN)',
      readNoteZh: 'Reading Note (中文)',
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
      noScoresBody: 'Consult the bilingual reading note for paper-table evidence, experimental setup, and caveats.',
      citations: 'Citations',
      releaseProvenance: {
        first_public_at: 'Verified first public release',
        publication_at: 'Publication date',
        data_release_at: 'Data release date',
        legacy_recorded_at: 'Historical recorded date (†)',
      },
    },
    footer: {
      note: 'Zero-build static evaluation explorer · Evidence-first, never fabricated.',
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
      subtitle: '按领域、饱和度分层、演进阶段、验证方式与开源资产即时筛选基准；透视「模型 × 基准」SOTA 热力矩阵，并直达原始论文与结果快照。',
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
      saturation: '饱和度',
      stage: '阶段',
      evaluator: '验证方式',
      quick: '快捷筛选',
      sortBy: '排序',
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
      solvedTag: '已解',
      nativeLowerHint: '越低越好（原生分数）',
      unboundedNote: '无界 / 纯协议',
      noScore: '暂无结构化成绩',
      kpiTitle: (f, c, s, u) =>
        `前沿未解 (<50%): ${f} · 活跃攻坚 (50–80%): ${c} · 近饱和 (≥80%): ${s} · 无界/纯协议: ${u}`,
    },
    sortOptions: {
      'tier-asc': '饱和度分层（前沿 → 近饱和）',
      'sat-asc': '饱和度 %（低 → 高）',
      'sat-desc': '饱和度 %（高 → 低）',
      'date-desc': '发布时间（最新优先）',
      'date-asc': '发布时间（最早优先）',
      'tested-desc': '已测条目数（高 → 低）',
      'tested-asc': '已测条目数（低 → 高）',
      'citations-desc': '引用数（高 → 低）',
      'citations-asc': '引用数（低 → 高）',
    },
    common: {
      resetFilters: '重置筛选',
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
      showingOf: (a, b) => `显示 ${a} / ${b} 个基准`,
      copied: '已复制链接',
    },
    overview: {
      searchPlaceholder: '搜索基准名称、能力标签、模型或方法…',
      emptyTitle: '没有符合当前筛选条件的基准',
      emptyBody: '请尝试取消部分筛选标签或放宽搜索关键词。',
    },
    table: {
      benchmark: '基准名称',
      stage: '阶段',
      summary: '考察内容',
      artifacts: '开源资产',
      date: '发布时间',
      citations: '引用数',
      methods: '评测方法数',
      tested: '结果数',
      scoreRange: '首发基线 → 最高分',
      saturationScore: '饱和度',
    },
    artifacts: {
      paper: '论文',
      repo: '仓库',
      code: '代码',
      data: '数据',
      leaderboard: '榜单',
      project: '项目',
      note: '解读',
      rawJson: '结果 JSON',
    },
    matrix: {
      rows: '基准范围',
      columns: '模型范围',
      flagship: '旗舰基准',
      allScored: '全部含模型成绩',
      allModels: '全部模型组',
      openWeights: '仅开源权重',
      filterRows: '筛选基准行…',
      caveat: '每个单元格展示该基准主轨道原生指标下的最高已记录成绩。点击任意单元格可查看具体模型、方法、切分、日期与原始出处；不同指标与协议不可跨行简单求平均。',
      heatLow: '较低',
      heatHigh: '较高 (%)',
      summary: (rows, cols, filled) => `${rows} 个基准 × ${cols} 个模型组 · 共 ${filled} 个已记录 SOTA 单元格`,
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
      byBenchmark: '按基准查看',
      byMethod: '按方法 / 框架查看',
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
      clickBarHint: '悬停查看详情 · 点击任意柱条直达原始出处',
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
      momentumTitle: '月度发布趋势',
      momentumSub: (count, peakMonth, peakCount) =>
        peakMonth
          ? `当前窗口共 ${count} 项 · 峰值：${peakMonth}（${peakCount} 项）· 点击柱条可按月筛选`
          : `当前窗口共 ${count} 项`,
      gridHeading: (count, month) =>
        month ? `${month} 发布的基准（${count} 项）` : `最新收录基准（${count} 项）`,
      dateLegend: '† 表示历史记录日期、首发事件类型待复核；仅有月份时不补造具体日期。',
      emptyTitle: '该时间窗口内暂无匹配基准',
      emptyBody: '请扩大时间窗口或切换领域筛选。',
      clearMonth: '清除月份筛选',
      readingNote: '阅读笔记',
      bestLabel: '最高分',
    },
    inspector: {
      copyLink: '复制链接',
      readNoteEn: '英文解读',
      readNoteZh: '中文解读',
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
      noScoresBody: '请点击上方双语阅读笔记查看原文主表、实验设定与局限边界。',
      citations: '引用数',
      releaseProvenance: {
        first_public_at: '已核验最早公开版本',
        publication_at: '正式发表时间',
        data_release_at: '数据公开时间',
        legacy_recorded_at: '历史记录日期（†）',
      },
    },
    footer: {
      note: '零构建静态评测浏览器 · 实证优先，绝不编造数据。',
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
    openCodeData: false,
    hasScores: false,
    flagshipOnly: false,
    sort: 'tier-asc',
  },

  matrix: {
    domain: 'all',
    scope: 'flagship', // 'flagship' | 'all'
    weights: 'all', // 'all' | 'open'
    search: '',
    modelSearch: '',
    modelOpenOnly: false,
  },

  viz: {
    mode: 'benchmark', // 'benchmark' | 'method'
    search: '',
    domain: 'all',
    selectedBenchmarkId: null,
    selectedMethodId: null,
  },

  latest: {
    window: '6m', // '30d' | '90d' | '6m' | 'all'
    domain: 'all',
    selectedMonth: null,
  },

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

function heatLevel(pct) {
  if (pct == null || !Number.isFinite(pct)) return 'heat-2';
  if (pct >= 80) return 'heat-5';
  if (pct >= 65) return 'heat-4';
  if (pct >= 45) return 'heat-3';
  if (pct >= 25) return 'heat-2';
  return 'heat-1';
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

function safeSaturationTier(tier) {
  return SATURATION_TIERS.includes(tier) ? tier : 'unbounded';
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

function renderSaturationBadge(tier, compact = false) {
  const safeTier = safeSaturationTier(tier);
  const cls = compact ? `sat-badge sat-badge-sm sat-${safeTier}` : `sat-badge sat-${safeTier}`;
  return `<span class="${cls}">${escHtml(t(`saturation.badges.${safeTier}`))}</span>`;
}

function renderSaturationBar(bm) {
  const tier = safeSaturationTier(bm.saturationTier);
  const pct = bm.saturationPct;
  const track = bm.eval?.primary_track;
  const launch = bm.eval?.launch_baseline;
  const unit = track?.unit || '%';

  if (typeof pct !== 'number' || !Number.isFinite(pct)) {
    return `<div class="sat-bar-track is-unbounded" title="${escHtml(t('saturation.unboundedNote'))}"></div>`;
  }

  const clamped = Math.max(0, Math.min(100, pct));
  const barWidth = clamped === 0 ? 0 : Math.max(2, clamped);
  const launchPct = launch ? getNormalizedPct(launch, track) : null;
  const launchStr =
    launch && typeof launch.score === 'number' && Number.isFinite(launch.score)
      ? formatScore(launch.score, unit)
      : null;
  const launchTick =
    launchPct != null && launchStr
      ? `<span class="score-bar-launch-tick" style="left:${Math.max(0, Math.min(99, launchPct)).toFixed(1)}%" title="${escHtml(t('viz.launchBaseline'))}: ${escHtml(launchStr)}"></span>`
      : '';

  return `
    <div class="sat-bar-track">
      <span class="sat-bar-tick" style="left:50%" aria-hidden="true"></span>
      <span class="sat-bar-tick" style="left:80%" aria-hidden="true"></span>
      <div class="sat-bar-fill sat-${tier}" style="width:${barWidth.toFixed(1)}%"></div>
      ${launchTick}
    </div>
  `;
}

function domainLabel(area, short = false) {
  if (short) return t(`domains.short.${area}`);
  return t(`domains.${area}`);
}

function stageLabel(role) {
  return t(`stages.${role || 'frontier'}`);
}

const GITHUB_BLOB_BASE = 'https://github.com/H20Zhang/Agent-Benchmark-Radar/blob/main/';

function repoDocHref(relPath) {
  const host = typeof window !== 'undefined' && window.location ? window.location.hostname : '';
  if (host.endsWith('github.io')) {
    return `${GITHUB_BLOB_BASE}${relPath}`;
  }
  return `../${relPath}`;
}

function notePath(id, lang = state.lang) {
  return repoDocHref(`benchmarks/${encodeURIComponent(id)}${lang === 'en' ? '.en' : ''}.md`);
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

  const [evalRes, bmRes, zhRes, taxRes] = await Promise.allSettled([
    fetchJson(DATA_PATHS.evalSummary),
    fetchJson(DATA_PATHS.benchmarks),
    fetchJson(DATA_PATHS.zhLocales),
    fetchJson(DATA_PATHS.taxonomy),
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

    const zhSum = zhLocales?.[raw.id]?.summary || '';
    const artifacts = raw.artifacts || {};
    const hasOpenCodeData = Boolean((artifacts.code || artifacts.repo) && (artifacts.data || artifacts.dataset));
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
      raw.summary,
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
      zhSummary: zhSum,
      release,
      eval: ev,
      hasResults: Boolean(ev && (ev.has_results || entries.length > 0 || ev.best_recorded)),
      hasOpenCodeData,
      evaluators,
      citationCount,
      testedCount,
      methodCount,
      saturationPct,
      saturationTier,
      isFlagship,
      searchBlob: searchParts.filter(Boolean).join(' ').toLowerCase(),
    };

    enriched.push(record);
    state.byId.set(record.id, record);
  }

  // Sort default newest first
  enriched.sort((a, b) => b.release.date.localeCompare(a.release.date) || a.name.localeCompare(b.name));
  state.benchmarks = enriched;

  state.asOfDate = evalSummary?.generated_from_scan || (maxDate.length === 10 ? maxDate : '2026-11-17');

  // Default visualizer selection
  const scoredBms = getVisualizerBenchmarks();
  if (scoredBms.length > 0) {
    state.viz.selectedBenchmarkId = scoredBms[0].id;
  }
  const methods = getVisualizerMethods();
  if (methods.length > 0) {
    state.viz.selectedMethodId = methods[0].id;
  }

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

const queryOptions = { domain: AREAS, saturation: SATURATION_TIERS, stage: STAGES, evaluator: EVALUATORS, sort: OVERVIEW_SORT_OPTIONS };
const quickOptions = ['openCodeData', 'hasScores', 'flagshipOnly'];
const defaults = { ...state.overview };

function readFilters(params) {
  const f = state.overview;
  for (const [key, values] of Object.entries(queryOptions)) {
    const value = params.get(key);
    f[key] = values.includes(value) ? value : defaults[key];
  }
  for (const key of quickOptions) f[key] = params.get(key) === '1';
  f.search = params.get('q') || '';
  document.getElementById('overview-search').value = f.search;
  document.querySelector('.more-filters').open = f.stage !== 'all' || f.evaluator !== 'all' || quickOptions.some(k => f[k]);
}

function syncUrlParams() {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', state.lang);
    url.searchParams.set('tab', state.activeTab);
    if (state.inspectorId) {
      url.searchParams.set('benchmark', state.inspectorId);
    } else {
      url.searchParams.delete('benchmark');
    }
    for (const key of Object.keys(queryOptions)) {
      const value = state.overview[key];
      if (value === defaults[key]) url.searchParams.delete(key);
      else url.searchParams.set(key, value);
    }
    for (const key of quickOptions) {
      if (state.overview[key]) url.searchParams.set(key, '1');
      else url.searchParams.delete(key);
    }
    if (state.overview.search) url.searchParams.set('q', state.overview.search);
    else url.searchParams.delete('q');
    if (location.href !== url.href) window.history.replaceState(history.state, '', url);
  } catch {
    // ignore
  }
}

/* ==========================================================================
   KPI Telemetry Strip & Tab Counters
   ========================================================================== */
function renderTelemetry() {
  const totals = state.evalSummary?.totals || {};
  const withResults = totals.benchmarks_with_results ?? state.benchmarks.filter((b) => b.hasResults).length;
  const stamp = document.getElementById('scan-date');
  if (stamp) stamp.textContent = t('kpi.scanDate') + ' · ' + state.asOfDate;

  // Tab badge counts
  const setTabCount = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };
  setTabCount('tab-count-overview', state.benchmarks.length);
  const scoredWithGroups = state.benchmarks.filter(
    (b) => b.eval?.sota_by_group && Object.keys(b.eval.sota_by_group).length > 0
  ).length;
  setTabCount('tab-count-matrix', scoredWithGroups);
  setTabCount('tab-count-visualizer', withResults);
  const win6m = calendarWindow(state.asOfDate, 6);
  const recentCount = state.benchmarks.filter((b) => inReleaseWindow(b, win6m)).length;
  setTabCount('tab-count-latest', recentCount);
}

/* ==========================================================================
   TAB 1: Master Overview
   ========================================================================== */
function matchesOverviewFilters(bm, { ignoreSaturation = false, ignoreDomain = false } = {}) {
  const f = state.overview;
  const q = f.search.trim().toLowerCase();
  if (!ignoreDomain && f.domain !== 'all' && bm.area !== f.domain) return false;
  if (!ignoreSaturation && f.saturation !== 'all' && bm.saturationTier !== f.saturation) return false;
  if (f.stage !== 'all' && bm.evolution_role !== f.stage) return false;
  if (f.evaluator !== 'all' && !bm.evaluators.includes(f.evaluator)) return false;
  if (f.openCodeData && !bm.hasOpenCodeData) return false;
  if (f.hasScores && !bm.hasResults) return false;
  if (f.flagshipOnly && !bm.isFlagship) return false;
  if (q && !q.split(/\s+/).every(token => bm.searchBlob.includes(token))) return false;
  return true;
}

function renderOverviewFilters() {
  const domainEl = document.getElementById('filter-domain');
  if (domainEl) {
    const domainPool = state.benchmarks.filter((bm) => matchesOverviewFilters(bm, { ignoreDomain: true }));
    const counts = {
      all: domainPool.length,
      ...Object.fromEntries(AREAS.map((a) => [a, domainPool.filter((b) => b.area === a).length])),
    };
    domainEl.innerHTML = ['all', ...AREAS]
      .map((d) => {
        const isActive = state.overview.domain === d;
        const active = isActive ? ' is-active' : '';
        const dot = d === 'all' ? '' : `<span class="domain-dot ${d}"></span>`;
        const label = d === 'all' ? t('common.all') : domainLabel(d, true);
        return `<button type="button" class="pill-btn domain-${d}${active}" aria-pressed="${isActive}" data-filter-domain="${d}">${dot}${escHtml(label)} <span class="pill-count">${counts[d]}</span></button>`;
      })
      .join('');
  }

  const satEl = document.getElementById('filter-saturation');
  if (satEl) {
    const satPool = state.benchmarks.filter((bm) => matchesOverviewFilters(bm, { ignoreSaturation: true }));
    const satCounts = {
      all: satPool.length,
      frontier: 0,
      climbing: 0,
      saturated: 0,
      unbounded: 0,
    };
    for (const bm of satPool) {
      satCounts[safeSaturationTier(bm.saturationTier)] += 1;
    }
    satEl.innerHTML = ['all', ...SATURATION_TIERS]
      .map((tier) => {
        const isActive = state.overview.saturation === tier;
        const active = isActive ? ' is-active' : '';
        const label = tier === 'all' ? t('saturation.all') : t(`saturation.pills.${tier}`);
        return `<button type="button" class="pill-btn sat-${tier}${active}" aria-pressed="${isActive}" data-filter-saturation="${tier}">${escHtml(label)} <span class="pill-count">${satCounts[tier]}</span></button>`;
      })
      .join('');
  }

  const stageEl = document.getElementById('filter-stage');
  if (stageEl) {
    const presentStages = STAGES.filter((s) => s !== 'precursor' || state.benchmarks.some((b) => b.evolution_role === 'precursor'));
    stageEl.innerHTML = ['all', ...presentStages]
      .map((s) => {
        const active = state.overview.stage === s ? ' is-active' : '';
        return `<button type="button" class="pill-btn${active}" data-filter-stage="${s}">${escHtml(t(`stages.${s}`))}</button>`;
      })
      .join('');
  }

  const evalEl = document.getElementById('filter-evaluator');
  if (evalEl) {
    evalEl.innerHTML = ['all', ...EVALUATORS]
      .map((e) => {
        const active = state.overview.evaluator === e ? ' is-active' : '';
        const label = e === 'all' ? t('evaluators.all') : (state.facetLabels.get(e)?.[state.lang] || t(`evaluators.${e}`));
        return `<button type="button" class="pill-btn${active}" data-filter-evaluator="${e}">${escHtml(label)}</button>`;
      })
      .join('');
  }

  const togglesEl = document.getElementById('filter-toggles');
  if (togglesEl) {
    const items = [
      { key: 'openCodeData', label: t('filters.openCodeData'), on: state.overview.openCodeData },
      { key: 'hasScores', label: t('filters.hasScores'), on: state.overview.hasScores },
      { key: 'flagshipOnly', label: t('filters.flagshipOnly'), on: state.overview.flagshipOnly },
    ];
    togglesEl.innerHTML = items
      .map(
        (it) =>
          `<button type="button" class="pill-btn${it.on ? ' is-active' : ''}" aria-pressed="${it.on}" data-filter-toggle="${it.key}">${escHtml(it.label)}</button>`
      )
      .join('');
  }

  const sortEl = document.getElementById('overview-sort');
  if (sortEl) {
    const opts = OVERVIEW_SORT_OPTIONS.includes(state.overview.sort)
      ? OVERVIEW_SORT_OPTIONS
      : [state.overview.sort, ...OVERVIEW_SORT_OPTIONS];
    sortEl.innerHTML = opts
      .map((val) => `<option value="${escHtml(val)}">${escHtml(t(`sortOptions.${val}`))}</option>`)
      .join('');
    sortEl.value = state.overview.sort;
  }
}

function getFilteredOverview() {
  const sortKey = state.overview.sort;
  const query = state.overview.search.trim().toLowerCase();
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
    if (query) {
      const exact = x => x.id === query || x.name.toLowerCase() === query;
      if (exact(a) !== exact(b)) return exact(a) ? -1 : 1;
    }
    if (sortKey === 'tier-asc') {
      const ra = SATURATION_TIER_RANK[safeSaturationTier(a.saturationTier)];
      const rb = SATURATION_TIER_RANK[safeSaturationTier(b.saturationTier)];
      if (ra !== rb) return ra - rb;
      return cmpNullable(a.saturationPct, b.saturationPct, 1, a, b);
    }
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

function renderScoreCell(bm) {
  const ev = bm.eval;
  const best = ev?.best_recorded;
  const launch = ev?.launch_baseline;
  const track = ev?.primary_track;
  const unit = track?.unit || '%';
  const isLower = track?.direction === 'lower';
  const hasBest = best && typeof best.score === 'number' && Number.isFinite(best.score);
  const bestStr = hasBest ? formatScore(best.score, unit) : null;
  const launchStr =
    launch && typeof launch.score === 'number' && Number.isFinite(launch.score)
      ? formatScore(launch.score, unit)
      : null;
  const bestWho = hasBest ? best.method_name || best.model_display || '' : '';
  const hasPct = typeof bm.saturationPct === 'number' && Number.isFinite(bm.saturationPct);

  const pctReadout = hasPct
    ? `<span class="sat-pct-readout">${escHtml(formatSaturationPct(bm.saturationPct))}${isLower ? ` <span class="sat-solved-tag">${escHtml(t('saturation.solvedTag'))}</span>` : ''}</span>`
    : `<span class="sat-pct-readout is-muted">—</span>`;

  let scoreLineHtml = '';
  if (hasBest) {
    const launchPart = launchStr
      ? `<span class="score-launch">${escHtml(launchStr)}</span><span class="score-arrow">→</span>`
      : '';
    const nativeHint = `${t('saturation.nativeLowerHint')}${track?.metric_label ? ' · ' + track.metric_label : ''}`;
    const bestPart = isLower
      ? `<span class="native-dir-pill" title="${escHtml(nativeHint)}">↓ ${escHtml(bestStr)}</span>`
      : `<span class="score-best">${escHtml(bestStr)}</span>`;
    scoreLineHtml = `<div class="score-range-nums"><span class="score-range-left">${launchPart}${bestPart}</span></div>`;
  } else {
    scoreLineHtml = `<div class="score-range-nums"><span class="num-muted">${escHtml(t('saturation.noScore'))}</span></div>`;
  }

  const titleParts = [
    t(`saturation.pills.${safeSaturationTier(bm.saturationTier)}`),
    track?.metric_label || '',
    bestWho,
  ].filter(Boolean);

  return `
    <div class="score-range-cell" title="${escHtml(titleParts.join(' · '))}">
      <div class="sat-cell-head">
        ${renderSaturationBadge(bm.saturationTier, true)}
        ${pctReadout}
      </div>
      ${renderSaturationBar(bm)}
      ${scoreLineHtml}
      ${bestWho ? `<span class="score-best-sub">${escHtml(bestWho)}</span>` : ''}
    </div>
  `;
}

// Keep the shortlist independent of searches and filters. Only IDs stay on this device.
const picked = new Set();
function restorePicks() {
  try {
    const ids = JSON.parse(localStorage.getItem('abr-picks') || '[]');
    if (Array.isArray(ids)) for (const id of ids) if (state.byId.has(id)) picked.add(id);
  } catch { /* Private browsing can disable storage. */ }
}
function pickLabel(bm) {
  const selected = picked.has(bm.id);
  const verb = state.lang === 'zh'
    ? (selected ? '移出对比' : '加入对比')
    : (selected ? 'Remove from comparison' : 'Add to comparison');
  return verb + ' · ' + bm.name;
}
function pickAttributes(bm) {
  const label = escHtml(pickLabel(bm));
  return `aria-pressed="${picked.has(bm.id)}" title="${label}" aria-label="${label}"`;
}
function updateComparison() {
  const btn = document.getElementById('compare-open');
  btn.hidden = picked.size === 0;
  btn.textContent = (state.lang === 'zh' ? '对比' : 'Compare') + ' (' + picked.size + ')';
  const inspector = document.getElementById('inspector-pick');
  const bm = state.byId.get(inspector.dataset.pick);
  if (bm) setPickButton(inspector, bm);
}
function setPickButton(button, bm) {
  button.setAttribute('aria-pressed', String(picked.has(bm.id)));
  button.title = pickLabel(bm);
  button.setAttribute('aria-label', button.title);
}
function togglePick(id) {
  const bm = state.byId.get(id);
  if (!bm) return;
  if (picked.has(id)) picked.delete(id);
  else picked.add(id);
  try { localStorage.setItem('abr-picks', JSON.stringify([...picked])); } catch { /* session only */ }
  for (const button of document.querySelectorAll('[data-pick]')) {
    if (button.dataset.pick === id) setPickButton(button, bm);
  }
  updateComparison();
  const dialog = document.getElementById('comparison');
  if (dialog.open) {
    if (picked.size) renderComparison();
    else dialog.close();
  }
}
function renderComparison() {
  const zh = state.lang === 'zh';
  const records = [...picked].map(id => state.byId.get(id)).filter(Boolean);
  const title = zh ? '基准对比' : 'Compare benchmarks';
  document.getElementById('comparison-title').textContent = title + ' (' + records.length + ')';
  document.getElementById('compare-close').setAttribute('aria-label', zh ? '关闭' : 'Close');
  const fields = [
    [zh ? '领域' : 'Domain', b => escHtml(domainLabel(b.area, true))],
    [zh ? '任务' : 'Task', b => escHtml((zh && b.zhSummary) || b.summary || '—')],
    [zh ? '评测方式' : 'Evaluator', b => b.evaluators.map(k => escHtml(state.facetLabels.get(k)?.[state.lang] || k)).join(', ')],
    [zh ? '规模' : 'Scale', b => escHtml(b.scale || '')],
    [zh ? '主指标' : 'Metric', b => escHtml(b.eval?.primary_track?.metric_label || '')],
    [zh ? '收录最高表现' : 'Best recorded', b => {
      const track = b.eval?.primary_track, best = b.eval?.best_recorded;
      if (!Number.isFinite(best?.score)) return '—';
      return escHtml(formatScore(best.score, track?.unit || '')) + (track?.direction === 'lower' ? ' ↓' : '') +
        '<br>' + escHtml(best.method_name || best.model_display || '');
    }],
    [zh ? '资源' : 'Sources', b => extractArtifacts(b).map(a =>
      `<a href="${escHtml(a.url)}" target="_blank" rel="noopener noreferrer">${escHtml(t('artifacts.'+a.kind))}</a>`).join(' · ')],
  ];
  const columns = records.map(b => `<th scope="col"><button type="button" class="pick" data-pick="${escHtml(b.id)}" ${pickAttributes(b)}></button>
    <button type="button" class="bm-name-btn" data-open-inspector="${escHtml(b.id)}">${escHtml(b.name)}</button></th>`);
  const rows = fields.map(([label, value]) =>
    `<tr><th scope="row">${label}</th>${records.map(b => '<td>' + (value(b) || '—') + '</td>').join('')}</tr>`);
  document.getElementById('comparison-content').innerHTML = `
    <p>${zh ? '各列使用各自的评测协议和指标，分数不能直接横比。' : 'Scores use different metrics and protocols. Compare tasks and evaluation setups first.'}</p>
    <div class="compare-scroll"><table><thead><tr><th></th>${columns.join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
}

function renderOverviewTable() {
  syncUrlParams();
  updateComparison();
  const extra = document.querySelector('.more-filters summary');
  const f = state.overview;
  const count = Number(f.stage !== 'all') + Number(f.evaluator !== 'all') + quickOptions.filter(k => f[k]).length;
  extra.textContent = t('filters.more') + (count ? ' (' + count + ')' : '');
  renderOverviewFilters();
  const rows = getFilteredOverview();

  const countEl = document.getElementById('overview-count');
  if (countEl) countEl.textContent = t('common.showingOf', rows.length, state.benchmarks.length);

  const hasAnyFilter =
    Boolean(state.overview.search.trim()) ||
    state.overview.domain !== 'all' ||
    state.overview.saturation !== 'all' ||
    state.overview.stage !== 'all' ||
    state.overview.evaluator !== 'all' ||
    state.overview.openCodeData ||
    state.overview.hasScores ||
    state.overview.flagshipOnly || state.overview.sort !== defaults.sort;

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
    if (key === 'saturation' && (cur === 'tier-asc' || cur === 'sat-asc' || cur === 'sat-desc')) {
      ind.textContent = cur === 'sat-desc' ? '▼' : '▲';
    } else if (key === 'date' && (cur === 'date-desc' || cur === 'date-asc')) {
      ind.textContent = cur === 'date-asc' ? '▲' : '▼';
    } else if (key === 'citations' && (cur === 'citations-desc' || cur === 'citations-asc')) {
      ind.textContent = cur === 'citations-asc' ? '▲' : '▼';
    } else if (key === 'tested' && (cur === 'tested-desc' || cur === 'tested-asc')) {
      ind.textContent = cur === 'tested-asc' ? '▲' : '▼';
    } else {
      ind.textContent = '';
    }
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
  tbody.innerHTML = rows
    .map((bm) => {
      const sum = state.lang === 'zh' ? bm.zhSummary || bm.summary : bm.summary;
      const dateDisplay = bm.release.date + (bm.release.isLegacy ? '†' : '');
      const testedTitle = bm.testedCount
        ? `${t('common.entriesCount', bm.testedCount)} · ${t('common.methodsCount', bm.methodCount)}`
        : '';

      return `
        <tr class="is-clickable" data-open-inspector="${escHtml(bm.id)}">
          <td class="col-name sticky-col">
            <div class="bm-cell-title">
              <button type="button" class="pick" data-pick="${escHtml(bm.id)}" ${pickAttributes(bm)}></button>
              <div>
                <button type="button" class="bm-name-btn" data-open-inspector="${escHtml(bm.id)}">${escHtml(bm.name)}</button>
                <div class="bm-sub-meta">
                  <span class="domain-dot ${bm.area}"></span><span>${escHtml(domainLabel(bm.area, true))}</span>
                </div>
              </div>
            </div>
          </td>
          <td class="col-summary">
            <div class="summary-text">${escHtml(sum)}</div>
          </td>
          <td class="col-date">
            <span class="num-cell">${escHtml(dateDisplay)}</span>
          </td>
          <td class="col-methods">
            <span class="num-cell${bm.testedCount ? '' : ' num-muted'}"${testedTitle ? ` title="${escHtml(testedTitle)}"` : ''}>${bm.testedCount ? escHtml(formatNum(bm.testedCount)) : '—'}</span>
          </td>
          <td class="col-score">
            ${renderSaturationBar(bm)}
            <span class="num-cell">${Number.isFinite(bm.saturationPct) ? escHtml(formatSaturationPct(bm.saturationPct)) : '—'}</span>
          </td>
        </tr>
      `;
    })
    .join('');
}

/* ==========================================================================
   TAB 2: Model x Benchmark SOTA Matrix + Model Coverage Leaderboard
   ========================================================================== */
function renderMatrixView() {
  // Domain pills
  const domainEl = document.getElementById('matrix-domain-pills');
  if (domainEl) {
    domainEl.innerHTML = ['all', ...AREAS]
      .map((d) => {
        const active = state.matrix.domain === d ? ' is-active' : '';
        const dot = d === 'all' ? '' : `<span class="domain-dot ${d}"></span>`;
        const label = d === 'all' ? t('common.all') : domainLabel(d, true);
        return `<button type="button" class="pill-btn domain-${d}${active}" data-matrix-domain="${d}">${dot}${escHtml(label)}</button>`;
      })
      .join('');
  }

  // Segmented controls sync
  document.querySelectorAll('#matrix-scope-seg .seg-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.scope === state.matrix.scope);
  });
  document.querySelectorAll('#matrix-weights-seg .seg-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.weights === state.matrix.weights);
  });

  // Visible columns (matrix_groups)
  const cols = state.matrixGroups.filter((g) => (state.matrix.weights === 'open' ? Boolean(g.open_weights) : true));

  // Candidate rows
  const q = state.matrix.search.trim().toLowerCase();
  const rows = state.benchmarks.filter((bm) => {
    if (state.matrix.domain !== 'all' && bm.area !== state.matrix.domain) return false;
    const sota = bm.eval?.sota_by_group || {};
    const hasAnyCol = cols.some((g) => sota[g.id] && typeof sota[g.id].score === 'number');
    if (!hasAnyCol) return false;
    if (state.matrix.scope === 'flagship' && !bm.isFlagship) return false;
    if (q && !bm.name.toLowerCase().includes(q) && !bm.id.toLowerCase().includes(q)) return false;
    return true;
  });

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

  // Count per column coverage across visible rows
  let totalFilled = 0;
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
            <span class="matrix-col-sub">
              <span>${escHtml(g.family || '')}</span>
              ${g.open_weights ? `<span class="open-badge">${escHtml(t('common.openWeights'))}</span>` : ''}
              <span class="mono">(${colCounts[idx]})</span>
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

        // Find best score across visible columns for subtle highlight
        let bestVal = null;
        for (const g of cols) {
          const cell = sota[g.id];
          if (!cell || typeof cell.score !== 'number') continue;
          if (bestVal === null) bestVal = cell.score;
          else if (direction === 'lower' ? cell.score < bestVal : cell.score > bestVal) bestVal = cell.score;
        }

        const dirTag = direction === 'lower' ? ' ↓' : '';
        const metricHint = track?.metric_label ? `${track.metric_label}${dirTag}` : unit;

        const cellsHtml = cols
          .map((g) => {
            const cell = sota[g.id];
            if (!cell || typeof cell.score !== 'number') {
              return `<td class="heat-empty">·</td>`;
            }
            const pct = getNormalizedPct(cell, track);
            const hCls = heatLevel(pct);
            const isBest = bestVal !== null && cell.score === bestVal ? ' is-row-best' : '';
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
                  <span class="heat-score">${escHtml(formatScore(cell.score, unit))}</span>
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
                  <button type="button" class="bm-name-btn" data-open-inspector="${escHtml(bm.id)}">${escHtml(bm.name)}</button>
                  <div class="matrix-row-meta">${escHtml(metricHint)}</div>
                </div>
              </div>
            </td>
            ${cellsHtml}
          </tr>
        `;
      })
      .join('');
  }

  renderModelLeaderboard();
}

function renderModelLeaderboard() {
  const models = Array.isArray(state.evalSummary?.models) ? state.evalSummary.models : [];
  const q = state.matrix.modelSearch.trim().toLowerCase();
  const openOnly = state.matrix.modelOpenOnly;

  const openToggle = document.getElementById('model-lb-open-toggle');
  if (openToggle) {
    openToggle.setAttribute('aria-pressed', String(openOnly));
    openToggle.classList.toggle('is-active', openOnly);
  }

  const groupMap = new Map(state.matrixGroups.map((g) => [g.id, g.label]));

  const filtered = models
    .filter((m) => {
      if (openOnly && !m.open_weights) return false;
      if (q) {
        const hay = `${m.display || ''} ${m.id || ''} ${m.family || ''} ${m.matrix_group || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => (b.benchmark_count || 0) - (a.benchmark_count || 0) || String(a.display || '').localeCompare(String(b.display || '')));

  const tbody = document.getElementById('model-lb-tbody');
  const emptyEl = document.getElementById('model-lb-empty');
  if (!tbody || !emptyEl) return;

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    emptyEl.innerHTML = `<strong>${escHtml(t('matrix.modelEmptyTitle'))}</strong>${escHtml(t('matrix.modelEmptyBody'))}`;
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  const maxCov = Math.max(1, filtered[0].benchmark_count || 1);

  tbody.innerHTML = filtered
    .map((m, idx) => {
      const cov = m.benchmark_count || 0;
      const pct = Math.max(4, Math.round((cov / maxCov) * 100));
      const groupLbl = groupMap.get(m.matrix_group) || m.matrix_group || '—';
      const bmIds = Array.isArray(m.benchmarks) ? m.benchmarks : [];
      const chips = bmIds
        .slice(0, 8)
        .map((id) => {
          const bm = state.byId.get(id);
          return `<button type="button" class="bm-mini-chip" data-open-inspector="${escHtml(id)}">${escHtml(bm ? bm.name : id)}</button>`;
        })
        .join('');
      const more = bmIds.length > 8 ? `<span class="mini-tag">+${bmIds.length - 8}</span>` : '';

      return `
        <tr>
          <td class="col-rank num-cell">${idx + 1}</td>
          <td>
            <strong>${escHtml(m.display || m.id)}</strong>
            ${m.open_weights ? ` <span class="open-badge">${escHtml(t('common.openWeights'))}</span>` : ''}
          </td>
          <td>
            <span class="family-pill">
              <span class="family-dot" style="background:${familyColor(m.family)}"></span>
              ${escHtml(m.family || 'Other')}
            </span>
          </td>
          <td><span class="num-cell">${escHtml(groupLbl)}</span></td>
          <td>
            <div class="cov-bar-wrap">
              <div class="cov-bar-track"><div class="cov-bar-fill" style="width:${pct}%"></div></div>
              <span class="num-cell"><strong>${cov}</strong></span>
            </div>
          </td>
          <td>
            <div class="bm-link-chips">${chips}${more}</div>
          </td>
        </tr>
      `;
    })
    .join('');
}

/* ==========================================================================
   TAB 3: Paper / Method Adoption & Score Visualizer
   ========================================================================== */
function getVisualizerBenchmarks() {
  const q = state.viz.search.trim().toLowerCase();
  return state.benchmarks
    .filter((bm) => {
      if (!bm.hasResults) return false;
      if (state.viz.domain !== 'all' && bm.area !== state.viz.domain) return false;
      if (q && !bm.searchBlob.includes(q)) return false;
      return true;
    })
    .sort((a, b) => (b.methodCount || 0) - (a.methodCount || 0) || (b.eval?.entry_count || 0) - (a.eval?.entry_count || 0) || a.name.localeCompare(b.name));
}

function getVisualizerMethods() {
  const raw = Array.isArray(state.evalSummary?.methods) ? state.evalSummary.methods : [];
  const q = state.viz.search.trim().toLowerCase();
  return raw
    .filter((m) => {
      if (state.viz.domain !== 'all') {
        const hasDomain = (m.benchmarks || []).some((entry) => state.byId.get(entry.benchmark_id)?.area === state.viz.domain);
        if (!hasDomain) return false;
      }
      if (q) {
        const hay = `${m.name || ''} ${m.id || ''} ${(m.benchmarks || []).map((x) => x.benchmark_id).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => (b.benchmark_count || 0) - (a.benchmark_count || 0) || String(a.name || '').localeCompare(String(b.name || '')));
}

function renderVisualizerView() {
  // Mode segmented control
  document.querySelectorAll('#viz-mode-seg .seg-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.mode === state.viz.mode);
  });

  // Domain pills
  const domainEl = document.getElementById('viz-domain-pills');
  if (domainEl) {
    domainEl.innerHTML = ['all', ...AREAS]
      .map((d) => {
        const active = state.viz.domain === d ? ' is-active' : '';
        const dot = d === 'all' ? '' : `<span class="domain-dot ${d}"></span>`;
        const label = d === 'all' ? t('common.all') : domainLabel(d, true);
        return `<button type="button" class="pill-btn domain-${d}${active}" data-viz-domain="${d}">${dot}${escHtml(label)}</button>`;
      })
      .join('');
  }

  const listEl = document.getElementById('viz-list');
  const metaEl = document.getElementById('viz-list-meta');
  const canvasEl = document.getElementById('viz-canvas');
  if (!listEl || !metaEl || !canvasEl) return;

  if (state.viz.mode === 'benchmark') {
    const items = getVisualizerBenchmarks();
    metaEl.textContent = t('viz.rankedByEntries', items.length);

    if (items.length > 0 && !items.some((b) => b.id === state.viz.selectedBenchmarkId)) {
      state.viz.selectedBenchmarkId = items[0].id;
    }

    listEl.innerHTML = items
      .map((bm) => {
        const selected = bm.id === state.viz.selectedBenchmarkId ? ' is-selected' : '';
        const best = bm.eval?.best_recorded;
        const unit = bm.eval?.primary_track?.unit || '%';
        const sub = best && typeof best.score === 'number' ? formatScore(best.score, unit) : '—';
        return `
          <button type="button" class="selector-item${selected}" role="option" aria-selected="${bm.id === state.viz.selectedBenchmarkId}" data-viz-select-bm="${escHtml(bm.id)}">
            <div class="selector-item-main">
              <span class="domain-dot ${bm.area}"></span>
              <div>
                <div class="selector-item-name">${escHtml(bm.name)}</div>
                <div class="selector-item-sub">${escHtml(domainLabel(bm.area, true))} · ${escHtml(sub)}</div>
              </div>
            </div>
            <span class="selector-badge">${bm.eval?.entry_count ?? bm.methodCount}</span>
          </button>
        `;
      })
      .join('');

    const current = state.byId.get(state.viz.selectedBenchmarkId);
    if (current) {
      renderBenchmarkCanvas(canvasEl, current);
    } else {
      canvasEl.innerHTML = `<div class="canvas-card empty-state"><strong>${escHtml(t('viz.selectPromptTitle'))}</strong>${escHtml(t('viz.selectPromptBody'))}</div>`;
    }
  } else {
    const methods = getVisualizerMethods();
    metaEl.textContent = t('viz.rankedByAdoption', methods.length);

    if (methods.length > 0 && !methods.some((m) => m.id === state.viz.selectedMethodId)) {
      state.viz.selectedMethodId = methods[0].id;
    }

    listEl.innerHTML = methods
      .map((m) => {
        const selected = m.id === state.viz.selectedMethodId ? ' is-selected' : '';
        const bmPreview = (m.benchmarks || [])
          .slice(0, 2)
          .map((x) => state.byId.get(x.benchmark_id)?.name || x.benchmark_id)
          .join(', ');
        return `
          <button type="button" class="selector-item${selected}" role="option" aria-selected="${m.id === state.viz.selectedMethodId}" data-viz-select-method="${escHtml(m.id)}">
            <div class="selector-item-main">
              <div>
                <div class="selector-item-name">${escHtml(m.name || m.id)}</div>
                <div class="selector-item-sub">${escHtml(bmPreview)}</div>
              </div>
            </div>
            <span class="selector-badge">${m.benchmark_count || 0}</span>
          </button>
        `;
      })
      .join('');

    const currentMethod = methods.find((m) => m.id === state.viz.selectedMethodId);
    if (currentMethod) {
      renderMethodCanvas(canvasEl, currentMethod);
    } else {
      canvasEl.innerHTML = `<div class="canvas-card empty-state"><strong>${escHtml(t('viz.selectPromptTitle'))}</strong>${escHtml(t('viz.selectPromptBody'))}</div>`;
    }
  }
}

function renderScoreBarChartSvg(bm, compact = false) {
  const ev = bm.eval;
  const track = ev?.primary_track;
  const entries = Array.isArray(track?.entries) ? [...track.entries] : [];
  if (entries.length === 0) {
    return `<div class="empty-state">${escHtml(t('viz.noEntries'))}</div>`;
  }

  const direction = track.direction || 'higher';
  entries.sort((a, b) => {
    const as = typeof a.score === 'number' ? a.score : direction === 'lower' ? Infinity : -Infinity;
    const bs = typeof b.score === 'number' ? b.score : direction === 'lower' ? Infinity : -Infinity;
    return direction === 'lower' ? as - bs : bs - as;
  });

  const unit = track.unit || '%';
  const range = Array.isArray(track.range) && track.range.length === 2 ? track.range : null;
  const scores = entries.map((e) => e.score).filter((v) => typeof v === 'number' && Number.isFinite(v));
  const launch = ev?.launch_baseline;
  if (launch && typeof launch.score === 'number' && Number.isFinite(launch.score)) {
    scores.push(launch.score);
  }
  const minDomain = range ? range[0] : Math.min(0, ...scores);
  const maxDomain = range ? range[1] : Math.max(...scores, 1) * 1.08;
  const span = Math.max(1e-9, maxDomain - minDomain);

  const width = compact ? 680 : 860;
  const labelW = compact ? 200 : 250;
  const rightPad = unit.length > 2 ? 116 : 92;
  const plotW = width - labelW - rightPad;
  const topPad = launch && typeof launch.score === 'number' ? 38 : 26;
  const rowH = compact ? 31 : 35;
  const bottomPad = 24;
  const height = topPad + entries.length * rowH + bottomPad;

  const xScale = (val) => {
    const frac = Math.max(0, Math.min(1, (val - minDomain) / span));
    return labelW + frac * plotW;
  };

  // Grid ticks
  const tickCount = 4;
  const ticks = [];
  for (let i = 0; i <= tickCount; i += 1) {
    const v = minDomain + (span * i) / tickCount;
    const x = xScale(v);
    ticks.push({ v, x });
  }

  const gridSvg = ticks
    .map(
      (tk, idx) => `
      <line x1="${tk.x.toFixed(1)}" y1="${topPad - 4}" x2="${tk.x.toFixed(1)}" y2="${height - bottomPad}" stroke="var(--border)" stroke-width="1" ${idx === 0 ? '' : 'stroke-dasharray="3 3"'} />
      <text x="${tk.x.toFixed(1)}" y="${height - 7}" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10" text-anchor="middle">${escHtml(formatScore(tk.v, unit))}</text>
    `
    )
    .join('');

  // Launch baseline vertical line
  let launchSvg = '';
  if (launch && typeof launch.score === 'number' && Number.isFinite(launch.score)) {
    const lx = xScale(launch.score);
    const launchText = `${t('viz.launchBaseline')}: ${formatScore(launch.score, unit)}`;
    const anchor = lx > labelW + plotW * 0.65 ? 'end' : lx < labelW + 90 ? 'start' : 'middle';
    const tx = anchor === 'end' ? lx - 4 : anchor === 'start' ? lx + 4 : lx;
    launchSvg = `
      <g class="launch-ref-line">
        <line x1="${lx.toFixed(1)}" y1="${topPad - 10}" x2="${lx.toFixed(1)}" y2="${height - bottomPad}" stroke="var(--data)" stroke-width="1.8" stroke-dasharray="5 3" />
        <circle cx="${lx.toFixed(1)}" cy="${topPad - 10}" r="3" fill="var(--data)" />
        <text x="${tx.toFixed(1)}" y="${topPad - 17}" fill="var(--data-text)" font-family="var(--font-mono)" font-size="10" font-weight="700" text-anchor="${anchor}">${escHtml(launchText)}</text>
      </g>
    `;
  }

  // Bars
  const maxChars = compact ? 27 : 34;
  const rowsSvg = entries
    .map((entry, idx) => {
      const y = topPad + idx * rowH;
      const barY = y + 6;
      const barH = rowH - 13;
      const xEnd = typeof entry.score === 'number' ? xScale(entry.score) : labelW;
      const barW = Math.max(3, xEnd - labelW);
      const fill = familyColor(entry.model_family);

      const method = entry.method_name || entry.id || '—';
      const model = entry.model_display || '';
      const rawLabel = model && !method.toLowerCase().includes(model.toLowerCase()) ? `${method} · ${model}` : method;
      const truncLabel = rawLabel.length > maxChars ? `${rawLabel.slice(0, maxChars - 1)}…` : rawLabel;

      const src = safeUrl(entry.source);
      const scoreStr = formatScore(entry.score, unit);
      const openStroke = entry.open_weights ? ` stroke="var(--text)" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="3 2"` : '';

      const tipPayload = JSON.stringify({
        title: method,
        model: model || '—',
        family: entry.model_family || 'Other',
        open: Boolean(entry.open_weights),
        score: scoreStr,
        date: entry.date || '—',
        kind: entry.source_kind ? t(`viz.sourceKinds.${entry.source_kind}`) : '',
        hasSource: Boolean(src),
      });

      return `
        <g class="svg-bar-row" data-bar-url="${escHtml(src)}" data-tooltip="${escHtml(tipPayload)}" tabindex="0" role="button" aria-label="${escHtml(rawLabel)}: ${escHtml(scoreStr)}">
          <rect class="bar-bg-hover" x="0" y="${y}" width="${width}" height="${rowH}" rx="5" />
          <text x="8" y="${y + rowH / 2 + 3.5}" fill="var(--text-faint)" font-family="var(--font-mono)" font-size="10" font-weight="600">${idx + 1}</text>
          <text x="${labelW - 10}" y="${y + rowH / 2 + 3.5}" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="11.5" font-weight="600" text-anchor="end">${escHtml(truncLabel)}</text>
          <rect class="bar-rect" x="${labelW}" y="${barY}" width="${barW.toFixed(1)}" height="${barH}" rx="4" fill="${fill}" fill-opacity="0.88"${openStroke} />
          <text x="${(xEnd + 7).toFixed(1)}" y="${y + rowH / 2 + 4}" fill="var(--text)" font-family="var(--font-mono)" font-size="11.5" font-weight="700">${escHtml(scoreStr)}</text>
        </g>
      `;
    })
    .join('');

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
      ${launch && typeof launch.score === 'number' ? `<span class="legend-item"><span class="legend-dash"></span>${escHtml(t('viz.launchBaseline'))}</span>` : ''}
      ${hasOpen ? `<span class="legend-item">${escHtml(t('viz.openWeightsOutline'))}</span>` : ''}
      <span class="legend-item" style="margin-left:auto;font-weight:500;">${escHtml(t('viz.clickBarHint'))}</span>
    </div>
  `;

  return `
    ${legendHtml}
    <div class="svg-chart-wrap">
      <svg class="svg-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escHtml(bm.name)} primary track scores">
        ${gridSvg}
        ${rowsSvg}
        ${launchSvg}
      </svg>
    </div>
  `;
}

function renderBenchmarkCanvas(container, bm) {
  const ev = bm.eval;
  const track = ev?.primary_track;
  const entries = Array.isArray(track?.entries) ? [...track.entries] : [];
  const direction = track?.direction || 'higher';
  entries.sort((a, b) => (direction === 'lower' ? (a.score ?? Infinity) - (b.score ?? Infinity) : (b.score ?? -Infinity) - (a.score ?? -Infinity)));

  const statusKey = ev?.tracking_status || 'paper-snapshot';
  const trackLabel = track?.label?.[state.lang] || track?.label?.en || track?.track_id || '—';
  const unit = track?.unit || '%';

  const tableRows = entries
    .map((e, idx) => {
      const src = safeUrl(e.source);
      const kindLbl = e.source_kind ? t(`viz.sourceKinds.${e.source_kind}`) : '—';
      return `
        <tr>
          <td class="col-rank num-cell">${idx + 1}</td>
          <td><strong>${escHtml(e.method_name || e.id || '—')}</strong></td>
          <td>
            ${escHtml(e.model_display || '—')}
            ${e.open_weights ? ` <span class="open-badge">${escHtml(t('common.openWeights'))}</span>` : ''}
          </td>
          <td>
            <span class="family-pill">
              <span class="family-dot" style="background:${familyColor(e.model_family)}"></span>
              ${escHtml(e.model_family || 'Other')}
            </span>
          </td>
          <td class="num-cell"><strong>${escHtml(formatScore(e.score, unit))}</strong></td>
          <td class="num-cell">${escHtml(e.date || '—')}</td>
          <td><span class="mini-tag">${escHtml(kindLbl)}</span></td>
          <td>
            ${src ? `<a class="art-chip" href="${escHtml(src)}" target="_blank" rel="noopener noreferrer">${escHtml(t('common.source'))} ↗</a>` : '—'}
          </td>
        </tr>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="canvas-card">
      <div class="canvas-head">
        <div>
          <div class="pill-row">
            <span class="domain-badge ${bm.area}"><span class="domain-dot ${bm.area}"></span>${escHtml(domainLabel(bm.area))}</span>
            <span class="stage-badge ${escHtml(bm.evolution_role || 'frontier')}">${escHtml(stageLabel(bm.evolution_role))}</span>
            ${renderSaturationBadge(bm.saturationTier, true)}
            <span class="mini-tag">${escHtml(t(`viz.status.${statusKey}`))}</span>
          </div>
          <h2 class="canvas-title">${escHtml(bm.name)}</h2>
          <p class="section-sub">${escHtml(state.lang === 'zh' ? bm.zhSummary || bm.summary : bm.summary)}</p>
        </div>
        <div class="canvas-actions">
          <button type="button" class="btn-ghost btn-sm" data-open-inspector="${escHtml(bm.id)}">${escHtml(t('viz.inspectBtn'))}</button>
          <a class="btn-ghost btn-sm" href="${escHtml(rawResultPath(bm.id))}" target="_blank" rel="noopener noreferrer">${escHtml(t('viz.rawJsonBtn'))} ↗</a>
        </div>
      </div>

      ${
        track
          ? `
        <div class="track-meta-strip">
          <div class="track-meta-item"><span class="track-meta-label">${escHtml(t('viz.trackLabel'))}:</span><span class="track-meta-val">${escHtml(trackLabel)}</span></div>
          ${track.split ? `<div class="track-meta-item"><span class="track-meta-label">${escHtml(t('viz.splitLabel'))}:</span><span class="track-meta-val">${escHtml(track.split)}</span></div>` : ''}
          <div class="track-meta-item"><span class="track-meta-label">${escHtml(t('viz.metricLabel'))}:</span><span class="track-meta-val mono">${escHtml(track.metric_label || unit)} (${escHtml(unit)})</span></div>
          <div class="track-meta-item"><span class="track-meta-label">${escHtml(t('viz.directionLabel'))}:</span><span class="track-meta-val">${direction === 'lower' ? '↓ ' + escHtml(t('common.lowerBetter')) : '↑ ' + escHtml(t('common.higherBetter'))}</span></div>
          ${ev?.verified_at ? `<div class="track-meta-item"><span class="track-meta-label">${escHtml(t('viz.verifiedLabel'))}:</span><span class="track-meta-val mono">${escHtml(ev.verified_at)}</span></div>` : ''}
        </div>
      `
          : ''
      }

      ${renderScoreBarChartSvg(bm, false)}
    </div>

    <div class="canvas-card">
      <h3 class="section-title" style="margin-bottom:10px;">${escHtml(t('viz.comparabilityTitle'))}</h3>
      <div class="comparability-grid">
        <div class="evidence-box">
          <h4 class="evidence-box-title">${escHtml(t('viz.measurementStrength'))}</h4>
          <p>${escHtml(bm.measurement_strength || '—')}</p>
        </div>
        <div class="evidence-box">
          <h4 class="evidence-box-title">${escHtml(t('viz.coverageGap'))}</h4>
          <p>${escHtml(bm.coverage_gap || '—')}</p>
        </div>
      </div>
      ${
        Array.isArray(bm.confounders) && bm.confounders.length > 0
          ? `<div style="margin-top:12px;">
               <div class="evidence-box-title">${escHtml(t('viz.confounders'))}</div>
               <div class="confounder-list">${bm.confounders.map((c) => `<span class="confounder-chip">${escHtml(c)}</span>`).join('')}</div>
             </div>`
          : ''
      }
    </div>

    <div class="table-card">
      <div class="matrix-header-bar">
        <h3 class="section-title">${escHtml(t('viz.allEntriesTitle'))}</h3>
        <span class="result-counter">${escHtml(t('common.entriesCount', entries.length))}</span>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th class="col-rank">${escHtml(t('viz.colRank'))}</th>
              <th>${escHtml(t('viz.colMethod'))}</th>
              <th>${escHtml(t('viz.colModel'))}</th>
              <th>${escHtml(t('viz.colFamily'))}</th>
              <th>${escHtml(t('viz.colScore'))}</th>
              <th>${escHtml(t('viz.colDate'))}</th>
              <th>${escHtml(t('viz.colSourceKind'))}</th>
              <th>${escHtml(t('viz.colSource'))}</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderMethodChartSvg(method) {
  const rows = Array.isArray(method.benchmarks) ? method.benchmarks : [];
  if (rows.length === 0) return '';

  const width = 820;
  const labelW = 240;
  const rightPad = 120;
  const plotW = width - labelW - rightPad;
  const topPad = 14;
  const rowH = 34;
  const height = topPad + rows.length * rowH + 16;

  const domainFill = (area) => AREA_COLOR_VAR[area] || 'var(--memory)';

  const bars = rows
    .map((item, idx) => {
      const bm = state.byId.get(item.benchmark_id);
      const area = bm?.area || 'agent-memory';
      const name = bm?.name || item.benchmark_id;
      const track = bm?.eval?.primary_track;
      const pct = getNormalizedPct({ score: item.score }, track);
      const barW = pct != null ? Math.max(6, (pct / 100) * plotW) : Math.max(16, plotW * 0.35);
      const y = topPad + idx * rowH;
      const scoreStr = formatScore(item.score, item.unit || track?.unit || '');
      const src = safeUrl(item.source);
      const trunc = name.length > 30 ? `${name.slice(0, 29)}…` : name;

      const tipPayload = JSON.stringify({
        title: name,
        model: item.model_display || '—',
        family: domainLabel(area),
        score: scoreStr,
        date: '',
        kind: '',
        hasSource: Boolean(src),
      });

      return `
        <g class="svg-bar-row" data-bar-url="${escHtml(src)}" data-bar-bm="${escHtml(item.benchmark_id)}" data-tooltip="${escHtml(tipPayload)}" tabindex="0" role="button">
          <rect class="bar-bg-hover" x="0" y="${y}" width="${width}" height="${rowH}" rx="5" />
          <text x="${labelW - 10}" y="${y + rowH / 2 + 4}" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="11.5" font-weight="600" text-anchor="end">${escHtml(trunc)}</text>
          <rect class="bar-rect" x="${labelW}" y="${y + 7}" width="${barW.toFixed(1)}" height="${rowH - 14}" rx="4" fill="${domainFill(area)}" fill-opacity="${pct != null ? '0.88' : '0.45'}" />
          <text x="${(labelW + barW + 8).toFixed(1)}" y="${y + rowH / 2 + 4}" fill="var(--text)" font-family="var(--font-mono)" font-size="11.5" font-weight="700">${escHtml(scoreStr)}</text>
        </g>
      `;
    })
    .join('');

  return `
    <div class="svg-chart-wrap" style="margin-top:12px;">
      <svg class="svg-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escHtml(method.name)} cross-benchmark evaluations">
        <line x1="${labelW}" y1="${topPad}" x2="${labelW}" y2="${height - 12}" stroke="var(--border)" stroke-width="1" />
        ${bars}
      </svg>
    </div>
  `;
}

function renderMethodCanvas(container, method) {
  const evals = Array.isArray(method.benchmarks) ? method.benchmarks : [];
  const areaCounts = Object.fromEntries(AREAS.map((a) => [a, 0]));
  for (const item of evals) {
    const area = state.byId.get(item.benchmark_id)?.area;
    if (area && areaCounts[area] !== undefined) areaCounts[area] += 1;
  }

  const domainBadges = AREAS.filter((a) => areaCounts[a] > 0)
    .map((a) => `<span class="domain-badge ${a}"><span class="domain-dot ${a}"></span>${escHtml(domainLabel(a, true))} · ${areaCounts[a]}</span>`)
    .join('');

  const rowsHtml = evals
    .map((item) => {
      const bm = state.byId.get(item.benchmark_id);
      const area = bm?.area || 'agent-memory';
      const src = safeUrl(item.source);
      const unit = item.unit || bm?.eval?.primary_track?.unit || '';
      return `
        <tr>
          <td>
            <button type="button" class="bm-name-btn" data-open-inspector="${escHtml(item.benchmark_id)}">${escHtml(bm ? bm.name : item.benchmark_id)}</button>
          </td>
          <td><span class="domain-badge ${area}"><span class="domain-dot ${area}"></span>${escHtml(domainLabel(area, true))}</span></td>
          <td class="num-cell"><strong>${escHtml(formatScore(item.score, unit))}</strong></td>
          <td>${escHtml(item.model_display || '—')}</td>
          <td>
            <div class="artifact-chips">
              ${src ? `<a class="art-chip" href="${escHtml(src)}" target="_blank" rel="noopener noreferrer">${escHtml(t('common.source'))} ↗</a>` : ''}
              ${bm?.hasResults ? `<button type="button" class="art-chip" data-jump-viz-bm="${escHtml(item.benchmark_id)}">${escHtml(t('viz.byBenchmark'))}</button>` : ''}
            </div>
          </td>
        </tr>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="canvas-card">
      <div class="canvas-head">
        <div>
          <div class="pill-row">${domainBadges}</div>
          <h2 class="canvas-title">${escHtml(method.name || method.id)}</h2>
          <p class="section-sub">${escHtml(t('viz.methodAcross', method.benchmark_count || evals.length))}</p>
        </div>
      </div>
      <div class="caveat-strip" style="margin-top:12px;">
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.35" />
          <path d="M8 5v3.5M8 11h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        </svg>
        <span>${escHtml(t('viz.methodChartNote'))}</span>
      </div>
      ${renderMethodChartSvg(method)}
    </div>

    <div class="table-card">
      <div class="matrix-header-bar">
        <h3 class="section-title">${escHtml(t('viz.methodTableTitle'))}</h3>
        <span class="result-counter">${escHtml(t('common.benchmarksCount', evals.length))}</span>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escHtml(t('viz.colBenchmark'))}</th>
              <th>${escHtml(t('viz.colDomain'))}</th>
              <th>${escHtml(t('viz.colScore'))}</th>
              <th>${escHtml(t('viz.colModel'))}</th>
              <th>${escHtml(t('viz.colSource'))}</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </div>
  `;
}

/* ==========================================================================
   TAB 4: Latest Benchmarks Radar
   ========================================================================== */
function getLatestWindow() {
  if (state.latest.window === '30d') return dayWindow(state.asOfDate, 30);
  if (state.latest.window === '90d') return dayWindow(state.asOfDate, 90);
  if (state.latest.window === '6m') return calendarWindow(state.asOfDate, 6);
  return null;
}

function renderLatestView() {
  // Sync window segmented control
  document.querySelectorAll('#latest-window-seg .seg-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.window === state.latest.window);
  });

  // Domain pills
  const domainEl = document.getElementById('latest-domain-pills');
  if (domainEl) {
    domainEl.innerHTML = ['all', ...AREAS]
      .map((d) => {
        const active = state.latest.domain === d ? ' is-active' : '';
        const dot = d === 'all' ? '' : `<span class="domain-dot ${d}"></span>`;
        const label = d === 'all' ? t('common.all') : domainLabel(d, true);
        return `<button type="button" class="pill-btn domain-${d}${active}" data-latest-domain="${d}">${dot}${escHtml(label)}</button>`;
      })
      .join('');
  }

  const win = getLatestWindow();
  const inWindow = state.benchmarks.filter((bm) => {
    if (state.latest.domain !== 'all' && bm.area !== state.latest.domain) return false;
    return inReleaseWindow(bm, win);
  });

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

  // Cards grid
  const visibleCards = state.latest.selectedMonth
    ? inWindow.filter((bm) => monthKeyFromDate(bm.release.date) === state.latest.selectedMonth)
    : inWindow;

  const headingEl = document.getElementById('latest-grid-heading');
  if (headingEl) {
    headingEl.textContent = t('latest.gridHeading', visibleCards.length, state.latest.selectedMonth);
  }

  const gridEl = document.getElementById('latest-cards-grid');
  const emptyEl = document.getElementById('latest-empty');
  if (!gridEl || !emptyEl) return;

  if (visibleCards.length === 0) {
    gridEl.innerHTML = '';
    emptyEl.innerHTML = `<strong>${escHtml(t('latest.emptyTitle'))}</strong>${escHtml(t('latest.emptyBody'))}`;
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  gridEl.innerHTML = visibleCards
    .map((bm) => {
      const sum = state.lang === 'zh' ? bm.zhSummary || bm.summary : bm.summary;
      const dateStr = bm.release.date + (bm.release.isLegacy ? '†' : '');
      const arts = extractArtifacts(bm).slice(0, 3);
      const best = bm.eval?.best_recorded;
      const track = bm.eval?.primary_track;
      const unit = track?.unit || '%';
      const isLower = track?.direction === 'lower';
      const hasBest = best && typeof best.score === 'number' && Number.isFinite(best.score);
      const hasPct = typeof bm.saturationPct === 'number' && Number.isFinite(bm.saturationPct);

      const cardSatPct = hasPct
        ? `<span class="sat-pct-readout">${escHtml(formatSaturationPct(bm.saturationPct))}${isLower ? ` <span class="sat-solved-tag">${escHtml(t('saturation.solvedTag'))}</span>` : ''}</span>`
        : `<span class="sat-pct-readout is-muted">—</span>`;

      const bestMetricHtml = hasBest
        ? isLower
          ? `<span class="native-dir-pill" title="${escHtml(t('saturation.nativeLowerHint'))}${track?.metric_label ? ' · ' + escHtml(track.metric_label) : ''}">↓ ${escHtml(formatScore(best.score, unit))}</span>`
          : `<span>${escHtml(t('latest.bestLabel'))}: <strong>${escHtml(formatScore(best.score, unit))}</strong></span>`
        : '';

      const artLinks = arts
        .map((a) => `<a class="art-chip" href="${escHtml(a.url)}" target="_blank" rel="noopener noreferrer">${escHtml(t(`artifacts.${a.kind}`))}</a>`)
        .join('');

      return `
        <article class="bm-card ${bm.area}">
          <div class="bm-card-top">
            <span class="bm-card-date">${escHtml(dateStr)}</span>
            <div class="pill-row">
              <span class="domain-badge ${bm.area}"><span class="domain-dot ${bm.area}"></span>${escHtml(domainLabel(bm.area, true))}</span>
              <span class="stage-badge ${escHtml(bm.evolution_role || 'frontier')}">${escHtml(stageLabel(bm.evolution_role))}</span>
            </div>
          </div>
          <h3 class="bm-card-title">
            <button type="button" data-open-inspector="${escHtml(bm.id)}">${escHtml(bm.name)}</button>
          </h3>
          <p class="bm-card-summary">${escHtml(sum)}</p>
          <div class="bm-card-sat">
            <div class="sat-cell-head">
              ${renderSaturationBadge(bm.saturationTier, true)}
              ${cardSatPct}
            </div>
            ${renderSaturationBar(bm)}
          </div>
          <div class="bm-card-metrics">
            ${bm.citationCount != null ? `<span>${escHtml(t('table.citations'))}: <strong>${escHtml(formatNum(bm.citationCount))}</strong></span>` : ''}
            ${bestMetricHtml}
            ${bm.testedCount ? `<span>${escHtml(t('common.entriesCount', bm.testedCount))}</span>` : ''}
          </div>
          <div class="bm-card-footer">
            <div class="artifact-chips">${artLinks}</div>
            <a class="art-chip" href="${escHtml(notePath(bm.id))}" target="_blank" rel="noopener noreferrer">${escHtml(t('latest.readingNote'))} ↗</a>
          </div>
        </article>
      `;
    })
    .join('');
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
let returnFocus;
function openInspector(id, push = true) {
  const bm = state.byId.get(id);
  if (!bm) return;
  if (!state.inspectorId) {
    returnFocus = document.activeElement;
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

function closeInspector(fromHistory = false) {
  if (fromHistory !== true && history.state?.inspector) {
    history.back();
    return;
  }
  state.inspectorId = null;
  const backdrop = document.getElementById('inspector-backdrop');
  if (backdrop) backdrop.hidden = true;
  if (!state.cellModalData) document.body.style.overflow = '';
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  syncUrlParams();
}

function renderInspector(id) {
  const bm = state.byId.get(id);
  if (!bm) return;

  const headerMeta = document.getElementById('inspector-header-meta');
  const body = document.getElementById('inspector-body');
  if (!headerMeta || !body) return;

  document.getElementById('inspector-pick').dataset.pick = id;
  updateComparison();
  headerMeta.innerHTML = `
    <span class="domain-badge ${bm.area}"><span class="domain-dot ${bm.area}"></span>${escHtml(domainLabel(bm.area))}</span>
    <span class="stage-badge ${escHtml(bm.evolution_role || 'frontier')}">${escHtml(stageLabel(bm.evolution_role))}</span>
    ${renderSaturationBadge(bm.saturationTier, true)}
    ${bm.isFlagship ? `<span class="stage-badge">${escHtml(t('common.flagship'))} ★</span>` : ''}
  `;

  const mainSummary = state.lang === 'zh' ? bm.zhSummary || bm.summary : bm.summary;
  const dateDisplay = bm.release.date + (bm.release.isLegacy ? '†' : '');
  const provText = t(`inspector.releaseProvenance.${bm.release.field}`);

  const arts = extractArtifacts(bm);
  const artButtons = arts
    .map(
      (a) =>
        `<a class="inspector-link-btn" href="${escHtml(a.url)}" target="_blank" rel="noopener noreferrer">${escHtml(t(`artifacts.${a.kind}`))} ↗</a>`
    )
    .join('');

  // Facets localized via taxonomy.json
  const facetChips = [];
  if (bm.facet_assignments && typeof bm.facet_assignments === 'object') {
    for (const ids of Object.values(bm.facet_assignments)) {
      if (!Array.isArray(ids)) continue;
      for (const optId of ids) {
        const lbl = state.facetLabels.get(optId)?.[state.lang] || optId;
        facetChips.push(`<span class="tag-chip">${escHtml(lbl)}</span>`);
      }
    }
  }

  const citeUrl = safeUrl(bm.citations?.url);
  const citePart =
    bm.citationCount != null
      ? citeUrl
        ? `<a href="${escHtml(citeUrl)}" target="_blank" rel="noopener noreferrer" class="mono">${escHtml(t('inspector.citations'))}: <strong>${escHtml(formatNum(bm.citationCount))}</strong> ↗</a>`
        : `<span class="mono">${escHtml(t('inspector.citations'))}: <strong>${escHtml(formatNum(bm.citationCount))}</strong></span>`
      : '';

  const scoresSectionHtml = bm.hasResults
    ? `
      <div class="inspector-section">
        <div class="inspector-section-head">
          <h3 class="inspector-section-title">${escHtml(t('inspector.scoresSection'))}</h3>
          <button type="button" class="btn-ghost btn-sm" data-jump-viz-bm="${escHtml(bm.id)}">${escHtml(t('inspector.openInVisualizer'))} →</button>
        </div>
        <div class="evidence-box" style="padding:14px;">
          ${renderScoreBarChartSvg(bm, true)}
        </div>
      </div>
    `
    : `
      <div class="inspector-section">
        <h3 class="inspector-section-title">${escHtml(t('inspector.scoresSection'))}</h3>
        <div class="evidence-box">
          <strong>${escHtml(t('inspector.noScoresTitle'))}</strong>
          <p style="margin-top:4px;">${escHtml(t('inspector.noScoresBody'))}</p>
        </div>
      </div>
    `;

  body.innerHTML = `
    <div>
      <h2 class="inspector-title" id="inspector-title">${escHtml(bm.name)}</h2>
      <div class="inspector-meta-line">
        <span class="mono">${escHtml(dateDisplay)}</span>
        <span>·</span>
        <span>${escHtml(provText)}</span>
        ${citePart ? `<span>·</span>${citePart}` : ''}
      </div>
    </div>

    <div>
      <p class="inspector-summary">${escHtml(mainSummary)}</p>
    </div>

    <div class="inspector-links">
      <a class="inspector-link-btn is-primary" href="${escHtml(notePath(bm.id, state.lang))}" target="_blank" rel="noopener noreferrer">${escHtml(state.lang === 'zh' ? t('inspector.readNoteZh') : t('inspector.readNoteEn'))} ↗</a>
      ${bm.hasResults ? `<a class="inspector-link-btn" href="${escHtml(rawResultPath(bm.id))}" target="_blank" rel="noopener noreferrer">${escHtml(t('artifacts.rawJson'))} ↗</a>` : ''}
      ${artButtons}
    </div>

    <div class="inspector-sat-strip">
      ${renderScoreCell(bm)}
    </div>

    ${scoresSectionHtml}

    <details class="protocol-details">
      <summary>${state.lang === 'zh' ? '评测设置与局限' : 'Evaluation setup and limitations'}</summary>
    <div class="inspector-section">
      <div class="spec-grid">
        <div class="spec-card span-2">
          <div class="spec-label">${escHtml(t('inspector.scale'))}</div>
          <div class="spec-value">${escHtml(bm.scale || '—')}</div>
        </div>
        <div class="spec-card">
          <div class="spec-label">${escHtml(t('inspector.capabilities'))}</div>
          <div class="chip-list">${(bm.capabilities || []).map((c) => `<span class="tag-chip mono">${escHtml(c)}</span>`).join('') || '—'}</div>
        </div>
        <div class="spec-card">
          <div class="spec-label">${escHtml(t('inspector.environment'))}</div>
          <div class="chip-list">${(bm.environment || []).map((c) => `<span class="tag-chip mono">${escHtml(c)}</span>`).join('') || '—'}</div>
        </div>
        <div class="spec-card span-2">
          <div class="spec-label">${escHtml(t('inspector.protocol'))}</div>
          <div class="chip-list">${(bm.protocol || []).map((c) => `<span class="tag-chip mono">${escHtml(c)}</span>`).join('') || '—'}</div>
        </div>
        ${
          facetChips.length > 0
            ? `<div class="spec-card span-2">
                 <div class="spec-label">${escHtml(t('inspector.facets'))}</div>
                 <div class="chip-list">${facetChips.join('')}</div>
               </div>`
            : ''
        }
      </div>
    </div>

    <div class="inspector-section">
      <h3 class="inspector-section-title">${escHtml(t('inspector.evidenceSection'))}</h3>
      <div class="comparability-grid">
        <div class="evidence-box">
          <h4 class="evidence-box-title">${escHtml(t('viz.measurementStrength'))}</h4>
          <p>${escHtml(bm.measurement_strength || '—')}</p>
        </div>
        <div class="evidence-box">
          <h4 class="evidence-box-title">${escHtml(t('viz.coverageGap'))}</h4>
          <p>${escHtml(bm.coverage_gap || '—')}</p>
        </div>
      </div>
      ${
        Array.isArray(bm.confounders) && bm.confounders.length > 0
          ? `<div class="evidence-box">
               <h4 class="evidence-box-title">${escHtml(t('viz.confounders'))}</h4>
               <div class="confounder-list">${bm.confounders.map((c) => `<span class="confounder-chip">${escHtml(c)}</span>`).join('')}</div>
             </div>`
          : ''
      }
    </div>

    </details>
  `;
}

/* ==========================================================================
   Matrix Cell Evidence Modal
   ========================================================================== */
function openCellModal(bmId, groupId) {
  const bm = state.byId.get(bmId);
  const group = state.matrixGroups.find((g) => g.id === groupId);
  const cell = bm?.eval?.sota_by_group?.[groupId];
  if (!bm || !cell) return;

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
      <div class="kv-v">${escHtml(track?.split || '—')}</div>

      <div class="kv-k">${escHtml(t('matrix.cellDate'))}</div>
      <div class="kv-v mono">${escHtml(cell.date || bm.eval?.verified_at || '—')}</div>
    </div>

    <div class="cell-modal-actions">
      ${src ? `<a class="btn-primary" href="${escHtml(src)}" target="_blank" rel="noopener noreferrer">${escHtml(t('matrix.cellSourceBtn'))} ↗</a>` : ''}
      <button type="button" class="btn-ghost btn-sm" id="cell-inspect-bm">${escHtml(t('matrix.cellInspectBtn'))}</button>
      <button type="button" class="btn-ghost btn-sm" id="cell-viz-bm">${escHtml(t('matrix.cellVisualizeBtn'))}</button>
    </div>
  `;

  document.getElementById('cell-inspect-bm')?.addEventListener('click', () => {
    const id = data.bmId;
    closeCellModal();
    openInspector(id);
  });

  document.getElementById('cell-viz-bm')?.addEventListener('click', () => {
    const id = data.bmId;
    closeCellModal();
    jumpToVisualizerBenchmark(id);
  });
}

/* ==========================================================================
   Navigation & Cross-View Actions
   ========================================================================== */
function setActiveTab(tab, updateUrl = true) {
  const valid = ['overview', 'matrix', 'visualizer', 'latest'];
  state.activeTab = valid.includes(tab) ? tab : 'overview';

  document.querySelectorAll('#primary-tabs .tab-btn').forEach((btn) => {
    const isAct = btn.dataset.tab === state.activeTab;
    btn.classList.toggle('is-active', isAct);
    btn.setAttribute('aria-selected', String(isAct));
  });

  document.querySelectorAll('.tab-panel').forEach((panel) => {
    const isAct = panel.id === `panel-${state.activeTab}`;
    panel.classList.toggle('is-active', isAct);
    panel.hidden = !isAct;
  });

  if (updateUrl) syncUrlParams();
  renderActiveTab();
}

function jumpToVisualizerBenchmark(bmId) {
  if (state.inspectorId) {
    history.replaceState(null, '', location.href);
    closeInspector(true);
  }
  state.viz.mode = 'benchmark';
  state.viz.domain = 'all';
  state.viz.search = '';
  const searchInput = document.getElementById('viz-search');
  if (searchInput) searchInput.value = '';
  state.viz.selectedBenchmarkId = bmId;
  setActiveTab('visualizer');
}

function renderActiveTab() {
  if (state.activeTab === 'overview') renderOverviewTable();
  else if (state.activeTab === 'matrix') renderMatrixView();
  else if (state.activeTab === 'visualizer') renderVisualizerView();
  else if (state.activeTab === 'latest') renderLatestView();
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
function bindEvents() {
  document.getElementById('compare-open').addEventListener('click', () => {
    renderComparison();
    document.getElementById('comparison').showModal();
  });
  window.addEventListener('popstate', () => {
    const params = new URLSearchParams(location.search);
    const id = params.get('benchmark');
    if (state.byId.has(id)) openInspector(id, false);
    else if (state.inspectorId) closeInspector(true);
  });
  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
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
    if (btn?.dataset.tab && state.activeTab !== btn.dataset.tab) {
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
    state.overview.sort = defaults.sort;
    state.overview.domain = 'all';
    state.overview.saturation = 'all';
    state.overview.stage = 'all';
    state.overview.evaluator = 'all';
    state.overview.openCodeData = false;
    state.overview.hasScores = false;
    state.overview.flagshipOnly = false;
    if (ovSearch) ovSearch.value = '';
    renderOverviewTable();
  });

  document.getElementById('overview-sort')?.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val) {
      state.overview.sort = val;
      renderOverviewTable();
    }
  });

  document.getElementById('overview-filters')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.filterDomain) {
      state.overview.domain = btn.dataset.filterDomain;
      renderOverviewTable();
    } else if (btn.dataset.filterSaturation) {
      state.overview.saturation = btn.dataset.filterSaturation;
      renderOverviewTable();
    } else if (btn.dataset.filterStage) {
      state.overview.stage = btn.dataset.filterStage;
      renderOverviewTable();
    } else if (btn.dataset.filterEvaluator) {
      state.overview.evaluator = btn.dataset.filterEvaluator;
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
    if (col === 'saturation') {
      if (cur === 'tier-asc') state.overview.sort = 'sat-asc';
      else if (cur === 'sat-asc') state.overview.sort = 'sat-desc';
      else state.overview.sort = 'tier-asc';
    } else if (col === 'date') {
      state.overview.sort = cur === 'date-desc' ? 'date-asc' : 'date-desc';
    } else if (col === 'citations') {
      state.overview.sort = cur === 'citations-desc' ? 'citations-asc' : 'citations-desc';
    } else if (col === 'tested') {
      state.overview.sort = cur === 'tested-desc' ? 'tested-asc' : 'tested-desc';
    }
    renderOverviewTable();
  });

  // Tab 2: Matrix controls
  document.getElementById('matrix-domain-pills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-matrix-domain]');
    if (!btn) return;
    state.matrix.domain = btn.dataset.matrixDomain;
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

  document.getElementById('model-lb-search')?.addEventListener('input', (e) => {
    state.matrix.modelSearch = e.target.value;
    renderModelLeaderboard();
  });

  document.getElementById('model-lb-open-toggle')?.addEventListener('click', () => {
    state.matrix.modelOpenOnly = !state.matrix.modelOpenOnly;
    renderModelLeaderboard();
  });

  // Tab 3: Visualizer controls
  document.getElementById('viz-mode-seg')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mode]');
    if (!btn) return;
    state.viz.mode = btn.dataset.mode;
    renderVisualizerView();
  });

  document.getElementById('viz-search')?.addEventListener('input', (e) => {
    state.viz.search = e.target.value;
    renderVisualizerView();
  });

  document.getElementById('viz-domain-pills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-viz-domain]');
    if (!btn) return;
    state.viz.domain = btn.dataset.vizDomain;
    renderVisualizerView();
  });

  document.getElementById('viz-list')?.addEventListener('click', (e) => {
    const bmBtn = e.target.closest('[data-viz-select-bm]');
    if (bmBtn) {
      state.viz.selectedBenchmarkId = bmBtn.dataset.vizSelectBm;
      renderVisualizerView();
      return;
    }
    const mBtn = e.target.closest('[data-viz-select-method]');
    if (mBtn) {
      state.viz.selectedMethodId = mBtn.dataset.vizSelectMethod;
      renderVisualizerView();
    }
  });

  // Tab 4: Latest controls
  document.getElementById('latest-window-seg')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-window]');
    if (!btn) return;
    state.latest.window = btn.dataset.window;
    state.latest.selectedMonth = null;
    renderLatestView();
  });

  document.getElementById('latest-domain-pills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-latest-domain]');
    if (!btn) return;
    state.latest.domain = btn.dataset.latestDomain;
    renderLatestView();
  });

  document.getElementById('latest-month-chip')?.addEventListener('click', (e) => {
    if (e.target.closest('#clear-month-btn')) {
      state.latest.selectedMonth = null;
      renderLatestView();
    }
  });

  // Global delegated clicks: inspector opener, cell modal opener, jump to visualizer, SVG bars & month bars
  document.addEventListener('click', (e) => {
    const pick = e.target.closest('[data-pick]');
    if (pick) {
      togglePick(pick.dataset.pick);
      return;
    }
    // External links inside clickable rows should NOT open inspector
    if (e.target.closest('[data-stop-row="true"]')) return;

    const jumpBtn = e.target.closest('[data-jump-viz-bm]');
    if (jumpBtn) {
      jumpToVisualizerBenchmark(jumpBtn.dataset.jumpVizBm);
      return;
    }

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

    const barRow = e.target.closest('.svg-bar-row');
    if (barRow) {
      const url = safeUrl(barRow.dataset.barUrl || '');
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      } else if (barRow.dataset.barBm) {
        openInspector(barRow.dataset.barBm);
      }
      return;
    }

    const monthBar = e.target.closest('.month-bar-group');
    if (monthBar?.dataset.selectMonth) {
      const m = monthBar.dataset.selectMonth;
      state.latest.selectedMonth = state.latest.selectedMonth === m ? null : m;
      hideTooltip();
      renderLatestView();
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
  document.getElementById('inspector-copy-link')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
      const link = new URL(location.origin + location.pathname);
      link.searchParams.set('lang', state.lang);
      link.searchParams.set('benchmark', state.inspectorId);
      await navigator.clipboard.writeText(link.href);
      const orig = btn.textContent;
      btn.textContent = t('common.copied');
      setTimeout(() => {
        btn.textContent = orig;
      }, 1500);
    } catch {
      // fallback: ignore silently
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (document.getElementById("comparison").open) return;
      if (state.cellModalData) {
        closeCellModal();
      } else if (state.inspectorId) {
        closeInspector();
      }
      return;
    }

    // Activate focused SVG bar / month bar with Enter or Space
    if ((e.key === 'Enter' || e.key === ' ') && e.target?.closest) {
      const bar = e.target.closest('.svg-bar-row');
      if (bar) {
        e.preventDefault();
        const url = safeUrl(bar.dataset.barUrl || '');
        if (url) {
          window.open(url, '_blank', 'noopener,noreferrer');
        } else if (bar.dataset.barBm) {
          openInspector(bar.dataset.barBm);
        }
        return;
      }
      const mBar = e.target.closest('.month-bar-group');
      if (mBar?.dataset.selectMonth) {
        e.preventDefault();
        const m = mBar.dataset.selectMonth;
        state.latest.selectedMonth = state.latest.selectedMonth === m ? null : m;
        renderLatestView();
        return;
      }
    }

    const tag = document.activeElement?.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable;
    if (isTyping) return;

    if (e.key === '/') {
      e.preventDefault();
      const inputId =
        state.activeTab === 'overview'
          ? 'overview-search'
          : state.activeTab === 'matrix'
            ? 'matrix-search'
            : state.activeTab === 'visualizer'
              ? 'viz-search'
              : null;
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

  const params = new URLSearchParams(window.location.search);
  const initialTab = params.get('tab') || (window.location.hash ? window.location.hash.slice(1) : 'overview');
  const initialBm = params.get('benchmark');
  readFilters(params);

  const ok = await loadAllData();
  if (!ok) return;

  renderTelemetry();
  restorePicks();
  setActiveTab(initialTab, false);
  syncUrlParams();

  if (initialBm && state.byId.has(initialBm)) {
    openInspector(initialBm, false);
  }
}

init();
