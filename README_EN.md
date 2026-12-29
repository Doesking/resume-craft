# ResumeCraft · Resume Studio

> [简体中文](./README.md) · English

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Offline](https://img.shields.io/badge/Offline-100%25-success.svg)](#privacy--security)
[![Zero Dependency](https://img.shields.io/badge/Dependencies-0-lightgrey.svg)](#technical-notes)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?logo=githubpages&logoColor=white)](https://doesking.github.io/resume-craft/)

> 🚀 **No download needed — use it online:** <https://doesking.github.io/resume-craft/>
> It is the same app as the local version; your data stays in your own browser and is never uploaded.

A **local, offline, zero-dependency** resume editor and job-search assistant. Double-click
[`index.html`](./index.html) to start — no install, no sign-up, no internet required. Your data
is saved only in your browser. The interface defaults to Chinese and switches to English with the
**中文 / EN** button in the top right.

Built for **campus graduates** and **experienced professionals**: write → check up → match a job
description → tailor one version per role → prepare for interviews → export and apply, all locally.

![ResumeCraft overview](./docs/screenshot-overview.png)

> Star / Issues / PRs are welcome. Please read [CREDITS.md](./CREDITS.md) for attribution before contributing.

---

## Features

### Job-search workflow

1. Pick **campus / experienced** and a target role (section order and diagnostics adapt)
2. Fill in or **import** an existing `.docx / .pdf / .txt` resume
3. **Smart checkup**: completeness / quantification / verb strength / conciseness / one-page / details
4. Paste a **JD (job description)** → see keyword match rate
5. **One-click JD-tailored version**: add missing keywords (edit them to match real experience)
6. **Quantification wizard**: write "action + method + measurable result"
7. **Interview questions** by role, with locally saved self-authored answers
8. **Export an application pack**: Word resume + cover letter (with JD notes)
9. **Application tracker**: company / role / status / follow-up date

### Editing & output

- Multiple versions (one per role), compressed photo upload
- 8 content styles × single/two-column × accent colour × font size & spacing
- Glass light / dark UI themes, responsive and zoom-adaptive
- Offline polishing, STAR structuring, one-click auto-optimize (backs up first)
- Phrase library, module layout (custom modules such as "Open Source / Papers / Competitions")
- Export Word / PDF / Markdown; full JSON backup & restore
- 中文 / English interface toggle, remembered across reloads

---

## Using it online

| Method | Notes |
|--------|-------|
| **Open the file** | Download or clone, then double-click `index.html` |
| **Static hosting** | Includes a [GitHub Pages workflow](./.github/workflows/pages.yml): push to `main`, then **Settings → Pages → Source: GitHub Actions** to get `https://<user>.github.io/<repo>/` |
| **Local preview** | Or run `python3 -m http.server` for a temporary preview |

```bash
git clone https://github.com/Doesking/resume-craft.git
cd resume-craft
python3 -m http.server 8765
# open http://127.0.0.1:8765
```

---

## Privacy & security

- **Pure static app**: no backend, no account, no analytics, no third-party CDN
- **No calls to any online AI / job APIs** (see [CREDITS.md](./CREDITS.md))
- Data is written only to browser `localStorage` and files you explicitly export
- The "Application Assistant" only generates config text; the tool it targets,
  [loks666/get_jobs](https://github.com/loks666/get_jobs), is an **external independent project**
  whose code is **not in this repository**

---

## Attribution (summary)

Full details in **[CREDITS.md](./CREDITS.md)**. Summary:

| Item | Notes |
|------|-------|
| Source / templates / copy | **Original** to this repo, released under MIT |
| Third-party JS / fonts / CDN | **None** |
| Icons | Self-drawn stroke SVG, style vocabulary informed by Feather / Lucide (their assets are not bundled) |
| Product ideas | ResumeSample, awesome-resume-for-chinese, visiky/resume, Reactive Resume, get_jobs, etc. — **ideas only, no code copied** |
| Browser APIs | localStorage, Canvas, FileReader, DecompressionStream, Print and other standard APIs |

If you are an author of the above projects and would like the wording adjusted, please open an Issue.

---

## Contributing

Please read **[CONTRIBUTING.md](./CONTRIBUTING.md)**. Key conventions:

- Keep "double-click the HTML and it works" — avoid build steps and mandatory networking
- Register licences for any new assets in CREDITS.md
- Use fictional people in sample data; include no real private information

**Good first PR:** add an interview question, fix a typo, improve an empty-state message, or add a browser-compatibility patch.

---

## Project structure

```
resume-craft/
├── index.html            # App entry (HTML shell)
├── src/
│   ├── styles/           # CSS modules (base / layout / themes / responsive)
│   ├── js/               # JS modules (data / storage / health / render / export ...)
│   └── i18n/             # Dictionaries + runtime (zh-CN / en-US)
├── tests/smoke.js        # Zero-dependency Chrome headless smoke tests
├── README.md             # Chinese README
├── README_EN.md          # This file
├── CREDITS.md            # Attribution / licences
├── CONTRIBUTING.md       # Contribution guide
├── LICENSE               # MIT
├── .github/workflows/    # GitHub Pages publishing
└── docs/                 # UI screenshots
```

## Live demo & deployment

- **Live (permanent):** <https://doesking.github.io/resume-craft/>
- Pushing `main` triggers [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) — no manual build needed
- To host your own: Fork → **Settings → Pages → Source: GitHub Actions** → wait for one Actions run
- Or skip deployment entirely: download `index.html` and double-click — identical functionality

## Browser support

Modern Chrome / Edge / Firefox / Safari. `.docx` parsing needs a recent `DecompressionStream`.
