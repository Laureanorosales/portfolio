'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '../../i18n/config';
import { isHomePath, localizePath, stripLocale } from '../../i18n/routing';
import ScrambleText from '../ScrambleText';
import styles from './Navbar.module.css';

type NavItem = {
	readonly id: 'proyectos' | 'skills' | 'contacto';
	readonly label: string;
};

export default function ActiveSectionNav({
	locale,
	ariaLabel,
	items,
}: {
	locale: Locale;
	ariaLabel: string;
	items: readonly NavItem[];
}) {
	const pathname = usePathname();
	const nav = useRef<HTMLElement>(null);
	const [homeSection, setHomeSection] = useState<string>();
	const isHome = isHomePath(pathname);
	const basePath = stripLocale(pathname);
	const homePath = localizePath('/', locale);
	const activeSection = isHome ? homeSection : basePath.startsWith('/proyectos/') ? 'proyectos' : undefined;
	const activeIndex = items.findIndex(section => section.id === activeSection);

	useEffect(() => {
		if (!isHome) return;

		const header = nav.current?.closest('header');
		const targets = items
			.map(({ id }) => document.getElementById(id))
			.filter((section): section is HTMLElement => section !== null)
			.reverse();
		if (!header || !targets.length) return;

		if (typeof window.IntersectionObserver !== 'function') {
			const updateFromHash = () => setHomeSection(window.location.hash.slice(1));
			updateFromHash();
			window.addEventListener('hashchange', updateFromHash);
			return () => window.removeEventListener('hashchange', updateFromHash);
		}

		let observer: IntersectionObserver | undefined;

		const observe = () => {
			observer?.disconnect();
			const viewport = document.documentElement.clientHeight;
			if (viewport < 1) return;
			const top = Math.max(0, Math.min(Math.ceil(header.getBoundingClientRect().bottom), viewport - 1));
			// Keep the last section in range when a fragment reaches the end of a tall viewport.
			const bottom = Math.min(Math.round((viewport - top) * .4), targets[0].offsetHeight);
			const intersecting = new Set<Element>();

			observer = new IntersectionObserver(entries => {
				for (const entry of entries) {
					if (entry.isIntersecting) intersecting.add(entry.target);
					else intersecting.delete(entry.target);
				}
				setHomeSection(targets.find(section => intersecting.has(section))?.id);
			}, { rootMargin: `-${top}px 0px -${bottom}px 0px` });

			for (const target of targets) observer.observe(target);
		};

		observe();
		window.addEventListener('resize', observe);
		return () => {
			observer?.disconnect();
			window.removeEventListener('resize', observe);
		};
	}, [isHome, items]);

	return (
		<nav ref={nav} aria-label={ariaLabel} className={styles.nav} data-active={activeIndex < 0 ? undefined : activeIndex}>
			<span className={styles.indicator} aria-hidden="true" />
			{items.map(({ id, label }) => (
				<a key={id} href={isHome ? `#${id}` : `${homePath}#${id}`} aria-current={id === activeSection ? 'location' : undefined}>
					<ScrambleText>{label}</ScrambleText>
				</a>
			))}
		</nav>
	);
}
