/**
 * Favicon 代理 API
 * 在 Worker 层代理 favicon 请求，支持多个上游源与站点 HTML 图标自动发现
 * 解决中国网络环境无法访问 Google Favicon API 及自定义域名缺少内置图标的问题
 */

import { createErrorResponse } from '../utils/response.js';
import { getLogger } from '../utils/logger.js';
import { checkRateLimit, createRateLimitResponse, getClientIdentifier, scopedRateLimitKey } from '../utils/rateLimit.js';

const MAX_FAVICON_BYTES = 512 * 1024;
const MAX_HTML_BYTES = 64 * 1024;
const MAX_HTML_REDIRECTS = 2;
const MAX_DISCOVERED_ICONS = 3;
const FAVICON_RATE_LIMIT = { maxAttempts: 120, windowSeconds: 60 };
const REQUEST_HEADERS = {
	'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
	Accept: 'image/avif,image/webp,image/apng,image/png,image/x-icon,image/*;q=0.8',
};

async function readBoundedBody(response, maxBytes) {
	const contentLength = Number(response.headers.get('content-length'));
	if (Number.isFinite(contentLength) && contentLength > maxBytes) {
		await response.body?.cancel?.().catch(() => {});
		return null;
	}
	if (!response.body || typeof response.body.getReader !== 'function') {
		const buf = await response.arrayBuffer();
		return buf.byteLength <= maxBytes ? buf : null;
	}
	const reader = response.body.getReader();
	const chunks = [];
	let total = 0;
	while (true) {
		const { done, value } = await reader.read();
		if (done) {
			break;
		}
		total += value.byteLength;
		if (total > maxBytes) {
			await reader.cancel().catch(() => {});
			return null;
		}
		chunks.push(value);
	}
	const merged = new Uint8Array(total);
	let offset = 0;
	for (const chunk of chunks) {
		merged.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return merged.buffer;
}

const ALLOWED_IMAGE_MIME_TYPES = new Set([
	'image/png',
	'image/x-icon',
	'image/vnd.microsoft.icon',
	'image/jpeg',
	'image/jpg',
	'image/gif',
	'image/webp',
	'image/avif',
	'image/bmp',
]);

const BLOCKED_TLD_SUFFIXES = ['.local', '.internal', '.localhost', '.localdomain', '.lan', '.home.arpa', '.invalid', '.arpa'];

function getSafeImageContentType(contentTypeHeader) {
	if (!contentTypeHeader || typeof contentTypeHeader !== 'string') {
		return null;
	}
	const mime = contentTypeHeader.split(';')[0].trim().toLowerCase();
	return ALLOWED_IMAGE_MIME_TYPES.has(mime) ? mime : null;
}

function isSafeExternalHttpUrl(rawUrl) {
	try {
		const parsed = new URL(rawUrl);
		if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
			return false;
		}
		if (parsed.username || parsed.password) {
			return false;
		}
		if (parsed.port && parsed.port !== '80' && parsed.port !== '443') {
			return false;
		}
		return isValidDomain(parsed.hostname);
	} catch {
		return false;
	}
}

function parseLinkAttributes(tag) {
	const attrs = {};
	const attrRegex = /([a-z][a-z0-9:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi;
	let match;
	while ((match = attrRegex.exec(tag)) !== null) {
		attrs[match[1].toLowerCase()] = (match[2] ?? match[3] ?? match[4] ?? '').trim();
	}
	return attrs;
}

const BASIC_HTML_ENTITIES = {
	'&amp;': '&',
	'&quot;': '"',
	'&#39;': "'",
};

function decodeBasicHtmlEntities(value) {
	return String(value || '').replace(/&(?:amp|quot|#39);/gi, (entity) => BASIC_HTML_ENTITIES[entity.toLowerCase()] || entity);
}

/**
 * 从站点 HTML 中提取安全的候选图标 URL（优先光栅图，排除 SVG 与非公网地址）
 * @param {string} html - HTML 文本
 * @param {string} baseUrl - 基准页面 URL
 * @returns {string[]} 按优先级排序的候选图标 URL
 */
export function extractIconUrlsFromHtml(html, baseUrl) {
	if (typeof html !== 'string' || !html || typeof baseUrl !== 'string') {
		return [];
	}
	const candidates = [];
	const seen = new Set();
	const linkRegex = /<link\b[^>]*>/gi;
	let match;
	while ((match = linkRegex.exec(html)) !== null) {
		const attrs = parseLinkAttributes(match[0]);
		const rel = (attrs.rel || '').toLowerCase();
		const href = decodeBasicHtmlEntities(attrs.href || '');
		const type = (attrs.type || '').toLowerCase();
		if (!href || !rel) {
			continue;
		}
		const relTokens = rel.split(/\s+/);
		const isApple = relTokens.includes('apple-touch-icon') || relTokens.includes('apple-touch-icon-precomposed');
		const isIcon = relTokens.includes('icon');
		if (!isApple && !isIcon) {
			continue;
		}
		if (type.includes('svg')) {
			continue;
		}
		let resolved;
		try {
			resolved = new URL(href, baseUrl).toString();
		} catch {
			continue;
		}
		if (!isSafeExternalHttpUrl(resolved) || seen.has(resolved)) {
			continue;
		}
		const pathname = new URL(resolved).pathname.toLowerCase();
		if (pathname.endsWith('.svg')) {
			continue;
		}
		seen.add(resolved);
		let priority = 3;
		if (isApple) {
			priority = 1;
		} else if (/\.(png|webp|avif|jpe?g|ico)$/.test(pathname)) {
			priority = 2;
		}
		candidates.push({ url: resolved, priority });
	}
	candidates.sort((a, b) => a.priority - b.priority);
	return candidates.slice(0, MAX_DISCOVERED_ICONS).map((item) => item.url);
}

function buildFaviconResponse(body, contentType, status, statusText, sourceName) {
	return new Response(body, {
		status,
		statusText,
		headers: {
			'Content-Type': contentType,
			'Cache-Control': 'public, max-age=86400',
			'Content-Security-Policy': "default-src 'none'; sandbox",
			'X-Content-Type-Options': 'nosniff',
			'X-Favicon-Source': sourceName,
			'Access-Control-Allow-Origin': '*',
		},
	});
}

async function fetchRasterFavicon(url, { timeout, allowRedirects, sourceName }) {
	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), timeout);
	try {
		const response = await fetch(url, {
			signal: controller.signal,
			redirect: allowRedirects ? 'follow' : 'error',
			headers: REQUEST_HEADERS,
		});
		const safeContentType = response.ok ? getSafeImageContentType(response.headers.get('content-type')) : null;
		if (safeContentType) {
			const faviconBody = await readBoundedBody(response, MAX_FAVICON_BYTES);
			if (faviconBody && faviconBody.byteLength > 0) {
				return { response: buildFaviconResponse(faviconBody, safeContentType, response.status, response.statusText, sourceName) };
			}
			return { error: new Error(`${sourceName} 返回的图标为空或超过大小限制`) };
		}
		await response.body?.cancel?.().catch(() => {});
		return { error: new Error(`${sourceName} 返回非成功状态: ${response.status}`) };
	} catch (fetchError) {
		if (fetchError?.name === 'AbortError') {
			return { error: new Error(`${sourceName} 请求超时`) };
		}
		return { error: fetchError };
	} finally {
		clearTimeout(timeoutId);
	}
}

async function fetchFromHtmlIconDiscovery(domain, logger) {
	let currentUrl = `https://${domain}/`;
	let html = '';
	let finalUrl = currentUrl;

	for (let hop = 0; hop <= MAX_HTML_REDIRECTS; hop++) {
		if (!isSafeExternalHttpUrl(currentUrl)) {
			return { error: new Error('Direct-HTML 重定向目标不安全') };
		}
		const controller = new AbortController();
		const timeoutId = setTimeout(() => controller.abort(), 3500);
		try {
			const response = await fetch(currentUrl, {
				signal: controller.signal,
				redirect: 'manual',
				headers: {
					'User-Agent': REQUEST_HEADERS['User-Agent'],
					Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.1',
				},
			});
			if (response.status >= 300 && response.status < 400) {
				const location = response.headers.get('location');
				await response.body?.cancel?.().catch(() => {});
				if (!location || hop === MAX_HTML_REDIRECTS) {
					return { error: new Error('Direct-HTML 重定向次数超限') };
				}
				const nextUrl = new URL(location, currentUrl).toString();
				if (!isSafeExternalHttpUrl(nextUrl)) {
					return { error: new Error('Direct-HTML 重定向目标被拦截') };
				}
				currentUrl = nextUrl;
				continue;
			}
			const contentType = (response.headers.get('content-type') || '').toLowerCase();
			if (!response.ok || (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml'))) {
				await response.body?.cancel?.().catch(() => {});
				return { error: new Error(`Direct-HTML 页面不可用: ${response.status}`) };
			}
			const buf = await readBoundedBody(response, MAX_HTML_BYTES);
			if (!buf) {
				return { error: new Error('Direct-HTML 页面体积超过限制') };
			}
			html = new TextDecoder('utf-8', { fatal: false }).decode(buf);
			finalUrl = currentUrl;
			break;
		} catch (fetchError) {
			if (fetchError?.name === 'AbortError') {
				return { error: new Error('Direct-HTML 请求超时') };
			}
			return { error: fetchError };
		} finally {
			clearTimeout(timeoutId);
		}
	}

	const candidates = extractIconUrlsFromHtml(html, finalUrl);
	if (candidates.length === 0) {
		return { error: new Error('Direct-HTML 未发现可用光栅图标') };
	}

	let lastError = null;
	for (const candidateUrl of candidates) {
		logger.debug('尝试 Direct-HTML 自动发现图标', { domain, url: candidateUrl });
		const result = await fetchRasterFavicon(candidateUrl, {
			timeout: 3000,
			allowRedirects: false,
			sourceName: 'Direct-HTML',
		});
		if (result.response) {
			return result;
		}
		lastError = result.error;
	}
	return { error: lastError || new Error('Direct-HTML 候选图标均不可用') };
}

/**
 * Favicon API 上游源配置（按优先级排序，失败自动降级）
 * 1. Google / 2. Yandex 保持原有顺序以兼容既有审计回归契约
 * 3. Direct-HTML 自动解析目标站点 HTML <link rel="icon" / "apple-touch-icon">
 * 4. DuckDuckGo 国际兜底
 * 5. Direct-Apple-Icon / 6. Direct-HTTPS / 7. Direct-HTTP 标准路径兜底
 */
const FAVICON_SOURCES = [
	{
		name: 'Google',
		url: (domain) => `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`,
		timeout: 5000,
		allowRedirects: true,
	},
	{
		name: 'Yandex',
		url: (domain) => `https://favicon.yandex.net/favicon/${encodeURIComponent(domain)}`,
		timeout: 5000,
		allowRedirects: true,
	},
	{
		name: 'Direct-HTML',
		type: 'html-discovery',
	},
	{
		name: 'DuckDuckGo',
		url: (domain) => `https://icons.duckduckgo.com/ip3/${encodeURIComponent(domain)}.ico`,
		timeout: 4000,
		allowRedirects: true,
	},
	{
		name: 'Direct-Apple-Icon',
		url: (domain) => `https://${domain}/apple-touch-icon.png`,
		timeout: 3000,
		allowRedirects: false,
	},
	{
		name: 'Direct-HTTPS',
		url: (domain) => `https://${domain}/favicon.ico`,
		timeout: 3000,
		allowRedirects: false,
	},
	{
		name: 'Direct-HTTP',
		url: (domain) => `http://${domain}/favicon.ico`,
		timeout: 3000,
		allowRedirects: false,
	},
];

/**
 * 处理 favicon 代理请求
 * @param {Request} request - HTTP 请求对象
 * @param {Object} env - 环境变量
 * @param {string} domain - 域名
 * @returns {Response} favicon 图片响应
 */
export async function handleFaviconProxy(request, env, domain) {
	const logger = getLogger(env);

	if (!domain || !isValidDomain(domain)) {
		return createErrorResponse('无效域名', '请提供有效的域名', 400, request);
	}

	if (env?.SECRETS_KV && request) {
		const clientIP = getClientIdentifier(request);
		const rateLimitInfo = await checkRateLimit(scopedRateLimitKey('favicon', clientIP), env, FAVICON_RATE_LIMIT);
		if (!rateLimitInfo.allowed) {
			return createRateLimitResponse(rateLimitInfo, request);
		}
	}

	let lastError = null;

	for (const source of FAVICON_SOURCES) {
		try {
			if (source.type === 'html-discovery') {
				const discovered = await fetchFromHtmlIconDiscovery(domain, logger);
				if (discovered.response) {
					logger.info(`成功从 ${source.name} 获取 favicon`, { domain });
					return discovered.response;
				}
				lastError = discovered.error;
				logger.warn(`${source.name} 获取失败`, { domain, error: lastError?.message });
				continue;
			}

			const faviconUrl = source.url(domain);
			logger.debug(`尝试从 ${source.name} 获取 favicon`, { domain, url: faviconUrl });
			const result = await fetchRasterFavicon(faviconUrl, {
				timeout: source.timeout,
				allowRedirects: source.allowRedirects,
				sourceName: source.name,
			});
			if (result.response) {
				logger.info(`成功从 ${source.name} 获取 favicon`, { domain });
				return result.response;
			}
			lastError = result.error;
			logger.warn(`${source.name} 获取失败`, { domain, error: lastError?.message });
		} catch (error) {
			lastError = error;
			logger.error(`${source.name} 处理失败`, { domain, error: error.message });
		}
	}

	logger.error('所有 favicon 源都失败', { domain, lastError: lastError?.message });

	const safeHeaderError =
		String(lastError?.message || '')
			.replace(/[^\x20-\x7E]+/g, ' ')
			.trim()
			.slice(0, 120) || 'All sources failed';

	return new Response('', {
		status: 404,
		statusText: 'Not Found',
		headers: {
			'Content-Type': 'text/plain',
			'Cache-Control': 'no-cache',
			'X-Favicon-Error': safeHeaderError,
		},
	});
}

/**
 * 验证域名格式
 * @param {string} domain - 域名
 * @returns {boolean} 是否有效
 */
function isValidDomain(domain) {
	if (typeof domain !== 'string' || domain.length === 0 || domain.length > 253) {
		return false;
	}

	const lower = domain.toLowerCase();

	if (lower.includes('..') || lower.includes('//') || lower.includes('@')) {
		return false;
	}
	if (BLOCKED_TLD_SUFFIXES.some((suffix) => lower.endsWith(suffix))) {
		return false;
	}

	// 必须至少包含两级标签，且顶级域为字母或 punycode（自动拒绝 localhost 与 IPv4/IPv6 字面量）
	const domainRegex = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/;
	return domainRegex.test(lower);
}
