import type { MetadataRoute } from 'next';
import { siteUrl } from './i18n/config';
import { localizePath } from './i18n/routing';
import { projects } from './projects';

function localizedEntry(
	path: string,
	changeFrequency: 'monthly' | 'yearly',
	priority: number,
): MetadataRoute.Sitemap {
	const esUrl = `${siteUrl}${path === '/' ? '' : path}`;
	const enPath = localizePath(path, 'en');
	const enUrl = `${siteUrl}${enPath}`;
	const alternates = {
		languages: {
			'es-AR': esUrl,
			en: enUrl,
			'x-default': esUrl,
		},
	};
	return [
		{ url: esUrl, changeFrequency, priority, alternates },
		{ url: enUrl, changeFrequency, priority, alternates },
	];
}

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		...localizedEntry('/', 'monthly', 1),
		...projects.flatMap(project =>
			project.caseUrl ? localizedEntry(project.caseUrl, 'yearly', 0.8) : [],
		),
	];
}
