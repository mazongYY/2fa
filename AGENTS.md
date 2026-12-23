# AGENTS.md — `mazongYY/2fa` Repository Rules

These rules apply to all changes inside `2fa/` and take precedence over parent workspace defaults.

## Mandatory Issue-First & PR-Only Workflow (Hard Rule)

1. **Issue First**: Before modifying any code, styles, docs, tests, workflows, or config in this repository, create or confirm an existing GitHub Issue using `.github/ISSUE_TEMPLATE/` (`bug-report.yml`, `feature-request.yml`, or `security-ops.yml`).
2. **Branch & PR Required**: Make all changes on a dedicated branch (`feat/<topic>`, `fix/<topic>`, `docs/<topic>`, `chore/<topic>`, `refactor/<topic>`) and submit a Pull Request using `.github/pull_request_template.md`.
3. **Strict 1:1 PR-to-Issue Mapping (`1 PR ↔ 1 Issue`)**: Every PR MUST correspond to one dedicated Issue (`Closes #N`, `Fixes #N`, `Resolves #N`, or `Refs #N`; enforced for non-bot PRs by `.github/workflows/web-checks.yml`). Do not bundle multiple unrelated PRs or separate Dependabot PRs into a single Issue/PR; before merging an accepted Dependabot PR, open a dedicated 1:1 Issue and link `Closes #N` in that PR's description.
4. **No Direct Pushes to `main`**: Do not push routine changes directly to `main` unless the repository owner explicitly authorizes an emergency or bootstrap exception.

## Commit & PR Title Convention

- Follow **English Conventional Commits with optional (recommended) Emoji prefixes** (see `.github/COMMIT_CONVENTION.md`):
  `<type>(<scope>)[!]: <emoji> <subject>`
- Header length `<= 108` characters; **no Chinese / CJK characters**.
- Enforced locally by `.husky/commit-msg` → `scripts/check-commit-msg.js` and in GitHub Actions `Web checks` (`commit-convention`).

## Documentation & Upstream Policy

- **Bilingual README only**: Maintain `README.md` (English) and `docs/zh-CN/README.md` (Simplified Chinese) only; keep `docs/en/README.md` as a redirect stub. Do not re-add other localized README copies. The full Chinese handbook lives at `https://github.com/mazongYY/2fa/wiki`.
- **UI Languages**: Keep the web app and browser extension interfaces supporting all 15 languages; non-`zh-CN` documentation links resolve to `README.md`.
- **Manual Upstream Sync**: Automatic fork syncing is disabled (`fork-sync.yml` removed). Upstream fixes from `wuzf/2fa` are reviewed and merged manually via Issue + PR.
- **Community Theme Catalog**: Keep `OFFICIAL_CATALOG = 'wuzf/2fa-theme-mytheme'` in `src/themes/catalog.js` so community themes do not 404.

## Verification & Security Gates

- Never commit secrets, `ENCRYPTION_KEY`, real TOTP/HOTP secrets, backup credentials, or PII.
- Before opening or merging a PR, run and verify:
  - `npm run lint` (`--max-warnings=0`)
  - `npm run format:check`
  - `npm run build`
  - `npm run build:extension`
  - Relevant Vitest suites (and ensure GitHub Actions `Web checks` + `Extension checks` pass)
- Review diffs carefully with a read-only reviewer before merge.
