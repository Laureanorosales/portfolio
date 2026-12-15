import { projects as baseProjects, type Project } from '../projects';
import { type Locale } from './config';
import { en } from './en';
import { es } from './es';
import { localizePath } from './routing';
import type { Dictionary } from './types';

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
	return dictionaries[locale];
}

export function getLocalizedProjects(locale: Locale): readonly Project[] {
	const dict = dictionaries[locale];
	return baseProjects.map(project => {
		const copy = dict.projects[project.id];
		return {
			...project,
			summary: copy.summary,
			image: project.image ? { ...project.image, alt: copy.imageAlt } : undefined,
			heroImage: project.heroImage
				? { ...project.heroImage, alt: copy.heroImageAlt ?? copy.imageAlt }
				: undefined,
			caseUrl: project.caseUrl ? (localizePath(project.caseUrl, locale) as Project['caseUrl']) : undefined,
			stack: copy.stack,
		};
	});
}

export function getLocalizedProject(id: Project['id'], locale: Locale): Project {
	const project = getLocalizedProjects(locale).find(entry => entry.id === id);
	if (!project) throw new Error(`Unknown project: ${id}`);
	return project;
}
