// Fase 6.3.3.1 — prueba en Chrome del selector ES/EN. Uso: node scripts/i18n-browser-check.cjs [baseUrl]
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:3111';
const host = new URL(base).hostname;
const out = [];
const log = (caso, data) => { out.push({ caso, ...data }); console.log(JSON.stringify({ caso, ...data })); };
const cookieOf = async ctx => (await ctx.cookies(base)).find(c => c.name === 'portfolio-locale')?.value ?? null;
const setCookie = (ctx, value) => ctx.addCookies([{ name: 'portfolio-locale', value, domain: host, path: '/' }]);
const rel = url => { const u = new URL(url); return u.pathname + u.search + u.hash; };
function track(page) {
	const redirects = [];
	page.on('response', r => { if (r.request().resourceType() === 'document' && r.status() >= 300 && r.status() < 400) redirects.push(`${r.status()} ${rel(r.url())}`); });
	return redirects;
}
(async () => {
	const browser = await chromium.launch({ channel: 'chrome' });
	try {
		// 1 + back/forward
		{
			const ctx = await browser.newContext(); await setCookie(ctx, 'es');
			const page = await ctx.newPage(); const red = track(page); const errors = []; page.on('console', m => m.type() === 'error' && errors.push(m.text()));
			await page.goto(base + '/proyectos/dtf-sheet#proceso');
			const cookieBefore = await cookieOf(ctx);
			await page.locator('a[hreflang="en"]').click();
			await page.waitForURL(u => rel(u) === '/en/proyectos/dtf-sheet#proceso');
			const after = { url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang') };
			log('1 ES→EN con hash', { inicio: '/proyectos/dtf-sheet#proceso', cookieAntes: cookieBefore, ...after, redirects: red.slice() });
			await page.goBack(); await page.waitForTimeout(800);
			log('1b Atrás', { url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang'), redirects: red.slice() });
			await page.goForward(); await page.waitForTimeout(800);
			log('1c Adelante', { url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang'), redirects: red.slice(), errors });
			// 2 recarga
			red.length = 0;
			await page.reload(); await page.waitForTimeout(500);
			log('2 Recarga con hash', { url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang'), redirects: red.slice() });
			const p2 = await ctx.newPage(); const r2 = track(p2);
			await p2.goto(base + '/en/proyectos/dtf-sheet');
			await p2.reload();
			log('2b Recarga sin hash', { url: rel(p2.url()), lang: await p2.getAttribute('html', 'lang'), redirects: r2.slice() });
			await ctx.close();
		}
		// 3 EN→ES con query + hash
		{
			const ctx = await browser.newContext(); await setCookie(ctx, 'en');
			const page = await ctx.newPage(); const red = track(page);
			await page.goto(base + '/en/proyectos/gifs-app?x=1#contacto');
			const cookieBefore = await cookieOf(ctx);
			await page.locator('a[hreflang="es-AR"]').click();
			await page.waitForURL(u => rel(u) === '/proyectos/gifs-app?x=1#contacto');
			log('3 EN→ES con query y hash', { inicio: '/en/proyectos/gifs-app?x=1#contacto', cookieAntes: cookieBefore, url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang'), redirects: red.slice() });
			await page.goBack(); await page.waitForTimeout(800);
			log('3b Atrás', { url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang'), redirects: red.slice() });
			await page.goForward(); await page.waitForTimeout(800);
			log('3c Adelante', { url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang'), redirects: red.slice() });
			await page.reload(); await page.waitForTimeout(500);
			log('3d Recarga tras volver a ES', { url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang'), redirects: red.slice() });
			await ctx.close();
		}
		// 4 raíz con cookie en
		{
			const ctx = await browser.newContext(); await setCookie(ctx, 'en');
			const page = await ctx.newPage(); const red = track(page);
			await page.goto(base + '/');
			const landed = rel(page.url());
			await page.locator('a[hreflang="es-AR"]').click();
			await page.waitForURL(u => new URL(u).pathname === '/'); await page.waitForTimeout(800);
			log('4 / con cookie en → clic ES', { inicio: '/', cookieAntes: 'en', aterrizo: landed, url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang'), redirects: red.slice() });
			await page.goBack(); await page.waitForTimeout(800);
			log('4b Atrás', { url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang'), redirects: red.slice() });
			await page.goForward(); await page.waitForTimeout(800);
			log('4c Adelante', { url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang'), redirects: red.slice() });
			await ctx.close();
		}
		// 5 sin JS
		{
			const ctx = await browser.newContext({ javaScriptEnabled: false }); await setCookie(ctx, 'en');
			const page = await ctx.newPage(); const red = track(page);
			await page.goto(base + '/en/proyectos/dtf-sheet?x=1');
			const href = await page.locator('a[hreflang="es-AR"]').getAttribute('href');
			await page.locator('a[hreflang="es-AR"]').click();
			await page.waitForURL(u => !new URL(u).pathname.startsWith('/en'));
			log('5 Sin JS EN→ES (enlace de respaldo)', { inicio: '/en/proyectos/dtf-sheet?x=1', cookieAntes: 'en', href, url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang'), redirects: red.slice() });
			await ctx.close();
		}
		// 6 redirección del servidor conserva query y hash
		{
			const ctx = await browser.newContext(); await setCookie(ctx, 'en');
			const page = await ctx.newPage(); const red = track(page);
			await page.goto(base + '/proyectos/dtf-sheet?x=1#proceso');
			log('6 Entrada directa ES con cookie en', { inicio: '/proyectos/dtf-sheet?x=1#proceso', cookieAntes: 'en', url: rel(page.url()), cookie: await cookieOf(ctx), lang: await page.getAttribute('html', 'lang'), redirects: red.slice() });
			await ctx.close();
		}
	} finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
