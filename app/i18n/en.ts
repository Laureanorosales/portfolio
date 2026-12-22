import type { Dictionary } from './types';

export const en = {
	meta: {
		professionalTitle: 'Frontend Developer — React & Next.js',
		professionalDescription:
			'Higher Technician in Software Development. I build interactive, accessible, and functional web applications that combine technology and creativity.',
		skipToContent: 'Skip to content',
	},
	nav: {
		ariaLabel: 'Main navigation',
		homeAriaLabel: 'LR. · Back to home',
		projects: 'Projects',
		profile: 'Profile',
		contact: 'Contact',
		language: {
			code: 'EN',
			switchLabel: 'EN · Switch language to Spanish',
			tooltip: 'Cambiar a español',
		},
	},
	hero: {
		availability: 'Mendoza, Argentina · Available for opportunities',
		exploreProjects: 'Explore projects',
		github: 'GitHub',
		downloadCv: 'Download CV (ES)',
		cvUnavailable: 'CV not available yet',
		scrollHint: 'Scroll to explore',
	},
	projectsSection: {
		title: 'Selected projects',
		readCase: 'Read case study',
		tryProjectPrefix: 'Try',
		viewCode: 'View code on GitHub',
		viewProjectAriaPrefix: 'View project',
		coreTechnologiesLabel: 'Core technologies',
		controls: {
			groupLabel: 'Scroll project gallery',
			projectSrPrefix: 'Project ',
			progressLabel: 'Horizontal gallery progress',
			previousLabel: 'Previous project',
			nextLabel: 'Next project',
		},
	},
	skills: {
		title: 'Curiosity in practice.',
		subtitle: 'Higher Technician in Software Development, combining self-taught learning with digital creativity.',
		frontend: {
			title: 'Frontend',
			body: 'Self-taught experience with JavaScript, React, Next.js, and CSS.',
		},
		ai: {
			title: 'AI-assisted development',
			body: 'I use coding agents like Claude Code, OpenCode, Codex, and Antigravity as productivity tools to plan, implement, and review changes across my projects.',
			cta: 'See my process',
		},
		excel: {
			title: 'Excel',
			body: 'Formulas, tables, and charts for organizing and working with data.',
		},
		design: {
			title: 'Graphic design',
			body: 'A visual perspective applied to composition and communication.',
		},
	},
	contact: {
		titleLine1: "Let's build",
		titleLine2: 'something together.',
		body: 'I am looking for my first role in frontend development and projects where I can combine technology and creativity. I am also open to freelance work.',
		linkedinCta: 'Message me on LinkedIn',
		githubCta: 'GitHub',
	},
	caseLayout: {
		backToProjects: 'Back to Projects',
		openApp: 'Open app',
		viewCode: 'View code on GitHub',
		viewsTitle: 'Project views',
		stackTitle: 'Tech stack',
		continueNavLabel: 'Continue from case study',
		viewProjects: 'View projects',
		contact: 'Contact',
		nextProject: 'Next project',
	},
	projects: {
		'dtf-sheet': {
			summary: 'A web tool for arranging artwork on a textile print sheet and exporting the final layout.',
			imageAlt: 'DTF Sheet editor with a print sheet of 14 designs arranged on the canvas, with margin and spacing between pieces.',
			heroImageAlt: 'DTF Sheet editor with the sheet settings, the canvas with 14 arranged designs, and the layer list.',
			stack: [
				{ label: 'Application', technologies: ['Next.js', 'React', 'TypeScript'] },
				{ label: 'Interface', technologies: ['Tailwind CSS', 'shadcn/ui', 'Radix UI', 'Lucide'] },
				{ label: 'Rendering & state', technologies: ['Konva', 'React Konva', 'Zustand'] },
				{ label: 'Validation & sanitization', technologies: ['Zod', 'DOMPurify'] },
				{ label: 'Storage & export', technologies: ['IndexedDB (idb)', 'Custom PNG encoder', 'pdf-lib', 'fflate'] },
				{ label: 'Testing & accessibility', technologies: ['Vitest', 'Testing Library', 'Playwright', 'axe-core'] },
			],
		},
		'motor-explorer-3d': {
			summary: 'Interactive encyclopedia of automotive engines.',
			imageAlt: 'View of a Volkswagen V6 engine inside the 3D explorer.',
			stack: [
				{ label: 'Application', technologies: ['React', 'TypeScript', 'Vite'] },
				{ label: 'Graphics & audio', technologies: ['Three.js', 'WebGL', 'Web Audio API'] },
				{ label: 'Geometry', technologies: ['three-bvh-csg', 'three-mesh-bvh', 'simplex-noise'] },
				{ label: 'Interface', technologies: ['CSS Modules', 'Tabler Icons'] },
				{ label: 'Quality', technologies: ['Vitest', 'Testing Library', 'Oxlint'] },
			],
		},
		'mi-medicacion': {
			summary: 'Daily medication tracker with time-slot checklists, monthly history, and per-device notifications.',
			imageAlt: 'Monthly calendar in Mi medicación displaying sample records and a single-day detail view.',
			stack: [
				{ label: 'Application & interface', technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Webpack'] },
				{ label: 'Remote persistence', technologies: ['PostgreSQL', 'Postgres.js'] },
				{ label: 'Install & notifications', technologies: ['PWA', 'Service Worker', 'Web Push (web-push)', 'VAPID'] },
			],
		},
		'gifs-app': {
			summary: 'GIF search app built with React, TypeScript, and the Giphy API as a course project.',
			imageAlt: 'Gifs App screen showing the search input and previous searches heading.',
			stack: [
				{ label: 'Interface & data', technologies: ['React', 'TypeScript', 'Giphy', 'Axios'] },
				{ label: 'Build & testing', technologies: ['Vite', 'Vitest', 'Testing Library'] },
			],
		},
	},
	cases: {
		'dtf-sheet': {
			metaDescription: 'How I identified, defined, and tested a tool for preparing DTF print sheets through AI-assisted development.',
			intro: 'A web tool for preparing textile print sheets built through AI-assisted development.',
			cover: {
				alt: 'DTF Sheet editor with the sheet settings on the left, 14 designs arranged on the canvas, and the inspector with the layer list on the right.',
				caption: 'The editor with the settings, canvas, and layers of a 14-design sheet.',
			},
			gallery: [
				'The full sheet on the canvas, with margin and spacing between pieces.',
				{
					alt: 'Layout comparison panel showing the original and suggested layouts side by side: 14 of 14 copies placed and 81.7% utilization.',
					caption: 'The original and suggested layouts, compared before applying changes.',
				},
				'Print sheet with multiple organized designs.',
				{
					alt: 'Editor showing a single design on the canvas.',
					caption: 'Editor view with a single design.',
				},
				{
					alt: 'Panel comparing alternative sheet layouts.',
					caption: 'Layout comparison.',
				},
				{
					alt: 'Panel displaying sheet configuration options.',
					caption: 'Sheet configuration.',
				},
			],
			problem: {
				title: 'The problem',
				body: 'Printing multiple designs on a single DTF (Direct to Film) sheet requires arranging pieces within the printable area, preserving their dimensions, and leaving clear margins between them. Preparation finishes once the sheet can be exported as a single file.',
			},
			solution: {
				title: 'From designs to print sheet',
				steps: [
					{ title: 'Upload designs', body: 'The workflow starts from three sample files with different sizes and quantities.' },
					{ title: 'Arrange on the canvas', body: 'Auto-layout fits the pieces inside the printable sheet margin.' },
					{ title: 'Export the output', body: 'The export panel previews the output dimensions before downloading the sheet as a PNG.' },
				],
			},
			involvement: {
				title: 'My role',
				p1: 'I identified the problem and defined the functional requirements. I directed development using AI tools and made the decisions around features and user experience.',
				p2: 'I tested the application manually, spotted bugs, and requested fixes. I proposed improvements to layout, usability, and image compatibility, iterating until the tool worked reliably.',
				aiSubtitle: 'AI-assisted development',
				aiBody: 'AI tools generated the code under my direction. The project runs on Next.js, React, and TypeScript.',
			},
			decisions: {
				title: 'Technical decisions',
				p1: 'Konva and React Konva power the interactive canvas. Zustand manages editor state and change history. Zod validates imported projects and DOMPurify sanitizes SVGs.',
				p2: 'IndexedDB persists project assets locally. Vitest covers core logic and Playwright verifies editor workflows.',
			},
		},
		'motor-explorer-3d': {
			gallery: [
				{ alt: 'Engine catalog with filters and specification cards.', caption: 'Engine search and comparison.' },
				{ alt: 'Technical blueprint sheet for an engine inside the blueprint explorer.', caption: 'Technical blueprint explorer.' },
				{ alt: 'DOHC engine simulator view.', caption: 'Simulator with motion controls.' },
				{ alt: 'Close-up view of the turbocharger inside the 3D viewer.', caption: 'Inspecting components in the 3D viewer.' },
			],
			problem: {
				title: 'Understanding the engine',
				body: 'Spec sheets make it easy to compare engines, but seeing how parts fit and move together takes more. The catalog links specifications directly to interactive blueprints and 3D models.',
			},
			exploration: {
				title: 'From spec sheet to model',
				items: [
					'Searchable catalog with filters by brand, architecture, and aspiration.',
					'3D viewer with orbital camera and exploded-view controls to inspect individual components.',
					'Technical blueprints with interactive hotspots to locate parts.',
					'Engine motion simulation with RPM control.',
				],
			},
			decisions: {
				title: 'Rendering & simulation',
				body: 'Three.js renders the models in WebGL. The simulation computes crank-and-rod kinematics, and the Web Audio API synthesizes engine sound based on RPM.',
			},
		},
		'mi-medicacion': {
			coverCaption: 'Monthly calendar populated with fictional demonstration data.',
			problem: {
				title: 'Keeping track of a routine',
				body: 'The checklist lets users mark each time slot of the day and review what was logged later. The calendar brings that history together in a monthly overview.',
			},
			tracking: {
				title: 'Daily tracking',
				items: [
					'Morning, midday, and evening checklists with time slots and completion status.',
					'Monthly history with day-by-day details.',
					'Per-device notification management and a test mode for reminders.',
				],
			},
			decisions: {
				title: 'Sync & notifications',
				p1: 'The app can store history locally in the browser and sync changes to PostgreSQL when a server is configured. Pending updates stay on the device until synced.',
				p2: 'Reminders use Web Push with a per-device subscription. Test mode verifies notification delivery without altering the daily log.',
			},
		},
		'gifs-app': {
			practice: {
				title: 'Search exercise',
				body: 'This exercise combines a search field, a results view, and a list of previous searches. The interface is built with React and TypeScript and fetches GIFs from Giphy using Axios.',
			},
		},
	},
} satisfies Dictionary;
