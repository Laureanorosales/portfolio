// Fase 6.3.3 · Paso 8 — contraste de la tinta de los títulos (#proyectos-titulo y #perfil) durante el relleno.
// Uso: node --no-warnings scripts/contrast-ink.cjs [baseUrl] [salida.json]   (requiere `next start` y Chrome)
// Recorre el scroll cada 10 px (cada 40 px con movimiento reducido). En cada paso captura el título y, por
// 16 franjas horizontales, toma el píxel de tinta más contrastante contra el fondo real; vale el peor valor.
// Se omiten los pasos en que el título queda bajo la barra fija. No modifica la app.
// Si se pasa `salida.json`, escribe/mezcla la clave `tinta` (el script de la barra escribe `barra`).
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
`;
const hex = (p) => p && '#' + p.map((v) => v.toString(16).padStart(2, '0')).join('');

(async () => {
	const browser = await chromium.launch({ channel: 'chrome' });
	const out = [];
	for (const lang of ['', '/en']) for (const vp of VIEWPORTS) for (const motion of ['no-preference', 'reduce']) {
		const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, reducedMotion: motion });
		const page = await ctx.newPage();
		await page.goto(base + (lang || '/'), { waitUntil: 'networkidle' });
		await page.addScriptTag({ content: helpers });
		await page.waitForTimeout(1200);
		const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
		for (const sel of ['#proyectos-titulo', '#perfil']) {
			const rows = [];
			for (let y = 0; y <= max; y += motion === 'reduce' ? 40 : 10) {
				await page.evaluate((v) => scrollTo(0, v), y);
				await page.waitForTimeout(40);
				const info = await page.evaluate((s) => {
					const h = document.querySelector(s), span = h.querySelector('.fill-ink');
					const header = document.querySelector('header');
					const navBottom = header ? header.querySelector('[class*="inner"]').getBoundingClientRect().bottom : 0;
					const r = h.getBoundingClientRect(), sr = span.getBoundingClientRect();
					const a = span.getAnimations()[0];
					const progress = a && a.effect ? a.effect.getComputedTiming().progress : null;
					return { navBottom, top: r.top, bottom: r.bottom, left: r.left, width: r.width, sl: sr.left, sw: sr.width, vh: innerHeight, progress, animated: !!a };
				}, sel);
				if (info.top < info.navBottom + 4) continue; // título bajo la barra fija: no se mide
				const t = Math.max(0, info.top), b = Math.min(info.vh, info.bottom);
				if (b - t < Math.min(40, (info.bottom - info.top) * 0.3)) continue; // título no visible
				const left = Math.max(0, info.left);
				const buf = await page.screenshot({ clip: { x: left, y: t, width: Math.min(info.width, vp.width - left), height: b - t } });
				const res = await page.evaluate(async ({ b64, sl, left: l, sw }) => {
					const im = await window.__decode(b64);
					const hist = new Map();
					for (let i = 0; i < im.data.length; i += 4) { const k = (im.data[i] << 16) | (im.data[i + 1] << 8) | im.data[i + 2]; hist.set(k, (hist.get(k) || 0) + 1); }
					let bk = 0, bc = -1; for (const [k, c] of hist) if (c > bc) { bc = c; bk = k; }
					const bg = [(bk >> 16) & 255, (bk >> 8) & 255, bk & 255];
					const N = 16, x0 = sl - l, stripe = sw / N;
					let worst = Infinity, worstPx = null, counted = 0;
					for (let s = 0; s < N; s++) {
						const xa = Math.max(0, Math.floor(x0 + s * stripe)), xb = Math.min(im.w, Math.ceil(x0 + (s + 1) * stripe));
						let mx = 1, px = null;
						for (let y = 0; y < im.h; y++) for (let x = xa; x < xb; x++) { const i = (y * im.w + x) * 4; const p = [im.data[i], im.data[i + 1], im.data[i + 2]]; const c = window.__ratio(p, bg); if (c > mx) { mx = c; px = p; } }
						if (mx < 1.5) continue; // franja sin texto
						counted++;
						if (mx < worst) { worst = mx; worstPx = px; }
					}
					return { bg, worst: counted ? worst : null, worstPx };
				}, { b64: buf.toString('base64'), sl: info.sl, left, sw: info.sw });
				rows.push({ y, progress: info.progress, animated: info.animated, ...res });
			}
			const label = { lang: lang || 'es', vp: vp.name, motion, sel };
			const valid = rows.filter((r) => r.worst != null);
			if (!valid.length) { out.push({ ...label, error: 'sin muestras' }); continue; }
			const withP = valid.filter((r) => r.progress != null);
			const nearest = (target) => withP.length ? withP.reduce((a, b) => Math.abs(b.progress - target) < Math.abs(a.progress - target) ? b : a) : null;
			const pick = (r) => r && { y: r.y, progress: r.progress == null ? null : +r.progress.toFixed(3), contrast: +r.worst.toFixed(2), bg: hex(r.bg), ink: hex(r.worstPx) };
			const endRow = withP.length ? (withP.find((r) => r.progress >= 0.999) || valid[valid.length - 1]) : valid[valid.length - 1];
			const minRow = valid.reduce((a, b) => b.worst < a.worst ? b : a);
			out.push({ ...label, muestras: valid.length, inicio: pick(valid[0]), medio: pick(nearest(0.5) || valid[Math.floor(valid.length / 2)]), final: pick(endRow), minimo: pick(minRow) });
		}
		await ctx.close();
	}
	await browser.close();
	for (const r of out) console.log(r.lang, r.vp, r.motion, r.sel, r.error || `inicio ${r.inicio.contrast} · medio ${r.medio.contrast} · final ${r.final.contrast} · mínimo ${r.minimo.contrast} (y=${r.minimo.y})`);
	if (outFile) {
		fs.mkdirSync(path.dirname(outFile), { recursive: true });
		const prev = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {};
		fs.writeFileSync(outFile, JSON.stringify({ ...prev, generado: new Date().toISOString(), tinta: out }, null, 2));
	}
})().catch((e) => { console.error(e); process.exitCode = 1; });
