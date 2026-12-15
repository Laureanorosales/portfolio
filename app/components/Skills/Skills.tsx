import Link from 'next/link';
import type { Locale } from '../../i18n/config';
import { localizePath } from '../../i18n/routing';
import type { Dictionary } from '../../i18n/types';
import { dtfSheet } from '../../projects';
import styles from './Skills.module.css';

export default function Skills({
	locale,
	copy,
}: {
	locale: Locale;
	copy: Dictionary['skills'];
}) {
	const processHref = `${localizePath(dtfSheet.caseUrl, locale)}#proceso`;
	return (
		<section id="skills" className="section" aria-labelledby="perfil">
			<div className={styles.heading} data-reveal="group">
				<h2 id="perfil" className="section-title" data-reveal-part="line" data-text-fill="profile">
					<span className="fill-ink">{copy.title}</span>
				</h2>
				<p data-reveal-part="copy">{copy.subtitle}</p>
			</div>
			<div className={styles.grid}>
				<article className={styles.frontend} data-reveal>
					<h3>{copy.frontend.title}</h3>
					<p>{copy.frontend.body}</p>
					<div className={styles.tags}><span>JavaScript</span><span>React</span><span>Next.js</span><span>CSS</span></div>
				</article>
				<article data-reveal>
					<h3>{copy.ai.title}</h3>
					<p>{copy.ai.body}</p>
					<Link href={processHref}>{copy.ai.cta}</Link>
				</article>
				<article data-reveal>
					<h3>{copy.excel.title}</h3>
					<p>{copy.excel.body}</p>
				</article>
				<article data-reveal>
					<h3>{copy.design.title}</h3>
					<p>{copy.design.body}</p>
				</article>
			</div>
		</section>
	);
}
