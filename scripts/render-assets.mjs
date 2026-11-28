/** Deterministic dual-theme bilingual SVG generator for README hero and overview strips. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { publicationWindow } from "./lib/publication.mjs";
import { loadRegistry } from "./lib/registry.mjs";
import { releaseDate } from "./lib/release-time.mjs";
import { loadAllResultSets } from "./lib/results.mjs";

const SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif";
const MONO =
  "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";

const THEMES = {
  light: {
    bgStart: "#FFFFFF",
    bgMid: "#F8FAFC",
    bgEnd: "#EEF2FF",
    washA: "#E0E7FF",
    washB: "#CCFBF1",
    border: "#E2E8F0",
    cardBg: "#FFFFFF",
    cardBorder: "#E2E8F0",
    insetBg: "#F8FAFC",
    insetBorder: "#E2E8F0",
    ink: "#0F172A",
    inkSub: "#475569",
    inkMuted: "#64748B",
    grid: "#E2E8F0",
    pillBg: "#EEF2FF",
    pillBorder: "#C7D2FE",
    pillInk: "#4338CA",
    chipBg: "#FFFFFF",
    chipBorder: "#CBD5E1",
    radarRing: "#4F46E5",
    radarAxis: "#64748B",
    radarSweepStart: "#4F46E5",
    radarSweepEnd: "#0D9488",
    memory: "#4F46E5",
    rag: "#0D9488",
    data: "#D97706",
    slateAccent: "#0284C7",
    barBase: "#93C5FD",
    barFill: "#4F46E5",
    barPeak: "#0D9488",
    trackBg: "#F1F5F9",
  },
  dark: {
    bgStart: "#0D1117",
    bgMid: "#111827",
    bgEnd: "#0F172A",
    washA: "#1E1B4B",
    washB: "#042F2E",
    border: "#30363D",
    cardBg: "#161B22",
    cardBorder: "#30363D",
    insetBg: "#0D1117",
    insetBorder: "#21262D",
    ink: "#F0F6FC",
    inkSub: "#94A3B8",
    inkMuted: "#8B949E",
    grid: "#21262D",
    pillBg: "#1E293B",
    pillBorder: "#334155",
    pillInk: "#7DD3FC",
    chipBg: "#161B22",
    chipBorder: "#30363D",
    radarRing: "#38BDF8",
    radarAxis: "#475569",
    radarSweepStart: "#38BDF8",
    radarSweepEnd: "#818CF8",
    memory: "#818CF8",
    rag: "#2DD4BF",
    data: "#FBBF24",
    slateAccent: "#38BDF8",
    barBase: "#334155",
    barFill: "#6366F1",
    barPeak: "#2DD4BF",
    trackBg: "#21262D",
  },
};

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderHeroSvg(lang, themeName, stats) {
  const t = THEMES[themeName];
  const zh = lang === "zh";
  const prefix = `hero-${lang}-${themeName}`;
  const title = zh
    ? "Agent Benchmark Radar — 双语实证评测基准雷达"
    : "Agent Benchmark Radar — Bilingual Evidence-First Benchmark Registry";
  const desc = zh
    ? `收录 ${stats.total} 个基准，覆盖 Agent Memory、RAG / 检索与 Data Agent，提供 ${stats.total * 2} 篇双语解读，发现扫描日期 ${stats.asOf}。`
    : `${stats.total} benchmarks across Agent Memory, RAG / Retrieval, and Data Agents, ${stats.total * 2} bilingual notes, discovery scan ${stats.asOf}.`;

  const eyebrow = zh
    ? "AGENT 评测雷达 · 双语实证库"
    : "AGENT EVALUATION RADAR · BILINGUAL";
  const eyebrowW = zh ? 228 : 268;
  const subtitle = zh
    ? "面向 Agent Memory、RAG / 检索与 Data Agent 的证据优先评测库，直达论文、代码与双语解读。"
    : "Evidence-first registry of Agent Memory, RAG / Retrieval, and Data Agent benchmarks — papers, code & notes.";

  const chips = [
    {
      x: 44,
      w: 176,
      accent: t.memory,
      value: String(stats.total),
      label: zh ? "收录基准" : "Benchmarks",
    },
    {
      x: 232,
      w: 222,
      accent: t.rag,
      value: "3",
      label: zh ? "领域 · 记忆 / 检索 / 数据" : "Domains · Memory / RAG / Data",
    },
    {
      x: 466,
      w: 184,
      accent: t.data,
      value: String(stats.total * 2),
      label: zh ? "篇双语解读" : "Bilingual Notes",
    },
    {
      x: 662,
      w: 196,
      accent: t.slateAccent,
      value: stats.asOf,
      label: zh ? "发现扫描" : "Discovery Scan",
    },
  ];

  // Right-side geometric radar coordinates
  const cx = 1022;
  const cy = 132;
  const rings = [42, 84, 126, 168];

  const chipMarkup = chips
    .map(
      (c) => `
    <g transform="translate(${c.x}, 174)">
      <rect x="0" y="0" width="${c.w}" height="54" rx="10" fill="${t.chipBg}" fill-opacity="${themeName === "light" ? "0.92" : "0.9"}" stroke="${t.chipBorder}" stroke-width="1"/>
      <rect x="1" y="11" width="3.5" height="32" rx="1.75" fill="${c.accent}"/>
      <text x="16" y="26" fill="${t.ink}" font-family="${MONO}" font-size="18" font-weight="700">${esc(c.value)}</text>
      <text x="16" y="44" fill="${t.inkMuted}" font-family="${SANS}" font-size="11.5" font-weight="500">${esc(c.label)}</text>
    </g>`,
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="260" viewBox="0 0 1200 260" role="img" aria-labelledby="${prefix}-title ${prefix}-desc">
  <title id="${prefix}-title">${esc(title)}</title>
  <desc id="${prefix}-desc">${esc(desc)}</desc>
  <defs>
    <clipPath id="${prefix}-clip">
      <rect x="0.5" y="0.5" width="1199" height="259" rx="14"/>
    </clipPath>
    <linearGradient id="${prefix}-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bgStart}"/>
      <stop offset="58%" stop-color="${t.bgMid}"/>
      <stop offset="100%" stop-color="${t.bgEnd}"/>
    </linearGradient>
    <radialGradient id="${prefix}-wash-a" cx="84%" cy="22%" r="48%">
      <stop offset="0%" stop-color="${t.washA}" stop-opacity="${themeName === "light" ? "0.85" : "0.65"}"/>
      <stop offset="100%" stop-color="${t.washA}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${prefix}-wash-b" cx="94%" cy="88%" r="42%">
      <stop offset="0%" stop-color="${t.washB}" stop-opacity="${themeName === "light" ? "0.7" : "0.5"}"/>
      <stop offset="100%" stop-color="${t.washB}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${prefix}-sweep" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.radarSweepStart}" stop-opacity="${themeName === "light" ? "0.14" : "0.22"}"/>
      <stop offset="100%" stop-color="${t.radarSweepEnd}" stop-opacity="0.01"/>
    </linearGradient>
    <pattern id="${prefix}-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1" fill="${t.radarAxis}" fill-opacity="${themeName === "light" ? "0.16" : "0.22"}"/>
    </pattern>
  </defs>

  <g clip-path="url(#${prefix}-clip)">
    <rect x="0" y="0" width="1200" height="260" fill="url(#${prefix}-bg)"/>
    <rect x="0" y="0" width="1200" height="260" fill="url(#${prefix}-wash-a)"/>
    <rect x="0" y="0" width="1200" height="260" fill="url(#${prefix}-wash-b)"/>
    <rect x="850" y="0" width="350" height="260" fill="url(#${prefix}-dots)"/>

    <!-- Radar geometry -->
    <g transform="translate(${cx}, ${cy})">
      <path d="M 0 0 L 0 -168 A 168 168 0 0 1 145.5 -84 Z" fill="url(#${prefix}-sweep)"/>
      ${rings
        .map(
          (r, i) =>
            `<circle cx="0" cy="0" r="${r}" fill="none" stroke="${t.radarRing}" stroke-opacity="${(themeName === "light" ? 0.16 : 0.24) - i * 0.025}" stroke-width="1" ${i % 2 === 1 ? 'stroke-dasharray="4 4"' : ""}/>`,
        )
        .join("\n      ")}
      <line x1="-180" y1="0" x2="180" y2="0" stroke="${t.radarAxis}" stroke-opacity="0.22" stroke-width="1"/>
      <line x1="0" y1="-180" x2="0" y2="180" stroke="${t.radarAxis}" stroke-opacity="0.22" stroke-width="1"/>
      <line x1="-120" y1="-120" x2="120" y2="120" stroke="${t.radarAxis}" stroke-opacity="0.12" stroke-width="1"/>
      <line x1="120" y1="-120" x2="-120" y2="120" stroke="${t.radarAxis}" stroke-opacity="0.12" stroke-width="1"/>

      <!-- Coordinate ticks -->
      <line x1="0" y1="-172" x2="0" y2="-164" stroke="${t.radarRing}" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="164" y1="0" x2="172" y2="0" stroke="${t.radarRing}" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="-172" y1="0" x2="-164" y2="0" stroke="${t.radarRing}" stroke-opacity="0.55" stroke-width="1.5"/>

      <!-- Domain signal blips -->
      <circle cx="-54" cy="-64" r="10" fill="${t.memory}" fill-opacity="0.16"/>
      <circle cx="-54" cy="-64" r="4.5" fill="${t.memory}"/>
      <circle cx="72" cy="-38" r="10" fill="${t.rag}" fill-opacity="0.16"/>
      <circle cx="72" cy="-38" r="4.5" fill="${t.rag}"/>
      <circle cx="28" cy="68" r="10" fill="${t.data}" fill-opacity="0.16"/>
      <circle cx="28" cy="68" r="4.5" fill="${t.data}"/>
      <circle cx="-88" cy="36" r="3" fill="${t.slateAccent}" fill-opacity="0.75"/>
      <circle cx="104" cy="42" r="2.5" fill="${t.rag}" fill-opacity="0.65"/>
      <circle cx="0" cy="0" r="4" fill="${t.radarRing}"/>

      <!-- Subtle axis labels -->
      <text x="-76" y="-82" fill="${t.inkMuted}" font-family="${MONO}" font-size="10" font-weight="600" text-anchor="middle">MEM · ${stats.areas["agent-memory"]}</text>
      <text x="94" y="-56" fill="${t.inkMuted}" font-family="${MONO}" font-size="10" font-weight="600" text-anchor="middle">RAG · ${stats.areas.rag}</text>
      <text x="58" y="88" fill="${t.inkMuted}" font-family="${MONO}" font-size="10" font-weight="600" text-anchor="middle">DATA · ${stats.areas["data-agent"]}</text>
    </g>

    <!-- Eyebrow pill -->
    <g transform="translate(44, 34)">
      <rect x="0" y="0" width="${eyebrowW}" height="26" rx="13" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <circle cx="14" cy="13" r="3.5" fill="${t.memory}"/>
      <text x="26" y="17" fill="${t.pillInk}" font-family="${SANS}" font-size="11" font-weight="700" letter-spacing="0.6">${esc(eyebrow)}</text>
    </g>

    <!-- Main wordmark -->
    <text x="44" y="108" fill="${t.ink}" font-family="${SANS}" font-size="40" font-weight="800" letter-spacing="-0.8">Agent Benchmark <tspan fill="${t.memory}">Radar</tspan></text>

    <!-- Subtitle -->
    <text x="44" y="142" fill="${t.inkSub}" font-family="${SANS}" font-size="15" font-weight="400">${esc(subtitle)}</text>

    <!-- Live Metric Chips -->
    ${chipMarkup}
  </g>

  <rect x="0.5" y="0.5" width="1199" height="259" rx="14" fill="none" stroke="${t.border}" stroke-width="1"/>
</svg>
`;
}

function renderOverviewSvg(lang, themeName, stats) {
  const t = THEMES[themeName];
  const zh = lang === "zh";
  const prefix = `overview-${lang}-${themeName}`;
  const title = zh
    ? "Agent Benchmark Radar 数据概览：领域分布、年度月度发布节奏与证据覆盖"
    : "Agent Benchmark Radar Overview: Domain Balance, Release Cadence, and Evidence Coverage";
  const desc = zh
    ? `Agent Memory ${stats.areas["agent-memory"]}、RAG ${stats.areas.rag}、Data Agents ${stats.areas["data-agent"]}；开源代码 ${stats.codeCount}、公开数据 ${stats.dataCount}、结构化结果 ${stats.resultCount}、双语解读 ${stats.total}。`
    : `Agent Memory ${stats.areas["agent-memory"]}, RAG ${stats.areas.rag}, Data Agents ${stats.areas["data-agent"]}; ${stats.codeCount} open code, ${stats.dataCount} public datasets, ${stats.resultCount} structured results, ${stats.total} bilingual notes.`;

  // Card 1: Domain Balance (x=0, w=384)
  const domains = [
    {
      key: "agent-memory",
      label: "Agent Memory",
      count: stats.areas["agent-memory"],
      color: t.memory,
    },
    {
      key: "rag",
      label: zh ? "RAG / Agentic 检索" : "RAG / Retrieval",
      count: stats.areas.rag,
      color: t.rag,
    },
    {
      key: "data-agent",
      label: "Data Agents",
      count: stats.areas["data-agent"],
      color: t.data,
    },
  ];
  const barTotalW = 340;
  let segX = 22;
  const segMarkup = domains
    .map((d, idx) => {
      const w =
        idx === domains.length - 1
          ? 22 + barTotalW - segX
          : Math.round((d.count / stats.total) * barTotalW);
      const gap = idx < domains.length - 1 ? 2 : 0;
      const rect = `<rect x="${segX}" y="54" width="${Math.max(4, w - gap)}" height="12" rx="3" fill="${d.color}"/>`;
      segX += w;
      return rect;
    })
    .join("\n      ");

  const domainRows = domains
    .map((d, idx) => {
      const y = 92 + idx * 34;
      const pct = Math.round((d.count / stats.total) * 100);
      const miniW = Math.round((d.count / stats.total) * 108);
      return `
      <g transform="translate(22, ${y})">
        <rect x="0" y="3" width="10" height="10" rx="2.5" fill="${d.color}"/>
        <text x="18" y="12" fill="${t.ink}" font-family="${SANS}" font-size="12.5" font-weight="600">${esc(d.label)}</text>
        <rect x="166" y="4" width="108" height="8" rx="4" fill="${t.trackBg}"/>
        <rect x="166" y="4" width="${miniW}" height="8" rx="4" fill="${d.color}"/>
        <text x="340" y="12" fill="${t.inkSub}" font-family="${MONO}" font-size="12" font-weight="600" text-anchor="end">${d.count} <tspan fill="${t.inkMuted}" font-weight="400">(${pct}%)</tspan></text>
      </g>`;
    })
    .join("");

  // Card 2: Year Release Cadence (x=400, w=408)
  const months = stats.cadenceMonths;
  const maxVal = Math.max(1, ...months.map((m) => m.count));
  const chartLeft = 22;
  const chartW = 364;
  const chartTop = 64;
  const chartBottom = 166;
  const chartH = chartBottom - chartTop;
  const slotW = chartW / Math.max(1, months.length);
  const barW = Math.min(24, Math.max(10, Math.floor(slotW * 0.62)));

  const barsMarkup = months
    .map((m, i) => {
      const h = m.count > 0 ? Math.max(4, Math.round((m.count / maxVal) * chartH)) : 2;
      const cx = chartLeft + i * slotW + slotW / 2;
      const bx = (cx - barW / 2).toFixed(1);
      const by = chartBottom - h;
      const isPeak = m.count === maxVal && m.count > 0;
      const fill = m.count === 0 ? t.trackBg : isPeak ? t.barPeak : t.barFill;
      return `
      <g>
        <rect x="${bx}" y="${by}" width="${barW}" height="${h}" rx="3" fill="${fill}" fill-opacity="${m.count === 0 ? "0.6" : "0.92"}"/>
        <text x="${cx.toFixed(1)}" y="${by - 5}" fill="${isPeak ? t.ink : t.inkMuted}" font-family="${MONO}" font-size="9.5" font-weight="${isPeak ? "700" : "500"}" text-anchor="middle">${m.count}</text>
        <text x="${cx.toFixed(1)}" y="182" fill="${t.inkMuted}" font-family="${MONO}" font-size="9.5" text-anchor="middle">${esc(m.month.slice(5))}</text>
      </g>`;
    })
    .join("");

  // Card 3: Evidence & Artifact Coverage (x=824, w=376)
  const pct = (n) => `${Math.round((n / stats.total) * 100)}%`;
  const covItems = [
    {
      col: 0,
      row: 0,
      accent: t.memory,
      value: String(stats.codeCount),
      badge: pct(stats.codeCount),
      label: zh ? "开源代码" : "Open Code",
    },
    {
      col: 1,
      row: 0,
      accent: t.rag,
      value: String(stats.dataCount),
      badge: pct(stats.dataCount),
      label: zh ? "公开数据集" : "Public Datasets",
    },
    {
      col: 0,
      row: 1,
      accent: t.data,
      value: String(stats.resultCount),
      badge: pct(stats.resultCount),
      label: zh ? "结构化结果" : "Structured Results",
    },
    {
      col: 1,
      row: 1,
      accent: t.slateAccent,
      value: String(stats.total),
      badge: "100%",
      label: zh ? "已核验双语解读" : "Bilingual Notes",
    },
  ];
  const covMarkup = covItems
    .map((item) => {
      const tx = 20 + item.col * 172;
      const ty = 54 + item.row * 68;
      return `
      <g transform="translate(${tx}, ${ty})">
        <rect x="0" y="0" width="164" height="58" rx="8" fill="${t.insetBg}" stroke="${t.insetBorder}" stroke-width="1"/>
        <circle cx="14" cy="18" r="3.5" fill="${item.accent}"/>
        <text x="24" y="23" fill="${t.ink}" font-family="${MONO}" font-size="18" font-weight="700">${esc(item.value)}</text>
        <text x="152" y="22" fill="${item.accent}" font-family="${MONO}" font-size="10.5" font-weight="600" text-anchor="end">${esc(item.badge)}</text>
        <text x="14" y="44" fill="${t.inkMuted}" font-family="${SANS}" font-size="11.5" font-weight="500">${esc(item.label)}</text>
      </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="210" viewBox="0 0 1200 210" role="img" aria-labelledby="${prefix}-title ${prefix}-desc">
  <title id="${prefix}-title">${esc(title)}</title>
  <desc id="${prefix}-desc">${esc(desc)}</desc>

  <!-- Card 1: Domain Balance -->
  <g transform="translate(0, 4)">
    <rect x="0.5" y="0.5" width="383" height="201" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1"/>
    <text x="22" y="30" fill="${t.ink}" font-family="${SANS}" font-size="13" font-weight="700" letter-spacing="0.3">${esc(zh ? "领域分布" : "DOMAIN BALANCE")}</text>
    <text x="362" y="30" fill="${t.inkMuted}" font-family="${MONO}" font-size="11.5" font-weight="600" text-anchor="end">${stats.total} ${esc(zh ? "项" : "total")}</text>
    <line x1="22" y1="41" x2="362" y2="41" stroke="${t.grid}" stroke-width="1"/>
    ${segMarkup}
    ${domainRows}
  </g>

  <!-- Card 2: Yearly Release Cadence -->
  <g transform="translate(400, 4)">
    <rect x="0.5" y="0.5" width="407" height="201" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1"/>
    <text x="22" y="30" fill="${t.ink}" font-family="${SANS}" font-size="13" font-weight="700" letter-spacing="0.3">${esc(zh ? `${stats.cadenceYear} 月度发布节奏` : `${stats.cadenceYear} RELEASE CADENCE`)}</text>
    <text x="386" y="30" fill="${t.inkMuted}" font-family="${MONO}" font-size="11.5" font-weight="600" text-anchor="end">${stats.cadenceTotal} ${esc(zh ? "项" : "releases")}</text>
    <line x1="22" y1="41" x2="386" y2="41" stroke="${t.grid}" stroke-width="1"/>
    <line x1="${chartLeft}" y1="${chartTop + Math.round(chartH / 2)}" x2="${chartLeft + chartW}" y2="${chartTop + Math.round(chartH / 2)}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="${chartLeft}" y1="${chartBottom}" x2="${chartLeft + chartW}" y2="${chartBottom}" stroke="${t.grid}" stroke-width="1"/>
    ${barsMarkup}
  </g>

  <!-- Card 3: Evidence & Artifact Coverage -->
  <g transform="translate(824, 4)">
    <rect x="0.5" y="0.5" width="375" height="201" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1"/>
    <text x="20" y="30" fill="${t.ink}" font-family="${SANS}" font-size="13" font-weight="700" letter-spacing="0.3">${esc(zh ? "证据与产物覆盖" : "EVIDENCE COVERAGE")}</text>
    <text x="356" y="30" fill="${t.inkMuted}" font-family="${MONO}" font-size="11.5" font-weight="600" text-anchor="end">${esc(zh ? "已核验" : "Verified")}</text>
    <line x1="20" y1="41" x2="356" y2="41" stroke="${t.grid}" stroke-width="1"/>
    ${covMarkup}
  </g>
</svg>
`;
}

function computeStats(records, period, results) {
  const areas = { "agent-memory": 0, rag: 0, "data-agent": 0 };
  let codeCount = 0;
  let dataCount = 0;
  const cadenceYear = String(period.asOf).slice(0, 4);
  const monthCounts = new Map();

  for (const r of records) {
    if (areas[r.area] !== undefined) areas[r.area] += 1;
    if (r.artifacts?.code) codeCount += 1;
    if (r.artifacts?.data) dataCount += 1;
    const d = releaseDate(r).date;
    if (d.startsWith(`${cadenceYear}-`)) {
      const ym = d.slice(0, 7);
      monthCounts.set(ym, (monthCounts.get(ym) || 0) + 1);
    }
  }

  const latestMonthNum = Math.max(
    Number(String(period.asOf).slice(5, 7)),
    ...[...monthCounts.keys()].map((ym) => Number(ym.slice(5, 7))),
  );
  const cadenceMonths = [];
  let cadenceTotal = 0;
  for (let m = 1; m <= latestMonthNum; m += 1) {
    const ym = `${cadenceYear}-${String(m).padStart(2, "0")}`;
    const count = monthCounts.get(ym) || 0;
    cadenceTotal += count;
    cadenceMonths.push({ month: ym, count });
  }

  return {
    total: records.length,
    asOf: period.asOf,
    areas,
    codeCount,
    dataCount,
    resultCount: results.size,
    cadenceYear,
    cadenceMonths,
    cadenceTotal,
  };
}

/**
 * Deterministically generate or verify all 8 dual-theme bilingual SVG assets.
 * @returns {{ files: string[], stale: string[] }}
 */
export function generateAssets(
  root,
  records,
  period,
  results,
  { check = false } = {},
) {
  const stats = computeStats(records, period, results);
  const outputs = new Map();

  for (const lang of ["zh", "en"]) {
    for (const theme of ["light", "dark"]) {
      outputs.set(
        `assets/hero-${lang}-${theme}.svg`,
        renderHeroSvg(lang, theme, stats),
      );
      outputs.set(
        `assets/overview-${lang}-${theme}.svg`,
        renderOverviewSvg(lang, theme, stats),
      );
    }
  }

  const stale = [];
  for (const [relPath, content] of outputs) {
    const absPath = resolve(root, relPath);
    const current = existsSync(absPath)
      ? readFileSync(absPath, "utf8").replace(/\r\n/g, "\n")
      : null;
    if (current !== content) {
      stale.push(relPath);
      if (!check) {
        mkdirSync(dirname(absPath), { recursive: true });
        writeFileSync(absPath, content, "utf8");
      }
    }
  }

  return { files: [...outputs.keys()], stale };
}

const isMain =
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const records = [...loadRegistry()];
  const results = loadAllResultSets();
  const period = publicationWindow();
  const check = process.argv.includes("--check");
  const { files, stale } = generateAssets(root, records, period, results, {
    check,
  });
  if (check && stale.length) {
    console.error("Stale SVG assets: " + stale.join(", "));
    process.exitCode = 1;
  } else {
    console.log(
      `SVG assets ${check ? "verified" : "updated"}: ${files.length} files (${records.length} benchmarks, scan ${period.asOf}).`,
    );
  }
}
