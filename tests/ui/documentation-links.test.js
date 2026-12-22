import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { SUPPORTED_LANGUAGES } from '../../src/shared/languages.js';
import { createAppPreviewMockSdk } from '../../src/ui/scripts/appThemePreview.js';
import { APP_LINKS, DOCUMENTATION_LINKS } from '../../src/ui/scripts/versionCheck.js';

const projectRoot = fileURLToPath(new URL('../../', import.meta.url));
const repository = 'https://github.com/mazongYY/2fa/blob/main/';
const README_LANGUAGES = [
	{ label: 'English', value: 'en', file: 'README.md' },
	{ label: '简体中文', value: 'zh-CN', file: 'docs/zh-CN/README.md' },
];

describe('documentation links', () => {
	it('open the wiki in Simplified Chinese and the root English README in every other language', () => {
		expect(Object.keys(DOCUMENTATION_LINKS)).toEqual([...SUPPORTED_LANGUAGES]);
		expect(DOCUMENTATION_LINKS['zh-CN']).toBe('https://github.com/mazongYY/2fa/wiki');
		// The page is rendered in Simplified Chinese before its scripts pick the language.
		expect(APP_LINKS.documentation).toBe(DOCUMENTATION_LINKS['zh-CN']);
		for (const language of SUPPORTED_LANGUAGES.filter((value) => value !== 'zh-CN')) {
			const link = DOCUMENTATION_LINKS[language];
			expect(link).toBe(`${repository}README.md`);
			expect(existsSync(join(projectRoot, 'README.md'))).toBe(true);
		}
	});

	it.each([...SUPPORTED_LANGUAGES, undefined])('keeps the theme preview in sync with the host for %s', (language) => {
		const preview = createAppPreviewMockSdk({ config: { language, appearance: { packageId: 'preview' } } });
		expect(preview.sdk.getSnapshot().host.about.links.documentation).toBe(DOCUMENTATION_LINKS[language ?? 'en']);
		preview.dispose();
	});

	it.each(README_LANGUAGES)('links the $value language switcher strictly to English and Simplified Chinese guides', ({ file }) => {
		const fullPath = join(projectRoot, file);
		const source = readFileSync(fullPath, 'utf8');
		const nav = source.match(/<!-- README_LANGUAGE_NAV_START -->([\s\S]*?)<!-- README_LANGUAGE_NAV_END -->/)[1];
		const links = [...nav.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
		expect(links).toHaveLength(README_LANGUAGES.length);
		for (const { label, file: targetFile } of README_LANGUAGES) {
			const link = links.find(([, name]) => name === label);
			expect(link, label).toBeDefined();
			expect(resolve(dirname(fullPath), link[2])).toBe(join(projectRoot, targetFile));
		}
	});

	it('keeps a route to the English guide for clients using the previous URL', () => {
		expect(readFileSync(join(projectRoot, 'docs/en/README.md'), 'utf8')).toContain('](../../README.md)');
	});
});
