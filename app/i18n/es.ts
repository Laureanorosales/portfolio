import type { Dictionary } from './types';

export const es = {
	meta: {
		professionalTitle: 'Frontend Developer — React & Next.js',
		professionalDescription:
			'Técnico Superior en Desarrollo de Software. Desarrollo aplicaciones web interactivas, accesibles y funcionales, combinando tecnología y creatividad.',
		skipToContent: 'Saltar al contenido',
	},
	nav: {
		ariaLabel: 'Navegación principal',
		homeAriaLabel: 'LR. · Volver al inicio',
		projects: 'Proyectos',
		profile: 'Perfil',
		contact: 'Contacto',
		language: {
			code: 'ES',
			switchLabel: 'ES · Cambiar idioma a inglés',
			tooltip: 'Switch to English',
		},
	},
	hero: {
		availability: 'Mendoza, Argentina · Disponible para oportunidades',
		exploreProjects: 'Explorar proyectos',
		github: 'GitHub',
		downloadCv: 'Descargar CV',
		cvUnavailable: 'CV aún no disponible',
		scrollHint: 'Desplazá para explorar',
	},
	projectsSection: {
		title: 'Proyectos seleccionados',
		readCase: 'Leer el caso',
		tryProjectPrefix: 'Probar',
		viewCode: 'Ver código en GitHub',
		viewProjectAriaPrefix: 'Ver proyecto',
		coreTechnologiesLabel: 'Tecnologías principales',
		controls: {
			groupLabel: 'Desplazar galería de proyectos',
			projectSrPrefix: 'Proyecto ',
			progressLabel: 'Avance horizontal de la galería',
			previousLabel: 'Proyecto anterior',
			nextLabel: 'Proyecto siguiente',
		},
	},
	skills: {
		title: 'Curiosidad en práctica.',
		subtitle: 'Técnico Superior en Desarrollo de Software, con aprendizaje autodidacta y práctica en creatividad digital.',
		frontend: {
			title: 'Frontend',
			body: 'Aprendizaje autodidacta de JavaScript, React, Next.js y CSS.',
		},
		ai: {
			title: 'Desarrollo asistido por IA',
			body: 'Uso agentes de programación como Claude Code, OpenCode, Codex y Antigravity como herramientas de productividad para planificar, implementar y revisar cambios en mis proyectos.',
			cta: 'Conocé mi proceso',
		},
		excel: {
			title: 'Excel',
			body: 'Fórmulas, tablas y gráficos para trabajar con información.',
		},
		design: {
			title: 'Diseño gráfico',
			body: 'Una mirada visual aplicada a la composición y la comunicación.',
		},
	},
	contact: {
		titleLine1: 'Hagamos',
		titleLine2: 'algo juntos.',
		body: 'Busco mi primera oportunidad en desarrollo frontend y proyectos donde pueda combinar tecnología y creatividad. También estoy abierto a propuestas freelance.',
		linkedinCta: 'Escribime en LinkedIn',
		githubCta: 'GitHub',
	},
	caseLayout: {
		backToProjects: 'Volver a Proyectos',
		openApp: 'Abrir aplicación',
		viewCode: 'Ver código en GitHub',
		viewsTitle: 'Vistas del proyecto',
		stackTitle: 'Stack tecnológico',
		continueNavLabel: 'Continuar desde el caso',
		viewProjects: 'Ver proyectos',
		contact: 'Contacto',
		nextProject: 'Siguiente proyecto',
	},
	projects: {
		'dtf-sheet': {
			summary: 'Una herramienta web para distribuir diseños sobre una plancha de impresión textil y exportar el resultado.',
			imageAlt: 'Editor de DTF Sheet con una plancha de 14 diseños organizados en el lienzo, con margen y separación entre piezas.',
			heroImageAlt: 'Editor de DTF Sheet con la configuración de plancha, el lienzo con 14 diseños distribuidos y la lista de capas.',
			stack: [
				{ label: 'Aplicación', technologies: ['Next.js', 'React', 'TypeScript'] },
				{ label: 'Interfaz', technologies: ['Tailwind CSS', 'shadcn/ui', 'Radix UI', 'Lucide'] },
				{ label: 'Renderizado y estado', technologies: ['Konva', 'React Konva', 'Zustand'] },
				{ label: 'Validación y sanitización', technologies: ['Zod', 'DOMPurify'] },
				{ label: 'Persistencia y exportación', technologies: ['IndexedDB (idb)', 'Codificador PNG propio', 'pdf-lib', 'fflate'] },
				{ label: 'Testing y accesibilidad', technologies: ['Vitest', 'Testing Library', 'Playwright', 'axe-core'] },
			],
		},
		'motor-explorer-3d': {
			summary: 'Enciclopedia interactiva de motores de automóviles.',
			imageAlt: 'Vista de un motor Volkswagen V6 en el explorador 3D.',
			stack: [
				{ label: 'Aplicación', technologies: ['React', 'TypeScript', 'Vite'] },
				{ label: 'Gráficos y audio', technologies: ['Three.js', 'WebGL', 'Web Audio API'] },
				{ label: 'Geometría', technologies: ['three-bvh-csg', 'three-mesh-bvh', 'simplex-noise'] },
				{ label: 'Interfaz', technologies: ['CSS Modules', 'Tabler Icons'] },
				{ label: 'Calidad', technologies: ['Vitest', 'Testing Library', 'Oxlint'] },
			],
		},
		'mi-medicacion': {
			summary: 'Seguimiento diario de medicación con checklist por franja horaria, historial mensual y notificaciones por dispositivo.',
			imageAlt: 'Calendario mensual de Mi medicación con registros ficticios y detalle de un día.',
			stack: [
				{ label: 'Aplicación e interfaz', technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Webpack'] },
				{ label: 'Persistencia remota', technologies: ['PostgreSQL', 'Postgres.js'] },
				{ label: 'Instalación y avisos', technologies: ['PWA', 'Service Worker', 'Web Push (web-push)', 'VAPID'] },
			],
		},
		'gifs-app': {
			summary: 'Buscador de GIFs con React, TypeScript y la API de Giphy, creado como proyecto de curso.',
			imageAlt: 'Pantalla de Gifs App con el campo de búsqueda y el encabezado de búsquedas previas.',
			stack: [
				{ label: 'Interfaz y datos', technologies: ['React', 'TypeScript', 'Giphy', 'Axios'] },
				{ label: 'Compilación y pruebas', technologies: ['Vite', 'Vitest', 'Testing Library'] },
			],
		},
	},
	cases: {
		'dtf-sheet': {
			metaDescription: 'Cómo identifiqué, definí y probé una herramienta para preparar planchas DTF mediante desarrollo asistido por IA.',
			intro: 'Una herramienta web para preparar planchas de impresión textil mediante desarrollo asistido por IA.',
			cover: {
				alt: 'Editor de DTF Sheet con la configuración de plancha a la izquierda, 14 diseños organizados en el lienzo y el inspector con la lista de capas a la derecha.',
				caption: 'El editor con la configuración, el lienzo y las capas de una plancha de 14 diseños.',
			},
			gallery: [
				'La plancha completa en el lienzo, con margen y separación entre piezas.',
				{
					alt: 'Panel de comparación de distribuciones con la distribución original y la sugerida, una al lado de la otra: 14 de 14 copias colocadas y 81,7 % de aprovechamiento.',
					caption: 'La distribución original y la sugerida, comparadas antes de aplicar cambios.',
				},
				'Plancha con varios diseños organizados.',
				{
					alt: 'Editor con un diseño en el lienzo.',
					caption: 'Vista del editor con un único diseño.',
				},
				{
					alt: 'Panel que compara alternativas de distribución.',
					caption: 'Comparación de distribuciones.',
				},
				{
					alt: 'Panel con opciones de configuración de la plancha.',
					caption: 'Configuración de la plancha.',
				},
			],
			problem: {
				title: 'El problema',
				body: 'Para imprimir varios diseños en una misma película DTF (Direct to Film), hay que distribuir las piezas dentro del área imprimible, respetar su tamaño y dejar margen entre ellas. La preparación termina cuando la plancha se puede exportar como un archivo.',
			},
			solution: {
				title: 'De diseños a plancha',
				steps: [
					{ title: 'Cargar diseños', body: 'El ejemplo parte de tres archivos de prueba con distintos tamaños y cantidades.' },
					{ title: 'Organizar en el lienzo', body: 'La organización automática acomoda las piezas dentro del margen de la plancha.' },
					{ title: 'Exportar el resultado', body: 'El cuadro muestra las dimensiones de salida antes de descargar la plancha como PNG.' },
				],
			},
			involvement: {
				title: 'Mi participación',
				p1: 'Identifiqué el problema y definí los requisitos funcionales. Dirigí el desarrollo con herramientas de inteligencia artificial y tomé decisiones sobre las funciones y la experiencia de uso.',
				p2: 'Probé la aplicación manualmente, detecté errores y solicité correcciones. Propuse mejoras de diseño, usabilidad y compatibilidad de imágenes, y repetí ese proceso hasta conseguir una herramienta funcional.',
				aiSubtitle: 'Desarrollo asistido por IA',
				aiBody: 'Las herramientas de IA generaron el código bajo mi dirección. El proyecto utiliza Next.js, React y TypeScript.',
			},
			decisions: {
				title: 'Decisiones técnicas',
				p1: 'Konva y React Konva componen el lienzo interactivo. Zustand mantiene el estado del editor y el historial de cambios. Zod valida los proyectos importados y DOMPurify sanitiza los SVG.',
				p2: 'IndexedDB conserva los recursos del proyecto. Vitest cubre la lógica y Playwright comprueba los flujos del editor.',
			},
		},
		'motor-explorer-3d': {
			gallery: [
				{ alt: 'Catálogo de motores con filtros y fichas de especificaciones.', caption: 'Búsqueda y comparación de motores.' },
				{ alt: 'Lámina técnica de un motor en el explorador de planos.', caption: 'Explorador de planos técnicos.' },
				{ alt: 'Vista del simulador de un motor DOHC.', caption: 'Simulador con controles de movimiento.' },
				{ alt: 'Detalle del turbocompresor dentro del visor.', caption: 'Inspección de componentes en el visor 3D.' },
			],
			problem: {
				title: 'Entender el motor',
				body: 'Las fichas técnicas ayudan a comparar motores. Para entender cómo se ubican y se mueven sus piezas, el catálogo conecta las especificaciones con planos y modelos interactivos.',
			},
			exploration: {
				title: 'De la ficha al modelo',
				items: [
					'Catálogo con búsqueda y filtros por marca, arquitectura y aspiración.',
					'Visor con cámara orbital y control de despiece para inspeccionar los componentes.',
					'Planos técnicos con puntos interactivos para localizar las piezas.',
					'Simulación del movimiento del motor y control de revoluciones.',
				],
			},
			decisions: {
				title: 'Renderizado y simulación',
				body: 'Three.js renderiza los modelos en WebGL. La simulación calcula la cinemática de biela y manivela, y Web Audio API sintetiza el sonido a partir de las revoluciones.',
			},
		},
		'mi-medicacion': {
			coverCaption: 'Calendario mensual con datos ficticios de demostración.',
			problem: {
				title: 'Registrar la rutina',
				body: 'El checklist permite marcar cada momento del día y consultar después lo registrado. El calendario reúne ese historial en una vista mensual.',
			},
			tracking: {
				title: 'Seguimiento diario',
				items: [
					'Checklist de mañana, mediodía y noche con franjas horarias y estado de cumplimiento.',
					'Historial mensual con detalle por día.',
					'Gestión de avisos por dispositivo y modo de prueba de notificaciones.',
				],
			},
			decisions: {
				title: 'Sincronización y avisos',
				p1: 'La aplicación puede guardar el historial en el navegador y sincronizar los cambios con PostgreSQL cuando está configurado el servidor. Los pendientes se conservan en el dispositivo hasta que se sincronizan.',
				p2: 'Los avisos usan Web Push con una suscripción por dispositivo. El modo de prueba permite comprobar los envíos sin cambiar el registro diario.',
			},
		},
		'gifs-app': {
			practice: {
				title: 'Ejercicio de búsqueda',
				body: 'El ejercicio reúne un campo de búsqueda, una vista de resultados y una lista de búsquedas anteriores. La interfaz se desarrolla en React y TypeScript y consulta los GIFs de Giphy mediante Axios.',
			},
		},
	},
} satisfies Dictionary;
