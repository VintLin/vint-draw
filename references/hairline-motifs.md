# Hairline 3D Isometric Kernel & Craft Rules (Zero Presets)

To reproduce the exact architectural precision of [@lucasmarkes/hairline](https://hairline.lucasmarkes.com/figures) **without** recycling canned icon presets across repos, `vint-draw` ships a zero-dependency 3D orthographic isometric **math kernel** in [`scripts/hairline-kernel.mjs`](../scripts/hairline-kernel.mjs) (`createCamera`, `fitCamera`, `fitBoxes`, `proj`, `facing`, `rrect`, `rings`, `circ`, `fillet`, `hull`, `ringAt`, `run`, `prism`, `isoSlab`, `isoCylinder`, `isoDot`, `face`, `quad`, `depthSort`, `openBox`, `rising`, `extrude`, `ring`, `onPlane`, `shift`).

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

## 3. Engineering Primitives Quick Reference (Hairline-First)

All primitives work from the active camera `C` and projection `P = proj(C)`; never hardcode a 30° basis. **Default rendering stays pure Hairline (`style-base.svg`, `0.9px` strokes, single opaque `--hl-plate`, dimmed `.hl-crease`, single `.hl-hi-plate` focal accent)**; the `left` / `right` / `top` face paths are optional for shaded hardware/cutaways only.

- **`face(P, corners)` / `quad(P, x, y, w, d, z)`** — Flat world-space polygon or horizontal rectangle for inset panels, doors, pads, and chip grids (fix `x` or `y` across corners for side-face details).
- **`fitBoxes(C, boxes, { width, pad })`** — Mutates `C.S/ox/oy` and returns `{ scale, origin, width, height }` after enclosing every box at every extreme state.
- **`depthSort(items, boxOf, C?)`** — Paints back-to-front using the camera-aware three-axis `behind` partial order, with box-centre fallback for cycles.
- **`openBox(P, { x, y, z, w, d, h, wall, floor, r?, inset? })`** — Returns `{ outer: { sil, crease, left, right, edges, top }, rim, innerRight, innerLeft, floor, innerEdges, inside }`. **Hairline default**: paint `outer.sil` (`.hl-sil`) + `outer.crease` (`.hl-crease`), keep all interior parts strictly within `inside`, draw `innerEdges` (`.hl-lo-line` / `.hl-crease`) and contents clipped to `rim` (`<clipPath><path d="${rim}"/></clipPath>`), then stroke `rim` with `.hl-edge-line` (reserve `.hl-hi-line` for the single focal element).
- **`rising(C, P, box)`** — Returns `{ sil, crease, left, right, edges, top, base, silhouette, drop }`. **Hairline default**: clip `sil` (`.hl-sil` or `.hl-hi-plate` for the focal module) + `crease` (`.hl-crease`) to `silhouette`, translate by `t * drop` (`0` raised → `1` flush), and draw `base` outside the clip with `.hl-edge-line`.
- **`extrude(C, P, points, z, h)`** — Backface-culled extrusion for convex, curved, or notched/L-shaped 2D outlines (split deeply self-occluding concave assemblies like deep U-channels into sub-boxes sorted with `depthSort()`). **Hairline default**: fill `body` with `var(--hl-plate)` (`stroke="none"`), stroke `outline` with `.hl-edge-line` (or `.hl-hi-line` for focal), and stroke `crease` with `.hl-crease`.
- **`ring(P, plane, [cx, cy, cz], r, n)`** — Circle on an `'x'`, `'y'`, or `'z'` plane (stroke with `.hl-lo-line` / `.hl-crease` for dials, ports, and leader anchors).
- **`onPlane(P, plane, point)`** — Exact SVG `matrix(...)` laying flat 2D groups, text, or icons on `'top'`, `'left'`, or `'right'`.
- **`shift(P, dx, dy, dz)`** — Converts any world-axis move to screen `{ x, y }` pixels for persistent single-SVG motion.

## 4. Hardware & Mechanical Surface Details

Draw secondary surface details in `.hl-lo-line` / `.hl-crease` (`0.9px`) so they stay quieter than outer `.hl-edge-line` silhouettes:

- **Louver vents**: short parallel upright lines arranged in 2–4 compact bands; never micro-tick rows below the `4px` floor.
- **Inset panels, doors, bays**: inset `3–6u` from the face edge, with one thin inset seam rather than double borders.
- **Cut-through holes**: append hole contours to the top path with `fill-rule="evenodd"`; draw the inner far walls (the camera-facing walls, typically `+x` and `+y`) inside the hole.
- **Fans, ports, dials**: outer `ring()` plus a smaller hub ring; add a tick only when it carries state.
- **Keys, screws, status lights**: small squares or dots; only data-controlled lights take the accent.
- **Rails, seams, handles**: short quads or collinear segments; subtract detail before reducing size.

## 5. External Leader Labels

Keep annotation text outside the solid unless it must be etched with `onPlane()`:

- Anchor on the part with a small `ring()`; run a straight **vertical** leader to a label row, or a **sideways** leader to a label column in an exploded stack.
- Stack **name over value** in two lines using the host interface's small text size, on the side of the leader that reads into the frame.
- Never run vertical leaders through layers above an exploded layer; use the side column so each leader stays level with its layer.

## 6. Card Fill / Stroke Mutual Exclusion

Every `<rect>` card or badge follows strict mutual exclusion (enforced by `scripts/verify-svg.mjs`):
- **Fill-only macaron card**: `fill="var(--blue-fill)" stroke="none"` (no border).
- **Stroke-only neutral card**: `class="card"` (`fill: var(--surface); stroke: var(--border-strong)`) or dashed boundary on `var(--surface)` (no gray or colored fill).

## 7. 1:1 `vintlin.com` Hand-Drawn Highlighter (`.ds-marker`)

For the single most important conclusion phrase in a diagram (max 1 per SVG), use two slightly offset, butt-capped cubic Bezier passes (`class="ds-marker-path"`, `stroke: var(--marker)` `#FFD43B`, `strokeWidth = textHeight × 0.7`, `passOffset = ±0.12 × textHeight`, seeded LCG `16807 % 2147483647`) behind `.t-marker` text (`13px / 400`, Light `#09090B` / Dark `#18181B`).
