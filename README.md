# 🔐 2FA

Self-host a TOTP, HOTP, and Steam Guard authenticator on Cloudflare Workers — redesigned with an **Apple Design** interface (Apple HIG tokens, Liquid Glass surfaces, fluid spring motion, and WCAG AA contrast) across both the web app and browser extension, and featuring a built-in remote Streamable HTTP MCP Server & REST API so AI agents can fetch live codes with least-privilege revocable tokens without exposing raw secrets by default. [MIT licensed](LICENSE).

<!-- README_LANGUAGE_NAV_START -->

**[English](README.md)** · **[简体中文](docs/zh-CN/README.md)**

<!-- README_LANGUAGE_NAV_END -->

**[Deploy in one click](https://deploy.workers.cloudflare.com/?url=https://github.com/mazongYY/2fa) · [Wiki (简体中文)](https://github.com/mazongYY/2fa/wiki) · [Quick deployment](#quick-deployment) · [Community themes](#community-themes) · [Contributing](#contributing)**

![Version](https://img.shields.io/badge/version-2.2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Platform](https://img.shields.io/badge/platform-Cloudflare%20Workers-orange)

> Documentation notice: This repository maintains **English** and **Simplified Chinese** READMEs only. For the full 20-page Simplified Chinese manual, see the [GitHub Wiki](https://github.com/mazongYY/2fa/wiki).

## ✨ Highlights

- **Apple Design UI (Default Theme)**: Built-in light and dark palettes aligned to Apple HIG tokens (`#f2f2f7` / `#000000` surfaces, `#0071ec` / `#0974df` accents, `16px` card radius, Liquid Glass surfaces, WCAG AA ≥ 4.5:1 contrast) across both web and extension.
- **Fluid Motion & Responsive Layout**: Zero-dependency spring physics (`src/ui/scripts/fluidMotion.js`) with rubber-band drag gestures and mobile bottom sheets, honoring `prefers-reduced-motion`.
- **Smart Website Logo & Auto-Discovery**: Expanded built-in catalog for self-hosted panels (1Panel, Baota, Qinglong, Nezha, Portainer, Coolify, Proxmox, fnOS, OpenWrt, AdGuard, Immich, Jellyfin, Memos, Obsidian, etc.), cloud providers, wallets, and Chinese contiguous prefix matching. Any public domain or URL in an account name triggers safe Worker-side icon discovery (`Direct-HTML` `<link rel="apple-touch-icon">` / `<link rel="icon">`, Google, Yandex, DuckDuckGo, standard paths) with strict SSRF/XSS protection.
- **Controlled Upstream Maintenance**: Automatic fork sync (`fork-sync.yml`) is removed; upstream updates from [`wuzf/2fa`](https://github.com/wuzf/2fa) are reviewed and merged manually via Issue + PR.
- **Issue-First & PR-Only Workflow**: Every change requires a linked GitHub Issue, a dedicated branch/PR, and English Conventional Commits + Emoji (enforced locally and in CI).

<a name="key-features"></a>

## Key Features

- **Add accounts** by scanning a QR code, pasting a screenshot, or dropping an image (TOTP and HOTP).
- **Steam Guard** tokens (5 characters, 30-second period, SHA1) can be added directly or imported in bulk from Watt Toolkit (Steam++) `.mpo` and `.mafile` files.
- **Browser extension autofill** for Chrome, Edge, and Firefox on sites you approve.
- **Offline PWA support** on mobile after opening the installed web app once while online.
- **Import & Export**: Migrate between Google Authenticator, Aegis, Ente Auth, 2FAS, and Bitwarden; export to TXT, JSON, CSV, HTML, or password-encrypted backups.
- **Automated Backups**: Sync to WebDAV, S3, OneDrive, or Google Drive; set `ENCRYPTION_KEY` to encrypt stored secrets and new backups with AES-256-GCM.
- **Native AI Agent & MCP Server**: Connect Claude Code, Codex, Gemini / Antigravity, Grok, or scripts via stateless MCP (`POST /mcp`, protocol `2025-03-26`) or REST (`/api/agent/*`) using revocable least-privilege Agent Tokens with optional per-token write/backup/export/token-admin switches.
- **15 UI Languages**: The web app and browser extension interfaces remain available in 15 languages (README is maintained in English and Simplified Chinese).

<a name="community-themes"></a>

## Theme System & Community Themes

The **default built-in theme** uses the redesigned **Apple Design** palette (`src/themes/builtins.js`).

You can also browse and install community themes from **Settings → Appearance and themes → Themes → Community themes**, backed by the official upstream catalog:

- **Official community catalog**: [`wuzf/2fa-theme-mytheme`](https://github.com/wuzf/2fa-theme-mytheme)
- **Theme development guide**: [docs/THEMES.md](docs/THEMES.md)

### 🤖 AI Agent & Native MCP Server

Create revocable least-privilege Agent Tokens (`2fa_at_*`) under **Settings → Agent / API**. By default, tokens are read-only for TOTP / Steam codes and never expose raw Base32 seeds. Five opt-in switches (`allowHotpAdvance`, `allowAccountWrite`, `allowAccountImportBackup`, `allowSecretRead`, `allowTokenManage`) can be enabled per token to unlock up to 17 MCP tools and REST management endpoints.

**Claude Code (`~/.claude.json`):**

```json
{
	"mcpServers": {
		"2fa-manager": {
			"type": "http",
			"url": "https://your-2fa.example.com/mcp",
			"headers": { "Authorization": "Bearer YOUR_2FA_AGENT_TOKEN" }
		}
	}
}
```

**Codex (`~/.codex/config.toml`):**

```toml
[mcp_servers.2fa-manager]
url = "https://your-2fa.example.com/mcp"

[mcp_servers.2fa-manager.http_headers]
Authorization = "Bearer YOUR_2FA_AGENT_TOKEN"
```

**Gemini / Antigravity (`~/.gemini/config/mcp_config.json`):**

```json
{
	"mcpServers": {
		"2fa-manager": {
			"serverUrl": "https://your-2fa.example.com/mcp",
			"headers": { "Authorization": "Bearer YOUR_2FA_AGENT_TOKEN" }
		}
	}
}
```

**Grok (`~/.grok/config.toml`):**

```toml
[mcp_servers.2fa-manager]
url = "https://your-2fa.example.com/mcp"
headers = { "Authorization" = "Bearer YOUR_2FA_AGENT_TOKEN" }
```

The web UI also exposes `/?q=` URL search, machine-readable `data-otp-*` attributes, read-only `window.__2FA_AGENT__`, and WebMCP while signed in online; the browser extension supports **Agent Token mode** (IndexedDB-isolated) and a local unattended Agent build (`npm run build:extension:agent`). See the full [AI Agent Integration Guide](docs/AGENT_INTEGRATION.md), [v2.2.0 Release Notes](docs/releases/v2.2.0.md), and [Extension v1.5.0 Release Notes](docs/releases/extension-v1.5.0.md) (Simplified Chinese).

## 🧩 Browser Extension

Source code lives under [`extension/`](extension/). Build and package locally with:

```bash
npm run build:extension
npm run package:extension
```

See the [extension guide](docs/BROWSER_EXTENSION.md) and privacy policies for [Chrome & Edge](extension/PRIVACY.md) and [Firefox](extension/PRIVACY_FIREFOX.md) (Simplified Chinese).

## 📸 Screenshots

|                    Desktop                     |                    Tablet                    |                    Mobile                    |
| :--------------------------------------------: | :------------------------------------------: | :------------------------------------------: |
| ![Desktop](docs/images/screenshot-desktop.png) | ![Tablet](docs/images/screenshot-tablet.png) | ![Mobile](docs/images/screenshot-mobile.png) |

<a name="quick-deployment"></a>

## 🚀 Quick Deployment

### One-Click Deploy (Recommended)

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mazongYY/2fa)

> Already deployed? Update your existing Worker in place using **Sync Upstream**. Do not delete your Worker, KV namespace, or `ENCRYPTION_KEY`.

1. Click **Deploy to Cloudflare Workers** above, sign in to GitHub, and authorize Cloudflare.
2. Click **Deploy**. Cloudflare creates the `SECRETS_KV` namespace automatically from `wrangler.toml`.
3. Open the Worker URL, **set your admin password**, and configure `ENCRYPTION_KEY` before adding real accounts.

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

For repositories created via one-click deploy from `mazongYY/2fa`, trigger **Actions → Sync Upstream → Run workflow** manually (default branch `main`).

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
npm run dev                  # Local Cloudflare Worker preview
npm run lint                 # ESLint (--max-warnings=0)
npm run format:check         # Prettier check
npm run build                # Build Worker bundle
npm run build:extension      # Build Chrome & Edge extensions
npm run build:extension:agent # Build unattended Agent extension
npm test -- --run            # Run Vitest suite
npm run test:release-smoke   # Run Playwright release smoke E2E
```

Documentation: [Chinese Wiki](https://github.com/mazongYY/2fa/wiki) · [AI Agent & MCP](docs/AGENT_INTEGRATION.md) · [v2.2.0 Notes](docs/releases/v2.2.0.md) · [Extension v1.5.0](docs/releases/extension-v1.5.0.md) · [Deployment](docs/DEPLOYMENT.md) · [Architecture](docs/ARCHITECTURE.md) · [Development](docs/DEVELOPMENT.md) · [Security](.github/SECURITY.md)

<a name="contributing"></a>

## 🤝 Contributing (Issue-First & PR-Only)

**Every modification to this repository must follow the Issue-First & PR-Only workflow** (see [`AGENTS.md`](AGENTS.md) and [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md)):

1. **Open a GitHub Issue first** using the YAML forms (`Bug Report`, `Feature Request`, or `Security / Ops`).
2. **Create a branch** (`feat/...`, `fix/...`, `docs/...`, `chore/...`, `refactor/...`) — do not push directly to `main`.
3. **Open a Pull Request** using the bilingual PR template and link the Issue (`Closes #N` / `Fixes #N` / `Resolves #N` / `Refs #N`).
4. **Follow commit & PR title rules**: English Conventional Commits + Emoji prefix, header ≤ 108 chars, no Chinese/CJK characters (see [`.github/COMMIT_CONVENTION.md`](.github/COMMIT_CONVENTION.md)).
5. **Pass all checks**: `Web checks` (including `commit-convention` and PR Issue-link check) and `Extension checks` must pass before merging.

## Attribution & License

Maintained independently by `mazongYY`, based on the open-source [`wuzf/2fa`](https://github.com/wuzf/2fa) project.

Licensed under the [MIT License](LICENSE) — Copyright (c) 2024 wuzf, Copyright (c) 2026 mazongYY.
