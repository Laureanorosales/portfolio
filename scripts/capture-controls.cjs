// Fase 6.3.3 — capturas de revisión de los bordes de controles. Uso: node --no-warnings scripts/capture-controls.cjs [baseUrl]
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require('playwright');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require('fs');
const base = process.argv[2] || 'http://localhost:3115';
const dir = 'build/screenshots/fase-6.3.3';
fs.mkdirSync(dir, { recursive: true });
const stops = ['hero-claro', 'proyectos-claro', 'perfil-oscuro', 'contacto-oscuro'];
(async () => {
	const browser = await chromium.launch({ channel: 'chrome' });
	const profiles = [
		['desktop-1440', { viewport: { width: 1440, height: 900 } }],
		['movil-390', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }],
	];
	for (const [label, opts] of profiles) {
		const ctx = await browser.newContext(opts);
		const page = await ctx.newPage();
		await page.goto(base + '/', { waitUntil: 'networkidle' });
		await page.waitForTimeout(1200);
		const anchors = await page.evaluate(() => {
			const vh = innerHeight, max = document.documentElement.scrollHeight - vh, y = scrollY;
			const top = id => document.getElementById(id).getBoundingClientRect().top + y;
			const a1 = Math.max(1, Math.min(max, Math.round(top('proyectos') - vh * .35)));
			const a2 = Math.max(a1 + 1, Math.min(max, Math.round(top('skills') - vh * .35)));
			const a3 = Math.max(a2 + 1, Math.min(max, Math.round(top('contacto') - vh * .38)));
			return [0, a1, a2, a3];
		});
		for (let i = 0; i < 4; i++) {
			await page.evaluate(y => window.scrollTo(0, y), anchors[i]);
			await page.waitForTimeout(900);
			await page.screenshot({ path: `${dir}/${stops[i]}-${label}.png` });
		}
		if (label === 'desktop-1440') {
			// Cruce de polaridad: busca el primer scroll donde cambia data-tone y captura justo antes y después, con zoom de la barra.
			const flip = await page.evaluate(async () => {
				const f = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
				const root = document.documentElement; scrollTo(0, 0); await f();
				const start = root.dataset.tone;
				for (let y = 0; y < root.scrollHeight; y += 2) { scrollTo(0, y); await f(); if (root.dataset.tone !== start) return y; }
				return null;
			});
			for (const [tag, y] of [['antes-claro', flip - 4], ['despues-oscuro', flip]]) {
				await page.evaluate(v => window.scrollTo(0, v), y);
				await page.waitForTimeout(700);
				await page.screenshot({ path: `${dir}/cruce-polaridad-${tag}-${label}.png` });
			}
			// Acercamiento (factor 3) a la franja de la barra y a un bloque de controles en el cruce.
			const zctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 3 });
			const zp = await zctx.newPage();
			await zp.goto(base + '/', { waitUntil: 'networkidle' }); await zp.waitForTimeout(1200);
			for (const [tag, y] of [['antes-claro', flip - 4], ['despues-oscuro', flip]]) {
				await zp.evaluate(v => window.scrollTo(0, v), y); await zp.waitForTimeout(700);
				await zp.screenshot({ path: `${dir}/cruce-polaridad-zoom-barra-${tag}.png`, clip: { x: 420, y: 0, width: 600, height: 90 } });
			}
			await zctx.close();
			console.log('cruce en scrollY =', flip);
		}
		await ctx.close();
	}
	// Vista de caso (fondo fijo): confirma el marco de la imagen.
	{
		const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
		const page = await ctx.newPage();
		await page.goto(base + '/proyectos/dtf-sheet', { waitUntil: 'networkidle' });
		await page.waitForTimeout(1200);
		await page.locator('[class*="figure"] img').first().scrollIntoViewIfNeeded();
		await page.waitForTimeout(900);
		await page.screenshot({ path: `${dir}/caso-dtf-sheet-desktop-1440.png` });
		await ctx.close();
	}
	await browser.close();
})().catch(e => { console.error(e); process.exitCode = 1; });
