/** Apple HIG surfaces, Liquid Glass chrome, and controls for the main account workspace. */
export function getWorkspaceStyles() {
	return `
    .fluent-app {
      --workspace-bg: #f2f2f7;
      --workspace-surface: #ffffff;
      --workspace-hover: #e5e5ea;
      --workspace-selected: #e8f2ff;
      --workspace-brand: #0071ec;
      --workspace-brand-text: #ffffff;
      --workspace-brand-label: #0062ce;
      --workspace-text: #000000;
      --workspace-muted: #48484f;
      --workspace-line: rgba(60, 60, 67, 0.16);
      --workspace-stroke: rgba(60, 60, 67, 0.2);
      --workspace-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 0 0 0.5px rgba(60, 60, 67, 0.08);
      --workspace-menu-shadow: 0 12px 32px rgba(0, 0, 0, 0.14), 0 2px 6px rgba(0, 0, 0, 0.06);
      --workspace-glass-bg: rgba(242, 242, 247, 0.78);
      --workspace-glass-border: rgba(255, 255, 255, 0.6);
      --workspace-glass-blur: blur(20px) saturate(180%);
      --bg-primary: var(--workspace-bg);
      --bg-secondary: var(--workspace-bg);
      --bg-tertiary: var(--workspace-hover);
      --bg-hover: var(--workspace-hover);
      --text-primary: var(--workspace-text);
      --text-secondary: var(--workspace-muted);
      --text-tertiary: var(--workspace-muted);
      --text-link: var(--workspace-brand-label);
      --text-link-hover: #004ea5;
      --segmented-option-text: var(--workspace-muted);
      --border-primary: var(--workspace-line);
      --border-secondary: var(--workspace-stroke);
      --border-focus: #007aff;
      --radius-sm: 10px;
      --radius-md: 14px;
      --radius-lg: 18px;
      --card-bg: var(--workspace-surface);
      --card-border: rgba(60, 60, 67, 0.12);
      --card-hover-border: rgba(60, 60, 67, 0.22);
      --card-shadow: var(--workspace-shadow);
      --card-hover-shadow: 0 8px 24px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.04);
      --otp-text: var(--workspace-text);
      --otp-next-text: var(--workspace-muted);
      --otp-next-bg: rgba(120, 120, 128, 0.1);
      --otp-next-bg-hover: rgba(120, 120, 128, 0.18);
      --input-text: var(--workspace-text);
      --input-placeholder: var(--workspace-muted);
      --search-bg: rgba(120, 120, 128, 0.12);
      --search-border: transparent;
      --search-border-focus: #007aff;
      --search-icon: var(--workspace-muted);
      --menu-bg: rgba(255, 255, 255, 0.86);
      --menu-border: var(--workspace-line);
      --menu-item-hover: rgba(120, 120, 128, 0.12);
      --menu-shadow: var(--workspace-menu-shadow);
      --footer-bg: transparent;
      --footer-text: var(--workspace-muted);
      --footer-border: var(--workspace-line);
      --primary: var(--workspace-brand);
      --accent-color: var(--workspace-brand);
      --danger: #d70015;
      --danger-light: #ffecee;
      font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'PingFang SC', 'Helvetica Neue', system-ui, sans-serif;
      font-size: 14px;
      background: var(--workspace-bg);
      color: var(--workspace-text);
      color-scheme: light;
      padding: 0;
    }
    [data-theme="dark"] .fluent-app {
      --workspace-bg: #000000;
      --workspace-surface: #1c1c1e;
      --workspace-hover: #2c2c2e;
      --workspace-selected: #132c47;
      --workspace-brand: #0974df;
      --workspace-brand-text: #ffffff;
      --workspace-brand-label: #409cff;
      --workspace-text: #ffffff;
      --workspace-muted: #aeaeb2;
      --workspace-line: rgba(84, 84, 88, 0.56);
      --workspace-stroke: rgba(84, 84, 88, 0.72);
      --workspace-shadow: 0 1px 2px rgba(0, 0, 0, 0.36);
      --workspace-menu-shadow: 0 14px 36px rgba(0, 0, 0, 0.58), 0 2px 6px rgba(0, 0, 0, 0.36);
      --workspace-glass-bg: rgba(0, 0, 0, 0.74);
      --workspace-glass-border: rgba(255, 255, 255, 0.12);
      --card-border: rgba(255, 255, 255, 0.1);
      --card-hover-border: rgba(255, 255, 255, 0.2);
      --card-hover-shadow: 0 10px 26px rgba(0, 0, 0, 0.5);
      --otp-next-bg: rgba(120, 120, 128, 0.22);
      --otp-next-bg-hover: rgba(120, 120, 128, 0.34);
      --search-bg: rgba(120, 120, 128, 0.24);
      --search-border: rgba(255, 255, 255, 0.08);
      --menu-bg: rgba(44, 44, 46, 0.88);
      --menu-item-hover: rgba(120, 120, 128, 0.26);
      --border-focus: #0a84ff;
      --danger: #ff6961;
      --danger-light: #3a1c1e;
      background: var(--workspace-bg);
      color-scheme: dark;
    }
    .fluent-app > .container, .fluent-app > :where(#officialThemeRoot) > .container { max-width: 1400px; }
    .fluent-app .content { padding: 24px 24px 48px; text-align: left; }
    /* Sticky Liquid Glass toolbar: accounts scroll beneath translucent chrome with a soft edge. */
    .fluent-app .search-section {
      position: sticky;
      top: 0;
      z-index: 20;
      margin: -12px 0 12px;
      padding: 12px 0;
      background: var(--workspace-glass-bg) var(--2fa-background-image, none) center / cover fixed;
      -webkit-backdrop-filter: var(--workspace-glass-blur);
      backdrop-filter: var(--workspace-glass-blur);
      border-bottom: 1px solid transparent;
    }
    .fluent-app .search-action-row { gap: 12px; }
    .fluent-app .search-input-wrapper {
      background: var(--search-bg);
      border: 1px solid var(--search-border);
      border-radius: 12px;
      box-shadow: none;
    }
    .fluent-app .search-input-wrapper:focus-within {
      background: var(--workspace-surface);
      border-color: var(--border-focus);
      box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.2);
    }
    .fluent-app .search-input, .fluent-app .search-icon, .fluent-app .search-clear { height: 42px; }
    .fluent-app .search-input { font: inherit; font-size: 15px; padding: 8px 42px 8px 0; min-width: 0; }
    .fluent-app .search-icon { padding: 10px 12px; }
    .fluent-app .search-clear { padding: 8px 10px; width: 42px; }
    .fluent-app .search-clear:hover { color: var(--workspace-text); }
    .fluent-app .search-icon svg, .fluent-app .search-clear svg, .fluent-app .submenu-item svg { width: 20px; height: 20px; }
    .fluent-app .sort-trigger {
      height: 44px;
      font: inherit;
      font-weight: 500;
      border: 1px solid var(--card-border);
      border-radius: 12px;
      background: var(--workspace-surface);
      color: var(--workspace-text);
      box-shadow: var(--workspace-shadow);
    }
    .fluent-app .sort-trigger:hover { background: var(--workspace-hover); }
    .fluent-app .sort-trigger:active { transform: scale(0.97); transition: transform 90ms ease-out; }
    .fluent-app .sort-dropdown[open] > .sort-trigger { border-color: var(--border-focus); box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.2); }
    .fluent-app :is(.sort-menu, .card-menu-dropdown, .action-submenu) {
      border: 1px solid var(--menu-border);
      border-radius: 14px;
      background: var(--menu-bg);
      box-shadow: var(--workspace-menu-shadow);
      -webkit-backdrop-filter: var(--workspace-glass-blur);
      backdrop-filter: var(--workspace-glass-blur);
    }
    .fluent-app .sort-menu-label { font-size: 11px; font-weight: 600; line-height: 16px; letter-spacing: 0.02em; padding: 6px 8px 4px; color: var(--workspace-muted); }
    .fluent-app .view-mode-segmented { border-radius: 9px; background: var(--workspace-bg); border: 0; }
    .fluent-app :is(.view-mode-option, .group-sort-option) { font-size: 13px; font-weight: 500; border-radius: 7px; }
    .fluent-app :is(.view-mode-option.active, .group-sort-option.active) {
      color: var(--workspace-text);
      background: var(--workspace-surface);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 1px rgba(0, 0, 0, 0.05);
      font-weight: 600;
    }
    .fluent-app .sort-option.active { color: var(--workspace-brand-label); background: var(--workspace-selected); box-shadow: none; }
    .fluent-app .sort-option.active::before { color: var(--workspace-brand-label); }
    .fluent-app :is(.sort-option, .menu-item) { font: inherit; border-radius: 8px; }
    .fluent-app .service-group-title { font-size: 13px; font-weight: 600; letter-spacing: -0.01em; color: var(--workspace-muted); }
    .fluent-app .service-group-count { font-size: 12px; font-variant-numeric: tabular-nums; color: var(--workspace-muted); }
    .fluent-app .service-group-header { margin-bottom: 12px; gap: 8px; padding: 0 2px; }
    .fluent-app .service-group + .service-group { margin-top: 28px; }
    .fluent-app .secrets-list, .fluent-app .service-group-grid { grid-template-columns: repeat(auto-fill,minmax(280px,1fr)); gap: 16px; }
    .fluent-app .secret-card {
      --card-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 0 0 0.5px rgba(60, 60, 67, 0.08);
      --card-hover-shadow: 0 8px 24px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.04);
      display: flex;
      flex-direction: column;
      padding: 20px;
      min-width: 0;
      border: 1px solid var(--card-border);
      border-radius: var(--radius-lg);
      background: var(--card-bg);
      box-shadow: var(--card-shadow);
      -webkit-tap-highlight-color: transparent;
      transition: border-color 0.16s ease, box-shadow 0.22s var(--apple-ease-spring), transform 0.14s ease-out, background-color 0.14s ease;
    }
    [data-theme="dark"] .fluent-app .secret-card { --card-shadow: 0 1px 2px rgba(0, 0, 0, 0.36); }
    .fluent-app .secret-card, .fluent-app .service-group-header { color: var(--workspace-text); }
    .fluent-app .secret-card:hover { border-color: var(--card-hover-border); box-shadow: var(--card-hover-shadow); }
    .fluent-app .secret-card:active {
      background: var(--workspace-selected);
      transform: scale(0.985);
      transition: transform 90ms ease-out, background-color 90ms ease-out;
    }
    .fluent-app .secret-card button { -webkit-tap-highlight-color: transparent; }
    :root:not([data-card-input="pointer"]) .fluent-app .secret-card:has(:focus-visible) { outline: 3px solid var(--border-focus); outline-offset: 2px; }
    :root[data-card-input="pointer"] .fluent-app .secret-card :focus-visible { outline: none; }
    /* Reserve three text lines, including the optional HOTP counter, across every grid row and group. */
    .fluent-app .card-header { height: 60px; flex-shrink: 0; margin-bottom: 0; gap: 12px; }
    .fluent-app .secret-info { align-items: center; gap: 12px; }
    .fluent-app .service-icon {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      background: var(--workspace-bg);
      border: 1px solid var(--workspace-line);
      font-size: 15px;
      font-weight: 600;
    }
    .fluent-app .secret-text h3 { display: flex; align-items: baseline; gap: 6px; font-size: 15px; font-weight: 600; letter-spacing: -0.015em; line-height: 20px; margin-bottom: 2px; }
    .fluent-app .secret-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .fluent-app .secret-type { flex-shrink: 0; font-size: 11px; letter-spacing: 0.02em; color: var(--workspace-muted); font-weight: 600; }
    .fluent-app .secret-text p { font-size: 13px; line-height: 18px; color: var(--workspace-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .fluent-app .card-menu { padding: 0; margin: -4px -6px 0 0; min-width: 34px; min-height: 34px; display: block; }
    .fluent-app .card-menu:hover { background: transparent; }
    .fluent-app .card-menu-trigger { display: grid; place-items: center; width: 34px; height: 34px; padding: 0; border: 0; border-radius: 10px; background: transparent; color: var(--workspace-muted); cursor: pointer; transition: background-color 0.14s ease, color 0.14s ease, transform 90ms ease-out; }
    .fluent-app .card-menu-trigger:hover { background: var(--workspace-hover); color: var(--workspace-text); }
    .fluent-app .card-menu-trigger:active { transform: scale(0.92); }
    .fluent-app .menu-dots { color: inherit; font: 22px/1 -apple-system, BlinkMacSystemFont, sans-serif; }
    .fluent-app .card-menu-dropdown { top: 0; right: 0; min-width: 148px; padding: 6px; transform-origin: top right; }
    .fluent-app .card-menu-dropdown .menu-item { display: block; width: 100%; min-height: 36px; padding: 8px 12px; border: 0; background: transparent; text-align: left; transition: background-color 0.12s ease, transform 90ms ease-out; }
    .fluent-app .card-menu-dropdown .menu-item:hover { background: var(--menu-item-hover); }
    .fluent-app .card-menu-dropdown .menu-item:active { transform: scale(0.97); }
    .fluent-app .otp-preview { margin-top: auto; padding: 6px 0 12px; }
    .fluent-app .otp-main { gap: 12px; }
    .fluent-app .otp-code {
      font-family: var(--2fa-code-font, 'SF Pro Rounded', 'SF Mono', ui-monospace, -apple-system, BlinkMacSystemFont, sans-serif);
      font-size: 32px;
      font-variant-numeric: tabular-nums;
      font-weight: 600;
      line-height: 40px;
      letter-spacing: 0.04em;
      margin: 0;
      padding: 0;
      border-radius: 8px;
      white-space: nowrap;
      transition: color 0.15s ease, transform 90ms ease-out;
    }
    .fluent-app .otp-code:hover { color: var(--workspace-brand-label); }
    .fluent-app .otp-code:active { transform: scale(0.97); }
    .fluent-app .otp-next-container {
      min-width: 68px;
      padding: 5px 10px;
      border: 0;
      border-radius: 999px;
      font-family: inherit;
      background: var(--otp-next-bg);
      color: var(--workspace-muted);
      transition: background-color 0.14s ease, transform 90ms ease-out;
    }
    .fluent-app .otp-next-container:hover { background: var(--otp-next-bg-hover); }
    .fluent-app .otp-next-container:active { transform: scale(0.95); }
    .fluent-app .otp-next-label { display: none; }
    .fluent-app .otp-next-code {
      font-family: var(--2fa-code-font, 'SF Pro Rounded', 'SF Mono', ui-monospace, -apple-system, BlinkMacSystemFont, sans-serif);
      font-size: 13px;
      font-variant-numeric: tabular-nums;
      font-weight: 600;
      line-height: 18px;
      letter-spacing: 0.03em;
    }
    .fluent-app .progress-top { left: var(--radius-lg); right: var(--radius-lg); top: -1px; border-radius: 0; }
    .fluent-app .progress-top-fill { background: var(--progress-fill); }
    .fluent-app .main-action-button {
      --action-btn-shadow: 0 10px 26px rgba(0, 113, 236, 0.3), 0 2px 6px rgba(0, 0, 0, 0.12);
      background: var(--workspace-brand);
      border: 1px solid rgba(255, 255, 255, 0.22);
      border-radius: 50%;
      color: var(--workspace-brand-text);
      box-shadow: var(--action-btn-shadow);
      transition: background-color 0.15s ease, box-shadow 0.2s var(--apple-ease-spring), transform 0.22s var(--apple-ease-spring);
    }
    .fluent-app .main-action-button:hover { background: var(--workspace-brand); filter: brightness(0.94); box-shadow: 0 12px 28px rgba(0, 113, 236, 0.36), 0 3px 8px rgba(0, 0, 0, 0.14); transform: none; }
    .fluent-app .main-action-button:active { transform: scale(0.93); transition: transform 90ms ease-out; }
    .fluent-app .main-action-button.active, .fluent-app .main-action-button.active:hover { transform: none; background: var(--workspace-brand); filter: brightness(0.92); }
    .fluent-app .main-action-button .dialog-icon { width: 24px; height: 24px; transition: transform 0.24s var(--apple-ease-spring); }
    .fluent-app .main-action-button.active .dialog-icon { transform: rotate(45deg); }
    .fluent-app .action-submenu { padding: 6px; }
    .fluent-app .submenu-item { width: 100%; padding: 10px 12px; min-height: 40px; gap: 12px; border: 0; border-radius: 10px; font: inherit; text-align: left; background: transparent; }
    .fluent-app .submenu-item:hover { background: var(--menu-item-hover); }
    .fluent-app .submenu-item .item-icon { display: flex; align-items: center; justify-content: center; color: var(--workspace-muted); margin: 0; width: 20px; }
    .fluent-app .submenu-item .item-text { color: var(--workspace-text); }
    .fluent-app .empty-state { color: var(--workspace-muted); padding: 72px 24px; }
    .fluent-app .empty-state .icon { margin-bottom: 16px; color: var(--workspace-brand-label); line-height: 1; }
    .fluent-app .empty-state .icon svg { width: 40px; height: 40px; }
    .fluent-app .empty-state h3 { font-size: 22px; font-weight: 700; letter-spacing: -0.02em; color: var(--workspace-text); margin-bottom: 8px; }
    .fluent-app .empty-state p { font-size: 15px; line-height: 22px; }
    .fluent-app .workspace-action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 40px;
      padding: 8px 20px;
      margin-top: 20px;
      border: 0;
      border-radius: 12px;
      background: var(--workspace-brand);
      color: var(--workspace-brand-text);
      font: 600 15px/20px -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'PingFang SC', sans-serif;
      cursor: pointer;
      transition: filter 0.14s ease, transform 90ms ease-out;
    }
    .fluent-app .workspace-action:hover { background: var(--workspace-brand); filter: brightness(0.92); }
    .fluent-app .workspace-action:active { transform: scale(0.97); }
    .fluent-app .page-footer { background: transparent; font-size: 12px; padding-bottom: 32px; border-top: 1px solid var(--workspace-line); }
    .fluent-app .footer-link, .fluent-app .footer-info { color: var(--workspace-muted); }
    .fluent-app .footer-link:hover { color: var(--workspace-brand-label); }
    .fluent-app :is(.search-clear,.sort-trigger,.card-menu-trigger,.menu-item,.submenu-item,.main-action-button,.otp-code,.otp-next-container,.workspace-action):focus-visible { outline: 3px solid var(--border-focus); outline-offset: 2px; }
    @media (max-width: 768px) {
      .fluent-app .content { padding: 16px 16px 40px; }
      .fluent-app .search-section { margin-bottom: 8px; }
      .fluent-app .search-input { font-size: 16px; }
      .fluent-app .search-input, .fluent-app .search-icon, .fluent-app .search-clear { height: 44px; }
      .fluent-app .search-clear { width: 44px; }
      .fluent-app .sort-trigger { height: 44px; width: 44px; }
      .fluent-app .secrets-list, .fluent-app .service-group-grid { grid-template-columns: repeat(auto-fill,minmax(260px,1fr)); gap: 12px; }
      .fluent-app .secret-card { padding: 16px; }
      .fluent-app .card-menu, .fluent-app .card-menu-trigger { min-width: 44px; min-height: 44px; width: 44px; height: 44px; }
      .fluent-app .otp-code { font-size: 30px; letter-spacing: 0.03em; line-height: 40px; }
      .fluent-app .otp-next-container { padding: 6px 10px; min-width: 68px; min-height: 32px; }
      .fluent-app .otp-preview { padding: 4px 0 10px; }
      .fluent-app .menu-item, .fluent-app .submenu-item, .fluent-app .workspace-action { min-height: 44px; }
    }
    @media (max-width: 360px) {
      .fluent-app .content { padding: 12px 12px 32px; }
      .fluent-app .secrets-list, .fluent-app .service-group-grid { grid-template-columns: minmax(0,1fr); }
      .fluent-app .secret-card { padding: 14px; }
      .fluent-app .otp-code { font-size: 28px; letter-spacing: 0.02em; }
    }
    @media (prefers-reduced-transparency: reduce) {
      .fluent-app .search-section,
      .fluent-app :is(.sort-menu, .card-menu-dropdown, .action-submenu) {
        -webkit-backdrop-filter: none;
        backdrop-filter: none;
        background: var(--workspace-surface);
        border-bottom-color: var(--workspace-line);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .fluent-app .secret-card,
      .fluent-app .main-action-button,
      .fluent-app .main-action-button .dialog-icon,
      .fluent-app .sort-trigger,
      .fluent-app .otp-code,
      .fluent-app .otp-next-container,
      .fluent-app .workspace-action {
        transition: none;
        transform: none !important;
      }
    }
  `.replace(/\.fluent-app(?=\s+(?:[.#:]|\[|[a-zA-Z*>+~]))/g, ':where(.fluent-app)');
}
