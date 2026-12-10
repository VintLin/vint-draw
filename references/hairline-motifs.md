# Hairline 3D Isometric Engine & Clarity Boundary

To reproduce the exact architectural precision of [hairline](https://hairline.lucasmarkes.com/figures), `vint-draw` ships a zero-dependency 3D orthographic isometric engine in [`scripts/hairline-iso.mjs`](../scripts/hairline-iso.mjs) (MIT-compatible port of `iso.ts`: `Cam`, `proj`, `fitCamera`, `rrect`, `circ`, `hull`, `prism`, `facing`).

## 1. Clarity > Aesthetics Boundary Rule (Hard Rule)

- **Use 3D Hairline components for conceptual / architectural objects**:
  - Hero centerpiece (`hairlineHub`), App / Workspace UI (`hairlineWindow`), Layered architecture (`hairlineStack`), Card archive / knowledge deck (`hairlineDeck`), Database / storage (`hairlineDatabase`).
- **NEVER use 3D decorative shapes where explicit indexed data is required**:
  - Bit arrays (`0 1 0 0 1 0 1 0` with indices `0..7`), token ID tables, hash mappings, and step numbers MUST remain flat, crisp 2D indexed cards so readers can verify every index and value in 1 second.

## 2. CLI & Module Usage

Generate ready-to-embed `<g>` SVG fragments directly from the engine (never hand-code jagged 2D isometric diamonds):

```bash
node scripts/hairline-iso.mjs hub --cx 214 --cy 140 --scale 1.2 --accent blue
node scripts/hairline-iso.mjs stack --cx 69 --cy 112 --scale 0.9 --accent rose
node scripts/hairline-iso.mjs window --cx 183 --cy 72 --scale 0.92 --accent emerald
node scripts/hairline-iso.mjs deck --cx 183 --cy 74 --scale 0.92 --accent rose
node scripts/hairline-iso.mjs database --cx 46 --cy 38 --scale 0.72 --accent amber
```

## 3. Card Fill / Stroke Mutual Exclusion

Every `<rect>` card or badge follows strict mutual exclusion (enforced by `scripts/verify-svg.mjs`):
- **Fill-only macaron card**: `fill="var(--blue-fill)" stroke="none"` (no border).
- **Stroke-only neutral card**: `class="card"` (`fill: var(--surface); stroke: var(--border-strong)`) or dashed boundary on `var(--surface)` (no gray or colored fill).

## 4. 1:1 `vintlin.com` Hand-Drawn Highlighter (`.ds-marker`)

For the single most important conclusion phrase in a diagram (max 1 per SVG), use two slightly offset, butt-capped cubic Bezier passes (`class="ds-marker-path"`, `stroke: var(--marker)` `#FFD43B`, `strokeWidth = textHeight × 0.7`, `passOffset = ±0.12 × textHeight`, seeded LCG `16807 % 2147483647`) behind `.t-marker` text (`13px / 400`, Light `#09090B` / Dark `#18181B`).
