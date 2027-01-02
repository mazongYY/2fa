# 🔐 2FA

在自己的 Cloudflare 账户中自托管 TOTP / HOTP / Steam Guard 两步验证器。本分支基于 **Apple Design** 设计规范全面重构了 Web 与浏览器扩展界面（Apple HIG 令牌、Liquid Glass 毛玻璃层次、流畅弹簧物理动效、WCAG AA 对比度），默认内置主题即为新设计的 Apple Design 配色；并原生内置远程 Streamable HTTP MCP Server 与 REST API，支持通过可吊销的最小权限 Token 让 AI Agent 按需取码且默认不暴露原始密钥。遵循 [MIT 协议](../../LICENSE)。

<!-- README_LANGUAGE_NAV_START -->

[English](../../README.md) · **[简体中文](README.md)**

<!-- README_LANGUAGE_NAV_END -->

**[一键部署](https://deploy.workers.cloudflare.com/?url=https://github.com/mazongYY/2fa) · [中文 Wiki（20 页完整手册）](https://github.com/mazongYY/2fa/wiki) · [快速部署](#快速部署) · [主题系统](#主题系统与社区主题) · [参与贡献](#参与贡献)**

![Version](https://img.shields.io/badge/version-2.2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Platform](https://img.shields.io/badge/platform-Cloudflare%20Workers-orange)

> 文档说明：本仓库 README 仅维护 **英文版** 与 **简体中文版**；完整的 20 页简体中文使用与开发手册请参阅 [GitHub Wiki](https://github.com/mazongYY/2fa/wiki)。

## ✨ 核心亮点

- **Apple Design 默认主题**：内置默认亮/暗色板对齐 Apple HIG 规范（`#f2f2f7` / `#000000` 背景、`#0071ec` / `#0974df` 强调色、`16px` 圆角、Liquid Glass 材质、WCAG AA ≥ 4.5:1 对比度），Web 端与扩展端视觉统一。
- **流畅物理动效与响应式交互**：内置零依赖弹簧物理引擎（`src/ui/scripts/fluidMotion.js`），支持阻尼手势与移动端底部抽屉，自动尊重 `prefers-reduced-motion`。
- **网站 Logo 扩充与自动发现**：内置高频品牌、国内云（阿里云/腾讯云/华为云）、自托管面板（1Panel/宝塔/青龙/哪吒/Portainer/Coolify/Proxmox/飞牛 NAS/OpenWrt/AdGuard/Immich/Jellyfin/Memos/Obsidian 等）及钱包交易所词典，支持中文连写前缀匹配；账户名含任意公网域名或 URL 时，自动通过 `/api/favicon/:domain` 安全解析目标站点 HTML `<link rel="apple-touch-icon">` / `<link rel="icon">`（严格拦截内网地址与 SVG，防 SSRF/XSS）。
- **可控的上游维护策略**：已移除自动跟随上游定时同步（`fork-sync.yml`），上游 [`wuzf/2fa`](https://github.com/wuzf/2fa) 的修复与功能经人工审查后通过 Issue + PR 合入。
- **先建 Issue 再提 PR 规范**：任何代码或文档变更均须先创建对应 Issue，并在独立分支发起 PR 关联该 Issue（详见 [`AGENTS.md`](../../AGENTS.md)）。

## 主要特性

- **添加账号**：扫描二维码、粘贴截图或拖入图片，生成 TOTP 和 HOTP 验证码。
- **Steam Guard**：支持 Steam 5 位令牌（30 秒周期、SHA1），支持直接添加或从 Watt Toolkit（Steam++）`.mpo` / `.mafile` 批量导入。
- **浏览器扩展填码**：支持 Chrome、Edge、Firefox，在授权网站快速查看、复制和填充验证码。
- **移动端离线访问**：安装为 PWA 并在联网打开一次后支持离线查看验证码。
- **导入导出**：兼容 Google Authenticator、Aegis、Ente Auth、2FAS、Bitwarden；支持 TXT、JSON、CSV、HTML 及密码加密备份导出。
- **自动远程备份**：支持 WebDAV、S3、OneDrive、Google Drive；配置 `ENCRYPTION_KEY` 后使用 AES-256-GCM 加密。
- **原生 AI Agent 与 MCP Server**：在 **设置 → Agent / API** 签发可随时吊销的最小权限 Agent Token，原生支持无状态远程 MCP（`POST /mcp`，协议 `2025-03-26`）与 REST API，兼容 Claude Code、Codex、Gemini / Antigravity、Grok 及扩展 Agent Token 模式。
- **15 种界面语言**：Web 端与扩展端界面仍保留 15 种语言切换（仓库 README 仅维护中英双语）。

<a name="主题系统与社区主题"></a>

## 主题系统与社区主题

**默认内置主题**即为重新设计的 **Apple Design** 主题（[`src/themes/builtins.js`](../../src/themes/builtins.js)）。

如需更多社区主题，可在 **设置 → 外观与主题 → 主题 → 社区主题** 中浏览安装，官方主题目录指向原上游仓库保持完整可用：

- 官方社区主题目录：[`wuzf/2fa-theme-mytheme`](https://github.com/wuzf/2fa-theme-mytheme)
- 主题开发说明：[docs/THEMES.md](../THEMES.md)

## 🧩 浏览器扩展

扩展源码位于 [`extension/`](../../extension/)，本地构建与打包命令：

```bash
npm run build:extension
npm run package:extension
```

相关文档：[安装与使用指南](../BROWSER_EXTENSION.md) · [Chrome / Edge 隐私政策](../../extension/PRIVACY.md) · [Firefox 隐私政策](../../extension/PRIVACY_FIREFOX.md)

## 📸 截图预览

|                   桌面端                    |                   平板端                   |                   手机端                   |
| :-----------------------------------------: | :----------------------------------------: | :----------------------------------------: |
| ![桌面端](../images/screenshot-desktop.png) | ![平板端](../images/screenshot-tablet.png) | ![手机端](../images/screenshot-mobile.png) |

<a name="快速部署"></a>

## 🚀 快速部署

### 一键部署（推荐）

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mazongYY/2fa)

> 已部署实例请通过 **Sync Upstream** 原地升级，切勿删除 Worker、KV 命名空间或 `ENCRYPTION_KEY`。

1. 点击上方按钮，使用 GitHub 登录并授权 Cloudflare。
2. 点击 **Deploy** 等待自动创建 `SECRETS_KV` 并完成部署。
3. 打开生成的 Worker 地址，**设置管理密码**并在添加真实账号前配置 `ENCRYPTION_KEY`。

> 若手动接入 Workers Builds，请将部署命令设置为 **`npm run deploy`**（不要直接写 `npx wrangler deploy`），以保留构建期版本注入。

#### 启用数据加密（推荐）

```bash
# 生成 32 字节 Base64 密钥（任选一种）
openssl rand -base64 32
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

在 **Cloudflare Dashboard → Worker → Settings → Variables and Secrets** 中添加 Secret `ENCRYPTION_KEY`，并提前妥善保存原值。丢失该密钥将无法恢复已加密数据。

#### 版本更新（手动 Sync Upstream）

通过本仓库一键部署生成的新仓库，可在 **Actions → Sync Upstream → Run workflow** 中手动触发原地更新（默认分支 `main`）。

> **如果找不到 Sync Upstream**：一键部署不会自动复制 `.github/workflows`。将下方链接中的 `OWNER/REPO` 替换为你的仓库（例如 `alice/2fa`），在浏览器打开后点击 **Commit changes**：
>
> ```text
> https://github.com/OWNER/REPO/new/main?filename=.github/workflows/sync-upstream.yml&value=%23%20Save%20as%20.github%2Fworkflows%2Fsync-upstream.yml%20in%20your%20repository.%0A%23%20The%20upgrade%20steps%20come%20from%20mazongYY%2F2fa%2C%20so%20this%20file%20never%20needs%20updating.%0Aname%3A%20Sync%20Upstream%0A%0Aon%3A%0A%20%20workflow_dispatch%3A%0A%20%20%20%20inputs%3A%0A%20%20%20%20%20%20upstream_ref%3A%0A%20%20%20%20%20%20%20%20description%3A%20Upstream%20branch%20or%20tag%20to%20sync%0A%20%20%20%20%20%20%20%20required%3A%20false%0A%20%20%20%20%20%20%20%20default%3A%20main%0A%0Apermissions%3A%0A%20%20contents%3A%20write%0A%0Ajobs%3A%0A%20%20sync%3A%0A%20%20%20%20uses%3A%20mazongYY%2F2fa%2F.github%2Fworkflows%2Fsync-upstream.yml%40main%0A%20%20%20%20with%3A%0A%20%20%20%20%20%20upstream_ref%3A%20%24%7B%7B%20inputs.upstream_ref%20%7D%7D%0A
> ```
>
> 也可以手动新建 `.github/workflows/sync-upstream.yml`，内容复制自 <https://github.com/mazongYY/2fa/blob/main/.github/sync-upstream-entry.yml>。升级排障详见 [部署指南](../DEPLOYMENT.md#升级故障排查)。

### 本地开发

```bash
npm ci
npm run dev                   # 本地 Worker 预览
npm run lint                  # ESLint 检查 (--max-warnings=0)
npm run format:check          # Prettier 格式检查
npm run build                 # 构建 Worker 产物
npm run build:extension       # 构建 Chrome 与 Edge 扩展
npm run build:extension:agent # 构建无人值守 Agent 扩展
npm test -- --run             # 运行单元测试
npm run test:release-smoke    # 运行 Playwright 发布冒烟 E2E
```

### 🤖 AI Agent 与原生 MCP Server

在管理后台 **设置 → Agent / API** 创建可随时吊销的最小权限 Agent Token（`2fa_at_*`）。默认仅可只读获取 TOTP / Steam 验证码、不暴露原始密钥种子；并可按令牌粒度独立开启 5 项写/高危开关（`allowHotpAdvance`、`allowAccountWrite`、`allowAccountImportBackup`、`allowSecretRead`、`allowTokenManage`），按权限动态暴露 3~17 个 MCP 工具与对应 REST 接口。

**Claude Code（`~/.claude.json`）：**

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

**Codex（`~/.codex/config.toml`）：**

```toml
[mcp_servers.2fa-manager]
url = "https://your-2fa.example.com/mcp"

[mcp_servers.2fa-manager.http_headers]
Authorization = "Bearer YOUR_2FA_AGENT_TOKEN"
```

**Gemini / Antigravity（`~/.gemini/config/mcp_config.json`）：**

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

**Grok（`~/.grok/config.toml`）：**

```toml
[mcp_servers.2fa-manager]
url = "https://your-2fa.example.com/mcp"
headers = { "Authorization" = "Bearer YOUR_2FA_AGENT_TOKEN" }
```

已登录网页还支持 `/?q=` 直达过滤、`data-otp-*` 语义属性、只读 `window.__2FA_AGENT__` 与 WebMCP；浏览器扩展支持商店版 **Agent Token 模式**（IndexedDB 隔离）及本地无人值守构建（`npm run build:extension:agent`）。完整说明见 [AI Agent 集成指南](../AGENT_INTEGRATION.md)、[v2.2.0 发布说明](../releases/v2.2.0.md) 与 [扩展 v1.5.0 发布说明](../releases/extension-v1.5.0.md)。

更多文档：[中文 Wiki](https://github.com/mazongYY/2fa/wiki) · [AI Agent 与 MCP](../AGENT_INTEGRATION.md) · [v2.2.0 发布说明](../releases/v2.2.0.md) · [扩展 v1.5.0](../releases/extension-v1.5.0.md) · [部署文档](../DEPLOYMENT.md) · [架构文档](../ARCHITECTURE.md) · [开发指南](../DEVELOPMENT.md) · [安全策略](../../.github/SECURITY.md)

<a name="参与贡献"></a>

## 🤝 参与贡献（先建 Issue，再提 PR）

**任何对本仓库的修改都必须严格遵循 Issue → Branch → PR 流程**（详见 [`AGENTS.md`](../../AGENTS.md) 与 [贡献指南](../../.github/CONTRIBUTING.md)）：

1. **先建 Issue**：通过 YAML 表单创建对应的 `Bug Report`、`Feature Request` 或 `Security / Ops` Issue。
2. **创建独立分支**：使用 `feat/...`、`fix/...`、`docs/...`、`chore/...`、`refactor/...`，禁止直接向 `main` 推送日常改动。
3. **发起 PR 并关联 Issue**：按双语 PR 模板填写摘要、中英 Release Notes、影响半径与验证清单，并包含 `Closes #N` / `Fixes #N` / `Resolves #N` / `Refs #N`。
4. **提交规范**：PR 标题与提交信息遵循 **英文 Conventional Commits + Emoji**（标题 ≤ 108 字符，禁止中文/CJK），详见 [`.github/COMMIT_CONVENTION.md`](../../.github/COMMIT_CONVENTION.md)。
5. **CI 门禁全绿**：`Web checks`（含 `commit-convention` 与 PR Issue 关联检查）和 `Extension checks` 全部通过后方可合并。

## 致谢与开源协议

本仓库由 `mazongYY` 独立维护，基于开源项目 [`wuzf/2fa`](https://github.com/wuzf/2fa) 进行界面与工程规范重构。

本项目遵循 [MIT License](../../LICENSE) — Copyright (c) 2024 wuzf, Copyright (c) 2026 mazongYY。
