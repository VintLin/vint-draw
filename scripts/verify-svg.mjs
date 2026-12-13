#!/usr/bin/env node
/**
 * vint-draw SVG geometry & theme verifier
 * Checks XML validity, dual-theme CSS variables, text overlaps, text-box overflows,
 * tight padding, and canvas-edge clipping using headless Chrome getBoundingClientRect().
 *
 * Usage:
 *   node scripts/verify-svg.mjs <file-or-dir> [...] [--render <out-dir>] [--strict]
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "google-chrome",
  "chromium",
].filter(Boolean);

function findChrome() {
  for (const c of CHROME_CANDIDATES) {
    if (c.startsWith("/")) {
      if (fs.existsSync(c)) return c;
    } else {
      try {
        execFileSync("which", [c], { stdio: "ignore" });
        return c;
      } catch {}
    }
  }
  return null;
}

function collectSvgs(inputs) {
  const out = [];
  for (const input of inputs) {
    const full = path.resolve(input);
    if (!fs.existsSync(full)) continue;
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      for (const entry of fs.readdirSync(full).sort()) {
        const sub = path.join(full, entry);
        if (fs.statSync(sub).isDirectory()) {
          if (entry === "node_modules" || entry.startsWith(".")) continue;
          out.push(...collectSvgs([sub]));
        } else if (entry.endsWith(".svg") && entry !== "style-base.svg") {
          out.push(sub);
        }
      }
    } else if (full.endsWith(".svg")) {
      out.push(full);
    }
  }
  return out;
}

function staticChecks(file, src) {
  const issues = [];
  if (!src.includes("<svg") || !src.includes("</svg>")) {
    issues.push({ level: "error", msg: "Missing <svg> root element" });
  }
  if (!/viewBox="[^"]+"/.test(src)) {
    issues.push({ level: "error", msg: "Missing viewBox attribute" });
  }
  if (!src.includes("prefers-color-scheme: dark")) {
    issues.push({ level: "warn", msg: "Missing @media (prefers-color-scheme: dark) theme block" });
  }
  if (/<image\b/i.test(src)) {
    issues.push({ level: "error", msg: "External or embedded raster <image> is forbidden" });
  }
  // Guard against CSS fill overriding SVG fill="none" on open paths (destroys hollow 3D perspective)
  const bodyNoStyle = src.replace(/<style>[\s\S]*?<\/style>/g, "");
  if (/class="[^"]*\bhl-(?:sil|hi-plate|lo-plate|plate)\b[^"]*"[^>]*\bfill="none"|\bfill="none"[^>]*class="[^"]*\bhl-(?:sil|hi-plate|lo-plate|plate)\b/i.test(bodyNoStyle)) {
    issues.push({ level: "error", msg: "CSS .hl-sil/.hl-*-plate overrides fill=\"none\"; use stroke-only .hl-edge-line/.hl-hi-line/.hl-lo-line/.hl-crease instead" });
  }
  const openPlatePaths = [...bodyNoStyle.matchAll(/<path\b[^>]*\bd="([^"]+)"[^>]*\bclass="[^"]*\bhl-(?:sil|hi-plate|lo-plate|plate)\b[^"]*"[^>]*>/gi)]
    .filter((m) => !/[Zz]\s*$/.test(m[1].trim()));
  if (openPlatePaths.length > 0) {
    issues.push({ level: "error", msg: `Filled .hl-sil/.hl-*-plate used on ${openPlatePaths.length} open (non-Z) <path>(s); use stroke-only .hl-*-line class` });
  }
  // Enforce strict vintlin.com 2-weight (400/500) & zero inline font override typography
  const inlineSizeMatches = bodyNoStyle.match(/\bfont-size="[^"]+"/g);
  if (inlineSizeMatches) {
    issues.push({ level: "error", msg: `Inline font-size overrides forbidden (${inlineSizeMatches.length} found); use canonical .t-* classes` });
  }
  const inlineWeightMatches = bodyNoStyle.match(/\bfont-weight="[^"]+"/g);
  if (inlineWeightMatches) {
    issues.push({ level: "error", msg: `Inline font-weight overrides forbidden (${inlineWeightMatches.length} found); use canonical .t-* classes` });
  }
  const heavyWeightMatches = src.match(/font-weight\s*[:=]\s*["']?(?:[6-9]\d\d|bold|bolder)/gi);
  if (heavyWeightMatches) {
    issues.push({ level: "error", msg: `Heavy font-weight (>500) forbidden; vint-draw uses only 400 & 500 (${heavyWeightMatches.join(", ")})` });
  }
  // Enforce mutual exclusion: colored fill + stroke on the same <rect> is forbidden
  const rectTags = bodyNoStyle.match(/<rect\b[^>]*>/g) || [];
  for (const tag of rectTags) {
    const hasAccentFill = /fill="var\(--(?:blue|amber|emerald|rose|violet)-(?:fill|strong|solid)\)"/.test(tag);
    const hasVisibleStroke = /stroke="(?!none")[^"]+"/.test(tag);
    if (hasAccentFill && hasVisibleStroke) {
      issues.push({ level: "error", msg: `CARD-FILL-STROKE-CONFLICT: colored fill and stroke cannot appear on the same <rect>` });
      break;
    }
  }
  return issues;
}

function runChromeAudit(chrome, files) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "vint-draw-audit-"));
  const htmlPath = path.join(tmpDir, "audit.html");

  const blocks = files.map((f, idx) => {
    const src = fs.readFileSync(f, "utf8");
    const b64 = Buffer.from(src, "utf8").toString("base64");
    return `<div class="svg-wrap" data-idx="${idx}" data-name="${path.basename(f)}" data-b64="${b64}" style="display:inline-block;margin:8px;">${src}</div>`;
  });

  const html = `<!DOCTYPE html><html><body style="margin:0;padding:0">
${blocks.join("\n")}
<pre id="out"></pre>
<script>
const report = [];
const parser = new DOMParser();
for (const wrap of document.querySelectorAll('.svg-wrap')) {
  const idx = Number(wrap.dataset.idx);
  const issues = [];
  // Strict XML check via DOMParser
  const rawXml = new TextDecoder().decode(Uint8Array.from(atob(wrap.dataset.b64), c => c.charCodeAt(0)));
  const xmlDoc = parser.parseFromString(rawXml, 'image/svg+xml');
  const parseErr = xmlDoc.querySelector('parsererror');
  if (parseErr) {
    issues.push({ level: 'error', msg: 'XML-PARSE-ERROR: ' + parseErr.textContent.trim().replace(/\\s+/g, ' ').slice(0, 160) });
  }
  const svg = wrap.querySelector('svg');
  if (!svg) {
    report.push({ idx, issues: [...issues, { level: 'error', msg: 'SVG failed to parse in browser DOM' }] });
    continue;
  }
  const sRect = svg.getBoundingClientRect();
  const rel = el => {
    const r = el.getBoundingClientRect();
    return { x: r.left - sRect.left, y: r.top - sRect.top, width: r.width, height: r.height };
  };

  const texts = [...svg.querySelectorAll('text')]
    .filter(el => el.dataset.ignoreAudit !== 'true')
    .map(el => ({ el, text: el.textContent.trim().replace(/\\s+/g, ' '), b: rel(el) }))
    .filter(t => t.text.length > 0 && t.b.width > 0 && t.b.height > 0);

  const rects = [...svg.querySelectorAll('rect')]
    .filter(el => el.dataset.ignoreAudit !== 'true')
    .map(el => ({ el, b: rel(el) }))
    .filter(r => r.b.width > 24 && r.b.height > 14 && !(r.b.width >= sRect.width * 0.92 && r.b.height >= sRect.height * 0.92));

  // 1. Text vs Text overlap
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i], b = texts[j];
      const ox = Math.min(a.b.x + a.b.width, b.b.x + b.b.width) - Math.max(a.b.x, b.b.x);
      const oy = Math.min(a.b.y + a.b.height, b.b.y + b.b.height) - Math.max(a.b.y, b.b.y);
      if (ox > 0 && oy > 0) {
        issues.push({
          level: 'error',
          msg: \`TEXT-OVERLAP (\${ox.toFixed(1)}×\${oy.toFixed(1)}px): "\${a.text}" vs "\${b.text}"\`
        });
      }
    }
  }

  // 2. Text vs enclosing rect overflow or tight padding
  for (const t of texts) {
    const tcx = t.b.x + t.b.width / 2;
    const tcy = t.b.y + t.b.height / 2;
    const candidates = rects.filter(r =>
      tcx >= r.b.x - 6 && tcx <= r.b.x + r.b.width + 6 &&
      tcy >= r.b.y - 2 && tcy <= r.b.y + r.b.height + 2
    ).sort((a, b) => (a.b.width * a.b.height) - (b.b.width * b.b.height));

    if (candidates.length > 0) {
      const r = candidates[0];
      const padL = t.b.x - r.b.x;
      const padR = (r.b.x + r.b.width) - (t.b.x + t.b.width);
      const padT = t.b.y - r.b.y;
      const padB = (r.b.y + r.b.height) - (t.b.y + t.b.height);
      if (padL < -0.5 || padR < -0.5 || padT < -0.5 || padB < -0.5) {
        issues.push({
          level: 'error',
          msg: \`OVERFLOW-BOX: "\${t.text}" (padL=\${padL.toFixed(1)}, padR=\${padR.toFixed(1)}, padT=\${padT.toFixed(1)}, padB=\${padB.toFixed(1)})\`
        });
      } else if (padL < 8 || padR < 8) {
        issues.push({
          level: 'warn',
          msg: \`TIGHT-PAD-X: "\${t.text}" (padL=\${padL.toFixed(1)}, padR=\${padR.toFixed(1)})\`
        });
      }
    }

    if (t.b.x < 14 || t.b.x + t.b.width > sRect.width - 14 || t.b.y < 10 || t.b.y + t.b.height > sRect.height - 10) {
      issues.push({
        level: 'error',
        msg: \`CANVAS-CLIP: "\${t.text}" outside safe margin\`
      });
    }
  }

  report.push({ idx, issues });
}
document.getElementById('out').textContent = JSON.stringify(report);
</script></body></html>`;

  fs.writeFileSync(htmlPath, html, "utf8");
  const dom = execFileSync(chrome, ["--headless=new", "--disable-gpu", "--dump-dom", `file://${htmlPath}`], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
    maxBuffer: 20 * 1024 * 1024,
  });
  fs.rmSync(tmpDir, { recursive: true, force: true });

  const match = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/);
  if (!match) return files.map((_, idx) => ({ idx, issues: [{ level: "error", msg: "Failed to read Chrome audit output" }] }));
  const decoded = match[1].replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  return JSON.parse(decoded);
}

function renderPreviews(chrome, files, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "vint-draw-render-"));
  for (const f of files) {
    const src = fs.readFileSync(f, "utf8");
    const vb = src.match(/viewBox="[^"]*?(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)"/);
    const w = vb ? Math.ceil(Number(vb[1])) : 960;
    const h = vb ? Math.ceil(Number(vb[2])) : 460;
    const base = path.basename(f, ".svg");

    for (const theme of ["light", "dark"]) {
      const themed = src.replace(/<svg\b/, `<svg data-theme="${theme}"`);
      const tmpSvg = path.join(tmpDir, `${base}-${theme}.svg`);
      fs.writeFileSync(tmpSvg, themed, "utf8");
      const outPng = path.join(outDir, `${base}-${theme}.png`);
      execFileSync(chrome, [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--force-device-scale-factor=2",
        `--window-size=${w},${h}`,
        `--screenshot=${outPng}`,
        `file://${tmpSvg}`,
      ], { stdio: "ignore", timeout: 15000 });
    }
  }
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

const args = process.argv.slice(2);
let renderDir = null;
let strict = false;
const targets = [];

for (let i = 0; i < args.length; i++) {
  if (args[i] === "--render" && args[i + 1]) {
    renderDir = path.resolve(args[++i]);
  } else if (args[i] === "--strict") {
    strict = true;
  } else {
    targets.push(args[i]);
  }
}

const files = collectSvgs(targets.length ? targets : ["references/blueprints", "assets/readme", "examples"]);
if (files.length === 0) {
  console.error("No SVG files found.");
  process.exit(1);
}

const chrome = findChrome();
const chromeResults = chrome ? runChromeAudit(chrome, files) : null;

let errorCount = 0;
let warnCount = 0;

for (let i = 0; i < files.length; i++) {
  const f = files[i];
  const src = fs.readFileSync(f, "utf8");
  const allIssues = [
    ...staticChecks(f, src),
    ...(chromeResults ? chromeResults[i].issues : []),
  ];
  const errs = allIssues.filter(x => x.level === "error");
  const warns = allIssues.filter(x => x.level === "warn");
  errorCount += errs.length;
  warnCount += warns.length;

  const relPath = path.relative(process.cwd(), f);
  if (allIssues.length === 0) {
    console.log(`PASS  ${relPath}`);
  } else {
    console.log(`${errs.length ? "FAIL" : "WARN"}  ${relPath}`);
    for (const issue of allIssues) {
      console.log(`      [${issue.level.toUpperCase()}] ${issue.msg}`);
    }
  }
}

if (!chrome) {
  console.log("\nNote: Headless Chrome not found; ran static checks only.");
}

if (renderDir && chrome) {
  renderPreviews(chrome, files, renderDir);
  console.log(`\nRendered light & dark previews to ${renderDir}`);
}

console.log(`\nSummary: ${files.length} SVGs checked, ${errorCount} errors, ${warnCount} warnings.`);
if (errorCount > 0 || (strict && warnCount > 0)) {
  process.exit(1);
}
