# Visual Reduction & Clarity Rules

A diagram fails when it becomes a "boxed paragraph". Compress prose into visual structure before authoring SVG.

## 1. Text Budget per Element

Keep every text element within these hard ceilings:

| Element | Ceiling | Example (Good) |
| :--- | :--- | :--- |
| **主标题 + 副标** | 主标 ≤ 10 字（或短英文）；副标 ≤ 16 字（1 句钩子） | `Bloom Filter` + `极小内存快速判断“是否出现过”` |
| **节点标题** | 2–8 字（可附 1–2 词英文副标） | `思考` / `Thought`、`执行 Agent` |
| **节点说明** | 最多 2 行，每行 ≤ 16 字（交互图节点优先 0 行说明） | `- 动态的信息` / `- 事实核查 / 准确性` |
| **箭头标签** | 1–4 词或 ≤ 6 字（斜体短词） | `Prompt` / `NO!` / `Relevant Info` |
| **卡片与节点数** | 单卡片 ≤ 3 条；全图主节点 ≤ 5 个（四象限/网格为 4 块） | 3 角色 + 1 外部扩展区；4 张 2×2 卡片 |

## 2. Four Reduction Transforms

Apply these transforms to turn article paragraphs into diagram copy:

1. **句转词（主谓宾 → 短词/动宾）**：删掉“系统会先把用户输入发给……”等完整叙述，只留胶囊起点与箭头上的短标签（如 `Prompt`、`Search`、`YES!`、`重新计划`）。
2. **段转轴（长段对比 → 坐标、分流或网格）**：看到“A 解决知识问题，B 解决行为风格”时，抽出两个正交问题作为四象限坐标轴，或拆成决策分流 / 2×2 卡片。
3. **抽象转具象（概念 → 1 个微型实例 + 线稿图标）**：解释切分、哈希映射、函数调用时，直接放极短样本（如 `"apple"` → `[1, 4, 6]`、`get_weather(loc)`）配极简线稿图标，胜过三行抽象解释。
4. **增量留白（系列图复用底图 + 单色高亮）**：连续讲解多个递进概念时，复用同一套线稿角色与深灰虚线，只给本节新增的模块/箭头上单一高亮色，把注意力锁在“新增变化”上。

## 3. Layout & Whitespace Discipline

- **留白占比 ≥ 30%**：画布四周留足外边距（`≥ 44px`），主节点间留足箭头标签通道（水平间距 `≥ 100px`，垂直间距 `≥ 56px`）。
- **单一阅读流向**：全图采用一种主导流向——左到右（交互/流水线/步骤）、上到下（决策分流/分类树）、或外框内环（编排闭环）。
- **文字宽度的安全估算**：在 SVG 中按每个中文字符约占 `font-size × 1.05`、每个英文/数字字符约占 `font-size × 0.6` 估算宽度，确保容器宽度至少比最长文本宽 `28px`，避免文字贴边或溢出。
- **箭头绝不穿字、不穿框**：连线起止点精确落在节点边缘（留 `4–6px` 间隙），双向箭头上下错开 `22–28px`，标签紧贴各自箭头上方或下方 `8–12px`。

## 4. Binary Pre-Delivery QA Checklist

Every SVG must pass all 6 checks before wiring into the article:

- [ ] **Single thesis**: 遮住文章正文，只看图能在 3 秒内说清这张图的核心结论或机制。
- [ ] **No prose walls**: 没有任何交互节点堆砌长句；卡片说明每行 ≤ 16 字、单块 ≤ 3 行。
- [ ] **Unified style & semantic color**: 符合 `#FFFFFF` 纯白画布、左上角斜粗页眉、全矢量线稿图标；同角色同色，系列图仅用单一高亮色标出增量，全图不超过 4 种语义色相。
- [ ] **Clean geometry**: 所有文本、箭头、标签互不重叠，卡片左右内边距 ≥ 14px。
- [ ] **Self-contained**: 无外链图片/位图 Logo/外部字体依赖，内联 `<style>` + `<defs>` 独立可渲染。
- [ ] **Faithful to source**: 图中的术语、数字、命令和结论与文章正文完全一致，无杜撰内容。
