/** Deterministic dual-theme bilingual SVG generator for all 32 README visualization assets. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { publicationWindow } from "./lib/publication.mjs";
import { loadChineseSummaries } from "./lib/readme-localization.mjs";
import { loadRegistry } from "./lib/registry.mjs";
import {
  chronological,
  inReleaseWindow,
  isoDay,
  releaseDate,
} from "./lib/release-time.mjs";
import { loadAllResultSets } from "./lib/results.mjs";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif";
const MONO =
  "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";

const AREAS = [
  "agent-memory",
  "rag",
  "data-agent",
  "coding-swe",
  "computer-use",
  "tool-workflow",
];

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
    coding: "#2563EB",
    gui: "#DB2777",
    tool: "#65A30D",
    slateAccent: "#0284C7",
    barBase: "#93C5FD",
    barFill: "#4F46E5",
    barPeak: "#0D9488",
    trackBg: "#F1F5F9",
    memoryTint: "#EEF2FF",
    memoryBorder: "#C7D2FE",
    memoryText: "#3730A3",
    ragTint: "#F0FDFA",
    ragBorder: "#99F6E4",
    ragText: "#115E59",
    dataTint: "#FFFBEB",
    dataBorder: "#FDE68A",
    dataText: "#92400E",
    codingTint: "#EFF6FF",
    codingBorder: "#BFDBFE",
    codingText: "#1D4ED8",
    guiTint: "#FDF2F8",
    guiBorder: "#FBCFE8",
    guiText: "#9D174D",
    toolTint: "#F7FEE7",
    toolBorder: "#D9F99D",
    toolText: "#3F6212",
    badgeBg: "#F1F5F9",
    badgeBorder: "#CBD5E1",
    badgeInk: "#334155",
    roles: {
      foundation: { bg: "#EFF6FF", border: "#BFDBFE", ink: "#1D4ED8", bar: "#2563EB" },
      transition: { bg: "#F5F3FF", border: "#DDD6FE", ink: "#6D28D9", bar: "#7C3AED" },
      frontier: { bg: "#ECFDF5", border: "#A7F3D0", ink: "#047857", bar: "#059669" },
    },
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
    coding: "#60A5FA",
    gui: "#F472B6",
    tool: "#A3E635",
    slateAccent: "#38BDF8",
    barBase: "#334155",
    barFill: "#6366F1",
    barPeak: "#2DD4BF",
    trackBg: "#21262D",
    memoryTint: "#1E1B4B",
    memoryBorder: "#3730A3",
    memoryText: "#C7D2FE",
    ragTint: "#042F2E",
    ragBorder: "#115E59",
    ragText: "#99F6E4",
    dataTint: "#451A03",
    dataBorder: "#92400E",
    dataText: "#FDE68A",
    codingTint: "#172554",
    codingBorder: "#1E40AF",
    codingText: "#BFDBFE",
    guiTint: "#500724",
    guiBorder: "#9D174D",
    guiText: "#FBCFE8",
    toolTint: "#1A2E05",
    toolBorder: "#3F6212",
    toolText: "#D9F99D",
    badgeBg: "#21262D",
    badgeBorder: "#30363D",
    badgeInk: "#C9D1D9",
    roles: {
      foundation: { bg: "#172554", border: "#1E40AF", ink: "#93C5FD", bar: "#60A5FA" },
      transition: { bg: "#2E1065", border: "#5B21B6", ink: "#C4B5FD", bar: "#A78BFA" },
      frontier: { bg: "#022C22", border: "#065F46", ink: "#6EE7B7", bar: "#34D399" },
    },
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

function isWideChar(ch) {
  const code = ch.codePointAt(0) ?? 0;
  return (
    (code >= 0x1100 && code <= 0x115f) ||
    (code >= 0x2e80 && code <= 0x303e) ||
    (code >= 0x3040 && code <= 0xa4cf) ||
    (code >= 0xac00 && code <= 0xd7af) ||
    (code >= 0xf900 && code <= 0xfaff) ||
    (code >= 0xfe10 && code <= 0xfe6f) ||
    (code >= 0xff00 && code <= 0xff60) ||
    (code >= 0xffe0 && code <= 0xffe6)
  );
}

function visualUnits(str) {
  let total = 0;
  for (const ch of String(str ?? "")) {
    total += isWideChar(ch) ? 1.9 : 1.0;
  }
  return total;
}

function truncateVisual(str, maxUnits) {
  const text = String(str ?? "")
    .replace(/\s+/g, " ")
    .trim();
  if (visualUnits(text) <= maxUnits) return text;
  const budget = Math.max(2, maxUnits - 1.2);
  let acc = 0;
  let out = "";
  let nextChar = "";
  const chars = [...text];
  for (let i = 0; i < chars.length; i += 1) {
    const ch = chars[i];
    const u = isWideChar(ch) ? 1.9 : 1.0;
    if (acc + u > budget) {
      nextChar = ch;
      break;
    }
    out += ch;
    acc += u;
  }
  // If we cut mid-ASCII-word, snap back to the last word boundary when it keeps >= 65% of budget
  if (
    /[A-Za-z0-9]/.test(nextChar) &&
    /[A-Za-z0-9]$/.test(out)
  ) {
    const lastSpace = out.lastIndexOf(" ");
    if (lastSpace > 0 && visualUnits(out.slice(0, lastSpace)) >= budget * 0.65) {
      out = out.slice(0, lastSpace);
    }
  }
  out = out.replace(/[\s,.;:·、，；：/(-]+$/, "");
  return `${out}…`;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function extractArxivId(url) {
  const m = String(url ?? "").match(/arxiv\.org\/(?:abs|pdf|html)\/(\d{4}\.\d{4,5})/);
  return m ? m[1] : null;
}

function samePaperSource(urlA, urlB) {
  if (!urlA || !urlB) return false;
  if (urlA === urlB) return true;
  const idA = extractArxivId(urlA);
  const idB = extractArxivId(urlB);
  return Boolean(idA && idB && idA === idB);
}

function formatMatrixScore(score, primaryTrack) {
  if (!Number.isFinite(score)) return "—";
  const unit = String(primaryTrack?.unit ?? "");
  const metricLabel = String(primaryTrack?.metric_label ?? "");
  const range = primaryTrack?.range;
  const isPct = unit === "%" || metricLabel.includes("%");
  if (isPct) {
    return Math.abs(score - 100) < 0.05 ? "100%" : `${score.toFixed(1)}%`;
  }
  const isUnitInterval =
    Array.isArray(range) && range.length === 2 && range[0] >= -1 && range[1] <= 1;
  if (isUnitInterval || (Math.abs(score) <= 1.0001 && unit !== "points")) {
    if (Math.abs(score) > 0 && Math.abs(score) < 0.05) {
      return score.toFixed(3);
    }
    return score.toFixed(2);
  }
  return score.toFixed(1);
}

function compactMetricTag(primaryTrack) {
  if (!primaryTrack) return "";
  const raw = String(primaryTrack.metric_label ?? "").trim();
  const unit = String(primaryTrack.unit ?? "").trim();
  const dir = primaryTrack.direction === "lower" ? " ↓" : "";
  const lower = raw.toLowerCase();

  let label;
  if (/execution\s+accuracy/i.test(raw)) label = "Exec Acc %";
  else if (/deep\s+research\s+accuracy/i.test(raw)) label = "DR Acc %";
  else if (/equal-weighted\s+total\s+accuracy/i.test(raw)) label = "Total Acc %";
  else if (/two-judge\s+accuracy/i.test(raw)) label = "Judge Acc %";
  else if (/probe\s+accuracy/i.test(raw)) label = "Probe Acc %";
  else if (/hard\s+accuracy/i.test(raw)) label = "Hard Acc %";
  else if (/fine\s+acc/i.test(raw)) label = "Fine Acc %";
  else if (/^(overall|average|mean)?\s*accuracy(\s*\(%\))?$/i.test(raw)) label = "Acc %";
  else if (/any\s+medal/i.test(raw)) label = "Any Medal %";
  else if (/pass@1/i.test(raw)) label = "Pass@1 %";
  else if (/success\s+rate|mean\s+success|task\s+success/i.test(raw)) {
    label = unit === "%" || raw.includes("%") ? "Success %" : "Success";
  } else if (/weighted\s+average\s+number\s+match/i.test(raw)) label = "Num Match %";
  else if (/binary\s+memory-awareness/i.test(raw)) label = "Awareness %";
  else if (/fully-passed\s+score|fps/i.test(raw)) label = "FPS %";
  else if (/mixed\s+total\s+score/i.test(raw)) label = "Total pts";
  else if (/race\s+overall/i.test(raw)) label = "RACE pts";
  else if (/official\s+score/i.test(raw)) label = unit === "%" ? "Score %" : "Score";
  else if (/full\s+score\s*\(0–100\)/i.test(raw)) label = "Score (0–100)";
  else if (/overall\s+quantile/i.test(raw)) label = "Quantile";
  else if (/soft\s+f1/i.test(raw)) label = "Soft F1";
  else if (/macro\s+f1|macro-f1/i.test(raw)) label = "Macro F1";
  else if (/mean\s+answer\s+f1/i.test(raw)) label = "Answer F1";
  else if (/overall\s+f1|joint\s+f1/i.test(raw)) label = unit === "%" ? "F1 %" : "F1";
  else if (/α-ndcg@25/i.test(raw)) label = "α-nDCG@25";
  else if (/ndcg@10/i.test(raw)) label = "nDCG@10";
  else if (/avg@4/i.test(raw)) label = "avg@4 %";
  else if (/oa\s+percent/i.test(raw)) label = "OA %";
  else if (/message-wise/i.test(raw)) label = "Msg-wise %";
  else if (/p-tc/i.test(raw)) label = "P-TC %";
  else if (/constraint\s+recall|target\s+recall/i.test(raw)) label = "Recall %";
  else if (/state\s+score/i.test(raw)) label = "State %";
  else if (/attack\s+success|asr/i.test(raw)) label = "ASR %";
  else if (/ccl/i.test(raw)) label = "CCL %";
  else if (/insight\s+llama/i.test(raw)) label = "Insight (0–1)";
  else if (/mcq\s+em/i.test(raw)) label = "MCQ EM";
  else if (/choice\s+accuracy/i.test(raw)) label = "Acc (0–1)";
  else {
    const cleaned = raw.replace(/\s*\(%\)\s*/g, "").trim();
    const withUnit =
      unit === "%" && !cleaned.includes("%") && !lower.includes("percent")
        ? `${cleaned} %`
        : cleaned;
    label = truncateVisual(withUnit || unit || "Score", 15);
  }
  return `${label}${dir}`;
}

function cleanMatrixCellSubLabel(cell) {
  const method = String(cell?.method_name ?? "").trim();
  const model = String(cell?.model_display ?? "").trim();
  const hasModel = Boolean(model && model !== "—");
  if (
    !method ||
    method === "Direct / Base" ||
    method === "Direct" ||
    method === "Backbone ()" ||
    method === "overall" ||
    method.startsWith("Direct / Base ·")
  ) {
    return truncateVisual(hasModel ? model : "Direct", 14);
  }
  if (method.startsWith("Direct (") && method.endsWith(")")) {
    const inner = method.slice(8, -1).trim();
    return truncateVisual(inner || (hasModel ? model : "Direct"), 14);
  }
  const primary =
    method.includes(" · ") && visualUnits(method) > 14
      ? method.split(" · ")[0].trim()
      : method;
  return truncateVisual(primary, 14);
}

function parseHex(hex) {
  const clean = String(hex).replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function blendHex(fgHex, bgHex, alpha) {
  const [fr, fg, fb] = parseHex(fgHex);
  const [br, bg, bb] = parseHex(bgHex);
  return [
    Math.round(fr * alpha + br * (1 - alpha)),
    Math.round(fg * alpha + bg * (1 - alpha)),
    Math.round(fb * alpha + bb * (1 - alpha)),
  ];
}

function relativeLuminance([r, g, b]) {
  const toLin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

function cellTextColors(domainHex, baseHex, alpha) {
  const rgb = blendHex(domainHex, baseHex, alpha);
  const lum = relativeLuminance(rgb);
  const contrastWhite = 1.05 / (lum + 0.05);
  const contrastDark = (lum + 0.05) / 0.06;
  if (contrastWhite >= contrastDark) {
    return { primary: "#FFFFFF", secondary: "#E2E8F0" };
  }
  return { primary: "#0F172A", secondary: "#334155" };
}

function domainPalette(t, area) {
  if (area === "agent-memory") {
    return { color: t.memory, tint: t.memoryTint, border: t.memoryBorder, text: t.memoryText };
  }
  if (area === "rag") {
    return { color: t.rag, tint: t.ragTint, border: t.ragBorder, text: t.ragText };
  }
  if (area === "data-agent") {
    return { color: t.data, tint: t.dataTint, border: t.dataBorder, text: t.dataText };
  }
  if (area === "coding-swe") {
    return { color: t.coding, tint: t.codingTint, border: t.codingBorder, text: t.codingText };
  }
  if (area === "computer-use") {
    return { color: t.gui, tint: t.guiTint, border: t.guiBorder, text: t.guiText };
  }
  return { color: t.tool, tint: t.toolTint, border: t.toolBorder, text: t.toolText };
}

function domainLabel(area, lang, compact = false) {
  const zh = lang === "zh";
  if (compact) {
    if (area === "agent-memory") return zh ? "记忆" : "MEM";
    if (area === "rag") return zh ? "检索" : "RAG";
    if (area === "data-agent") return zh ? "数据" : "DATA";
    if (area === "coding-swe") return zh ? "编程" : "CODE";
    if (area === "computer-use") return zh ? "界面" : "GUI";
    return zh ? "工具" : "TOOL";
  }
  if (area === "agent-memory") return "Agent Memory";
  if (area === "rag") return zh ? "RAG / Agentic 检索" : "RAG / Agentic Retrieval";
  if (area === "data-agent") return "Data Agents";
  if (area === "coding-swe") return zh ? "Coding / SWE 代理" : "Coding & SWE Agents";
  if (area === "computer-use") return zh ? "Computer-Use / GUI 代理" : "Computer-Use & GUI Agents";
  return zh ? "Tool-Use 与企业工作流" : "Tool-Use & Enterprise Workflows";
}

function domainShortName(area, lang) {
  const zh = lang === "zh";
  if (area === "agent-memory") return "Agent Memory";
  if (area === "rag") return zh ? "RAG / 检索" : "RAG / Retrieval";
  if (area === "data-agent") return "Data Agents";
  if (area === "coding-swe") return "Coding & SWE";
  if (area === "computer-use") return "Computer-Use";
  return "Tool & Workflow";
}

function loadJsonFallback(root, relPath) {
  const primary = resolve(root, relPath);
  if (existsSync(primary)) {
    return JSON.parse(readFileSync(primary, "utf8"));
  }
  const fallback = resolve(REPO_ROOT, relPath);
  if (existsSync(fallback)) {
    return JSON.parse(readFileSync(fallback, "utf8"));
  }
  return null;
}

function safeChineseSummaries() {
  try {
    return loadChineseSummaries();
  } catch {
    return new Map();
  }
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
            `<circle cx="0" cy="0" r="${r}" fill="none" stroke="${t.radarRing}" stroke-opacity="${((themeName === "light" ? 0.16 : 0.24) - i * 0.025).toFixed(3)}" stroke-width="1" ${i % 2 === 1 ? 'stroke-dasharray="4 4"' : ""}/>`,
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

      <!-- Domain signal blips (6 digital-world agent domains) -->
      <circle cx="-54" cy="-64" r="10" fill="${t.memory}" fill-opacity="0.16"/>
      <circle cx="-54" cy="-64" r="4.5" fill="${t.memory}"/>
      <circle cx="72" cy="-54" r="10" fill="${t.rag}" fill-opacity="0.16"/>
      <circle cx="72" cy="-54" r="4.5" fill="${t.rag}"/>
      <circle cx="88" cy="24" r="9" fill="${t.data}" fill-opacity="0.16"/>
      <circle cx="88" cy="24" r="4" fill="${t.data}"/>
      <circle cx="22" cy="76" r="9" fill="${t.coding}" fill-opacity="0.16"/>
      <circle cx="22" cy="76" r="4" fill="${t.coding}"/>
      <circle cx="-68" cy="56" r="9" fill="${t.gui}" fill-opacity="0.16"/>
      <circle cx="-68" cy="56" r="4" fill="${t.gui}"/>
      <circle cx="-94" cy="-8" r="9" fill="${t.tool}" fill-opacity="0.16"/>
      <circle cx="-94" cy="-8" r="4" fill="${t.tool}"/>
      <circle cx="0" cy="0" r="4" fill="${t.radarRing}"/>

      <!-- Subtle axis labels -->
      <text x="-66" y="-80" fill="${t.inkMuted}" font-family="${MONO}" font-size="9.5" font-weight="600" text-anchor="middle">MEM · ${stats.areas["agent-memory"]}</text>
      <text x="90" y="-70" fill="${t.inkMuted}" font-family="${MONO}" font-size="9.5" font-weight="600" text-anchor="middle">RAG · ${stats.areas.rag}</text>
      <text x="112" y="42" fill="${t.inkMuted}" font-family="${MONO}" font-size="9.5" font-weight="600" text-anchor="middle">DATA · ${stats.areas["data-agent"]}</text>
      <text x="34" y="96" fill="${t.inkMuted}" font-family="${MONO}" font-size="9.5" font-weight="600" text-anchor="middle">CODE · ${stats.areas["coding-swe"]}</text>
      <text x="-84" y="76" fill="${t.inkMuted}" font-family="${MONO}" font-size="9.5" font-weight="600" text-anchor="middle">GUI · ${stats.areas["computer-use"]}</text>
      <text x="-112" y="-22" fill="${t.inkMuted}" font-family="${MONO}" font-size="9.5" font-weight="600" text-anchor="middle">TOOL · ${stats.areas["tool-workflow"]}</text>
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
  const safeTotal = Math.max(1, stats.total);
  const title = zh
    ? "Agent Benchmark Radar 数据概览：领域分布、年度月度发布节奏与证据覆盖"
    : "Agent Benchmark Radar Overview: Domain Balance, Release Cadence, and Evidence Coverage";
  const desc = zh
    ? `Agent Memory ${stats.areas["agent-memory"]}、RAG ${stats.areas.rag}、Data Agents ${stats.areas["data-agent"]}；开源代码 ${stats.codeCount}、公开数据 ${stats.dataCount}、结构化结果 ${stats.resultCount}、双语解读 ${stats.total}。`
    : `Agent Memory ${stats.areas["agent-memory"]}, RAG ${stats.areas.rag}, Data Agents ${stats.areas["data-agent"]}; ${stats.codeCount} open code, ${stats.dataCount} public datasets, ${stats.resultCount} structured results, ${stats.total} bilingual notes.`;

  const activeDomains = AREAS.map((key) => ({
    key,
    label: domainShortName(key, lang),
    count: stats.areas[key] || 0,
    color: domainPalette(t, key).color,
  })).filter((d) => d.count > 0);
  const domains = activeDomains.length > 0 ? activeDomains : [
    { key: "agent-memory", label: "Agent Memory", count: 0, color: t.memory },
  ];
  const barTotalW = 340;
  let segX = 22;
  const segMarkup = domains
    .map((d, idx) => {
      const w =
        idx === domains.length - 1
          ? Math.max(4, 22 + barTotalW - segX)
          : Math.max(4, Math.round((d.count / safeTotal) * barTotalW));
      const gap = idx < domains.length - 1 ? 2 : 0;
      const rect = `<rect x="${segX}" y="54" width="${Math.max(2, w - gap)}" height="12" rx="3" fill="${d.color}"/>`;
      segX += w;
      return rect;
    })
    .join("\n      ");

  const compactRows = domains.length > 3;
  const domainRows = domains
    .map((d, idx) => {
      const y = compactRows ? 76 + idx * 19 : 92 + idx * 34;
      const pct = Math.round((d.count / safeTotal) * 100);
      const miniW = Math.round((d.count / safeTotal) * 108);
      const fs = compactRows ? "11" : "12.5";
      const mfs = compactRows ? "10.5" : "12";
      return `
      <g transform="translate(22, ${y})">
        <rect x="0" y="3" width="9" height="9" rx="2.5" fill="${d.color}"/>
        <text x="16" y="11" fill="${t.ink}" font-family="${SANS}" font-size="${fs}" font-weight="600">${esc(d.label)}</text>
        <rect x="166" y="4" width="108" height="7" rx="3.5" fill="${t.trackBg}"/>
        <rect x="166" y="4" width="${miniW}" height="7" rx="3.5" fill="${d.color}"/>
        <text x="340" y="11" fill="${t.inkSub}" font-family="${MONO}" font-size="${mfs}" font-weight="600" text-anchor="end">${d.count} <tspan fill="${t.inkMuted}" font-weight="400">(${pct}%)</tspan></text>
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
  const pct = (n) => `${Math.round((n / safeTotal) * 100)}%`;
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

function renderLatestRadarSvg(lang, themeName, stats) {
  const t = THEMES[themeName];
  const zh = lang === "zh";
  const prefix = `latest-radar-${lang}-${themeName}`;
  const months = stats.recentMonths;
  const latestSix = stats.latestSix;
  const maxMonthTotal = Math.max(1, ...months.map((m) => m.total));
  const yStep = maxMonthTotal <= 10 ? 5 : 10;
  const yMax = Math.max(yStep, Math.ceil(maxMonthTotal / yStep) * yStep);
  const yMid = Math.round(yMax / 2);

  const title = zh
    ? "最新基准视觉雷达与近 6 个月领域动量"
    : "Latest Benchmarks Visual Radar and 6-Month Domain Momentum";
  const desc = zh
    ? `近 6 个月共收录 ${stats.recentTotal} 项基准（Agent Memory ${stats.recentAreas["agent-memory"]}、RAG ${stats.recentAreas.rag}、Data Agents ${stats.recentAreas["data-agent"]}），并展示最新 6 项基准动态。`
    : `${stats.recentTotal} benchmarks in the recent 6-month window (Agent Memory ${stats.recentAreas["agent-memory"]}, RAG ${stats.recentAreas.rag}, Data Agents ${stats.recentAreas["data-agent"]}), alongside the 6 newest benchmarks.`;

  // Left Panel (x=0, w=540, h=322): 6-Month Stacked Domain Momentum Chart
  const chartLeft = 44;
  const chartRight = 516;
  const chartW = chartRight - chartLeft;
  const chartTop = 96;
  const chartBottom = 266;
  const chartH = chartBottom - chartTop;
  const slotW = chartW / Math.max(1, months.length);
  const barW = Math.min(36, Math.max(18, Math.floor(slotW * 0.56)));

  const clipDefs = [];
  const stackedBars = months
    .map((m, idx) => {
      const cx = chartLeft + idx * slotW + slotW / 2;
      const bx = Number((cx - barW / 2).toFixed(1));
      const totalH =
        m.total > 0
          ? Math.max(8, Math.round((m.total / yMax) * chartH))
          : 2;
      const topY = chartBottom - totalH;
      const isPeak = m.total === maxMonthTotal && m.total > 0;
      const labelShort = m.month.slice(2); // YY-MM

      if (m.total === 0) {
        return `
      <g>
        <rect x="${bx}" y="${chartBottom - 2}" width="${barW}" height="2" rx="1" fill="${t.trackBg}"/>
        <text x="${cx.toFixed(1)}" y="${chartBottom - 8}" fill="${t.inkMuted}" font-family="${MONO}" font-size="10.5" font-weight="500" text-anchor="middle">0</text>
        <text x="${cx.toFixed(1)}" y="${chartBottom + 18}" fill="${t.inkMuted}" font-family="${MONO}" font-size="10" text-anchor="middle">${esc(labelShort)}</text>
      </g>`;
      }

      const clipId = `${prefix}-bar-${idx}`;
      const r = Math.min(4.5, totalH / 2);
      const rightX = Number((bx + barW).toFixed(1));
      clipDefs.push(
        `<clipPath id="${clipId}"><path d="M ${bx} ${chartBottom} L ${bx} ${(topY + r).toFixed(1)} Q ${bx} ${topY} ${(bx + r).toFixed(1)} ${topY} L ${(rightX - r).toFixed(1)} ${topY} Q ${rightX} ${topY} ${rightX} ${(topY + r).toFixed(1)} L ${rightX} ${chartBottom} Z"/></clipPath>`,
      );

      // Stack order bottom -> top across all active domains
      const stackOrder = AREAS.map((key) => ({
        key,
        color: domainPalette(t, key).color,
        count: m[key] || 0,
      })).filter((s) => s.count > 0);

      let cursorY = chartBottom;
      const segRects = stackOrder
        .map((seg, sIdx) => {
          const isLast = sIdx === stackOrder.length - 1;
          const segH = isLast
            ? cursorY - topY
            : Math.max(2, Math.round((seg.count / m.total) * totalH));
          const y = cursorY - segH;
          cursorY = y;
          const sep =
            sIdx > 0
              ? `<line x1="${bx}" y1="${y + segH}" x2="${rightX}" y2="${y + segH}" stroke="${t.cardBg}" stroke-width="1"/>`
              : "";
          return `<rect x="${bx}" y="${y}" width="${barW}" height="${Math.max(1, segH)}" fill="${seg.color}" fill-opacity="0.93"/>${sep}`;
        })
        .join("\n          ");

      return `
      <g>
        <g clip-path="url(#${clipId})">
          ${segRects}
        </g>
        <text x="${cx.toFixed(1)}" y="${topY - 7}" fill="${isPeak ? t.ink : t.inkSub}" font-family="${MONO}" font-size="11" font-weight="${isPeak ? "700" : "600"}" text-anchor="middle">${m.total}</text>
        <text x="${cx.toFixed(1)}" y="${chartBottom + 18}" fill="${isPeak ? t.ink : t.inkMuted}" font-family="${MONO}" font-size="10" font-weight="${isPeak ? "700" : "500"}" text-anchor="middle">${esc(labelShort)}</text>
      </g>`;
    })
    .join("");

  const peakMonth =
    months.reduce(
      (best, cur) => (cur.total > best.total ? cur : best),
      months[0] || { month: stats.asOf.slice(0, 7), total: 0 },
    );

  const activeRecentLegend = AREAS.filter((k) => (stats.recentAreas[k] || 0) > 0);
  const legendCols = activeRecentLegend.length > 3 ? 3 : Math.max(1, activeRecentLegend.length);
  const legendMarkup = activeRecentLegend
    .map((key, idx) => {
      const col = idx % legendCols;
      const row = Math.floor(idx / legendCols);
      const x = 22 + col * 170;
      const y = activeRecentLegend.length > 3 ? 48 + row * 15 : 54;
      const color = domainPalette(t, key).color;
      const label = `${domainShortName(key, lang)} (${stats.recentAreas[key]})`;
      return `
      <g transform="translate(${x}, ${y})">
        <rect x="0" y="1" width="8.5" height="8.5" rx="2.5" fill="${color}"/>
        <text x="13" y="9" fill="${t.inkSub}" font-family="${SANS}" font-size="10" font-weight="600">${esc(label)}</text>
      </g>`;
    })
    .join("");

  const footerLeft = zh
    ? `峰值：${peakMonth.month}（${peakMonth.total} 项） · 窗口：${stats.recentStart} 至 ${stats.asOf}`
    : `Peak: ${peakMonth.month} (${peakMonth.total}) · Window: ${stats.recentStart} to ${stats.asOf}`;

  // Right Panel (x=558, w=642, h=322): Latest 6 Benchmarks Spotlight Feed
  const feedRows = latestSix
    .map((item, idx) => {
      const rowY = 48 + idx * 44;
      const pal = domainPalette(t, item.area);
      const pillLabel = domainLabel(item.area, lang, true);
      const pillW = zh ? 34 : 38;
      const nameX = 90 + pillW + 8;
      const displayName = truncateVisual(item.name, 28);

      // Artifact indicator badges (right-aligned from x=596)
      const badges = [];
      if (item.artifacts?.code) badges.push(zh ? "代码" : "Code");
      if (item.artifacts?.data) badges.push(zh ? "数据" : "Data");
      if (item.artifacts?.leaderboard) badges.push(zh ? "榜单" : "Board");
      if (badges.length === 0) badges.push(zh ? "论文" : "Paper");

      let badgeRight = 596;
      const badgeMarkup = [...badges]
        .reverse()
        .map((label) => {
          const bw = zh ? 32 : Math.max(36, Math.round(visualUnits(label) * 6.2 + 12));
          const bx = badgeRight - bw;
          badgeRight = bx - 4;
          const isPaperOnly = label === "Paper" || label === "论文";
          return `<rect x="${bx}" y="4.5" width="${bw}" height="15" rx="4" fill="${isPaperOnly ? t.cardBg : t.badgeBg}" stroke="${t.badgeBorder}" stroke-width="1"/><text x="${bx + bw / 2}" y="14.8" fill="${isPaperOnly ? t.inkMuted : t.badgeInk}" font-family="${SANS}" font-size="9.2" font-weight="600" text-anchor="middle">${esc(label)}</text>`;
        })
        .join("");

      const rawSummary = zh ? item.zhSummary || item.summary : item.summary;
      const clippedSummary = truncateVisual(rawSummary, 88);

      return `
      <g transform="translate(18, ${rowY})">
        <rect x="0" y="0" width="606" height="39" rx="7" fill="${t.insetBg}" stroke="${t.insetBorder}" stroke-width="1"/>
        <rect x="0.5" y="6" width="3.5" height="27" rx="1.75" fill="${pal.color}"/>
        <text x="13" y="15.5" fill="${t.inkMuted}" font-family="${MONO}" font-size="10.5" font-weight="600">${esc(item.date)}</text>
        <rect x="90" y="4.5" width="${pillW}" height="15" rx="4" fill="${pal.tint}" stroke="${pal.border}" stroke-width="1"/>
        <text x="${90 + pillW / 2}" y="14.8" fill="${pal.text}" font-family="${SANS}" font-size="9.2" font-weight="700" text-anchor="middle">${esc(pillLabel)}</text>
        <text x="${nameX}" y="16" fill="${t.ink}" font-family="${SANS}" font-size="12" font-weight="700">${esc(displayName)}</text>
        ${badgeMarkup}
        <text x="13" y="31.5" fill="${t.inkSub}" font-family="${SANS}" font-size="10.3" font-weight="400">${esc(clippedSummary)}</text>
      </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="330" viewBox="0 0 1200 330" role="img" aria-labelledby="${prefix}-title ${prefix}-desc">
  <title id="${prefix}-title">${esc(title)}</title>
  <desc id="${prefix}-desc">${esc(desc)}</desc>
  <defs>
    ${clipDefs.join("\n    ")}
  </defs>

  <!-- Left Panel: 6-Month Stacked Domain Momentum -->
  <g transform="translate(0, 4)">
    <rect x="0.5" y="0.5" width="539" height="321" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1"/>
    <text x="22" y="28" fill="${t.ink}" font-family="${SANS}" font-size="13" font-weight="700" letter-spacing="0.3">${esc(zh ? "近 6 个月领域动量" : "6-MONTH DOMAIN MOMENTUM")}</text>
    <text x="518" y="28" fill="${t.inkMuted}" font-family="${MONO}" font-size="11.5" font-weight="600" text-anchor="end">${stats.recentTotal} ${esc(zh ? "项基准" : "benchmarks")}</text>
    <line x1="22" y1="40" x2="518" y2="40" stroke="${t.grid}" stroke-width="1"/>
    ${legendMarkup}

    <!-- Horizontal gridlines & Y ticks -->
    <line x1="${chartLeft}" y1="${chartTop}" x2="${chartRight}" y2="${chartTop}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="${chartLeft - 8}" y="${chartTop + 3.5}" fill="${t.inkMuted}" font-family="${MONO}" font-size="9.5" text-anchor="end">${yMax}</text>
    <line x1="${chartLeft}" y1="${chartTop + Math.round(chartH / 2)}" x2="${chartRight}" y2="${chartTop + Math.round(chartH / 2)}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="${chartLeft - 8}" y="${chartTop + Math.round(chartH / 2) + 3.5}" fill="${t.inkMuted}" font-family="${MONO}" font-size="9.5" text-anchor="end">${yMid}</text>
    <line x1="${chartLeft}" y1="${chartBottom}" x2="${chartRight}" y2="${chartBottom}" stroke="${t.grid}" stroke-width="1"/>
    <text x="${chartLeft - 8}" y="${chartBottom + 3.5}" fill="${t.inkMuted}" font-family="${MONO}" font-size="9.5" text-anchor="end">0</text>

    <!-- Stacked monthly bars -->
    ${stackedBars}

    <!-- Footer caption -->
    <text x="22" y="307" fill="${t.inkMuted}" font-family="${SANS}" font-size="10.2" font-weight="500">${esc(footerLeft)}</text>
  </g>

  <!-- Right Panel: Latest 6 Benchmarks Spotlight -->
  <g transform="translate(558, 4)">
    <rect x="0.5" y="0.5" width="641" height="321" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1"/>
    <text x="20" y="28" fill="${t.ink}" font-family="${SANS}" font-size="13" font-weight="700" letter-spacing="0.3">${esc(zh ? "最新 6 项基准速览" : "LATEST 6 BENCHMARKS SPOTLIGHT")}</text>
    <text x="622" y="28" fill="${t.inkMuted}" font-family="${MONO}" font-size="11" font-weight="600" text-anchor="end">${esc(zh ? `发现扫描 ${stats.asOf}` : `Scan ${stats.asOf}`)}</text>
    <line x1="20" y1="40" x2="622" y2="40" stroke="${t.grid}" stroke-width="1"/>
    ${feedRows}
  </g>
</svg>
`;
}

function compactBenchChipName(name) {
  const clean = String(name ?? "").trim();
  const base = clean.includes(" / ") ? clean.split(" / ")[0].trim() : clean;
  return truncateVisual(base, 19);
}

function renderLandscapeSvg(lang, themeName, stats) {
  const t = THEMES[themeName];
  const zh = lang === "zh";
  const prefix = `landscape-${lang}-${themeName}`;
  const title = zh
    ? "三领域能力与演进全景图（基石 → 过渡 → 前沿）"
    : "3-Domain Capability and Evolution Landscape Map (Foundation to Frontier)";
  const desc = zh
    ? `覆盖 Agent Memory（${stats.areas["agent-memory"]}）、RAG / Agentic 检索（${stats.areas.rag}）与 Data Agents（${stats.areas["data-agent"]}）三个领域的四阶段评测演进路径。`
    : `Four-stage evaluation evolution across Agent Memory (${stats.areas["agent-memory"]}), RAG / Agentic Retrieval (${stats.areas.rag}), and Data Agents (${stats.areas["data-agent"]}).`;

  const roleLabels = zh
    ? { foundation: "基石", transition: "过渡", frontier: "前沿" }
    : { foundation: "Foundation", transition: "Transition", frontier: "Frontier" };

  const clipDefs = [];
  const pillars = stats.genealogyAreas
    .slice(0, 3)
    .map((area, pIdx) => {
      const px = pIdx * 406; // w=388, gap=18 -> 0, 406, 812
      const pal = domainPalette(t, area.id);
      const count = stats.areas[area.id] ?? 0;
      const clipId = `${prefix}-pillar-${pIdx}`;
      clipDefs.push(
        `<clipPath id="${clipId}"><rect x="0.5" y="0.5" width="387" height="351" rx="12"/></clipPath>`,
      );
      const thesisText = truncateVisual(area.thesis?.[lang] || area.thesis?.en || "", 58);

      const stagesMarkup = (area.stages || [])
        .slice(0, 4)
        .map((stage, sIdx) => {
          const sy = 70 + sIdx * 72; // 4 cards * 56h + 3 gaps * 16 = 272 -> y=70..342
          const role = stage.role || "frontier";
          const roleStyle = t.roles[role] || t.roles.frontier;
          const badgeText = roleLabels[role] || role;
          const badgeW = zh ? 34 : role === "foundation" ? 64 : role === "transition" ? 60 : 50;
          const labelX = 11 + badgeW + 8;
          const availLabelUnits = Math.floor((348 - labelX) / 5.9);
          const stageLabel = truncateVisual(
            stage.label?.[lang] || stage.label?.en || stage.id,
            availLabelUnits,
          );

          // Pack 2-3 benchmark chips cleanly on a single line inside x=11..345
          const resolvedNames = (stage.benchmarks || []).map(
            (id) => stats.nameById.get(id) || id,
          );
          const maxRight = 345;
          const chipGap = 5;
          const chosenChips = [];
          let curX = 11;
          for (let bIdx = 0; bIdx < resolvedNames.length; bIdx += 1) {
            const label = compactBenchChipName(resolvedNames[bIdx]);
            const w = Math.max(40, Math.round(visualUnits(label) * 5.8 + 14));
            const remaining = resolvedNames.length - (bIdx + 1);
            const reserveOverflow = remaining > 0 ? 30 : 0;
            if (curX + w + reserveOverflow <= maxRight && chosenChips.length < 3) {
              chosenChips.push({ x: curX, w, label });
              curX += w + chipGap;
            } else {
              break;
            }
          }
          const hiddenCount = resolvedNames.length - chosenChips.length;
          if (hiddenCount > 0 && curX + 26 <= maxRight) {
            chosenChips.push({
              x: curX,
              w: 26,
              label: `+${hiddenCount}`,
              isOverflow: true,
            });
          }

          const chipsSvg = chosenChips
            .map((chip) => {
              const fill = chip.isOverflow ? pal.tint : t.chipBg;
              const stroke = chip.isOverflow ? pal.border : t.chipBorder;
              const textFill = chip.isOverflow ? pal.text : t.inkSub;
              return `<rect x="${chip.x}" y="30" width="${chip.w}" height="19" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="1"/><text x="${chip.x + chip.w / 2}" y="42.5" fill="${textFill}" font-family="${SANS}" font-size="9.5" font-weight="600" text-anchor="middle">${esc(chip.label)}</text>`;
            })
            .join("");

          const arrowSvg =
            sIdx < 3
              ? `
      <g transform="translate(194, ${sy + 56})">
        <line x1="0" y1="2" x2="0" y2="12" stroke="${t.inkMuted}" stroke-opacity="0.55" stroke-width="1.4"/>
        <polyline points="-3.5,9 0,13 3.5,9" fill="none" stroke="${t.inkMuted}" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`
              : "";

          return `
      <g transform="translate(16, ${sy})">
        <rect x="0" y="0" width="356" height="56" rx="8" fill="${t.insetBg}" stroke="${t.insetBorder}" stroke-width="1"/>
        <rect x="0.5" y="10" width="3" height="36" rx="1.5" fill="${roleStyle.bar}"/>
        <rect x="11" y="7" width="${badgeW}" height="16" rx="4" fill="${roleStyle.bg}" stroke="${roleStyle.border}" stroke-width="1"/>
        <text x="${11 + badgeW / 2}" y="18" fill="${roleStyle.ink}" font-family="${SANS}" font-size="9.2" font-weight="700" text-anchor="middle">${esc(badgeText)}</text>
        <text x="${labelX}" y="18.8" fill="${t.ink}" font-family="${SANS}" font-size="11.2" font-weight="600">${esc(stageLabel)}</text>
        ${chipsSvg}
      </g>${arrowSvg}`;
        })
        .join("");

      return `
  <!-- Pillar ${pIdx + 1}: ${esc(area.id)} -->
  <g transform="translate(${px}, 4)">
    <g clip-path="url(#${clipId})">
      <rect x="0" y="0" width="388" height="352" fill="${t.cardBg}"/>
      <rect x="0" y="0" width="388" height="4.5" fill="${pal.color}"/>
    </g>
    <rect x="0.5" y="0.5" width="387" height="351" rx="12" fill="none" stroke="${t.cardBorder}" stroke-width="1"/>
    <text x="18" y="30" fill="${t.ink}" font-family="${SANS}" font-size="14" font-weight="700">${esc(domainLabel(area.id, lang, false))}</text>
    <rect x="322" y="15" width="48" height="20" rx="10" fill="${pal.tint}" stroke="${pal.border}" stroke-width="1"/>
    <text x="346" y="28.5" fill="${pal.text}" font-family="${MONO}" font-size="11" font-weight="700" text-anchor="middle">${count}</text>
    <text x="18" y="49" fill="${t.inkMuted}" font-family="${SANS}" font-size="10.3" font-weight="400">${esc(thesisText)}</text>
    <line x1="18" y1="60" x2="370" y2="60" stroke="${t.grid}" stroke-width="1"/>
    ${stagesMarkup}
  </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="360" viewBox="0 0 1200 360" role="img" aria-labelledby="${prefix}-title ${prefix}-desc">
  <title id="${prefix}-title">${esc(title)}</title>
  <desc id="${prefix}-desc">${esc(desc)}</desc>
  <defs>
    ${clipDefs.join("\n    ")}
  </defs>
  ${pillars}
</svg>
`;
}

function renderTaxonomyMatrixSvg(lang, themeName, stats) {
  const t = THEMES[themeName];
  const zh = lang === "zh";
  const prefix = `taxonomy-matrix-${lang}-${themeName}`;
  const { evaluatorOptions, heatmapRows, maxHeatCell, evalTaggedTotal, envRows } =
    stats.taxonomy;

  const title = zh
    ? "领域 × 验证方式热力矩阵与评测环境分布"
    : "Domain by Evaluator Heatmap and Evaluation Environment Distribution";
  const desc = zh
    ? `基于 ${evalTaggedTotal} 项已标注验证方式的基准绘制三领域 × 四类验证方式热力矩阵，并展示 8 类评测环境分布。`
    : `Domain by evaluator heatmap across ${evalTaggedTotal} tagged benchmarks, paired with the distribution across 8 evaluation environments.`;

  const evalShortLabels = zh
    ? {
        deterministic: "确定性指标",
        executable: "可执行验证",
        "llm-judge": "LLM Judge",
        human: "人工评估",
      }
    : {
        deterministic: "Deterministic",
        executable: "Executable",
        "llm-judge": "LLM Judge",
        human: "Human",
      };

  // Left Panel (x=0, w=630, h=287): Domain x Evaluator Heatmap
  const colStart = 172;
  const colW = 103;
  const colGap = 8;

  const colHeaders = evaluatorOptions
    .map((opt, cIdx) => {
      const cx = colStart + cIdx * (colW + colGap) + colW / 2;
      const colTotal = heatmapRows.reduce((s, r) => s + (r.counts[opt.id] || 0), 0);
      const label = evalShortLabels[opt.id] || opt.label?.[lang] || opt.id;
      return `
      <text x="${cx}" y="61" fill="${t.ink}" font-family="${SANS}" font-size="11.2" font-weight="700" text-anchor="middle">${esc(label)}</text>
      <text x="${cx}" y="75" fill="${t.inkMuted}" font-family="${MONO}" font-size="9.5" font-weight="500" text-anchor="middle">n=${colTotal}</text>`;
    })
    .join("");

  const activeHeatmapRows = heatmapRows.filter((r) => r.total > 0);
  const displayHeatRows = activeHeatmapRows.length > 0 ? activeHeatmapRows : heatmapRows.slice(0, 3);
  const heatRowStep = displayHeatRows.length > 3 ? 30 : 59;
  const heatCellH = displayHeatRows.length > 3 ? 25 : 49;

  const heatRowsMarkup = displayHeatRows
    .map((row, rIdx) => {
      const ry = 82 + rIdx * heatRowStep;
      const pal = domainPalette(t, row.area);
      const cells = evaluatorOptions
        .map((opt, cIdx) => {
          const cx = colStart + cIdx * (colW + colGap);
          const count = row.counts[opt.id] || 0;
          const pct =
            row.tagged > 0 ? Math.round((count / row.tagged) * 100) : 0;
          const ratio = maxHeatCell > 0 ? count / maxHeatCell : 0;
          const alpha =
            count === 0
              ? 0.06
              : Number((0.08 + ratio * 0.77).toFixed(2));
          const textColors =
            count === 0
              ? { primary: t.inkMuted, secondary: t.inkMuted }
              : cellTextColors(pal.color, t.insetBg, alpha);
          const borderOpacity = count > 0 ? 0.35 : 0.14;
          if (displayHeatRows.length > 3) {
            return `
        <g transform="translate(${cx}, ${ry})">
          <rect x="0" y="0" width="${colW}" height="${heatCellH}" rx="6" fill="${t.insetBg}"/>
          <rect x="0" y="0" width="${colW}" height="${heatCellH}" rx="6" fill="${pal.color}" fill-opacity="${alpha}" stroke="${pal.color}" stroke-opacity="${borderOpacity}" stroke-width="1"/>
          <text x="${colW / 2}" y="16.5" fill="${textColors.primary}" font-family="${MONO}" font-size="11.5" font-weight="700" text-anchor="middle">${count} <tspan fill="${textColors.secondary}" font-size="9.5" font-weight="500">(${pct}%)</tspan></text>
        </g>`;
          }
          return `
        <g transform="translate(${cx}, ${ry})">
          <rect x="0" y="0" width="${colW}" height="49" rx="8" fill="${t.insetBg}"/>
          <rect x="0" y="0" width="${colW}" height="49" rx="8" fill="${pal.color}" fill-opacity="${alpha}" stroke="${pal.color}" stroke-opacity="${borderOpacity}" stroke-width="1"/>
          <text x="${colW / 2}" y="23" fill="${textColors.primary}" font-family="${MONO}" font-size="16" font-weight="700" text-anchor="middle">${count}</text>
          <text x="${colW / 2}" y="39" fill="${textColors.secondary}" font-family="${MONO}" font-size="10.2" font-weight="600" text-anchor="middle">${pct}%</text>
        </g>`;
        })
        .join("");

      if (displayHeatRows.length > 3) {
        return `
      <g>
        <rect x="22" y="${ry + 3}" width="3.5" height="19" rx="1.75" fill="${pal.color}"/>
        <text x="33" y="${ry + 16}" fill="${t.ink}" font-family="${SANS}" font-size="11" font-weight="700">${esc(domainShortName(row.area, lang))}</text>
        ${cells}
      </g>`;
      }
      return `
      <g>
        <rect x="22" y="${ry + 9}" width="3.5" height="31" rx="1.75" fill="${pal.color}"/>
        <text x="33" y="${ry + 22}" fill="${t.ink}" font-family="${SANS}" font-size="12" font-weight="700">${esc(domainShortName(row.area, lang))}</text>
        <text x="33" y="${ry + 38}" fill="${t.inkMuted}" font-family="${MONO}" font-size="10" font-weight="500">${esc(zh ? `已标注 ${row.tagged} 项` : `${row.tagged} tagged`)}</text>
        ${cells}
      </g>`;
    })
    .join("");

  // Compact intensity legend at bottom of left panel
  const rampSteps = [0.1, 0.3, 0.55, 0.82];
  const rampSwatches = rampSteps
    .map(
      (a, idx) =>
        `<rect x="${22 + idx * 14}" y="266" width="11" height="9" rx="2" fill="${t.memory}" fill-opacity="${a}"/>`,
    )
    .join("");

  // Right Panel (x=648, w=552, h=287): Evaluation Environments Distribution
  const maxEnv = Math.max(1, ...envRows.map((e) => e.count));
  const barX = 238;
  const barMaxW = 252;
  const envClipDefs = [];

  const envBarsMarkup = envRows
    .map((env, idx) => {
      const y = 52 + idx * 28;
      const rawLabel = env.label?.[lang] || env.label?.en || env.id;
      const label = truncateVisual(rawLabel, 35);
      const totalW =
        env.count > 0
          ? Math.max(6, Math.round((env.count / maxEnv) * barMaxW))
          : 0;

      const clipId = `${prefix}-env-${idx}`;
      let barContent = "";
      if (totalW > 0) {
        envClipDefs.push(
          `<clipPath id="${clipId}"><rect x="${barX}" y="${y + 4}" width="${totalW}" height="12" rx="4"/></clipPath>`,
        );
        const segs = AREAS.map((key) => ({
          key,
          color: domainPalette(t, key).color,
          n: env.byArea[key] || 0,
        })).filter((s) => s.n > 0);
        let curX = barX;
        const rects = segs
          .map((seg, sIdx) => {
            const isLast = sIdx === segs.length - 1;
            const sw = isLast
              ? barX + totalW - curX
              : Math.max(2, Math.round((seg.n / env.count) * totalW));
            const x = curX;
            curX += sw;
            return `<rect x="${x}" y="${y + 4}" width="${Math.max(1, sw)}" height="12" fill="${seg.color}" fill-opacity="0.92"/>`;
          })
          .join("");
        barContent = `<g clip-path="url(#${clipId})">${rects}</g>`;
      }

      return `
      <g>
        <text x="20" y="${y + 13.5}" fill="${t.ink}" font-family="${SANS}" font-size="11" font-weight="500">${esc(label)}</text>
        <rect x="${barX}" y="${y + 4}" width="${barMaxW}" height="12" rx="4" fill="${t.trackBg}"/>
        ${barContent}
        <text x="532" y="${y + 14}" fill="${idx < 3 ? t.ink : t.inkSub}" font-family="${MONO}" font-size="11.5" font-weight="${idx < 3 ? "700" : "600"}" text-anchor="end">${env.count}</text>
      </g>`;
    })
    .join("");

  const activeEnvAreas = AREAS.filter((k) => (stats.areas[k] || 0) > 0);
  const envLegendStep = activeEnvAreas.length > 3 ? 44 : 54;
  const envLegendStart = 536 - activeEnvAreas.length * envLegendStep;
  const rightLegend = activeEnvAreas
    .map(
      (key, idx) => `
      <g transform="translate(${envLegendStart + idx * envLegendStep}, 18)">
        <rect x="0" y="1" width="7.5" height="7.5" rx="2" fill="${domainPalette(t, key).color}"/>
        <text x="10.5" y="8.5" fill="${t.inkMuted}" font-family="${SANS}" font-size="9.2" font-weight="600">${esc(domainLabel(key, lang, true))}</text>
      </g>`,
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="295" viewBox="0 0 1200 295" role="img" aria-labelledby="${prefix}-title ${prefix}-desc">
  <title id="${prefix}-title">${esc(title)}</title>
  <desc id="${prefix}-desc">${esc(desc)}</desc>
  <defs>
    ${envClipDefs.join("\n    ")}
  </defs>

  <!-- Left Panel: Domain x Evaluator Heatmap -->
  <g transform="translate(0, 4)">
    <rect x="0.5" y="0.5" width="629" height="286" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1"/>
    <text x="22" y="28" fill="${t.ink}" font-family="${SANS}" font-size="13" font-weight="700" letter-spacing="0.3">${esc(zh ? "领域 × 验证方式热力矩阵" : "DOMAIN × EVALUATOR MATRIX")}</text>
    <text x="608" y="28" fill="${t.inkMuted}" font-family="${MONO}" font-size="11" font-weight="600" text-anchor="end">${evalTaggedTotal}/${stats.total} ${esc(zh ? "已标注" : "tagged")}</text>
    <line x1="22" y1="40" x2="608" y2="40" stroke="${t.grid}" stroke-width="1"/>
    ${colHeaders}
    ${heatRowsMarkup}
    ${rampSwatches}
    <text x="84" y="274" fill="${t.inkMuted}" font-family="${SANS}" font-size="9.8" font-weight="500">${esc(zh ? "色阶按命中基准数映射 · 百分比为领域已标注占比（可多选）" : "Cell intensity scales with count · % of tagged benchmarks per domain (multi-label)")}</text>
  </g>

  <!-- Right Panel: Evaluation Environments Distribution -->
  <g transform="translate(648, 4)">
    <rect x="0.5" y="0.5" width="551" height="286" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1"/>
    <text x="20" y="28" fill="${t.ink}" font-family="${SANS}" font-size="13" font-weight="700" letter-spacing="0.3">${esc(zh ? "评测环境分布" : "EVALUATION ENVIRONMENTS")}</text>
    ${rightLegend}
    <line x1="20" y1="40" x2="532" y2="40" stroke="${t.grid}" stroke-width="1"/>
    ${envBarsMarkup}
  </g>
</svg>
`;
}

function renderModelMatrixSvg(lang, themeName, stats) {
  const t = THEMES[themeName];
  const zh = lang === "zh";
  const prefix = `model-matrix-${lang}-${themeName}`;
  const { groups, rows, colCoverage } = stats.evalAnalytics.matrix;

  const title = zh
    ? "模型家族 × 基准最佳成绩热力矩阵"
    : "Model Family by Benchmark SOTA Heatmap";
  const desc = zh
    ? `覆盖 ${rows.length} 项多模型基准与 ${groups.length} 大主流模型家族的主轨道最佳成绩热力矩阵，发现扫描 ${stats.asOf}。`
    : `Primary-track best recorded scores across ${rows.length} multi-model benchmarks and ${groups.length} model families, discovery scan ${stats.asOf}.`;

  const gridLeft = 258;
  const colGap = 6;
  const colCount = Math.max(1, groups.length);
  const colW = Math.floor((922 - Math.max(0, colCount - 1) * colGap) / colCount);
  const rowStart = 99;
  const rowPitch = 30.5;
  const cellH = 27;

  const rampAlphas = [0.15, 0.32, 0.5, 0.68, 0.86];
  const rampMarkup = rampAlphas
    .map(
      (a, idx) =>
        `<rect x="${22 + idx * 12}" y="44" width="10" height="9" rx="2" fill="${t.memory}" fill-opacity="${a}"/>`,
    )
    .join("");

  const legendDomains = [
    { x: zh ? 254 : 316, color: t.memory, label: zh ? "记忆" : "Memory" },
    { x: zh ? 308 : 382, color: t.rag, label: zh ? "检索" : "RAG" },
    { x: zh ? 362 : 432, color: t.data, label: zh ? "数据" : "Data" },
  ]
    .map(
      (item) => `
      <g transform="translate(${item.x}, 44)">
        <circle cx="4.5" cy="4.5" r="3.5" fill="${item.color}"/>
        <text x="12" y="8" fill="${t.inkSub}" font-family="${SANS}" font-size="9.8" font-weight="600">${esc(item.label)}</text>
      </g>`,
    )
    .join("");

  const starAccentLegend = themeName === "light" ? "#B45309" : "#FACC15";

  const colHeaders = groups
    .map((grp, cIdx) => {
      const cx = gridLeft + cIdx * (colW + colGap) + colW / 2;
      const cov = colCoverage.get(grp.id) || 0;
      const subText = grp.open_weights
        ? zh
          ? `开源 · ${cov}`
          : `Open · ${cov}`
        : `n=${cov}`;
      return `
      <g>
        <text x="${cx}" y="76" fill="${t.ink}" font-family="${SANS}" font-size="10.8" font-weight="700" text-anchor="middle">${esc(truncateVisual(grp.label, 14))}</text>
        <text x="${cx}" y="88.5" fill="${grp.open_weights ? t.rag : t.inkMuted}" font-family="${zh && grp.open_weights ? SANS : MONO}" font-size="8.8" font-weight="600" text-anchor="middle">${esc(subText)}</text>
      </g>`;
    })
    .join("");

  let bodyMarkup = "";
  if (rows.length === 0 || groups.length === 0) {
    bodyMarkup = `<text x="600" y="300" fill="${t.inkMuted}" font-family="${SANS}" font-size="13" text-anchor="middle">${esc(zh ? "暂无多模型矩阵数据" : "No multi-model matrix data available")}</text>`;
  } else {
    bodyMarkup = rows
      .map((row, rIdx) => {
        const ry = Number((rowStart + rIdx * rowPitch).toFixed(1));
        const pal = domainPalette(t, row.area);
        const prevArea = rIdx > 0 ? rows[rIdx - 1].area : row.area;
        const bandDivider =
          rIdx > 0 && row.area !== prevArea
            ? `<line x1="20" y1="${(ry - 1.8).toFixed(1)}" x2="1180" y2="${(ry - 1.8).toFixed(1)}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="3 3"/>`
            : "";

        const benchName = truncateVisual(row.name, 26);
        const metricSub = truncateVisual(row.metricTag, 24);

        const cellsMarkup = groups
          .map((grp, cIdx) => {
            const cx = gridLeft + cIdx * (colW + colGap);
            const cell = row.cells[grp.id];
            if (!cell) {
              return `
          <g transform="translate(${cx}, ${ry})">
            <rect x="0" y="0" width="${colW}" height="${cellH}" rx="5" fill="${t.insetBg}" fill-opacity="0.72" stroke="${t.insetBorder}" stroke-opacity="0.72" stroke-width="0.8"/>
            <text x="${colW / 2}" y="17.2" fill="${t.inkMuted}" fill-opacity="0.58" font-family="${MONO}" font-size="11" text-anchor="middle">—</text>
          </g>`;
            }

            const alpha = cell.alpha;
            const textColors = cellTextColors(pal.color, t.insetBg, alpha);
            const isBest = cell.isBest;
            let starFill;
            if (textColors.primary === "#FFFFFF") {
              starFill = row.area === "data-agent" ? "#FFFFFF" : "#FDE047";
            } else {
              starFill = row.area === "data-agent" ? "#0F766E" : "#B45309";
            }
            const strokeColor = isBest ? starFill : pal.color;
            const strokeOpacity = isBest ? "0.9" : "0.28";
            const strokeWidth = isBest ? "1.35" : "0.8";
            const bestMark = isBest
              ? `<text x="${colW - 5.5}" y="10.2" fill="${starFill}" font-family="${SANS}" font-size="8.6" font-weight="700" text-anchor="end">★</text>`
              : "";

            return `
          <g transform="translate(${cx}, ${ry})">
            <rect x="0" y="0" width="${colW}" height="${cellH}" rx="5" fill="${t.insetBg}"/>
            <rect x="0" y="0" width="${colW}" height="${cellH}" rx="5" fill="${pal.color}" fill-opacity="${alpha}" stroke="${strokeColor}" stroke-opacity="${strokeOpacity}" stroke-width="${strokeWidth}"/>
            <text x="${colW / 2}" y="12.8" fill="${textColors.primary}" font-family="${MONO}" font-size="11.2" font-weight="700" text-anchor="middle">${esc(cell.scoreText)}</text>
            <text x="${colW / 2}" y="22.8" fill="${textColors.secondary}" font-family="${SANS}" font-size="8.2" font-weight="500" text-anchor="middle">${esc(cell.subLabel)}</text>
            ${bestMark}
          </g>`;
          })
          .join("");

        return `
      ${bandDivider}
      <g>
        <circle cx="27" cy="${(ry + cellH / 2).toFixed(1)}" r="6.5" fill="${pal.color}" fill-opacity="0.16"/>
        <circle cx="27" cy="${(ry + cellH / 2).toFixed(1)}" r="3.6" fill="${pal.color}"/>
        <text x="39" y="${(ry + 12.2).toFixed(1)}" fill="${t.ink}" font-family="${SANS}" font-size="11.2" font-weight="700">${esc(benchName)}</text>
        <text x="39" y="${(ry + 23.2).toFixed(1)}" fill="${t.inkMuted}" font-family="${MONO}" font-size="8.8" font-weight="500">${esc(metricSub)}</text>
        ${cellsMarkup}
      </g>`;
      })
      .join("");
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="540" viewBox="0 0 1200 540" role="img" aria-labelledby="${prefix}-title ${prefix}-desc">
  <title id="${prefix}-title">${esc(title)}</title>
  <desc id="${prefix}-desc">${esc(desc)}</desc>

  <g transform="translate(0, 4)">
    <rect x="0.5" y="0.5" width="1199" height="531" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1"/>
    <text x="22" y="26" fill="${t.ink}" font-family="${SANS}" font-size="${zh ? "13.5" : "13"}" font-weight="700" letter-spacing="0.3">${esc(zh ? "模型家族 × 基准最佳成绩热力矩阵" : "MODEL FAMILY × BENCHMARK SOTA HEATMAP")}</text>
    <text x="1178" y="26" fill="${t.inkMuted}" font-family="${MONO}" font-size="11" font-weight="600" text-anchor="end">${esc(zh ? `${rows.length} 项多模型基准 · ${groups.length} 大模型家族 · 扫描 ${stats.asOf}` : `${rows.length} multi-model benchmarks · ${groups.length} families · Scan ${stats.asOf}`)}</text>
    <line x1="20" y1="36" x2="1180" y2="36" stroke="${t.grid}" stroke-width="1"/>

    <!-- Header Legend Bar -->
    ${rampMarkup}
    <text x="86" y="52" fill="${t.inkMuted}" font-family="${SANS}" font-size="9.8" font-weight="500">${esc(zh ? "色阶 = 归一化得分（↓ 反向）" : "Color = Normalized score (↓ inverted)")}</text>
    ${legendDomains}
    <text x="1178" y="52" fill="${t.inkMuted}" font-family="${SANS}" font-size="9.8" font-weight="500" text-anchor="end"><tspan fill="${starAccentLegend}" font-weight="700">★</tspan>${esc(zh ? " = 已录模型家族最佳 · — = 主轨道暂未收录" : " = Best among recorded model families · — = Not yet recorded on primary track")}</text>
    <line x1="20" y1="60" x2="1180" y2="60" stroke="${t.grid}" stroke-opacity="0.7" stroke-width="1"/>

    <!-- Column Headers -->
    <text x="22" y="79" fill="${t.inkMuted}" font-family="${SANS}" font-size="10" font-weight="700" letter-spacing="0.3">${esc(zh ? "基准 / 主轨道指标" : "BENCHMARK / PRIMARY METRIC")}</text>
    ${colHeaders}
    <line x1="20" y1="94" x2="1180" y2="94" stroke="${t.grid}" stroke-width="1"/>

    <!-- Matrix Rows -->
    ${bodyMarkup}
  </g>
</svg>
`;
}

function renderProgressDumbbellSvg(lang, themeName, stats) {
  const t = THEMES[themeName];
  const zh = lang === "zh";
  const prefix = `progress-dumbbell-${lang}-${themeName}`;
  const rows = stats.evalAnalytics.progress;

  const title = zh
    ? "首发基线 → 现录最佳进展与饱和度"
    : "Launch Baseline to Recorded Best Progress and Saturation";
  const desc = zh
    ? `展示 ${rows.length} 项同量表基准从首发基线到当前已录最佳成绩的进展幅度与 100% 饱和上限距离，发现扫描 ${stats.asOf}。`
    : `Horizontal dumbbell plot comparing launch baseline and best recorded normalized scores across ${rows.length} benchmarks against the 100% scale ceiling, scan ${stats.asOf}.`;

  const plotX = 290;
  const plotW = 654;
  const plotRight = plotX + plotW;
  const xPos = (pct) =>
    Number((plotX + (clamp(pct, 0, 100) / 100) * plotW).toFixed(1));

  const ticks = [0, 25, 50, 75, 100];
  const gridTop = 80;
  const gridBottom = 386;

  const gridMarkup = ticks
    .map((tick) => {
      const tx = xPos(tick);
      const isCeiling = tick === 100;
      const isZero = tick === 0;
      const stroke = isCeiling ? t.inkMuted : t.grid;
      const opacity = isCeiling ? "0.62" : "1";
      const dash = isZero ? "" : isCeiling ? 'stroke-dasharray="4 3"' : 'stroke-dasharray="3 3"';
      const sw = isCeiling ? "1.25" : "1";
      return `
      <line x1="${tx}" y1="${gridTop}" x2="${tx}" y2="${gridBottom}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="${sw}" ${dash}/>
      <text x="${tx}" y="74" fill="${isCeiling ? t.inkSub : t.inkMuted}" font-family="${MONO}" font-size="9.5" font-weight="${isCeiling ? "700" : "500"}" text-anchor="middle">${tick}%</text>
      <text x="${tx}" y="401" fill="${isCeiling ? t.inkSub : t.inkMuted}" font-family="${MONO}" font-size="9.5" font-weight="${isCeiling ? "700" : "500"}" text-anchor="middle">${tick}%</text>`;
    })
    .join("");

  // Subtle 90-100% near-ceiling saturation zone
  const satX = xPos(90);
  const satW = Number((plotRight - satX).toFixed(1));

  // Header legend positions
  const legBestX = zh ? 104 : 144;
  const legCeilX = zh ? 186 : 260;
  const domLegend = [
    { x: zh ? 992 : 956, color: t.memory, label: zh ? "记忆" : "Memory" },
    { x: zh ? 1054 : 1038, color: t.rag, label: zh ? "检索" : "RAG" },
    { x: zh ? 1116 : 1102, color: t.data, label: zh ? "数据" : "Data" },
  ]
    .map(
      (item) => `
      <g transform="translate(${item.x}, 45)">
        <circle cx="4.5" cy="4.5" r="3.5" fill="${item.color}"/>
        <text x="12" y="8" fill="${t.inkSub}" font-family="${SANS}" font-size="9.8" font-weight="600">${esc(item.label)}</text>
      </g>`,
    )
    .join("");

  let rowsMarkup = "";
  if (rows.length === 0) {
    rowsMarkup = `<text x="600" y="235" fill="${t.inkMuted}" font-family="${SANS}" font-size="13" text-anchor="middle">${esc(zh ? "暂无可对比的首发基线与现录最佳数据" : "No comparable launch-baseline and best-recorded pairs available")}</text>`;
  } else {
    const rowStart = 85;
    const rowPitch = 25;
    rowsMarkup = rows
      .map((row, idx) => {
        const y = rowStart + idx * rowPitch;
        const cy = Number((y + rowPitch / 2).toFixed(1));
        const pal = domainPalette(t, row.area);
        const prevArea = idx > 0 ? rows[idx - 1].area : row.area;
        const divider =
          idx > 0 && row.area !== prevArea
            ? `<line x1="20" y1="${y}" x2="1180" y2="${y}" stroke="${t.grid}" stroke-opacity="0.7" stroke-width="0.9"/>`
            : "";
        const zebra =
          idx % 2 === 1
            ? `<rect x="16" y="${y + 1}" width="1168" height="${rowPitch - 2}" rx="4" fill="${t.insetBg}" fill-opacity="0.55"/>`
            : "";

        const xLaunch = xPos(row.launchPct);
        const xBest = xPos(row.bestPct);
        const span = Math.abs(xBest - xLaunch);

        let dumbbellMarkup;
        if (row.hasDelta && span >= 3) {
          const barX = Math.min(xLaunch, xBest);
          const barW = Math.max(2, Number(span.toFixed(1)));
          const chevron =
            xBest - xLaunch >= 20
              ? `<polyline points="${(xBest - 12.5).toFixed(1)},${(cy - 2.8).toFixed(1)} ${(xBest - 8.8).toFixed(1)},${cy} ${(xBest - 12.5).toFixed(1)},${(cy + 2.8).toFixed(1)}" fill="none" stroke="${t.cardBg}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`
              : "";
          dumbbellMarkup = `
        <rect x="${barX}" y="${(cy - 2.4).toFixed(1)}" width="${barW}" height="4.8" rx="2.4" fill="${pal.color}" fill-opacity="0.86"/>
        ${chevron}
        <circle cx="${xLaunch}" cy="${cy}" r="4.6" fill="${t.cardBg}" stroke="${pal.color}" stroke-width="2"/>
        <circle cx="${xBest}" cy="${cy}" r="5.4" fill="${pal.color}" stroke="${t.cardBg}" stroke-width="1.4"/>`;
        } else {
          dumbbellMarkup = `
        <circle cx="${xBest}" cy="${cy}" r="7.5" fill="none" stroke="${pal.color}" stroke-opacity="0.34" stroke-width="1.1"/>
        <circle cx="${xBest}" cy="${cy}" r="4.8" fill="${pal.color}" stroke="${t.cardBg}" stroke-width="1.4"/>`;
        }

        const scoreCallout = row.hasDelta
          ? `<tspan fill="${t.inkMuted}">${row.launchPct.toFixed(1)}%</tspan><tspan fill="${t.inkMuted}"> → </tspan><tspan fill="${t.ink}" font-weight="700">${row.bestPct.toFixed(1)}%</tspan>`
          : `<tspan fill="${t.ink}" font-weight="700">${row.bestPct.toFixed(1)}%</tspan><tspan fill="${t.inkMuted}" font-size="9.2"> ${esc(zh ? "首发" : "launch")}</tspan>`;

        const deltaBadge = row.hasDelta
          ? `<rect x="1114" y="${(cy - 8.5).toFixed(1)}" width="64" height="17" rx="4.5" fill="${pal.tint}" stroke="${pal.border}" stroke-width="1"/><text x="1146" y="${(cy + 3.4).toFixed(1)}" fill="${pal.text}" font-family="${MONO}" font-size="9.8" font-weight="700" text-anchor="middle">+${row.delta.toFixed(1)}</text>`
          : `<rect x="1114" y="${(cy - 8.5).toFixed(1)}" width="64" height="17" rx="4.5" fill="${t.insetBg}" stroke="${t.insetBorder}" stroke-width="1"/><text x="1146" y="${(cy + 3.4).toFixed(1)}" fill="${t.inkMuted}" font-family="${MONO}" font-size="10" font-weight="600" text-anchor="middle">—</text>`;

        return `
      ${zebra}
      ${divider}
      <g>
        <circle cx="27" cy="${cy}" r="3.6" fill="${pal.color}"/>
        <text x="38" y="${(cy + 3.8).toFixed(1)}" fill="${t.ink}" font-family="${SANS}" font-size="11.2" font-weight="700">${esc(truncateVisual(row.name, 22))}</text>
        <text x="276" y="${(cy + 3.4).toFixed(1)}" fill="${t.inkMuted}" font-family="${MONO}" font-size="9.1" font-weight="500" text-anchor="end">${esc(truncateVisual(row.metricTag, 13))}</text>
        <rect x="${plotX}" y="${(cy - 1).toFixed(1)}" width="${plotW}" height="2" rx="1" fill="${t.trackBg}"/>
        ${dumbbellMarkup}
        <text x="1104" y="${(cy + 3.6).toFixed(1)}" font-family="${MONO}" font-size="10.5" text-anchor="end">${scoreCallout}</text>
        ${deltaBadge}
      </g>`;
      })
      .join("");
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="420" viewBox="0 0 1200 420" role="img" aria-labelledby="${prefix}-title ${prefix}-desc">
  <title id="${prefix}-title">${esc(title)}</title>
  <desc id="${prefix}-desc">${esc(desc)}</desc>

  <g transform="translate(0, 4)">
    <rect x="0.5" y="0.5" width="1199" height="411" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1"/>
    <text x="22" y="26" fill="${t.ink}" font-family="${SANS}" font-size="${zh ? "13.5" : "13"}" font-weight="700" letter-spacing="0.3">${esc(zh ? "首发基线 → 现录最佳进展与饱和度" : "LAUNCH BASELINE → RECORDED BEST PROGRESS & SATURATION")}</text>
    <text x="1178" y="26" fill="${t.inkMuted}" font-family="${MONO}" font-size="11" font-weight="600" text-anchor="end">${esc(zh ? `归一化 0–100% 刻度 · ${rows.length} 项基准 · 扫描 ${stats.asOf}` : `Normalized 0–100% scale · ${rows.length} benchmarks · Scan ${stats.asOf}`)}</text>
    <line x1="20" y1="37" x2="1180" y2="37" stroke="${t.grid}" stroke-width="1"/>

    <!-- Header Legend -->
    <circle cx="27" cy="49.5" r="4.2" fill="${t.cardBg}" stroke="${t.inkSub}" stroke-width="1.8"/>
    <text x="37" y="53" fill="${t.inkSub}" font-family="${SANS}" font-size="10" font-weight="600">${esc(zh ? "首发基线" : "Launch baseline")}</text>

    <line x1="${legBestX - 10}" y1="49.5" x2="${legBestX + 4}" y2="49.5" stroke="${t.memory}" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="${legBestX + 7}" cy="49.5" r="4.5" fill="${t.memory}"/>
    <text x="${legBestX + 17}" y="53" fill="${t.inkSub}" font-family="${SANS}" font-size="10" font-weight="600">${esc(zh ? "现录最佳" : "Best recorded")}</text>

    <line x1="${legCeilX}" y1="44" x2="${legCeilX}" y2="55" stroke="${t.inkMuted}" stroke-width="1.3" stroke-dasharray="3 2"/>
    <text x="${legCeilX + 8}" y="53" fill="${t.inkMuted}" font-family="${SANS}" font-size="9.8" font-weight="500">${esc(zh ? "虚线 = 量表上限（100%）" : "Dashed line = Scale ceiling (100%)")}</text>
    ${domLegend}
    <line x1="20" y1="61" x2="1180" y2="61" stroke="${t.grid}" stroke-opacity="0.7" stroke-width="1"/>

    <!-- Near-ceiling saturation zone (90-100%) -->
    <rect x="${satX}" y="${gridTop}" width="${satW}" height="${gridBottom - gridTop}" fill="${t.data}" fill-opacity="${themeName === "light" ? "0.06" : "0.08"}"/>

    <!-- Gridlines & axis ticks -->
    <text x="22" y="74" fill="${t.inkMuted}" font-family="${SANS}" font-size="9.5" font-weight="700" letter-spacing="0.3">${esc(zh ? "基准 · 指标" : "BENCHMARK · METRIC")}</text>
    <text x="1178" y="74" fill="${t.inkMuted}" font-family="${SANS}" font-size="9.5" font-weight="700" letter-spacing="0.3" text-anchor="end">${esc(zh ? "进展 · 增幅 Δ" : "PROGRESSION · Δ")}</text>
    ${gridMarkup}
    <line x1="20" y1="${gridTop}" x2="1180" y2="${gridTop}" stroke="${t.grid}" stroke-width="1"/>

    <!-- Dumbbell Rows -->
    ${rowsMarkup}

    <!-- Footer captions -->
    <line x1="20" y1="${gridBottom}" x2="1180" y2="${gridBottom}" stroke="${t.grid}" stroke-width="1"/>
    <text x="22" y="401" fill="${t.inkMuted}" font-family="${SANS}" font-size="9.4" font-weight="500">${esc(zh ? "90–100% 浅色区 = 近饱和区间" : "90–100% tint = near-ceiling zone")}</text>
    <text x="1178" y="401" fill="${t.inkMuted}" font-family="${SANS}" font-size="9.4" font-weight="500" text-anchor="end">${esc(zh ? "同量表可比 · Δ = 最佳 − 首发" : "Same-scale · Δ = Best − Launch")}</text>
  </g>
</svg>
`;
}

function renderMethodAdoptionSvg(lang, themeName, stats) {
  const t = THEMES[themeName];
  const zh = lang === "zh";
  const prefix = `method-adoption-${lang}-${themeName}`;
  const { topBenchmarks, topMethods, totalEntries, uniqueModels, uniqueMethods } =
    stats.evalAnalytics.adoption;

  const title = zh
    ? "基准评测活跃度与跨基准方法复用"
    : "Benchmark Evaluation Activity and Cross-Benchmark Method Adoption";
  const desc = zh
    ? `左栏展示结构化结果条目最多的前 10 项基准（总计 ${totalEntries} 条记录、${uniqueModels} 个模型），右栏展示跨基准评测复用最多的前 10 种方法与框架（总计 ${uniqueMethods} 种方法）。`
    : `Top 10 most evaluated benchmarks by structured entries (${totalEntries} entries, ${uniqueModels} unique models) paired with top 10 cross-benchmark methods and frameworks (${uniqueMethods} unique methods).`;

  // Left Panel (x=0, w=610): Most Evaluated Benchmarks
  const maxEntries = Math.max(1, ...topBenchmarks.map((b) => b.entryCount));
  const leftBarX = 204;
  const leftBarMaxW = 224;
  const rowStart = 68;
  const rowPitch = 29;

  const leftDomainLegend = [
    { x: 20, color: t.memory, label: zh ? "记忆" : "Memory" },
    { x: zh ? 74 : 92, color: t.rag, label: zh ? "检索" : "RAG" },
    { x: zh ? 128 : 146, color: t.data, label: zh ? "数据" : "Data" },
  ]
    .map(
      (item) => `
      <g transform="translate(${item.x}, 47)">
        <circle cx="4" cy="4.5" r="3.4" fill="${item.color}"/>
        <text x="11.5" y="8" fill="${t.inkSub}" font-family="${SANS}" font-size="9.6" font-weight="600">${esc(item.label)}</text>
      </g>`,
    )
    .join("");

  const leftRowsMarkup =
    topBenchmarks.length === 0
      ? `<text x="305" y="210" fill="${t.inkMuted}" font-family="${SANS}" font-size="12" text-anchor="middle">${esc(zh ? "暂无基准评测统计" : "No benchmark entry data available")}</text>`
      : topBenchmarks
          .map((item, idx) => {
            const y = rowStart + idx * rowPitch;
            const pal = domainPalette(t, item.area);
            const barW = Math.max(
              8,
              Math.round((item.entryCount / maxEntries) * leftBarMaxW),
            );
            const rankStr = String(idx + 1).padStart(2, "0");
            const secondBadge =
              item.uniqueModels > 0
                ? zh
                  ? `${item.uniqueModels} 模型`
                  : `${item.uniqueModels} ${item.uniqueModels === 1 ? "model" : "models"}`
                : zh
                  ? `${item.uniqueMethods} 方法`
                  : `${item.uniqueMethods} ${item.uniqueMethods === 1 ? "method" : "methods"}`;
            const zebra =
              idx % 2 === 1
                ? `<rect x="14" y="${y}" width="582" height="${rowPitch - 4}" rx="5" fill="${t.insetBg}" fill-opacity="0.55"/>`
                : "";

            return `
      ${zebra}
      <g>
        <text x="20" y="${y + 15.5}" fill="${idx < 3 ? t.inkSub : t.inkMuted}" font-family="${MONO}" font-size="9.5" font-weight="${idx < 3 ? "700" : "500"}">${rankStr}</text>
        <circle cx="43" cy="${y + 12}" r="3.5" fill="${pal.color}"/>
        <text x="53" y="${y + 15.5}" fill="${t.ink}" font-family="${SANS}" font-size="10.8" font-weight="${idx < 3 ? "700" : "600"}">${esc(truncateVisual(item.name, 22))}</text>
        <rect x="${leftBarX}" y="${y + 6}" width="${leftBarMaxW}" height="12" rx="4" fill="${t.trackBg}"/>
        <rect x="${leftBarX}" y="${y + 6}" width="${barW}" height="12" rx="4" fill="${pal.color}" fill-opacity="${idx < 3 ? "0.94" : "0.84"}"/>
        <text x="590" y="${y + 15.5}" font-family="${MONO}" font-size="9.8" text-anchor="end"><tspan fill="${t.ink}" font-weight="700">${item.entryCount}</tspan><tspan fill="${t.inkMuted}"> ${esc(zh ? "条" : "entries")} · </tspan><tspan fill="${pal.text}" font-weight="600">${esc(secondBadge)}</tspan></text>
      </g>`;
          })
          .join("");

  // Right Panel (x=628, w=572): Cross-Benchmark Methods & Frameworks
  const maxMethodCount = Math.max(1, ...topMethods.map((m) => m.benchmarkCount));
  const rightBarX = 238;
  const rightBarMaxW = 212;

  const rightRowsMarkup =
    topMethods.length === 0
      ? `<text x="286" y="210" fill="${t.inkMuted}" font-family="${SANS}" font-size="12" text-anchor="middle">${esc(zh ? "暂无跨基准方法数据" : "No cross-benchmark method data available")}</text>`
      : topMethods
          .map((item, idx) => {
            const y = rowStart + idx * rowPitch;
            const barW = Math.max(
              10,
              Math.round((item.benchmarkCount / maxMethodCount) * rightBarMaxW),
            );
            const rankStr = String(idx + 1).padStart(2, "0");
            const zebra =
              idx % 2 === 1
                ? `<rect x="14" y="${y}" width="544" height="${rowPitch - 4}" rx="5" fill="${t.insetBg}" fill-opacity="0.55"/>`
                : "";

            const dots =
              item.areas.length >= 2
                ? `<circle cx="39.5" cy="${y + 12}" r="3.2" fill="${domainPalette(t, item.areas[0]).color}"/><circle cx="45.5" cy="${y + 12}" r="3.2" fill="${domainPalette(t, item.areas[1]).color}" stroke="${t.cardBg}" stroke-width="0.9"/>`
                : `<circle cx="42.5" cy="${y + 12}" r="3.5" fill="${domainPalette(t, item.areas[0] || "agent-memory").color}"/>`;

            const benchWord = zh
              ? "个基准"
              : item.benchmarkCount === 1
                ? "benchmark"
                : "benchmarks";

            return `
      ${zebra}
      <g>
        <text x="20" y="${y + 15.5}" fill="${idx < 3 ? t.inkSub : t.inkMuted}" font-family="${MONO}" font-size="9.5" font-weight="${idx < 3 ? "700" : "500"}">${rankStr}</text>
        ${dots}
        <text x="54" y="${y + 15.5}" fill="${t.ink}" font-family="${SANS}" font-size="10.8" font-weight="${idx < 3 ? "700" : "600"}">${esc(truncateVisual(item.name, 26))}</text>
        <rect x="${rightBarX}" y="${y + 6}" width="${rightBarMaxW}" height="12" rx="4" fill="${t.trackBg}"/>
        <rect x="${rightBarX}" y="${y + 6}" width="${barW}" height="12" rx="4" fill="url(#${prefix}-method-grad)" fill-opacity="${idx < 3 ? "0.95" : "0.84"}"/>
        <text x="552" y="${y + 15.5}" font-family="${MONO}" font-size="10.2" text-anchor="end"><tspan fill="${t.ink}" font-weight="700">${item.benchmarkCount}</tspan><tspan fill="${t.inkMuted}"> ${esc(benchWord)}</tspan></text>
      </g>`;
          })
          .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="380" viewBox="0 0 1200 380" role="img" aria-labelledby="${prefix}-title ${prefix}-desc">
  <title id="${prefix}-title">${esc(title)}</title>
  <desc id="${prefix}-desc">${esc(desc)}</desc>
  <defs>
    <linearGradient id="${prefix}-method-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.memory}"/>
      <stop offset="100%" stop-color="${t.rag}"/>
    </linearGradient>
  </defs>

  <!-- Left Panel: Most Evaluated Benchmarks -->
  <g transform="translate(0, 4)">
    <rect x="0.5" y="0.5" width="609" height="371" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1"/>
    <text x="20" y="28" fill="${t.ink}" font-family="${SANS}" font-size="${zh ? "13" : "12.5"}" font-weight="700" letter-spacing="0.3">${esc(zh ? "评测最活跃基准（条目与模型）" : "MOST EVALUATED BENCHMARKS")}</text>
    <text x="590" y="28" fill="${t.inkMuted}" font-family="${MONO}" font-size="10.5" font-weight="600" text-anchor="end">${esc(zh ? `共 ${totalEntries} 条 · ${uniqueModels} 模型` : `${totalEntries} entries · ${uniqueModels} models`)}</text>
    <line x1="20" y1="40" x2="590" y2="40" stroke="${t.grid}" stroke-width="1"/>
    ${leftDomainLegend}
    <text x="590" y="55" fill="${t.inkMuted}" font-family="${SANS}" font-size="9.6" font-weight="500" text-anchor="end">${esc(zh ? "按结构化结果条数前 10" : "Top 10 by structured entries & models")}</text>
    ${leftRowsMarkup}
  </g>

  <!-- Right Panel: Cross-Benchmark Methods & Frameworks -->
  <g transform="translate(628, 4)">
    <rect x="0.5" y="0.5" width="571" height="371" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1"/>
    <text x="20" y="28" fill="${t.ink}" font-family="${SANS}" font-size="${zh ? "13" : "12.5"}" font-weight="700" letter-spacing="0.3">${esc(zh ? "跨基准复用方法与框架" : "CROSS-BENCHMARK METHODS & FRAMEWORKS")}</text>
    <text x="552" y="28" fill="${t.inkMuted}" font-family="${MONO}" font-size="10.5" font-weight="600" text-anchor="end">${esc(zh ? `共 ${uniqueMethods} 种方法` : `${uniqueMethods} unique methods`)}</text>
    <line x1="20" y1="40" x2="552" y2="40" stroke="${t.grid}" stroke-width="1"/>
    <rect x="20" y="47.5" width="26" height="8" rx="3" fill="url(#${prefix}-method-grad)"/>
    <text x="53" y="55" fill="${t.inkMuted}" font-family="${SANS}" font-size="9.6" font-weight="500">${esc(zh ? "已评测不同基准数" : "Distinct benchmarks evaluated")}</text>
    <text x="552" y="55" fill="${t.inkMuted}" font-family="${SANS}" font-size="9.6" font-weight="500" text-anchor="end">${esc(zh ? "跨基准复用前 10" : "Top 10 cross-benchmark methods")}</text>
    ${rightRowsMarkup}
  </g>
</svg>
`;
}

function buildMonthRange(startYm, endYm) {
  const [sy, sm] = startYm.split("-").map(Number);
  const [ey, em] = endYm.split("-").map(Number);
  const result = [];
  let y = sy;
  let m = sm;
  while (y < ey || (y === ey && m <= em)) {
    result.push(`${y}-${String(m).padStart(2, "0")}`);
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return result;
}

function computeEvalAnalytics(evalSummary) {
  const groups = Array.isArray(evalSummary?.matrix_groups)
    ? evalSummary.matrix_groups
    : [];
  const groupIds = groups.map((g) => g.id);
  const benchmarksMap = evalSummary?.benchmarks || {};
  const allBenchmarks = Object.values(benchmarksMap);

  // Build flagship priority rank map
  const flagshipRank = new Map();
  for (const area of AREAS) {
    const ids = evalSummary?.flagship_ids?.[area] || [];
    ids.forEach((id, idx) => {
      if (!flagshipRank.has(id)) flagshipRank.set(id, idx);
    });
  }

  // 1. Model Family x Benchmark SOTA Matrix (top 14 balanced across 3 domains, up to 5 per area)
  const matrixCandidates = [];
  for (const b of allBenchmarks) {
    if (!b?.has_results || !b.primary_track || !AREAS.includes(b.area)) continue;
    const populatedIds = groupIds.filter((gid) => {
      const cell = b.sota_by_group?.[gid];
      return cell && Number.isFinite(cell.score);
    });
    if (populatedIds.length === 0) continue;
    const normCount = populatedIds.filter((gid) => {
      const np = b.sota_by_group[gid]?.normalized_pct;
      return np != null && Number.isFinite(np);
    }).length;
    matrixCandidates.push({
      b,
      populatedIds,
      populatedCount: populatedIds.length,
      normCount,
      isFlagship: flagshipRank.has(b.id),
      fRank: flagshipRank.has(b.id) ? flagshipRank.get(b.id) : 999,
    });
  }

  const cmpMatrix = (a, c) =>
    c.populatedCount - a.populatedCount ||
    (c.normCount > 0 ? 1 : 0) - (a.normCount > 0 ? 1 : 0) ||
    (c.isFlagship ? 1 : 0) - (a.isFlagship ? 1 : 0) ||
    a.fRank - c.fRank ||
    (c.b.importance || 0) - (a.b.importance || 0) ||
    (c.b.entry_count || 0) - (a.b.entry_count || 0) ||
    a.b.id.localeCompare(c.b.id);

  const chosenMatrix = [];
  const chosenMatrixIds = new Set();
  const areaMatrixCount = Object.fromEntries(AREAS.map((a) => [a, 0]));
  const activeMatrixAreas = AREAS.filter((a) => matrixCandidates.some((item) => item.b.area === a));
  const perAreaFirstPass = Math.max(2, Math.floor(14 / Math.max(1, activeMatrixAreas.length)));

  // First pass: balanced coverage per active domain
  for (const area of activeMatrixAreas) {
    const pool = matrixCandidates
      .filter((item) => item.b.area === area)
      .sort(cmpMatrix);
    for (const item of pool.slice(0, perAreaFirstPass)) {
      chosenMatrix.push(item);
      chosenMatrixIds.add(item.b.id);
      areaMatrixCount[area] += 1;
    }
  }
  // Second pass: fill up to 14 rows respecting max 5 per area
  const remainingMatrix = matrixCandidates
    .filter((item) => !chosenMatrixIds.has(item.b.id))
    .sort(cmpMatrix);
  for (const item of remainingMatrix) {
    if (chosenMatrix.length >= 14) break;
    if (areaMatrixCount[item.b.area] >= 5) continue;
    chosenMatrix.push(item);
    chosenMatrixIds.add(item.b.id);
    areaMatrixCount[item.b.area] += 1;
  }
  // Final fallback if fewer than 14 exist with cap 5
  if (chosenMatrix.length < 14) {
    for (const item of remainingMatrix) {
      if (chosenMatrix.length >= 14) break;
      if (chosenMatrixIds.has(item.b.id)) continue;
      chosenMatrix.push(item);
      chosenMatrixIds.add(item.b.id);
    }
  }

  chosenMatrix.sort(
    (a, c) =>
      AREAS.indexOf(a.b.area) - AREAS.indexOf(c.b.area) || cmpMatrix(a, c),
  );

  const colCoverage = new Map(groupIds.map((gid) => [gid, 0]));
  const matrixRows = chosenMatrix.map(({ b, populatedIds }) => {
    const dir = b.primary_track.direction === "lower" ? "lower" : "higher";
    const populatedCells = populatedIds.map((gid) => ({
      gid,
      raw: b.sota_by_group[gid],
    }));
    const rawScores = populatedCells.map((c) => c.raw.score);
    const minScore = rawScores.length ? Math.min(...rawScores) : 0;
    const maxScore = rawScores.length ? Math.max(...rawScores) : 1;
    const bestScore = dir === "lower" ? minScore : maxScore;

    const cells = {};
    for (const { gid, raw } of populatedCells) {
      colCoverage.set(gid, (colCoverage.get(gid) || 0) + 1);
      let norm;
      if (raw.normalized_pct != null && Number.isFinite(raw.normalized_pct)) {
        const pct = clamp(raw.normalized_pct, 0, 100) / 100;
        norm = dir === "lower" ? 1 - pct : pct;
      } else if (maxScore > minScore) {
        const rel = (raw.score - minScore) / (maxScore - minScore);
        norm = dir === "lower" ? 1 - rel : rel;
      } else {
        norm = 0.52;
      }
      const alpha = Number((0.12 + clamp(norm, 0, 1) * 0.76).toFixed(2));
      const isBest =
        populatedCells.length >= 2 && Math.abs(raw.score - bestScore) <= 1e-9;

      cells[gid] = {
        score: raw.score,
        scoreText: formatMatrixScore(raw.score, b.primary_track),
        subLabel: cleanMatrixCellSubLabel(raw),
        alpha,
        isBest,
      };
    }

    return {
      id: b.id,
      name: b.name,
      area: b.area,
      metricTag: compactMetricTag(b.primary_track),
      direction: dir,
      cells,
    };
  });

  // 2. Launch Baseline -> Recorded Best Progress & Saturation (up to 12 balanced across 3 domains)
  const progressCandidates = [];
  for (const b of allBenchmarks) {
    if (!b?.primary_track || !AREAS.includes(b.area)) continue;
    if (b.primary_track.direction === "lower") continue;
    const launchPctRaw = b.launch_baseline?.normalized_pct;
    const bestPctRaw = b.best_recorded?.normalized_pct;
    if (
      launchPctRaw == null ||
      bestPctRaw == null ||
      !Number.isFinite(launchPctRaw) ||
      !Number.isFinite(bestPctRaw)
    ) {
      continue;
    }
    const launchPct = clamp(launchPctRaw, 0, 100);
    const bestPct = clamp(bestPctRaw, 0, 100);
    const rawDelta = bestPct - launchPct;
    // Exclude cross-metric regressions and same-paper metric discrepancies
    if (rawDelta < -0.05) continue;
    if (
      samePaperSource(b.launch_baseline.source, b.best_recorded.source) &&
      Math.abs(rawDelta) > 2
    ) {
      continue;
    }
    const delta = Math.max(0, Number(rawDelta.toFixed(1)));
    const hasDelta = delta >= 0.5;
    const isFlagship = flagshipRank.has(b.id);
    const fRank = isFlagship ? flagshipRank.get(b.id) : 999;
    const tier =
      hasDelta && isFlagship
        ? 3
        : hasDelta
          ? 2
          : isFlagship
            ? 1
            : 0;

    progressCandidates.push({
      id: b.id,
      name: b.name,
      area: b.area,
      metricTag: compactMetricTag(b.primary_track),
      launchPct: Number(launchPct.toFixed(1)),
      bestPct: Number(bestPct.toFixed(1)),
      delta,
      hasDelta,
      tier,
      fRank,
      importance: b.importance || 0,
      entryCount: b.entry_count || 0,
    });
  }

  const cmpProgress = (a, c) =>
    c.tier - a.tier ||
    c.delta - a.delta ||
    a.fRank - c.fRank ||
    c.importance - a.importance ||
    c.entryCount - a.entryCount ||
    a.id.localeCompare(c.id);

  const chosenProgress = [];
  const chosenProgressIds = new Set();
  const activeProgressAreas = AREAS.filter((a) => progressCandidates.some((item) => item.area === a));
  const perAreaProgress = Math.max(2, Math.floor(12 / Math.max(1, activeProgressAreas.length)));
  for (const area of activeProgressAreas) {
    const pool = progressCandidates
      .filter((item) => item.area === area)
      .sort(cmpProgress);
    for (const item of pool.slice(0, perAreaProgress)) {
      chosenProgress.push(item);
      chosenProgressIds.add(item.id);
    }
  }
  if (chosenProgress.length < 12) {
    const extra = progressCandidates
      .filter((item) => !chosenProgressIds.has(item.id))
      .sort(cmpProgress);
    for (const item of extra) {
      if (chosenProgress.length >= 12) break;
      chosenProgress.push(item);
      chosenProgressIds.add(item.id);
    }
  }
  chosenProgress.sort(
    (a, c) =>
      AREAS.indexOf(a.area) - AREAS.indexOf(c.area) ||
      c.delta - a.delta ||
      c.bestPct - a.bestPct ||
      a.id.localeCompare(c.id),
  );

  // 3. Method Adoption & Evaluation Activity (top 10 benchmarks + top 10 methods)
  const topBenchmarks = allBenchmarks
    .filter((b) => (b?.entry_count || 0) > 0 && AREAS.includes(b.area))
    .sort(
      (a, c) =>
        (c.entry_count || 0) - (a.entry_count || 0) ||
        (c.unique_models || 0) - (a.unique_models || 0) ||
        (c.importance || 0) - (a.importance || 0) ||
        a.id.localeCompare(c.id),
    )
    .slice(0, 10)
    .map((b) => ({
      id: b.id,
      name: b.name,
      area: b.area,
      entryCount: b.entry_count || 0,
      uniqueModels: b.unique_models || 0,
      uniqueMethods: b.unique_methods || 0,
    }));

  const topMethods = (Array.isArray(evalSummary?.methods) ? evalSummary.methods : [])
    .filter((m) => (m?.benchmark_count || 0) > 0)
    .sort(
      (a, c) =>
        (c.benchmark_count || 0) - (a.benchmark_count || 0) ||
        String(a.name || "").localeCompare(String(c.name || "")),
    )
    .slice(0, 10)
    .map((m) => {
      const areaFreq = new Map();
      for (const entry of m.benchmarks || []) {
        if (AREAS.includes(entry.area)) {
          areaFreq.set(entry.area, (areaFreq.get(entry.area) || 0) + 1);
        }
      }
      const areas = [...areaFreq.entries()]
        .sort((a, c) => c[1] - a[1] || AREAS.indexOf(a[0]) - AREAS.indexOf(c[0]))
        .map(([area]) => area);
      return {
        id: m.id,
        name: m.name,
        benchmarkCount: m.benchmark_count || 0,
        areas: areas.length > 0 ? areas : ["agent-memory"],
      };
    });

  const totals = evalSummary?.totals || {};

  return {
    matrix: {
      groups,
      rows: matrixRows,
      colCoverage,
    },
    progress: chosenProgress,
    adoption: {
      topBenchmarks,
      topMethods,
      totalEntries: totals.total_entries || 0,
      uniqueModels: totals.unique_models || 0,
      uniqueMethods: totals.unique_methods || 0,
    },
  };
}

function computeStats(root, records, period, results) {
  const areas = Object.fromEntries(AREAS.map((a) => [a, 0]));
  let codeCount = 0;
  let dataCount = 0;
  const cadenceYear = String(period.asOf).slice(0, 4);
  const monthCounts = new Map();
  const nameById = new Map();

  for (const r of records) {
    nameById.set(r.id, r.name);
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

  // Recent 6-month stacked momentum
  const recentRecords = chronological(records).filter((x) =>
    inReleaseWindow(x, period.recent),
  );
  const recentStart = isoDay(period.recent.start);
  const recentAreas = Object.fromEntries(AREAS.map((a) => [a, 0]));
  const recentByMonth = new Map();
  for (const r of recentRecords) {
    if (recentAreas[r.area] !== undefined) recentAreas[r.area] += 1;
    const ym = releaseDate(r).date.slice(0, 7);
    if (!recentByMonth.has(ym)) {
      recentByMonth.set(ym, {
        month: ym,
        ...Object.fromEntries(AREAS.map((a) => [a, 0])),
        total: 0,
      });
    }
    const bucket = recentByMonth.get(ym);
    if (bucket[r.area] !== undefined) bucket[r.area] += 1;
    bucket.total += 1;
  }
  const monthKeys = [...recentByMonth.keys()].sort();
  const fullMonthSpan =
    monthKeys.length > 0
      ? buildMonthRange(monthKeys[0], monthKeys[monthKeys.length - 1])
      : buildMonthRange(recentStart.slice(0, 7), String(period.asOf).slice(0, 7));
  const recentMonths = fullMonthSpan.map(
    (ym) =>
      recentByMonth.get(ym) || {
        month: ym,
        ...Object.fromEntries(AREAS.map((a) => [a, 0])),
        total: 0,
      },
  );

  // Latest 6 benchmarks spotlight
  const zhSummaries = safeChineseSummaries();
  const latestSix = chronological(records)
    .slice(0, 6)
    .map((r) => ({
      id: r.id,
      name: r.name,
      area: r.area,
      date: releaseDate(r).date,
      artifacts: r.artifacts || {},
      summary: r.summary,
      zhSummary: zhSummaries.get(r.id) || r.summary,
    }));

  // Genealogy data
  const genealogy = loadJsonFallback(root, "data/genealogy.json") || {
    areas: [],
  };
  const genealogyAreas = genealogy.areas || [];

  // Taxonomy matrix data
  const taxonomyDoc = loadJsonFallback(root, "data/taxonomy.json") || {
    facets: [],
  };
  const evalFacet = (taxonomyDoc.facets || []).find(
    (f) => f.id === "evaluator",
  ) || { options: [] };
  const envFacet = (taxonomyDoc.facets || []).find(
    (f) => f.id === "environment",
  ) || { options: [] };

  let maxHeatCell = 0;
  let evalTaggedTotal = 0;
  const heatmapRows = AREAS.map((area) => {
    const pool = records.filter((r) => r.area === area);
    const tagged = pool.filter(
      (r) => (r.facet_assignments?.evaluator || []).length > 0,
    ).length;
    evalTaggedTotal += tagged;
    const counts = {};
    for (const opt of evalFacet.options) {
      const n = pool.filter((r) =>
        (r.facet_assignments?.evaluator || []).includes(opt.id),
      ).length;
      counts[opt.id] = n;
      if (n > maxHeatCell) maxHeatCell = n;
    }
    return { area, total: pool.length, tagged, counts };
  });

  const envRows = envFacet.options
    .map((opt, idx) => {
      const matched = records.filter((r) =>
        (r.facet_assignments?.environment || []).includes(opt.id),
      );
      return {
        id: opt.id,
        label: opt.label,
        order: idx,
        count: matched.length,
        byArea: Object.fromEntries(
          AREAS.map((a) => [a, matched.filter((r) => r.area === a).length]),
        ),
      };
    })
    .sort((a, b) => b.count - a.count || a.order - b.order);

  // Evaluation analytics summary (data/eval-summary.json)
  const evalSummary = loadJsonFallback(root, "data/eval-summary.json") || {};
  const evalAnalytics = computeEvalAnalytics(evalSummary);

  return {
    total: records.length,
    asOf: period.asOf,
    areas,
    nameById,
    codeCount,
    dataCount,
    resultCount: results.size,
    cadenceYear,
    cadenceMonths,
    cadenceTotal,
    recentStart,
    recentTotal: recentRecords.length,
    recentAreas,
    recentMonths,
    latestSix,
    genealogyAreas,
    taxonomy: {
      evaluatorOptions: evalFacet.options,
      heatmapRows,
      maxHeatCell,
      evalTaggedTotal,
      envRows,
    },
    evalAnalytics,
  };
}

/**
 * Deterministically generate or verify all 32 dual-theme bilingual SVG assets.
 * @returns {{ files: string[], stale: string[], count: number }}
 */
export function generateAssets(
  root,
  records,
  period,
  results,
  options = {},
) {
  const { check = false } = options;
  const stats = computeStats(root, records, period, results);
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
      outputs.set(
        `assets/latest-radar-${lang}-${theme}.svg`,
        renderLatestRadarSvg(lang, theme, stats),
      );
      outputs.set(
        `assets/landscape-${lang}-${theme}.svg`,
        renderLandscapeSvg(lang, theme, stats),
      );
      outputs.set(
        `assets/taxonomy-matrix-${lang}-${theme}.svg`,
        renderTaxonomyMatrixSvg(lang, theme, stats),
      );
      outputs.set(
        `assets/model-matrix-${lang}-${theme}.svg`,
        renderModelMatrixSvg(lang, theme, stats),
      );
      outputs.set(
        `assets/progress-dumbbell-${lang}-${theme}.svg`,
        renderProgressDumbbellSvg(lang, theme, stats),
      );
      outputs.set(
        `assets/method-adoption-${lang}-${theme}.svg`,
        renderMethodAdoptionSvg(lang, theme, stats),
      );
    }
  }

  const stale = [];
  for (const [relPath, rawContent] of outputs) {
    const content = rawContent
      .split("\n")
      .map((line) => line.trimEnd())
      .join("\n");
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

  return { files: [...outputs.keys()], stale, count: outputs.size };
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
