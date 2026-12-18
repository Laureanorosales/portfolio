export type ChromaticTone = 'light' | 'dark';

export type ChromaticPalette = {
	bg: number;
	surface: number;
	surfaceRaised: number;
	accentSoft: number;
	line: number;
	controlLine: number;
	/** Opacity (%) of the desktop navbar pill: raised only where the real backdrop could drop its text below AA. */
	barSurfaceMix: number;
	text: number;
	muted: number;
	accent: number;
	onAccent: number;
	tone: ChromaticTone;
	orbitInvert: number;
};

export const CHROMATIC_STOPS = {
	hero: 235,     // #EBEBEB
	projects: 170, // #AAAAAA
	profile: 68,   // #444444
	contact: 12,   // #0C0C0C
} as const;

export const CASE_BG = CHROMATIC_STOPS.hero;

const MIN_TEXT_CONTRAST = 4.6;
const MIN_LINE_CONTRAST = 2.2;
// WCAG 1.4.11 (3:1) plus a small margin for 8-bit rounding and the 1-level ambient-light overlay.
const MIN_CONTROL_LINE_CONTRAST = 3.05;
// Navbar pill: design opacity (88 %) is the floor; text must keep AA (4.5:1 + rounding margin) against the
// worst backdrop that can show through the blur: page content as strong as the text colour covering 60 % of
// the blur kernel (measured worst case at the crossover was ~45 %).
const BAR_BASE_OPACITY = 0.88;
const MIN_BAR_TEXT_CONTRAST = 4.55;
const BAR_BACKDROP_COVERAGE = 0.6;

function clamp(value: number, min: number, max: number) {
	return Math.max(min, Math.min(max, value));
}

function lerp(start: number, end: number, t: number) {
	return start + (end - start) * t;
}

export function relativeLuminance(gray: number): number {
	const channel = clamp(gray, 0, 255) / 255;
	return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

export function contrastRatio(grayA: number, grayB: number): number {
	const lumA = relativeLuminance(grayA);
	const lumB = relativeLuminance(grayB);
	const lighter = Math.max(lumA, lumB);
	const darker = Math.min(lumA, lumB);
	return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Selects foreground polarity using exact WCAG relative luminance contrast
 * against pure black (#000000) vs pure white (#FFFFFF).
 * Crossover falls between #767676 (118, light) and #757575 (117, dark),
 * where both sides preserve >= 4.60:1 contrast.
 */
export function chooseTone(bg: number): ChromaticTone {
	return contrastRatio(bg, 0) >= contrastRatio(255, bg) ? 'light' : 'dark';
}

function ensureContrast(
	referenceGray: number,
	desiredGray: number,
	tone: ChromaticTone,
	minRatio: number,
): number {
	const target = Math.round(clamp(desiredGray, 0, 255));
	if (contrastRatio(referenceGray, target) >= minRatio) return target;

	if (tone === 'light') {
		let low = 0;
		let high = target;
		let best = 0;
		while (low <= high) {
			const mid = (low + high) >> 1;
			if (contrastRatio(referenceGray, mid) >= minRatio) {
				best = mid;
				low = mid + 1;
			} else {
				high = mid - 1;
			}
		}
		return best;
	}

	let low = target;
	let high = 255;
	let best = 255;
	while (low <= high) {
		const mid = (low + high) >> 1;
		if (contrastRatio(mid, referenceGray) >= minRatio) {
			best = mid;
			high = mid - 1;
		} else {
			low = mid + 1;
		}
	}
	return best;
}

/**
 * Smallest pill opacity (>= BAR_BASE_OPACITY) at which every nav text colour keeps
 * MIN_BAR_TEXT_CONTRAST against bg blended with the worst plausible backdrop.
 * Only ramps above the base where text has little headroom (around the polarity crossover).
 */
function solveBarSurfaceMix(bg: number, textGrays: readonly number[], contentGray: number): number {
	const worstBackdrop = bg + BAR_BACKDROP_COVERAGE * (contentGray - bg);
	const passes = (opacity: number) => {
		const effective = opacity * bg + (1 - opacity) * worstBackdrop;
		return textGrays.every((gray) => contrastRatio(effective, gray) >= MIN_BAR_TEXT_CONTRAST);
	};
	let opacity = BAR_BASE_OPACITY;
	while (opacity < 1 && !passes(opacity)) opacity = Math.min(1, opacity + 0.005);
	return Math.ceil(opacity * 1000) / 10;
}

export function resolvePalette(bgGray: number): ChromaticPalette {
	const bg = Math.round(clamp(bgGray, CHROMATIC_STOPS.contact, CHROMATIC_STOPS.hero));
	const tone = chooseTone(bg);

	let surface: number;
	let surfaceRaised: number;
	let accentSoft: number;

	if (tone === 'light') {
		// Above #9B9B9B surfaces recess slightly darker; approaching the polarity
		// threshold (#767676) they lift smoothly so every surface stays >= 118.
		const t = clamp((bg - 118) / (155 - 118), 0, 1);
		surface = Math.round(lerp(bg + 12, bg - 12, t));
		surfaceRaised = Math.round(lerp(bg + 20, bg - 22, t));
		accentSoft = Math.round(lerp(bg + 16, bg - 18, t));
	} else {
		// Near #0C0C0C surfaces lift slightly lighter; approaching the polarity
		// threshold (#757575) they recess darker so every surface stays <= 117.
		const t = clamp((bg - 35) / (68 - 35), 0, 1);
		surface = Math.round(lerp(bg + 13, bg - 14, t));
		surfaceRaised = Math.round(lerp(bg + 24, bg - 22, t));
		accentSoft = Math.round(lerp(bg + 26, bg - 18, t));
	}

	const worstSurface = tone === 'light'
		? Math.min(bg, surface, surfaceRaised, accentSoft)
		: Math.max(bg, surface, surfaceRaised, accentSoft);

	const desiredText = tone === 'light' ? 17 : 242;
	const desiredMuted = tone === 'light' ? 74 : 186;
	const desiredLine = tone === 'light' ? Math.round(bg * 0.68) : Math.round(bg + 62);

	const text = ensureContrast(worstSurface, desiredText, tone, MIN_TEXT_CONTRAST);
	const muted = ensureContrast(worstSurface, desiredMuted, tone, MIN_TEXT_CONTRAST);
	const line = ensureContrast(bg, desiredLine, tone, MIN_LINE_CONTRAST);
	// Control borders sit between the page background and the control fill: guarantee
	// 3:1 against the worst of the two. Starts from `line` so the ramp stays continuous.
	const worstControlBackdrop = tone === 'light' ? Math.min(bg, surface) : Math.max(bg, surface);
	const controlLine = ensureContrast(worstControlBackdrop, line, tone, MIN_CONTROL_LINE_CONTRAST);
	const barSurfaceMix = solveBarSurfaceMix(bg, [text, muted], text);
	const accent = text;
	const onAccent = tone === 'light' ? 242 : 12;
	const orbitInvert = tone === 'light' ? 0.94 : 0.04;

	return {
		bg,
		surface,
		surfaceRaised,
		accentSoft,
		line,
		controlLine,
		barSurfaceMix,
		text,
		muted,
		accent,
		onAccent,
		tone,
		orbitInvert,
	};
}

export function interpolateBg(
	scrollY: number,
	anchors: readonly [number, number, number, number],
): number {
	const stops = [
		CHROMATIC_STOPS.hero,
		CHROMATIC_STOPS.projects,
		CHROMATIC_STOPS.profile,
		CHROMATIC_STOPS.contact,
	] as const;

	if (scrollY <= anchors[0]) return stops[0];
	if (scrollY >= anchors[3]) return stops[3];

	for (let index = 0; index < 3; index++) {
		const start = anchors[index];
		const end = anchors[index + 1];
		if (scrollY <= end) {
			if (end <= start) return stops[index + 1];
			const progress = clamp((scrollY - start) / (end - start), 0, 1);
			return Math.round(lerp(stops[index], stops[index + 1], progress));
		}
	}

	return stops[3];
}

export function toHex(gray: number): string {
	const value = Math.round(clamp(gray, 0, 255)).toString(16).padStart(2, '0');
	return `#${value}${value}${value}`;
}

export function applyPaletteToRoot(root: HTMLElement, palette: ChromaticPalette): void {
	const { style } = root;
	style.setProperty('--bg', toHex(palette.bg));
	style.setProperty('--surface', toHex(palette.surface));
	style.setProperty('--surface-raised', toHex(palette.surfaceRaised));
	style.setProperty('--accent-soft', toHex(palette.accentSoft));
	style.setProperty('--line', toHex(palette.line));
	style.setProperty('--control-line', toHex(palette.controlLine));
	style.setProperty('--bar-surface-mix', `${palette.barSurfaceMix}%`);
	style.setProperty('--text', toHex(palette.text));
	style.setProperty('--muted', toHex(palette.muted));
	style.setProperty('--accent', toHex(palette.accent));
	style.setProperty('--on-accent', toHex(palette.onAccent));
	style.setProperty('--orbit-invert', String(palette.orbitInvert));
	if (root.dataset.tone !== palette.tone) {
		root.dataset.tone = palette.tone;
	}
}
