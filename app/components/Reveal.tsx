'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Reveal() {
	const pathname = usePathname();

	useEffect(() => {
		if (!('IntersectionObserver' in window)) return;

		const threshold = 0.08;
		const observer = new IntersectionObserver(entries => {
			for (const entry of entries) {
				if (entry.intersectionRatio < threshold) continue;
				entry.target.classList.add('revealed');
				observer.unobserve(entry.target);
			}
		}, { threshold });

		document.querySelectorAll('[data-reveal]:not(.revealed)').forEach(element => observer.observe(element));
		return () => observer.disconnect();
	}, [pathname]);

	return null;
}
