---
name: vint-draw
description: Design and draw self-contained, light-first dual-theme tactile-hairline visuals: (1) SVG article diagrams from 16 MECE reference blueprints, or (2) text-free isometric hairline figures (static SVG or interactive pointer-driven TS/JS) for project cards and UI previews. Use when illustrating a blog post, redrawing raster charts as SVG, or creating static/interactive hairline preview figures.
---

Produce clean, self-contained, **light-first** (with automatic Dark mode adaptation) SVG diagrams in **one unified tactile-hairline visual style** by adapting the **16 MECE canonical SVG reference blueprints** in `references/blueprints/`.

All diagrams share a single design-token config ([`references/design-tokens.json`](references/design-tokens.json)) and copy the canonical `<style>` + `<defs>` verbatim from [`references/style-base.svg`](references/style-base.svg):
- **Theme Policy (`light-first`)**: Always author **Light mode (`:root`, `#FFFFFF` canvas) as the primary default** so diagrams look crisp out-of-the-box in blogs, RSS, WeChat/Markdown, and GitHub Light. Dark mode (`#050505` canvas) is provided automatically via `@media (prefers-color-scheme: dark)` and `svg[data-theme="dark"]`—never hardcode dark-only SVGs unless explicitly requested.
- **Canvas & Typography (Aligned with `vintlin.com`)**: Neutral rounded canvas (`rx="16"`, `viewBox="0 0 960 H"`) with subtle dot-grid texture and a two-row editorial header (`.t-mono` eyebrow → `.t-title` upright title → `.t-sub` subtitle). Strictly uses **only 2 font weights (`400` regular and `500` medium; DM Mono is always `400`)** and canonical `.t-*` classes—**zero `600/700/800` weights and zero inline `font-size`/`font-weight` overrides** (enforced by `scripts/verify-svg.mjs`).
- **Card Fill/Stroke Mutual Exclusion & Sibling Symmetry**: A card or badge may have **either** a borderless macaron fill (`stroke="none"`) **or** a clean neutral surface (`var(--surface)`) with a hairline stroke—never both colored fill and stroke on the same `<rect>` (enforced by `scripts/verify-svg.mjs`). Sibling parallel cards must share identical slot geometry (same height, same icon column presence/absence, same text `x`). Nested cards/pills inside a tinted card must use `fill="var(--canvas)" stroke="none"` (pure white in Light, pure black `#050505` in Dark) + semantic text color (`.c-*`).
- **Zero-Preset 3D Hairline Kernel & Clarity > Aesthetics**: Do **NOT** stamp canned 3D icon presets across diagrams. When a conceptual hero or object illustration is needed, compose a bespoke 3D rounded-hull isometric `<g>` fragment using the pure math primitives in [`scripts/hairline-kernel.mjs`](scripts/hairline-kernel.mjs) (`createCamera`, `fitCamera`, `proj`, `facing`, `rings`, `fillet`, `prism`, `isoSlab`, `isoCylinder`, `isoDot`) with 2–3 unmistakable physical features of that specific subject (recessed walls, rim thickness, beveled tabs, leaning tilt, alignment pins). **Never** replace explicit indexed data structures (Bit Arrays `0/1`, Token IDs, Tables) with decorative 3D shapes that obscure indices or values.

## Mode selection

Choose the matching branch before starting:
- **Article diagrams (default)** — `960px` labeled static `.svg` illustrations from the 16 MECE blueprints: follow **Workflow** below.
- **Hairline figures (static or interactive)** — `400×320` text-free isometric hairline visuals (standalone `.svg` or pointer-driven TS/JS `FigureFactory`) for project cards, hero previews, or UI/object widgets: read [`references/hairline-figures.md`](references/hairline-figures.md) and follow its spec and verification checklist instead of the 5-step article workflow below.

## Workflow

Execute in order. Complete each step's exit check before moving on.

### 1. Audit the article and pick illustration slots
Read the full article and select **2–4 high-leverage slots** where a diagram resolves structural complexity faster than prose. Match each slot to one of the **16 canonical blueprints** in [`references/diagram-types.md`](references/diagram-types.md). Skip sections that a 3-bullet list already clarifies.

*Done when*: each slot has a **single thesis** (one sentence stating what the reader understands in 3 seconds) and a chosen blueprint (`01`–`16`).

### 2. Distill the visual copy
Before writing any SVG, compress the prose for each slot into diagram labels using [`references/visual-reduction.md`](references/visual-reduction.md). Enforce its character budgets and visual density cap (1 thesis, 1 dominant flow direction, 3–5 primary nodes).

*Done when*: every title, subtitle, node label, and arrow annotation fits within the character budget with zero prose paragraphs left.

### 3. Open the matching SVG blueprint
Read **only** the matching SVG file in `references/blueprints/` (e.g. `09-layered-stack.svg`) and consult [`references/design-tokens.json`](references/design-tokens.json) / [`references/hairline-motifs.md`](references/hairline-motifs.md) if drawing custom UI/isometric figures. Reuse the blueprint's `<defs>`, `<style>`, `960px` canvas width, two-row header coordinates, stroke widths, and tactile card geometry verbatim—adapt only the labels, node count, semantic accents, and hairline icons.

*Done when*: the target blueprint has been inspected and node coordinates, semantic colors, and diff-highlighting accents are locked.

### 4. Author self-contained SVG & run automated geometry check
Generate a standalone SVG file that strictly inherits [`references/style-base.svg`](references/style-base.svg):
- Keep the two-row header (`eyebrow` → `title` → `subtitle`), `prefers-color-scheme: dark` + `data-theme="dark"` CSS variables, and CJK-first font stack.
- Draw any new role/object/UI icons using the 4-tone hairline classes (`.hl-hi`, `.hl-edge`, `.hl-mid`, `.hl-lo`) and restrained macaron spot fills (never embed raster `<image>` or emojis).
- Run the automated geometry verifier and **visually inspect the rendered PNG** (3-question blind self-audit in `references/hairline-motifs.md` Gate 3: 3-second blind recognition, zero floating/clipping parts, zero redundant stacked plates):
  ```bash
  node scripts/verify-svg.mjs --strict --render /tmp/vint-draw-preview <path-to-svg>
  ```
  Fix every reported geometry error or visual defect until both the verifier exits `0` and the rendered PNG passes visual inspection.

*Done when*: `verify-svg.mjs --strict` exits `0` with 0 errors and 0 warnings, and all 6 checks in [`references/visual-reduction.md`](references/visual-reduction.md) pass.

### 5. Wire into the article and verify
Save SVGs to the post's asset directory (e.g. `src/content/posts/<slug>/` and its `public/posts/<slug>/` mirror when the repo maintains one), insert Markdown image links with concise alt text right next to the section they clarify, and remove superseded raster files when redrawing. Run the repo's check/build command (e.g. `npm run check && npm run build`) and confirm zero errors.

*Done when*: all referenced SVGs exist at their linked paths and the site check/build exits 0.

## Reference pointers

- [`references/design-tokens.json`](references/design-tokens.json) — Machine-readable single source of truth for light/dark colors, typography, radii, strokes, and canvas dimensions.
- [`references/style-base.svg`](references/style-base.svg) — Canonical `<defs>` + `<style>` block (dot-grid, tactile shadow, arrow markers, light & dark CSS variables).
- [`references/diagram-types.md`](references/diagram-types.md) — **Read in Step 1 & Step 3.** Maps article logic to the 16 MECE canonical architectures (4 pyramid pillars) and documents diff-highlighting rules.
- [`references/hairline-motifs.md`](references/hairline-motifs.md) — **Read in Step 3 when drawing UI/hardware/isometric fragments inside article diagrams.** 4-tone hairline hierarchy, tactile card bevels, and 30° isometric recipes.
- [`references/hairline-figures.md`](references/hairline-figures.md) — **Read when drawing standalone static or interactive `400×320` hairline figures.** Token ramp, small-card clarity budget, static SVG & interactive TS/JS `rAF` contracts, and QA checklist.
- [`references/visual-reduction.md`](references/visual-reduction.md) — **Read in Step 2 & Step 4.** Copy-compression transforms, character budgets, layout math, and the 6-item binary QA checklist.
- [`scripts/verify-svg.mjs`](scripts/verify-svg.mjs) — **Run in Step 4.** Automated headless-Chrome `getBoundingClientRect()` verifier for text overflow, overlap, padding, and dual-theme checks.
- `references/blueprints/` — The 16 unified-style SVG reference blueprints (`01-linear-steps.svg` through `16-pyramid-rings.svg`).
