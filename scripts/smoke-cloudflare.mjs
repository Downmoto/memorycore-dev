import { visibleResources } from '../src/lib/content/resources.server.ts';
import { request } from '@playwright/test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:8797');
const worker = origin.hostname.endsWith('.workers.dev');
const live = origin.hostname === 'www.memorycore.dev';
assert(
	origin.hostname === '127.0.0.1' ||
		((worker || live) && origin.protocol === 'https:'),
	'Expected local Wrangler, a workers.dev URL or production www'
);

async function check(path, status = 200) {
	const response = await fetch(new URL(path, origin), {
		redirect: 'manual',
		signal: AbortSignal.timeout(15000)
	});
	assert.equal(response.status, status, path);
	return response;
}

const redirects = await readFile(
	new URL('../static/_redirects', import.meta.url),
	'utf8'
);
for (const line of redirects.trim().split('\n')) {
	const [path, target, code] = line.split(/\s+/);
	const query = '?source=cutover';
	const response = await check(path + query, Number(code));
	assert.equal(
		new URL(response.headers.get('location'), origin).href,
		new URL(target + query, origin).href,
		path
	);
}
const canonical = 'https://www.memorycore.dev';
const sitemap = await (await check('/sitemap.xml')).text();
const robots = await (await check('/robots.txt')).text();
assert(robots.includes('Sitemap: ' + canonical + '/sitemap.xml'));
const previews = visibleResources
	.filter((r) => r.publicationState === 'preview')
	.map((r) => r.metadata.canonicalPath);
const paths = [
	'/',
	'/tools',
	'/tools/dithertool',
	'/tools/aetheltool',
	'/libraries',
	'/libraries/ditherlib',
	'/libraries/aethellib',
	'/resources',
	'/about',
	'/community',
	'/privacy',
	...visibleResources.map((r) => r.metadata.canonicalPath)
];
function checkPrivacy(html, path) {
	assert.doesNotMatch(
		html,
		/cloudflareinsights\.com|data-cf-beacon|\/cdn-cgi\/rum/i,
		path
	);
}
const images = new Set();
for (const path of paths) {
	const response = await check(path);
	const html = await response.text();
	checkPrivacy(html, path);
	assert(
		html.includes('rel="canonical" href="' + canonical + path + '"'),
		path
	);
	assert.match(
		response.headers.get('cache-control') ?? '',
		/no-transform/,
		path
	);
	assert.equal(response.headers.get('x-frame-options'), 'DENY', path);
	assert.equal(response.headers.get('x-content-type-options'), 'nosniff', path);
	assert.equal(
		/noindex/i.test(response.headers.get('x-robots-tag') ?? ''),
		worker,
		path
	);
	const indexable = !['/privacy', '/resources', ...previews].includes(path);
	assert.equal(
		sitemap.includes('<loc>' + canonical + path + '</loc>'),
		indexable,
		path
	);
	assert(
		html.includes(
			'name="robots" content="' +
				(indexable ? 'index' : 'noindex') +
				', follow"'
		),
		path
	);
	for (const [, src] of html.matchAll(/src="(\/images\/[^"]+)"/g))
		images.add(src);
	if (path === '/') {
		const asset = html.match(/"([^"]*\/_app\/immutable\/[^"]+\.js)"/)?.[1];
		assert(asset);
		const cache = (await check(asset)).headers.get('cache-control');
		assert.match(cache, /max-age=31536000/);
		assert.match(cache, /immutable/);
	}
}
// Workers can return a plain 404 to subresource requests. Check the HTML
// recovery page separately using the navigation header browsers send.
const navigation = await request.newContext({
	baseURL: origin.origin,
	extraHTTPHeaders: { 'Sec-Fetch-Mode': 'navigate', Accept: 'text/html' }
});
try {
	for (const path of ['/missing-cutover-page', '/tools/missing-cutover-page']) {
		await check(path, 404);
		const response = await navigation.get(path, {
			maxRedirects: 0,
			timeout: 15000
		});
		assert.equal(response.status(), 404, path);
		const html = await response.text();
		checkPrivacy(html, path);
		assert.match(html, /Page unavailable/);
		for (const [, src] of html.matchAll(/src="(\/images\/[^"]+)"/g))
			images.add(src);
	}
} finally {
	await navigation.dispose();
}
for (const path of images) {
	const response = await check(path);
	assert.match(response.headers.get('content-type'), /^image\//, path);
	if (path.startsWith('/images/error/')) {
		const bytes = (await response.arrayBuffer()).byteLength;
		assert(
			bytes <= 400_000,
			path + ' exceeds the 400 KB image budget at ' + bytes + ' bytes'
		);
	}
}
console.log(
	'Cloudflare smoke checks passed for',
	origin.origin,
	paths.length,
	'pages and',
	images.size,
	'images'
);
