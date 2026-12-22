import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createContext, runInContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { getStyles } from '../../src/ui/styles/index.js';
import { getVariables } from '../../src/ui/styles/variables.js';
import { getDialogStyles } from '../../src/ui/styles/dialogs.js';
import { getWorkspaceStyles } from '../../src/ui/styles/workspace.js';
import { getStandaloneStyles } from '../../src/ui/standalone.js';
import { getSetupStyles } from '../../src/ui/styles/setup.js';
import { getFluidMotionCode } from '../../src/ui/scripts/fluidMotion.js';

function relativeLuminance(hex) {
	const channels = hex.match(/[0-9a-f]{2}/gi).map((value) => Number.parseInt(value, 16) / 255);
	const linear = channels.map((value) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
	return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(fg, bg) {
	const [hi, lo] = [relativeLuminance(fg), relativeLuminance(bg)].sort((a, b) => b - a);
	return (hi + 0.05) / (lo + 0.05);
}

describe('Apple Design System contracts', () => {
	it('meets WCAG AA (>= 4.5:1) contrast for all core Apple light and dark text/background pairs', () => {
		const pairs = [
			['light primary text on grouped bg', '#000000', '#f2f2f7'],
			['light secondary text on grouped bg', '#48484f', '#f2f2f7'],
			['light secondary text on card', '#48484f', '#ffffff'],
			['light accent button text', '#ffffff', '#0071ec'],
			['light accent text on card', '#0062ce', '#ffffff'],
			['light danger text on card', '#d70015', '#ffffff'],
			['light success text on card', '#1b7f37', '#ffffff'],
			['dark primary text on grouped bg', '#ffffff', '#000000'],
			['dark secondary text on grouped bg', '#aeaeb2', '#000000'],
			['dark secondary text on card', '#aeaeb2', '#1c1c1e'],
			['dark accent button text', '#ffffff', '#0974df'],
			['dark accent text on card', '#409cff', '#1c1c1e'],
			['dark danger text on card', '#ff6961', '#1c1c1e'],
			['dark success text on card', '#30d158', '#1c1c1e'],
		];
		for (const [label, fg, bg] of pairs) {
			expect(contrastRatio(fg, bg), label).toBeGreaterThanOrEqual(4.5);
		}
	});

	it('includes reduced-motion, reduced-transparency, and high-contrast media queries across Web and Extension', () => {
		const webCss = getStyles();
		for (const pattern of [/prefers-reduced-motion:\s*reduce/, /prefers-reduced-transparency:\s*reduce/, /prefers-contrast:\s*more/]) {
			expect(webCss).toMatch(pattern);
		}
		expect(getVariables()).toContain('--apple-glass-blur');
		expect(getWorkspaceStyles()).toContain('backdrop-filter');
		expect(getDialogStyles()).toContain('is-sheet-dragging');
		expect(getStandaloneStyles()).toContain('prefers-contrast: more');
		expect(getSetupStyles()).toContain('prefers-reduced-motion: reduce');

		const extTheme = readFileSync(resolve(process.cwd(), 'extension/src/shared/theme.css'), 'utf8');
		const extPopup = readFileSync(resolve(process.cwd(), 'extension/src/popup/popup.css'), 'utf8');
		expect(extTheme).toContain('prefers-contrast: more');
		expect(extTheme).toContain('prefers-reduced-transparency: reduce');
		expect(extPopup).toContain('backdrop-filter');
		expect(extPopup).toContain('prefers-reduced-transparency: reduce');
	});

	it('computes Apple exponential velocity projection and progressive rubber-banding', () => {
		const context = createContext({
			window: { matchMedia: () => ({ matches: false }), performance: { now: () => 0 } },
			document: { addEventListener: () => {} },
		});
		runInContext(getFluidMotionCode(), context);

		expect(context.appleProjectVelocity(0)).toBe(0);
		expect(context.appleProjectVelocity(1000, 0.99)).toBeCloseTo(99, 5);
		expect(context.appleProjectVelocity(-500, 0.998)).toBeLessThan(0);

		const small = context.appleRubberband(20, 200, 0.55);
		const large = context.appleRubberband(200, 200, 0.55);
		expect(small).toBeGreaterThan(0);
		expect(small).toBeLessThan(20);
		expect(large).toBeGreaterThan(small);
		expect(large).toBeLessThan(200);
		expect(context.appleRubberband(-20, 200, 0.55)).toBeCloseTo(-small, 5);
	});

	it('settles springs immediately when prefers-reduced-motion is enabled', () => {
		let last = null;
		let rested = false;
		const context = createContext({
			window: { matchMedia: () => ({ matches: true }), performance: { now: () => 0 } },
			document: { addEventListener: () => {} },
		});
		runInContext(getFluidMotionCode(), context);

		const spring = context.createAppleSpring({
			initial: 0,
			onUpdate: (v) => {
				last = v;
			},
			onRest: () => {
				rested = true;
			},
		});
		spring.to(120, { velocity: 400 });
		expect(last).toBe(120);
		expect(rested).toBe(true);
		expect(spring.isRunning).toBe(false);
	});

	it('keeps springs numerically stable under dropped 64ms frames without overshooting or diverging', () => {
		let now = 0;
		const queue = [];
		const values = [];
		let rested = false;
		const context = createContext({
			window: { matchMedia: () => ({ matches: false }), performance: { now: () => now } },
			document: { addEventListener: () => {} },
			requestAnimationFrame: (cb) => {
				queue.push(cb);
				return queue.length;
			},
			cancelAnimationFrame: () => {},
		});
		runInContext(getFluidMotionCode(), context);

		const spring = context.createAppleSpring({
			initial: 100,
			dampingRatio: 1.0,
			response: 0.32,
			onUpdate: (v) => values.push(v),
			onRest: () => {
				rested = true;
			},
		});
		spring.to(0, { velocity: 0 });
		for (let i = 0; i < 40 && queue.length > 0; i++) {
			now += 64;
			const cb = queue.shift();
			cb(now);
		}
		expect(rested).toBe(true);
		expect(values.at(-1)).toBe(0);
		for (const v of values) {
			expect(Number.isFinite(v)).toBe(true);
			expect(v).toBeGreaterThanOrEqual(-1);
			expect(v).toBeLessThanOrEqual(101);
		}
	});
});
