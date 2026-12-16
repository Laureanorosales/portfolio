import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import TechnologyTags from '../../components/TechnologyTags';
import { ogLocale, type Locale } from '../../i18n/config';
import { getDictionary, getLocalizedProjects } from '../../i18n';
import { languageAlternates, localizePath } from '../../i18n/routing';
import { formatProjectNumber, type Project, type ProjectImage } from '../../projects';
import styles from './Case.module.css';

type CaseProject = Project & { caseUrl: NonNullable<Project['caseUrl']> };
type CaseImage = ProjectImage & { caption?: string };

export function projectCaseMetadata(
	project: CaseProject,
	locale: Locale,
	description = project.summary,
	image = project.image,
): Metadata {
	const title = `${project.title} | Laureano Rosales`;
	const canonical = localizePath(project.caseUrl, locale);
	const { languages } = languageAlternates(project.caseUrl);
	const images = image && [{ url: image.src, width: image.width, height: image.height, alt: image.alt }];
	return {
		title: project.title,
		description,
		alternates: { canonical, languages },
		openGraph: {
			type: 'article',
			locale: ogLocale[locale],
			alternateLocale: locale === 'es' ? ogLocale.en : ogLocale.es,
			title,
			description,
			url: canonical,
			images,
		},
		twitter: { card: 'summary_large_image', title, description, images: image && [image.src] },
	};
}

export function ProjectCaseSection({ titleId, title, anchor, children }: {
	titleId: string;
	title: string;
	anchor?: string;
	children: ReactNode;
}) {
	return (
		<section className={`section ${styles.split}`} id={anchor} aria-labelledby={titleId}>
			<h2 className="section-title" id={titleId} data-reveal>{title}</h2>
			<div className={styles.prose}>{children}</div>
		</section>
	);
}

function CaseFigure({ image, cover = false }: { image: CaseImage; cover?: boolean }) {
	const { caption, ...asset } = image;
	const narrow = asset.width < asset.height * .75;
	const sizes = narrow
		? '(min-width: 375px) 320px, 90vw'
		: '(min-width: 1740px) 880px, (min-width: 1024px) 52vw, 92vw';
	return (
		<figure className={styles.figure} data-narrow={narrow || undefined} data-reveal>
			<Image {...asset} alt={asset.alt} sizes={sizes} loading={cover ? 'eager' : 'lazy'} />
			{caption && <figcaption>{caption}</figcaption>}
		</figure>
	);
}

export default function ProjectCaseLayout({
	locale,
	project,
	intro = project.summary,
	cover = project.image,
	gallery,
	children,
}: {
	locale: Locale;
	project: CaseProject;
	intro?: string;
	cover?: CaseImage;
	gallery?: readonly CaseImage[];
	children: ReactNode;
}) {
	const dict = getDictionary(locale);
	const copy = dict.caseLayout;
	const localizedProjects = getLocalizedProjects(locale);
	const index = localizedProjects.findIndex(entry => entry.id === project.id);
	const next = localizedProjects.slice(index + 1).find(entry => entry.caseUrl)
		?? localizedProjects.find(entry => entry.caseUrl);
	const homePath = localizePath('/', locale);
	const projectsHref = `${homePath}#proyectos`;
	const contactHref = `${homePath}#contacto`;

	return (
		<article className={`container ${styles.article}`} data-project-case={project.id}>
			<header className={styles.intro}>
				<div className={styles.lead}>
					<a href={projectsHref}>{copy.backToProjects}</a>
					<span className={styles.number} aria-hidden="true">{formatProjectNumber(index)} /</span>
					<h1>{project.title}</h1>
					<p>{intro}</p>
					<TechnologyTags
						technologies={project.mainTechnologies}
						label={dict.projectsSection.coreTechnologiesLabel}
					/>
					<div className="actions">
						{project.demoUrl && (
							<a className="button button-primary" href={project.demoUrl}>
								{copy.openApp} <span aria-hidden="true">↗</span>
							</a>
						)}
						{project.repositoryUrl && (
							<a className="button" href={project.repositoryUrl}>
								{copy.viewCode} <span aria-hidden="true">↗</span>
							</a>
						)}
					</div>
				</div>
				{cover && <CaseFigure image={cover} cover />}
			</header>
			{children}
			{gallery && gallery.length > 0 && (
				<section className="section" aria-labelledby="capturas-titulo">
					<h2 className="section-title" id="capturas-titulo" data-reveal>{copy.viewsTitle}</h2>
					<div className={styles.details}>
						{gallery.map((image, index) => <CaseFigure image={image} key={`${image.src}-${index}`} />)}
					</div>
				</section>
			)}
			<ProjectCaseSection titleId="stack-titulo" title={copy.stackTitle}>
				<dl className={styles.stack}>
					{project.stack.map(({ label, technologies }) => (
						<div key={label}>
							<dt>{label}</dt>
							<dd>{technologies.join(' · ')}</dd>
						</div>
					))}
				</dl>
			</ProjectCaseSection>
			<nav aria-label={copy.continueNavLabel} className={`section ${styles.continue}`}>
				<div className={styles.returnLinks}>
					<a href={projectsHref}>{copy.viewProjects}</a>
					<a href={contactHref}>{copy.contact}</a>
				</div>
				{next?.caseUrl && next.id !== project.id && (
					<div className={styles.next}>
						<span className={styles.number}>{copy.nextProject}</span>
						<Link href={next.caseUrl}>{next.title} <span aria-hidden="true">→</span></Link>
					</div>
				)}
			</nav>
		</article>
	);
}
