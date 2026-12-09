---
name: vint-draw
description: Design and draw self-contained SVG article illustrations in a single unified visual style by adapting 8 standardized SVG reference blueprints. Use when adding diagrams to a blog post, converting dense prose into visuals, or redrawing raster charts as SVG.
---

Produce clean, self-contained SVG diagrams in **one unified visual style** by adapting the 8 canonical SVG reference blueprints in `references/blueprints/`.

All diagrams share a single visual language—never mix competing styles within or across posts:
- **Canvas & Header**: `#FFFFFF` pure white rounded canvas (`rx="14"`, `stroke="#E2E8F0"`) + top-left bold-italic title (`#0F172A`) and light-gray italic subtitle (`#94A3B8`).
- **Primitives**: solid semantic pills (`rx="18–21"`), pastel rounded cards (`rx="10–12"`, `1.5–1.6px` border), minimalist `#1E293B` geometric line-art icons (`1.6–1.7px`) with pastel spot fills, and semantic dashed arrows (`stroke-dasharray="6 4"`).

## Workflow

Execute in order. Complete each step's exit check before moving on.

### 1. Audit the article and pick illustration slots
Read the full article and select **2–4 high-leverage slots** where a diagram resolves structural complexity faster than prose. Match each slot to one of the **8 canonical blueprints** in [`references/diagram-types.md`](references/diagram-types.md). Skip sections that a 3-bullet list already clarifies.

*Done when*: each slot has a **single thesis** (one sentence stating what the reader understands in 3 seconds) and a chosen blueprint (`01`–`08`).

### 2. Distill the visual copy
Before writing any SVG, compress the prose for each slot into diagram labels using [`references/visual-reduction.md`](references/visual-reduction.md). Enforce its character budgets and visual density cap (1 thesis, 1 dominant flow direction, 3–5 primary nodes).

*Done when*: every title, subtitle, node label, and arrow annotation fits within the character budget with zero prose paragraphs left.

### 3. Open the matching SVG blueprint
Read **only** the matching SVG file in `references/blueprints/` (e.g. `04-role-interaction.svg`) and consult the palette/token table in [`references/diagram-types.md`](references/diagram-types.md). Reuse the blueprint's `<style>`, `<defs>` markers, canvas dimensions, header coordinates, stroke widths, and layout geometry directly—adapt only the labels, node count, semantic accents, and line-art icons to fit the article.

*Done when*: the target blueprint has been inspected and node coordinates, semantic colors, and diff-highlighting accents are locked.

### 4. Author self-contained SVG
Generate a standalone SVG file that strictly matches the blueprint's visual tokens:
- Preserve `#FFFFFF` pure white canvas, top-left italic header, and CJK-first font stack.
- Draw any new role/object icons in the same `1.6–1.7px` `#1E293B` line-art + pastel spot-fill style (never embed raster images or emojis).
- Compute bounding boxes so text sits centered with ≥14px horizontal padding and zero overlap with borders, arrows, or icons.
- In multi-diagram technical series, keep the baseline path neutral slate dashed (`#1E293B`) and apply **diff highlighting** (one accent color) only to the newly introduced step or component.

*Done when*: every SVG parses cleanly as XML, matches the blueprint's visual tokens, and passes all 6 checks in [`references/visual-reduction.md`](references/visual-reduction.md).

### 5. Wire into the article and verify
Save SVGs to the post's asset directory (e.g. `src/content/posts/<slug>/` and its `public/posts/<slug>/` mirror when the repo maintains one), insert Markdown image links with concise alt text right next to the section they clarify, and remove superseded raster files when redrawing. Run the repo's check/build command (e.g. `npm run check && npm run build`) and confirm zero errors.

*Done when*: all referenced SVGs exist at their linked paths and the site check/build exits 0.

## Reference pointers

- [`references/diagram-types.md`](references/diagram-types.md) — **Read in Step 1 & Step 3.** Maps article logic to the 8 canonical architectures, documents the unified visual tokens, semantic palette, and diff-highlighting rules.
- [`references/visual-reduction.md`](references/visual-reduction.md) — **Read in Step 2 & Step 4.** Copy-compression transforms, character budgets, whitespace/alignment math, and the 6-item binary QA checklist.
- `references/blueprints/` — **Read the matching file in Step 3.** The 8 redesigned, unified-style SVG reference templates (`01-linear-steps.svg` through `08-card-grid-stack.svg`). Always generate new figures by adapting these blueprints.
