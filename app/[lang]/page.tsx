import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import { cvFileName } from '../cv';
import { getDictionary, getLocalizedProjects } from '../i18n';
import { isLocale } from '../i18n/routing';
import Contact from '../components/Contact/Contact';
import Hero from '../components/Hero/Hero';
import Projects from '../components/Projects/Projects';
import Skills from '../components/Skills/Skills';

export default async function HomePage({
	params,
}: {
	params: Promise<{ lang: string }>;
}) {
	const { lang } = await params;
	if (!isLocale(lang)) notFound();

	const dict = getDictionary(lang);
	const projects = getLocalizedProjects(lang);
	const hasCv = existsSync(join(process.cwd(), 'public', 'projects', cvFileName));

	return (
		<div className="container">
			<Hero locale={lang} hasCv={hasCv} dict={dict} />
			<Projects projects={projects} copy={dict.projectsSection} />
			<Skills locale={lang} copy={dict.skills} />
			<Contact copy={dict.contact} />
		</div>
	);
}
