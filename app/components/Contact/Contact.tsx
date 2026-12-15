import type { Dictionary } from '../../i18n/types';
import ScrambleText from '../ScrambleText';
import styles from './Contact.module.css';

export default function Contact({ copy }: { copy: Dictionary['contact'] }) {
	return (
		<section id="contacto" className={`section ${styles.contact}`} aria-labelledby="contacto-titulo" data-reveal="group">
			<h2 id="contacto-titulo" className="section-title">
				<span data-reveal-part="line">{copy.titleLine1}</span>{' '}
				<span data-reveal-part="line">{copy.titleLine2}</span>
			</h2>
			<div className={styles.copy} data-reveal-part="copy">
				<p>{copy.body}</p>
				<div className="actions">
					<a className="button button-primary" data-magnetic href="https://www.linkedin.com/in/laureano-rosales-6b3425239">
						<span className="magnetic-content">
							<ScrambleText>{copy.linkedinCta}</ScrambleText> <span aria-hidden="true">↗</span>
						</span>
					</a>
					<a className="button" data-magnetic href="https://github.com/Laureanorosales">
						<span className="magnetic-content">
							<ScrambleText>{copy.githubCta}</ScrambleText> <span aria-hidden="true">↗</span>
						</span>
					</a>
				</div>
			</div>
		</section>
	);
}
