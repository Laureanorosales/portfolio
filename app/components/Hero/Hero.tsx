import { cvUrl } from '../../cv';
import type { Locale } from '../../i18n/config';
import type { Dictionary } from '../../i18n/types';
import ScrambleText from '../ScrambleText';
import HeroOrbit from './HeroOrbit';
import HeroProjectCards from './HeroProjectCards';
import styles from './Hero.module.css';

export default function Hero({
	locale,
	hasCv,
	dict,
}: {
	locale: Locale;
	hasCv: boolean;
	dict: Dictionary;
}) {
	const { hero, meta } = dict;
	return (
		<section className={styles.hero} aria-labelledby="nombre">
			<span className={styles.introMark} aria-hidden="true">LR</span>
			<div className={styles.content}>
				<p className={styles.availability}><span aria-hidden="true" /> {hero.availability}</p>
				<div className={styles.headline}>
					<HeroOrbit />
					<h1 id="nombre" className={styles.name}><span><span>LAUREANO</span></span><span><span>ROSALES</span></span></h1>
				</div>
				<div className={styles.bottom}>
					<p className={styles.intro}>
						{locale === 'es' ? <span lang="en">{meta.professionalTitle}</span> : meta.professionalTitle}
						<br />
						{meta.professionalDescription}
					</p>
					<div className={styles.actions}>
						<a href="#proyectos" data-magnetic>
							<span className="magnetic-content">
								<ScrambleText>{hero.exploreProjects}</ScrambleText> <span aria-hidden="true">↓</span>
							</span>
						</a>
						<a href="https://github.com/Laureanorosales">{hero.github} <span aria-hidden="true">↗</span></a>
						{hasCv
							? <a href={cvUrl} download>{hero.downloadCv} <span aria-hidden="true">↓</span></a>
							: <button type="button" disabled>{hero.cvUnavailable}</button>}
					</div>
				</div>
				<HeroProjectCards />
			</div>
			<a href="#proyectos" className={styles.scroll}>{hero.scrollHint} <span aria-hidden="true">↓</span></a>
		</section>
	);
}
