---
version: alpha
name: ResumeCraft
description: Apple-minimal résumé studio. White canvas over cool gray, one Apple-blue accent, hairline dividers, underline inputs, zero box-shadow.
colors:
  # --- Light theme (default) ---
  canvas: "#F5F5F7"
  panel: "#FFFFFF"
  panel-alt: "#F8FAFC"
  ink: "#1D1D1F"
  muted: "#6E6E73"
  hairline: "#D2D2D7"
  primary: "#0071E3"
  primary-strong: "#0A5AB0"
  primary-hover: "#0068CF"
  primary-soft: "#E8F1FD"
  warn: "#B45309"
  danger: "#B91C1C"
  success: "#0E7A63"
  # --- Dark theme (same roles, remapped values) ---
  dark-canvas: "#000000"
  dark-panel: "#1D1D1F"
  dark-ink: "#F5F5F7"
  dark-muted: "#A1A1A6"
  dark-hairline: "#3A3A3C"
  dark-primary: "#2997FF"
  dark-primary-soft: "#1C3A5E"
  dark-warn: "#E0A14E"
  dark-danger: "#F05248"
  dark-success: "#2ECC9F"
typography:
  score:
    fontFamily: -apple-system
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  card-title:
    fontFamily: -apple-system
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: -apple-system
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-0.02em"
  label:
    fontFamily: -apple-system
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
  caption:
    fontFamily: -apple-system
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
  mono:
    fontFamily: ui-monospace
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: 6px
  md: 8px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
components:
  # --- Light ---
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 8px 14px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    padding: 8px 14px
  button-ghost:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 8px 14px
  button-add:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 8px 14px
  input-underline:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "0px"
    padding: 8px 0
  input-underline-focus:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "0px"
    padding: 8px 0
  card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    padding: 16px
  sidebar:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "0px"
    padding: 16px
  topbar:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "0px"
    padding: 0px 16px
  brand-logo:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: 0px
  badge:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 2px 8px
  chip-warn:
    backgroundColor: "{colors.warn}"
    textColor: "#FFFFFF"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 2px 8px
  chip-danger:
    backgroundColor: "{colors.danger}"
    textColor: "#FFFFFF"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 2px 8px
  chip-success:
    backgroundColor: "{colors.success}"
    textColor: "#FFFFFF"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 2px 8px
  # --- Dark ---
  button-primary-dark:
    backgroundColor: "{colors.dark-primary}"
    textColor: "#000000"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: 8px 14px
  card-dark:
    backgroundColor: "{colors.dark-panel}"
    textColor: "{colors.dark-ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    padding: 16px
  input-underline-dark:
    backgroundColor: "{colors.dark-canvas}"
    textColor: "{colors.dark-ink}"
    typography: "{typography.body}"
    rounded: "0px"
    padding: 8px 0
  sidebar-dark:
    backgroundColor: "{colors.dark-panel}"
    textColor: "{colors.dark-muted}"
    rounded: "0px"
    padding: 16px
  divider-dark:
    backgroundColor: "{colors.dark-hairline}"
    rounded: "0px"
    padding: 0px
  badge-dark:
    backgroundColor: "{colors.dark-primary-soft}"
    textColor: "{colors.dark-ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: 2px 8px
---

# ResumeCraft 设计系统 / Design System

## Overview

ResumeCraft 的设计哲学是 **「编辑器隐形，简历当主角」**。这是一个本地简历工作台，用户在这里的核心任务是把注意力放在简历内容上——写清楚经历、做体检、对 JD、导出投递。因此应用外壳（chrome）必须退到背景里，不能与简历纸张争夺注意力。

视觉语言走 **Apple-minimal**：纯白面板浮在 `#F5F5F7` 冷灰画布上，`#1D1D1F` 近黑文字，单一 `#0071E3` 交互蓝承载所有可点击元素，8px 圆角，底线输入框，玻璃顶栏。**整个系统没有一处装饰性阴影、没有渐变按钮、没有彩色边框**——深度只靠极淡的发丝线和次级文字层级来暗示。

ResumeCraft's philosophy: *the editor disappears, the résumé is the star.* The app shell recedes; a single white canvas, one ink tone, one blue accent, and hairline dividers replace every border and shadow the old design reached for.

两套主题共享同一份令牌：**浅色**（`#F5F5F7` 画布）与**暗色**（`#000000` 画布 + `#1D1D1F` 面板）。切换主题只改取值、不改结构——组件、间距、字阶完全一致。暗色组件是独立的 `*-dark` 条目，保持浅色色板单一真源。

**简历纸张例外**：`themes.css` 里的 8 套内容版式（clean/modern/classic/minimal/sidebar/timeline/magazine/nyt）是**用户的文档输出**，有自己的视觉语言（衬线标题、双线、色块等），**不受本 UI 设计系统约束**。本系统只管编辑器 chrome。用户还可通过强调色选择器改写简历内容的 accent，这与 UI chrome 的 `#0071E3` 是两套独立的东西。

## Colors

### Brand & Accent

- **Apple Blue** (`primary` — `#0071E3`)：唯一品牌级交互色。主按钮底、链接、焦点环、选中态、logo、`::selection` 全用它。系统里没有第二种彩色 accent。白字对比度 4.52:1（AA）。
- **primary-hover** (`#0068CF`)：实心按钮 hover 态。**注意**：现 `apple.css` 用的 `#0077ED` 实测仅 4.32:1（低于 AA 4.5），本规范改为更深的 `#0068CF`（5.42:1）。hover 只变底色，不位移、不加阴影。
- **primary-strong** (`#0A5AB0`)：用于**浅蓝底上的小字**（徽章）。`#0071E3` 直接写在 `#E8F1FD` 上只有 4.12:1，加深后才过 AA（5.92:1）。
- **Dark Link Blue** (`dark-primary` — `#2997FF`)：暗色表面的交互色，更亮，避免在纯黑上消失。因其偏亮，暗色实心按钮配**近黑文字**（6.96:1）而非白字。

### Surface

- **Canvas** (`#F5F5F7`)：页面画布，Apple 签名冷灰。衬托纯白面板，制造「面板浮起」的层次感而不靠阴影。
- **Panel** (`#FFFFFF`)：侧栏、卡片、弹窗、顶栏的底色，纯白。
- **Panel Alt** (`#F8FAFC`)：次级面板——列表项、次级容器，比纯白略冷。

### Text

- **Ink** (`#1D1D1F`)：所有标题与正文的颜色。用近黑而非纯黑，保持「摄影感」而非「印刷感」。14.9:1。
- **Muted** (`#6E6E73`)：辅助文字、field label、占位符。5.05:1（AA）。暗色下为 `#A1A1A6`。

### Hairlines & Borders

- **Hairline** (`#D2D2D7`)：1px 发丝线，用于顶栏底线、输入框底线、ghost 按钮描边、分隔。这是本系统**唯一的边界表达**——没有 2px 彩色边框。
- 侧栏右边界用 `inset box-shadow rgba(0,0,0,.05)` 而非实线，比发丝线更淡。

### 状态色（信息密集处专用）

warn `#B45309` / danger `#B91C1C` / success `#0E7A63`（白字均过 WCAG AA：5.02 / 6.50 / 5.28）。只在体检诊断条、投递状态徽章、完成度指标等**信息密集组件**出现，用作语义信号，不作装饰。暗色提亮为 `#E0A14E` / `#F05248` / `#2ECC9F`。

### 渐变

**无装饰渐变。** logo 是纯色 `#0071E3` 方块，按钮是纯色实底。渐变仅存在于简历内容版式（用户文档）和玻璃顶栏的 backdrop-filter 模糊里，chrome 本身零渐变。

## Typography

### 字体

单一字体栈：`-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif`。中文用 PingFang SC（macOS）/ Microsoft YaHei（Windows），英文与数字走系统 UI 字体。无衬线、无第二字体、**无 web font 加载**（零依赖原则）。代码与文件名用 `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`。

### 紧排距（签名特征）

- 正文 `letter-spacing: -0.02em`
- 标题（score / card-title）`-0.03em`、`line-height: 1.2`
- **例外**：field label、辅助小字 `letter-spacing: 0`——负字距在小字号会让中文发虚

### 层级

| Token | Size | Weight | 用途 |
|---|---|---|---|
| score | 17px | 600 | 强调数字、体检分、完成度百分比 |
| card-title | 15px | 600 | 卡片标题、brand h1 |
| body | 13px | 400 | 正文基准：表单值、列表项、卡片正文 |
| label | 12px | 500 | field label、辅助说明 |
| caption | 11px | 400 | 微标注、页码徽章、brand tagline |

数字（体检分、完成度、指标）用 `font-variant-numeric: tabular-nums` 保证等宽对齐。

## Layout Principles

- **三栏工作台**：左侧栏（阶段/岗位/版本）+ 中编辑区（卡片流）+ 右预览区（A4 纸张实时渲染）。预览区是视觉重心，chrome 全部为它让位。
- **间距节奏**：4 的倍数（`4 / 8 / 12 / 16 / 24 / 32`）。卡片内边距 16px，卡片间距 12px，分组间距 24px。
- **高度两档**：顶栏 56px、控件 34px，不出现第三种高度，保证节奏统一。
- **顶栏分组靠间距不靠分隔线**：20+ 控件按功能用 `gap` 和 `<span class="tb-sep">` 分组，无竖直分隔线。
- **响应式**：≥1024px 三栏；窄屏堆叠、预览改为切换。所有页面在 390 / 480 / 756 / 1024 / 1280px 下**零横向溢出**。

## Depth & Elevation

**本系统的深度表达极度克制：**

1. **画布 vs 面板**：`#F5F5F7` 冷灰画布衬托 `#FFFFFF` 纯白面板——这是主要的层次来源，零阴影。
2. **发丝线**：`#D2D2D7` 1px 线划分区域（顶栏底线、输入框底线）。
3. **玻璃模糊**：顶栏 `rgba(255,255,255,.82)` + `saturate(180%) blur(20px)` 是唯一的「材质」深度（暗色 `rgba(22,22,23,.82)`）。
4. **分段控件激活态**：白底 + 极轻投影，是全系统**唯一**允许的投影。

**禁止**：卡片投影、按钮投影、hover 浮起阴影、彩色发光。`apple.css` 用 `box-shadow: none !important` 在 token 层就禁掉了阴影。

## Components

### 按钮语法（两套，语义分明）

| 类型 | 底色 | 文字 | 描边 | 圆角 | 语义 |
|---|---|---|---|---|---|
| primary | `primary` | white | 无 | 6px | 主操作（保存、导出 Word） |
| print | `primary` | white | 无 | 6px | 打印/PDF（与 primary 同视觉） |
| ghost | transparent | ink | 1px hairline | 6px | 次级操作 |
| add | transparent | primary | 1.5px dashed hairline | 6px | 添加条目 |

**一视图一主操作**：同一视图里只应有一个实心蓝主按钮，其余用 ghost。hover 一律只变底色/描边色，**无位移、无阴影、无 transform**（按压才 `scale(.96)`，且排除 disabled）。

### 输入框（签名组件）

底线风格：`border: none` + `border-bottom: 1px solid hairline` + `border-radius: 0` + `background: transparent` + `padding: 8px 0`。focus 时**只有底线变蓝**（`border-bottom-color: primary`），无 box-shadow、无 outline、无背景变化。这是有意区别于「圆角灰框」的极简选择，让表单看起来像在纸上书写。

### 卡片

`panel` 纯白底 + `transparent` 边框 + 8px 圆角 + **无阴影**。hover **无任何变化**（不浮动、不投影、不变边框色）。卡片靠纯白 vs 冷灰画布的对比自然「浮起」，不靠投影。卡片标题 15px/600/-0.03em。

### 导航

- **侧栏**：纯白面板，右边界是 `inset box-shadow rgba(0,0,0,.05)`（比发丝线更淡），含品牌区、求职阶段分段控件、岗位分类、简历版本列表、隐私说明。
- **顶栏**：玻璃材质 `rgba(255,255,255,.82)` + `saturate(180%) blur(20px)` + 发丝底线，56px 高、控件统一 34px。暗色下变 `rgba(22,22,23,.82)`。
- **分段控件**（校招/社招切换）：激活项白底浮起 + 轻投影，非激活项透明底 + muted 文字。

### 反馈

`toast`（`role=status` + `aria-live=polite`）承载所有异步反馈（保存成功、已复制、导出完成、导入失败）。模态框用 `role=dialog` + `aria-modal` + 焦点陷阱 + Esc 关闭 + 焦点返回。

## Do's and Don'ts

### Do

- ✅ 用**留白和发丝线**划分层次，不靠投影和粗边框
- ✅ 交互色**只用 `#0071E3`**（暗色 `#2997FF`），不引入第二品牌色
- ✅ 按钮 hover 只变底色/描边色（hover 用更深的 `#0068CF`），按压 `scale(.96)`
- ✅ 输入框用**底线风格**（无边框、无圆角、无背景）
- ✅ 所有交互色组合过 **WCAG AA**（4.5:1）——改色前实测，脚本算不估算
- ✅ 中文正文 13px、标签 12px 起；小字 `letter-spacing: 0`
- ✅ 数字用 `tabular-nums`；异步反馈走 toast（`aria-live`），模态框走焦点陷阱

### Don't

- ❌ **不用装饰性阴影**——卡片、按钮一律 `box-shadow: none`
- ❌ **不用渐变按钮/渐变 logo/彩色边框**——纯色实底
- ❌ **不用第二品牌色**——青绿/紫/橙只能作为状态色出现在信息密集组件
- ❌ **不用圆角灰框输入框**——必须底线风格
- ❌ **卡片 hover 不浮动/不投影**——保持静止
- ❌ **不在输入 focus 加可见焦点环或 box-shadow**——focus 只变底线颜色
- ❌ **不用高频动效**（扫光、呼吸光晕、弹性弹跳）——菜单瞬时、弹窗 350ms ease-out
- ❌ **不改 `apple.css` 的 `!important` 为普通规则**——它是设计系统覆盖层
- ❌ **不在 UI chrome 用简历内容的 accent**——两者是独立体系
- ❌ **不给中文加负字距**——CJK 是全宽字形，负 tracking 会叠字

## Responsive Behavior

- **断点**：移动端 ≤760px 侧栏折叠为抽屉（`body.side-open`），三栏变单栏。
- **触摸目标**：控件最小 34px，移动端不缩到 32px 以下。
- **iOS 防缩放**：移动端 input `font-size: 16px`（防聚焦自动放大）。
- **视口**：`100dvh`（跟随移动端工具栏），非 `100vh`。
- **A4 预览**：保持 210mm 宽比例，窄屏缩放而非重排（简历是打印物，比例神圣）。

## Agent Prompt Guide

> 把本文件放进项目根目录，AI agent 读取后即可生成视觉一致的 UI。

### 快速色彩参考

| 用途 | 浅色 | 暗色 |
|---|---|---|
| 画布 | `#F5F5F7` | `#000000` |
| 面板 | `#FFFFFF` | `#1D1D1F` |
| 主文字 | `#1D1D1F` | `#F5F5F7` |
| 辅助文字 | `#6E6E73` | `#A1A1A6` |
| 发丝线 | `#D2D2D7` | `#3A3A3C` |
| 交互色 | `#0071E3` | `#2997FF` |
| 蓝浅底 | `#E8F1FD` | `#1C3A5E` |

### 现成提示词

- **新增一个卡片**：「用 Apple-minimal 风格加一张卡片：纯白底、8px 圆角、无边框无阴影、标题 15px/600/-0.03em，hover 无变化。」
- **新增一个按钮**：「primary 用 `#0071E3` 实心底白字 6px 圆角，hover 只变 `#0068CF`；ghost 用发丝线描边，hover 变蓝。无阴影无位移。」
- **新增一个输入框**：「底线风格：无边框、只有 `border-bottom: 1px solid #D2D2D7`、圆角 0、透明背景，focus 时底线变 `#0071E3`，无 box-shadow。」
- **新增表单区块**：「field label 用 12px/500/`#6E6E73`/letter-spacing 0，值用 13px/`#1D1D1F`，输入框走底线风格。」

### 改色守则

任何新颜色必须实测对比度 ≥ 4.5:1（WCAG AA）才能上线。蓝色阶用 `#2F5EDB`（白字 5.61）、`#0071E3`（白字 4.52）、`#0068CF`（白字 5.42，hover 用）；小字在浅蓝底上用 `#0A5AB0`。改前用脚本算，不估算。

### 文件地图

| 文件 | 职责 |
|---|---|
| `src/styles/tokens.css` | Design Token 单一真源（`--rc-*`），五档阴影、状态色、动效 |
| `src/styles/base.css` | `--bg`/`--ink` 等半语义名 → 映射到 `--rc-*` |
| `src/styles/layout.css` | 骨架：侧栏/顶栏/卡片/表单/弹窗 |
| `src/styles/themes.css` | 玻璃/暗色主题 + 8 套简历内容版式 + 组件皮肤 |
| `src/styles/responsive.css` | 断点、触摸目标、iOS 适配 |
| **`src/styles/apple.css`** | **Apple-minimal 覆盖层（`!important`），当前生产外观的实际决定者** |
| **`tokens.json`** | **DTCG 导出（由本文件生成），供 Figma / 其他 token 工具消费** |

> 注意：本文件记录的是 `apple.css` 覆盖后的**实际生效外观**。`tokens.css` 的 `--rc-*` 是底层真源，但被 `apple.css` 的 `!important` 架空了视觉表现（阴影、accent、圆角等）。改 `apple.css` 即改生产外观；改 `tokens.css` 需确认未被 `apple.css` 覆盖才生效。
