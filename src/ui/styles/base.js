/**
 * Apple Design 基础样式模块 - 使用语义 CSS 变量与 Liquid Glass 浮层
 */
export function getBaseStyles() {
	return `    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: var(--apple-font-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'PingFang SC', system-ui, sans-serif);
      background: var(--bg-primary);
      min-height: 100vh;
      min-height: 100dvh;
      padding: 0;
      color: var(--text-primary);
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
    }

    .container {
      max-width: 440px;
      margin: 0 auto;
      background: transparent;
      padding: 0;
      min-height: 100vh;
    }

    .header {
      background: transparent;
      color: var(--text-primary);
      padding: 56px 20px 36px 20px;
      text-align: center;
      position: relative;
    }

    .header h1 {
      font-family: var(--apple-font-display, inherit);
      font-size: 28px;
      font-weight: 700;
      line-height: 1.15;
      margin-bottom: 8px;
      letter-spacing: -0.025em;
      font-optical-sizing: auto;
    }

    .header p {
      color: var(--text-secondary);
      font-size: 14px;
      font-weight: 400;
    }

    .content {
      padding: 24px 20px 24px 20px;
    }

    /* 搜索功能样式（Apple Filled Search Field） */
    .search-section {
      margin-bottom: 20px;
    }

    .search-container {
      max-width: 100%;
    }

    .search-input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
      background: var(--search-bg);
      border: 1px solid var(--search-border);
      border-radius: 12px;
      padding: 0;
      transition: background-color 0.18s var(--apple-ease-spring), border-color 0.18s var(--apple-ease-spring), box-shadow 0.18s var(--apple-ease-spring);
      box-shadow: none;
      overflow: hidden;
    }

    .search-input-wrapper:focus-within {
      background: var(--input-bg-focus);
      border-color: var(--search-border-focus);
      box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.22);
    }

    .search-icon {
      padding: 10px 12px;
      color: var(--search-icon);
      font-size: 16px;
      user-select: none;
      height: 44px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
    }

    .search-input {
      flex: 1;
      border: none;
      outline: none;
      padding: 10px 40px 10px 0;
      font-size: 15px;
      font-family: inherit;
      background: transparent;
      color: var(--input-text);
      height: 44px;
      box-sizing: border-box;
      letter-spacing: 0;
    }

    .search-input::placeholder {
      color: var(--input-placeholder);
      font-weight: 400;
    }

    .search-input::-webkit-search-cancel-button {
      display: none;
      -webkit-appearance: none;
    }

    .search-clear {
      position: absolute;
      right: 0;
      top: 0;
      background: none;
      border: none;
      padding: 10px 12px;
      color: var(--text-secondary);
      cursor: pointer;
      font-size: 16px;
      transition: color 0.15s ease, transform 90ms ease-out;
      user-select: none;
      height: 44px;
      width: 44px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1;
      border-radius: 10px;
    }

    .search-clear:hover {
      color: var(--text-primary);
    }

    .search-clear:active {
      transform: scale(0.92);
    }

    .search-stats {
      margin-top: 8px;
      padding: 0 4px;
      font-size: 12px;
      letter-spacing: 0.01em;
      color: var(--text-secondary);
      text-align: left;
    }

    .search-stats:empty {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    @media (min-width: 481px) and (max-width: 768px) {
      .search-action-row {
        gap: 10px;
      }

      .sort-select {
        min-width: 160px;
      }
    }

    /* 搜索框和操作按钮的水平布局 */
    .search-action-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .search-input-wrapper {
      flex: 1;
    }

    .sort-controls {
      flex-shrink: 0;
    }

    .sort-select {
      padding: 10px 12px;
      border: 1px solid var(--border-primary);
      border-radius: 12px;
      background: var(--input-bg-focus);
      color: var(--text-primary);
      font-size: 14px;
      cursor: pointer;
      outline: none;
      transition: border-color 0.18s var(--apple-ease-spring), box-shadow 0.18s var(--apple-ease-spring);
      min-width: 140px;
      height: 44px;
      box-sizing: border-box;
    }

    .sort-select:hover {
      border-color: var(--border-secondary);
    }

    .sort-select:focus {
      border-color: var(--border-focus);
      box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.22);
    }

    /* ========== 排序 Popover（Liquid Glass 锚定弹出） ========== */
    .sort-select-hidden {
      display: none !important;
    }

    .sort-dropdown {
      position: relative;
      display: inline-block;
    }

    .sort-trigger {
      list-style: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 0 14px;
      border: 1px solid var(--card-border);
      border-radius: 12px;
      background: var(--card-bg);
      color: var(--text-primary);
      font-size: 14px;
      font-weight: 500;
      height: 44px;
      box-sizing: border-box;
      transition: background-color 0.15s ease, border-color 0.15s ease, transform 90ms ease-out;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
    }

    .sort-trigger::-webkit-details-marker { display: none; }
    .sort-trigger::marker { content: ''; }

    .sort-trigger:hover {
      background: var(--bg-hover);
    }

    .sort-trigger:active {
      transform: scale(0.97);
    }

    .sort-dropdown[open] > .sort-trigger {
      border-color: var(--apple-accent);
      box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.2);
    }

    .sort-trigger svg {
      flex-shrink: 0;
    }

    .sort-menu {
      position: absolute;
      top: calc(100% + 6px);
      right: 0;
      min-width: 244px;
      background: var(--menu-bg, var(--card-bg));
      -webkit-backdrop-filter: var(--apple-glass-blur, blur(20px) saturate(180%));
      backdrop-filter: var(--apple-glass-blur, blur(20px) saturate(180%));
      border: 1px solid var(--menu-border, var(--border-primary));
      border-radius: 14px;
      box-shadow: var(--menu-shadow, 0 12px 32px rgba(0, 0, 0, 0.14));
      padding: 8px;
      z-index: 1002;
      display: flex;
      flex-direction: column;
      gap: 2px;
      transform-origin: top right;
      animation: apple-popover-in 0.22s var(--apple-ease-spring);
      /* JS narrows this to the actual space above or below the trigger. */
      max-height: calc(100vh - 12px);
      max-height: calc(100dvh - 12px);
      overflow-y: auto;
    }

    .sort-menu.opens-upward {
      top: auto;
      bottom: calc(100% + 6px);
      transform-origin: bottom right;
    }

    @keyframes apple-popover-in {
      from {
        opacity: 0;
        transform: scale(0.94) translateY(-4px);
      }
      to {
        opacity: 1;
        transform: scale(1) translateY(0);
      }
    }

    .sort-menu-section {
      min-width: 0;
    }

    .sort-menu-label {
      padding: 6px 8px 5px;
      color: var(--text-secondary);
      font-size: 11px;
      font-weight: 600;
      line-height: 1.25;
      letter-spacing: 0.02em;
    }

    /* Apple Segmented Control */
    .view-mode-segmented {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2px;
      padding: 2px;
      border: 0;
      border-radius: 9px;
      background: var(--bg-secondary);
    }

    .view-mode-option,
    .group-sort-option {
      position: relative;
      min-width: 0;
      min-height: 36px;
      padding: 6px 8px;
      border: 0;
      border-radius: 7px;
      background: transparent;
      color: var(--segmented-option-text, var(--text-secondary));
      font: inherit;
      font-size: 13px;
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
      transition: background-color 0.18s var(--apple-ease-spring), color 0.15s ease, transform 90ms ease-out, box-shadow 0.18s ease;
    }

    .view-mode-option:hover,
    .group-sort-option:hover {
      color: var(--text-primary);
    }

    .view-mode-option:active,
    .group-sort-option:active {
      transform: scale(0.97);
    }

    .view-mode-option.active,
    .group-sort-option.active {
      background: var(--card-bg);
      color: var(--text-primary);
      font-weight: 600;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 1px rgba(0, 0, 0, 0.05);
    }

    .view-mode-option:focus-visible,
    .group-sort-option:focus-visible,
    .sort-option:focus-visible {
      outline: 2px solid var(--border-focus);
      outline-offset: 1px;
    }

    .sort-menu-divider {
      height: 1px;
      margin: 6px 4px 4px;
      background: var(--apple-separator, var(--border-primary));
    }

    .sort-options {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .sort-option {
      padding: 9px 12px;
      text-align: left;
      background: transparent;
      border: none;
      font-size: 14px;
      color: var(--text-primary);
      cursor: pointer;
      border-radius: 8px;
      white-space: nowrap;
      transition: background-color 0.14s ease, transform 90ms ease-out;
      font-family: inherit;
    }

    .sort-option:hover {
      background: var(--apple-fill, var(--bg-hover));
    }

    .sort-option:active {
      transform: scale(0.98);
    }

    .sort-option.active {
      background: var(--apple-selected, var(--bg-hover));
      color: var(--apple-accent-text, var(--text-primary));
      font-weight: 600;
    }

    .sort-option.active::before {
      content: '✓';
      color: var(--apple-accent-text, var(--success));
      margin-right: 6px;
      font-weight: 700;
    }

    /* 手机端：隐藏 trigger 文字，保留 icon，确保 44x44 触控热区 */
    @media (max-width: 768px) {
      .sort-trigger-label {
        display: none;
      }
      .sort-trigger {
        padding: 0;
        width: 44px;
        min-width: 44px;
        height: 44px;
        justify-content: center;
      }

      .view-mode-option,
      .group-sort-option {
        min-height: 44px;
      }

      .sort-option {
        min-height: 44px;
        display: flex;
        align-items: center;
      }
    }

    /* 独立悬浮操作入口 - 兼容 iOS safe area */
    .action-menu-float {
      position: fixed;
      bottom: calc(24px + env(safe-area-inset-bottom, 0px));
      right: calc(24px + env(safe-area-inset-right, 0px));
      z-index: 1001;
    }

    /* 拖拽中：禁用过渡，1:1 跟手 */
    .action-menu-float.dragging,
    .action-menu-float.dragging .main-action-button {
      transition: none !important;
    }

    .main-action-button {
      background: var(--apple-accent-fill, #0071ec);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.2);
      width: 52px;
      height: 52px;
      border-radius: 50%;
      font-size: 20px;
      cursor: grab;
      transition: background-color 0.16s ease, box-shadow 0.2s var(--apple-ease-spring), transform 0.22s var(--apple-ease-spring);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: var(--action-btn-shadow);
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
      -webkit-user-select: none;
      -moz-user-select: none;
      -ms-user-select: none;
      user-select: none;
      outline: none;
      touch-action: none;
    }

    .action-menu-float.dragging .main-action-button {
      cursor: grabbing;
      transform: scale(1.04);
    }

    .main-action-button:hover {
      background: var(--apple-accent-fill-hover, #0062ce);
      box-shadow: 0 12px 28px rgba(0, 113, 236, 0.34), 0 4px 10px rgba(0, 0, 0, 0.12);
    }

    .main-action-button:active {
      transform: scale(0.93);
      transition: transform 90ms ease-out;
    }

    .main-action-button.active {
      background: var(--apple-accent-fill-hover, #0062ce);
    }

    /* Apple Liquid Glass 锚定操作子菜单 */
    .action-submenu {
      position: absolute;
      bottom: 66px;
      right: 0;
      background: var(--menu-bg);
      -webkit-backdrop-filter: var(--apple-glass-blur, blur(20px) saturate(180%));
      backdrop-filter: var(--apple-glass-blur, blur(20px) saturate(180%));
      border-radius: 16px;
      box-shadow: var(--menu-shadow);
      border: 1px solid var(--menu-border);
      opacity: 0;
      visibility: hidden;
      transform: scale(0.92) translateY(8px);
      transform-origin: bottom right;
      transition:
        opacity 0.2s var(--apple-ease-spring),
        visibility 0.2s var(--apple-ease-spring),
        transform 0.26s var(--apple-ease-spring);
      z-index: 1000;
      min-width: 196px;
      overflow: hidden;
      padding: 6px;
    }

    .action-submenu.show {
      opacity: 1;
      visibility: visible;
      transform: scale(1) translateY(0);
    }

    .submenu-item {
      display: flex;
      align-items: center;
      padding: 10px 12px;
      color: var(--text-primary);
      cursor: pointer;
      transition: background-color 0.14s ease, color 0.14s ease, transform 90ms ease-out;
      border-radius: 10px;
      border-bottom: 0;
      position: relative;
      background: transparent;
    }

    .submenu-item:active {
      transform: scale(0.97);
    }

    .action-submenu.show .submenu-item:hover {
      background: var(--menu-item-hover);
    }

    .item-icon {
      font-size: 16px;
      margin-right: 12px;
      width: 20px;
      text-align: center;
      opacity: 0.85;
    }

    .item-text {
      font-size: 14px;
      font-weight: 500;
      flex: 1;
    }

    /* 背景遮罩（克制变暗聚焦；高于吸顶搜索栏与离线横幅，低于悬浮操作菜单 1001） */
    .menu-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.22);
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.2s var(--apple-ease-spring), visibility 0.2s var(--apple-ease-spring);
      z-index: 1000;
    }

    .menu-overlay.show {
      opacity: 1;
      visibility: visible;
    }

    @media (max-width: 768px) {
      .search-action-row {
        flex-direction: row;
        gap: 8px;
        align-items: center;
      }

      .search-input-wrapper {
        flex: 1;
        min-width: 0;
      }

      .sort-controls {
        flex: 0 0 auto;
        width: auto;
      }

      .sort-menu {
        max-width: calc(100vw - 32px);
      }
    }

    @media (max-width: 480px) {
      .search-input-wrapper {
        border-radius: 12px;
      }

      .search-icon {
        padding: 9px 12px;
        font-size: 15px;
        height: 44px;
      }

      .search-input {
        padding: 9px 40px 9px 0;
        font-size: 16px;
        height: 44px;
      }

      .search-input::placeholder {
        font-size: 15px;
      }

      .search-clear {
        padding: 9px 10px;
        font-size: 15px;
        height: 44px;
      }

      .sort-select {
        padding: 9px 12px;
        font-size: 14px;
        height: 44px;
        border-radius: 12px;
      }

      .action-menu-float {
        bottom: calc(16px + env(safe-area-inset-bottom, 0px));
        right: calc(16px + env(safe-area-inset-right, 0px));
      }

      .main-action-button {
        width: 48px;
        height: 48px;
        font-size: 18px;
      }

      .action-submenu {
        min-width: 176px;
        bottom: 60px;
      }

      .submenu-item {
        padding: 10px 12px;
        min-height: 44px;
      }

      .item-text {
        font-size: 14px;
      }

      .item-icon {
        font-size: 15px;
        margin-right: 10px;
      }
    }

    @media (max-width: 360px) {
      .search-icon {
        padding: 8px 10px;
        font-size: 14px;
        height: 44px;
      }

      .search-input {
        padding: 8px 36px 8px 0;
        font-size: 16px;
        height: 44px;
      }

      .search-input::placeholder {
        font-size: 14px;
      }

      .search-clear {
        padding: 8px 8px;
        font-size: 14px;
        height: 44px;
      }

      .sort-select {
        padding: 8px 10px;
        font-size: 13px;
        height: 44px;
      }

      .action-menu-float {
        bottom: calc(12px + env(safe-area-inset-bottom, 0px));
        right: calc(12px + env(safe-area-inset-right, 0px));
      }

      .main-action-button {
        width: 44px;
        height: 44px;
        font-size: 17px;
      }

      .action-submenu {
        min-width: 160px;
        bottom: 54px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .sort-menu {
        animation: none;
      }
      .action-submenu,
      .menu-overlay,
      .main-action-button,
      .search-input-wrapper,
      .sort-trigger,
      .view-mode-option,
      .group-sort-option,
      .sort-option,
      .submenu-item {
        transition: opacity 0.15s ease !important;
        transform: none !important;
      }
    }

    @media (prefers-reduced-transparency: reduce) {
      .sort-menu,
      .action-submenu {
        -webkit-backdrop-filter: none;
        backdrop-filter: none;
        background: var(--apple-bg-elevated, var(--card-bg));
      }
    }
`;
}
