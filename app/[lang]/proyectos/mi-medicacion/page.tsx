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
	const project = getLocalizedProject('mi-medicacion', lang);
	return projectCaseMetadata(
		project as typeof project & { caseUrl: NonNullable<typeof project.caseUrl> },
		lang,
	);
}

export default async function MedicationPage({
	params,
}: {
	params: Promise<{ lang: string }>;
}) {
	const { lang } = await params;
	if (!isLocale(lang)) notFound();

	const project = getLocalizedProject('mi-medicacion', lang);
	const caseCopy = getDictionary(lang).cases['mi-medicacion'];

	return (
		<ProjectCaseLayout
			locale={lang}
			project={project as typeof project & { caseUrl: NonNullable<typeof project.caseUrl> }}
			cover={{ ...project.image!, caption: caseCopy.coverCaption }}
		>
			<ProjectCaseSection titleId="problema" title={caseCopy.problem.title}>
				<p>{caseCopy.problem.body}</p>
			</ProjectCaseSection>
			<ProjectCaseSection titleId="seguimiento" title={caseCopy.tracking.title}>
				<ul>
					{caseCopy.tracking.items.map(item => <li key={item}>{item}</li>)}
				</ul>
			</ProjectCaseSection>
			<ProjectCaseSection titleId="decisiones" title={caseCopy.decisions.title}>
				<p>{caseCopy.decisions.p1}</p>
				<p>{caseCopy.decisions.p2}</p>
			</ProjectCaseSection>
		</ProjectCaseLayout>
	);
}
