'use client';

import { useEffect, useState } from 'react';
import type { Dictionary } from '../../i18n/types';
import { formatProjectNumber } from '../../projects';
import styles from './Projects.module.css';

const horizontal = '(min-width: 1024px) and (pointer: fine)';
const edgeTolerance = 2;

function projectStops(cards: readonly HTMLElement[], limit: number) {
	const start = cards[0]?.offsetLeft ?? 0;
	return cards.map(card => Math.min(limit, card.offsetLeft - start));
}

export default function GalleryControls({
	trackId,
	labels,
}: {
	trackId: string;
	labels: Dictionary['projectsSection']['controls'];
}) {
	const [position, setPosition] = useState<{ progress: number; active: number; count: number } | null>(null);

	useEffect(() => {
		const track = document.getElementById(trackId);
		if (!track) return;

		const media = window.matchMedia(horizontal);
		const cards = [...track.querySelectorAll<HTMLElement>('[data-project]')];
		if (!cards.length) return;
		let frame = 0;

		const sync = () => {
			frame = 0;
			const limit = track.scrollWidth - track.clientWidth;
			if (!media.matches || limit <= edgeTolerance) {
				setPosition(null);
				return;
			}
			const left = track.scrollLeft;
			const percent = Math.round(left * 100 / limit);
			const progress = left <= edgeTolerance ? 0 : limit - left <= edgeTolerance ? 100 : Math.min(99, Math.max(1, percent));
			const points = projectStops(cards, limit);
			const active = points.reduce((nearest, stop, index) => (
				Math.abs(stop - left) < Math.abs(points[nearest] - left) ? index : nearest
			), 0);
			setPosition(current => current?.progress === progress && current.active === active
				? current
				: { progress, active, count: cards.length });
		};
		const schedule = () => {
			if (!frame) frame = window.requestAnimationFrame(sync);
		};
		const keepInView = (event: FocusEvent) => {
			const card = (event.target as HTMLElement).closest<HTMLElement>('[data-project]');
			if (!media.matches || !card) return;

			const start = card.offsetLeft - cards[0].offsetLeft;
			if (start < track.scrollLeft - edgeTolerance || start + card.offsetWidth > track.scrollLeft + track.clientWidth + edgeTolerance) {
				track.scrollTo({ left: start, behavior: 'instant' });
			}
		};

		const resize = 'ResizeObserver' in window ? new ResizeObserver(schedule) : null;
		resize?.observe(track);
		cards.forEach(card => resize?.observe(card));
		if (!resize) window.addEventListener('resize', schedule);
		media.addEventListener('change', schedule);
		track.addEventListener('scroll', schedule, { passive: true });
		track.addEventListener('focusin', keepInView);
		schedule();

		return () => {
			window.cancelAnimationFrame(frame);
			resize?.disconnect();
			if (!resize) window.removeEventListener('resize', schedule);
			media.removeEventListener('change', schedule);
			track.removeEventListener('scroll', schedule);
			track.removeEventListener('focusin', keepInView);
		};
	}, [trackId]);

	function move(direction: -1 | 1) {
		const track = document.getElementById(trackId);
		if (!track) return;

		const limit = track.scrollWidth - track.clientWidth;
		const left = track.scrollLeft;
		const cards = [...track.querySelectorAll<HTMLElement>('[data-project]')];
		const points = projectStops(cards, limit);
		const target = direction === 1
			? points.find(point => point > left + edgeTolerance) ?? limit
			: points.reverse().find(point => point < left - edgeTolerance) ?? 0;
		if (Math.abs(target - left) > edgeTolerance) track.scrollTo({ left: target });
	}

	if (position === null) return null;
	const { progress, active, count } = position;

	return (
		<div className={styles.controls} role="group" aria-label={labels.groupLabel}>
			<div className={styles.readout}>
				<span className={styles.counter} aria-live="polite" aria-atomic="true">
					<span className="sr-only">{labels.projectSrPrefix}</span>{formatProjectNumber(active)} / {String(count).padStart(2, '0')}
				</span>
				<progress className={styles.progress} max={100} value={progress} aria-label={labels.progressLabel} />
			</div>
			<button type="button" aria-label={labels.previousLabel} aria-controls={trackId} aria-disabled={progress === 0} onClick={() => move(-1)}>
				<span aria-hidden="true">←</span>
			</button>
			<button type="button" aria-label={labels.nextLabel} aria-controls={trackId} aria-disabled={progress === 100} onClick={() => move(1)}>
				<span aria-hidden="true">→</span>
			</button>
		</div>
	);
}
