# Hairline Figures (Static SVG & Interactive Mode)

Use this branch when drawing **text-free, minimal hairline figures** (`viewBox="0 0 400 320"`) for project cards, hero previews, or UI/object illustrations—either as a **standalone static `.svg`** or a **pointer-driven interactive TypeScript/JS figure**.

## 1. Visual & Token Contract

All hairline figures share the 4-tone dual-theme token ramp and orthographic projection math (compatible with `scripts/hairline-kernel.mjs` and `@lucasmarkes/hairline`):

- **Tokens (`--hairline-*`)**:
  - Light default: `--hairline-plate: #ffffff`, `--hairline-hi: #232327`, `--hairline-edge: #a4a4ac`, `--hairline-mid: #c3c3c9`, `--hairline-lo: #e0e0e4`, `--hairline-stroke: 0.9`.
  - Dark mode: `--hairline-plate: #111113`, `--hairline-hi: #d0d6e0`, `--hairline-edge: #5b5d64`, `--hairline-mid: #3e3e44`, `--hairline-lo: #29292d`, `--hairline-stroke: 0.9`.
- **Stroke discipline**: Apply `vector-effect: non-scaling-stroke`, `stroke-linejoin: round`, `stroke-linecap: round` on every path so line weights stay crisp at both `230×184px` card thumbnails and `400×320px` previews.
- **Projection**: Orthographic isometric camera (`az = 45°`, `k = 0.5`), centered in `400×320` via `fitIso()`. Build rounded 3D plates with `isoRRect()` + `slabPath()` (convex hull of top/bottom rings + visible front rim).

## 2. Small-Card Clarity Budget

Design for `~230×184px` card readability first; intricate micro-details merge into visual noise at thumbnail scale.

- **Primitive cap**: Target **10–18 crisp visual elements** total (outer silhouette + 2–3 raised cards/surfaces + 1–2 bold controls or focal motifs).
- **Single silhouette**: Use one clean outer frame without redundant inner double-borders.
- **Generous gutters**: Keep `≥ 6–7` iso units between sibling cards and `≥ 6` iso units of internal padding.
- **Text-free**: Express UI hierarchy with stepped hairline bars, rounded pill buttons, large toggle switches, or continuous geometric meshes—zero text nodes, zero micro-ticks, zero dashed connector clutter.
- **Exact boundary joints**: For meshes, grids, or deformable surfaces, compute line endpoints mathematically on the perimeter/base curve so lines connect cleanly with zero floating gaps.

## 3. Delivery Modes

Choose **Static** or **Interactive** based on the host requirement:

### A. Static SVG (`.svg`)
1. Generate the exact isometric paths into a standalone `<svg viewBox="0 0 400 320">`.
2. Inline `<style>` defining `:root` (Light) and `@media (prefers-color-scheme: dark)` + `svg[data-theme="dark"]` (Dark) mappings for `--hairline-*`.
3. Provide accessible semantics (`role="img"` and `aria-label` or `<title>`).

### B. Interactive Figure (TypeScript / JavaScript)
1. Export a factory matching `(el: HTMLElement, options?: { theme?: "light" | "dark"; intensity?: number; label?: string }) => { update, destroy }`.
2. Bind `pointermove` and `pointerleave` on `el`, mapping client coordinates into isometric `(u, v)` space via `unprojectIso()`.
3. Drive smooth state transitions (card lift, toggle knob slide, soft-body depression/rebound) with exponential damping in `requestAnimationFrame`:
   - `const rate = 1 - Math.exp(-16 * dt)` (clamp `dt <= 0.05`).
   - **Auto-sleep at rest**: Stop requesting frames once all deltas are below `0.008` and reset `lastTime = 0`.
4. **Reduced motion**: Check `window.matchMedia("(prefers-reduced-motion: reduce)").matches`; when true, snap directly to target state without starting `rAF`.
5. **Clean teardown**: In `destroy()`, cancel any pending `rafId`, remove pointer listeners, remove the `<svg>`, and restore only host attributes owned by the factory (`data-hairline`, `role`, `aria-label`, `data-hairline-theme`).

## 4. Verification Checklist

Complete every check before finishing:

1. **Thumbnail legibility**: Inspect rendered output at `230×184px` in both Light and Dark themes—every element reads cleanly with open breathing room.
2. **Density**: Total visual elements stay lean (≤ 18) with no text nodes or double-border noise.
3. **Token fidelity**: All fills/strokes read `--hairline-*` variables and use `non-scaling-stroke`.
4. **Geometry**: All 3D hulls, rims, and mesh/base joints are mathematically closed and aligned.
5. **Interactive hygiene** *(interactive mode only)*: `rAF` stops when idle, `prefers-reduced-motion` is honored, and `destroy()` leaves zero leaks.
6. **Project build**: Run the repo's check/build command (`npm run check` / `npm run build`) and confirm exit code `0`.
