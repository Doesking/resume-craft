---
version: alpha
name: ResumeCraft-design-system
description: >
  一个把「编辑器 chrome 隐形、简历纸张当主角」的本地简历工作台。
  应用外壳走 Apple-minimal：纯白面板浮在 #f5f5f7 冷灰画布上，
  #1d1d1f 近黑文字、单一 #0071e3 交互蓝、8px 圆角、底线输入框、
  玻璃顶栏、零装饰阴影。所有视觉噪音被剥离，让用户专注于简历内容本身。
  简历纸张（8 套内容版式）是用户文档输出，独立于本 UI 设计系统。

colors:
  # ---- 浅色（默认）----
  canvas: "#f5f5f7"              # 页面画布：Apple 冷灰
  panel: "#ffffff"               # 面板/卡片/侧栏：纯白
  panel-alt: "#f8fafc"           # 次级面板（输入框底、列表项）
  ink: "#1d1d1f"                 # 主文字：Apple 近黑（非纯黑，保持摄影感而非印刷感）
  ink-secondary: "#344054"       # 次级文字（tokens 层，部分组件引用）
  ink-muted: "rgba(0,0,0,.56)"   # 辅助文字/标签：56% 黑
  hairline: "#d2d2d7"            # 发丝分隔线/输入框底线
  primary: "#0071e3"             # Apple Blue：唯一彩色交互色
  primary-hover: "#0077ed"       # 主按钮 hover（比 primary 略亮）
  primary-soft: "#e8f1fd"        # 蓝浅底（soft chip / hover 背景）
  primary-on-dark: "#2997ff"     # 暗底亮蓝：暗色下的交互色
  focus-ring: "rgba(0,113,227,.14)"
  selection: "rgba(0,113,227,.16)"
  on-primary: "#ffffff"
  # ---- 暗色 ----
  dark-canvas: "#000000"         # Apple 纯黑
  dark-panel: "#1d1d1f"          # Apple 近黑面板
  dark-ink: "#f5f5f7"            # Apple 白字
  dark-ink-muted: "rgba(255,255,255,.56)"
  dark-hairline: "#3a3a3c"
  # ---- 状态色（未被 apple.css 覆盖，沿用 tokens 真源；均过 WCAG AA）----
  warn: "#b45309"                # 白字 5.02:1；暗色 #e0a14e
  danger: "#b91c1c"              # 白字 6.47:1；暗色 #f05248
  success: "#0e7a63"             # 作文字 5.28:1

typography:
  font-family: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif"
  font-mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
  tracking-body: "-0.02em"       # 全局紧排距（Apple 签名）
  tracking-heading: "-0.03em"    # 标题更紧
  tracking-ui: "0"               # 标签/辅助文字归零（避免小字发虚）
  scale:
    text-xs: 11px                # 微标注、页码徽章
    text-sm: 12px                # 标签、辅助说明、field label
    text-md: 13px                # 正文基准（表单、列表、卡片正文）
    text-lg: 15px                # 卡片标题 card h2 / brand h1
    text-xl: 17px                # 强调数字、大号指标
  weights:
    regular: 400
    medium: 500                  # field label
    semibold: 600                # 标题、按钮强调、指标数字
  line-height:
    heading: 1.2
    body: 1.5

rounded:
  none: 0px                      # 输入框（底线风格强制 0）
  button: 6px                    # --radius-s（apple.css 覆盖）：所有按钮
  standard: 8px                  # --radius（apple.css 覆盖）：卡片/面板/logo
  md: 11px                       # --rc-radius-md（未被覆盖，沿用 tokens）：列表项/分组
  lg: 14px                       # --rc-radius-lg（未被覆盖）：大卡片
  xl: 18px                       # --rc-radius-xl（未被覆盖）：弹窗
  pill: 999px                    # --rc-radius-pill（未被覆盖）：胶囊标签/分段控件
  # 注意：apple.css 只覆盖 --radius(standard) 与 --radius-s(button)；
  # 组件若直接引用 --rc-radius-md/xl/pill，用的是 tokens.css 原值（11/14/18/999）。

spacing:                        # 4 的倍数
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px

motion:
  dur-fast: 0.12s
  dur-base: 0.2s
  dur-slow: 0.32s
  ease: "cubic-bezier(0.22, 0.61, 0.36, 1)"
  ease-out: "cubic-bezier(0.22, 1, 0.36, 1)"
  press-scale: 0.96              # 按压缩放（排除 disabled）

components:
  button-primary:
    background: "{colors.primary}"
    color: "{colors.on-primary}"
    border-radius: "{rounded.button}"
    box-shadow: none
    hover: "background {colors.primary-hover}; 无位移、无阴影"
  button-ghost:
    background: transparent
    color: "{colors.ink}"
    border: "1px solid {colors.hairline}"
    border-radius: "{rounded.button}"
    hover: "border-color {colors.primary}; color {colors.primary}"
  button-print:
    background: "{colors.primary}"
    color: "{colors.on-primary}"
    border-radius: "{rounded.button}"
  button-add:
    background: transparent
    color: "{colors.primary}"
    border: "1.5px dashed {colors.hairline}"
    border-radius: "{rounded.button}"
    hover: "background {colors.primary-soft}; border-color {colors.primary}"
  card:
    background: "{colors.panel}"
    border: "1px solid transparent"
    border-radius: "{rounded.standard}"
    box-shadow: none
    hover: "无变化（卡片不浮动、不投影）"
  card-title:
    font-size: "{typography.scale.text-lg}"
    font-weight: 600
    letter-spacing: "{typography.tracking-body}"
  input:
    border: none
    border-bottom: "1px solid {colors.hairline}"
    border-radius: "{rounded.none}"
    background: transparent
    padding: "8px 0"
    focus: "border-bottom-color {colors.primary}; 无 box-shadow、无 outline"
  field-label:
    font-size: "{typography.scale.text-sm}"
    color: "{colors.ink-muted}"
    font-weight: 500
    letter-spacing: 0
  sidebar:
    background: "{colors.panel}"
    border-right: "inset 发丝 rgba(0,0,0,.05)（非实线）"
  topbar:
    background: "rgba(255,255,255,.82)"
    backdrop-filter: "saturate(180%) blur(20px)"
    border-bottom: "1px solid {colors.hairline}"
    height: 56px
    control-height: 34px
  brand-logo:
    background: "{colors.primary}"
    border-radius: "{rounded.standard}"
    box-shadow: none
  segmented-control:
    active: "白底浮起 + 轻投影"
    inactive: "透明底 + ink-muted 文字"
  toast:
    role: status
    aria-live: polite
---

# ResumeCraft 设计系统

## Overview

ResumeCraft 的设计哲学是 **「编辑器隐形，简历当主角」**。这是一个本地简历工作台，用户在这里的核心任务是把注意力放在简历内容上——写清楚经历、做体检、对 JD、导出投递。因此应用外壳（chrome）必须退到背景里，不能与简历纸张争夺注意力。

视觉语言走 **Apple-minimal**：纯白面板浮在 `#f5f5f7` 冷灰画布上，`#1d1d1f` 近黑文字，单一 `#0071e3` 交互蓝承载所有可点击元素，8px 圆角，底线输入框，玻璃顶栏。**整个系统没有一处装饰性阴影、没有渐变按钮、没有彩色边框**——深度只靠极淡的发丝线和 56% 黑的次级文字层级来暗示。

这套设计经历了三个阶段沉淀：先是 Design Token 化（`--rc-*` 单一真源），再引入 Apple-minimal 覆盖层（`apple.css`，用 `!important` 无条件压制主题类作用域），最后一次视觉系统重做（去渐变噪音、统一层级、WCAG AA 对比度）。本文档记录的是**当前实际生效的值**——即 `apple.css` 覆盖后的外观，而非被架空的底层 token。

**关键特征：**
- **单一蓝 accent**（`#0071e3`）承载一切交互：主按钮、链接、焦点环、选中态、logo。系统里不存在第二种品牌色。
- **两套按钮语法**：实心蓝主按钮（primary/print）与描边 ghost/add 按钮，语义分明。
- **底线输入框**是签名组件——无边框、无圆角、无背景，只有一条发丝底线，focus 时底线变蓝。这是有意区别于「圆角灰框输入框」的极简选择。
- **零阴影**：卡片不浮动、不投影、hover 无变化。深度靠发丝线和文字层级，不靠投影。
- **玻璃顶栏**是唯一的「材质」：`saturate(180%) blur(20px)`，其余全是平面纯色。
- **状态色克制**：warn/danger/success 只在体检诊断、投递状态徽章等信息密集处出现，且都过 WCAG AA。

> **简历纸张例外**：`themes.css` 里的 8 套内容版式（clean/modern/classic/minimal/sidebar/timeline/magazine/nyt）是**用户的文档输出**，有自己的视觉语言（衬线标题、双线、色块等），**不受本 UI 设计系统约束**。本系统只管编辑器 chrome。用户还可通过强调色选择器改写简历内容的 accent，这与 UI chrome 的 `#0071e3` 是两套独立的东西。

## Colors

### Brand & Accent

- **Apple Blue** (`primary` — `#0071e3`)：唯一品牌级交互色。主按钮底、链接、焦点环、选中态、logo、`::selection` 全用它。系统里没有第二种彩色 accent。hover 时变 `#0077ed`（略亮），不靠位移或阴影表达。
- **Focus Ring** (`focus-ring` — `rgba(0,113,227,.14)`)：键盘焦点的外圈光晕，配合 2px 蓝色 outline（`rgba(0,113,227,.6)`）保证无障碍。
- **Dark Link Blue** (`primary-on-dark` — `#2997ff`)：暗色表面的交互色，比浅色蓝更亮，避免在纯黑上消失。

### Surface

- **Canvas** (`canvas` — `#f5f5f7`)：页面画布，Apple 签名冷灰。衬托纯白面板，制造「面板浮起」的层次感而不靠阴影。
- **Panel** (`panel` — `#ffffff`)：侧栏、卡片、弹窗、顶栏的底色，纯白。
- **Panel Alt** (`panel-alt` — `#f8fafc`)：次级面板——输入框底、列表项、次级容器，比纯白略冷。

### Text

- **Ink** (`ink` — `#1d1d1f`)：所有标题与正文的颜色。用近黑而非纯黑，保持「摄影感」而非「印刷感」。
- **Ink Muted** (`ink-muted` — `rgba(0,0,0,.56)`)：辅助文字、field label、占位符。56% 黑——足以阅读，又明显退后。
- **On Dark** (`dark-ink` — `#f5f5f7`)：暗色下所有文字。

### Hairlines & Borders

- **Hairline** (`hairline` — `#d2d2d7`)：1px 发丝线，用于顶栏底线、输入框底线、ghost 按钮描边、分隔。这是本系统**唯一的边界表达**——没有 2px 彩色边框。
- 侧栏右边界用 `inset box-shadow rgba(0,0,0,.05)` 而非实线，比发丝线更淡。

### 状态色（信息密集处专用）

warn `#b45309` / danger `#b91c1c` / success `#0e7a63`（均过 WCAG AA）。只在体检诊断条、投递状态徽章、完成度指标等**信息密集组件**出现，用作语义信号，不作装饰。暗色提亮为 `#e0a14e`/`#f05248`/`#2ecc9f`。

### 渐变

**无装饰渐变。** logo 是纯色 `#0071e3` 方块，按钮是纯色实底。渐变仅存在于简历内容版式（用户文档）和玻璃顶栏的 backdrop-filter 模糊里，chrome 本身零渐变。

## Typography

### 字体

单一字体栈：`-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif`。中文用 PingFang SC（macOS）/ Microsoft YaHei（Windows），英文与数字走系统 UI 字体。无衬线、无第二字体、无 web font 加载（零依赖原则）。

### 紧排距（签名特征）

- 全局 `letter-spacing: -0.02em`
- 标题（h1/h2/h3/card h2）`-0.03em`、`line-height: 1.2`
- **例外**：field label、辅助小字 `letter-spacing: 0`——负字距在小字号会让中文发虚

### 层级

| Token | Size | Weight | 用途 |
|---|---|---|---|
| text-xl | 17px | 600 | 强调数字、体检分、完成度百分比 |
| text-lg | 15px | 600 | 卡片标题（card h2）、brand h1（16px） |
| text-md | 13px | 400 | 正文基准：表单值、列表项、卡片正文 |
| text-sm | 12px | 500 | field label、辅助说明 |
| text-xs | 11px | 400 | 微标注、页码徽章、brand tagline |

数字（体检分、完成度、指标）用 `font-variant-numeric: tabular-nums` 保证等宽对齐。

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

`panel` 纯白底 + `transparent` 边框 + 8px 圆角 + **无阴影**。hover **无任何变化**（不浮动、不投影、不变边框色）。卡片靠纯白 vs 冷灰画布的对比自然「浮起」，不靠投影。卡片标题 15px/600/-0.02em。

### 导航

- **侧栏**：纯白面板，右边界是 `inset box-shadow rgba(0,0,0,.05)`（比发丝线更淡），含品牌区、求职阶段分段控件、岗位分类、简历版本列表、隐私说明。
- **顶栏**：玻璃材质 `rgba(255,255,255,.82)` + `saturate(180%) blur(20px)` + 发丝底线，56px 高、控件统一 34px。暗色下变 `rgba(22,22,23,.82)`。
- **分段控件**（校招/社招切换）：激活项白底浮起 + 轻投影，非激活项透明底 + muted 文字。替代蓝色渐变药丸。

### 反馈

`toast`（`role=status` + `aria-live=polite`）承载所有异步反馈（保存成功、已复制、导出完成、导入失败）。模态框用 `role=dialog` + `aria-modal` + 焦点陷阱 + Esc 关闭 + 焦点返回。

## Layout Principles

- **三栏工作台**：左侧栏（阶段/岗位/版本）+ 中编辑区（卡片流）+ 右预览区（A4 纸张实时渲染）。预览区是视觉重心，chrome 全部为它让位。
- **间距节奏**：4 的倍数（4/8/12/16/24/32）。卡片内边距 14–16px，卡片间距 12px，分组间距 24px。
- **高度两档**：顶栏 56px、控件 34px，不出现第三种高度，保证节奏统一。
- **顶栏分组靠间距不靠分隔线**：20+ 控件按功能用 `gap` 和 `<span class="tb-sep">` 分组，无竖直分隔线。

## Depth & Elevation

**本系统的深度表达极度克制：**

1. **画布 vs 面板**：`#f5f5f7` 冷灰画布衬托 `#ffffff` 纯白面板——这是主要的层次来源，零阴影。
2. **发丝线**：`#d2d2d7` 1px 线划分区域（顶栏底线、输入框底线）。
3. **玻璃模糊**：顶栏 `blur(20px)` 是唯一的「材质」深度。
4. **分段控件激活态**：白底 + 轻投影，是全系统**唯一**允许的投影（极轻）。

**禁止**：卡片投影、按钮投影、hover 浮起阴影、彩色发光。`apple.css` 用 `box-shadow: none !important` 在 token 层就禁掉了阴影。五档阴影 token（`--rc-shadow-xs..xl`）定义在 tokens.css 但被 apple.css 架空，仅模态框等极少数场景可能用到 `--rc-shadow-xl`。

## Do's and Don'ts

### Do

- ✅ 用**留白和发丝线**划分层次，不靠投影和粗边框
- ✅ 交互色**只用 `#0071e3`**（暗色 `#2997ff`），不引入第二品牌色
- ✅ 按钮 hover 只变底色/描边色，按压 `scale(.96)`
- ✅ 输入框用**底线风格**（无边框、无圆角、无背景）
- ✅ 所有交互色组合过 **WCAG AA**（4.5:1）——改色前实测
- ✅ 中文正文 13px、标签 12px 起；小字 `letter-spacing: 0`
- ✅ 数字用 `tabular-nums`
- ✅ 异步反馈走 toast（`aria-live`），模态框走焦点陷阱

### Don't

- ❌ **不用装饰性阴影**——卡片、按钮一律 `box-shadow: none`
- ❌ **不用渐变按钮/渐变 logo/彩色边框**——纯色实底
- ❌ **不用第二品牌色**——青绿/紫/橙只能作为状态色出现在信息密集组件
- ❌ **不用圆角灰框输入框**——必须底线风格
- ❌ **卡片 hover 不浮动/不投影**——保持静止
- ❌ **不用高频动效**（扫光、呼吸光晕、弹性弹跳）——菜单瞬时、弹窗 350ms ease-out
- ❌ **不改 `apple.css` 的 `!important` 为普通规则**——它是设计系统覆盖层，靠 `!important` 无条件压制主题类作用域
- ❌ **不在 UI chrome 用简历内容的 accent**——两者是独立体系

## Responsive Behavior

- **断点**：移动端 ≤760px 侧栏折叠为抽屉（`body.side-open`），三栏变单栏。
- **触摸目标**：控件最小 34px，移动端不缩到 32px 以下。
- **iOS 防缩放**：移动端 input `font-size: 16px`（防聚焦自动放大）。
- **视口**：`100dvh`（跟随移动端工具栏），非 `100vh`。
- **粘性页签**：`scroll-padding-top` 避让 sticky 头部；隐藏顶栏横向滚动条。
- **A4 预览**：保持 210mm 宽比例，窄屏缩放而非重排（简历是打印物，比例神圣）。

## Agent Prompt Guide

> 把本文件放进项目根目录，AI agent 读取后即可生成视觉一致的 UI。

### 快速色彩参考

| 用途 | 浅色 | 暗色 |
|---|---|---|
| 画布 | `#f5f5f7` | `#000000` |
| 面板 | `#ffffff` | `#1d1d1f` |
| 主文字 | `#1d1d1f` | `#f5f5f7` |
| 辅助文字 | `rgba(0,0,0,.56)` | `rgba(255,255,255,.56)` |
| 发丝线 | `#d2d2d7` | `#3a3a3c` |
| 交互色 | `#0071e3` | `#2997ff` |
| 蓝浅底 | `#e8f1fd` | `rgba(41,151,255,.16)` |

### 现成提示词

- **新增一个卡片**：「用 Apple-minimal 风格加一张卡片：纯白底、8px 圆角、无边框无阴影、标题 15px/600/-0.02em，hover 无变化。」
- **新增一个按钮**：「primary 用 `#0071e3` 实心底白字 6px 圆角，hover 只变 `#0077ed`；ghost 用发丝线描边，hover 变蓝。无阴影无位移。」
- **新增一个输入框**：「底线风格：无边框、只有 `border-bottom: 1px solid #d2d2d7`、圆角 0、透明背景，focus 时底线变 `#0071e3`，无 box-shadow。」
- **新增表单区块**：「field label 用 12px/500/`rgba(0,0,0,.56)`/letter-spacing 0，值用 13px/`#1d1d1f`，输入框走底线风格。」

### 改色守则

任何新颜色必须实测对比度 ≥ 4.5:1（WCAG AA）才能上线。蓝色阶用 `#2f5edb`（白字 5.61）、`#0071e3`（白字 4.5+）；青绿用 `#0f8268`（4.76）；warn `#b45309`、danger `#b91c1c`。改前用脚本算，不估算。

### 文件地图

| 文件 | 职责 |
|---|---|
| `src/styles/tokens.css` | Design Token 单一真源（`--rc-*`），五档阴影、状态色、动效 |
| `src/styles/base.css` | `--bg`/`--ink` 等半语义名 → 映射到 `--rc-*` |
| `src/styles/layout.css` | 骨架：侧栏/顶栏/卡片/表单/弹窗 |
| `src/styles/themes.css` | 玻璃/暗色主题 + 8 套简历内容版式 + 组件皮肤 |
| `src/styles/responsive.css` | 断点、触摸目标、iOS 适配 |
| **`src/styles/apple.css`** | **Apple-minimal 覆盖层（`!important`），当前生产外观的实际决定者** |

> 注意：本文件记录的是 `apple.css` 覆盖后的**实际生效外观**。`tokens.css` 的 `--rc-*` 是底层真源，但被 `apple.css` 的 `!important` 架空了视觉表现（阴影、accent、圆角等）。改 `apple.css` 即改生产外观；改 `tokens.css` 需确认未被 `apple.css` 覆盖才生效。
