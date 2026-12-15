import type { ProjectId } from '../projects';

export type ProjectCopy = {
	summary: string;
	imageAlt: string;
	heroImageAlt?: string;
	stack: readonly { label: string; technologies: readonly string[] }[];
};

export type CaseGalleryCaption = {
	alt: string;
	caption: string;
};

export type Dictionary = {
	meta: {
		professionalTitle: string;
		professionalDescription: string;
		skipToContent: string;
	};
	nav: {
		ariaLabel: string;
		homeAriaLabel: string;
		projects: string;
		profile: string;
		contact: string;
		language: {
			code: string;
			switchLabel: string;
			tooltip: string;
		};
	};
	hero: {
		availability: string;
		exploreProjects: string;
		github: string;
		downloadCv: string;
		cvUnavailable: string;
		scrollHint: string;
	};
	projectsSection: {
		title: string;
		readCase: string;
		tryProjectPrefix: string;
		viewCode: string;
		viewProjectAriaPrefix: string;
		coreTechnologiesLabel: string;
		controls: {
			groupLabel: string;
			projectSrPrefix: string;
			progressLabel: string;
			previousLabel: string;
			nextLabel: string;
		};
	};
	skills: {
		title: string;
		subtitle: string;
		frontend: { title: string; body: string };
		ai: { title: string; body: string; cta: string };
		excel: { title: string; body: string };
		design: { title: string; body: string };
	};
	contact: {
		titleLine1: string;
		titleLine2: string;
		body: string;
		linkedinCta: string;
		githubCta: string;
	};
	caseLayout: {
		backToProjects: string;
		openApp: string;
		viewCode: string;
		viewsTitle: string;
		stackTitle: string;
		continueNavLabel: string;
		viewProjects: string;
		contact: string;
		nextProject: string;
	};
	projects: Record<ProjectId, ProjectCopy>;
	cases: {
		'dtf-sheet': {
			metaDescription: string;
			intro: string;
			cover: CaseGalleryCaption;
			gallery: readonly [
				string,
				CaseGalleryCaption,
				string,
				CaseGalleryCaption,
				CaseGalleryCaption,
				CaseGalleryCaption,
			];
			problem: { title: string; body: string };
			solution: {
				title: string;
				steps: readonly [
					{ title: string; body: string },
					{ title: string; body: string },
					{ title: string; body: string },
				];
			};
			involvement: {
				title: string;
				p1: string;
				p2: string;
				aiSubtitle: string;
				aiBody: string;
			};
			decisions: { title: string; p1: string; p2: string };
		};
		'motor-explorer-3d': {
			gallery: readonly [
				CaseGalleryCaption,
				CaseGalleryCaption,
				CaseGalleryCaption,
				CaseGalleryCaption,
			];
			problem: { title: string; body: string };
			exploration: { title: string; items: readonly [string, string, string, string] };
			decisions: { title: string; body: string };
		};
		'mi-medicacion': {
			coverCaption: string;
			problem: { title: string; body: string };
			tracking: { title: string; items: readonly [string, string, string] };
			decisions: { title: string; p1: string; p2: string };
		};
		'gifs-app': {
			practice: { title: string; body: string };
		};
	};
};
