import { PROGRESS_GRADIENT, PROGRESS_HEIGHT } from './progress.js';

/**
 * Apple Design CSS 变量定义模块
 * 基于 Apple HIG 语义色板与 WCAG AA (>= 4.5:1) 对比度校准，兼容浅色/深色与主题协议变量
 */
export function getVariables() {
	return `
    /* ========== Apple Design CSS 变量系统 ========== */

    /* 浅色模式变量定义 */
    :root {
      /* === 主题与动效曲线 === */
      --apple-ease-spring: cubic-bezier(0.32, 0.72, 0, 1);
      --apple-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
      --apple-press-scale: 0.97;
      --apple-card-press-scale: 0.985;
      --theme-transition-duration: 0.22s;
      --theme-transition:
        background-color var(--theme-transition-duration) var(--apple-ease-spring),
        color var(--theme-transition-duration) var(--apple-ease-spring),
        border-color var(--theme-transition-duration) var(--apple-ease-spring),
        outline-color var(--theme-transition-duration) var(--apple-ease-spring),
        accent-color var(--theme-transition-duration) var(--apple-ease-spring),
        box-shadow var(--theme-transition-duration) var(--apple-ease-spring);

      /* === Apple 字体栈 === */
      --apple-font-ui: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'PingFang SC', 'Helvetica Neue', system-ui, sans-serif;
      --apple-font-display: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'PingFang SC', 'Helvetica Neue', system-ui, sans-serif;
      --apple-font-code: 'SF Pro Rounded', 'SF Mono', ui-monospace, -apple-system, BlinkMacSystemFont, sans-serif;

      /* === Apple HIG 语义令牌（浅色） === */
      --apple-bg-grouped: #f2f2f7;
      --apple-bg-cell: #ffffff;
      --apple-bg-elevated: #ffffff;
      --apple-bg-subtle: #f2f2f7;
      --apple-fill: rgba(120, 120, 128, 0.12);
      --apple-fill-2: rgba(120, 120, 128, 0.16);
      --apple-fill-pressed: rgba(120, 120, 128, 0.22);
      --apple-label: #000000;
      --apple-label-2: #48484f;
      --apple-label-3: rgba(60, 60, 67, 0.73);
      --apple-placeholder: rgba(60, 60, 67, 0.76);
      --apple-separator: rgba(60, 60, 67, 0.18);
      --apple-separator-solid: #d1d1d6;
      --apple-accent: #007aff;
      --apple-accent-fill: #0071ec;
      --apple-accent-fill-hover: #0062ce;
      --apple-accent-text: #0062ce;
      --apple-accent-on-fill: #ffffff;
      --apple-selected: rgba(0, 122, 255, 0.12);
      --apple-selected-solid: #e8f2ff;
      --apple-red: #d70015;
      --apple-red-bg: #ffecee;
      --apple-green: #1b7f37;
      --apple-green-bg: #eaf7ee;
      --apple-orange: #9c4a00;
      --apple-orange-bg: #fff4e6;
      --apple-switch-off: rgba(120, 120, 128, 0.24);
      --apple-switch-on: #34c759;
      --apple-glass-bg: rgba(255, 255, 255, 0.74);
      --apple-glass-border: rgba(255, 255, 255, 0.58);
      --apple-glass-blur: blur(20px) saturate(180%);
      --apple-scrim: rgba(0, 0, 0, 0.34);

      /* === 基础颜色与兼容映射 === */
      --color-white: #ffffff;
      --color-black: #000000;

      --gray-50: #f9f9fb;
      --gray-100: #f2f2f7;
      --gray-200: #e5e5ea;
      --gray-300: #d1d1d6;
      --gray-400: #c7c7cc;
      --gray-500: #8e8e93;
      --gray-600: #636366;
      --gray-700: #48484f;
      --gray-800: #2c2c2e;
      --gray-900: #1c1c1e;

      --primary-50: #e8f2ff;
      --primary-100: #cce4ff;
      --primary-200: #99c9ff;
      --primary-300: #66adff;
      --primary-400: #3392ff;
      --primary-500: #007aff;
      --primary-600: #0071ec;
      --primary-700: #0062ce;
      --primary-800: #004ea5;
      --primary-900: #003a7d;

      /* 同心圆角层级 */
      --radius-sm: 10px;
      --radius-md: 14px;
      --radius-lg: 18px;
      --radius-sheet: 22px;
      --radius-pill: 999px;

      /* 品牌映射 */
      --primary: var(--apple-accent-fill);
      --primary-rgb: 0, 113, 236;
      --action-btn-bg: var(--apple-accent-fill);
      --action-btn-hover: var(--apple-accent-fill-hover);
      --action-btn-shadow: 0 8px 24px rgba(0, 113, 236, 0.28), 0 2px 6px rgba(0, 0, 0, 0.08);
      --qr-btn-color: var(--apple-accent-text);
      --qr-btn-hover-bg: var(--apple-accent-fill);
      --progress-mini-fill: var(--progress-fill);

      /* 功能色 */
      --success-light: #eaf7ee;
      --success: #1b7f37;
      --success-dark: #166a2e;
      --success-darker: #125626;

      --warning-light: #fff4e6;
      --warning: #9c4a00;
      --warning-dark: #853e00;

      --danger-light: #ffecee;
      --danger: #d70015;
      --danger-dark: #b80012;
      --danger-darker: #99000f;

      --info-light: #e8f2ff;
      --info: #0062ce;
      --info-dark: #004ea5;

      /* === 语义化变量（浅色模式） === */
      --bg-primary: #f2f2f7;
      --bg-secondary: #f2f2f7;
      --bg-tertiary: #e5e5ea;
      --bg-elevated: #ffffff;
      --bg-overlay: rgba(0, 0, 0, 0.36);
      --bg-hover: #e5e5ea;
      --bg-active: #dcdce2;
      --bg-disabled: #f2f2f7;

      /* 文字色（确保 hex 与 WCAG AA >= 4.5:1） */
      --text-primary: #000000;
      --text-secondary: #48484f;
      --segmented-option-text: #48484f;
      --text-tertiary: #595962;
      --text-disabled: #8e8e93;
      --text-inverse: #ffffff;
      --text-link: #0062ce;
      --text-link-hover: #004ea5;

      /* 边框色 */
      --border-primary: #d1d1d6;
      --border-secondary: #c7c7cc;
      --border-tertiary: #aeaeb2;
      --border-focus: #007aff;
      --border-error: #d70015;
      --border-success: #1b7f37;

      /* 阴影（克制物理分层） */
      --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04), 0 0 0 0.5px rgba(0, 0, 0, 0.04);
      --shadow-md: 0 6px 20px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04);
      --shadow-lg: 0 14px 38px rgba(0, 0, 0, 0.14), 0 2px 8px rgba(0, 0, 0, 0.06);
      --shadow-xl: 0 24px 64px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(0, 0, 0, 0.08);

      /* 按钮颜色 */
      --btn-primary-bg: #0071ec;
      --btn-primary-hover: #0062ce;
      --btn-primary-text: #ffffff;

      --btn-secondary-bg: #e5e5ea;
      --btn-secondary-hover: #d8d8df;
      --btn-secondary-text: #000000;

      --btn-danger-bg: #d70015;
      --btn-danger-hover: #b80012;
      --btn-danger-text: #ffffff;

      --btn-info-bg: #0071ec;
      --btn-info-hover: #0062ce;
      --btn-info-text: #ffffff;

      /* 表单元素 */
      --input-bg: #e5e5ea;
      --input-bg-focus: #ffffff;
      --input-border: transparent;
      --input-border-focus: #007aff;
      --input-text: #000000;
      --input-placeholder: #595962;

      /* 卡片 */
      --card-bg: #ffffff;
      --card-border: rgba(60, 60, 67, 0.12);
      --card-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
      --card-hover-border: rgba(60, 60, 67, 0.2);
      --card-hover-shadow: 0 6px 18px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.04);

      /* 模态框 */
      --modal-bg: #ffffff;
      --modal-border: rgba(60, 60, 67, 0.16);
      --modal-overlay: rgba(0, 0, 0, 0.34);
      --modal-header-border: rgba(60, 60, 67, 0.14);
      --fab-modal-max-width: 560px;
      --fab-modal-sm-max-width: 440px;
      --fab-modal-lg-max-width: 740px;

      /* 进度条 */
      --progress-height: ${PROGRESS_HEIGHT};
      --progress-bg: rgba(120, 120, 128, 0.18);
      --progress-fill: ${PROGRESS_GRADIENT};

      /* 滚动条 */
      --scrollbar-track: transparent;
      --scrollbar-thumb: rgba(60, 60, 67, 0.24);
      --scrollbar-thumb-hover: rgba(60, 60, 67, 0.4);

      /* OTP 显示 */
      --otp-text: #000000;
      --otp-next-bg: rgba(120, 120, 128, 0.1);
      --otp-next-bg-hover: rgba(120, 120, 128, 0.18);
      --otp-next-text: #48484f;

      /* 搜索框 */
      --search-bg: rgba(120, 120, 128, 0.12);
      --search-border: transparent;
      --search-border-focus: #007aff;
      --search-icon: #48484f;

      /* 菜单 */
      --menu-bg: rgba(255, 255, 255, 0.86);
      --menu-border: rgba(60, 60, 67, 0.16);
      --menu-item-hover: rgba(120, 120, 128, 0.12);
      --menu-shadow: 0 12px 32px rgba(0, 0, 0, 0.14), 0 2px 6px rgba(0, 0, 0, 0.06);

      /* 导入相关 */
      --import-instructions-bg: #f2f2f7;
      --import-instructions-border: rgba(60, 60, 67, 0.16);
      --import-method-bg: #ffffff;
      --import-method-border: rgba(60, 60, 67, 0.16);
      --import-method-hover-border: #007aff;
      --import-example-bg: #fff4e6;
      --import-example-text: #7d3b00;
      --import-example-border: rgba(156, 74, 0, 0.25);
      --import-file-bg: #e8f2ff;
      --import-file-border: #007aff;

      /* 还原配置 */
      --restore-instructions-bg: #fff4e6;
      --restore-instructions-border: #9c4a00;
      --restore-warning-bg: rgba(255, 255, 255, 0.82);
      --restore-warning-text: #9c4a00;
      --restore-warning-border: rgba(156, 74, 0, 0.24);

      /* 备份列表 */
      --backup-header-bg: #e8f2ff;
      --backup-header-border: #007aff;
      --backup-header-text: #0062ce;
      --backup-select-bg: #ffffff;
      --backup-select-border: rgba(60, 60, 67, 0.16);

      /* 备份表格 */
      --table-bg: #ffffff;
      --table-header-bg: #f2f2f7;
      --table-header-text: #000000;
      --table-header-border: rgba(60, 60, 67, 0.16);
      --table-border: rgba(60, 60, 67, 0.14);
      --table-row-hover: #f2f2f7;

      /* 工具 */
      --tool-bg: #ffffff;
      --tool-border: rgba(60, 60, 67, 0.14);
      --tool-hover-bg: #f2f2f7;
      --tool-icon-bg: #f2f2f7;
      --tool-icon-border: rgba(60, 60, 67, 0.14);

      /* Toast 提示 */
      --toast-bg: rgba(255, 255, 255, 0.84);
      --toast-text: #000000;
      --toast-border: rgba(60, 60, 67, 0.16);

      /* Footer */
      --footer-bg: transparent;
      --footer-border: rgba(60, 60, 67, 0.14);
      --footer-text: #48484f;
      --footer-link: #48484f;
      --footer-link-hover: #0062ce;

      /* 悬浮按钮 */
      --float-btn-bg: #0071ec;
      --float-btn-hover: #0062ce;
      --float-btn-text: #ffffff;
      --float-btn-shadow: 0 8px 24px rgba(0, 113, 236, 0.28), 0 2px 6px rgba(0, 0, 0, 0.08);
    }

    /* ========== 深色模式变量覆盖 ========== */
    [data-theme="dark"] {
      /* === Apple HIG 语义令牌（深色） === */
      --apple-bg-grouped: #000000;
      --apple-bg-cell: #1c1c1e;
      --apple-bg-elevated: #2c2c2e;
      --apple-bg-subtle: #1c1c1e;
      --apple-fill: rgba(120, 120, 128, 0.24);
      --apple-fill-2: rgba(120, 120, 128, 0.32);
      --apple-fill-pressed: rgba(120, 120, 128, 0.4);
      --apple-label: #ffffff;
      --apple-label-2: #aeaeb2;
      --apple-label-3: rgba(235, 235, 245, 0.68);
      --apple-placeholder: rgba(235, 235, 245, 0.64);
      --apple-separator: rgba(84, 84, 88, 0.58);
      --apple-separator-solid: #38383a;
      --apple-accent: #0a84ff;
      --apple-accent-fill: #0974df;
      --apple-accent-fill-hover: #1a84ee;
      --apple-accent-text: #409cff;
      --apple-accent-on-fill: #ffffff;
      --apple-selected: rgba(10, 132, 255, 0.22);
      --apple-selected-solid: #132c47;
      --apple-red: #ff6961;
      --apple-red-bg: #3a1c1e;
      --apple-green: #30d158;
      --apple-green-bg: #132f1c;
      --apple-orange: #ff9f0a;
      --apple-orange-bg: #36260e;
      --apple-switch-off: rgba(120, 120, 128, 0.36);
      --apple-switch-on: #30d158;
      --apple-glass-bg: rgba(28, 28, 30, 0.78);
      --apple-glass-border: rgba(255, 255, 255, 0.14);
      --apple-scrim: rgba(0, 0, 0, 0.52);

      /* 功能色 */
      --success-light: #132f1c;
      --success: #30d158;
      --success-dark: #4cd964;
      --success-darker: #30d158;

      --warning-light: #36260e;
      --warning: #ff9f0a;
      --warning-dark: #ffb340;

      --danger-light: #3a1c1e;
      --danger: #ff6961;
      --danger-dark: #ff8079;
      --danger-darker: #ff6961;

      --info-light: #132c47;
      --info: #409cff;
      --info-dark: #64afff;

      /* 背景色 */
      --bg-primary: #000000;
      --bg-secondary: #1c1c1e;
      --bg-tertiary: #2c2c2e;
      --bg-elevated: #2c2c2e;
      --bg-overlay: rgba(0, 0, 0, 0.58);
      --bg-hover: #2c2c2e;
      --bg-active: #3a3a3c;
      --bg-disabled: #1c1c1e;

      /* 文字色（确保 hex 与 WCAG AA >= 4.5:1） */
      --text-primary: #ffffff;
      --text-secondary: #aeaeb2;
      --segmented-option-text: #aeaeb2;
      --text-tertiary: #a1a1a6;
      --text-disabled: #636366;
      --text-inverse: #000000;
      --text-link: #409cff;
      --text-link-hover: #64afff;

      /* 边框色 */
      --border-primary: #38383a;
      --border-secondary: #48484a;
      --border-tertiary: #636366;
      --border-focus: #0a84ff;
      --border-error: #ff6961;
      --border-success: #30d158;

      /* 阴影 */
      --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.36);
      --shadow-md: 0 6px 20px rgba(0, 0, 0, 0.48);
      --shadow-lg: 0 14px 38px rgba(0, 0, 0, 0.6);
      --shadow-xl: 0 24px 64px rgba(0, 0, 0, 0.72);

      /* 按钮颜色 */
      --btn-primary-bg: #0974df;
      --btn-primary-hover: #1a84ee;
      --btn-primary-text: #ffffff;

      --btn-secondary-bg: #2c2c2e;
      --btn-secondary-hover: #3a3a3c;
      --btn-secondary-text: #ffffff;

      --btn-danger-bg: #d70015;
      --btn-danger-hover: #ec1b2e;
      --btn-danger-text: #ffffff;

      --btn-info-bg: #0974df;
      --btn-info-hover: #1a84ee;
      --btn-info-text: #ffffff;

      /* 表单元素 */
      --input-bg: #2c2c2e;
      --input-bg-focus: #2c2c2e;
      --input-border: rgba(255, 255, 255, 0.1);
      --input-border-focus: #0a84ff;
      --input-text: #ffffff;
      --input-placeholder: #aeaeb2;

      /* 卡片 */
      --card-bg: #1c1c1e;
      --card-border: rgba(255, 255, 255, 0.1);
      --card-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
      --card-hover-border: rgba(255, 255, 255, 0.18);
      --card-hover-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);

      /* 模态框 */
      --modal-bg: #1c1c1e;
      --modal-border: rgba(255, 255, 255, 0.14);
      --modal-overlay: rgba(0, 0, 0, 0.56);
      --modal-header-border: rgba(84, 84, 88, 0.55);

      /* 进度条 */
      --progress-bg: rgba(120, 120, 128, 0.32);
      --progress-fill: ${PROGRESS_GRADIENT};

      /* 滚动条 */
      --scrollbar-track: transparent;
      --scrollbar-thumb: rgba(235, 235, 245, 0.24);
      --scrollbar-thumb-hover: rgba(235, 235, 245, 0.42);

      /* OTP 显示 */
      --otp-text: #ffffff;
      --otp-next-bg: rgba(120, 120, 128, 0.22);
      --otp-next-bg-hover: rgba(120, 120, 128, 0.34);
      --otp-next-text: #d1d1d6;

      /* 搜索框 */
      --search-bg: rgba(120, 120, 128, 0.24);
      --search-border: rgba(255, 255, 255, 0.08);
      --search-border-focus: #0a84ff;
      --search-icon: #aeaeb2;

      /* 菜单 */
      --menu-bg: rgba(44, 44, 46, 0.88);
      --menu-border: rgba(255, 255, 255, 0.14);
      --menu-item-hover: rgba(120, 120, 128, 0.26);
      --menu-shadow: 0 14px 36px rgba(0, 0, 0, 0.58), 0 2px 6px rgba(0, 0, 0, 0.36);

      /* 导入相关 */
      --import-instructions-bg: #2c2c2e;
      --import-instructions-border: rgba(84, 84, 88, 0.58);
      --import-method-bg: #1c1c1e;
      --import-method-border: rgba(84, 84, 88, 0.58);
      --import-method-hover-border: #0a84ff;
      --import-example-bg: #36260e;
      --import-example-text: #ffd08a;
      --import-example-border: rgba(255, 159, 10, 0.4);
      --import-file-bg: #132c47;
      --import-file-border: #0a84ff;

      /* 还原配置 */
      --restore-instructions-bg: #36260e;
      --restore-instructions-border: #ff9f0a;
      --restore-warning-bg: rgba(0, 0, 0, 0.3);
      --restore-warning-text: #ffd08a;
      --restore-warning-border: rgba(255, 159, 10, 0.35);

      /* 备份列表 */
      --backup-header-bg: #132c47;
      --backup-header-border: #0a84ff;
      --backup-header-text: #64afff;
      --backup-select-bg: #2c2c2e;
      --backup-select-border: rgba(255, 255, 255, 0.14);

      /* 备份表格 */
      --table-bg: #1c1c1e;
      --table-header-bg: #2c2c2e;
      --table-header-text: #ffffff;
      --table-header-border: rgba(84, 84, 88, 0.58);
      --table-border: rgba(84, 84, 88, 0.48);
      --table-row-hover: #2c2c2e;

      /* 工具 */
      --tool-bg: #1c1c1e;
      --tool-border: rgba(84, 84, 88, 0.55);
      --tool-hover-bg: #2c2c2e;
      --tool-icon-bg: #2c2c2e;
      --tool-icon-border: rgba(255, 255, 255, 0.08);

      /* Toast 提示 */
      --toast-bg: rgba(44, 44, 46, 0.88);
      --toast-text: #ffffff;
      --toast-border: rgba(255, 255, 255, 0.14);

      /* Footer */
      --footer-bg: transparent;
      --footer-border: rgba(84, 84, 88, 0.5);
      --footer-text: #aeaeb2;
      --footer-link: #aeaeb2;
      --footer-link-hover: #409cff;

      /* 悬浮按钮 */
      --float-btn-bg: #0974df;
      --float-btn-hover: #1a84ee;
      --float-btn-shadow: 0 8px 26px rgba(9, 116, 223, 0.36), 0 2px 6px rgba(0, 0, 0, 0.4);
    }

    /* ========== 媒体查询回退（JavaScript 禁用时） ========== */
    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --apple-bg-grouped: #000000;
        --apple-bg-cell: #1c1c1e;
        --apple-bg-elevated: #2c2c2e;
        --apple-fill: rgba(120, 120, 128, 0.24);
        --apple-label: #ffffff;
        --apple-label-2: #aeaeb2;
        --apple-separator: rgba(84, 84, 88, 0.58);
        --apple-accent: #0a84ff;
        --apple-accent-fill: #0974df;
        --apple-accent-text: #409cff;
        --apple-glass-bg: rgba(28, 28, 30, 0.78);
        --apple-glass-border: rgba(255, 255, 255, 0.14);

        --bg-primary: #000000;
        --bg-secondary: #1c1c1e;
        --bg-tertiary: #2c2c2e;
        --bg-elevated: #2c2c2e;
        --bg-hover: #2c2c2e;

        --text-primary: #ffffff;
        --text-secondary: #aeaeb2;
        --segmented-option-text: #aeaeb2;
        --text-tertiary: #a1a1a6;

        --border-primary: #38383a;
        --border-secondary: #48484a;

        --card-bg: #1c1c1e;
        --card-border: rgba(255, 255, 255, 0.1);

        --input-bg: #2c2c2e;
        --input-border: rgba(255, 255, 255, 0.1);
        --input-text: #ffffff;

        --modal-bg: #1c1c1e;
        --modal-border: rgba(255, 255, 255, 0.14);
      }
    }

    /* ========== 无障碍环境适配：高对比度 / 降低透明度 ========== */
    @media (prefers-contrast: more) {
      :root:not([data-theme="dark"]) {
        --apple-label-2: #2c2c2e;
        --apple-label-3: #2c2c2e;
        --apple-placeholder: #3a3a3c;
        --apple-separator: rgba(60, 60, 67, 0.52);
        --apple-separator-solid: #8e8e93;
        --card-border: #8e8e93;
        --border-primary: #8e8e93;
        --text-secondary: #2c2c2e;
        --segmented-option-text: #2c2c2e;
      }
      :root[data-theme="dark"] {
        --apple-label-2: #e5e5ea;
        --apple-label-3: #e5e5ea;
        --apple-placeholder: #d1d1d6;
        --apple-separator: rgba(235, 235, 245, 0.45);
        --apple-separator-solid: #8e8e93;
        --card-border: #8e8e93;
        --border-primary: #8e8e93;
        --text-secondary: #e5e5ea;
        --segmented-option-text: #e5e5ea;
      }
    }

    @media (prefers-contrast: more) and (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --apple-label-2: #e5e5ea;
        --apple-label-3: #e5e5ea;
        --apple-placeholder: #d1d1d6;
        --apple-separator: rgba(235, 235, 245, 0.45);
        --apple-separator-solid: #8e8e93;
        --card-border: #8e8e93;
        --border-primary: #8e8e93;
        --text-secondary: #e5e5ea;
        --segmented-option-text: #e5e5ea;
      }
    }

    @media (prefers-reduced-transparency: reduce) {
      :root {
        --apple-glass-bg: #ffffff;
        --apple-glass-blur: none;
        --menu-bg: #ffffff;
        --toast-bg: #ffffff;
      }
      :root[data-theme="dark"] {
        --apple-glass-bg: #1c1c1e;
        --apple-glass-blur: none;
        --menu-bg: #2c2c2e;
        --toast-bg: #2c2c2e;
      }
    }

    @media (prefers-reduced-transparency: reduce) and (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --apple-glass-bg: #1c1c1e;
        --apple-glass-blur: none;
        --menu-bg: #2c2c2e;
        --toast-bg: #2c2c2e;
      }
    }

    /* ========== 主题过渡动画 ========== */
    html.theme-transition .fluent-app,
    html.theme-transition .fluent-app :is(
      .secret-card.theme-viewport-transition, .theme-viewport-transition :is(
        .service-icon, .secret-text h3, .secret-text p, .secret-type,
        .otp-code, .otp-next-container, .otp-next-code, .card-menu-trigger,
        .card-menu-dropdown.show, .card-menu-dropdown.show .menu-item
      ),
      .search-input-wrapper, .search-input, .search-icon, .search-clear, .search-stats,
      .sort-trigger, .sort-dropdown[open] :is(.sort-menu, .sort-menu-label, .sort-menu-divider, .view-mode-segmented, button),
      .service-group-header.theme-viewport-transition,
      .theme-viewport-transition :is(.service-group-title, .service-group-count),
      .action-submenu.show, .action-submenu.show :is(.submenu-item, .item-icon, .item-text),
      .page-footer, .footer-link, .footer-info, .empty-state, .empty-state h3,
      .center-toast.show :is(.toast-content, .toast-icon, .toast-message), .dialog-toast,
      .modal.show, .modal.show :is(
        .modal-content, .modal-header, .settings-tabs, .settings-section, .settings-divider,
        .settings-modal-actions, .form-actions, .modal-actions, .login-modal-actions, .confirm-dialog-actions,
        h2, h3, p, label, input, select, textarea, button, a, small, strong, summary, dt, dd, th, td, pre, code,
        .theme-option-label, .settings-unit, .settings-desc, .settings-info-box, .settings-result, .change-password-result,
        .tool-title, .tool-desc, .tool-icon, .tool-description, .section-title, .form-section,
        .sync-status, .sync-card-title, .sync-card-desc, .sync-card-icon,
        .dialog-warning, .restore-instructions, .backup-preview-content, .login-modal-error, .confirm-dialog-icon,
        .result-content, .key-result, .check-result, .time-info, .qr-decode-result, .qr-subtitle-section,
        .dest-card, .format-icon, .format-ext, .format-compat, .format-section-title,
        .sub-format-icon, .sub-format-ext, .sub-format-desc, .sub-format-compat, .format-details, .import-format-details,
        .import-tip-divider, .file-info-badge, .import-preview-compact, .import-progress-panel, .import-progress-percent,
        .dialog-backup-format .dialog-icon, .dialog-result-icon, .dialog-qr-state,
        .dialog-qr-error .dialog-icon, .backup-table, .scanner-bottom-actions, .scanner-hint, .video-wrapper
      )
    ) {
      transition: var(--theme-transition), opacity .18s var(--apple-ease-spring), transform .18s var(--apple-ease-spring) !important;
      transition-delay: 0s !important;
    }

    html.theme-transition .fluent-app .secret-card:not(.theme-viewport-transition),
    html.theme-transition .fluent-app .secret-card:not(.theme-viewport-transition) :not(.progress-top-fill) {
      transition: none !important;
    }

    html.theme-transition .fluent-app :is(input, textarea)::placeholder,
    html.theme-transition .fluent-app .settings-tab.active::before,
    html.theme-transition .fluent-app .service-group-header.theme-viewport-transition::after,
    html.theme-transition .fluent-app .sort-option.active::before,
    html.theme-transition .fluent-app .loading-backup::before {
      transition: var(--theme-transition) !important;
    }

    html.theme-instant,
    html.theme-instant *,
    html.theme-instant *::before,
    html.theme-instant *::after {
      transition: none !important;
    }

    @media (prefers-reduced-motion: reduce) {
      html.theme-transition,
      html.theme-transition *,
      html.theme-transition *::before,
      html.theme-transition *::after {
        transition: none !important;
      }
    }
  `;
}
