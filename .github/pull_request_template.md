## Summary / 变更摘要

<!-- Describe what this PR changes and why. -->

## Related Issue / 关联 Issue（必填）

<!-- Strict 1:1 mapping (1 PR <-> 1 Issue): required for every PR before merge, e.g. Closes #12 -->

## Release Notes (Bilingual / 中英双语更新说明)

- **ZH**:
- **EN**:

## Impact Radius / 影响半径

- [ ] `R1` Single module / isolated change
- [ ] `R2` Cross-module contract / UI / theme / extension change
- [ ] `R3` Core architecture, encryption/auth, storage schema, CI/CD, or deployment pipeline change

## Verification Checklist / 验证清单

- [ ] Strictly 1 PR <-> 1 Issue linked (`Closes #N` / `Fixes #N` / `Resolves #N` / `Refs #N`)
- [ ] PR title and commits follow English Conventional Commits + Emoji (no Chinese/CJK characters; see `.github/COMMIT_CONVENTION.md`)
- [ ] No secrets, `ENCRYPTION_KEY`, real TOTP tokens, or backup credentials committed
- [ ] `npm run lint` and `npm run format:check` pass
- [ ] `npm test -- --run` passes (or note any platform-specific skips)
- [ ] `npm run build` and `npm run build:extension` pass (if Web UI / Worker / Extension touched)
- [ ] Rollback plan noted (if storage, encryption, or deployment affected)

## Rollback Plan / 回滚方案

<!-- Briefly describe how to revert if needed (e.g. git revert <sha>, restore previous Worker deployment, or backup restore). -->
