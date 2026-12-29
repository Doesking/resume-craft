# 简历工坊 · ResumeCraft

> [English](./README_EN.md) · 简体中文

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

> 🎨 Design system: [DESIGN.md](./DESIGN.md)
[![Offline](https://img.shields.io/badge/Offline-100%25-success.svg)](#隐私与安全)
[![Zero Dependency](https://img.shields.io/badge/Dependencies-0-lightgrey.svg)](#技术说明)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![在线直达](https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E7%9B%B4%E8%BE%BE-GitHub%20Pages-2ea44f?logo=githubpages&logoColor=white)](https://doesking.github.io/resume-craft/)

> 🚀 **不想下载？直接在线用**：<https://doesking.github.io/resume-craft/>
> 与本地版是同一份 `index.html`，功能完全一致；数据依然只存在你自己的浏览器里，不上传任何服务器。

**本地、离线、零依赖、单文件** 的中文简历编辑与求职助手。  
双击 [`index.html`](./index.html) 即可使用——无需安装、无需登录、无需联网。数据只保存在你自己浏览器里。

面向 **校招应届** 与 **社招跳槽**：从写清楚 → 体检 → JD 匹配 → 一岗一版 → 面试准备 → 导出投递包，尽量在本地一次跑通。

![简历工坊界面概览](./docs/screenshot-overview.png)

| 校招模式 | 社招模式 |
|---|---|
| ![校招模式界面](./docs/screenshot-campus.png) | ![社招模式界面](./docs/screenshot-social.png) |

> 欢迎 Star / Issue / PR，一起打磨。请先阅读 [CREDITS.md](./CREDITS.md) 了解版权与借鉴声明，避免纠纷。

---

## 功能一览

### 求职作战流程

1. 选 **校招 / 社招** 与目标岗位（章节顺序、诊断会切换）  
2. 填写或 **导入** `.docx / .pdf / .txt` 旧简历  
3. **智能体检**：完整性 / 量化 / 动词 / 精炼 / 一页 / 细节  
4. 粘贴 **JD（岗位描述）** → 关键词命中率  
5. **一键 JD 定制版**：自动补缺失关键词（需你改成真实经历）  
6. **量化表达向导**：写成「动作 + 方法 + 数字结果」  
7. **高频面试题**（按岗位）+ 自拟答案（本地保存）  
8. **导出投递包**：Word 简历 + 求职信（附 JD 备忘）  
9. **投递记录**：公司 / 岗位 / 状态 / 跟进日期  

### 编辑与产出

- 多版本管理（一岗一版）、照片压缩上传  
- 8 套内容版式 × 单/双栏 × 强调色 × 字号行距  
- 玻璃亮色 / 深色界面主题，多分辨率与缩放自适应  
- 中英双语界面一键切换（界面文案全覆盖，i18n 零污染回归保障）  
- 离线润色、STAR 结构化、一键自动优化（会先备份）  
- 例句库、模块编排（可自定义「开源 / 论文 / 竞赛」）  
- 导出 Word / PDF / Markdown；JSON 全量备份恢复  

---

## 在线使用

| 方式 | 说明 |
|------|------|
| **打开单文件** | 下载或克隆后双击 `index.html` |
| **静态托管** | 仓库已含 [GitHub Pages 工作流](./.github/workflows/pages.yml)，推送到 `main` 后在 **Settings → Pages → Source: GitHub Actions** 即可得到 `https://<user>.github.io/<repo>/` |
| **临时预览** | 也可任意 `python3 -m http.server` 本地预览 |

```bash
git clone https://github.com/Doesking/resume-craft.git
cd resume-craft
python3 -m http.server 8765
# 打开 http://127.0.0.1:8765
```

### 发布到 GitHub Pages

```bash
gh auth login
gh repo create resume-craft --public --source=. --push
gh api repos/$(gh api user -q .login)/resume-craft/pages -X POST -f build_type=workflow || true
```

---

## 隐私与安全

- **纯静态单文件**：无后端、无账号、无埋点、无第三方 CDN  
- **不调用任何在线 AI / 招聘接口**（详见 [CREDITS.md](./CREDITS.md)）  
- 数据仅写入浏览器 `localStorage` 与你主动导出的文件  
- 「投递助手」只生成配置文本，对接的 [loks666/get_jobs](https://github.com/loks666/get_jobs) 为 **外部独立项目**，其代码 **不在本仓库**  

---

## 版权与借鉴（摘要）

完整说明见 **[CREDITS.md](./CREDITS.md)**。摘要如下：

| 项 | 说明 |
|----|------|
| 源码 / 模板 / 文案 | 本仓库 **原创**，MIT 发布 |
| 第三方 JS 库 / 字体 / CDN | **无** |
| 图标 | 自绘 stroke SVG，风格语汇参考 Feather / Lucide（未打包其资源） |
| 产品思想借鉴 | ResumeSample、awesome-resume-for-chinese、visiky/resume、Reactive Resume、get_jobs 等，**只吸收思路、未复制代码** |
| 硬件/浏览器 API | localStorage、Canvas、FileReader、DecompressionStream、Print 等标准 API |

若您是上述项目作者并希望调整表述，欢迎开 Issue。

---

## 参与贡献

请读 **[CONTRIBUTING.md](./CONTRIBUTING.md)**。简要约定：

- 保持「双击 HTML 即可用」，避免引入构建与强制联网  
- 新增资源须在 CREDITS.md 登记许可证  
- 示例数据使用虚构人物，勿含真实隐私  

**好的第一个 PR：** 补一条岗位面试题、修一个错别字、改善空状态文案、加一个浏览器兼容补丁。

---

## 目录结构

```
resume-craft/
├── index.html           # 单文件应用（核心）
├── scripts/build.js     # 构建脚本：串联 JS 为 dist/app.js
├── dist/app.js          # 构建产物（改 src/ 后需 node scripts/build.js 重新生成）
├── src/
│   ├── i18n/            # 中英文字典与 i18n 引擎
│   ├── js/              # 业务模块（数据/存储/渲染/导出…）
│   └── styles/          # 设计令牌与样式
├── tests/               # 冒烟测试与 i18n 回归测试
├── README.md            # 本文件
├── README_EN.md         # 英文版 README
├── work/                # 样例文件（sample.docx）
├── CREDITS.md           # 版权 / 借鉴 / 依赖声明
├── CONTRIBUTING.md      # 贡献指南
├── LICENSE              # MIT
├── .github/workflows/   # CI（ci.yml）与 GitHub Pages 发布（pages.yml）
└── docs/                # 界面截图
```

## 在线访问与部署

- **在线版（永久地址）**：<https://doesking.github.io/resume-craft/>
- 推送 `main` 后由 [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) 自动发布
- **改了 `src/` 下的 JS 后**，需重新构建：`node scripts/build.js`（把 14 个脚本串联为 `dist/app.js`，把 14 次请求合并为 1 次）；只改样式或 HTML 无需构建
- 想自建一份：Fork 本仓库 → **Settings → Pages → Source 选 `GitHub Actions`** → 等一次 Actions 跑完即可
- 也可以完全不部署：直接下载 `index.html` 双击打开，功能一致

## 浏览器支持

现代 Chrome / Edge / Firefox / Safari。`.docx` 解析需要较新的 `DecompressionStream`。

## License

[MIT](./LICENSE) © ResumeCraft Contributors
