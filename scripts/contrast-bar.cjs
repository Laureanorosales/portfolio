// Fase 6.3.3 · Paso 8 — contraste del texto de la barra (marca, enlaces y selector de idioma) contra el
// fondo REAL bajo la pastilla (incluye el desenfoque y el contenido que pasa por detrás).
// Uso: node --no-warnings scripts/contrast-bar.cjs [baseUrl] [salida.json]   (requiere `next start` y Chrome)
// Para cada idioma y viewport recorre el scroll (cada 40 px, y cada 10 px en ±60 px alrededor del cruce de
// polaridad, que se detecta solo) con el texto oculto (`color: transparent`) y calcula el contraste del color
// computado del texto contra cada píxel de sus líneas. Se descartan muestras con opacidad en transición.
// No modifica la app. Si se pasa `salida.json`, escribe/mezcla la clave `barra`.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require('path');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require('fs');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require('playwright');

const base = process.argv[2] || 'http://localhost:3114';
const outFile = process.argv[3] ? path.resolve(process.argv[3]) : null;
const VIEWPORTS = [{ name: '1440', width: 1440, height: 900 }, { name: '390', width: 390, height: 844 }];

const helpers = String.raw`
window.__L = ([r,g,b]) => { const f = c => { c/=255; return c<=.04045 ? c/12.92 : ((c+.055)/1.055)**2.4; }; return .2126*f(r)+.7152*f(g)+.0722*f(b); };
window.__ratio = (a,b) => { const x=__L(a), y=__L(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); };
window.__decode = async (b64) => {
  const blob = await (await fetch('data:image/png;base64,'+b64)).blob();
  const bmp = await createImageBitmap(blob);
  const cv = document.createElement('canvas'); cv.width = bmp.width; cv.height = bmp.height;
  const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(bmp,0,0);
  return { w: bmp.width, h: bmp.height, data: cx.getImageData(0,0,bmp.width,bmp.height).data };
};
window.__parse = (css) => { const m = css.match(/[\d.]+/g).map(Number); return { rgb: m.slice(0,3), a: m.length>3 ? m[3] : 1 }; };
window.__effOpacity = (el) => { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity); return o; };
window.__textRects = (el) => { const out=[]; const w=document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n=w.nextNode())) { if(!n.textContent.trim()) continue; const r=document.createRange(); r.selectNodeContents(n); for (const q of r.getClientRects()) if (q.width>1&&q.height>1) out.push({x:q.left,y:q.top,w:q.width,h:q.height}); } return out; };
window.__probeBar = () => {
  const items = [];
  const add = (name, el) => { if (!el) return; const c = window.__parse(getComputedStyle(el).color); items.push({ name, text: el.textContent.trim().slice(0, 14), color: c.rgb, alpha: c.a * window.__effOpacity(el), rects: window.__textRects(el) }); };
  add('marca', document.querySelector('a[class*="brand"]'));
  document.querySelectorAll('nav[class*="nav"] a').forEach((a, i) => add('enlace-' + (i + 1), a));
  add('selector', document.querySelector('a[class*="localeButton"]'));
  return { items, tone: document.documentElement.dataset.tone, bg: getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() };
};
`;
const HIDE = 'a[class*="brand"],nav[class*="nav"] a,a[class*="localeButton"],a[class*="brand"] *,nav[class*="nav"] a *,a[class*="localeButton"] *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;transition:none!important}';

(async () => {
	const browser = await chromium.launch({ channel: 'chrome' });
	const out = [];
	for (const lang of ['', '/en']) for (const vp of VIEWPORTS) {
		const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
		const page = await ctx.newPage();
		await page.goto(base + (lang || '/'), { waitUntil: 'networkidle' });
		await page.addScriptTag({ content: helpers });
		await page.waitForTimeout(1200);
		const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
		// cruce de polaridad: primer scrollY donde cambia data-tone
		const flipY = await page.evaluate(async (m) => {
			const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
			scrollTo(0, 0); await frame();
			const first = document.documentElement.dataset.tone;
			for (let y = 0; y <= m; y += 5) { scrollTo(0, y); await frame(); if (document.documentElement.dataset.tone !== first) return y; }
			return null;
		}, max);
		const ys = new Set();
		for (let y = 0; y <= max; y += 40) ys.add(y);
		if (flipY != null) for (let y = Math.max(0, flipY - 60); y <= Math.min(max, flipY + 60); y += 10) ys.add(y);
		const ordered = [...ys].sort((a, b) => a - b);
		const rows = [];
		for (const y of ordered) {
			await page.evaluate((v) => scrollTo(0, v), y);
			await page.waitForTimeout(500);
			let probe = await page.evaluate(() => window.__probeBar());
			for (let k = 0; k < 3 && probe.items.some((it) => it.alpha < 0.99); k++) { await page.waitForTimeout(500); probe = await page.evaluate(() => window.__probeBar()); }
			if (probe.items.some((it) => it.alpha < 0.99)) continue; // opacidad aún en transición: no es una muestra válida
			await page.evaluate((css) => { const s = document.createElement('style'); s.id = '__probe'; s.textContent = css; document.head.appendChild(s); }, HIDE);
			await page.waitForTimeout(150);
			const shot = await page.screenshot();
			await page.evaluate(() => document.getElementById('__probe').remove());
			const meas = await page.evaluate(async ({ b64, items }) => {
				const im = await window.__decode(b64);
				return items.map((it) => {
					let worst = Infinity, sum = 0, n = 0;
					for (const r of it.rects) {
						for (let y = Math.max(0, Math.floor(r.y)); y < Math.min(im.h, Math.ceil(r.y + r.h)); y++) for (let x = Math.max(0, Math.floor(r.x)); x < Math.min(im.w, Math.ceil(r.x + r.w)); x++) {
							const i = (y * im.w + x) * 4;
							const c = window.__ratio(it.color, [im.data[i], im.data[i + 1], im.data[i + 2]]);
							sum += c; n++; if (c < worst) worst = c;
						}
					}
					return { name: it.name, text: it.text, color: '#' + it.color.map((v) => Math.round(v).toString(16).padStart(2, '0')).join(''), min: n ? +worst.toFixed(2) : null, mean: n ? +(sum / n).toFixed(2) : null };
				});
			}, { b64: shot.toString('base64'), items: probe.items });
			for (const m of meas) if (m.min != null) rows.push({ y, tone: probe.tone, bg: probe.bg, ...m });
		}
		const inWindow = (r) => flipY != null && r.y >= flipY - 60 && r.y <= flipY + 60;
		const names = [...new Set(rows.map((r) => r.name))];
		const resumen = Object.fromEntries(names.map((n) => {
			const mine = rows.filter((r) => r.name === n);
			const lo = (arr) => arr.length ? arr.reduce((a, b) => b.min < a.min ? b : a) : null;
			const g = lo(mine), w = lo(mine.filter(inWindow));
			return [n, { texto: mine[0].text, minimoRecorrido: g.min, enY: g.y, minimoCruce: w ? w.min : null, enYCruce: w ? w.y : null }];
		}));
		out.push({ lang: lang || 'es', vp: vp.name, cruceScrollY: flipY, muestras: ordered.length, resumen, minimoGlobal: Math.min(...rows.map((r) => r.min)), minimoEnCruce: Math.min(...rows.filter(inWindow).map((r) => r.min)), filas: rows });
		await ctx.close();
	}
	await browser.close();
	for (const r of out) console.log(r.lang, r.vp, `cruce y=${r.cruceScrollY}`, `mínimo recorrido ${r.minimoGlobal}`, `mínimo cruce ${r.minimoEnCruce}`, JSON.stringify(Object.fromEntries(Object.entries(r.resumen).map(([k, v]) => [k, v.minimoRecorrido]))));
	if (outFile) {
		fs.mkdirSync(path.dirname(outFile), { recursive: true });
		const prev = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {};
		fs.writeFileSync(outFile, JSON.stringify({ ...prev, generado: new Date().toISOString(), barra: out }, null, 2));
	}
})().catch((e) => { console.error(e); process.exitCode = 1; });
