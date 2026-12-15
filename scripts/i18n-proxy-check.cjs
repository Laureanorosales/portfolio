// Fase 6.3.3.1 — verifica proxy.ts por HTTP. Uso: node scripts/i18n-proxy-check.cjs [baseUrl]
const base = process.argv[2] || 'http://localhost:3110';
const cases = [
	// [ruta, cookie, estado esperado, Location esperado]
	['/', null, 200, null],
	['/', 'en', 307, '/en'],
	['/', 'es', 200, null],
	['/?utm=1', 'en', 307, '/en?utm=1'],
	['/proyectos/dtf-sheet', null, 200, null],
	['/proyectos/dtf-sheet', 'es', 200, null],
	['/proyectos/dtf-sheet', 'en', 307, '/en/proyectos/dtf-sheet'],
	['/proyectos/mi-medicacion?a=1&b=2', 'en', 307, '/en/proyectos/mi-medicacion?a=1&b=2'],
	['/en', 'es', 200, null],
	['/en/proyectos/dtf-sheet', 'es', 200, null],
	['/en/proyectos/dtf-sheet', 'en', 200, null],
	['/es', 'en', 308, '/'],
	['/es/proyectos/dtf-sheet?x=1', 'en', 308, '/proyectos/dtf-sheet?x=1'],
	['/projects/Laureano_Rosales_CV.pdf', 'en', 200, null],
	['/robots.txt', 'en', 200, null],
	['/sitemap.xml', 'en', 200, null],
];
(async () => {
	let fail = 0;
	for (const [path, cookie, status, loc] of cases) {
		const res = await fetch(base + path, { redirect: 'manual', headers: cookie ? { cookie: `portfolio-locale=${cookie}` } : {} });
		const l = res.headers.get('location');
		const got = l ? new URL(l, base).pathname + new URL(l, base).search : null;
		const ok = res.status === status && got === loc;
		if (!ok) fail++;
		console.log(`${ok ? 'OK  ' : 'FAIL'} ${path} [${cookie ?? '-'}] -> ${res.status} ${got ?? ''} (esperado ${status} ${loc ?? ''})`);
	}
	// /es debe fijar cookie es
	const r = await fetch(base + '/es', { redirect: 'manual', headers: { cookie: 'portfolio-locale=en' } });
	const sc = r.headers.get('set-cookie') || '';
	const okc = /portfolio-locale=es/.test(sc);
	if (!okc) fail++;
	console.log(`${okc ? 'OK  ' : 'FAIL'} /es fija cookie es: ${sc}`);
	console.log(fail ? `${fail} fallos` : 'Todo OK');
	process.exitCode = fail ? 1 : 0;
})();
