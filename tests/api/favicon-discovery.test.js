import { afterEach, describe, expect, it, vi } from 'vitest';
import { extractIconUrlsFromHtml, handleFaviconProxy } from '../../src/api/favicon.js';

afterEach(() => {
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe('favicon HTML auto-discovery', () => {
	it('prioritizes apple-touch-icon and raster icons while blocking SVG and SSRF targets', () => {
		const html = `
			<head>
				<link rel="icon" type="image/svg+xml" href="/logo.svg">
				<link rel="icon" href="/favicon.svg">
				<link rel="icon" href="http://127.0.0.1/internal.png">
				<link rel="icon" href="http://169.254.169.254/latest/meta-data.png">
				<link rel="icon" href="https://nas.local/icon.png">
				<link rel="icon" href="javascript:alert(1)">
				<link rel="icon" href="data:image/png;base64,AQID">
				<link rel="icon" href="/static/favicon-32x32.png">
				<link rel="apple-touch-icon" sizes="180x180" href="/apple-icon.png">
			</head>
		`;
		expect(extractIconUrlsFromHtml(html, 'https://custom-app.org/login')).toEqual([
			'https://custom-app.org/apple-icon.png',
			'https://custom-app.org/static/favicon-32x32.png',
		]);
	});

	it('discovers and returns a raster icon from site HTML when Google and Yandex fail', async () => {
		const pngBytes = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
		const fetchMock = vi.fn(async (url) => {
			const target = String(url);
			if (target.includes('google.com') || target.includes('yandex.net')) {
				return new Response('not found', { status: 404 });
			}
			if (target === 'https://my-panel.org/') {
				return new Response(
					'<!doctype html><html><head><link rel="apple-touch-icon" href="/assets/touch.png"></head><body></body></html>',
					{
						status: 200,
						headers: { 'Content-Type': 'text/html; charset=utf-8' },
					},
				);
			}
			if (target === 'https://my-panel.org/assets/touch.png') {
				return new Response(pngBytes, {
					status: 200,
					headers: { 'Content-Type': 'image/png' },
				});
			}
			return new Response('not found', { status: 404 });
		});
		vi.stubGlobal('fetch', fetchMock);

		const res = await handleFaviconProxy(new Request('https://app.example/api/favicon/my-panel.org'), {}, 'my-panel.org');
		expect(res.status).toBe(200);
		expect(res.headers.get('X-Favicon-Source')).toBe('Direct-HTML');
		expect(res.headers.get('Content-Type')).toBe('image/png');
		expect(res.headers.get('Content-Security-Policy')).toBe("default-src 'none'; sandbox");
		expect(res.headers.get('X-Content-Type-Options')).toBe('nosniff');
	});

	it('decodes basic HTML entities in link href only once without double-decoding', () => {
		const html = `
			<head>
				<link rel="icon" href="/icon.png?q=&amp;quot;1&amp;quot;">
				<link rel="icon" href="/icon2.png?q=&amp;#39;1&amp;#39;">
			</head>
		`;
		expect(extractIconUrlsFromHtml(html, 'https://custom-app.org/')).toEqual([
			'https://custom-app.org/icon.png?q=&quot;1&quot;',
			'https://custom-app.org/icon2.png?q=&#39;1&#39;',
		]);
	});

	it('blocks unsafe redirect targets during HTML discovery and falls back cleanly', async () => {
		const fetchMock = vi.fn(async (url) => {
			const target = String(url);
			if (target === 'https://redirect-ssrf.org/') {
				return new Response('', {
					status: 302,
					headers: { Location: 'http://127.0.0.1/admin' },
				});
			}
			return new Response('nope', { status: 404 });
		});
		vi.stubGlobal('fetch', fetchMock);

		const res = await handleFaviconProxy(new Request('https://app.example/api/favicon/redirect-ssrf.org'), {}, 'redirect-ssrf.org');
		expect(res.status).toBe(404);
		expect(fetchMock.mock.calls.some(([url]) => String(url).includes('127.0.0.1'))).toBe(false);
	});
});
