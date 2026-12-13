# 16 MECE Canonical Architectures & Unified Visual System

## 1. Unified Visual Specification（唯一视觉方案）

全站所有配图严格遵循 [`design-tokens.json`](design-tokens.json) 与 [`style-base.svg`](style-base.svg) 的统一配置，融合 **Zinc 极简 Hairline 线稿**、**微拟物触感卡片** 与 **克制的 Tailwind 马卡龙语义色**，原生支持 **Light / Dark 双主题**：

| 视觉维度 | 固定规范 |
| :--- | :--- |
| **画布基底** | 统一 `960px` 宽（高 `340 / 460 / 500 / 540 / 560`），`rx="16"` 圆角 + 极淡点阵纹理（`#dot-grid`）；Light `#FFFFFF` / Dark `#0B0B0D` |
| **双行编辑风页眉** | 第 1 行 `.t-mono` 眉标（`12.5px / 400`, `y=38`）→ 第 2 行 `.t-title` 正体主标（`17px / 500`, `y=66`）→ 第 3 行 `.t-sub` 副标（`12.5px / 400`, `y=88`）+ 细分割线（`y=104`），**结构上彻底杜绝标题撞副标** |
| **字体与字重规范** | 1:1 复刻 `vintlin.com`（`design-system.css`）：**仅允许 `400` 与 `500` 两档字重**，严禁 `600/700/800` 与行内 `font-size`/`font-weight`；独立 `<img src="*.svg">` 受浏览器安全策略限制无法拉取远程 WOFF2，故内联时呈现 `Inter Variable` + `DM Mono`，外链独立打开时自然降级到系统 `SF Pro / PingFang SC / Menlo` 且保持同档 `400/500` 字重 |
| **荧光笔划线强调** | 1:1 复刻 `vintlin.com` `ArticleEnhancements.astro` 的 `.ds-marker`：**两遍略微错位、带种子抖动的三次贝塞尔手绘笔触 `<path class="ds-marker-path">`**（`#FFD43B`、平头 `butt` 端点、`strokeWidth = h × 0.7`、`passOffset = ±0.12h`），搭配 `.t-marker`（`13px / 400`, Light `#09090B` / Dark `#18181B`），全图最多 1 处 |

### 1.1 字体、字号、字重与字色总表（1:1 对齐 `vintlin.com`）

所有 `<text>` 必须使用以下语义类之一（由 `scripts/verify-svg.mjs` 强制校验）：

| Class | 字体族 | 字号 | 字重 | 字距 | 默认字色（Light / Dark） | 对应 Blog 基准 |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| `.t-display` | Sans | `24px` | `500` | `-0.02em` | `--ink` (`#09090B` / `#F4F4F5`) | Hero 品牌名专用（克制不喧宾夺主） |
| `.t-title` | Sans | `17px` | `500` | `-0.01em` | `--ink` (`#09090B` / `#F4F4F5`) | `.article-title`（`1.0625rem`） |
| `.t-heading` | Sans | `14px` | `500` | `-0.01em` | `--ink`（或语义 `.c-*`） | `--text-sm` / `.tool-name`（`0.875rem`） |
| `.t-body` | Sans | `13px` | `400` | `0` | `--body` (`#5C5C66` / `#A1A1AA`) | `.tool-description`（`0.8125rem`） |
| `.t-sub` | Sans | `12.5px` | `400` | `0` | `--muted` (`#71717A`) | `--text-xs`（`0.78125rem`） |
| `.t-pill` | Sans | `12.5px` | `500` | `0` | `--on-solid` (`#FFFFFF`) | 实心语义胶囊反白字 |
| `.t-tag` | Sans | `11px` | `500` | `0.01em` | `--body`（或语义 `.c-*`） | `.tool-tags`（`0.6875rem`） |
| `.t-mono` | Mono | `12.5px` | `400` | `0.02em` | `--muted`（高对比 `.t-mono-ink`） | `.ds-section-label` / `.page-kicker` |
| `.t-mono-tag` | Mono | `11px` | `400` | `0.02em` | `--muted`（或语义 `.c-*`） | 紧凑等宽编号、徽章、箭头注记 |
| `.t-mono-lg` | Mono | `15px` | `400` | `0` | `--ink`（或语义 `.c-*`） | `--text-base`（`0.9375rem`）数据格 |
| `.t-marker` | Sans | `13px` | `400` | `0` | `--marker-ink` (`#09090B` / `#18181B`) | `.ds-marker.is-drawn` 手绘荧光笔文字 |
| **微拟物触感卡片** | 卡片与容器基底一律使用**纯净基底面**（`var(--surface)`，Light `#FFFFFF` / Dark `#111113`）+ 极轻投影（`#tactile-shadow`）+ 顶部 `1px` 内高光（`var(--bevel-top)`）；**避免大面积灰色实底填充**，容器边界优先用细实线/虚线框或极浅马卡龙语义色表达 |
| **Hairline 图形语言** | 四档中性线宽/灰度层级（`.hl-hi` / `.hl-edge` / `.hl-mid` / `.hl-lo`），详见 [`hairline-motifs.md`](hairline-motifs.md)（严禁位图 `<image>` 与 Emoji） |
| **连线与箭头规范** | 仅用 3 种标准连线：① **实线箭头 `.conn`**（结构层级、同步调用、主轴）；② **虚线箭头 `.conn-dash`**（数据流、异步回调、条件分流、增量扩展）；③ **无线短距折角 `.chevron`**（`>` / `∨`，无尾巴线段，专用于紧邻步骤卡或分层栈之间 `< 36px` 短间距）。短分流词（如 `YES` / `NO`）优先直接用**无描边马卡龙语义字色**（`.t-mono .c-rose` / `.c-amber` / `.c-blue`），不画多余外框 |
| **双主题策略（Light-First）** | **默认以 Light 模式（`:root`, `#FFFFFF`）为首要视觉基准**，确保文章、公众号、RSS 与无媒体查询阅读器下始终清晰；同时内联 `@media (prefers-color-scheme: dark)` 与 `svg[data-theme="dark"]` 自动适配暗黑模式（除非用户明确要求，禁止生成仅暗黑单主题 SVG） |

---

## 2. 16 MECE Canonical Architectures（金字塔 4 大母维度 × 16 套标准蓝图）

*(共享选型路由表与母维度定义同步自 [`references/mece-topologies.md`](mece-topologies.md) / `vint-design-core`；纯数据量化图表如粗环进度、饼图、折线、瀑布、雷达、热力矩阵见 [`references/data-charts.md`](data-charts.md)。下表为 `vint-draw` 960px 静态 SVG 蓝图源码与画布尺寸映射：)*

按金字塔逻辑（MECE）先判别文章段落的母维度，再锁定对应蓝图：
- **过程与流转（怎么动）**：`01` 线性步骤 · `02` 决策分流 · `05` 闭环编排 · `11` 时序泳道 · `12` 演进时间线 · `14` 状态机 · `15` 漏斗过滤
- **结构与组成（怎么拆/连）**：`03` 层级分类树 · `04` 三角色交互扩展 · `07` 切分映射边界 · `09` 分层架构栈 · `13` 中心辐射拓扑 · `16` 金字塔权重
- **比较与取舍（怎么选）**：`06` 四象限对比 · `10` 范式对比（Before/After）
- **并列与归集（有哪些）**：`08` 要点卡片网格 / 痛点栈

| # | 架构名称 | 适用逻辑关系 | 蓝图源码（`references/blueprints/`） | 尺寸（`viewBox`） |
| :---: | :--- | :--- | :--- | :--- |
| **01** | **横向步骤图** | 3–5 步线性方法论、标准流程、阶段推进 | [`01-linear-steps.svg`](blueprints/01-linear-steps.svg) | `960 × 310` |
| **02** | **决策分流图** | YES/NO 判断门、旁路拦截与多出口路由 | [`02-decision-flowchart.svg`](blueprints/02-decision-flowchart.svg) | `960 × 510` |
| **03** | **层级分类树** | 2–3 层 MECE 归类拆解、知识体系树 | [`03-taxonomy-tree.svg`](blueprints/03-taxonomy-tree.svg) | `960 × 420` |
| **04** | **角色交互与 T 型扩展图** | 三角色请求响应、外挂检索/协议栈、系列图增量高亮 | [`04-role-interaction.svg`](blueprints/04-role-interaction.svg) | `960 × 510` |
| **05** | **容器闭环编排图** | Agent 思考-行动-观察循环、反馈控制回路 | [`05-orchestration-loop.svg`](blueprints/05-orchestration-loop.svg) | `960 × 500` |
| **06** | **四象限对比图** | 双正交问句维度对比 4 种方案适用边界 | [`06-quadrant-matrix.svg`](blueprints/06-quadrant-matrix.svg) | `960 × 500` |
| **07** | **切分映射与容器边界图** | 输入切分、哈希/编码映射、固定容量窗口截断 | [`07-split-boundary.svg`](blueprints/07-split-boundary.svg) | `960 × 470` |
| **08** | **要点卡片网格 / 痛点栈** | 并列 4 类策略（2×2 卡片）或 3–4 条痛点（1×3 纵列） | [`08-card-grid-stack.svg`](blueprints/08-card-grid-stack.svg) | `960 × 440` |
| **09** | **分层架构 / 协议栈** | 系统分层抽象、协议栈拆解与右侧贯穿式护栏轨道 | [`09-layered-stack.svg`](blueprints/09-layered-stack.svg) | `960 × 490` |
| **10** | **对比演进 / 范式切换** | Before / After 新旧范式界面与工作流对照 | [`10-before-after.svg`](blueprints/10-before-after.svg) | `960 × 470` |
| **11** | **时序泳道图** | 多角色按时间先后顺序的请求、工具调用与异步回调 | [`11-sequence-swimlane.svg`](blueprints/11-sequence-swimlane.svg) | `960 × 490` |
| **12** | **演进时间线 / 里程碑** | 技术演进主线、架构代际升级与阶段性里程碑 | [`12-timeline-evolution.svg`](blueprints/12-timeline-evolution.svg) | `960 × 380` |
| **13** | **中心辐射 / 多节点拓扑** | 1 对多星型调度、多 Agent 协作、插件/协议生态 | [`13-hub-spoke.svg`](blueprints/13-hub-spoke.svg) | `960 × 480` |
| **14** | **状态机 / 生命周期** | 离散状态与条件迁移、打回返工与回滚流转 | [`14-state-machine.svg`](blueprints/14-state-machine.svg) | `960 × 420` |
| **15** | **漏斗 / 逐级过滤管道** | 候选集逐级收敛筛选（召回 → 粗排 → 精排 → 注入） | [`15-funnel-pipeline.svg`](blueprints/15-funnel-pipeline.svg) | `960 × 470` |
| **16** | **金字塔权重模型** | 底座宽、顶层尖的层级资源投入与权重比例 | [`16-pyramid-rings.svg`](blueprints/16-pyramid-rings.svg) | `960 × 470` |

> **组合原则**：遇到复合机制（例如“先切分映射，再做 YES/NO 决策分流”），可上下组合两种骨架（参考 `examples/bloom-filter-demo.svg`），但全图仍必须保持单一双行页眉与 ≤ 5 个核心视觉区块。

---

## 3. Diff Highlighting（系列图增量高亮法则）

当一篇文章用多张图连续演进同一套架构（如 LLM → Prompt → RAG → Function Calling → MCP）时，基于 `04-role-interaction.svg`：
1. **主干冻结**：上排 `User ↔ App ↔ Model` 坐标、Hairline 图标与中性虚线箭头保持不变。
2. **单色标增量**：只把本节新引入的参数、垂挂模块或协议栈涂成**单一马卡龙高亮色**（检索/知识=`blue`、工具/动作=`amber`、协议/闭环=`emerald`、拦截/痛点=`rose`、综合/编排=`violet`）。

---

## 4. Restrained Tailwind Macaron Palette（克制马卡龙语义色表）

完整 Light/Dark 映射见 [`design-tokens.json`](design-tokens.json)。单图严格控制 **≤ 3–4 种语义色相**，中性灰白/深灰承担结构骨架：

| Semantic Token | 语义角色 | Light Fill / Stroke / Text | Dark Fill / Stroke / Text |
| :--- | :--- | :--- | :--- |
| `blue` | 主流程 / 检索 / 知识 | `#EFF6FF` / `#60A5FA` / `#1D4ED8` | `rgba(96,165,250,.16)` / `#60A5FA` / `#93C5FD` |
| `amber` | 工具 / 动作 / 警示 / 误判 | `#FFFBEB` / `#F59E0B` / `#B45309` | `rgba(251,146,60,.16)` / `#FB923C` / `#FDBA74` |
| `emerald` | 编排闭环 / 顶层 / 正向达标 | `#ECFDF5` / `#34D399` / `#047857` | `rgba(52,211,153,.15)` / `#34D399` / `#6EE7B7` |
| `rose` | 否定分流 / 痛点 / 溢出截断 | `#FFF1F2` / `#FB7185` / `#BE123C` | `rgba(251,113,133,.16)` / `#FB7185` / `#FDA4AF` |
| `violet` | 综合形态 / 编排网关 / 扩展分类 | `#F5F3FF` / `#A78BFA` / `#6D28D9` | `rgba(167,139,250,.16)` / `#A78BFA` / `#C4B5FD` |
| `neutral` | 画布 / 触感卡片 / Hairline 线稿 | `#FFFFFF` / `rgba(9,9,11,.17)` / `#09090B` | `#050505` / `#1B1B20` / `#F4F4F5` |
