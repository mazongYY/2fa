# Git Commit & Tag Convention

This repository enforces **English Conventional Commits with optional (recommended) Emoji prefixes**, modeled on `mazongYY/smartdns-cloud`. Chinese / CJK characters are rejected locally (via `.husky/commit-msg` → `scripts/check-commit-msg.js`) and in GitHub Actions CI.

## Format

```text
<type>(<scope>): <emoji> <subject>
<BLANK LINE>
[optional body in English]
<BLANK LINE>
[optional footer, e.g. Closes #12]
```

- `type` (required): lowercase, one of the allowed types below.
- `scope` (optional): lowercase, recommended scopes include `ui`, `extension`, `api`, `otp`, `themes`, `storage`, `sync`, `transfer`, `security`, `docs`, `test`, `build`, `ci`, `github`, `release`, `deps`, `chore`, `style`, `other`.
- `emoji` (recommended): single emoji prefix after `: `.
- `subject` (required): concise imperative English description; **header length ≤ 108 characters**; **no Chinese / CJK characters**.

## Types & Emoji Mapping

| Type                         | Emoji | Purpose                                  |
| ---------------------------- | ----- | ---------------------------------------- |
| `feat`                       | ✨    | New feature                              |
| `fix`                        | 🐛    | Bug fix                                  |
| `security` / `fix(security)` | 🔒    | Security hardening or vulnerability fix  |
| `perf`                       | ⚡    | Performance improvement                  |
| `refactor`                   | ♻️    | Code refactoring without behavior change |
| `style`                      | 🎨    | Formatting, lint, or UI style adjustment |
| `docs`                       | 📝    | Documentation changes                    |
| `test`                       | ✅    | Tests added or updated                   |
| `build`                      | 📦    | Build system or dependency changes       |
| `ci`                         | 🚀    | CI/CD workflows or GitHub Actions        |
| `chore`                      | 🔧    | Tooling, config, or routine maintenance  |
| `revert`                     | ⏪    | Revert a previous commit                 |
| `types`                      | 🏷️    | Type definition changes                  |
| `release`                    | 🔖    | Release metadata                         |

## Examples

```text
feat(themes): ✨ align default Apple Design theme tokens
fix(ui): 🐛 prevent modal scroll lock leak on sheet close
refactor(ui): ♻️ rebuild web and extension UI with Apple Design
ci(sync): 🚀 disable automatic fork sync schedule
docs(github): 📝 add Issue and PR templates
chore(deps): 📦 bump wrangler dependency
```

## Version Tag & Release Convention

- Use Semantic Versioning tags prefixed with `v`: `vMAJOR.MINOR.PATCH` (e.g., `v2.1.1`, `v2.2.0`).
- Follow `docs/DEVELOPMENT.md` for release checks and version synchronization (`npm run release:sync`).
