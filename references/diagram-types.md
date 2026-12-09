# 8 Canonical Architectures & Unified Visual System

## 1. Unified Visual Specification（唯一视觉方案）

全站所有配图严格遵循同一套视觉规范，融合了 GTD 极简线稿的轻盈感与《一文理解各种 AI 名词》白板的清晰信息架构：

| 视觉维度 | 固定规范 |
| :--- | :--- |
| **画布基底** | 纯白 `#FFFFFF` 圆角 `rx="14"`，极细中性灰外框 `stroke="#E2E8F0" stroke-width="1"` |
| **页眉标题** | 左上角单行 **斜粗主标**（`26px`, `font-weight: 800`, `italic`, `#0F172A`）+ **浅灰斜体副标**（`16.5px`, `italic`, `#94A3B8`） |
| **节点层级** | ① 实心胶囊（`rx="18–21"`, `#2563EB` 或语义实色）表示起点/核心判定<br>② 浅色圆角卡（`rx="10–12"`, `1.5–1.6px` 描边）表示步骤/概念/象限<br>③ 容器边界框（`rx="14–16"`）表示宿主/编排域/容量上限<br>④ 错位堆叠卡（偏移 `8px`）表示多实例组件 |
| **图标语言** | 全矢量几何线稿：`stroke="#1E293B"`, `stroke-width="1.6–1.7"`, `round` 端点 + 单色浅粉彩局部填充（禁止位图 Logo 与 Emoji） |
| **连线语义** | 主干交互用深灰虚线 `#1E293B`（`6 4`）；语义分流/增量高亮用单色虚线（蓝=正向/检索，粉=否定/拦截，橙=动作/工具，绿=回环/协议）；线性步骤用 `▶`；分类树用细黑直角折线 |

---

## 2. 8 Canonical Architectures（8 大标准架构与参考图示）

提炼自 GTD（4 张）与 2025《一文理解各种 AI 名词》（13 张）的全部结构，去重归纳为 **8 种标准架构**。后续出图时直接打开对应的 **SVG 参考图示** 复用其样式与骨架：

| # | 架构名称 | 适用逻辑关系 | 统一风格参考图示（`references/blueprints/`） | 尺寸（`viewBox`） |
| :---: | :--- | :--- | :--- | :--- |
| **01** | **横向步骤图** | 3–5 步线性方法论、轻量流程、两阶段演化 | [`01-linear-steps.svg`](blueprints/01-linear-steps.svg) | `920 × 300` |
| **02** | **决策分流图** | 有明确 YES/NO 判断、多出口路由或条件拦截 | [`02-decision-flowchart.svg`](blueprints/02-decision-flowchart.svg) | `960 × 540` |
| **03** | **层级分类树** | 把一个大集合按 2–3 层维度归类拆解（MECE 树） | [`03-taxonomy-tree.svg`](blueprints/03-taxonomy-tree.svg) | `920 × 440` |
| **04** | **角色交互与 T 型扩展图** | 三角色请求响应、外挂检索/工具调用/协议分层、宿主与多实例 | [`04-role-interaction.svg`](blueprints/04-role-interaction.svg) | `960 × 540` |
| **05** | **容器闭环编排图** | Agent / 系统内部的思考-行动-观察或规划-执行-重规划循环 | [`05-orchestration-loop.svg`](blueprints/05-orchestration-loop.svg) | `960 × 540` |
| **06** | **四象限对比图** | 用两个正交问句维度对比 3–4 种方案的适用边界 | [`06-quadrant-matrix.svg`](blueprints/06-quadrant-matrix.svg) | `960 × 540` |
| **07** | **切分映射与容器边界图** | 输入被切分/编码映射，或装入固定容量窗口触发截断/溢出 | [`07-split-boundary.svg`](blueprints/07-split-boundary.svg) | `960 × 540` |
| **08** | **要点卡片网格 / 痛点栈** | 并列罗列 4 类策略（2×2 卡片）或 3–4 条痛点局限（1×3 浅粉纵列） | [`08-card-grid-stack.svg`](blueprints/08-card-grid-stack.svg) | `960 × 540` |

> **组合原则**：遇到复合机制（例如“先切分映射，再做 YES/NO 决策分流”），可上下组合两种骨架（参考 `examples/bloom-filter-demo.svg`），但全图仍必须保持单一页眉与 ≤ 5 个核心视觉区块。

---

## 3. Diff Highlighting（系列图增量高亮法则）

当一篇文章用多张图连续演进同一套架构（如 LLM → Prompt → RAG → Function Calling → MCP）时，基于 `04-role-interaction.svg`：
1. **主干冻结**：上排 `User ↔ App ↔ Model` 坐标、线稿图标与深灰虚线箭头保持不变。
2. **单色标增量**：只把本节新引入的参数、垂挂模块或协议栈涂成**单一高亮色**（检索/知识=蓝、提示词/工具=橙、微调/协议=绿、拦截/局限=粉）。

---

## 4. Semantic Palette & Typography Tokens

颜色只表达**角色、分支或增量差异**，单图不超过 4 种色相：

| Semantic Role | Card Fill | Stroke / Solid Pill | Heading Text |
| :--- | :--- | :--- | :--- |
| **主流程 / 检索 / 知识（Blue）** | `#EFF6FF` / `#DBEAFE` | `#3B82F6` / `#2563EB` | `#1E40AF` |
| **动作 / 工具 / 提示 / 警示（Orange）** | `#FFF7ED` / `#FFEDD5` | `#EA580C` / `#F97316` | `#9A3412` |
| **容器 / 回环 / 顶层 / 正向（Green）** | `#F0FDF4` / `#DCFCE7` / `#ECFCCB` | `#16A34A` / `#65A30D` | `#166534` |
| **否定分流 / 痛点 / 截断（Pink）** | `#FDF2F8` / `#FCE7F3` | `#EC4899` / `#E11D48` | `#9D174D` |
| **线稿局部填色 / 底层叶子 / 综合（Cyan）** | `#E0F7FA` / `#CFFAFE` | `#06B6D4` | `#155E75` |
| **画布 / 中性结构 / 线稿（Slate）** | `#FFFFFF`（纯白画布/白卡）`#F8FAFC`（极浅灰内嵌底） | `#E2E8F0`（画布框）`#1E293B`（线稿）`#CBD5E1`（弱框） | `#0F172A`（主）`#64748B`（副）`#94A3B8`（副标） |

- **Font stack**: `"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", -apple-system, sans-serif`（代码/编号用 `"DM Mono", "SFMono-Regular", Menlo, monospace`）。
