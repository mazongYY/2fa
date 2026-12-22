/** Shared by progress indicators in the main UI and standalone pages. */
export const PROGRESS_HEIGHT = '2px';
export const PROGRESS_GRADIENT = 'linear-gradient(90deg, #007aff, #30d158)';

/** Card countdown styles shared by the main UI and the browser extension. */
export function getCardProgressStyles() {
	return `    .progress-top {
      height: var(--progress-height);
      background: transparent;
      border-radius: 0;
      overflow: hidden;
      position: absolute;
      top: -1px;
      left: var(--radius-lg);
      right: var(--radius-lg);
    }

    .progress-top-fill {
      height: 100%;
      background: var(--progress-fill);
      border-radius: 999px;
      transition: width 1s linear, background-color 0.4s ease;
      width: 0%;
    }`;
}
