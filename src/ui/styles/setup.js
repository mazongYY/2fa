/** Apple HIG presentation for the standalone first-time setup form. */
export function getSetupStyles() {
	return `
    :root {
      --setup-bg: #f2f2f7;
      --setup-surface: #ffffff;
      --setup-hover: #e5e5ea;
      --setup-fill: rgba(120, 120, 128, 0.12);
      --setup-text: #000000;
      --setup-muted: #48484f;
      --setup-line: rgba(60, 60, 67, 0.16);
      --setup-stroke: rgba(60, 60, 67, 0.22);
      --setup-brand: #0062ce;
      --setup-brand-fill: #0071ec;
      --setup-brand-fill-hover: #0062ce;
      --setup-focus: #007aff;
      --setup-danger: #d70015;
      --setup-danger-bg: #ffecee;
      --setup-warning: #9c4a00;
      --setup-success: #1b7f37;
      --setup-success-bg: #eaf7ee;
      --setup-shadow: 0 2px 12px rgba(0, 0, 0, 0.05), 0 0 0 0.5px rgba(60, 60, 67, 0.08);
      color-scheme: light;
    }
    [data-theme="dark"] {
      --setup-bg: #000000;
      --setup-surface: #1c1c1e;
      --setup-hover: #2c2c2e;
      --setup-fill: rgba(120, 120, 128, 0.24);
      --setup-text: #ffffff;
      --setup-muted: #aeaeb2;
      --setup-line: rgba(84, 84, 88, 0.56);
      --setup-stroke: rgba(84, 84, 88, 0.72);
      --setup-brand: #409cff;
      --setup-brand-fill: #0974df;
      --setup-brand-fill-hover: #1a84ee;
      --setup-focus: #0a84ff;
      --setup-danger: #ff6961;
      --setup-danger-bg: #3a1c1e;
      --setup-warning: #ff9f0a;
      --setup-success: #30d158;
      --setup-success-bg: #132f1c;
      --setup-shadow: 0 4px 18px rgba(0, 0, 0, 0.45);
      color-scheme: dark;
    }
    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --setup-bg: #000000;
        --setup-surface: #1c1c1e;
        --setup-hover: #2c2c2e;
        --setup-fill: rgba(120, 120, 128, 0.24);
        --setup-text: #ffffff;
        --setup-muted: #aeaeb2;
        --setup-line: rgba(84, 84, 88, 0.56);
        --setup-stroke: rgba(84, 84, 88, 0.72);
        --setup-brand: #409cff;
        --setup-brand-fill: #0974df;
        --setup-brand-fill-hover: #1a84ee;
        --setup-focus: #0a84ff;
        --setup-danger: #ff6961;
        --setup-danger-bg: #3a1c1e;
        --setup-warning: #ff9f0a;
        --setup-success: #30d158;
        --setup-success-bg: #132f1c;
        --setup-shadow: 0 4px 18px rgba(0, 0, 0, 0.45);
        color-scheme: dark;
      }
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      min-height: 100dvh;
      display: flex;
      padding: 24px;
      background: var(--setup-bg);
      color: var(--setup-text);
      font: 14px/20px -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'PingFang SC', 'Helvetica Neue', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .setup-container {
      width: 100%;
      max-width: 440px;
      margin: auto;
      padding: 28px;
      background: var(--setup-surface);
      border: 1px solid var(--setup-line);
      border-radius: 20px;
      box-shadow: var(--setup-shadow);
    }
    .setup-header { text-align: left; margin-bottom: 24px; }
    .setup-header-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
    .setup-icon { display: flex; color: var(--setup-brand); }
    .setup-icon .dialog-icon { width: 26px; height: 26px; }
    .setup-lang-select {
      background: var(--setup-fill);
      color: var(--setup-text);
      border: 1px solid transparent;
      border-radius: 10px;
      padding: 5px 10px;
      font-size: 12px;
      line-height: 16px;
      outline: none;
      cursor: pointer;
    }
    .setup-lang-select:hover { background: var(--setup-hover); }
    .setup-lang-select:focus { border-color: var(--setup-focus); box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.22); }
    .setup-title { font-size: 22px; font-weight: 700; line-height: 28px; letter-spacing: -0.02em; margin-bottom: 8px; }
    .setup-description { color: var(--setup-muted); }
    .security-notice, .insecure-warning, .error-message, .success-message {
      padding: 12px 14px;
      margin-bottom: 20px;
      border: 1px solid var(--setup-line);
      border-radius: 12px;
      font-size: 12px;
      line-height: 18px;
      overflow-wrap: anywhere;
    }
    .security-notice { background: var(--setup-bg); color: var(--setup-muted); }
    .security-notice strong, .insecure-warning strong { display: block; font-size: 14px; font-weight: 600; line-height: 20px; margin-bottom: 4px; }
    .security-notice strong { color: var(--setup-text); }
    .insecure-warning, .error-message { background: var(--setup-danger-bg); color: var(--setup-danger); border-color: rgba(215, 0, 21, 0.28); }
    .success-message { background: var(--setup-success-bg); color: var(--setup-success); border-color: rgba(27, 127, 55, 0.28); }
    .error-message, .success-message { display: none; font-size: 14px; line-height: 20px; }
    .form-group { margin-bottom: 20px; }
    .form-label { display: block; font-weight: 600; margin-bottom: 6px; }
    .password-input-wrapper { position: relative; }
    .form-input {
      width: 100%;
      min-width: 0;
      min-height: 42px;
      padding: 8px 48px 8px 12px;
      border: 1px solid transparent;
      border-radius: 10px;
      background: var(--setup-fill);
      color: var(--setup-text);
      font: inherit;
      transition: background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
    }
    .form-input::placeholder { color: var(--setup-muted); opacity: 1; }
    .form-input:focus { background: var(--setup-surface); border-color: var(--setup-focus); box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.22); outline: none; }
    .toggle-password {
      position: absolute;
      inset: 0 0 0 auto;
      display: grid;
      place-items: center;
      width: 42px;
      padding: 8px;
      border: 0;
      border-radius: 10px;
      background: transparent;
      color: var(--setup-muted);
      cursor: pointer;
    }
    .toggle-password:hover { color: var(--setup-text); }
    .password-requirements { margin-top: 8px; font-size: 12px; line-height: 18px; color: var(--setup-muted); }
    .password-requirements strong { font-weight: 600; }
    .password-requirements ul { padding-left: 18px; margin-top: 4px; }
    .password-requirements li { padding: 2px 0; }
    .password-strength { margin-top: 10px; height: 4px; background: var(--setup-fill); border-radius: 999px; overflow: hidden; }
    .password-strength-bar { height: 100%; width: 0; border-radius: 999px; transition: width 0.24s cubic-bezier(0.32, 0.72, 0, 1), background-color 0.2s ease; }
    .strength-weak { background: var(--setup-danger); width: 33%; }
    .strength-medium { background: var(--setup-warning); width: 66%; }
    .strength-strong { background: var(--setup-success); width: 100%; }
    .submit-button { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 42px; padding: 8px 18px; border: 0; border-radius: 12px; background: var(--setup-brand-fill); color: #ffffff; font: inherit; font-weight: 600; cursor: pointer; transition: background-color 0.14s ease, transform 90ms ease-out; }
    .submit-button:hover { background: var(--setup-brand-fill-hover); }
    .submit-button:active { transform: scale(0.97); }
    .submit-button:disabled { background: var(--setup-hover); color: var(--setup-muted); cursor: not-allowed; transform: none; }
    :is(button, input):focus-visible { outline: 3px solid var(--setup-focus); outline-offset: 2px; }
    .loading-spinner { width: 16px; height: 16px; border: 2px solid rgba(255, 255, 255, 0.35); border-top-color: currentColor; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (max-width: 600px) {
      body { padding: 16px; }
      .setup-container { padding: 22px; }
      .form-input { min-height: 44px; font-size: 16px; }
      .toggle-password { width: 44px; }
      .submit-button { min-height: 44px; }
    }
    @media (prefers-contrast: more) {
      :root:not([data-theme="dark"]) { --setup-muted: #2c2c2e; --setup-line: #8e8e93; }
      :root[data-theme="dark"] { --setup-muted: #e5e5ea; --setup-line: #8e8e93; }
    }
    @media (prefers-reduced-motion: reduce) {
      .password-strength-bar, .form-input, .submit-button { transition: none; transform: none !important; }
      .loading-spinner { animation: none; }
    }
  `;
}
