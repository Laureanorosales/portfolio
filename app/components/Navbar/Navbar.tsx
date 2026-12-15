import type { Locale } from '../../i18n/config';
import type { Dictionary } from '../../i18n/types';
import ActiveSectionNav from './ActiveSectionNav';
import HomeLink from './HomeLink';
import LanguageSelect from './LanguageSelect';
import styles from './Navbar.module.css';

export default function Navbar({
	locale,
	nav,
}: {
	locale: Locale;
	nav: Dictionary['nav'];
}) {
	const items = [
		{ id: 'proyectos', label: nav.projects },
		{ id: 'skills', label: nav.profile },
		{ id: 'contacto', label: nav.contact },
	] as const;

	return (
		<header className={styles.header}>
			<div className={styles.inner}>
				<HomeLink locale={locale} label={nav.homeAriaLabel} />
				<ActiveSectionNav locale={locale} ariaLabel={nav.ariaLabel} items={items} />
				<LanguageSelect locale={locale} copy={nav.language} />
			</div>
		</header>
	);
}
