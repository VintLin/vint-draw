# Hairline 3D Isometric Kernel & Craft Rules (Zero Presets)

To reproduce the exact architectural precision of [@lucasmarkes/hairline](https://hairline.lucasmarkes.com/figures) **without** recycling canned icon presets across repos, `vint-draw` ships a zero-dependency 3D orthographic isometric **math kernel** in [`scripts/hairline-kernel.mjs`](../scripts/hairline-kernel.mjs) (`createCamera`, `fitCamera`, `proj`, `facing`, `rrect`, `rings`, `circ`, `fillet`, `hull`, `ringAt`, `run`, `prism`, `isoSlab`, `isoCylinder`, `isoDot`).

## 1. Zero Presets — "Find What Gives It Away" (Hard Rule)

> *"A part with no real object features is a rounded block, and a row of rounded blocks is nothing in particular."*

- **Never** stamp reusable canned icons (`hub`, `deck`, `window`, etc.) across unrelated projects or diagrams.
- Before composing any 3D fragment with `scripts/hairline-kernel.mjs`, name **2–3 unmistakable physical features** of the actual subject:
  - *Card archive / Zettelkasten*: hollow recessed tray walls (`far`/`near` occlusion), rim thickness, front finger-pull notch, leaning upright cards (`-12°`) with beveled index tabs.
  - *Drafting / SVG studio*: beveled drafting board, sliding T-square / caliper rule, lifted blueprint layers with corner registration pins.
  - *README funnel / web doc*: upright editorial document sheet with recessed hero frame, 3 stepped proof rows, and clean action bar.
  - *System care / diagnostics*: precision instrument chassis with recessed gauge bay, stepped telemetry bars, and status indicator dial.
- **Clarity > Aesthetics**: Never replace indexed data structures (bit arrays, token IDs, tables) with decorative 3D shapes.

## 2. Shared Hard Gates & Hairline Craft Discipline

All Zero-Preset concept gates (`3-Second Blind Check`, `Single-Layer Default & Shared zContact`, `Mandatory Render & 3-Question Visual Audit`) and Hairline craft rules (`rings` inset crease, single `hi` accent, honest back-to-front occlusion, and open-path `.hl-*-line` rule) live in the synced SSOT document:

- **[`references/hairline-craft-gates.md`](hairline-craft-gates.md)** *(synced from `vint-design-core`)*

## 3. Card Fill / Stroke Mutual Exclusion

Every `<rect>` card or badge follows strict mutual exclusion (enforced by `scripts/verify-svg.mjs`):
- **Fill-only macaron card**: `fill="var(--blue-fill)" stroke="none"` (no border).
- **Stroke-only neutral card**: `class="card"` (`fill: var(--surface); stroke: var(--border-strong)`) or dashed boundary on `var(--surface)` (no gray or colored fill).

## 4. 1:1 `vintlin.com` Hand-Drawn Highlighter (`.ds-marker`)

For the single most important conclusion phrase in a diagram (max 1 per SVG), use two slightly offset, butt-capped cubic Bezier passes (`class="ds-marker-path"`, `stroke: var(--marker)` `#FFD43B`, `strokeWidth = textHeight × 0.7`, `passOffset = ±0.12 × textHeight`, seeded LCG `16807 % 2147483647`) behind `.t-marker` text (`13px / 400`, Light `#09090B` / Dark `#18181B`).
