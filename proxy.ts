import { NextResponse, type NextRequest } from 'next/server';
import { localeCookieName } from './app/i18n/config';

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function proxy(request: NextRequest) {
	const { pathname, search } = request.nextUrl;

	// Normalize internal /es prefix to canonical unprefixed Spanish URLs (avoids duplicate indexing).
	if (pathname === '/es' || pathname.startsWith('/es/')) {
		const target = pathname === '/es' ? '/' : pathname.slice(3);
		const url = new URL(`${target}${search}`, request.url);
		const response = NextResponse.redirect(url, 308);
		response.cookies.set(localeCookieName, 'es', {
			path: '/',
			maxAge: ONE_YEAR_SECONDS,
			sameSite: 'lax',
		});
		return response;
	}

	// Explicit /en URLs always take priority over any stored cookie.
	if (pathname === '/en' || pathname.startsWith('/en/')) {
		return NextResponse.next();
	}

	// Canonical Spanish routes (/ and /proyectos/*) honor a persisted English preference
	// before rendering: no ES→EN flash and no hydration mismatch. Query string is preserved
	// (the hash never reaches the server; browsers keep it across redirects).
	if (request.cookies.get(localeCookieName)?.value === 'en') {
		const target = pathname === '/' ? '/en' : `/en${pathname}`;
		return NextResponse.redirect(new URL(`${target}${search}`, request.url), 307);
	}

	// Internally rewrite canonical Spanish routes to /es/* without changing the browser URL.
	const rewriteUrl = request.nextUrl.clone();
	rewriteUrl.pathname = pathname === '/' ? '/es' : `/es${pathname}`;
	return NextResponse.rewrite(rewriteUrl);
}

export const config = {
	matcher: [
		'/((?!_next/static|_next/image|projects/|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\..*).*)',
	],
};
