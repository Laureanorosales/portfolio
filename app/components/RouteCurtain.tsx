'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { stripLocale } from '../i18n/routing';
import { formatProjectNumber, projects } from '../projects';
import styles from './RouteCurtain.module.css';

export default function RouteCurtain() {
	const pathname = usePathname();
	const previous = useRef(pathname);
	const curtain = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const from = previous.current;
		previous.current = pathname;
		if (from === pathname) return;

		const fromBase = stripLocale(from);
		const toBase = stripLocale(pathname);
		// Skip the route curtain when only the locale changed on the same page.
		if (fromBase === toBase) return;

		const caseIndex = projects.findIndex(project => project.caseUrl === toBase);
		const returning = toBase === '/' && projects.some(project => project.caseUrl === fromBase);
		const element = curtain.current;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (!element?.animate || (caseIndex < 0 && !returning) || reduced.matches) return;

		const duration = window.matchMedia('(max-width: 767px)').matches ? 480 : 620;
		const label = element.querySelector('span');
		if (label) label.textContent = caseIndex < 0 ? 'LR.' : `${formatProjectNumber(caseIndex)} / ${projects[caseIndex].title}`;
		element.classList.add(styles.active);
		const animation = element.animate([
			{ transform: 'translate3d(0, 101%, 0)', offset: 0 },
			{ transform: 'translate3d(0, 0, 0)', offset: .36 },
			{ transform: 'translate3d(0, 0, 0)', offset: .58 },
			{ transform: 'translate3d(0, -101%, 0)', offset: 1 },
		], { duration, easing: 'cubic-bezier(.74, 0, .26, 1)', fill: 'both' });

		const clear = () => {
			window.clearTimeout(timer);
			reduced.removeEventListener('change', preferenceChanged);
			animation.onfinish = null;
			animation.cancel();
			element.classList.remove(styles.active);
		};
		const preferenceChanged = () => { if (reduced.matches) clear(); };
		animation.onfinish = clear;
		reduced.addEventListener('change', preferenceChanged);
		const timer = window.setTimeout(clear, duration + 100);
		return clear;
	}, [pathname]);

	return <div ref={curtain} className={styles.curtain} aria-hidden="true"><span /></div>;
}
