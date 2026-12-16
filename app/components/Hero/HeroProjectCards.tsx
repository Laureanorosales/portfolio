import { getImageProps } from 'next/image';
import { dtfSheet, projects } from '../../projects';
import styles from './HeroProjectCards.module.css';

const desktop = '(min-width: 1024px)';
const planes = [
	{ className: styles.primary, sizes: '(min-width: 1600px) 480px, 31vw' },
	{ className: styles.motor, sizes: '(min-width: 1600px) 400px, 26vw' },
	{ className: styles.medication, sizes: '(min-width: 1600px) 212px, 14vw' },
];
const transparentPixel = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export default function HeroProjectCards() {
	const { props: mobile } = getImageProps({
		...dtfSheet.mobileImage,
		alt: '',
		sizes: '(min-width: 350px) 192px, 55vw',
		loading: 'eager',
		fetchPriority: 'low',
	});

	return (
		<div className={styles.scene} aria-hidden="true" data-tilt="depth">
			{projects.slice(0, planes.length).map((project, index) => {
				const image = project.heroImage ?? project.image;
				if (!image) return null;

				const { className, sizes } = planes[index];
				const { props: wide } = getImageProps({
					...image, alt: '', sizes, loading: 'eager', fetchPriority: 'low',
				});
				const fallback = index === 0 ? mobile : {
					alt: '', src: transparentPixel, width: image.width, height: image.height,
					decoding: 'async' as const, fetchPriority: 'low' as const,
				};

				return (
					<div key={project.id} className={`${styles.slot} ${className}`}>
						<div className={styles.entry}>
							<div className={styles.drift}>
								<div className={styles.plane}>
									<picture className={styles.frame}>
										<source media={desktop} srcSet={wide.srcSet} sizes={wide.sizes} width={image.width} height={image.height} />
									<img {...fallback} alt="" />
									</picture>
								</div>
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
}
