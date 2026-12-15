'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
	CASE_BG,
	CHROMATIC_STOPS,
	applyPaletteToRoot,
	interpolateBg,
	resolvePalette,
} from '../chromatic';
import { isHomePath } from '../i18n/routing';

const sectionStops = [
	{ id: 'proyectos', bg: CHROMATIC_STOPS.projects },
	{ id: 'skills', bg: CHROMATIC_STOPS.profile },
	{ id: 'contacto', bg: CHROMATIC_STOPS.contact },
] as const;

// Scroll work is scheduled only in response to scroll or resize, never in a continuous loop.
export default function ScrollMotion() {
	const pathname = usePathname();

	useEffect(() => {
		const root = document.documentElement;
		const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
		const nativeTimeline = CSS.supports('animation-timeline: view()') && CSS.supports('animation-range: entry 0% exit 100%');
		const canClipText = CSS.supports('background-clip: text') || CSS.supports('-webkit-background-clip: text');
		const headings = nativeTimeline ? [] : Array.from(document.querySelectorAll<HTMLElement>('[data-text-fill]'));
		const previews = nativeTimeline ? [] : Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-preview]'));

		let appliedBg = -1;
		const applyBg = (bg: number) => {
			if (bg === appliedBg) return;
			appliedBg = bg;
			applyPaletteToRoot(root, resolvePalette(bg));
		};

		const clearFallbacks = () => {
			for (const element of [...headings, ...previews]) {
				element.removeAttribute('data-scroll-fallback');
				element.style.removeProperty('--scroll-fill');
				element.style.removeProperty('--scroll-drift');
			}
		};

		const updateFallbacks = () => {
			if (nativeTimeline || !motion.matches) return;
			const height = window.innerHeight;
			for (const element of [...headings, ...previews]) {
				const preview = element.hasAttribute('data-scroll-preview');
				if (!preview && !canClipText) continue;
				const rect = element.getBoundingClientRect();
				element.setAttribute('data-scroll-fallback', '');
				if (preview) {
					const progress = Math.max(0, Math.min(1, (height - rect.top) / (height + rect.height)));
					element.style.setProperty('--scroll-drift', `${(progress - .5) * 3}%`);
				} else {
					const travel = element.dataset.textFill === 'profile' ? Math.max(rect.height, height * .32) : rect.height;
					const value = Math.max(0, Math.min(1, (height - rect.top) / Math.max(1, travel)));
					element.style.setProperty('--scroll-fill', `${(1 - value) * 100}%`);
				}
			}
		};

		const sections = isHomePath(pathname)
			? sectionStops.map(({ id, bg }) => ({ id, bg, element: document.getElementById(id) }))
			: [];
		const hasHomeStops = sections.length === 3 && sections.every(section => section.element !== null);

		if (!hasHomeStops) {
			applyBg(CASE_BG);
			if (nativeTimeline) return;

			let fallbackFrame = 0;
			const scheduleFallback = () => {
				if (motion.matches && !fallbackFrame) {
					fallbackFrame = window.requestAnimationFrame(() => {
						fallbackFrame = 0;
						updateFallbacks();
					});
				}
			};
			const syncFallback = () => {
				if (!motion.matches) {
					window.cancelAnimationFrame(fallbackFrame);
					fallbackFrame = 0;
					clearFallbacks();
				} else {
					scheduleFallback();
				}
			};
			window.addEventListener('scroll', scheduleFallback, { passive: true });
			window.addEventListener('resize', scheduleFallback, { passive: true });
			motion.addEventListener('change', syncFallback);
			syncFallback();
			return () => {
				window.cancelAnimationFrame(fallbackFrame);
				window.removeEventListener('scroll', scheduleFallback);
				window.removeEventListener('resize', scheduleFallback);
				motion.removeEventListener('change', syncFallback);
				clearFallbacks();
			};
		}

		const [projectsEl, skillsEl, contactEl] = sections.map(section => section.element!);
		const reversedStops = [...sections].reverse();
		let anchors: [number, number, number, number] = [0, 1, 2, 3];
		let frame = 0;
		let reducedObserver: IntersectionObserver | undefined;

		const measureAnchors = () => {
			const vh = window.innerHeight || 1;
			const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
			if (maxScroll <= 0) {
				anchors = [0, 0, 0, 0];
				return;
			}
			const scrollY = window.scrollY;
			const projectsTop = projectsEl.getBoundingClientRect().top + scrollY;
			const skillsTop = skillsEl.getBoundingClientRect().top + scrollY;
			const contactTop = contactEl.getBoundingClientRect().top + scrollY;

			const a1 = Math.max(1, Math.min(maxScroll, Math.round(projectsTop - vh * 0.35)));
			const a2 = Math.max(a1 + 1, Math.min(maxScroll, Math.round(skillsTop - vh * 0.35)));
			const a3 = Math.max(a2 + 1, Math.min(maxScroll, Math.round(contactTop - vh * 0.38)));
			anchors = [0, a1, a2, a3];
		};

		const applyDiscreteStop = () => {
			const threshold = window.scrollY + window.innerHeight * 0.4;
			const projectsTop = projectsEl.getBoundingClientRect().top + window.scrollY;
			const skillsTop = skillsEl.getBoundingClientRect().top + window.scrollY;
			const contactTop = contactEl.getBoundingClientRect().top + window.scrollY;
			if (threshold >= contactTop) applyBg(CHROMATIC_STOPS.contact);
			else if (threshold >= skillsTop) applyBg(CHROMATIC_STOPS.profile);
			else if (threshold >= projectsTop) applyBg(CHROMATIC_STOPS.projects);
			else applyBg(CHROMATIC_STOPS.hero);
		};

		const updateContinuous = () => {
			frame = 0;
			if (!motion.matches) return;
			applyBg(interpolateBg(window.scrollY, anchors));
			updateFallbacks();
		};

		const schedule = () => {
			if (motion.matches && !frame) {
				frame = window.requestAnimationFrame(updateContinuous);
			}
		};

		const onResize = () => {
			measureAnchors();
			if (motion.matches) schedule();
			else applyDiscreteStop();
		};

		const detachReducedObserver = () => {
			reducedObserver?.disconnect();
			reducedObserver = undefined;
		};

		const attachReducedObserver = () => {
			detachReducedObserver();
			applyDiscreteStop();
			if (typeof window.IntersectionObserver !== 'function') return;
			const intersecting = new Set<Element>();
			reducedObserver = new IntersectionObserver(entries => {
				for (const entry of entries) {
					if (entry.isIntersecting) intersecting.add(entry.target);
					else intersecting.delete(entry.target);
				}
				const active = reversedStops.find(stop => stop.element && intersecting.has(stop.element));
				applyBg(active ? active.bg : CHROMATIC_STOPS.hero);
			}, { rootMargin: '-25% 0px -35% 0px' });

			for (const stop of sections) {
				if (stop.element) reducedObserver.observe(stop.element);
			}
		};

		const syncMode = () => {
			window.cancelAnimationFrame(frame);
			frame = 0;
			measureAnchors();
			if (motion.matches) {
				detachReducedObserver();
				schedule();
			} else {
				clearFallbacks();
				attachReducedObserver();
			}
		};

		const main = document.querySelector('main');
		const resizeObserver = typeof window.ResizeObserver === 'function' && main
			? new ResizeObserver(onResize)
			: null;
		resizeObserver?.observe(main!);

		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', onResize, { passive: true });
		motion.addEventListener('change', syncMode);
		syncMode();

		return () => {
			window.cancelAnimationFrame(frame);
			detachReducedObserver();
			resizeObserver?.disconnect();
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', onResize);
			motion.removeEventListener('change', syncMode);
			clearFallbacks();
		};
	}, [pathname]);

	return null;
}
