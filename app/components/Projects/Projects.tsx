import Image from 'next/image';
import Link from 'next/link';
import type { Dictionary } from '../../i18n/types';
import { formatProjectNumber, type Project } from '../../projects';
import TechnologyTags from '../TechnologyTags';
import GalleryControls from './GalleryControls';
import styles from './Projects.module.css';

const trackId = 'proyectos-galeria';
const wideImageSizes = '(min-width: 1740px) and (pointer: fine) 870px, (min-width: 1024px) and (pointer: fine) 51vw, (min-width: 1340px) 896px, (min-width: 768px) 68vw, 92vw';
const imageSizes: Record<string, string> = {
	'mi-medicacion': '(min-width: 600px) 395px, 74vw',
	'gifs-app': '(min-width: 720px) 530px, 80vw',
};

export default function Projects({
	projects,
	copy,
}: {
	projects: readonly Project[];
	copy: Dictionary['projectsSection'];
}) {
	return (
		<section className={styles.section} id="proyectos" aria-labelledby="proyectos-titulo">
			<div className={styles.header}>
				<h2 className="section-title" id="proyectos-titulo" data-reveal="line" data-text-fill>
					<span className="fill-ink">{copy.title}</span>
				</h2>
				<div className={styles.tools}>
					<GalleryControls trackId={trackId} labels={copy.controls} />
				</div>
			</div>
			<div className={styles.viewport}>
				<div className={styles.track} id={trackId}>
					<ol className={styles.list} role="list">
						{projects.map((project, index) => {
							const image = project.heroImage ?? project.image;
							const destination = project.caseUrl ?? project.demoUrl ?? project.repositoryUrl;
							const artwork = image && (
								<span className={styles.reveal} data-reveal-part="image">
									<span className={styles.plane}>
										<Image
											{...image}
											alt={image.alt}
											loading="lazy"
											sizes={imageSizes[project.id] ?? wideImageSizes}
										/>
									</span>
								</span>
							);
							return (
								<li className={styles.card} key={project.id} data-project={project.id} data-reveal="group">
									<article className={styles.project} aria-labelledby={`galeria-${project.id}`}>
										<div className={styles.copy}>
											<span className={styles.number} aria-hidden="true" data-reveal-part="copy">{formatProjectNumber(index)} /</span>
											<h3 id={`galeria-${project.id}`} data-reveal-part="copy">{project.title}</h3>
											<p data-reveal-part="copy">{project.summary}</p>
											<div className={styles.technologies} data-reveal-part="copy">
												<TechnologyTags technologies={project.mainTechnologies} label={copy.coreTechnologiesLabel} />
											</div>
											<div className={styles.links} data-reveal-part="copy">
												{project.caseUrl && <Link href={project.caseUrl}>{copy.readCase}</Link>}
												{project.demoUrl && <a href={project.demoUrl}>{copy.tryProjectPrefix} {project.title} <span aria-hidden="true">↗</span></a>}
												{project.repositoryUrl && <a href={project.repositoryUrl}>{copy.viewCode} <span aria-hidden="true">↗</span></a>}
											</div>
										</div>
										{artwork && (
											<figure className={styles.media} data-scroll-preview data-tilt>
												{destination ? (
													<Link className={styles.imageLink} href={destination} aria-label={`${copy.viewProjectAriaPrefix} ${project.title}`}>
														{artwork}
													</Link>
												) : artwork}
											</figure>
										)}
									</article>
								</li>
							);
						})}
					</ol>
				</div>
			</div>
		</section>
	);
}
