import type {DriverEmotion, DriverPose} from './driver';

export const FPS = 30;
export const TOTAL_FRAMES = 14124; // 470.8s * 30fps
export const DURATION_S = 470.8;

export type SetId =
	| 'coffee'
	| 'map'
	| 'spotlight'
	| 'manor'
	| 'inn'
	| 'ocean'
	| 'news'
	| 'study'
	| 'train'
	| 'trainIn'
	| 'union'
	| 'law'
	| 'frozen'
	| 'wage'
	| 'emily'
	| 'japanSt'
	| 'japanIn'
	| 'paris'
	| 'europe'
	| 'diner'
	| 'tablet'
	| 'nyc'
	| 'pew'
	| 'cornell'
	| 'tax'
	| 'split'
	| 'closing';

export type V3 = [number, number, number];

export type BeatChar = {
	x: number;
	z: number;
	yaw?: number;
	shirt: string;
	emotion: DriverEmotion;
	pose?: DriverPose;
	walk?: boolean;
	walkDx?: number; // world units per second along +X (use yaw ~Math.PI/2)
	seated?: boolean;
	scale?: number;
	cap?: string;
	redFace?: boolean;
};

export type Cam = {pf: V3; pt: V3; lf: V3; lt: V3};

export type Beat = {
	t0: number;
	t1: number;
	set: SetId;
	variant: number;
	cam: Cam;
	chars: BeatChar[];
	hud?: {text: string; color: string};
};

/* ---- camera presets (look = [lx, ly, lz]) ---- */
const push = (look: V3 = [0, 2.0, -2]): Cam => ({
	pf: [0, 2.2, 10.2],
	pt: [0, 2.0, 8.8],
	lf: look,
	lt: look,
});
const pull = (look: V3 = [0, 2.0, -2]): Cam => ({
	pf: [0, 2.2, 8.8],
	pt: [0, 2.3, 10.5],
	lf: look,
	lt: look,
});
const panL = (look: V3 = [0, 2.2, -3]): Cam => ({
	pf: [-4, 2.3, 10.5],
	pt: [4, 2.3, 10.5],
	lf: [look[0] - 1.5, look[1], look[2]],
	lt: [look[0] + 1.5, look[1], look[2]],
});
const panR = (look: V3 = [0, 2.2, -3]): Cam => ({
	pf: [4, 2.3, 10.5],
	pt: [-4, 2.3, 10.5],
	lf: [look[0] + 1.5, look[1], look[2]],
	lt: [look[0] - 1.5, look[1], look[2]],
});
const close = (look: V3): Cam => ({
	pf: [0, 1.9, 5.8],
	pt: [0, 1.8, 4.8],
	lf: look,
	lt: look,
});
const orbit = (look: V3 = [0, 2.0, -2]): Cam => ({
	pf: [-7, 2.8, 9],
	pt: [7, 2.8, 9],
	lf: look,
	lt: look,
});
const track = (look: V3 = [0, 2.2, -3]): Cam => ({
	pf: [-5, 2.3, 9],
	pt: [5, 2.3, 9],
	lf: look,
	lt: look,
});

const C = (
	x: number,
	z: number,
	shirt: string,
	emotion: DriverEmotion,
	extra: Partial<BeatChar> = {},
): BeatChar => ({x, z, shirt, emotion, ...extra});

/* ---- the beats: 289 planned shots grouped into ~60 beats ---- */
export const BEATS: Beat[] = [
	// ---- PART 1: hook, Europe, Scott, Pullman (0–124s) ----
	{t0: 0.0, t1: 5.0, set: 'coffee', variant: 0, cam: push([0, 1.8, -2]), chars: [
		C(-1.5, -1, '#1565C0', 'neutral'),
		C(2.0, -4.2, '#FFFFFF', 'happy', {yaw: 0}),
	]},
	{t0: 5.0, t1: 6.2, set: 'coffee', variant: 1, cam: close([-2, 1.4, -3]), chars: [], hud: {text: '$5', color: '#FFD54F'}},
	{t0: 6.2, t1: 8.3, set: 'coffee', variant: 2, cam: close([0.6, 2.0, -2.6]), chars: [
		C(-1.5, -1, '#1565C0', 'neutral', {pose: 'point'}),
	]},
	{t0: 8.3, t1: 10.1, set: 'coffee', variant: 2, cam: close([0.6, 2.0, -2.6]), chars: [
		C(-1.5, -1, '#1565C0', 'shock', {pose: 'point'}),
	], hud: {text: '18%', color: '#00E676'}},
	{t0: 10.1, t1: 11.4, set: 'coffee', variant: 2, cam: close([0.6, 2.0, -2.6]), chars: [
		C(-1.5, -1, '#1565C0', 'shock'),
	], hud: {text: '25%', color: '#00E676'}},
	{t0: 11.4, t1: 14.4, set: 'coffee', variant: 0, cam: pull([0, 1.6, -2]), chars: [
		C(-1.5, -1, '#1565C0', 'confused', {pose: 'reach'}),
	]},
	{t0: 14.4, t1: 21.4, set: 'map', variant: 0, cam: push([0, 2.0, -6]), chars: [
		C(0, 0, '#B71C1C', 'confused', {pose: 'armsOut'}),
	]},
	{t0: 21.4, t1: 25.1, set: 'spotlight', variant: 0, cam: push([0, 1.8, -4]), chars: [], hud: {text: '$2.13', color: '#FFD54F'}},
	{t0: 25.1, t1: 31.3, set: 'manor', variant: 0, cam: panL([0, 2.0, -8]), chars: [
		C(-3.5, -2, '#7B1FA2', 'happy', {walk: true, walkDx: 0.35, yaw: Math.PI / 4}),
		C(-4.5, -1, '#B71C1C', 'happy', {walk: true, walkDx: 0.35, yaw: Math.PI / 4}),
		C(4.8, -5.5, '#37474F', 'neutral', {pose: 'bow'}),
	]},
	{t0: 31.3, t1: 36.0, set: 'inn', variant: 0, cam: panR([0, 1.8, -3]), chars: [
		C(-3.5, 0.5, '#1565C0', 'happy'),
		C(3.5, 1, '#2E7D32', 'happy'),
	]},
	{t0: 36.0, t1: 44.7, set: 'inn', variant: 1, cam: push([0, 2.5, -6]), chars: [
		C(-2, 0.5, '#1565C0', 'thinking', {pose: 'point'}),
		C(2, 0.5, '#2E7D32', 'confused'),
	]},
	{t0: 44.7, t1: 52.9, set: 'ocean', variant: 0, cam: track([-1, 1.5, -8]), chars: [
		C(3.5, -1, '#4A148C', 'happy', {walk: true, walkDx: 0.3, yaw: Math.PI / 4}),
		C(4.5, 0, '#00695C', 'happy', {walk: true, walkDx: 0.3, yaw: Math.PI / 4}),
	]},
	{t0: 52.9, t1: 56.7, set: 'ocean', variant: 0, cam: push([0, 1.6, -1]), chars: [
		C(0, 0, '#4A148C', 'happy', {pose: 'bow'}),
	]},
	{t0: 56.7, t1: 63.4, set: 'news', variant: 0, cam: push([0, 2.0, -5]), chars: [
		C(-2.5, 0, '#37474F', 'grumpy'),
		C(2.5, 0, '#5D4037', 'grumpy'),
	]},
	{t0: 63.4, t1: 72.5, set: 'study', variant: 0, cam: push([0, 1.8, -3]), chars: [
		C(0, -1.5, '#5D4037', 'thinking', {seated: true}),
	]},
	{t0: 72.5, t1: 79.9, set: 'study', variant: 1, cam: push([0, 1.8, -2]), chars: [
		C(0, 0, '#5D4037', 'happy', {pose: 'point'}),
	]},
	{t0: 79.9, t1: 84.1, set: 'train', variant: 0, cam: pull([-3.7, 1.8, -4]), chars: []},
	{t0: 84.1, t1: 91.6, set: 'trainIn', variant: 0, cam: panL([0, 1.8, -4]), chars: [
		C(-2.5, -1, '#1B4D2E', 'happy', {cap: '#1B4D2E'}),
		C(0, -1, '#1B4D2E', 'happy', {cap: '#1B4D2E'}),
		C(2.5, -1, '#1B4D2E', 'happy', {cap: '#1B4D2E'}),
	]},
	{t0: 91.6, t1: 96.8, set: 'trainIn', variant: 1, cam: push([0, 2.0, -3]), chars: [
		C(0, -1, '#1B4D2E', 'neutral', {cap: '#1B4D2E'}),
	], hud: {text: '$27.50 / MONTH', color: '#FFD54F'}},
	{t0: 96.8, t1: 99.9, set: 'trainIn', variant: 1, cam: close([0, 2.5, -5]), chars: [
		C(0, -1, '#1B4D2E', 'worry', {cap: '#1B4D2E'}),
	], hud: {text: '400 HOURS', color: '#FFFFFF'}},
	{t0: 99.9, t1: 104.3, set: 'trainIn', variant: 1, cam: push([0, 2.0, -3]), chars: [
		C(0, -1, '#1B4D2E', 'shock', {cap: '#1B4D2E'}),
	], hud: {text: '7¢ / HOUR', color: '#FFD54F'}},
	{t0: 104.3, t1: 109.2, set: 'trainIn', variant: 0, cam: push([0, 1.6, -1]), chars: [
		C(-1.5, -1, '#1B4D2E', 'happy', {cap: '#1B4D2E', pose: 'reach'}),
		C(1.5, -1, '#B71C1C', 'happy', {pose: 'reach'}),
	]},
	{t0: 109.2, t1: 124.0, set: 'train', variant: 1, cam: pull([0, 2.0, -6]), chars: [
		C(0, 0, '#1B4D2E', 'happy', {cap: '#1B4D2E'}),
		C(2.2, 0, '#1565C0', 'neutral', {pose: 'reach'}),
	]},

	// ---- PART 2: union, bans, the frozen $2.13 (124–257.5s) ----
	{t0: 124.2, t1: 131.4, set: 'union', variant: 0, cam: push([0, 2.0, -5]), chars: [
		C(-2.5, -1, '#1B4D2E', 'happy', {cap: '#1B4D2E', pose: 'cheer'}),
		C(0, -1, '#1B4D2E', 'happy', {cap: '#1B4D2E', pose: 'cheer'}),
		C(2.5, -1, '#1B4D2E', 'happy', {cap: '#1B4D2E', pose: 'cheer'}),
	], hud: {text: '1925', color: '#FFD54F'}},
	{t0: 131.4, t1: 136.4, set: 'union', variant: 1, cam: panL([0, 2.0, -5]), chars: [
		C(0, -2, '#1B4D2E', 'happy', {cap: '#1B4D2E', pose: 'point'}),
		C(-2.8, -1, '#1B4D2E', 'neutral', {cap: '#1B4D2E', seated: true}),
		C(2.8, -1, '#1B4D2E', 'neutral', {cap: '#1B4D2E', seated: true}),
	]},
	{t0: 136.4, t1: 140.8, set: 'union', variant: 1, cam: push([0, 2.0, -5]), chars: [
		C(0, -1, '#1B4D2E', 'happy', {cap: '#1B4D2E', pose: 'cheer'}),
		C(-2.5, -1, '#1B4D2E', 'happy', {cap: '#1B4D2E', pose: 'cheer'}),
	], hud: {text: '1937', color: '#FFD54F'}},
	{t0: 140.8, t1: 145.6, set: 'union', variant: 2, cam: push([0, 2.0, -4]), chars: [
		C(0, -1, '#1B4D2E', 'happy', {cap: '#1B4D2E'}),
	], hud: {text: 'SIGNED', color: '#00C853'}},
	{t0: 145.6, t1: 157.2, set: 'map', variant: 1, cam: panL([0, 2.0, -6]), chars: [], hud: {text: 'ILLEGAL', color: '#FF5252'}},
	{t0: 157.2, t1: 162.5, set: 'law', variant: 0, cam: push([0, 1.8, -2]), chars: [
		C(0, 0, '#1565C0', 'happy'),
	]},
	{t0: 162.5, t1: 171.3, set: 'map', variant: 2, cam: pull([0, 2.0, -6]), chars: [
		C(0, 0, '#37474F', 'confused', {pose: 'armsOut', cap: '#37474F'}),
	], hud: {text: 'GONE', color: '#BDBDBD'}},
	{t0: 171.3, t1: 178.1, set: 'law', variant: 1, cam: push([0, 2.5, -6]), chars: []},
	{t0: 178.1, t1: 180.0, set: 'law', variant: 1, cam: close([0, 3.0, -7]), chars: [], hud: {text: '25¢ / HOUR', color: '#FFD54F'}},
	{t0: 180.0, t1: 185.0, set: 'law', variant: 2, cam: push([0, 1.8, -2]), chars: [
		C(0, 0, '#8D6E63', 'worry'),
	]},
	{t0: 185.0, t1: 192.7, set: 'frozen', variant: 1, cam: push([0, 1.6, -2]), chars: [
		C(-5.2, 0.5, '#1565C0', 'neutral', {pose: 'reach'}),
	]},
	{t0: 192.7, t1: 197.0, set: 'frozen', variant: 2, cam: close([0, 1.4, -3]), chars: [], hud: {text: '$2.13', color: '#4FC3F7'}},
	{t0: 197.0, t1: 207.8, set: 'wage', variant: 2, cam: push([0, 1.8, -3]), chars: [], hud: {text: '35 YEARS', color: '#FFFFFF'}},
	{t0: 207.8, t1: 213.3, set: 'wage', variant: 0, cam: push([0, 1.8, -3]), chars: [], hud: {text: '$7.25', color: '#FFD54F'}},
	{t0: 213.3, t1: 221.8, set: 'wage', variant: 1, cam: push([0, 1.8, -3]), chars: [
		C(-3, 0.5, '#37474F', 'grumpy'),
		C(3, 0.5, '#1565C0', 'worry', {pose: 'reach'}),
	], hud: {text: '71%', color: '#FF8F00'}},
	{t0: 221.8, t1: 235.4, set: 'map', variant: 3, cam: panL([0, 2.0, -6]), chars: [], hud: {text: '7 STATES', color: '#00E676'}},
	{t0: 235.4, t1: 239.1, set: 'map', variant: 3, cam: push([0, 1.8, -2]), chars: [
		C(0, 0, '#2E7D32', 'happy', {pose: 'cheer'}),
	]},
	{t0: 239.1, t1: 244.1, set: 'emily', variant: 0, cam: push([-1.2, 1.9, 0]), chars: [
		C(3.5, 0, '#1565C0', 'happy'),
	], hud: {text: '10%', color: '#FFD54F'}},
	{t0: 244.1, t1: 250.0, set: 'emily', variant: 1, cam: push([0, 1.9, 0]), chars: [
		C(3.5, 0, '#FF8F00', 'happy'),
	], hud: {text: '15%', color: '#FF8F00'}},
	{t0: 250.0, t1: 257.5, set: 'emily', variant: 2, cam: pull([0, 1.9, 0]), chars: [
		C(3.5, 0, '#C62828', 'happy'),
	], hud: {text: '20%', color: '#FF5252'}},

	// ---- PART 3: Japan, France, the tip screen (257.6–384.1s) ----
	{t0: 257.6, t1: 263.1, set: 'japanSt', variant: 0, cam: push([0, 1.8, -6]), chars: [
		C(-3, 0, '#B71C1C', 'neutral', {walk: true, walkDx: 0.4, yaw: Math.PI / 4}),
		C(3, 1, '#1565C0', 'neutral', {walk: true, walkDx: -0.4, yaw: -Math.PI / 4}),
	]},
	{t0: 263.1, t1: 266.5, set: 'japanIn', variant: 0, cam: push([0, 1.6, -2]), chars: [
		C(-1.5, -1, '#37474F', 'neutral', {pose: 'reach'}),
		C(1.5, -1, '#C62828', 'neutral', {pose: 'bow'}),
	]},
	{t0: 266.5, t1: 271.4, set: 'japanIn', variant: 1, cam: push([0, 2.0, -4]), chars: [
		C(1.5, -1, '#C62828', 'happy', {pose: 'reach'}),
	]},
	{t0: 271.4, t1: 278.8, set: 'japanIn', variant: 2, cam: push([0, 1.6, -2]), chars: [
		C(-1.5, -1, '#37474F', 'happy', {pose: 'bow'}),
		C(1.5, -1, '#C62828', 'happy', {pose: 'bow'}),
	]},
	{t0: 278.8, t1: 284.8, set: 'japanSt', variant: 0, cam: track([0, 1.8, -4]), chars: [
		C(-4, 0, '#C62828', 'happy', {walk: true, walkDx: 0.8, yaw: Math.PI / 4, pose: 'reach'}),
		C(-5, 1, '#37474F', 'shock', {walk: true, walkDx: 0.8, yaw: Math.PI / 4}),
	]},
	{t0: 284.8, t1: 292.5, set: 'paris', variant: 1, cam: push([0, 2.0, -2]), chars: [
		C(-2, -0.5, '#212121', 'happy', {pose: 'reach'}),
		C(2.5, 0, '#1565C0', 'neutral'),
	]},
	{t0: 292.5, t1: 299.7, set: 'europe', variant: 1, cam: push([0, 1.8, -3]), chars: [
		C(0, 0, '#2E7D32', 'happy', {pose: 'holdCheck'}),
	]},
	{t0: 299.7, t1: 303.5, set: 'diner', variant: 1, cam: push([0, 2.5, -7]), chars: [
		C(0, 0, '#1565C0', 'worry'),
	]},
	{t0: 303.5, t1: 309.3, set: 'diner', variant: 2, cam: push([0, 1.6, -1]), chars: [
		C(0, 0, '#1565C0', 'worry'),
	]},
	{t0: 309.3, t1: 313.1, set: 'tablet', variant: 0, cam: push([0, 2.2, -4]), chars: [
		C(-3.5, 0, '#37474F', 'happy'),
	]},
	{t0: 313.1, t1: 318.8, set: 'tablet', variant: 2, cam: close([0, 2.2, -4]), chars: [], hud: {text: '20%', color: '#00E676'}},
	{t0: 318.8, t1: 326.8, set: 'tablet', variant: 5, cam: push([0, 2.2, -4]), chars: [
		C(-2.5, 0, '#1565C0', 'thinking', {pose: 'reach'}),
	]},
	{t0: 326.8, t1: 335.0, set: 'nyc', variant: 1, cam: push([0, 2.0, 0]), chars: [
		C(3.2, 2, '#FFC400', 'neutral', {cap: '#FFC400'}),
	], hud: {text: '13,800,000', color: '#00E676'}},
	{t0: 335.0, t1: 343.2, set: 'pew', variant: 0, cam: push([0, 2.0, -5]), chars: [
		C(-2.5, 0, '#1565C0', 'neutral'),
		C(0, 0, '#B71C1C', 'neutral'),
		C(2.5, 0, '#2E7D32', 'neutral'),
	], hud: {text: '72%', color: '#FFD54F'}},
	{t0: 343.2, t1: 351.4, set: 'pew', variant: 1, cam: push([0, 1.5, 0]), chars: [], hud: {text: '20%', color: '#FF5252'}},
	{t0: 351.4, t1: 360.0, set: 'pew', variant: 3, cam: push([0, 1.5, 0]), chars: [
		C(3.8, 0.5, '#1565C0', 'confused', {pose: 'armsOut'}),
	], hud: {text: '1 IN 4', color: '#FFD54F'}},
	{t0: 360.0, t1: 369.0, set: 'nyc', variant: 0, cam: track([0, 1.8, -2]), chars: [
		C(-3, 1, '#37474F', 'neutral', {walk: true, walkDx: 0.35, yaw: Math.PI / 4}),
	]},
	{t0: 369.0, t1: 375.1, set: 'pew', variant: 2, cam: panL([0, 2.2, -5]), chars: []},
	{t0: 375.1, t1: 380.7, set: 'pew', variant: 1, cam: push([0, 1.5, 0]), chars: [
		C(3.8, 0.5, '#37474F', 'worry', {pose: 'armsOut'}),
	]},
	{t0: 380.7, t1: 384.1, set: 'tablet', variant: 0, cam: close([0, 2.2, -4]), chars: [
		C(-2.5, 0, '#1565C0', 'thinking', {pose: 'reach'}),
	]},

	// ---- PART 4: Cornell, tax law, who keeps it, payoff (384.7–470.8s) ----
	{t0: 384.7, t1: 392.3, set: 'cornell', variant: 0, cam: panL([0, 2.5, -8]), chars: [
		C(0, 0, '#5D4037', 'thinking', {pose: 'point'}),
		C(-3, 1, '#1565C0', 'neutral', {walk: true, walkDx: 0.25, yaw: Math.PI / 4}),
	]},
	{t0: 392.3, t1: 398.6, set: 'cornell', variant: 1, cam: push([0, 1.8, -2]), chars: [
		C(-2.5, 0, '#2E7D32', 'happy', {pose: 'cheer'}),
		C(2.5, 0, '#C62828', 'worry'),
		C(0, 1, '#5D4037', 'shock', {pose: 'point'}),
	]},
	{t0: 398.6, t1: 403.7, set: 'cornell', variant: 2, cam: push([0, 1.8, -2]), chars: [
		C(0, 0, '#4A148C', 'thinking'),
	], hud: {text: 'HABIT', color: '#CE93D8'}},
	{t0: 403.7, t1: 411.2, set: 'tax', variant: 0, cam: push([0, 2.5, -6]), chars: [
		C(0, 0, '#1B5E20', 'happy', {pose: 'cheer'}),
	], hud: {text: '$25,000 TAX-FREE', color: '#00E676'}},
	{t0: 411.2, t1: 417.1, set: 'tax', variant: 1, cam: push([0, 1.8, -3]), chars: [
		C(2, 0, '#37474F', 'grumpy', {pose: 'point'}),
		C(-2.5, 0, '#1565C0', 'neutral'),
	], hud: {text: 'PAY', color: '#FFD54F'}},
	{t0: 417.1, t1: 426.6, set: 'split', variant: 0, cam: pull([0, 1.8, -2]), chars: [
		C(-2.5, 0, '#212121', 'happy'),
		C(0, 0, '#FFFFFF', 'happy', {cap: '#FFFFFF'}),
		C(2.5, 0, '#1565C0', 'happy'),
	], hud: {text: '20%', color: '#00E676'}},
	{t0: 426.6, t1: 430.6, set: 'split', variant: 1, cam: close([0, 1.6, -1]), chars: [
		C(0, 0.5, '#1565C0', 'worry', {pose: 'point'}),
	], hud: {text: 'NOT A TIP', color: '#FF5252'}},
	{t0: 430.6, t1: 433.4, set: 'split', variant: 2, cam: push([0, 1.6, -1]), chars: [
		C(0, 0, '#212121', 'worry', {pose: 'armsOut'}),
	]},
	{t0: 433.4, t1: 441.4, set: 'closing', variant: 0, cam: pull([0, 2.0, -4]), chars: [
		C(0, 0, '#1565C0', 'thinking', {pose: 'point'}),
	], hud: {text: 'TRUTH', color: '#FFD54F'}},
	{t0: 441.4, t1: 450.2, set: 'closing', variant: 1, cam: orbit([0, 1.8, -3]), chars: [
		C(-2.5, 0, '#4A148C', 'happy', {pose: 'bow'}),
		C(2.5, 0, '#37474F', 'grumpy', {pose: 'reach'}),
	], hud: {text: '$2.13', color: '#4FC3F7'}},
	{t0: 450.2, t1: 457.7, set: 'closing', variant: 2, cam: push([0, 1.8, -2]), chars: [
		C(0, 0, '#1565C0', 'worry'),
	]},
	{t0: 457.7, t1: 464.5, set: 'closing', variant: 2, cam: push([0, 1.8, -2]), chars: [
		C(0, 0, '#1565C0', 'shock', {pose: 'point'}),
	]},
	{t0: 464.5, t1: 470.8, set: 'closing', variant: 2, cam: pull([0, 1.8, -2]), chars: [
		C(0, 0, '#1565C0', 'happy'),
	], hud: {text: 'WHY YOU TIP?', color: '#FFD54F'}},
];

export type TippingState = {
	beat: Beat;
	progress: number; // 0..1 within the beat (smoothstepped)
	camPos: V3;
	camLook: V3;
	t: number;
};

function lerp(a: number, b: number, p: number): number {
	return a + (b - a) * p;
}

function lerpV3(a: V3, b: V3, p: number): V3 {
	return [lerp(a[0], b[0], p), lerp(a[1], b[1], p), lerp(a[2], b[2], p)];
}

function smooth(p: number): number {
	const c = Math.max(0, Math.min(1, p));
	return c * c * (3 - 2 * c);
}

export function getTippingState(frame: number): TippingState {
	const t = frame / FPS;
	let beat = BEATS[BEATS.length - 1];
	for (const b of BEATS) {
		if (t >= b.t0 && t < b.t1) {
			beat = b;
			break;
		}
		if (t < b.t0) {
			beat = b;
			break;
		}
	}
	const raw = (t - beat.t0) / Math.max(0.01, beat.t1 - beat.t0);
	const progress = smooth(raw);
	return {
		beat,
		progress,
		camPos: lerpV3(beat.cam.pf, beat.cam.pt, progress),
		camLook: lerpV3(beat.cam.lf, beat.cam.lt, progress),
		t,
	};
}

/** A beat character's world position at time t (walkers advance). */
export function charPosition(c: BeatChar, t: number, beat: Beat): [number, number, number] {
	const dx = (c.walkDx ?? 0) * Math.max(0, t - beat.t0);
	return [c.x + dx, 0, c.z];
}
