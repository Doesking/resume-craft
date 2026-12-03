#!/usr/bin/env node
/**
 * build.js — 零依赖构建脚本
 * 把源文件按依赖/层叠顺序串联为单个产物，减少首屏 HTTP 往返：
 *   - JS:  14 个源脚本（i18n + src/js） -> dist/app.js
 *   - CSS: 5 个样式（tokens -> responsive） -> dist/styles.css
 *
 * 用法：node scripts/build.js
 * 源文件保持不动；产物需提交（部署为纯静态）。
 * 改了 src/ 下的 JS 或 CSS 后重新运行本脚本。
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

/* ---- JS：按依赖顺序。i18n 引擎先于业务脚本，数据/存储先于渲染 ---- */
const JS_SOURCES = [
  'src/i18n/zh-CN.js',
  'src/i18n/en-US.js',
  'src/i18n/dynamic-en.js',
  'src/i18n/i18n.js',
  'src/js/01-data.js',
  'src/js/02-storage.js',
  'src/js/03-health.js',
  'src/js/04-polish.js',
  'src/js/05-render.js',
  'src/js/06-import.js',
  'src/js/07-export.js',
  'src/js/08-jd.js',
  'src/js/09-workbench.js',
  'src/js/10-utils-boot.js',
  'src/js/11-jsonresume.js',
  'src/js/12-diffpolish.js',
];

/* ---- CSS：按层叠顺序。tokens 定义变量最先，responsive 媒体查询其后，
 *       apple.css（#10 Apple-minimal 设计覆盖层，用 !important 压制主题）
 *       按其注释要求加载于所有样式之后以胜级联 ---- */
const CSS_SOURCES = [
  'src/styles/tokens.css',
  'src/styles/base.css',
  'src/styles/layout.css',
  'src/styles/themes.css',
  'src/styles/responsive.css',
  'src/styles/apple.css',
];

function concat(sources, outName, headerNote) {
  let out = headerNote;
  for (const rel of sources) {
    const file = path.join(root, rel);
    if (!fs.existsSync(file)) {
      console.error(`build: 缺少文件 ${rel}`);
      process.exit(1);
    }
    const code = fs.readFileSync(file, 'utf8').trimEnd();
    out += `\n/* ===== ${rel} ===== */\n` + code + '\n';
  }
  const distDir = path.join(root, 'dist');
  fs.mkdirSync(distDir, { recursive: true });
  const outPath = path.join(distDir, outName);
  fs.writeFileSync(outPath, out);
  const kb = (Buffer.byteLength(out) / 1024).toFixed(1);
  console.log(`build: ${sources.length} 个文件 -> dist/${outName} (${kb} KB)`);
}

const jsBanner = `/*! ResumeCraft bundle — 由 scripts/build.js 生成，勿手改。
 *  源文件：${JS_SOURCES.length} 个 JS，按依赖顺序串联。
 *  重新生成：node scripts/build.js */`;

const cssBanner = `/*! ResumeCraft bundle — 由 scripts/build.js 生成，勿手改。
 *  源文件：${CSS_SOURCES.length} 个 CSS，按层叠顺序串联。
 *  重新生成：node scripts/build.js */`;

concat(JS_SOURCES, 'app.js', jsBanner);
concat(CSS_SOURCES, 'styles.css', cssBanner);
