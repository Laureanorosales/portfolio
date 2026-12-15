// Fase 6.3.3 — recorre el scroll con paso fino y mide, en cada paso, el contraste real (valores computados,
// incluida cualquier transición CSS en curso) de los bordes de controles contra su fondo. Busca parpadeos en
// la franja del cruce de polaridad (~#767676). Uso: node --no-warnings scripts/contrast-crossing.cjs [baseUrl]
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:3115';
(async () => {
	const browser = await chromium.launch({ channel: 'chrome' });
	for (const reduced of ['no-preference', 'reduce']) {
		const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced });
		const page = await ctx.newPage();
		await page.goto(base + '/', { waitUntil: 'networkidle' });
		await page.waitForTimeout(800);
		const result = await page.evaluate(async () => {
			const cv = document.createElement('canvas'); cv.width = cv.height = 1;
			const cx = cv.getContext('2d', { willReadFrequently: true });
			const rgb = css => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = css; cx.fillRect(0, 0, 1, 1); return [...cx.getImageData(0, 0, 1, 1).data].slice(0, 3); };
			const L = ([r, g, b]) => { const f = c => { c /= 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
			const ratio = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
			const sel = { nav: '[class*="inner"]', button: 'a.button:not(.button-primary)', tag: '[class*="tags"] li', arrow: '[class*="controls"] button:nth-of-type(2)', plane: '[class*="Projects"][class*="plane"]' };
			const els = Object.fromEntries(Object.entries(sel).map(([k, s]) => [k, document.querySelector(s)]));
			const root = document.documentElement;
			const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
			const max = root.scrollHeight - innerHeight;
			const samples = [];
			const flips = [];
			let lastTone = root.dataset.tone;
			for (let y = 0; y <= max; y += 6) {
				scrollTo(0, y); await frame();
				const bg = rgb(getComputedStyle(root).getPropertyValue('--bg'));
				const tone = root.dataset.tone;
				if (tone !== lastTone) { flips.push({ y, bg: bg[0], from: lastTone, to: tone }); lastTone = tone; }
				const row = { y, bg: bg[0], tone };
				for (const [k, el] of Object.entries(els)) {
					const cs = getComputedStyle(el);
					const surface = rgb(getComputedStyle(root).getPropertyValue('--surface'));
					const border = rgb(cs.borderTopColor);
					row[k] = Math.min(ratio(border, bg), ratio(border, surface));
				}
				{ const cs = getComputedStyle(els.button); row.buttonText = ratio(rgb(cs.color), rgb(cs.backgroundColor)); }
				samples.push(row);
			}
			return { samples, flips };
		});
		const keys = ['nav', 'button', 'tag', 'arrow', 'plane', 'buttonText'];
		const min = Object.fromEntries(keys.map(k => [k, Math.min(...result.samples.map(s => s[k]))]));
		const band = result.samples.filter(s => s.bg >= 100 && s.bg <= 135);
		const bandMin = Object.fromEntries(keys.map(k => [k, band.length ? Math.min(...band.map(s => s[k])) : null]));
		console.log(JSON.stringify({ reducedMotion: reduced, pasos: result.samples.length, cambiosDeTono: result.flips, minimoGlobal: Object.fromEntries(keys.map(k => [k, +min[k].toFixed(2)])), minimoEnFranja100a135: Object.fromEntries(keys.map(k => [k, bandMin[k] === null ? null : +bandMin[k].toFixed(2)])), pasosEnFranja: band.length }));
		await ctx.close();
	}
	await browser.close();
})().catch(e => { console.error(e); process.exitCode = 1; });
