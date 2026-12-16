export type ProjectId = 'dtf-sheet' | 'motor-explorer-3d' | 'mi-medicacion' | 'gifs-app';
export type ProjectImage = { src: string; width: number; height: number; alt: string };
export type CaseUrl = `/proyectos/${string}` | `/en/proyectos/${string}`;

export type Project = {
	id: ProjectId;
	title: string;
	summary: string;
	image?: ProjectImage;
	heroImage?: ProjectImage;
	/** Recorte vertical para la tarjeta del hero en pantallas angostas (< 1024 px). */
	mobileImage?: ProjectImage;
	caseUrl?: CaseUrl;
	demoUrl?: `https://${string}`;
	repositoryUrl?: `https://github.com/${string}`;
	mainTechnologies: readonly string[];
	stack: readonly { label: string; technologies: readonly string[] }[];
};

export const dtfSheet = {
	id: 'dtf-sheet',
	title: 'DTF Sheet Builder Pro',
	summary: 'Una herramienta web para distribuir diseños sobre una plancha de impresión textil y exportar el resultado.',
	image: {
		src: '/projects/dtf-sheet/multi-design-sheet-editor.webp',
		width: 1895,
		height: 907,
		alt: 'Editor de DTF Sheet con una plancha de 14 diseños organizados en el lienzo, con margen y separación entre piezas.',
	},
	mobileImage: {
		src: '/projects/dtf-sheet/hero-movil.webp',
		width: 560,
		height: 700,
		alt: 'Plancha de 14 diseños organizados en el lienzo del editor.',
	},
	heroImage: {
		src: '/projects/dtf-sheet/multi-design-sheet-editor.webp',
		width: 1895,
		height: 907,
		alt: 'Editor de planchas con varios diseños distribuidos en el lienzo.',
	},
	caseUrl: '/proyectos/dtf-sheet',
	demoUrl: 'https://dtfsheet-rosy.vercel.app/',
	mainTechnologies: ['Next.js', 'TypeScript', 'Konva', 'Zustand'],
	stack: [
		{ label: 'Aplicación', technologies: ['Next.js', 'React', 'TypeScript'] },
		{ label: 'Interfaz', technologies: ['Tailwind CSS', 'shadcn/ui', 'Radix UI', 'Lucide'] },
		{ label: 'Renderizado y estado', technologies: ['Konva', 'React Konva', 'Zustand'] },
		{ label: 'Validación y sanitización', technologies: ['Zod', 'DOMPurify'] },
		{ label: 'Persistencia y exportación', technologies: ['IndexedDB (idb)', 'Codificador PNG propio', 'pdf-lib', 'fflate'] },
		{ label: 'Testing y accesibilidad', technologies: ['Vitest', 'Testing Library', 'Playwright', 'axe-core'] },
	],
} satisfies Project;

export const motorExplorer = {
	id: 'motor-explorer-3d',
	title: 'Motor Explorer 3D',
	summary: 'Enciclopedia interactiva de motores de automóviles.',
	image: {
		src: '/projects/motor-explorer-3d/cover.webp',
		width: 1903,
		height: 902,
		alt: 'Vista de un motor Volkswagen V6 en el explorador 3D.',
	},
	demoUrl: 'https://motor-explorer-3-d.vercel.app/',
	caseUrl: '/proyectos/motor-explorer-3d',
	repositoryUrl: 'https://github.com/Laureanorosales/Motor-Explorer-3D',
	mainTechnologies: ['React', 'TypeScript', 'Three.js', 'Vite'],
	stack: [
		{ label: 'Aplicación', technologies: ['React', 'TypeScript', 'Vite'] },
		{ label: 'Gráficos y audio', technologies: ['Three.js', 'WebGL', 'Web Audio API'] },
		{ label: 'Geometría', technologies: ['three-bvh-csg', 'three-mesh-bvh', 'simplex-noise'] },
		{ label: 'Interfaz', technologies: ['CSS Modules', 'Tabler Icons'] },
		{ label: 'Calidad', technologies: ['Vitest', 'Testing Library', 'Oxlint'] },
	],
} satisfies Project;

export const medication = {
	id: 'mi-medicacion',
	title: 'Mi medicación',
	summary: 'Seguimiento diario de medicación con checklist por franja horaria, historial mensual y notificaciones por dispositivo.',
	image: {
		src: '/projects/medication-checklist/cover-demo.webp',
		width: 576,
		height: 626,
		alt: 'Calendario mensual de Mi medicación con registros ficticios y detalle de un día.',
	},
	demoUrl: 'https://calendariochecklist.vercel.app/',
	caseUrl: '/proyectos/mi-medicacion',
	mainTechnologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Web Push'],
	stack: [
		{ label: 'Aplicación e interfaz', technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Webpack'] },
		{ label: 'Persistencia remota', technologies: ['PostgreSQL', 'Postgres.js'] },
		{ label: 'Instalación y avisos', technologies: ['PWA', 'Service Worker', 'Web Push (web-push)', 'VAPID'] },
	],
} satisfies Project;

export const gifsApp = {
	id: 'gifs-app',
	title: 'Gifs App',
	summary: 'Buscador de GIFs con React, TypeScript y la API de Giphy, creado como proyecto de curso.',
	image: {
		src: '/projects/gifs-buscador.webp',
		width: 560,
		height: 220,
		alt: 'Pantalla de Gifs App con el campo de búsqueda y el encabezado de búsquedas previas.',
	},
	repositoryUrl: 'https://github.com/Laureanorosales/03-gifs-app',
	demoUrl: 'https://gifs-app-laureano.vercel.app/',
	caseUrl: '/proyectos/gifs-app',
	mainTechnologies: ['React', 'TypeScript', 'Giphy'],
	stack: [
		{ label: 'Interfaz y datos', technologies: ['React', 'TypeScript', 'Giphy', 'Axios'] },
		{ label: 'Compilación y pruebas', technologies: ['Vite', 'Vitest', 'Testing Library'] },
	],
} satisfies Project;

export const projects: readonly Project[] = [dtfSheet, motorExplorer, medication, gifsApp];

export function formatProjectNumber(index: number) {
	return String(index + 1).padStart(2, '0');
}
