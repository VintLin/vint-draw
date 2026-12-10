<p align="right">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="vint-draw: 12 tactile hairline SVG blueprints with restrained Tailwind macaron accents and native light/dark support">
</p>

<p align="center">
  <a href="./SKILL.md"><img src="https://img.shields.io/badge/Agent_Skill-vint--draw-2563EB?style=flat-square" alt="Agent Skill vint-draw"></a>
  <img src="https://img.shields.io/badge/archetypes-16_Blueprints-059669?style=flat-square" alt="16 Blueprints">
  <img src="https://img.shields.io/badge/theme-Light_%2F_Dark-18181B?style=flat-square" alt="Light and Dark Theme">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-52525B?style=flat-square" alt="MIT License"></a>
</p>

Turn complex technical explanations and methodology prose into self-contained, zero-dependency, **light-first tactile hairline SVG diagrams** with restrained Tailwind macaron accents—with automatic **dark mode** adaptation and zero text overflow verification.

## 16 MECE Canonical Archetypes

Click any preview thumbnail to inspect the raw SVG blueprint:

| # | Archetype | Best For | Blueprint Preview |
| :---: | :--- | :--- | :---: |
| **01** | **Linear Steps** | 3–5 step workflows and lightweight methodologies | <a href="./references/blueprints/01-linear-steps.svg"><img src="./references/blueprints/01-linear-steps.svg" width="260" alt="01 Linear Steps" /></a> |
| **02** | **Decision Flowchart** | YES/NO gates, bypasses, and multi-exit routing | <a href="./references/blueprints/02-decision-flowchart.svg"><img src="./references/blueprints/02-decision-flowchart.svg" width="260" alt="02 Decision Flowchart" /></a> |
| **03** | **Taxonomy Tree** | 2–3 level MECE classification hierarchies | <a href="./references/blueprints/03-taxonomy-tree.svg"><img src="./references/blueprints/03-taxonomy-tree.svg" width="260" alt="03 Taxonomy Tree" /></a> |
| **04** | **Role Interaction & T-Shape** | Request/response flows, external retrieval/protocols, series diff highlighting | <a href="./references/blueprints/04-role-interaction.svg"><img src="./references/blueprints/04-role-interaction.svg" width="260" alt="04 Role Interaction and T-Shape" /></a> |
| **05** | **Orchestration Loop** | Agent think-act-observe or plan-execute-replan cycles | <a href="./references/blueprints/05-orchestration-loop.svg"><img src="./references/blueprints/05-orchestration-loop.svg" width="260" alt="05 Orchestration Loop" /></a> |
| **06** | **2×2 Quadrant Matrix** | Comparing 3–4 approaches across two orthogonal questions | <a href="./references/blueprints/06-quadrant-matrix.svg"><img src="./references/blueprints/06-quadrant-matrix.svg" width="260" alt="06 Quadrant Matrix" /></a> |
| **07** | **Split Mapping & Boundary** | Input chunking, encoding maps, and capacity overflow limits | <a href="./references/blueprints/07-split-boundary.svg"><img src="./references/blueprints/07-split-boundary.svg" width="260" alt="07 Split Mapping and Boundary" /></a> |
| **08** | **Card Grid / Stack** | Parallel 2×2 strategy grids or 3–4 item limitation stacks | <a href="./references/blueprints/08-card-grid-stack.svg"><img src="./references/blueprints/08-card-grid-stack.svg" width="260" alt="08 Card Grid Stack" /></a> |
| **09** | **Layered Stack** | System architecture layers, protocol stacks, and cross-cutting rails | <a href="./references/blueprints/09-layered-stack.svg"><img src="./references/blueprints/09-layered-stack.svg" width="260" alt="09 Layered Stack" /></a> |
| **10** | **Before / After Shift** | Paradigm transitions, workflow refactors, and side-by-side contrasts | <a href="./references/blueprints/10-before-after.svg"><img src="./references/blueprints/10-before-after.svg" width="260" alt="10 Before After Comparison" /></a> |
| **11** | **Sequence Swimlane** | Chronological multi-actor requests, tool calls, and async callbacks | <a href="./references/blueprints/11-sequence-swimlane.svg"><img src="./references/blueprints/11-sequence-swimlane.svg" width="260" alt="11 Sequence Swimlane" /></a> |
| **12** | **Timeline / Evolution** | Technology evolution tracks, generation upgrades, and milestones | <a href="./references/blueprints/12-timeline-evolution.svg"><img src="./references/blueprints/12-timeline-evolution.svg" width="260" alt="12 Timeline Evolution" /></a> |
| **13** | **Hub & Spoke Topology** | 1-to-many orchestrators, multi-agent dispatch, and plugin ecosystems | <a href="./references/blueprints/13-hub-spoke.svg"><img src="./references/blueprints/13-hub-spoke.svg" width="260" alt="13 Hub and Spoke Topology" /></a> |
| **14** | **State Machine** | Discrete lifecycle states, conditional transitions, and rework loops | <a href="./references/blueprints/14-state-machine.svg"><img src="./references/blueprints/14-state-machine.svg" width="260" alt="14 State Machine" /></a> |
| **15** | **Funnel Pipeline** | Progressive candidate narrowing (recall → coarse → rerank → inject) | <a href="./references/blueprints/15-funnel-pipeline.svg"><img src="./references/blueprints/15-funnel-pipeline.svg" width="260" alt="15 Funnel Pipeline" /></a> |
| **16** | **Pyramid Hierarchy** | Weighted tiers where base volume is wide and top is selective | <a href="./references/blueprints/16-pyramid-rings.svg"><img src="./references/blueprints/16-pyramid-rings.svg" width="260" alt="16 Pyramid Hierarchy" /></a> |

### Composite Example

<p align="center">
  <img src="./examples/bloom-filter-demo.svg" width="100%" alt="Bloom Filter composite diagram combining split mapping and decision routing">
</p>

## Quick Start

Install via CLI or send `https://github.com/VintLin/vint-draw` directly to your coding agent:

```bash
npx skills add VintLin/vint-draw
```

Usage prompts:

```text
Use $vint-draw to pick the 3 highest-leverage sections in this post and generate dual-theme SVG diagrams.
```

```text
Use $vint-draw to draw a diagram explaining how a Bloom Filter writes bits and routes queries.
```

```text
Use $vint-draw to create an interactive 400×320 isometric hairline preview figure for this project card.
```

Verify any generated SVG for text overflow, overlap, tight padding, and theme parity:

```bash
node scripts/verify-svg.mjs --strict path/to/diagram.svg
```

## Shared Design System & Boundaries

- **Single Source of Truth**: Shared tokens live in [`references/design-tokens.json`](./references/design-tokens.json) and canonical `<defs>` / `<style>` in [`references/style-base.svg`](./references/style-base.svg).
- **Tactile Hairline + Restrained Macaron**: Neutral Zinc dot-grid canvas (`960px` width), subtle tactile card bevels, 4-tone hairline UI motifs ([`references/hairline-motifs.md`](./references/hairline-motifs.md)), and restrained Tailwind macaron accents with automatic `prefers-color-scheme: dark` adaptation.
- **Zero-Overflow Verification**: Two-row editorial headers eliminate title/subtitle collisions by construction, backed by [`scripts/verify-svg.mjs`](./scripts/verify-svg.mjs).
- **Static & Interactive Hairline Figures**: Secondary mode in [`references/hairline-figures.md`](./references/hairline-figures.md) for text-free `400×320` isometric preview figures (standalone `.svg` or pointer-driven TS/JS with damped `rAF` auto-sleep and `prefers-reduced-motion`).
- **Full Documentation**: [`SKILL.md`](./SKILL.md) · [`references/diagram-types.md`](./references/diagram-types.md) · [`references/visual-reduction.md`](./references/visual-reduction.md) · [`references/hairline-figures.md`](./references/hairline-figures.md).

## Star History

<a href="https://www.star-history.com/#VintLin/vint-draw&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=VintLin/vint-draw&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=VintLin/vint-draw&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=VintLin/vint-draw&type=Date" />
 </picture>
</a>

## License

[MIT](./LICENSE)
