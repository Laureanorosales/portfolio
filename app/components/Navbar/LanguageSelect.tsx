'use client';

import type { MouseEvent } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { localeCookieName, type Locale } from '../../i18n/config';
import { stripLocale, switchLocalePath } from '../../i18n/routing';
import type { Dictionary } from '../../i18n/types';
import styles from './Navbar.module.css';

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export default function LanguageSelect({
	locale,
	copy,
}: {
	locale: Locale;
	copy: Dictionary['nav']['language'];
}) {
	const pathname = usePathname();
	const router = useRouter();
	const nextLocale: Locale = locale === 'es' ? 'en' : 'es';
	const basePath = stripLocale(pathname);
	const targetPath = switchLocalePath(pathname, nextLocale);
	const fallbackHref = nextLocale === 'es'
		? (basePath === '/' ? '/es' : `/es${basePath}`)
		: targetPath;

	function handleClick(event: MouseEvent<HTMLAnchorElement>) {
		if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		document.cookie = `${localeCookieName}=${nextLocale}; Path=/; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax`;
		const destination = `${targetPath}${window.location.search}${window.location.hash}`;
		router.push(destination, { scroll: false });
	}

	return (
		<a
			href={fallbackHref}
			hrefLang={nextLocale === 'es' ? 'es-AR' : 'en'}
			className={styles.localeButton}
			aria-label={copy.switchLabel}
			title={copy.tooltip}
			onClick={handleClick}
		>
			<span aria-hidden="true">{copy.code}</span>
		</a>
	);
}
