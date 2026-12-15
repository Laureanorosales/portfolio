import { defaultLocale, locales, type Locale } from './config';

export function isLocale(value: string): value is Locale {
	return (locales as readonly string[]).includes(value);
}

export function stripLocale(pathname: string | null | undefined): string {
	if (!pathname) return '/';
	if (pathname === '/en' || pathname === '/es') return '/';
	if (pathname.startsWith('/en/')) return pathname.slice(3);
	if (pathname.startsWith('/es/')) return pathname.slice(3);
	return pathname;
}

export function getLocaleFromPathname(pathname: string | null | undefined): Locale {
	if (!pathname) return defaultLocale;
	if (pathname === '/en' || pathname.startsWith('/en/')) return 'en';
	return 'es';
}

export function isHomePath(pathname: string | null | undefined): boolean {
	return stripLocale(pathname) === '/';
}

export function localizePath(path: string, locale: Locale): string {
	const normalized = stripLocale(path);
	if (locale === defaultLocale) return normalized;
	return normalized === '/' ? '/en' : `/en${normalized}`;
}

export function switchLocalePath(pathname: string | null | undefined, targetLocale: Locale): string {
	return localizePath(stripLocale(pathname), targetLocale);
}

export function languageAlternates(canonicalPath: string): {
	canonical: string;
	languages: Record<string, string>;
} {
	const normalized = stripLocale(canonicalPath);
	const enPath = localizePath(normalized, 'en');
	return {
		canonical: normalized,
		languages: {
			'es-AR': normalized,
			en: enPath,
			'x-default': normalized,
		},
	};
}
