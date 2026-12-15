'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const targets = '[data-tilt], [data-magnetic]';
const motionProperties = ['--tilt-x', '--tilt-y', '--depth-x', '--depth-y', '--mag-x', '--mag-y'];
const clamp = (value: number) => Math.max(-1, Math.min(1, value));

export default function MotionInteractions() {
	const pathname = usePathname();

	useEffect(() => {
		const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
		const spotlight = document.querySelector<HTMLElement>('.global-spotlight');
		let active: HTMLElement | undefined;
		let sample: PointerEvent | undefined;
		let frame = 0;

		const clearActive = () => {
			if (active) for (const property of motionProperties) active.style.removeProperty(property);
			active = undefined;
		};

		const reset = () => {
			window.cancelAnimationFrame(frame);
			frame = 0;
			sample = undefined;
			clearActive();
			spotlight?.removeAttribute('data-active');
		};

		const update = () => {
			frame = 0;
			const event = sample;
			sample = undefined;
			if (!event) return;

			const element = event.target instanceof Element ? event.target.closest<HTMLElement>(targets) : null;
			const rect = element?.getBoundingClientRect();
			if (active !== element) clearActive();

			if (element && rect?.width && rect.height) {
				const x = clamp((event.clientX - rect.left) / rect.width * 2 - 1);
				const y = clamp((event.clientY - rect.top) / rect.height * 2 - 1);
				if (element.hasAttribute('data-tilt')) {
					element.style.setProperty('--tilt-x', `${-y * 7}deg`);
					element.style.setProperty('--tilt-y', `${x * 7}deg`);
					if (element.dataset.tilt === 'depth') {
						element.style.setProperty('--depth-x', `${x * 11}px`);
						element.style.setProperty('--depth-y', `${y * 8}px`);
					}
				} else {
					element.style.setProperty('--mag-x', `${x * 5}px`);
					element.style.setProperty('--mag-y', `${y * 3}px`);
				}
				active = element;
			}

			if (spotlight) {
				spotlight.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
				spotlight.setAttribute('data-active', '');
			}
		};

		const move = (event: PointerEvent) => {
			if (event.pointerType === 'touch') { reset(); return; }
			sample = event;
			if (!frame) frame = window.requestAnimationFrame(update);
		};

		const leave = (event: PointerEvent) => {
			if (!event.relatedTarget) reset();
		};

		const detach = () => {
			window.removeEventListener('pointermove', move);
			document.removeEventListener('pointerout', leave);
			window.removeEventListener('blur', reset);
			reset();
		};

		const sync = () => {
			detach();
			if (!media.matches) return;
			window.addEventListener('pointermove', move, { passive: true });
			document.addEventListener('pointerout', leave);
			window.addEventListener('blur', reset);
		};

		media.addEventListener('change', sync);
		sync();
		return () => {
			media.removeEventListener('change', sync);
			detach();
		};
	}, [pathname]);

	return null;
}
