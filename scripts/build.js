#!/usr/bin/env node
/**
 * build.js — 零依赖构建脚本
 * 把 14 个源脚本（i18n + src/js）按依赖顺序
 * 串联为单个 dist/app.js，消除 14 次 HTTP 往返。
 *
 * 用法：node scripts/build.js
 * 源文件保持不动，dist/app.js 为生成物（需提交，部署为纯静态）。
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

// 源文件清单（按依赖顺序）：i18n 引擎先于业务脚本，
// 数据/存储先于渲染。index.html 只引用产物 dist/app.js。
const SOURCES = [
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
];

const banner = `/*! ResumeCraft bundle — 由 scripts/build.js 生成，勿手改。
 *  源文件：${SOURCES.length} 个，按依赖顺序串联。
 *  重新生成：node scripts/build.js */\n`;

let out = banner;
for (const rel of SOURCES) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) {
    console.error('build: 缺少文件 ' + rel);
    process.exit(1);
  }
  let code = fs.readFileSync(file, 'utf8').trimEnd();
  out += `\n/* ===== ${rel} ===== */\n` + code + '\n';
}

const distDir = path.join(root, 'dist');
fs.mkdirSync(distDir, { recursive: true });
const outPath = path.join(distDir, 'app.js');
fs.writeFileSync(outPath, out);

const kb = (Buffer.byteLength(out) / 1024).toFixed(1);
console.log(`build: ${SOURCES.length} 个文件 -> dist/app.js (${kb} KB)`);
