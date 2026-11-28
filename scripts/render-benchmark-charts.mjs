/** Deterministic dual-theme horizontal score bar chart generator for all chartable benchmarks. */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif";
const MONO =
  "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";

const SVG_WIDTH = 840;
const MAX_DISPLAY_ENTRIES = 12;
const ROW_HEIGHT = 30;
const BAR_HEIGHT = 16;
const BAR_X = 300;
const BAR_W = 435;
const RIGHT_EDGE = 822;
const LEFT_PAD = 18;

const COLORED_FAMILIES = ["OpenAI", "Anthropic", "Google", "DeepSeek", "Qwen"];
const GENERIC_UNITS = new Set(["", "score", "scores", "unitless", "none", "n/a"]);

const STATUS_LABELS = {
  live: "Leaderboard snapshot",
  "verified-snapshot": "Verified snapshot",
  "paper-snapshot": "Paper snapshot",
};

const THEMES = {
  light: {
    cardBg: "#FFFFFF",
    cardBorder: "#E2E8F0",
    ink: "#0F172A",
    inkSub: "#475569",
    inkMuted: "#64748B",
    grid: "#E2E8F0",
    trackBg: "#F1F5F9",
    badgeBg: "#F1F5F9",
    badgeBorder: "#CBD5E1",
    badgeInk: "#334155",
    dirHigherBg: "#ECFDF5",
    dirHigherBorder: "#A7F3D0",
    dirHigherInk: "#047857",
    dirLowerBg: "#EFF6FF",
    dirLowerBorder: "#BFDBFE",
    dirLowerInk: "#1D4ED8",
    baselineLine: "#E11D48",
    baselineBg: "#FFF1F2",
    baselineBorder: "#FECDD3",
    baselineInk: "#BE123C",
    families: {
      OpenAI: "#4F46E5",
      Anthropic: "#D97706",
      Google: "#0D9488",
      DeepSeek: "#0284C7",
      Qwen: "#7C3AED",
      Meta: "#64748B",
      Other: "#64748B",
    },
  },
  dark: {
    cardBg: "#161B22",
    cardBorder: "#30363D",
    ink: "#F0F6FC",
    inkSub: "#94A3B8",
    inkMuted: "#8B949E",
    grid: "#21262D",
    trackBg: "#21262D",
    badgeBg: "#21262D",
    badgeBorder: "#30363D",
    badgeInk: "#C9D1D9",
    dirHigherBg: "#022C22",
    dirHigherBorder: "#065F46",
    dirHigherInk: "#6EE7B7",
    dirLowerBg: "#172554",
    dirLowerBorder: "#1E40AF",
    dirLowerInk: "#93C5FD",
    baselineLine: "#FB7185",
    baselineBg: "#2C1219",
    baselineBorder: "#881337",
    baselineInk: "#FDA4AF",
    families: {
      OpenAI: "#818CF8",
      Anthropic: "#FBBF24",
      Google: "#2DD4BF",
      DeepSeek: "#38BDF8",
      Qwen: "#A78BFA",
      Meta: "#94A3B8",
      Other: "#94A3B8",
    },
  },
};

function stripControlChars(str) {
  return String(str ?? "").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");
}

function esc(value) {
  return stripControlChars(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeXmlId(value) {
  const cleaned = String(value ?? "chart").replace(/[^A-Za-z0-9_-]+/g, "-");
  return /^[A-Za-z_]/.test(cleaned) ? cleaned : `c-${cleaned}`;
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

function charVisualUnit(ch) {
  if (isWideChar(ch)) return 1.9;
  if (ch === "M" || ch === "W" || ch === "@") return 1.25;
  if (ch >= "A" && ch <= "Z") return 1.12;
  if ("ilI1.,:;'|· ".includes(ch)) return 0.6;
  return 1.0;
}

function visualUnits(str) {
  let total = 0;
  for (const ch of String(str ?? "")) {
    total += charVisualUnit(ch);
  }
  return total;
}

function monoUnits(str) {
  let total = 0;
  for (const ch of String(str ?? "")) {
    total += isWideChar(ch) ? 2.0 : 1.0;
  }
  return total;
}

function truncateVisual(str, maxUnits) {
  const text = stripControlChars(str).replace(/\s+/g, " ").trim();
  if (visualUnits(text) <= maxUnits) return text;
  const budget = Math.max(2, maxUnits - 1.1);
  let acc = 0;
  let out = "";
  let nextChar = "";
  const chars = [...text];
  for (let i = 0; i < chars.length; i += 1) {
    const ch = chars[i];
    const u = charVisualUnit(ch);
    if (acc + u > budget) {
      nextChar = ch;
      break;
    }
    out += ch;
    acc += u;
  }
  if (/[A-Za-z0-9]/.test(nextChar) && /[A-Za-z0-9]$/.test(out)) {
    const lastSpace = out.lastIndexOf(" ");
    if (lastSpace > 0 && visualUnits(out.slice(0, lastSpace)) >= budget * 0.65) {
      out = out.slice(0, lastSpace);
    }
  }
  out = out.replace(/[\s,.;:、，；：/(-]+$/, "");
  return `${out}…`;
}

function resolveFamilyColor(theme, family) {
  if (family && Object.prototype.hasOwnProperty.call(theme.families, family)) {
    return theme.families[family];
  }
  return theme.families.Other;
}

function buildLegendItems(theme, entries) {
  const presentColored = new Set();
  let hasMeta = false;
  let hasOther = false;

  for (const entry of entries) {
    const fam = entry.model_family;
    if (COLORED_FAMILIES.includes(fam)) {
      presentColored.add(fam);
    } else if (fam === "Meta") {
      hasMeta = true;
    } else {
      hasOther = true;
    }
  }

  const items = [];
  for (const fam of COLORED_FAMILIES) {
    if (presentColored.has(fam)) {
      items.push({ label: fam, color: theme.families[fam] });
    }
  }
  if (hasMeta && hasOther) {
    items.push({ label: "Meta / Other", color: theme.families.Other });
  } else if (hasMeta) {
    items.push({ label: "Meta", color: theme.families.Meta });
  } else if (hasOther) {
    items.push({ label: "Other", color: theme.families.Other });
  }
  return items;
}

function formatMetricWithUnit(metricLabel, unit) {
  const label = stripControlChars(metricLabel).replace(/\s+/g, " ").trim();
  const rawUnit = stripControlChars(unit).replace(/\s+/g, " ").trim();
  if (!label) return rawUnit;
  if (!rawUnit || GENERIC_UNITS.has(rawUnit.toLowerCase())) return label;
  const lowerLabel = label.toLowerCase();
  const lowerUnit = rawUnit.toLowerCase();
  if (rawUnit === "%" && (label.includes("%") || lowerLabel.includes("percent"))) {
    return label;
  }
  if (
    lowerLabel.includes(`(${lowerUnit})`) ||
    lowerLabel.endsWith(` ${lowerUnit}`) ||
    lowerLabel === lowerUnit
  ) {
    return label;
  }
  return `${label} (${rawUnit})`;
}

function formatScoreNumber(score) {
  if (typeof score !== "number" || !Number.isFinite(score)) return "—";
  if (score === 0) return "0";
  const abs = Math.abs(score);
  if (abs >= 1000) {
    return Number(score.toFixed(1)).toLocaleString("en-US", {
      maximumFractionDigits: 1,
    });
  }
  if (abs >= 100) {
    return String(Number(score.toFixed(2)));
  }
  if (abs < 0.0001) {
    return String(Number(score.toPrecision(3)));
  }
  return String(Number(score.toFixed(4)));
}

function formatScoreLabel(score, unit) {
  const numStr = formatScoreNumber(score);
  if (numStr === "—") return numStr;
  const rawUnit = stripControlChars(unit).replace(/\s+/g, " ").trim();
  if (!rawUnit || GENERIC_UNITS.has(rawUnit.toLowerCase())) {
    return numStr;
  }
  if (rawUnit === "%") {
    return `${numStr}%`;
  }
  if (rawUnit === "$") {
    return numStr.startsWith("-") ? `-$${numStr.slice(1)}` : `$${numStr}`;
  }
  // Attach compact short units (e.g. ms, s, F1, EM, pts) when they fit cleanly
  if (rawUnit.length <= 4 && !/\s/.test(rawUnit) && numStr.length + 1 + rawUnit.length <= 10) {
    return `${numStr} ${rawUnit}`;
  }
  return numStr;
}

function formatAxisTick(value, unit) {
  if (!Number.isFinite(value)) return "0";
  const rounded = Math.abs(value) < 1e-9 ? 0 : value;
  const abs = Math.abs(rounded);
  let numStr;
  if (abs >= 1000) {
    numStr = Number(rounded.toFixed(0)).toLocaleString("en-US");
  } else if (abs >= 10) {
    numStr = String(Number(rounded.toFixed(1)));
  } else {
    numStr = String(Number(rounded.toFixed(2)));
  }
  return unit === "%" ? `${numStr}%` : numStr;
}

function isDistinctModelDisplay(methodName, modelDisplay) {
  const m = stripControlChars(methodName).trim();
  const d = stripControlChars(modelDisplay).trim();
  if (!d || d === "—" || d === "-") return false;
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const nm = norm(m);
  const nd = norm(d);
  if (!nd) return false;
  return nm !== nd && !nm.includes(nd);
}

function formatLeftLabel(entry) {
  const rawMethod =
    stripControlChars(
      entry.method_name || entry.method || entry.model_display || entry.id || "Unknown",
    )
      .replace(/\s+/g, " ")
      .trim() || "Unknown";

  const hasTag =
    entry.model_id !== null &&
    entry.model_id !== undefined &&
    isDistinctModelDisplay(rawMethod, entry.model_display);

  // Left label column x=18..288 (270px); at font-size 11.2, 39.5 units ~= 252px max
  const totalBudget = 39.5;
  if (!hasTag) {
    return {
      methodText: truncateVisual(rawMethod, totalBudget),
      modelText: null,
    };
  }

  const rawModel = stripControlChars(entry.model_display).replace(/\s+/g, " ").trim();
  const sepUnits = 2.4;
  const mU = visualUnits(rawMethod);
  const dU = visualUnits(rawModel);

  if (mU + sepUnits + dU <= totalBudget) {
    return { methodText: rawMethod, modelText: rawModel };
  }

  const dBudget = Math.min(dU, Math.max(13.5, totalBudget - Math.min(mU, 22.5) - sepUnits));
  const mBudget = Math.max(11, totalBudget - dBudget - sepUnits);
  return {
    methodText: truncateVisual(rawMethod, mBudget),
    modelText: truncateVisual(rawModel, dBudget),
  };
}

function extractEnglishSplit(rawSplit) {
  if (!rawSplit) return "";
  if (typeof rawSplit === "object") {
    return stripControlChars(rawSplit.en || rawSplit.zh || "")
      .replace(/\s+/g, " ")
      .trim();
  }
  const text = stripControlChars(rawSplit).replace(/\s+/g, " ").trim();
  if (!text) return "";

  if (text.startsWith("{") && text.endsWith("}")) {
    try {
      const parsed = JSON.parse(text);
      if (parsed && typeof parsed === "object") {
        return stripControlChars(parsed.en || parsed.zh || "")
          .replace(/\s+/g, " ")
          .trim();
      }
    } catch {
      // Fall through to Python dict repr parsing
    }
    const extractKey = (key) => {
      const keyRe = new RegExp(`['"]${key}['"]\\s*:\\s*(['"])`);
      const match = keyRe.exec(text);
      if (!match) return "";
      const quote = match[1];
      let i = match.index + match[0].length;
      let out = "";
      while (i < text.length) {
        const ch = text[i];
        if (ch === "\\" && i + 1 < text.length) {
          const nxt = text[i + 1];
          out += nxt === "n" ? " " : nxt;
          i += 2;
          continue;
        }
        if (ch === quote) break;
        out += ch;
        i += 1;
      }
      return out.replace(/\s+/g, " ").trim();
    };
    return extractKey("en") || extractKey("zh") || "";
  }
  return text;
}

function sortEntriesBestFirst(entries, direction) {
  const valid = entries.filter(
    (e) => e && typeof e.score === "number" && Number.isFinite(e.score),
  );
  const cmpName = (a, b) =>
    String(a.method_name || a.method || "").localeCompare(
      String(b.method_name || b.method || ""),
    ) || String(a.id || "").localeCompare(String(b.id || ""));
  return [...valid].sort((a, b) =>
    direction === "lower"
      ? a.score - b.score || cmpName(a, b)
      : b.score - a.score || cmpName(a, b),
  );
}

function computeAxisScale(track, entries) {
  const scores = entries.map((e) => e.score);
  const minScore = scores.length > 0 ? Math.min(...scores) : 0;
  const maxScore = scores.length > 0 ? Math.max(...scores) : 100;
  const range =
    Array.isArray(track.range) &&
    track.range.length === 2 &&
    Number.isFinite(track.range[0]) &&
    Number.isFinite(track.range[1])
      ? track.range
      : null;

  let axisMin;
  let axisMax;
  if (range && range[0] === 0 && range[1] === 100) {
    axisMin = 0;
    axisMax = 100;
  } else if (range && range[0] === 0 && range[1] === 1) {
    axisMin = 0;
    axisMax = 1;
  } else {
    axisMin = Math.min(0, minScore);
    axisMax = maxScore > 0 ? maxScore * 1.1 : Math.max(0, maxScore * 1.1);
  }

  if (!Number.isFinite(axisMin)) axisMin = 0;
  if (!Number.isFinite(axisMax) || axisMax <= axisMin) {
    axisMax = axisMin + (Math.abs(axisMin) > 0 ? Math.abs(axisMin) * 0.2 : 1);
  }

  return { axisMin, axisMax, span: axisMax - axisMin };
}

/**
 * Render a single benchmark's dual-theme horizontal score bar chart SVG.
 * @param {object} bm - Benchmark entry from data/eval-summary.json
 * @param {"light"|"dark"} themeName
 * @returns {string}
 */
export function renderBenchmarkChartSvg(bm, themeName) {
  const t = THEMES[themeName] || THEMES.light;
  const track = bm.primary_track || {};
  const direction = track.direction === "lower" ? "lower" : "higher";
  const allEntries = sortEntriesBestFirst(track.entries || [], direction);
  const displayed = allEntries.slice(0, MAX_DISPLAY_ENTRIES);
  const hiddenCount = Math.max(0, allEntries.length - displayed.length);

  const unit = stripControlChars(track.unit ?? "").trim();
  const metricText = formatMetricWithUnit(track.metric_label || "Score", unit);
  const bmName = stripControlChars(bm.name || bm.id || "Benchmark").trim();
  const prefix = `chart-${safeXmlId(bm.id)}-${themeName}`;

  const { axisMin, axisMax, span } = computeAxisScale(track, displayed);
  const valueToX = (val) => {
    const ratio = Math.max(0, Math.min(1, (val - axisMin) / span));
    return BAR_X + ratio * BAR_W;
  };
  const zeroX = valueToX(0);

  const baselineScore =
    bm.launch_baseline &&
    typeof bm.launch_baseline.score === "number" &&
    Number.isFinite(bm.launch_baseline.score)
      ? bm.launch_baseline.score
      : null;
  const hasBaseline =
    baselineScore !== null && baselineScore >= axisMin && baselineScore <= axisMax;

  // Vertical layout coordinates
  const headerDividerY = 58;
  const plotTop = 64;
  const plotBottom = plotTop + displayed.length * ROW_HEIGHT;
  const footerDividerY = hasBaseline ? plotBottom + 24 : plotBottom + 17;
  const footerTextY = footerDividerY + 16;
  const totalHeight = footerDividerY + 26;

  // Header top-right badges (right-aligned from RIGHT_EDGE)
  const countText = `${allEntries.length} recorded`;
  const countPillW = Math.max(78, Math.round(monoUnits(countText) * 6.2 + 18));
  const countPillX = RIGHT_EDGE - countPillW;

  const dirText = direction === "lower" ? "Lower is better ↓" : "Higher is better ↑";
  const dirPillW = Math.round(visualUnits(dirText) * 6.0 + 18);
  const dirPillX = countPillX - 8 - dirPillW;
  const dirBg = direction === "lower" ? t.dirLowerBg : t.dirHigherBg;
  const dirBorder = direction === "lower" ? t.dirLowerBorder : t.dirHigherBorder;
  const dirInk = direction === "lower" ? t.dirLowerInk : t.dirHigherInk;

  // Header top-left title (safely truncated to never collide with top-right badges)
  const titleAvailPx = Math.max(180, dirPillX - 14 - LEFT_PAD);
  const displayName = truncateVisual(bmName, Math.min(34, Math.floor(titleAvailPx / 13)));
  const nameEstPx = visualUnits(displayName) * 8.1;
  const metricAvailPx = titleAvailPx - nameEstPx - 16;
  const displayMetric =
    metricAvailPx >= 48
      ? truncateVisual(metricText, Math.max(8, Math.floor(metricAvailPx / 6.9)))
      : "";

  // Header sub-row: Model Family color legend (only families present in displayed bars)
  const legendItems = buildLegendItems(t, displayed);
  let legX = LEFT_PAD;
  const legendMarkup = legendItems
    .map((item) => {
      const x = legX;
      legX += 13 + Math.round(visualUnits(item.label) * 6.3) + 14;
      return `<rect x="${x}" y="41.5" width="8.5" height="8.5" rx="2.5" fill="${item.color}"/><text x="${x + 13}" y="49.5" fill="${t.inkSub}">${esc(item.label)}</text>`;
    })
    .join("");

  // Subtle vertical axis guide lines
  const tickValues = [axisMin, axisMin + span / 2, axisMax];
  const guideLines = tickValues
    .map((val, idx) => {
      if (idx === 0) return "";
      const gx = valueToX(val).toFixed(1);
      return `  <line x1="${gx}" y1="${plotTop + 2}" x2="${gx}" y2="${plotBottom - 2}" stroke="${t.grid}" stroke-width="1" stroke-dasharray="2 3"/>`;
    })
    .filter(Boolean);

  if (axisMin < 0 && axisMax > 0) {
    guideLines.push(
      `  <line x1="${zeroX.toFixed(1)}" y1="${plotTop + 2}" x2="${zeroX.toFixed(1)}" y2="${plotBottom - 2}" stroke="${t.inkMuted}" stroke-opacity="0.45" stroke-width="1"/>`,
    );
  }

  // Horizontal bar rows split into compact inherited-attribute SVG layers
  const trackRects = [];
  const barRects = [];
  const leftLabels = [];
  const scoreLabels = [];

  for (let idx = 0; idx < displayed.length; idx += 1) {
    const entry = displayed[idx];
    const rowY = plotTop + idx * ROW_HEIGHT;
    const barY = rowY + Math.round((ROW_HEIGHT - BAR_HEIGHT) / 2);
    const textY = rowY + 19;
    const isTop = idx === 0;
    const barColor = resolveFamilyColor(t, entry.model_family);
    const barOpacity = isTop ? "0.96" : "0.82";
    const { methodText, modelText } = formatLeftLabel(entry);
    const scoreText = formatScoreLabel(entry.score, unit);

    trackRects.push(
      `    <rect x="${BAR_X}" y="${barY}" width="${BAR_W}" height="${BAR_HEIGHT}" rx="4"/>`,
    );

    if (entry.score === 0) {
      const tickX = Math.max(
        BAR_X,
        Math.min(BAR_X + BAR_W - 2, zeroX - (axisMin < 0 ? 1 : 0)),
      );
      barRects.push(
        `    <rect x="${tickX.toFixed(1)}" y="${barY}" width="2" height="${BAR_HEIGHT}" rx="1" fill="${barColor}" fill-opacity="${barOpacity}"/>`,
      );
    } else if (axisMin < 0 && entry.score < 0) {
      const vx = valueToX(entry.score);
      const w = Math.max(3, Math.min(zeroX - BAR_X, zeroX - vx));
      const bx = zeroX - w;
      const rx = w >= 6 ? "4" : "1.5";
      barRects.push(
        `    <rect x="${bx.toFixed(1)}" y="${barY}" width="${w.toFixed(1)}" height="${BAR_HEIGHT}" rx="${rx}" fill="${barColor}" fill-opacity="${barOpacity}"/>`,
      );
    } else {
      const startX = axisMin < 0 ? zeroX : BAR_X;
      const endX = valueToX(entry.score);
      const w = Math.max(3, Math.min(BAR_X + BAR_W - startX, endX - startX));
      const rx = w >= 6 ? "4" : "1.5";
      barRects.push(
        `    <rect x="${startX.toFixed(1)}" y="${barY}" width="${w.toFixed(1)}" height="${BAR_HEIGHT}" rx="${rx}" fill="${barColor}" fill-opacity="${barOpacity}"/>`,
      );
    }

    const modelSpan = modelText
      ? `<tspan fill="${t.inkMuted}" font-weight="400" font-size="10.4"> · ${esc(modelText)}</tspan>`
      : "";
    leftLabels.push(
      `    <text x="${LEFT_PAD}" y="${textY}" fill="${isTop ? t.ink : t.inkSub}" font-weight="${isTop ? "700" : "600"}">${esc(methodText)}${modelSpan}</text>`,
    );
    scoreLabels.push(
      `      <text x="${RIGHT_EDGE}" y="${textY}" fill="${isTop ? t.ink : t.inkSub}" font-weight="${isTop ? "700" : "600"}">${esc(scoreText)}</text>`,
    );
  }

  // Launch baseline dashed reference line & bottom pill
  let baselineShapeMarkup = "";
  let baselineTextMarkup = "";
  let pillRange = null;
  if (hasBaseline) {
    const bx = valueToX(baselineScore);
    const pillText = `Launch: ${formatScoreLabel(baselineScore, unit)}`;
    const pillW = Math.round(monoUnits(pillText) * 5.9 + 16);
    const pillX = Math.max(BAR_X, Math.min(BAR_X + BAR_W - pillW, bx - pillW / 2));
    const pillY = plotBottom + 1;
    pillRange = [pillX - 6, pillX + pillW + 6];
    baselineShapeMarkup = `  <line x1="${bx.toFixed(1)}" y1="${plotTop}" x2="${bx.toFixed(1)}" y2="${pillY}" stroke="${t.baselineLine}" stroke-width="1.35" stroke-dasharray="3.5 2.5" stroke-opacity="0.88"/>\n  <rect x="${pillX.toFixed(1)}" y="${pillY}" width="${pillW}" height="17" rx="8.5" fill="${t.baselineBg}" stroke="${t.baselineBorder}" stroke-width="1"/>`;
    baselineTextMarkup = `    <text x="${(pillX + pillW / 2).toFixed(1)}" y="${pillY + 11.8}" fill="${t.baselineInk}" font-size="9.5" font-weight="600" text-anchor="middle">${esc(pillText)}</text>`;
  }

  // Bottom axis tick labels (skip any tick that collides with the Launch pill)
  const tickY = hasBaseline ? plotBottom + 13 : plotBottom + 10.5;
  const ticksMarkup = tickValues
    .map((val, idx) => {
      const tx = valueToX(val);
      const label = formatAxisTick(val, unit);
      const anchor = idx === 0 ? "start" : idx === 2 ? "end" : "middle";
      const approxW = monoUnits(label) * 5.7;
      const leftEdge =
        anchor === "start" ? tx : anchor === "end" ? tx - approxW : tx - approxW / 2;
      const rightEdge = leftEdge + approxW;
      if (pillRange && rightEdge >= pillRange[0] && leftEdge <= pillRange[1]) {
        return "";
      }
      return `<text x="${tx.toFixed(1)}" y="${tickY}" text-anchor="${anchor}">${esc(label)}</text>`;
    })
    .filter(Boolean)
    .join("");

  // Footer context note + overflow count
  const rightFooterText =
    hiddenCount > 0 ? `+${hiddenCount} more entries in JSON` : "";
  const statusNote = STATUS_LABELS[bm.tracking_status] || "Source-bounded snapshot";
  const disclaimer = "Not an exhaustive leaderboard";
  const splitText = extractEnglishSplit(track.split);
  const maxFooterUnits = hiddenCount > 0 ? 106 : 138;
  const fixedUnits = visualUnits(`${statusNote} ·  · ${disclaimer}`);
  const splitBudget = Math.max(0, maxFooterUnits - fixedUnits);
  const clippedSplit =
    splitText && splitBudget >= 14 ? truncateVisual(splitText, splitBudget) : "";
  const leftFooterText = clippedSplit
    ? `${statusNote} · ${clippedSplit} · ${disclaimer}`
    : `${statusNote} · ${disclaimer}`;

  const titleMeta = `${bmName} — ${metricText}`;
  const descMeta = `${allEntries.length} recorded entries (${direction === "lower" ? "lower is better" : "higher is better"}), showing top ${displayed.length}. ${statusNote}; not an exhaustive leaderboard.`;

  const lines = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${SVG_WIDTH}" height="${totalHeight}" viewBox="0 0 ${SVG_WIDTH} ${totalHeight}" font-family="${SANS}" role="img" aria-labelledby="${prefix}-title ${prefix}-desc">`,
    `  <title id="${prefix}-title">${esc(titleMeta)}</title>`,
    `  <desc id="${prefix}-desc">${esc(descMeta)}</desc>`,
    `  <rect x="0.5" y="0.5" width="${SVG_WIDTH - 1}" height="${totalHeight - 1}" rx="12" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="1"/>`,
    `  <text x="${LEFT_PAD}" y="27" fill="${t.ink}" font-size="14" font-weight="700">${esc(displayName)}${displayMetric ? `<tspan fill="${t.inkSub}" font-size="12" font-weight="500"> · ${esc(displayMetric)}</tspan>` : ""}</text>`,
    `  <rect x="${dirPillX}" y="12" width="${dirPillW}" height="20" rx="10" fill="${dirBg}" stroke="${dirBorder}" stroke-width="1"/>`,
    `  <text x="${(dirPillX + dirPillW / 2).toFixed(1)}" y="25.3" fill="${dirInk}" font-size="10" font-weight="700" text-anchor="middle">${esc(dirText)}</text>`,
    `  <rect x="${countPillX}" y="12" width="${countPillW}" height="20" rx="10" fill="${t.badgeBg}" stroke="${t.badgeBorder}" stroke-width="1"/>`,
    ...(legendMarkup ? [`  <g font-size="10.5" font-weight="600">${legendMarkup}</g>`] : []),
    `  <line x1="${LEFT_PAD}" y1="${headerDividerY}" x2="${RIGHT_EDGE}" y2="${headerDividerY}" stroke="${t.grid}" stroke-width="1"/>`,
    ...guideLines,
    ...(trackRects.length ? [`  <g fill="${t.trackBg}">`, ...trackRects, `  </g>`] : []),
    ...(barRects.length ? [`  <g>`, ...barRects, `  </g>`] : []),
    ...(leftLabels.length ? [`  <g font-size="11.2">`, ...leftLabels, `  </g>`] : []),
    ...(baselineShapeMarkup ? [baselineShapeMarkup] : []),
    `  <g font-family="${MONO}">`,
    `    <text x="${(countPillX + countPillW / 2).toFixed(1)}" y="25.3" fill="${t.badgeInk}" font-size="10" font-weight="600" text-anchor="middle">${esc(countText)}</text>`,
    ...(scoreLabels.length
      ? [`    <g font-size="11.5" text-anchor="end">`, ...scoreLabels, `    </g>`]
      : []),
    ...(baselineTextMarkup ? [baselineTextMarkup] : []),
    ...(ticksMarkup
      ? [`    <g fill="${t.inkMuted}" font-size="9.2" font-weight="500">${ticksMarkup}</g>`]
      : []),
    ...(rightFooterText
      ? [
          `    <text x="${RIGHT_EDGE}" y="${footerTextY}" fill="${t.inkSub}" font-size="9.8" font-weight="600" text-anchor="end">${esc(rightFooterText)}</text>`,
        ]
      : []),
    `  </g>`,
    `  <line x1="${LEFT_PAD}" y1="${footerDividerY}" x2="${RIGHT_EDGE}" y2="${footerDividerY}" stroke="${t.grid}" stroke-width="1"/>`,
    `  <text x="${LEFT_PAD}" y="${footerTextY}" fill="${t.inkMuted}" font-size="9.8" font-weight="500">${esc(leftFooterText)}</text>`,
    `</svg>`,
    "",
  ];

  return lines.join("\n");
}

/**
 * Deterministically generate or verify all dual-theme per-benchmark score charts.
 * @param {string} root - Repository root directory
 * @param {object} [evalSummary] - Parsed data/eval-summary.json (loaded from root if omitted)
 * @param {{ check?: boolean }} [options]
 * @returns {{ files: string[], stale: string[], count: number }}
 */
export function generateBenchmarkCharts(root, evalSummary, options = {}) {
  const { check = false } = options;
  const summary =
    evalSummary ||
    JSON.parse(readFileSync(resolve(root, "data/eval-summary.json"), "utf8"));

  const benchmarks = Object.values(summary.benchmarks || {})
    .filter(
      (bm) =>
        bm &&
        bm.has_chart === true &&
        bm.primary_track &&
        Array.isArray(bm.primary_track.entries) &&
        bm.primary_track.entries.some(
          (e) => e && typeof e.score === "number" && Number.isFinite(e.score),
        ),
    )
    .sort((a, b) => String(a.id).localeCompare(String(b.id)));

  const outputs = new Map();
  const expectedNames = new Set();

  for (const bm of benchmarks) {
    for (const theme of ["light", "dark"]) {
      const filename = `${bm.id}-${theme}.svg`;
      const relPath = `assets/charts/${filename}`;
      expectedNames.add(filename);
      outputs.set(relPath, renderBenchmarkChartSvg(bm, theme));
    }
  }

  const stale = [];
  const chartsDir = resolve(root, "assets/charts");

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

  if (existsSync(chartsDir)) {
    const orphans = readdirSync(chartsDir)
      .filter((name) => name.endsWith(".svg") && !expectedNames.has(name))
      .sort();
    for (const name of orphans) {
      stale.push(`assets/charts/${name}`);
      if (!check) {
        unlinkSync(resolve(chartsDir, name));
      }
    }
  }

  return { files: [...outputs.keys()], stale, count: outputs.size };
}

const isMain =
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const root = REPO_ROOT;
  const evalSummary = JSON.parse(
    readFileSync(resolve(root, "data/eval-summary.json"), "utf8"),
  );
  const check = process.argv.includes("--check");
  const { files, stale, count } = generateBenchmarkCharts(root, evalSummary, {
    check,
  });
  if (check && stale.length) {
    const preview = stale.slice(0, 20).join(", ");
    const more = stale.length > 20 ? ` (+${stale.length - 20} more)` : "";
    console.error(`Stale or orphaned benchmark charts (${stale.length}): ${preview}${more}`);
    process.exitCode = 1;
  } else {
    console.log(
      `Benchmark charts ${check ? "verified" : "updated"}: ${count} files (${files.length / 2} benchmarks).`,
    );
  }
}
