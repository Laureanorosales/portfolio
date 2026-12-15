import styles from './TechnologyTags.module.css';

export default function TechnologyTags({
	technologies,
	label,
}: {
	technologies: readonly string[];
	label: string;
}) {
	return (
		<ul className={styles.tags} aria-label={label} role="list">
			{technologies.map(technology => <li key={technology}>{technology}</li>)}
		</ul>
	);
}
