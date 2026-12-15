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
	const project = getLocalizedProject('motor-explorer-3d', lang);
	return projectCaseMetadata(
		project as typeof project & { caseUrl: NonNullable<typeof project.caseUrl> },
		lang,
	);
}

export default async function MotorExplorerPage({
	params,
}: {
	params: Promise<{ lang: string }>;
}) {
	const { lang } = await params;
	if (!isLocale(lang)) notFound();

	const project = getLocalizedProject('motor-explorer-3d', lang);
	const caseCopy = getDictionary(lang).cases['motor-explorer-3d'];
	const gallery = [
		{
			src: '/projects/motor-explorer-3d/engine-catalog.webp',
			width: 1073,
			height: 910,
			alt: caseCopy.gallery[0].alt,
			caption: caseCopy.gallery[0].caption,
		},
		{
			src: '/projects/motor-explorer-3d/technical-blueprint.webp',
			width: 1063,
			height: 895,
			alt: caseCopy.gallery[1].alt,
			caption: caseCopy.gallery[1].caption,
		},
		{
			src: '/projects/motor-explorer-3d/dohc-engine-simulator.webp',
			width: 1057,
			height: 907,
			alt: caseCopy.gallery[2].alt,
			caption: caseCopy.gallery[2].caption,
		},
		{
			src: '/projects/motor-explorer-3d/turbocharger-close-up.webp',
			width: 1123,
			height: 895,
			alt: caseCopy.gallery[3].alt,
			caption: caseCopy.gallery[3].caption,
		},
	];

	return (
		<ProjectCaseLayout
			locale={lang}
			project={project as typeof project & { caseUrl: NonNullable<typeof project.caseUrl> }}
			gallery={gallery}
		>
			<ProjectCaseSection titleId="problema" title={caseCopy.problem.title}>
				<p>{caseCopy.problem.body}</p>
			</ProjectCaseSection>
			<ProjectCaseSection titleId="exploracion" title={caseCopy.exploration.title}>
				<ul>
					{caseCopy.exploration.items.map(item => <li key={item}>{item}</li>)}
				</ul>
			</ProjectCaseSection>
			<ProjectCaseSection titleId="decisiones" title={caseCopy.decisions.title}>
				<p>{caseCopy.decisions.body}</p>
			</ProjectCaseSection>
		</ProjectCaseLayout>
	);
}
