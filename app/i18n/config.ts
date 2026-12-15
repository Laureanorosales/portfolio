export const locales = ['es', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';
export const localeCookieName = 'portfolio-locale';
export const siteUrl = 'https://laureanorosalesportfolio.vercel.app';

export const htmlLang: Record<Locale, string> = {
	es: 'es-AR',
	en: 'en',
};

export const ogLocale: Record<Locale, string> = {
	es: 'es_AR',
	en: 'en_US',
};
