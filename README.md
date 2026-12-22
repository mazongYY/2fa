# 🔐 2FA

Self-host a TOTP, HOTP, and Steam Guard authenticator on Cloudflare Workers — redesigned with an **Apple Design** interface (Apple HIG tokens, Liquid Glass surfaces, fluid spring motion, and WCAG AA contrast) across both the web app and browser extension. [MIT licensed](LICENSE).

<!-- README_LANGUAGE_NAV_START -->

**[English](README.md)** · **[简体中文](docs/zh-CN/README.md)** · [繁體中文](docs/zh-TW/README.md) · [日本語](docs/ja/README.md) · [한국어](docs/ko/README.md) ·
[Deutsch](docs/de/README.md) · [Français](docs/fr/README.md) · [Español](docs/es/README.md) · [Português (Brasil)](docs/pt-BR/README.md) · [Italiano](docs/it/README.md) ·
[Русский](docs/ru/README.md) · [Türkçe](docs/tr/README.md) · [Bahasa Indonesia](docs/id/README.md) · [Tiếng Việt](docs/vi/README.md) · [ไทย](docs/th/README.md)

<!-- README_LANGUAGE_NAV_END -->

**[Deploy in one click](https://deploy.workers.cloudflare.com/?url=https://github.com/mazongYY/2fa) · [Quick deployment](#quick-deployment) · [Community themes](#community-themes) · [Contributing](#contributing)**

![Version](https://img.shields.io/badge/version-2.1.1-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Platform](https://img.shields.io/badge/platform-Cloudflare%20Workers-orange)

## ✨ What's New in This Edition

- **Apple Design UI (Default Theme)**: Built-in default light and dark palettes aligned to Apple HIG tokens (`#f2f2f7` / `#000000` surfaces, `#0071ec` / `#0974df` accents, WCAG AA >= 4.5:1 contrast, `16px` card radius, translucent Liquid Glass surfaces).
- **Fluid Motion & Responsive Sheets**: Zero-dependency spring physics (`src/ui/scripts/fluidMotion.js`) with rubber-band drag gestures and mobile bottom sheets, honoring `prefers-reduced-motion`.
- **Browser Extension Alignment**: Popup, options, and shared controls restyled to match the main web app while preserving multi-browser compatibility (Chrome, Edge, Firefox).
- **Controlled Upstream Maintenance**: Automatic fork syncing is disabled; upstream fixes from [`wuzf/2fa`](https://github.com/wuzf/2fa) are reviewed and merged manually.
- **Standardized Contribution Workflow**: English Conventional Commits with Emoji prefixes ([`.github/COMMIT_CONVENTION.md`](.github/COMMIT_CONVENTION.md)), YAML Issue forms, and bilingual PR templates.

## Key Features

- **Add accounts** by scanning a QR code, pasting a screenshot, or dropping an image (TOTP and HOTP).
- **Steam Guard** tokens (5 characters, 30-second period, SHA1) can be added directly or imported in bulk from Watt Toolkit (Steam++) `.mpo` and `.mafile` files.
- **Autofill TOTP codes** via the browser extension on sites you approve.
- **Offline PWA support** on mobile after opening the installed web app once while online.
- **Import & Export**: Migrate between Google Authenticator, Aegis, Ente Auth, 2FAS, and Bitwarden; export to TXT, JSON, CSV, HTML, or encrypted archives.
- **Automated Backups**: Sync to WebDAV, S3, OneDrive, or Google Drive; configure `ENCRYPTION_KEY` to encrypt stored secrets and new backups with AES-256-GCM.
- **15 Languages**: Web app and extension both support 15 languages; CSV and HTML backups work across languages.

<a name="community-themes"></a>

## Theme System & Community Themes

The **default built-in theme** uses the redesigned **Apple Design** palette (`src/themes/builtins.js`).

You can also browse and install additional community themes directly from **Settings → Appearance and themes → Themes → Community themes**, powered by the official upstream catalog repository:

- Official community catalog: [`wuzf/2fa-theme-mytheme`](https://github.com/wuzf/2fa-theme-mytheme)
- Theme development guide: [docs/THEMES.md](docs/THEMES.md)

## 🧩 Browser Extension

Source code lives under [`extension/`](extension/). Build and package locally with:

```bash
npm run build:extension
npm run package:extension
```

Read the [extension guide](docs/BROWSER_EXTENSION.md) and privacy policies for [Chrome & Edge](extension/PRIVACY.md) and [Firefox](extension/PRIVACY_FIREFOX.md) (Simplified Chinese).

## 📸 Screenshots

|                    Desktop                     |                    Tablet                    |                    Mobile                    |
| :--------------------------------------------: | :------------------------------------------: | :------------------------------------------: |
| ![Desktop](docs/images/screenshot-desktop.png) | ![Tablet](docs/images/screenshot-tablet.png) | ![Mobile](docs/images/screenshot-mobile.png) |

<a name="quick-deployment"></a>

## 🚀 Quick Deployment

### One-Click Deploy (Recommended)

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mazongYY/2fa)

> Already deployed? [Update your existing Worker](#version-updates) in place using **Sync Upstream**. Do not delete your Worker, KV namespace, or `ENCRYPTION_KEY`.

1. Click **Deploy to Cloudflare Workers** above, sign in to GitHub, and authorize Cloudflare.
2. Click **Deploy**. Cloudflare creates the `SECRETS_KV` namespace automatically from `wrangler.toml`.
3. Open the Worker URL and **set your admin password**. Configure `ENCRYPTION_KEY` before adding real accounts.

> If you connect this repository to Workers Builds manually, set the deploy command to **`npm run deploy`** (instead of `npx wrangler deploy`) so build-time version injection runs cleanly.

#### Enable Data Encryption (Recommended)

Generate a 32-byte base64 key and store it in a password manager before adding it as a Worker **Secret** named `ENCRYPTION_KEY`:

```bash
# Choose one
openssl rand -base64 32
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

> Losing `ENCRYPTION_KEY` makes encrypted secrets and backups unrecoverable. When encrypted data is detected without the key, the Worker blocks reads and writes to prevent accidental overwrites.

<a name="version-updates"></a>

#### Version Updates (Manual Sync Upstream)

For repositories created via one-click deploy from `mazongYY/2fa`, trigger the **Sync Upstream** workflow manually in **Actions → Sync Upstream → Run workflow** (default branch `main`).

> **If Sync Upstream is missing**: One-click deploy does not copy `.github/workflows`. Replace `OWNER/REPO` in the link below with your repository (for example `alice/2fa`), open it in your browser, and click **Commit changes**:
>
> ```text
> https://github.com/OWNER/REPO/new/main?filename=.github/workflows/sync-upstream.yml&value=%23%20Save%20as%20.github%2Fworkflows%2Fsync-upstream.yml%20in%20your%20repository.%0A%23%20The%20upgrade%20steps%20come%20from%20mazongYY%2F2fa%2C%20so%20this%20file%20never%20needs%20updating.%0Aname%3A%20Sync%20Upstream%0A%0Aon%3A%0A%20%20workflow_dispatch%3A%0A%20%20%20%20inputs%3A%0A%20%20%20%20%20%20upstream_ref%3A%0A%20%20%20%20%20%20%20%20description%3A%20Upstream%20branch%20or%20tag%20to%20sync%0A%20%20%20%20%20%20%20%20required%3A%20false%0A%20%20%20%20%20%20%20%20default%3A%20main%0A%0Apermissions%3A%0A%20%20contents%3A%20write%0A%0Ajobs%3A%0A%20%20sync%3A%0A%20%20%20%20uses%3A%20mazongYY%2F2fa%2F.github%2Fworkflows%2Fsync-upstream.yml%40main%0A%20%20%20%20with%3A%0A%20%20%20%20%20%20upstream_ref%3A%20%24%7B%7B%20inputs.upstream_ref%20%7D%7D%0A
> ```
>
> You can also create `.github/workflows/sync-upstream.yml` manually and copy its contents from <https://github.com/mazongYY/2fa/blob/main/.github/sync-upstream-entry.yml>. See [upgrade troubleshooting](docs/DEPLOYMENT.md#升级故障排查) (Simplified Chinese) for more details.

### Local Development

```bash
npm ci
npm run dev          # Local Cloudflare Worker preview
npm run lint         # ESLint (--max-warnings=0)
npm run format:check # Prettier check
npm run build        # Build Worker assets
npm test -- --run    # Run Vitest suite
```

More guides: [Deployment](docs/DEPLOYMENT.md) · [Architecture](docs/ARCHITECTURE.md) · [Development](docs/DEVELOPMENT.md) · [Security](.github/SECURITY.md)

<a name="contributing"></a>

## 🤝 Contributing

Issues and Pull Requests are open on [`mazongYY/2fa`](https://github.com/mazongYY/2fa/issues):

- Use the structured Issue forms (Bug Report, Feature Request, Security / Ops).
- Fill in the bilingual Pull Request template and link the related Issue.
- Follow **English Conventional Commits + Emoji** (≤ 108 chars, no Chinese/CJK) — see [`.github/COMMIT_CONVENTION.md`](.github/COMMIT_CONVENTION.md).
- Read [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md) before opening a PR.

## Attribution & License

This repository is maintained independently by `mazongYY` and builds upon the open-source [`wuzf/2fa`](https://github.com/wuzf/2fa) project.

Licensed under the [MIT License](LICENSE) — Copyright (c) 2024 wuzf, Copyright (c) 2026 mazongYY.
