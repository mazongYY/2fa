/**
 * Apple HIG dialog & mobile sheet presentation. Loaded after legacy responsive rules.
 * All tokens and selectors stay inside dialogs; the main page keeps its theme.
 */
export function getDialogStyles() {
	return `
    .modal, .center-toast, .dialog-toast {
      --dialog-title-size: 20px;
      --dialog-section-size: 16px;
      --dialog-body-size: 14px;
      --dialog-caption-size: 12px;
      --dialog-control-size: 14px;
      --dialog-surface: #ffffff;
      --dialog-subtle: #f2f2f7;
      --dialog-hover: #e5e5ea;
      --dialog-fill: rgba(120, 120, 128, 0.12);
      --dialog-text: #000000;
      --dialog-muted: #48484f;
      --dialog-line: rgba(60, 60, 67, 0.16);
      --dialog-stroke: rgba(60, 60, 67, 0.22);
      --dialog-brand: #0071ec;
      --dialog-brand-hover: #0062ce;
      --dialog-brand-label: #0062ce;
      --dialog-brand-text: #ffffff;
      --dialog-focus: #007aff;
      --dialog-selected: #e8f2ff;
      --dialog-danger: #d70015;
      --dialog-danger-bg: #ffecee;
      --dialog-warning: #9c4a00;
      --dialog-warning-bg: #fff4e6;
      --dialog-success: #1b7f37;
      --dialog-success-bg: #eaf7ee;
      --dialog-switch-off: rgba(120, 120, 128, 0.24);
      --dialog-switch-on: #34c759;
      --dialog-shadow: 0 24px 64px rgba(0, 0, 0, 0.22), 0 0 0 0.5px rgba(60, 60, 67, 0.12);
      --dialog-glass-bg: rgba(255, 255, 255, 0.86);
      --dialog-glass-blur: blur(20px) saturate(180%);
      --modal-bg: var(--dialog-surface);
      --modal-border: var(--dialog-line);
      --modal-header-border: var(--dialog-line);
      --modal-overlay: rgba(0, 0, 0, 0.36);
      --fab-modal-max-width: 560px;
      --fab-modal-sm-max-width: 440px;
      --fab-modal-lg-max-width: 740px;
      --radius-sm: 10px;
      --radius-md: 14px;
      --radius-lg: 22px;
      --text-primary: var(--dialog-text);
      --text-secondary: var(--dialog-muted);
      --text-tertiary: var(--dialog-muted);
      --text-link: var(--dialog-brand-label);
      --text-link-hover: #004ea5;
      --bg-primary: var(--dialog-surface);
      --bg-secondary: var(--dialog-subtle);
      --bg-tertiary: var(--dialog-hover);
      --bg-hover: var(--dialog-hover);
      --bg-active: var(--dialog-selected);
      --border-primary: var(--dialog-line);
      --border-secondary: var(--dialog-stroke);
      --border-focus: var(--dialog-focus);
      --accent-color: var(--dialog-brand);
      --primary: var(--dialog-brand);
      --primary-rgb: 0, 113, 236;
      --btn-primary-bg: #0071ec;
      --btn-primary-hover: #0062ce;
      --btn-primary-text: #ffffff;
      --btn-secondary-bg: var(--dialog-fill);
      --btn-secondary-hover: var(--dialog-hover);
      --btn-secondary-text: var(--dialog-text);
      --input-bg: var(--dialog-fill);
      --input-bg-focus: var(--dialog-surface);
      --input-border: transparent;
      --input-border-focus: var(--dialog-focus);
      --input-text: var(--dialog-text);
      --input-placeholder: var(--dialog-muted);
      --card-bg: var(--dialog-surface);
      --success: var(--dialog-success);
      --success-light: var(--dialog-success-bg);
      --success-color: var(--dialog-success);
      --success-dark: var(--dialog-success);
      --danger: var(--dialog-danger);
      --danger-dark: var(--dialog-danger);
      --danger-color: var(--dialog-danger);
      --danger-darker: var(--dialog-danger);
      --danger-light: var(--dialog-danger-bg);
      --warning: var(--dialog-warning);
      --warning-color: var(--dialog-warning);
      --warning-light: var(--dialog-warning-bg);
      --info-light: var(--dialog-selected);
      --tool-bg: var(--dialog-surface);
      --tool-hover-bg: var(--dialog-subtle);
      --tool-border: var(--dialog-line);
      --table-bg: var(--dialog-surface);
      --table-header-bg: var(--dialog-subtle);
      --table-header-text: var(--dialog-text);
      --table-header-border: var(--dialog-line);
      --table-border: var(--dialog-line);
      --shadow-sm: none;
      --shadow-md: none;
      font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'PingFang SC', 'Helvetica Neue', system-ui, sans-serif;
      color: var(--dialog-text);
      font-size: var(--dialog-body-size);
      line-height: 1.5;
    }
    [data-theme="dark"] .modal, [data-theme="dark"] .center-toast, [data-theme="dark"] .dialog-toast {
      --dialog-surface: #1c1c1e;
      --dialog-subtle: #141416;
      --dialog-hover: #2c2c2e;
      --dialog-fill: rgba(120, 120, 128, 0.24);
      --dialog-text: #ffffff;
      --dialog-muted: #aeaeb2;
      --dialog-line: rgba(84, 84, 88, 0.56);
      --dialog-stroke: rgba(84, 84, 88, 0.72);
      --dialog-brand: #0974df;
      --dialog-brand-hover: #1a84ee;
      --dialog-brand-label: #409cff;
      --dialog-brand-text: #ffffff;
      --dialog-focus: #0a84ff;
      --dialog-selected: #132c47;
      --dialog-danger: #ff6961;
      --dialog-danger-bg: #3a1c1e;
      --dialog-warning: #ff9f0a;
      --dialog-warning-bg: #36260e;
      --dialog-success: #30d158;
      --dialog-success-bg: #132f1c;
      --dialog-switch-off: rgba(120, 120, 128, 0.36);
      --dialog-switch-on: #30d158;
      --dialog-shadow: 0 24px 64px rgba(0, 0, 0, 0.68), 0 0 0 0.5px rgba(255, 255, 255, 0.14);
      --dialog-glass-bg: rgba(44, 44, 46, 0.88);
      --modal-overlay: rgba(0, 0, 0, 0.54);
      --btn-primary-bg: #0974df;
      --btn-primary-hover: #1a84ee;
      --btn-primary-text: #ffffff;
    }
    .modal {
      padding: 24px;
      -webkit-backdrop-filter: blur(8px);
      backdrop-filter: blur(8px);
      overscroll-behavior: contain;
    }
    .modal .modal-content {
      position: relative;
      padding: 24px;
      max-width: 560px;
      max-height: calc(100dvh - 48px);
      border: 1px solid var(--dialog-line);
      border-radius: 22px;
      background: var(--dialog-surface);
      box-shadow: var(--dialog-shadow);
      transform: scale(0.97) translateY(10px);
      transition: opacity 0.24s cubic-bezier(0.32, 0.72, 0, 1), transform 0.3s cubic-bezier(0.32, 0.72, 0, 1);
      overscroll-behavior: contain;
    }
    .modal.show .modal-content { transform: scale(1) translateY(0); }
    .modal.fab-modal-sm .modal-content, .modal .modal-content.fab-modal-sm-content { max-width: 440px; }
    .modal .modal-content.login-modal-content { max-width: 420px; }
    .modal.confirm-dialog-modal .modal-content { max-width: 380px; border-radius: 18px; }
    .modal.fab-modal-lg .modal-content { max-width: 740px; }
    .modal .modal-header {
      margin: 0 0 20px;
      padding: 0;
      border: 0;
      gap: 16px;
      min-height: 36px;
    }
    .modal .modal-header h2, .modal .login-modal-title, .modal .confirm-dialog-title {
      font-size: var(--dialog-title-size);
      font-weight: 700;
      line-height: 26px;
      letter-spacing: -0.02em;
      text-align: left;
    }
    .modal .close-btn {
      width: 32px;
      height: 32px;
      min-width: 32px;
      padding: 6px;
      border-radius: 50%;
      background: var(--dialog-fill);
      color: var(--dialog-muted);
      flex-shrink: 0;
      transition: background-color 0.14s ease, color 0.14s ease, transform 90ms ease-out;
    }
    .modal .close-btn:hover { background: var(--dialog-hover); color: var(--dialog-text); }
    .modal .close-btn:active { transform: scale(0.92); }
    .modal .dialog-icon, .center-toast .dialog-icon {
      display: inline-block;
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      vertical-align: middle;
    }
    .modal :is(button, input, select, textarea, summary, a):focus-visible {
      outline: 3px solid var(--dialog-focus);
      outline-offset: 2px;
    }
    .modal .btn {
      width: auto;
      min-width: 80px;
      min-height: 38px;
      padding: 8px 18px;
      border: 0;
      border-radius: 10px;
      background: var(--dialog-fill);
      color: var(--dialog-text);
      font: 600 var(--dialog-control-size)/20px -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'PingFang SC', sans-serif;
      box-shadow: none;
      gap: 8px;
      transition: background-color 0.14s ease, filter 0.14s ease, transform 90ms ease-out;
    }
    .modal .btn:hover { background: var(--dialog-hover); box-shadow: none; transform: none; }
    .modal .btn:active { transform: scale(0.97); }
    .modal .btn-primary { background: var(--btn-primary-bg); border: 0; color: var(--btn-primary-text, #fff); }
    .modal .btn-primary:hover { background: var(--btn-primary-hover); }
    .modal .btn-danger { background: #d70015; border: 0; color: #fff; }
    .modal .btn-danger:hover { background: #b80012; }
    .modal .btn-outline { background: transparent; border: 1px solid var(--dialog-stroke) !important; }
    .modal .btn-outline:hover { background: var(--dialog-fill); }
    .modal .btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
    .modal :is(.form-actions, .modal-actions, .login-modal-actions, .confirm-dialog-actions) {
      display: flex;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 10px;
      margin: 24px -24px -24px;
      padding: 16px 24px;
      background: var(--dialog-subtle);
      border-top: 1px solid var(--dialog-line);
      border-radius: 0 0 22px 22px;
    }
    .modal .login-modal-actions .btn { flex: 0 1 auto; width: auto; }
    .modal .form-actions .btn, .modal .modal-actions .btn { flex: 0 1 auto; }
    .modal :is(.form-group, .tool-form-group) { margin-bottom: 18px; }
    .modal :is(.form-group, .form-group-small, .tool-form-group) label {
      font-size: var(--dialog-body-size);
      font-weight: 600;
      margin-bottom: 8px;
    }
    .modal .settings-field label { font-size: var(--dialog-body-size); line-height: 20px; }
    .modal small { font-size: var(--dialog-caption-size); }
    .modal input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="file"]),
    .modal select, .modal textarea {
      font: inherit;
      font-size: var(--dialog-body-size);
      line-height: 20px;
      min-height: 40px;
      padding: 8px 12px;
      border: 1px solid transparent;
      border-radius: 10px;
      background: var(--dialog-fill);
      color: var(--dialog-text);
      box-shadow: none;
      transition: background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
      max-width: 100%;
    }
    .modal input[type="hidden"] { display: none; }
    .modal :is(input, textarea)::placeholder { color: var(--dialog-muted); opacity: 1; }
    .modal :is(input, textarea, select):focus {
      background: var(--dialog-surface);
      border-color: var(--dialog-focus);
      box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.22);
      outline: none;
    }
    .modal :is(input[type="checkbox"], input[type="radio"]) { accent-color: var(--dialog-brand); width: 17px; height: 17px; }
    .modal .login-password-wrapper input { padding-right: 52px !important; }
    .modal .form-row { gap: 16px; margin-bottom: 16px; }
    .modal .form-section { margin: 20px 0; border: 0; border-top: 1px solid var(--dialog-line); border-radius: 0; box-shadow: none; background: transparent; overflow: visible; }
    .modal .section-header { padding: 14px 0; background: transparent; border: 0; }
    .modal .section-header:hover { background: transparent; }
    .modal .advanced-options { padding: 0 0 4px; background: transparent; }
    .modal :is(.advanced-info, .settings-info-box, .qr-info) {
      padding: 0;
      margin-top: 14px;
      border: 0;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
      color: var(--dialog-muted);
      font-size: var(--dialog-caption-size);
      line-height: 1.6;
      text-align: left;
    }
    .modal .advanced-info::before, .modal .preview-title::before { content: none; }
    .modal :is(.restore-instructions, .dialog-warning, .login-insecure-warning) {
      padding: 12px 14px;
      background: var(--dialog-warning-bg);
      color: var(--dialog-warning);
      border: 1px solid color-mix(in srgb, var(--dialog-warning) 22%, transparent);
      border-radius: 12px;
      box-shadow: none;
      margin-bottom: 18px;
      font-size: var(--dialog-caption-size);
    }
    .modal .restore-instructions p { color: inherit; font-size: var(--dialog-caption-size); }
    .modal .restore-instructions p:last-child { background: transparent; border: 0; padding: 0; margin: 8px 0 0; }
    .modal .login-modal-description { text-align: left; }
    .modal .login-modal-error { color: var(--dialog-danger); text-align: left; }
    .modal .confirm-dialog-icon { color: var(--dialog-warning); display: flex; }
    .modal .confirm-dialog-message { margin: 0; font-size: var(--dialog-body-size); line-height: 1.6; }
    .modal .confirm-dialog-actions { flex-direction: row; border-radius: 0 0 18px 18px; }
    /* Apple Inset Grouped Tools List */
    .modal .tools-list { margin: 0; border-radius: 14px; background: var(--dialog-subtle); overflow: hidden; border: 1px solid var(--dialog-line); }
    .modal .tool-item { width: 100%; align-items: center; text-align: left; background: transparent; border: 0; border-bottom: 1px solid var(--dialog-line); padding: 14px 16px; font: inherit; transition: background-color 0.14s ease, transform 90ms ease-out; }
    .modal .tool-item:last-child { border-bottom: 0; }
    .modal .tool-item:hover { background: var(--dialog-hover); }
    .modal .tool-item:active { transform: scale(0.99); }
    .modal .tool-icon { width: 28px; height: 28px; margin-right: 14px; border: 0; background: var(--dialog-surface); border-radius: 8px; color: var(--dialog-brand-label); }
    .modal .tool-title { font-size: var(--dialog-body-size); font-weight: 600; }
    .modal .tool-desc { font-size: var(--dialog-caption-size); color: var(--dialog-muted); }
    .modal .tool-section { background: transparent; border: 0; box-shadow: none; padding: 0; margin-bottom: 20px; }
    .modal .tool-section:last-child { margin-bottom: 0; }
    .modal .tool-section .section-title { font-size: var(--dialog-body-size); font-weight: 600; border: 0; margin-bottom: 12px; padding-bottom: 0; }
    .modal :is(.tool-description, .qr-subtitle-section) { color: var(--dialog-muted); font-size: var(--dialog-caption-size); background: transparent; border: 0; padding: 0; text-align: left; }
    .modal :is(.result-content, .key-result, .check-result, .time-info, .qr-decode-result) { border-radius: 12px; box-shadow: none; background: var(--dialog-subtle); border: 1px solid var(--dialog-line); }
    /* Settings Sidebar & Panels */
    .modal .modal-content.settings-modal-content { padding: 0; max-width: 740px; overflow: hidden; }
    .modal .settings-modal-content .modal-header { margin: 0; padding: 20px 24px; border-bottom: 1px solid var(--dialog-line); }
    .modal .settings-tabs { width: 164px; padding: 12px 10px; background: var(--dialog-subtle); border-right: 1px solid var(--dialog-line); }
    .modal .settings-tab { position: relative; width: 100%; border: 0; border-radius: 10px; background: transparent; color: var(--dialog-text); padding: 10px 12px; min-height: 40px; margin-bottom: 4px; text-align: left; font: inherit; transition: background-color 0.14s ease, transform 90ms ease-out; }
    .modal .settings-tab:hover { background: var(--dialog-fill); }
    .modal .settings-tab:active { transform: scale(0.97); }
    .modal .settings-tab.active { background: var(--dialog-selected); color: var(--dialog-brand-label); font-weight: 600; }
    .modal .settings-tab-text { white-space: normal; overflow: visible; overflow-wrap: anywhere; hyphens: auto; }
    .modal .settings-tab.active::before { content: none; }
    .modal .settings-content { padding: 16px 24px 24px; }
    .modal .settings-code-toolbar { position: sticky; top: 0; z-index: 3; padding: 8px 0; background: var(--dialog-surface); border-bottom: 1px solid var(--dialog-line); }
    .modal .settings-code-toolbar:has(#settingsCustomCodeResult:empty):not(:has(button:not([hidden]))) { display: none; }
    .modal .settings-code-actions { margin: 0; }
    .modal .settings-code-add-actions { margin-top: 12px; }
    .modal .settings-code-list { display: grid; gap: 10px; margin-top: 12px; }
    .modal .settings-code-item { min-width: 0; border: 1px solid var(--dialog-line); border-radius: 12px; background: var(--dialog-surface); scroll-margin-top: 120px; }
    .modal .settings-code-item-header { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 8px; padding: 4px 8px; }
    .modal .settings-code-summary { display: flex; align-items: center; gap: 10px; min-width: 0; min-height: 44px; padding: 8px 4px; border: 0; border-radius: 8px; background: transparent; color: var(--dialog-text); font: inherit; font-weight: 600; text-align: left; cursor: pointer; }
    .modal .settings-code-summary::before { content: ''; flex: none; width: 6px; height: 6px; border-right: 1.5px solid currentColor; border-bottom: 1.5px solid currentColor; transform: rotate(-45deg); transition: transform 0.2s cubic-bezier(0.32, 0.72, 0, 1); }
    .modal .settings-code-summary[aria-expanded="true"]::before { transform: rotate(45deg); }
    .modal .settings-code-summary:hover { background: var(--dialog-fill); }
    .modal .settings-code-summary:focus-visible { outline: 3px solid var(--dialog-focus); outline-offset: 1px; }
    .modal .settings-code-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .modal .settings-code-body { display: grid; gap: 8px; padding: 12px; border-top: 1px solid var(--dialog-line); }
    .modal .settings-code-body[hidden] { display: none; }
    .modal .settings-code-label { display: grid; gap: 6px; font-size: var(--dialog-caption-size); color: var(--dialog-muted); }
    .modal .settings-code-name { width: 100%; min-width: 0; }
    /* Apple iOS Toggle Switch */
    .modal .settings-code-toggle { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; cursor: pointer; white-space: nowrap; font-size: var(--dialog-caption-size); }
    .modal .settings-code-toggle input { flex: none; appearance: none; position: relative; width: 44px; height: 26px; margin: 0; border: 0; border-radius: 999px; background: var(--dialog-switch-off); cursor: pointer; transition: background-color 0.22s ease; }
    .modal .settings-code-toggle input::before { content: ''; position: absolute; width: 22px; height: 22px; top: 2px; left: 2px; border-radius: 50%; background: #ffffff; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.18), 0 1px 1px rgba(0, 0, 0, 0.12); transition: transform 0.25s cubic-bezier(0.32, 0.72, 0, 1); }
    .modal .settings-code-toggle input:checked { background: var(--dialog-switch-on); }
    .modal .settings-code-toggle input:checked::before { transform: translateX(18px); }
    .modal .settings-code-toggle input:focus-visible { outline: 3px solid var(--dialog-focus); outline-offset: 2px; }
    .modal .settings-code-remove { min-width: 44px; padding: 6px 8px; color: var(--dialog-danger); }
    .modal .settings-code-editor { min-height: 220px; width: 100%; font-family: 'SF Mono', ui-monospace, SFMono-Regular, Consolas, monospace; font-size: 13px; line-height: 1.6; }
    .modal .settings-code-empty { margin: 16px 0; padding: 20px 12px; border: 1px dashed var(--dialog-line); border-radius: 12px; text-align: center; }
    .modal .settings-code-empty[hidden] { display: none; }
    .modal .settings-modal-actions { display: flex; flex-shrink: 0; align-items: center; justify-content: flex-end; gap: 10px; padding: 14px 24px; background: var(--dialog-subtle); border-top: 1px solid var(--dialog-line); }
    .modal .settings-section-title { font-size: var(--dialog-body-size); font-weight: 600; }
    .modal .settings-desc { font-size: var(--dialog-caption-size); color: var(--dialog-muted); }
    .modal .settings-panel[data-panel="sync"] .settings-section { margin: 0; }
    .modal .sync-card { width: 100%; padding: 14px 16px; border: 0; border-bottom: 1px solid var(--dialog-line); border-radius: 0; background: transparent; text-align: left; font: inherit; transition: background-color 0.14s ease; }
    .modal .sync-card:hover { background: var(--dialog-subtle); box-shadow: none; }
    .modal .sync-card-info { min-width: 0; }
    .modal .sync-card-desc { line-height: 18px; }
    .modal .sync-card-icon { color: var(--dialog-brand-label); display: flex; }
    .modal .sync-card-header { gap: 12px; }
    .modal .sync-status { border: 0; background: var(--dialog-fill); border-radius: 999px; padding: 3px 8px; font-size: var(--dialog-caption-size); font-weight: 600; }
    .modal .sync-status.configured { background: var(--dialog-success-bg); color: var(--dialog-success); }
    .modal .sync-status.not-configured { background: var(--dialog-fill); color: var(--dialog-muted); }
    .modal .theme-option { background: transparent; border: 1px solid var(--dialog-line); border-radius: 10px; padding: 10px 14px; transition: background-color 0.14s ease, border-color 0.14s ease; }
    .modal .theme-option:has(input:checked) { border-color: var(--dialog-focus); background: var(--dialog-selected); }
    .modal .theme-option-label { display: flex; align-items: center; gap: 10px; }
    .modal .settings-inline-group .settings-input { width: 80px; }
    .modal .change-password-result.error { color: var(--dialog-danger); background: var(--dialog-danger-bg); border-color: var(--dialog-danger); }
    .modal .change-password-result.success { color: var(--dialog-success); background: var(--dialog-success-bg); border-color: var(--dialog-success); }
    .modal .settings-result.error { color: var(--dialog-danger); }
    .modal .settings-result { font-size: var(--dialog-caption-size); }
    .modal .dialog-sync-form { border: 0; background: transparent; padding: 0; margin-bottom: 16px; }
    .modal .dest-card { border: 1px solid var(--dialog-line); border-radius: 12px; padding: 14px; background: var(--dialog-subtle); margin-bottom: 12px; }
    .modal .dest-card-actions { flex-wrap: wrap; }
    .modal .btn-danger-outline { background: transparent; border: 1px solid var(--dialog-danger); color: var(--dialog-danger); }
    .modal .btn-danger-outline:hover { background: var(--dialog-danger-bg); }
    .modal .dest-toggle input { width: 0; height: 0; }
    .modal .dest-toggle:has(input:focus-visible) { outline: 3px solid var(--dialog-focus); outline-offset: 3px; border-radius: 999px; }
    .modal .dest-toggle-slider { background: var(--dialog-switch-off); }
    .modal .dest-toggle input:checked + .dest-toggle-slider { background: var(--dialog-switch-on); }
    .modal .format-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .modal .format-card { display: grid; grid-template-columns: 24px minmax(0,1fr); gap: 2px 12px; min-height: 74px; padding: 12px 14px; border: 1px solid var(--dialog-line); border-radius: 12px; background: var(--dialog-subtle); text-align: left; font: inherit; transition: background-color 0.14s ease, border-color 0.14s ease, transform 90ms ease-out; }
    .modal .format-card:hover { background: var(--dialog-selected); border-color: var(--dialog-focus); box-shadow: none; }
    .modal .format-card:active { transform: scale(0.98); }
    .modal .format-card .format-icon { grid-row: 1 / span 3; margin: 0; color: var(--dialog-brand-label); align-self: center; }
    .modal .format-card :is(.format-name, .format-ext, .format-compat) { grid-column: 2; text-align: left; margin: 0; }
    .modal .format-name { font-size: var(--dialog-body-size); font-weight: 600; line-height: 20px; }
    .modal .format-ext, .modal .format-compat { color: var(--dialog-muted); font-size: var(--dialog-caption-size); background: transparent; padding: 0; white-space: normal; }
    .modal .format-section-title { color: var(--dialog-muted); font-size: var(--dialog-caption-size); font-weight: 600; letter-spacing: 0.01em; text-transform: none; }
    .modal .export-summary { padding: 0; background: transparent; flex-wrap: wrap; gap: 12px; }
    .modal .export-encrypt-toggle { display: flex; align-items: center; gap: 8px; margin: 12px 0 0; font-size: var(--dialog-caption-size); color: var(--dialog-text); cursor: pointer; user-select: none; }
    .modal .export-encrypt-toggle input[type="checkbox"] { width: 17px; height: 17px; margin: 0; accent-color: var(--dialog-brand); cursor: pointer; }
    .modal .export-security-note { margin: 8px 0 0; padding: 10px 12px; background: var(--dialog-subtle); border: 1px solid var(--dialog-line); border-radius: 10px; color: var(--dialog-muted); font-size: var(--dialog-caption-size); line-height: 18px; }
    .modal .export-security-note.is-encrypted { border-color: var(--dialog-focus); color: var(--dialog-text); }
    .modal .export-format-pill { display: inline-block; margin-left: 6px; padding: 2px 8px; border: 1px solid var(--dialog-line); border-radius: 999px; font-size: var(--dialog-caption-size); color: var(--dialog-muted); vertical-align: middle; }
    .modal .dialog-decrypted-banner { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding: 10px 12px; margin-bottom: 10px; background: var(--dialog-subtle); border: 1px solid var(--dialog-line); border-radius: 10px; font-size: var(--dialog-caption-size); color: var(--dialog-text); }
    .modal .dialog-decrypted-banner > span { display: inline-flex; align-items: center; gap: 6px; min-width: 0; overflow-wrap: anywhere; }
    .modal .export-count { white-space: nowrap; }
    .modal .export-sort-wrapper { margin-left: auto; }
    .modal #exportUseDefaultBtn { flex-basis: 100%; }
    .modal :is(.format-option, .sub-format-option, .dialog-backup-format) { display: flex; width: 100%; align-items: center; gap: 12px; padding: 12px 14px; margin: 0 0 8px; border: 1px solid var(--dialog-line); border-radius: 12px; background: var(--dialog-subtle); color: var(--dialog-text); text-align: left; font: inherit; cursor: pointer; transition: background-color 0.14s ease, border-color 0.14s ease, transform 90ms ease-out; }
    .modal :is(.format-option, .sub-format-option, .dialog-backup-format):hover { background: var(--dialog-selected); border-color: var(--dialog-focus); box-shadow: none; }
    .modal :is(.format-option, .sub-format-option, .dialog-backup-format):active { transform: scale(0.985); }
    .modal .format-option .format-icon { margin: 0; color: var(--dialog-brand-label); }
    .modal .sub-format-option { flex-direction: row; }
    .modal .sub-format-icon { display: flex; color: var(--dialog-brand-label); }
    .modal .sub-format-name { font-size: var(--dialog-body-size); font-weight: 600; line-height: 20px; margin-bottom: 4px; }
    .modal :is(.sub-format-ext, .sub-format-desc, .sub-format-compat) { font-size: var(--dialog-caption-size); line-height: 18px; color: var(--dialog-muted); font-weight: 400; }
    .modal :is(.format-details, .import-format-details) { border: 0; border-top: 1px solid var(--dialog-line); border-radius: 0; }
    .modal :is(.format-details, .import-format-details) summary { background: transparent; padding: 12px 0; color: var(--dialog-muted); font-size: var(--dialog-caption-size); }
    .modal :is(.format-details, .import-format-details) summary::before { content: '›'; font-size: 18px; }
    .modal :is(.format-details, .import-format-details)[open] summary::before { transform: rotate(90deg); }
    .modal :is(.format-help-content, .import-format-help) { padding: 12px 0; }
    .modal .import-textarea-smart { border-style: solid; min-height: 144px; padding: 12px; border-radius: 12px; }
    .modal .import-tips { background: transparent; padding: 0; justify-content: flex-start; }
    .modal .import-tip-divider { color: var(--dialog-stroke); }
    .modal :is(.file-info-badge, .import-preview-compact, .import-progress-panel) { background: var(--dialog-subtle); border: 1px solid var(--dialog-line); border-radius: 12px; padding: 12px; }
    .modal .timestamp-progress-track { width: 100%; height: 4px; background: var(--progress-bg); border-radius: 999px; overflow: hidden; }
    .modal .import-progress-fill { background: var(--progress-fill); border-radius: 999px; }
    .modal #progressBar { width: 100%; height: 100%; background: var(--progress-fill); transform-origin: left center; transition: none !important; }
    .modal .import-progress-percent { color: var(--dialog-brand-label); font-size: var(--dialog-caption-size); font-variant-numeric: tabular-nums; }
    .modal .preview-title { font-size: var(--dialog-body-size); font-weight: 600; }
    .modal .import-preview-list { max-height: 240px; }
    .modal :is(.backup-list-container, .backup-preview-content, .restore-preview) { background: transparent; box-shadow: none; border-radius: 10px; }
    .modal :is(.backup-list-header, .preview-header) {
      display: block;
      margin-bottom: 8px;
      padding: 0;
      background: transparent;
      border: 0;
      border-radius: 0;
      box-shadow: none;
      color: var(--dialog-text);
      font-size: var(--dialog-body-size);
      font-weight: 600;
      text-align: left;
    }
    .modal .backup-preview-content {
      padding: 0;
      border: 0;
      scrollbar-color: var(--dialog-stroke) var(--dialog-subtle);
    }
    .modal .backup-preview-content::-webkit-scrollbar-thumb { background: var(--dialog-stroke); }
    .modal .backup-preview-content::-webkit-scrollbar-thumb:hover { background: var(--dialog-muted); }
    .modal .backup-select {
      appearance: auto;
      background: var(--dialog-fill);
      border: 1px solid transparent;
      border-radius: 10px;
      min-height: 40px;
      padding: 8px 12px;
      font-size: var(--dialog-control-size);
    }
    .modal .backup-select option { font: inherit; }
    .modal .dialog-backup-formats { display: flex; flex-direction: column; gap: 0; }
    .modal .dialog-backup-format .dialog-icon { color: var(--dialog-brand-label); }
    .modal .dialog-backup-format strong { display: block; font-weight: 600; }
    .modal .dialog-backup-format small { font-size: var(--dialog-caption-size); color: var(--dialog-muted); }
    .modal .export-instructions { margin-bottom: 18px; font-size: var(--dialog-caption-size); }
    .modal .dialog-result-icon { display: flex; justify-content: center; margin-bottom: 12px; color: var(--dialog-brand-label); }
    .modal .dialog-result-actions { display: flex; justify-content: flex-end; }
    .modal .dialog-qr-state { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; min-height: 200px; padding: 16px; background: var(--dialog-subtle); border: 1px solid var(--dialog-line); border-radius: 14px; color: var(--dialog-muted); font-size: var(--dialog-body-size); text-align: center; overflow-wrap: anywhere; }
    .modal .dialog-qr-state p { font-size: var(--dialog-caption-size); }
    .modal .dialog-qr-error .dialog-icon, .modal .dialog-qr-error strong { color: var(--dialog-danger); }
    .modal .dialog-encrypted-import { padding: 12px 0; }
    .modal .dialog-encrypted-import > strong { display: block; margin-bottom: 8px; font-size: var(--dialog-body-size); }
    .modal .dialog-encrypted-import > p { margin-bottom: 12px; color: var(--dialog-muted); font-size: var(--dialog-caption-size); }
    .modal .dialog-decrypt-controls { display: flex; flex-wrap: wrap; gap: 8px; }
    .modal .dialog-decrypt-controls input { flex: 1 1 140px; min-width: 0; }
    .modal .dialog-decrypt-controls button { flex: 0 0 auto; }
    .modal .dialog-backup-summary { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 12px 16px; margin-bottom: 16px; }
    .modal .dialog-backup-summary dt { color: var(--dialog-muted); font-size: var(--dialog-caption-size); }
    .modal .dialog-backup-summary dd { margin: 4px 0 0; font-size: var(--dialog-body-size); overflow-wrap: anywhere; }
    .modal .backup-table { border: 1px solid var(--dialog-line); border-radius: 12px; box-shadow: none; overflow: hidden; }
    .modal .backup-table thead, .modal .backup-table th { background: var(--dialog-subtle); color: var(--dialog-text); }
    .modal .backup-table th { border-bottom: 1px solid var(--dialog-line); font-size: var(--dialog-caption-size); text-transform: none; letter-spacing: 0; }
    .modal .backup-table tbody tr:hover { box-shadow: none; }
    .modal#qrScanModal .modal-content { max-height: calc(100dvh - 48px); }
    .modal#qrScanModal .scanner-bottom-actions { background: var(--dialog-surface); }
    .modal .scanner-hint { font-size: var(--dialog-caption-size); color: var(--dialog-muted); }
    .modal .video-wrapper { max-width: 100%; height: auto !important; aspect-ratio: 1; border: 1px solid var(--dialog-line); border-radius: 14px; box-shadow: none; overflow: hidden; }
    .modal .scanner-frame { border: 2px solid #fff; border-radius: 12px; box-shadow: none; }
    .modal .scanner-frame::before, .modal .scanner-frame::after, .modal .scanner-status::before, .modal .scanner-error::before, .modal .no-backups::before { content: none; }
    .modal .scanner-status { background: transparent; border: 0; border-radius: 0; box-shadow: none; font-size: var(--dialog-caption-size); padding: 8px 0; min-height: 0; margin-bottom: 12px; }
    .modal .scanner-error #errorMessage, .modal .scanner-description, .modal .continuous-scan-inline { font-size: var(--dialog-caption-size); }
    .modal .scanner-error { text-align: left; }
    .modal .btn-compact { font-size: var(--dialog-control-size) !important; padding: 6px 12px !important; }
    .modal .qr-code-container { max-width: 100%; padding: 16px; border-radius: 14px; box-shadow: none; }
    .modal .qr-code-container img { max-width: 100%; height: auto !important; }
    .modal .qr-display { max-width: 100%; }
    .modal #generatedQRCode { max-width: 100% !important; height: auto; }
    .modal .loading-backup, .modal .no-backups { font-size: var(--dialog-caption-size); font-style: normal; }
    .modal .loading-backup::before { content: ''; width: 18px; height: 18px; border: 2px solid var(--dialog-line); border-top-color: var(--dialog-brand); border-radius: 50%; }
    /* Liquid Glass Toasts (centered per layout contract) */
    .dialog-toast { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 100020; display: flex; align-items: center; gap: 10px; padding: 12px 18px; max-width: calc(100vw - 32px); border: 1px solid var(--dialog-line); border-radius: 16px; background: var(--dialog-glass-bg); -webkit-backdrop-filter: var(--dialog-glass-blur); backdrop-filter: var(--dialog-glass-blur); box-shadow: var(--dialog-shadow); }
    .dialog-spinner { width: 16px; height: 16px; flex-shrink: 0; border: 2px solid var(--dialog-line); border-top-color: var(--dialog-brand); border-radius: 50%; animation: spin 0.8s linear infinite; }
    .center-toast .toast-content { background: var(--dialog-glass-bg); -webkit-backdrop-filter: var(--dialog-glass-blur); backdrop-filter: var(--dialog-glass-blur); border: 1px solid var(--dialog-line); border-radius: 16px; box-shadow: var(--dialog-shadow); padding: 14px 22px; gap: 12px; text-align: left; }
    .center-toast .toast-icon { display: flex; color: var(--dialog-brand-label); margin: 0; }
    .center-toast .toast-message { color: var(--dialog-text); font-size: var(--dialog-body-size); font-weight: 500; }
    .modal .extension-description { margin: 0 0 8px; }
    .modal .extension-caption { margin: 0; color: var(--dialog-muted); font-size: var(--dialog-caption-size); line-height: 1.6; }
    .modal .extension-store-links { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin: 20px 0 24px; }
    .modal .extension-store-link { display: flex; align-items: center; justify-content: center; text-decoration: none; text-align: center; }
    .modal .extension-connection { padding-top: 20px; border-top: 1px solid var(--dialog-line); }
    .modal .extension-instance-label { display: block; margin-bottom: 8px; font-weight: 600; }
    .modal .extension-instance-controls { display: flex; gap: 8px; }
    .modal .extension-instance-controls input { flex: 1; min-width: 0; }
    .modal .extension-instance-controls .btn { flex: 0 0 auto; }
    .modal .extension-copy-status { min-height: 24px; padding-top: 4px; }
    .modal .extension-help-links { margin-top: 16px; font-size: var(--dialog-caption-size); }
    .modal .extension-help-links a { color: var(--dialog-brand-label); text-underline-offset: 3px; }
    .modal .extension-help-links a:hover { text-decoration: underline; }
    @media (max-width: 480px) {
      .modal .extension-store-links { grid-template-columns: minmax(0, 1fr); gap: 8px; }
    }
    @media (max-width: 400px) {
      .modal .extension-store-links { gap: 8px; }
      .modal .extension-instance-controls { flex-wrap: wrap; }
      .modal .extension-instance-controls input { flex-basis: 100%; }
    }
    /* Mobile Apple Bottom Sheets (non-confirm dialogs) */
    @media (max-width: 768px) {
      .modal { --dialog-title-size: 18px; }
      .modal:not(.confirm-dialog-modal) { align-items: flex-end; justify-content: center; padding: 0; }
      .modal.confirm-dialog-modal { align-items: center; justify-content: center; padding: 16px; }
      .modal:not(.confirm-dialog-modal) .modal-content {
        width: 100%;
        max-width: 100%;
        padding: 20px 20px max(20px, env(safe-area-inset-bottom));
        max-height: calc(100dvh - 24px);
        border-radius: 22px 22px 0 0;
        border-bottom: 0;
        transform: translateY(28px);
        transition: opacity 0.24s cubic-bezier(0.32, 0.72, 0, 1), transform 0.34s cubic-bezier(0.32, 0.72, 0, 1);
      }
      .modal:not(.confirm-dialog-modal) .modal-content::before {
        content: '';
        display: block;
        flex-shrink: 0;
        width: 36px;
        height: 5px;
        margin: -8px auto 12px;
        border-radius: 999px;
        background: var(--dialog-stroke);
        opacity: 0.75;
        pointer-events: none;
      }
      .modal:not(.confirm-dialog-modal) .modal-content.settings-modal-content::before {
        margin: 8px auto 0;
      }
      .modal.confirm-dialog-modal .modal-content {
        padding: 20px;
        max-height: calc(100dvh - 32px);
        border-radius: 18px;
        transform: scale(0.96);
      }
      .modal.show:not(.confirm-dialog-modal) .modal-content { transform: translateY(0); }
      .modal.show.confirm-dialog-modal .modal-content { transform: scale(1); }
      .modal.is-sheet-dragging .modal-content { transition: none !important; }
      .modal .close-btn { min-width: 44px; width: 44px; height: 44px; }
      .modal .modal-header h2 { font-size: 18px; }
      .modal .modal-header { touch-action: none; }
      .modal .btn { min-height: 44px; }
      .modal .backup-select { min-height: 44px; font-size: 16px; }
      .modal input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="file"]), .modal select, .modal textarea { font-size: 16px; min-height: 44px; }
      .modal :is(.form-actions, .modal-actions, .login-modal-actions, .confirm-dialog-actions) { margin: 20px -20px -20px; padding: 14px 20px max(14px, env(safe-area-inset-bottom)); border-radius: 0; }
      .modal:not(.confirm-dialog-modal) :is(.form-actions, .modal-actions, .login-modal-actions) { margin-bottom: calc(-1 * max(20px, env(safe-area-inset-bottom))); }
      .modal.confirm-dialog-modal .confirm-dialog-actions { border-radius: 0 0 18px 18px; }
      .modal:not(.confirm-dialog-modal):not(#qrScanModal) .modal-content > .modal-header { top: -20px; padding-top: 8px; padding-bottom: 8px; }
      .modal .modal-content.settings-modal-content { padding: 0; }
      .modal .settings-modal-content .modal-header { padding: 12px 20px 14px; top: 0 !important; }
      .modal .settings-tabs { width: auto; padding: 0 12px 12px; background: var(--dialog-surface); gap: 4px; border-right: 0; border-bottom: 1px solid var(--dialog-line); }
      .modal .settings-layout { flex-direction: column; }
      .modal .settings-tabs { display: flex; flex-shrink: 0; overflow-x: auto; }
      .modal .settings-tab { flex: 1 0 auto; width: auto; min-width: 0; min-height: 44px; padding: 8px 12px; justify-content: center; border: 0; margin: 0; font-size: var(--dialog-body-size); }
      .modal .settings-tab-text { display: inline; white-space: nowrap; }
      .modal .settings-content { padding: 12px 20px 20px; }
      .modal .settings-code-item-header { gap: 6px; padding: 4px 6px; }
      .modal .settings-code-toggle span { display: none; }
      .modal .settings-modal-actions { padding: 14px 20px max(14px, env(safe-area-inset-bottom)); }
      .modal .settings-tab-icon { display: none; }
      .modal .sync-card-header { gap: 8px; }
      .modal .sync-card-info { gap: 10px; }
      .modal .sync-card-desc { font-size: var(--dialog-caption-size); }
      .modal .confirm-dialog-actions .btn { width: auto; flex: 1; }
      .modal#qrScanModal .modal-content { max-height: calc(100dvh - 24px); }
      .modal .format-grid { grid-template-columns: repeat(2, minmax(0,1fr)); }
      .modal .format-card { padding: 10px; gap: 3px 8px; }
      .modal .format-card .format-icon { display: none; }
      .modal .format-card { grid-template-columns: minmax(0,1fr); }
      .modal .format-card :is(.format-name,.format-ext,.format-compat) { grid-column: 1; }
      .modal .export-sort-wrapper { margin-left: 0; }
    }
    @media (prefers-reduced-transparency: reduce) {
      .modal { -webkit-backdrop-filter: none; backdrop-filter: none; }
      .dialog-toast, .center-toast .toast-content {
        -webkit-backdrop-filter: none;
        backdrop-filter: none;
        background: var(--dialog-surface);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .modal, .modal *, .modal *::before, .modal *::after, .center-toast, .dialog-toast, .dialog-spinner { transition: none !important; animation: none !important; }
      .modal .modal-content, .modal.show .modal-content, .modal:not(.confirm-dialog-modal) .modal-content, .modal.confirm-dialog-modal .modal-content { transform: none !important; }
    }
  `;
}
