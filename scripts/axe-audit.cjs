// Fase 6.3.3 · Auditoría axe-core de las 10 rutas (ES y EN) con Playwright en Chrome a 1440 × 900.
// Uso: node --no-warnings scripts/axe-audit.cjs [baseUrl] [sufijo]   (requiere `next start` y Chrome)
//   baseUrl: por defecto http://localhost:3114. sufijo: por defecto vacío (paso 6); p. ej. "paso-7".
// Solo mide: no modifica la aplicación. Escribe build/reports/fase-6.3.3/axe-report[-sufijo].json
// y axe-resumen[-sufijo].md, y capturas de nodos con violación en build/screenshots/fase-6.3.3/axe[-sufijo]/.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require('path');
const repo = path.resolve(__dirname, '..');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require('playwright');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require('fs');
const base = process.argv[2] || 'http://localhost:3114';
const suffix = process.argv[3] ? `-${process.argv[3]}` : '';
const axeSrc = fs.readFileSync(path.join(repo, 'node_modules/axe-core/axe.min.js'), 'utf8');
const repDir = path.join(repo, 'build/reports/fase-6.3.3');
const shotDir = path.join(repo, `build/screenshots/fase-6.3.3/axe${suffix}`);
fs.mkdirSync(repDir, { recursive: true }); fs.mkdirSync(shotDir, { recursive: true });
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const slug = r => (r === '/' ? 'inicio' : r.replace(/^\//, '').replace(/\//g, '-'));
const cases = ['proyectos/dtf-sheet', 'proyectos/motor-explorer-3d', 'proyectos/mi-medicacion', 'proyectos/gifs-app'];
const runs = [];
for (const lang of ['', '/en']) {
	runs.push({ route: lang || '/', stops: ['Hero', 'Proyectos', 'Perfil', 'Contacto'] });
}
for (const lang of ['', '/en']) for (const c of cases) runs.push({ route: `${lang}/${c}`, stops: ['fondo fijo'] });

function writeSummary(r) {
	const sel = n => '`' + n.target.join(' ').replace(/\|/g, '\\|') + '`';
	let md = `# axe-core · Fase 6.3.3${suffix ? ' (' + suffix.slice(1) + ')' : ''}\n\nGenerado: ${r.generated} · axe-core ${r.results[0].axeVersion} · Chrome 1440 × 900 · reglas: ${r.tags.join(', ')}.\nReporte completo: \`axe-report${suffix}.json\` (violaciones, incomplete, ids de reglas que pasan e inaplicables). Capturas de nodos con violación en \`build/screenshots/fase-6.3.3/axe${suffix}/\`.\n\n## Violaciones (confirmadas)\n\n| Ruta | Parada / tema | \`--bg\` | Regla | Impacto | Nodos | Selector | Captura |\n|---|---|---|---|---|---|---|---|\n`;
	for (const x of r.results) for (const v of x.violations) md += `| ${x.route} | ${x.stop} | ${x.bg} | ${v.id} | ${v.impact} | ${v.nodes.length} | ${v.nodes.map(sel).join('<br>')} | ${v.nodes.map(n => n.screenshot || '—').join('<br>')} |\n`;
	md += `\n## Incomplete / requieren revisión manual\n\naxe no puede resolverlas por sí solo. Se agrupan por ruta, parada, regla y motivo.\n\n| Ruta | Parada / tema | Regla | Motivo | Nodos | Selectores |\n|---|---|---|---|---|---|\n`;
	const reason = n => (n.any[0] && n.any[0].message) || (n.none[0] && n.none[0].message) || (n.all[0] && n.all[0].message) || '';
	for (const x of r.results) for (const v of x.incomplete) {
		const g = {}; for (const n of v.nodes) (g[reason(n)] ||= []).push(n);
		for (const [m, ns] of Object.entries(g)) md += `| ${x.route} | ${x.stop} | ${v.id} | ${m} | ${ns.length} | ${ns.map(sel).join('<br>')} |\n`;
	}
	md += `\n## Totales por ruta\n\n| Ruta | Paradas medidas | Violaciones (reglas) | Violaciones (nodos) | Incomplete (nodos) |\n|---|---|---|---|---|\n`;
	const byRoute = {};
	for (const x of r.results) { const t = byRoute[x.route] ||= { stops: 0, vr: 0, vn: 0, inc: 0 }; t.stops++; t.vr += x.violations.length; t.vn += x.violations.reduce((a, v) => a + v.nodes.length, 0); t.inc += x.incomplete.reduce((a, v) => a + v.nodes.length, 0); }
	for (const [k, t] of Object.entries(byRoute)) md += `| ${k} | ${t.stops} | ${t.vr} | ${t.vn} | ${t.inc} |\n`;
	fs.writeFileSync(path.join(repDir, `axe-resumen${suffix}.md`), md);
	console.log(md.split('## Totales por ruta')[1]);

}

(async () => {
	const browser = await chromium.launch({ channel: 'chrome' });
	const results = [];
	for (const run of runs) {
		const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
		const page = await ctx.newPage();
		await page.goto(base + run.route, { waitUntil: 'networkidle' });
		await page.waitForTimeout(1500);
		const home = run.route === '/' || run.route === '/en';
		const anchors = home ? await page.evaluate(() => {
			const vh = innerHeight, max = document.documentElement.scrollHeight - vh, y = scrollY;
			const top = id => document.getElementById(id).getBoundingClientRect().top + y;
			const a1 = Math.max(1, Math.min(max, Math.round(top('proyectos') - vh * .35)));
			const a2 = Math.max(a1 + 1, Math.min(max, Math.round(top('skills') - vh * .35)));
			const a3 = Math.max(a2 + 1, Math.min(max, Math.round(top('contacto') - vh * .38)));
			return [0, a1, a2, a3];
		}) : [0];
		for (let i = 0; i < run.stops.length; i++) {
			await page.evaluate(y => window.scrollTo(0, y), anchors[i]);
			await page.waitForTimeout(900);
			await page.addScriptTag({ content: axeSrc });
			const info = await page.evaluate(() => ({ bg: getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(), tone: document.documentElement.dataset.tone, lang: document.documentElement.lang }));
			const res = await page.evaluate(async tags => {
				const r = await axe.run(document, { runOnly: { type: 'tag', values: tags }, resultTypes: ['violations', 'incomplete', 'passes', 'inapplicable'] });
				const strip = n => ({ target: n.target, html: n.html.slice(0, 300), impact: n.impact, failureSummary: n.failureSummary, any: n.any.map(c => ({ id: c.id, data: c.data, message: c.message })), all: n.all.map(c => ({ id: c.id, data: c.data, message: c.message })), none: n.none.map(c => ({ id: c.id, data: c.data, message: c.message })) });
				const rule = x => ({ id: x.id, impact: x.impact, tags: x.tags, help: x.help, helpUrl: x.helpUrl, nodes: x.nodes.map(strip) });
				return { axeVersion: axe.version, url: location.href, violations: r.violations.map(rule), incomplete: r.incomplete.map(rule), passes: r.passes.map(p => ({ id: p.id, nodes: p.nodes.length })), inapplicable: r.inapplicable.map(p => p.id) };
			}, tags);
			const stopName = run.stops[i];
			// capturas de nodos con violación (máx. 5 por regla)
			for (const v of res.violations) {
				let k = 0;
				for (const n of v.nodes.slice(0, 5)) {
					k++;
					const name = `${slug(run.route)}-${stopName.toLowerCase().replace(/ /g, '-')}-${v.id}-${k}.png`;
					try { await page.locator(String(n.target[0])).first().screenshot({ path: path.join(shotDir, name), timeout: 4000 }); n.screenshot = name; } catch { n.screenshot = null; }
				}
			}
			results.push({ route: run.route, stop: stopName, ...info, scrollY: anchors[i], ...res });
			console.log(run.route, stopName, info.bg, info.tone, 'viol:', res.violations.map(v => `${v.id}(${v.nodes.length})`).join(',') || '-', '| inc:', res.incomplete.map(v => `${v.id}(${v.nodes.length})`).join(',') || '-');
		}
		await ctx.close();
	}
	await browser.close();
	const report = { generated: new Date().toISOString(), tags, results };
	fs.writeFileSync(path.join(repDir, `axe-report${suffix}.json`), JSON.stringify(report, null, 2));
	writeSummary(report);
})().catch(e => { console.error(e); process.exitCode = 1; });
