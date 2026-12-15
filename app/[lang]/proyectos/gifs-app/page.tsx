import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, getLocalizedProject } from '../../../i18n';
import { isLocale } from '../../../i18n/routing';
import ProjectCaseLayout, { ProjectCaseSection, projectCaseMetadata } from '../ProjectCaseLayout';

export async function generateMetadata({
	params,
}: {
	params: Promise<{ lang: string }>;
}): Promise<Metadata> {
	const { lang } = await params;
	if (!isLocale(lang)) return {};
	const project = getLocalizedProject('gifs-app', lang);
	return projectCaseMetadata(
		project as typeof project & { caseUrl: NonNullable<typeof project.caseUrl> },
		lang,
	);
}

export default async function GifsAppPage({
	params,
}: {
	params: Promise<{ lang: string }>;
}) {
	const { lang } = await params;
	if (!isLocale(lang)) notFound();

	const project = getLocalizedProject('gifs-app', lang);
	const caseCopy = getDictionary(lang).cases['gifs-app'];

	return (
		<ProjectCaseLayout
			locale={lang}
			project={project as typeof project & { caseUrl: NonNullable<typeof project.caseUrl> }}
		>
			<ProjectCaseSection titleId="practica" title={caseCopy.practice.title}>
				<p>{caseCopy.practice.body}</p>
			</ProjectCaseSection>
		</ProjectCaseLayout>
	);
}
