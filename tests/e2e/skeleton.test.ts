import {
	resources,
	visibleResources
} from '../../src/lib/content/resources.server';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const routes = [
	'/',
	'/tools',
	'/tools/dithertool',
	'/tools/aetheltool',
	'/libraries',
	'/libraries/ditherlib',
	'/libraries/aethellib',
	'/resources',
	...visibleResources.map((resource) => resource.metadata.canonicalPath),
	'/community',
	'/about',
	'/privacy'
];

test('the resource archive exposes only visible records', async ({
	page,
	request
}) => {
	await page.goto('/resources');
	const links = await page
		.locator('main a')
		.evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href')));
	const sitemap = await (await request.get('/sitemap.xml')).text();
	for (const resource of resources) {
		const path = resource.metadata.canonicalPath;
		const visible =
			!resource.hidden &&
			['published', 'preview'].includes(resource.publicationState);
		expect(links.includes(path)).toBe(visible);
		expect((await request.get(path)).status()).toBe(visible ? 200 : 404);
		expect(
			sitemap.includes('<loc>https://www.memorycore.dev' + path + '</loc>')
		).toBe(visible && resource.metadata.indexing === 'index');
	}
	if (!visibleResources.length)
		await expect(
			page.getByRole('heading', { name: 'The archive is empty' })
		).toBeVisible();
});

for (const route of routes) {
	test(`${route} renders the route skeleton`, async ({ page }) => {
		const response = await page.goto(route);

		expect(response?.status()).toBe(200);
		await expect(page.locator('h1')).toHaveCount(1);
		await expect(page.locator('main')).toHaveCount(1);
		await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
		await expect(
			page.getByRole('navigation', { name: 'Primary' }).first()
		).toBeVisible();
		await expect(page.getByRole('contentinfo')).toBeVisible();

		const findings = await new AxeBuilder({ page }).analyze();
		expect(findings.violations).toEqual([]);
	});
}

test('published routes fit the narrowest supported viewport', async ({
	page
}) => {
	await page.setViewportSize({ width: 320, height: 700 });
	for (const route of routes) {
		await page.goto(route);
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth)
		).toBeLessThanOrEqual(320);
	}
});

test('no-JavaScript navigation exposes every primary destination', async ({
	browser
}) => {
	const context = await browser.newContext({
		javaScriptEnabled: false,
		viewport: { width: 390, height: 844 }
	});
	const page = await context.newPage();
	await page.goto('/');

	await page.getByText('Menu', { exact: true }).click();
	for (const label of [
		'Tools',
		'Libraries',
		'Resources',
		'About',
		'Community'
	]) {
		await expect(
			page.getByRole('link', { name: label, exact: true }).last()
		).toBeVisible();
	}

	await context.close();
});

test('Home publishes the approved structured-data boundary', async ({
	page
}) => {
	await page.goto('/');
	const structuredData = await page
		.locator('script[type="application/ld+json"]')
		.textContent();
	const graph = JSON.parse(structuredData ?? '{}')['@graph'];

	expect(graph.map((entry: { '@type': string }) => entry['@type'])).toEqual([
		'WebSite',
		'Organization'
	]);
	expect(graph[1].name).toBe('MemoryCore');
	expect(graph[1]).not.toHaveProperty('address');
});

test('small-screen menu opens, closes, and navigates', async ({ page }) => {
	const cspErrors: string[] = [];
	page.on('console', (message) => {
		if (
			message.type() === 'error' &&
			message.text().includes('Content Security Policy')
		) {
			cspErrors.push(message.text());
		}
	});
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/');
	await expect(
		page.locator('meta[http-equiv="content-security-policy"]')
	).toHaveAttribute('content', /script-src[^;]*'sha256-/);

	const trigger = page.getByRole('button', { name: 'Menu' });
	await trigger.click();
	await expect(page.getByRole('menu')).toBeVisible();
	await expect(page.getByRole('menuitem')).toHaveCount(5);

	await page.keyboard.press('Escape');
	await expect(page.getByRole('menu')).toBeHidden();
	await expect(trigger).toBeFocused();

	await trigger.click();
	await page.getByRole('menuitem', { name: 'Tools' }).click();
	await expect(page).toHaveURL('/tools');
	expect(cspErrors).toEqual([]);
});

test('footer logo link only covers the mark', async ({ page }) => {
	await page.goto('/tools');
	const link = page
		.getByRole('contentinfo')
		.getByRole('link', { name: 'MemoryCore home' });
	const linkBounds = await link.boundingBox();
	const logo = link.locator('img');
	const logoBounds = await logo.boundingBox();

	expect(linkBounds).not.toBeNull();
	expect(logoBounds).not.toBeNull();
	expect(
		await logo.evaluate((image) => (image as HTMLImageElement).naturalWidth)
	).toBeGreaterThan(0);
	expect(logoBounds!.height).toBeGreaterThan(0);
	expect(linkBounds!.width).toBeLessThanOrEqual(logoBounds!.width + 2);
});

test('header and footer links share a colour', async ({ page }) => {
	await page.goto('/');
	const headerLink = page
		.locator('.desktop-navigation')
		.getByRole('link', { name: 'Tools' });
	const footerLink = page
		.getByRole('contentinfo')
		.getByRole('link', { name: 'Tools' });

	expect(
		await headerLink.evaluate((element) => getComputedStyle(element).color)
	).toBe(
		await footerLink.evaluate((element) => getComputedStyle(element).color)
	);
});

test('footer theme toggle applies and persists the selected theme', async ({
	page
}) => {
	await page.goto('/tools');
	const themeToggle = page.getByRole('button', { name: 'Dark mode' });

	await expect(themeToggle).toHaveAttribute('aria-pressed', 'false');
	for (const theme of ['dark', 'light']) {
		await themeToggle.click();
		await expect(page.locator('html')).toHaveAttribute('data-mc-theme', theme);
		await expect(
			page.getByRole('contentinfo').locator('.footer-logo')
		).toHaveAttribute(
			'data-appearance',
			theme === 'dark' ? 'inverse' : 'default'
		);
		await page.reload();
		await expect(themeToggle).toHaveAttribute(
			'aria-pressed',
			String(theme === 'dark')
		);
		await expect(page.locator('html')).toHaveAttribute('data-mc-theme', theme);
	}
});
test('image comparison follows the pointer and supports the keyboard', async ({
	page
}) => {
	await page.goto('/libraries/ditherlib');

	const slider = page.getByRole('slider', {
		name: 'Compare Original and Logical pixels'
	});
	const comparison = page.locator('.image-comparison').filter({ has: slider });
	await comparison.scrollIntoViewIfNeeded();
	const bounds = await comparison.boundingBox();
	expect(bounds).not.toBeNull();

	await page.mouse.move(
		bounds!.x + bounds!.width * 0.75,
		bounds!.y + bounds!.height / 2
	);
	const pointerPosition = await comparison.evaluate((element) =>
		Number.parseFloat(
			getComputedStyle(element).getPropertyValue('--comparison-position')
		)
	);
	expect(pointerPosition).toBeGreaterThan(70);
	expect(pointerPosition).toBeLessThan(80);

	await slider.press('Home');
	await expect(slider).toHaveValue('0');
});

test('image comparisons use a static split on small screens', async ({
	page
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/libraries/ditherlib');

	for (const comparison of await page.locator('.image-comparison').all()) {
		await expect(comparison.locator('.edited-image img')).toBeVisible();
		await expect(comparison.locator('.original-image')).toBeVisible();
		await expect(comparison.locator('.comparison-label')).toHaveCount(2);
		await expect(comparison.locator('.comparison-divider')).toBeVisible();
		await expect(comparison.locator('input')).toBeHidden();
		expect(
			await comparison
				.locator('.edited-image')
				.evaluate((element) => getComputedStyle(element).clipPath)
		).toContain('50%');
	}
});

test('render control titles stay out of compact layouts', async ({ page }) => {
	await page.setViewportSize({ width: 865, height: 976 });
	await page.goto('/libraries/ditherlib');
	await expect(page.locator('.control-card-header').first()).toBeHidden();

	await page.setViewportSize({ width: 390, height: 844 });
	await expect(page.locator('.control-card-header').first()).toBeHidden();
});

test('unknown routes use the error response', async ({ page }) => {
	const response = await page.goto('/missing-page');

	expect(response?.status()).toBe(404);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'Page unavailable'
	);
	await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
		'content',
		'noindex, follow'
	);
	await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);

	const recovery = page.getByRole('navigation', { name: 'Recovery' });
	await expect(recovery.getByRole('link')).toHaveCount(4);
	for (const [label, path] of [
		['Home', '/'],
		['Tools', '/tools'],
		['Resources', '/resources'],
		['Community', '/community']
	] as const) {
		await expect(recovery.getByRole('link', { name: label })).toHaveAttribute(
			'href',
			path
		);
	}
	const errorArt = page.locator('.error-art');
	await expect(errorArt).toBeVisible();
	expect(
		await errorArt.evaluate(
			(image) =>
				image instanceof HTMLImageElement && image.naturalWidth === 1254
		)
	).toBe(true);
	expect(
		await errorArt.evaluate((image) => getComputedStyle(image).objectFit)
	).toBe('contain');
	const errorCode = page.locator('.error-code').getByText('404');
	await expect(errorCode).toBeVisible();
	expect(
		await errorCode.evaluate((code) => ({
			colour: getComputedStyle(code).color,
			blend: getComputedStyle(code).mixBlendMode
		}))
	).toEqual({ colour: 'rgb(255, 255, 255)', blend: 'normal' });

	const findings = await new AxeBuilder({ page }).analyze();
	expect(findings.violations).toEqual([]);

	await page.setViewportSize({ width: 320, height: 700 });
	expect(
		await page
			.locator('h1')
			.evaluate(
				(heading) =>
					Math.ceil(heading.scrollWidth) <= Math.ceil(heading.clientWidth)
			)
	).toBe(true);
	expect(
		await page.evaluate(
			() => document.documentElement.scrollWidth <= window.innerWidth
		)
	).toBe(true);
});

test('generated 404 document preserves recovery metadata and links', async () => {
	const document = await readFile('build/404.html', 'utf8');

	expect(document).toContain('<title>Page unavailable | MemoryCore</title>');
	expect(document).toContain('content="noindex, follow"');
	expect(document).not.toContain('rel="canonical"');
	expect(document).toContain(
		'src="/images/error/falling-figure-in-flames.webp"'
	);
	for (const path of ['/', '/tools', '/resources', '/community']) {
		expect(document).toContain(`href="${path}"`);
	}
});

test('sitemap includes published indexable routes', async ({ request }) => {
	const response = await request.get('/sitemap.xml');
	const sitemap = await response.text();

	expect(response.status()).toBe(200);
	expect(sitemap).toContain(
		'<loc>https://www.memorycore.dev/tools/dithertool</loc>'
	);
	expect(sitemap).not.toContain(
		'<loc>https://www.memorycore.dev/resources</loc>'
	);
	expect(sitemap).not.toContain(
		'<loc>https://www.memorycore.dev/privacy</loc>'
	);
});
