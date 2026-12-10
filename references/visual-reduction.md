# Visual Reduction & Clarity Rules

A diagram fails when it becomes a "boxed paragraph" or when text clips its container. Compress prose into visual structure before authoring SVG, then verify geometry mechanically.

## 1. Text Budget per Element

Keep every text element within these hard ceilings:

| Element | Ceiling | Example (Good) |
| :--- | :--- | :--- |
| **眉标 Eyebrow** | `ARCHETYPE XX · SHORT NAME`（全大写 `DM Mono`） | `ARCHETYPE 09 · LAYERED STACK` |
| **主标题 + 副标** | 主标 ≤ 12 字（独立一行 `y=66`）；副标 ≤ 28 字（独立一行 `y=88`） | `Bloom Filter 布隆过滤器` / `用极小内存快速判断“是否出现过”` |
| **节点标题** | 2–10 字（正体加粗，不斜体） | `思考 / 规划`、`工作区 Agent` |
| **节点说明** | 最多 2–3 行，每行 ≤ 18 字（交互图节点优先 0–1 行） | `· 强调可溯源与事实核查` |
| **箭头标签** | 1–4 词或 ≤ 10 字 | `Ask / Prompt` / `NO` / `置 1 (1,4,6)` |
| **卡片与节点数** | 单卡片 ≤ 3 条；全图主节点 ≤ 5 个（四象限/网格/时间线为 4 块） | 3 角色 + 1 扩展区；4 层架构栈 |

## 2. Four Reduction Transforms

Apply these transforms to turn article paragraphs into diagram copy:

1. **句转词（主谓宾 → 短词/动宾）**：删掉“系统会先把用户输入发给……”等完整叙述，只留胶囊起点与箭头上的短标签（如 `POST /task`、`Query`、`NO`、`Observe`）。
2. **段转轴（长段对比 → 坐标、分流、双栏或分层）**：看到方案对比或范式切换时，优先映射到四象限（`06`）、Before/After（`10`）或分层栈（`09`）。
3. **抽象转具象（概念 → 微型实例 + Hairline UI 缩略图）**：解释切分、哈希映射、工作区 Agent 时，放极短样本（如 `"apple"` → `[1, 4, 6]`）或极简 Hairline 窗口线稿，胜过三行抽象解释。
4. **增量留白（系列图复用底图 + 单色高亮）**：连续讲解多个递进概念时，冻结上排中性线稿角色与虚线，只给本节新增模块上单一马卡龙高亮色。

## 3. Layout, Padding & Zero-Overflow Discipline

- **双行页眉永不碰撞**：主标题（`y=66`）与副标题（`y=88`）强制分行排版，禁止把副标题写死 `x` 坐标拼接在主标题右侧。
- **留白占比 ≥ 30%**：画布左右外边距固定 `44px`，主节点间留足箭头标签通道（水平间距 ≥ `80px`，垂直间距 ≥ `48px`）。
- **宽裕的容器内边距**：估算宽度时中文按 `font-size × 1.1`、拉丁/等宽字符按 `font-size × 0.65` 计算，再额外加上 **≥ 32px** 安全余量（胶囊/徽章左右内边距至少 `14–16px`），彻底杜绝跨系统字体差异导致的文字溢出背景。
- **堆叠卡居中法则**：使用错位堆叠卡时，文字的 `x` 坐标必须以**最顶层前景卡片**的几何中心为准，而非底层阴影卡中心。
- **自动化几何验证**：每次写完 SVG 后必须执行：
  ```bash
  node scripts/verify-svg.mjs --strict <your-diagram.svg>
  ```

## 4. Binary Pre-Delivery QA Checklist

Every SVG must pass all 6 checks before wiring into the article:

- [ ] **Single thesis**: 遮住文章正文，只看图能在 3 秒内说清这张图的核心结论或机制。
- [ ] **No prose walls**: 没有任何交互节点堆砌长句；卡片说明每行 ≤ 18 字、单块 ≤ 3 行。
- [ ] **Unified tokens & dual theme**: 继承 `references/style-base.svg` 的 `<style>` 与 `<defs>`，支持 Light/Dark 双主题，中性结构占 70%+，语义色相 ≤ 4 种。
- [ ] **Zero geometry bugs**: `node scripts/verify-svg.mjs --strict` 返回 `0 errors, 0 warnings`（无文字重叠、无溢出背景、无贴边）。
- [ ] **Self-contained**: 无外链图片/位图 `<image>`/外部字体依赖，独立打开即可渲染。
- [ ] **Faithful to source**: 图中的术语、数字、命令和结论与文章正文完全一致，无杜撰内容。
