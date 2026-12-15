import Link from 'next/link';
import type { Locale } from '../../i18n/config';
import { localizePath } from '../../i18n/routing';
import styles from './Footer.module.css';

export default function Footer({ locale }: { locale: Locale }) {
	return (
		<footer className={`container ${styles.footer}`}>
			<Link href={localizePath('/', locale)}>Laureano Rosales</Link>
			<span>© {new Date().getFullYear()}</span>
		</footer>
	);
}
