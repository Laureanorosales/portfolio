import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, getLocalizedProject } from '../../../i18n';
import { isLocale } from '../../../i18n/routing';
import ProjectCaseLayout, { ProjectCaseSection, projectCaseMetadata } from '../ProjectCaseLayout';
import styles from '../Case.module.css';

export async function generateMetadata({
	params,
}: {
	params: Promise<{ lang: string }>;
}): Promise<Metadata> {
	const { lang } = await params;
	if (!isLocale(lang)) return {};
	const project = getLocalizedProject('dtf-sheet', lang);
	const caseCopy = getDictionary(lang).cases['dtf-sheet'];
	const cover = {
		src: '/projects/dtf-sheet/multi-design-sheet-editor.webp',
		width: 1895,
		height: 907,
		alt: caseCopy.cover.alt,
		caption: caseCopy.cover.caption,
	};
	return projectCaseMetadata(
		project as typeof project & { caseUrl: NonNullable<typeof project.caseUrl> },
		lang,
		caseCopy.metaDescription,
		cover,
	);
}

export default async function DtfSheetPage({
	params,
}: {
	params: Promise<{ lang: string }>;
}) {
	const { lang } = await params;
	if (!isLocale(lang)) notFound();

	const project = getLocalizedProject('dtf-sheet', lang);
	const caseCopy = getDictionary(lang).cases['dtf-sheet'];
	const cover = {
		src: '/projects/dtf-sheet/multi-design-sheet-editor.webp',
		width: 1895,
		height: 907,
		alt: caseCopy.cover.alt,
		caption: caseCopy.cover.caption,
	};
	const gallery = [
		{ ...project.image!, caption: caseCopy.gallery[0] },
		{
			src: '/projects/dtf-sheet/layout-comparison.webp',
			width: 768,
			height: 834,
			alt: caseCopy.gallery[1].alt,
			caption: caseCopy.gallery[1].caption,
		},
		{ ...project.heroImage!, caption: caseCopy.gallery[2] },
		{
			src: '/projects/dtf-sheet/single-design-editor.webp',
			width: 1905,
			height: 909,
			alt: caseCopy.gallery[3].alt,
			caption: caseCopy.gallery[3].caption,
		},
		{
			src: '/projects/dtf-sheet/layout-comparison.webp',
			width: 768,
			height: 834,
			alt: caseCopy.gallery[4].alt,
			caption: caseCopy.gallery[4].caption,
		},
		{
			src: '/projects/dtf-sheet/sheet-configuration.webp',
			width: 312,
			height: 732,
			alt: caseCopy.gallery[5].alt,
			caption: caseCopy.gallery[5].caption,
		},
	];

	return (
		<ProjectCaseLayout
			locale={lang}
			project={project as typeof project & { caseUrl: NonNullable<typeof project.caseUrl> }}
			cover={cover}
			gallery={gallery}
			intro={caseCopy.intro}
		>
			<ProjectCaseSection titleId="problema" title={caseCopy.problem.title}>
				<p>{caseCopy.problem.body}</p>
			</ProjectCaseSection>

			<section className="section" aria-labelledby="solucion">
				<h2 className="section-title" id="solucion" data-reveal>{caseCopy.solution.title}</h2>
				<ol className={styles.steps}>
					{caseCopy.solution.steps.map(step => (
						<li key={step.title}>
							<h3>{step.title}</h3>
							<p>{step.body}</p>
						</li>
					))}
				</ol>
			</section>

			<ProjectCaseSection titleId="participacion" title={caseCopy.involvement.title} anchor="proceso">
				<p>{caseCopy.involvement.p1}</p>
				<p>{caseCopy.involvement.p2}</p>
				<h3>{caseCopy.involvement.aiSubtitle}</h3>
				<p>{caseCopy.involvement.aiBody}</p>
			</ProjectCaseSection>

			<ProjectCaseSection titleId="decisiones" title={caseCopy.decisions.title}>
				<p>{caseCopy.decisions.p1}</p>
				<p>{caseCopy.decisions.p2}</p>
			</ProjectCaseSection>
		</ProjectCaseLayout>
	);
}
