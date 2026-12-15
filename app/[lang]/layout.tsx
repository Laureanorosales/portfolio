import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Reveal from '../components/Reveal';
import RouteCurtain from '../components/RouteCurtain';
import MotionInteractions from '../components/MotionInteractions';
import ScrambleMotion from '../components/ScrambleMotion';
import ScrollMotion from '../components/ScrollMotion';
import { htmlLang, locales, ogLocale, siteUrl } from '../i18n/config';
import { getDictionary, getLocalizedProject } from '../i18n';
import { isLocale, languageAlternates, localizePath } from '../i18n/routing';
import '../globals.css';

const dmSans = localFont({
	src: '../fonts/dm-sans-latin.woff2',
	weight: '400 700',
	variable: '--font-sans',
});

export function generateStaticParams() {
	return locales.map(lang => ({ lang }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ lang: string }>;
}): Promise<Metadata> {
	const { lang } = await params;
	if (!isLocale(lang)) return {};

	const dict = getDictionary(lang);
	const dtf = getLocalizedProject('dtf-sheet', lang);
	const portfolioTitle = `Laureano Rosales | ${dict.meta.professionalTitle}`;
	const description = dict.meta.professionalDescription;
	const canonical = localizePath('/', lang);
	const { languages } = languageAlternates('/');
	const heroImage = dtf.heroImage!;
	const shareImage = {
		url: heroImage.src,
		width: heroImage.width,
		height: heroImage.height,
		alt: heroImage.alt,
	};

	return {
		metadataBase: new URL(siteUrl),
		title: { default: portfolioTitle, template: '%s | Laureano Rosales' },
		description,
		alternates: { canonical, languages },
		openGraph: {
			type: 'website',
			locale: ogLocale[lang],
			alternateLocale: lang === 'es' ? ogLocale.en : ogLocale.es,
			siteName: 'Laureano Rosales',
			title: portfolioTitle,
			description,
			url: canonical,
			images: [shareImage],
		},
		twitter: {
			card: 'summary_large_image',
			title: portfolioTitle,
			description,
			images: [shareImage],
		},
	};
}

export default async function RootLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ lang: string }>;
}>) {
	const { lang } = await params;
	if (!isLocale(lang)) notFound();

	const dict = getDictionary(lang);

	return (
		<html lang={htmlLang[lang]} data-tone="light" className={dmSans.variable}>
			<body>
				<a className="skip-link" href="#contenido">{dict.meta.skipToContent}</a>
				<Navbar locale={lang} nav={dict.nav} />
				<main id="contenido" tabIndex={-1}>{children}</main>
				<Footer locale={lang} />
				<div className="global-spotlight" aria-hidden="true" />
				<Reveal />
				<MotionInteractions />
				<ScrambleMotion />
				<ScrollMotion />
				<RouteCurtain />
			</body>
		</html>
	);
}
