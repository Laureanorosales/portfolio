// Fase 6.3.3 · Paso 3 — mide el contraste del borde de los controles contra su fondo.
// Uso: node --no-warnings scripts/contrast-controls.cjs [baseUrl]   (requiere `next start` y Chrome)
// No modifica ningún valor: solo lee estilos computados en las cuatro paradas cromáticas.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:3114';

const lum = ([r, g, b]) => { const f = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');

// Se ejecuta en la página: devuelve, por elemento, borde/fondo exterior/relleno ya compuestos sobre sus ancestros.
const probe = () => {
	const cv = document.createElement('canvas'); cv.width = cv.height = 1;
	const cx = cv.getContext('2d', { willReadFrequently: true });
	const parse = css => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = css; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
	const over = (top, bottom) => { const a = top[3]; return [0, 1, 2].map(i => top[i] * a + bottom[i] * (1 - a)).concat([1]); };
	const effectiveBg = el => { // fondo opaco visible detrás del contenido de `el` (sin incluir su propio fondo)
		const chain = []; for (let n = el.parentElement; n; n = n.parentElement) chain.push(n);
		let acc = parse(getComputedStyle(document.documentElement).backgroundColor); if (acc[3] < 1) acc = [255, 255, 255, 1];
		for (const n of chain.reverse()) { const c = parse(getComputedStyle(n).backgroundColor); if (c[3] > 0) acc = over(c, acc); }
		return acc;
	};
	const targets = [
		['Selector ES/EN (.localeButton)', '[class*="localeButton"]'],
		['Barra de navegación (.inner)', 'header [class*="inner"], nav [class*="inner"], [class*="Navbar"] [class*="inner"]'],
		['Flecha galería «anterior» (deshabilitada al inicio)', '[class*="controls"] button:nth-of-type(1)'],
		['Flecha galería «siguiente»', '[class*="controls"] button:nth-of-type(2)'],
		['Botón secundario (.button)', 'a.button:not(.button-primary)'],
		['Botón primario (.button-primary)', 'a.button-primary'],
		['Etiqueta tecnológica (li)', '[class*="tags"] li'],
		['Captura de caso (.figure img)', '[class*="figure"] img'],
		['Marco de captura (.plane)', '[class*="Projects"][class*="plane"]'],
	];
	return targets.map(([name, sel]) => {
		const el = document.querySelector(sel);
		if (!el) return { name, missing: true };
		const cs = getComputedStyle(el);
		const outside = effectiveBg(el);
		const opacity = parseFloat(cs.opacity);
		const fillRaw = parse(cs.backgroundColor);
		const fill = fillRaw[3] > 0 ? over(fillRaw, outside) : outside;
		const bw = parseFloat(cs.borderTopWidth);
		const borderRaw = parse(cs.borderTopColor);
		const hasBorder = bw > 0 && cs.borderTopStyle !== 'none' && borderRaw[3] > 0;
		const border = hasBorder ? over(borderRaw, fill) : null;
		const withOpacity = c => opacity < 1 ? over([...c.slice(0, 3), opacity], outside) : c;
		const text = over(parse(cs.color), fill);
		return { name, text: withOpacity(text).slice(0, 3), borderWidth: bw, opacity, outside: outside.slice(0, 3), fill: withOpacity(fill).slice(0, 3), border: border ? withOpacity(border).slice(0, 3) : null };
	});
};

(async () => {
	const browser = await chromium.launch({ channel: 'chrome' });
	const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
	const page = await ctx.newPage();
	await page.goto(base + '/', { waitUntil: 'networkidle' });
	await page.waitForTimeout(800);
	const anchors = await page.evaluate(() => {
		const vh = innerHeight, max = document.documentElement.scrollHeight - vh, y = scrollY;
		const top = id => document.getElementById(id).getBoundingClientRect().top + y;
		const a1 = Math.max(1, Math.min(max, Math.round(top('proyectos') - vh * .35)));
		const a2 = Math.max(a1 + 1, Math.min(max, Math.round(top('skills') - vh * .35)));
		const a3 = Math.max(a2 + 1, Math.min(max, Math.round(top('contacto') - vh * .38)));
		return [0, a1, a2, a3];
	});
	const names = ['Hero', 'Proyectos', 'Perfil', 'Contacto'];
	const rows = [];
	for (let i = 0; i < 4; i++) {
		await page.evaluate(y => window.scrollTo(0, y), anchors[i]);
		await page.waitForTimeout(500);
		const bg = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim());
		const tone = await page.evaluate(() => document.documentElement.dataset.tone);
		const list = await page.evaluate(probe);
		for (const r of list) rows.push({ stop: names[i], bg, tone, ...r });
	}
	const casePage = await ctx.newPage();
	await casePage.goto(base + '/proyectos/dtf-sheet', { waitUntil: 'networkidle' });
	await casePage.waitForTimeout(800);
	const caseBg = await casePage.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim());
	for (const r of await casePage.evaluate(probe)) if (r.name.startsWith('Captura de caso') || r.name.startsWith('Botón secundario') || r.name.startsWith('Etiqueta')) rows.push({ stop: 'Caso (fijo)', bg: caseBg, tone: 'light', ...r });
	await browser.close();

	console.log('| Parada | `--bg` | Elemento | Fondo exterior | Relleno | Borde | Borde vs exterior | Relleno vs exterior | Texto vs relleno | ¿Borde ≥ 3:1? |');
	console.log('|---|---|---|---|---|---|---|---|---|---|');
	for (const r of rows) {
		if (r.missing && r.name.startsWith('Captura de caso')) continue;
		if (r.missing) { console.log(`| ${r.stop} | ${r.bg} | ${r.name} | — | — | — | no encontrado | | | |`); continue; }
		const fe = ratio(r.fill, r.outside);
		if (!r.border) { console.log(`| ${r.stop} | ${r.bg} | ${r.name} | ${hex(r.outside)} | ${hex(r.fill)} | sin borde | — | ${fe.toFixed(2)}:1 | ${ratio(r.text, r.fill).toFixed(2)}:1 | n/a |`); continue; }
		const be = ratio(r.border, r.outside);
		console.log(`| ${r.stop} | ${r.bg} | ${r.name}${r.opacity < 1 ? ` (opacidad ${r.opacity})` : ''} | ${hex(r.outside)} | ${hex(r.fill)} | ${hex(r.border)} | ${be.toFixed(2)}:1 | ${fe.toFixed(2)}:1 | ${ratio(r.text, r.fill).toFixed(2)}:1 | ${be >= 3 ? 'sí' : 'NO'} |`);
	}

	// Barrido continuo en los 224 niveles de gris entre paradas (cálculo puro de app/chromatic.ts).
	const { resolvePalette, contrastRatio } = await import('../app/chromatic.ts');
	const stat = (pick, against) => {
		let worst = { r: 99 }; const below = [];
		for (let g = 12; g <= 235; g++) {
			const p = resolvePalette(g);
			const r = Math.min(...against.map(k => contrastRatio(p[pick], p[k])));
			if (r < worst.r) worst = { r, g };
			if (r < 3) below.push(g);
		}
		return `peor ${worst.r.toFixed(2)}:1 (gris ${worst.g}); niveles < 3:1: ${below.length} de 224`;
	};
	console.log(`\nBarrido continuo, --control-line vs --bg y --surface: ${stat('controlLine', ['bg', 'surface'])}.`);
	console.log(`Barrido continuo, --line (decorativa) vs --bg: ${stat('line', ['bg'])}.`);
})().catch(e => { console.error(e); process.exitCode = 1; });
