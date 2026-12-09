<p align="right">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="vint-draw：8 套纯白极简线稿 SVG 标准蓝图，把文章逻辑压缩成 3 秒可读的自包含配图">
</p>

<p align="center">
  <a href="./SKILL.md"><img src="https://img.shields.io/badge/Agent_Skill-vint--draw-2563EB?style=flat-square" alt="Agent Skill vint-draw"></a>
  <img src="https://img.shields.io/badge/output-Pure_SVG-16A34A?style=flat-square" alt="Pure SVG">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-0F172A?style=flat-square" alt="MIT License"></a>
</p>

用同一套纯白极简线稿视觉方案，将技术原理与方法论文章中的复杂段落转化为自包含、零外链、明暗背景皆清晰的 SVG 示意图。

## 核心能力

| # | 架构类型 | 适用场景 | 蓝图源码 |
| :---: | :--- | :--- | :--- |
| **01** | 横向步骤图 | 3–5 步线性方法论、轻量流程 | [`01-linear-steps.svg`](./references/blueprints/01-linear-steps.svg) |
| **02** | 决策分流图 | YES/NO 判断、条件拦截与多出口路由 | [`02-decision-flowchart.svg`](./references/blueprints/02-decision-flowchart.svg) |
| **03** | 层级分类树 | 2–3 层 MECE 归类拆解 | [`03-taxonomy-tree.svg`](./references/blueprints/03-taxonomy-tree.svg) |
| **04** | 角色交互与 T 型扩展 | 请求响应、外挂检索/协议栈、系列图增量高亮 | [`04-role-interaction.svg`](./references/blueprints/04-role-interaction.svg) |
| **05** | 容器闭环编排 | Agent 思考-行动-观察或规划-执行闭环 | [`05-orchestration-loop.svg`](./references/blueprints/05-orchestration-loop.svg) |
| **06** | 四象限对比图 | 双正交问句维度对比方案适用边界 | [`06-quadrant-matrix.svg`](./references/blueprints/06-quadrant-matrix.svg) |
| **07** | 切分映射与容器边界 | 输入切分、编码映射、容量上限截断 | [`07-split-boundary.svg`](./references/blueprints/07-split-boundary.svg) |
| **08** | 要点卡片网格 / 痛点栈 | 并列罗列 4 类策略或 3–4 条核心痛点 | [`08-card-grid-stack.svg`](./references/blueprints/08-card-grid-stack.svg) |

<p align="center">
  <img src="./references/blueprints/04-role-interaction.svg" width="49%" alt="角色交互与 T 型扩展图蓝图">
  <img src="./references/blueprints/05-orchestration-loop.svg" width="49%" alt="容器闭环编排图蓝图">
</p>

<p align="center">
  <img src="./examples/bloom-filter-demo.svg" width="100%" alt="Bloom Filter 实战组合示例：切分映射与决策分流融合">
</p>

## 快速开始

使用命令行安装，或直接将 `https://github.com/VintLin/vint-draw` 发给 Agent 安装：

```bash
npx skills add VintLin/vint-draw
```

调用示例：

```text
用 $vint-draw 为这篇文章挑出 3 个最值得画图的段落，并生成纯白底 SVG 配图。
```

```text
用 $vint-draw 画一张解释 Bloom Filter 写入与查询机制的示意图。
```

## 架构与边界

- 所有配图统一采用纯白 `#FFFFFF` 圆角画布、`#E2E8F0` 细外框、左上角斜粗页眉与细黑线浅粉彩几何图标，零外部图片、零外部字体、零 API Key 依赖。
- 专注技术与方法论逻辑图解（流程图、架构图、对比图、切分图）；不用于写实摄影、复杂人物插画或数据密集型统计报表。
- 完整规则与清单：[`SKILL.md`](./SKILL.md) · [`references/diagram-types.md`](./references/diagram-types.md) · [`references/visual-reduction.md`](./references/visual-reduction.md)。

## Star History

<a href="https://www.star-history.com/#VintLin/vint-draw&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=VintLin/vint-draw&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=VintLin/vint-draw&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=VintLin/vint-draw&type=Date" />
 </picture>
</a>

## 开源协议

[MIT](./LICENSE)
