---
name: vint-draw
description: Design and draw self-contained, light-first dual-theme tactile-hairline visuals: (1) SVG article diagrams from 16 MECE topologies or 12 Hairline data charts, or (2) text-free isometric hairline figures (static SVG or interactive TS/JS) for project cards and UI previews. Use when illustrating a blog post, redrawing raster charts as SVG, or creating static/interactive hairline preview figures.
---

Produce clean, self-contained, **light-first** (with automatic Dark mode adaptation) SVG diagrams in **one unified tactile-hairline visual style** from the **16 MECE topologies** (`references/blueprints/`) and **12 Hairline data charts** (`references/data-charts.md`).

## Core invariants

1. **`light-first` dual theme**: Inherit `<style>` + `<defs>` verbatim from [`references/style-base.svg`](references/style-base.svg) and tokens from [`references/design-tokens.json`](references/design-tokens.json). Author Light (`#FFFFFF`) on `:root` and support Dark (`#050505`) via `@media (prefers-color-scheme: dark)` + `svg[data-theme="dark"]`.
2. **Canvas & `2-weight cap`**: Use `viewBox="0 0 960 H"`, `rx="14"` rounded canvas with dot-grid, two-row editorial header (`.t-mono` → `.t-title` → `.t-sub`), and **only weights `400` / `500`** (`DM Mono` always `400`, zero inline `font-size`/`font-weight` overrides).
3. **`fill/stroke` mutual exclusion & symmetry**: Give every `<rect>` card either a borderless macaron fill (`stroke="none"`) or neutral `var(--surface)` with a hairline border—never both. Keep sibling cards identical in height, icon column, and text `x`; nested pills inside tinted cards use `fill="var(--canvas)" stroke="none"`.
4. **Zero-preset 3D kernel & Clarity > Aesthetics**: Compose bespoke 3D fragments with [`scripts/hairline-kernel.mjs`](scripts/hairline-kernel.mjs) following the Hard Craft Gates in [`references/hairline-craft-gates.md`](references/hairline-craft-gates.md). Never replace indexed data structures (bit arrays, token IDs, tables) with decorative 3D shapes.

## Mode selection

Choose the matching branch before starting:
- **Article diagrams & data charts (default)** — `960px` labeled static `.svg` illustrations from the 16 MECE topologies or 12 data charts: follow **Workflow** below.
- **Hairline figures (static or interactive)** — `400×320` text-free isometric hairline visuals (standalone `.svg` or pointer-driven TS/JS `FigureFactory`) for project cards or UI previews: read [`references/hairline-figures.md`](references/hairline-figures.md) instead of the 5-step workflow below.

## Workflow

Execute in order. Complete each step's exit check before moving on.

### 1. Audit the article and pick illustration slots
Read the full article and select **2–4 high-leverage slots** where a diagram resolves structural or quantitative complexity faster than prose. Route conceptual/structural slots to the **16 MECE topologies** ([`references/mece-topologies.md`](references/mece-topologies.md) + [`references/diagram-types.md`](references/diagram-types.md)) and quantitative data slots to the **12 Hairline data charts** ([`references/data-charts.md`](references/data-charts.md)). Skip sections a 3-bullet list already clarifies.

*Done when*: each slot has a **single thesis** (understood in 3 seconds) and a chosen topology (`01`–`16`) or chart type (`D01`–`D12`).

### 2. Distill the visual copy
Before writing any SVG, compress prose into diagram labels using [`references/visual-reduction.md`](references/visual-reduction.md). Enforce its character budgets and visual density cap (1 thesis, 1 dominant flow direction, 3–5 primary nodes).

*Done when*: every title, subtitle, node label, and arrow annotation fits within budget with zero prose paragraphs left.

### 3. Open the matching blueprint or chart spec
For topologies `01`–`16`, read **only** the matching SVG file in `references/blueprints/` (e.g. `09-layered-stack.svg`); for data charts `D01`–`D12`, follow [`references/data-charts.md`](references/data-charts.md). Consult [`references/hairline-motifs.md`](references/hairline-motifs.md) and [`references/hairline-craft-gates.md`](references/hairline-craft-gates.md) when composing custom 3D/UI fragments. Reuse `<defs>`, `<style>`, `960px` width, header coordinates, and card geometry verbatim.

*Done when*: target blueprint/chart spec is inspected and coordinates, semantic accents, and diff-highlighting colors are locked.

### 4. Author self-contained SVG & run automated verification
Generate a standalone SVG strictly inheriting [`references/style-base.svg`](references/style-base.svg) (4-tone `.hl-*` strokes, zero raster `<image>` or emojis). Run the automated verifier and **visually inspect the rendered PNG** against Gate 3 in [`references/hairline-craft-gates.md`](references/hairline-craft-gates.md):

```bash
node scripts/verify-svg.mjs --strict --render /tmp/vint-draw-preview <path-to-svg>
```

*Done when*: `verify-svg.mjs --strict` exits `0` with 0 errors/warnings, rendered PNG passes the 3-question visual audit, and all 6 checks in [`references/visual-reduction.md`](references/visual-reduction.md) pass.

### 5. Wire into the article and verify
Save SVGs to the post's asset directory (and its `public/` mirror when the repo maintains one), insert Markdown image links with concise alt text, and remove superseded raster files. Run the repo's check/build command and confirm zero errors.

*Done when*: all referenced SVGs exist at their linked paths and the site check/build exits `0`.

## Reference pointers

- [`references/design-tokens.json`](references/design-tokens.json) & [`references/style-base.svg`](references/style-base.svg) — Synced SSOT light/dark tokens and canonical `<defs>` + `<style>` block.
- [`references/mece-topologies.md`](references/mece-topologies.md) & [`references/diagram-types.md`](references/diagram-types.md) — **Read in Step 1 & Step 3.** 16 MECE topology router, blueprint file/viewBox mapping, typography table, and diff-highlighting rules.
- [`references/data-charts.md`](references/data-charts.md) — **Read in Step 1 & Step 3 for quantitative data.** 12 MECE Hairline data charts (`D01`–`D12`, incl. bold ring, pie, waterfall, radar, heatmap).
- [`references/hairline-craft-gates.md`](references/hairline-craft-gates.md) & [`references/hairline-motifs.md`](references/hairline-motifs.md) — **Read in Step 3 & Step 4 for custom 3D/UI fragments.** Hard Craft Gates, kernel primitives, hardware detail/leader vocabulary, and `.ds-marker` specs.
- [`references/hairline-figures.md`](references/hairline-figures.md) — **Read for standalone static/interactive `400×320` figures.**
- [`references/visual-reduction.md`](references/visual-reduction.md) — **Read in Step 2 & Step 4.** Copy-compression budgets and 6-item binary QA checklist.
- [`scripts/verify-svg.mjs`](scripts/verify-svg.mjs) — **Run in Step 4.** Automated headless-Chrome geometry, craft-rule, and dual-theme verifier.
- `references/blueprints/` — The 16 unified-style SVG reference blueprints (`01-linear-steps.svg`–`16-pyramid-rings.svg`).
