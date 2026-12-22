# 贡献指南

感谢你对 2FA Manager 项目的关注！我们欢迎任何形式的贡献。

## 如何贡献

### 报告 Bug

如果你发现了 Bug，请：

1. 检查 [Issues](https://github.com/mazongYY/2fa/issues) 中是否已有类似问题
2. 如果没有，创建新的 Issue，使用 "Bug 报告" 模板
3. 提供详细的复现步骤、环境信息和截图

### 提出功能建议

如果你有新功能的想法：

1. 查看现有的 [Feature Requests](https://github.com/mazongYY/2fa/labels/enhancement)
2. 创建新的 Issue，使用 "功能请求" 模板
3. 清楚描述功能的用途和预期收益

## 提交代码

> **强制规则（先建 Issue，再提 PR）**：本仓库任何代码、文档、样式、测试或配置改动均须先创建对应的 GitHub Issue，并在独立分支提交 Pull Request 关联该 Issue（禁止日常改动直接推送至 `main`），详见 [`AGENTS.md`](../AGENTS.md)。

### 基本流程

1. **先创建或认领 Issue** — 使用 [Issues](https://github.com/mazongYY/2fa/issues) 表单（Bug Report / Feature Request / Security / Ops）并记录编号 `#N`。

2. **Fork** 仓库并克隆到本地

   ```bash
   git clone https://github.com/YOUR_USERNAME/2fa.git
   cd 2fa
   npm ci
   ```

3. **创建分支**

   ```bash
   git checkout -b feature/your-feature-name
   # 或
   git checkout -b fix/your-bug-fix
   ```

4. **开发和测试** — 完成代码修改并确保 lint、构建与测试通过

5. **提交代码**

   ```bash
   git add .
   git commit -m "feat(ui): ✨ add new feature"
   ```

6. **推送并创建 PR**
   ```bash
   git push origin feature/your-feature-name
   ```
   在 GitHub 上创建 Pull Request，完整填写双语 PR 模板并**必填关联 Issue**（`Closes #N` / `Fixes #N` / `Resolves #N` / `Refs #N`），等待 CI（`Web checks` 与 `Extension checks`）全部通过与审核。

> 详细的开发环境配置、代码规范和测试指南请参考 [开发文档](../docs/DEVELOPMENT.md)。
> 部署相关信息请参考 [部署文档](../docs/DEPLOYMENT.md)。
> 项目架构详情请参考 [架构文档](../docs/ARCHITECTURE.md)。

## 提交信息格式

本项目采用 **英文 Conventional Commits + Emoji 前缀**（标题 ≤ 108 字符，禁止中文/CJK），详情见 [COMMIT_CONVENTION.md](COMMIT_CONVENTION.md)：

- `feat(scope): ✨` 新功能
- `fix(scope): 🐛` Bug 修复
- `security(scope): 🔒` 安全加固或漏洞修复
- `perf(scope): ⚡` 性能优化
- `refactor(scope): ♻️` 代码重构
- `style(scope): 🎨` 格式或 UI 样式调整
- `docs(scope): 📝` 文档更新
- `test(scope): ✅` 测试相关
- `build(scope): 📦` 构建或依赖变更
- `ci(scope): 🚀` CI/CD 工作流
- `chore(scope): 🔧` 工具、配置与日常维护

## 代码审核

### 审核标准

- 代码功能正确
- 有适当的测试覆盖
- 代码风格一致
- 有必要的注释和文档
- 没有引入新的安全问题
- 性能没有明显下降

### 审核流程

1. 提交 PR 后，项目维护者会审核代码
2. 如有修改建议，请及时响应
3. 审核通过后会合并到主分支

## 安全

### 报告安全问题

如果发现安全漏洞，请：

1. **不要**公开披露
2. 通过 [GitHub Security Advisories](https://github.com/mazongYY/2fa/security/advisories/new) 私密报告
3. 或发送邮件到项目维护者

### 安全最佳实践

- 永远不要提交敏感信息（密码、API Key、密钥等）
- 使用 `.gitignore` 忽略敏感文件
- 加密敏感数据
- 定期更新依赖

## 行为准则

- 尊重所有贡献者
- 建设性的反馈
- 保持专业和友好
- 欢迎新手提问

## 许可证

贡献的代码将遵循项目的 [MIT License](../LICENSE)。

---

再次感谢你的贡献！如有任何疑问，请查看[中文使用指南](../docs/zh-CN/README.md)或[英文项目说明](../README.md)，也可以在 [Discussions](https://github.com/mazongYY/2fa/discussions) 中提问。
