'use client';

import { useLayoutEffect, useRef, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Locale } from '../../i18n/config';
import { isHomePath, localizePath } from '../../i18n/routing';
import styles from './Navbar.module.css';

function scrollToStart(behavior: ScrollBehavior) {
	if (window.location.hash) {
		window.history.replaceState(null, '', window.location.pathname + window.location.search);
	}
	window.scrollTo({ top: 0, behavior });
}

export default function HomeLink({
	locale,
	label,
}: {
	locale: Locale;
	label: string;
}) {
	const pathname = usePathname();
	const returningHome = useRef(false);
	const isHome = isHomePath(pathname);
	const homePath = localizePath('/', locale);

	useLayoutEffect(() => {
		if (!isHome || !returningHome.current) return;
		returningHome.current = false;
		scrollToStart('instant');
	}, [isHome, pathname]);

	function handleClick(event: MouseEvent<HTMLAnchorElement>) {
		if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		if (!isHome) {
			returningHome.current = true;
			return;
		}

		event.preventDefault();
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		scrollToStart(reducedMotion ? 'instant' : 'smooth');
	}

	return (
		<Link className={styles.brand} href={homePath} scroll={false} onClick={handleClick} aria-label={label}>
			LR.
		</Link>
	);
}
