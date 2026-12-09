<p align="right">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="vint-draw: 8 pure-white minimalist SVG blueprints for 3-second scannable technical and methodology diagrams">
</p>

<p align="center">
  <a href="./SKILL.md"><img src="https://img.shields.io/badge/Agent_Skill-vint--draw-2563EB?style=flat-square" alt="Agent Skill vint-draw"></a>
  <img src="https://img.shields.io/badge/output-Pure_SVG-16A34A?style=flat-square" alt="Pure SVG">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-0F172A?style=flat-square" alt="MIT License"></a>
</p>

Turn complex technical explanations and methodology prose into self-contained, zero-dependency, pure-white SVG diagrams that stay crisp in both light and dark themes.

## 8 Canonical Blueprints

| # | Archetype | Best For | Blueprint Source |
| :---: | :--- | :--- | :--- |
| **01** | Linear Steps | 3–5 step workflows and lightweight methodologies | [`01-linear-steps.svg`](./references/blueprints/01-linear-steps.svg) |
| **02** | Decision Flowchart | YES/NO gates, bypasses, and multi-exit routing | [`02-decision-flowchart.svg`](./references/blueprints/02-decision-flowchart.svg) |
| **03** | Taxonomy Tree | 2–3 level MECE classification hierarchies | [`03-taxonomy-tree.svg`](./references/blueprints/03-taxonomy-tree.svg) |
| **04** | Role Interaction & T-Shape | Request/response flows, external retrieval/protocols, series diff highlighting | [`04-role-interaction.svg`](./references/blueprints/04-role-interaction.svg) |
| **05** | Orchestration Loop | Agent think-act-observe or plan-execute-replan cycles | [`05-orchestration-loop.svg`](./references/blueprints/05-orchestration-loop.svg) |
| **06** | 2×2 Quadrant Matrix | Comparing 3–4 approaches across two orthogonal questions | [`06-quadrant-matrix.svg`](./references/blueprints/06-quadrant-matrix.svg) |
| **07** | Split Mapping & Boundary | Input chunking, encoding maps, and capacity overflow limits | [`07-split-boundary.svg`](./references/blueprints/07-split-boundary.svg) |
| **08** | Card Grid / Stack | Parallel 2×2 strategy grids or 3–4 item limitation stacks | [`08-card-grid-stack.svg`](./references/blueprints/08-card-grid-stack.svg) |

## Visual Examples

<p align="center">
  <img src="./references/blueprints/04-role-interaction.svg" width="49%" alt="Role interaction and T-shape extension blueprint">
  <img src="./references/blueprints/05-orchestration-loop.svg" width="49%" alt="Orchestration loop blueprint">
</p>

<p align="center">
  <img src="./examples/bloom-filter-demo.svg" width="100%" alt="Bloom Filter composite diagram combining split mapping and decision routing">
</p>

Every diagram uses a unified pure-white `#FFFFFF` rounded canvas (`#E2E8F0` hairline border), top-left bold-italic title with light-gray subtitle, minimalist `#1E293B` line-art icons, and semantic dashed connectors—rendering identically without external fonts or images.

## Install & Quick Start

### Install via CLI

```bash
npx skills add VintLin/vint-draw
```

### Install via Agent

Send `https://github.com/VintLin/vint-draw` to your coding agent and ask it to install this Skill.

### Usage Examples

```text
Use $vint-draw to pick the 3 highest-leverage sections in this post and generate pure-white SVG diagrams.
```

```text
Use $vint-draw to draw a diagram explaining how a Bloom Filter writes bits and routes queries.
```

Full workflow, text-reduction transforms, character budgets, and delivery QA checklist live in [`SKILL.md`](./SKILL.md).

## Requirements & Boundaries

- **Requirements**: Zero external tools, dependencies, or API keys—outputs pure self-contained SVG.
- **Boundaries**: Designed for technical and methodology diagrams (flows, architectures, comparisons, boundaries); not for photorealistic imagery, character art, or dense statistical charts.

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
