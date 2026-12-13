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

## 2. Three Hard Gates for One-Shot Quality

1. **Gate 1 — 3-Second Blind Concept Check (before writing coordinates)**:
   Write one line: `Subject -> Unmistakable Object -> 3 Signature Features`. If hiding the title leaves only "a base with 2–3 stacked rounded plates" (and the topic is not literally a layered stack), reject the concept and rethink before coding.
2. **Gate 2 — Single-Layer Default & Shared `zContact` Variable**:
   Default to **one single base surface** (no decorative pancake stacking). Any touching parts (pen nib touching an anchor, ruler resting on a board, cards seated in a tray) MUST share one `zContact` variable in code—never hardcode independent `z` values that cause floating air gaps or clipping.
3. **Gate 3 — Mandatory Render & 3-Question Visual Self-Audit (before handoff)**:
   Passing `verify-svg.mjs --strict` is necessary but **not sufficient**. Always render to PNG (`--render`) and inspect the image with vision, answering:
   - *Blind recognition*: Hide adjacent text—can a stranger identify the subject in 3 seconds?
   - *Physical honesty*: Any floating gap, clipping across focal lines, or tinted fill softening an outer `hl-hi` stroke?
   - *Subtraction*: Would removing any redundant plate make the composition cleaner?
   Fix every "no" before delivering.

## 3. Hairline Craft Discipline

1. **Bright outside, dim inside (`rings` inset crease)**: Always pair outer silhouette (`hl-sil` / `hl-hi-plate`) with an inset inner ring (`1.2–1.8u`) for the recessed top crease (`hl-crease`).
2. **Single `hi` stroke accent**: Elevate only the focal part to `hl-hi-plate` (plus optional subtle `--*-fill` tint painted **beneath** the crisp `hl-hi-line` outline). Zero solid black slabs.
3. **Honest occlusion & open-path stroke rule**: Draw back-to-front (`far` tray walls → interior parts → `near` opaque front wall); draw dashed alignment guides behind the plates they support. Use `.hl-sil` / `.hl-*-plate` **only** on closed (`Z`) faces—never pair them with `fill="none"` on open paths (CSS overrides the attribute and fills the hollow box); use `.hl-edge-line` / `.hl-hi-line` / `.hl-lo-line` / `.hl-crease` for open outlines.

## 3. Card Fill / Stroke Mutual Exclusion

Every `<rect>` card or badge follows strict mutual exclusion (enforced by `scripts/verify-svg.mjs`):
- **Fill-only macaron card**: `fill="var(--blue-fill)" stroke="none"` (no border).
- **Stroke-only neutral card**: `class="card"` (`fill: var(--surface); stroke: var(--border-strong)`) or dashed boundary on `var(--surface)` (no gray or colored fill).

## 4. 1:1 `vintlin.com` Hand-Drawn Highlighter (`.ds-marker`)

For the single most important conclusion phrase in a diagram (max 1 per SVG), use two slightly offset, butt-capped cubic Bezier passes (`class="ds-marker-path"`, `stroke: var(--marker)` `#FFD43B`, `strokeWidth = textHeight × 0.7`, `passOffset = ±0.12 × textHeight`, seeded LCG `16807 % 2147483647`) behind `.t-marker` text (`13px / 400`, Light `#09090B` / Dark `#18181B`).
