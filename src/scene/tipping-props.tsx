import React from 'react';
import * as THREE from 'three';
import {globeTexture, mulberry32, textTexture} from './textures';

function useMemoTexture(fn: () => THREE.CanvasTexture) {
	// eslint-disable-next-line react-hooks/exhaustive-deps
	return React.useMemo(fn, []);
}

/** Flat board with canvas-text labels (signs, menus, receipts, documents). */
export const Board: React.FC<{
	lines: {text: string; size: number; color: string; y: number; bold?: boolean}[];
	bg?: string;
	w?: number;
	h?: number;
	position?: [number, number, number];
	rotY?: number;
	scale?: number;
}> = ({lines, bg = '#FFFFFF', w = 512, h = 384, position = [0, 0, 0], rotY = 0, scale = 1}) => {
	// line y values are written for a 384-tall canvas; rescale for shorter boards
	const scaled = lines.map((l) => ({...l, y: (l.y * h) / 384}));
	const tex = useMemoTexture(() => textTexture({bg, lines: scaled, w, h}));
	return (
		<group position={position} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
			<mesh>
				<boxGeometry args={[(w / h) * 1.6, 1.6, 0.06]} />
				<meshStandardMaterial color="#5D4037" roughness={0.6} />
			</mesh>
			<mesh position={[0, 0, 0.04]}>
				<planeGeometry args={[(w / h) * 1.5, 1.5]} />
				<meshBasicMaterial map={tex} />
			</mesh>
		</group>
	);
};

/** Single gold coin (flat disc, gold rim). */
export const Coin: React.FC<{
	position?: [number, number, number];
	scale?: number;
	rotY?: number;
	rotX?: number;
}> = ({position = [0, 0, 0], scale = 1, rotY = 0, rotX = 0}) => (
	<group position={position} rotation={[rotX, rotY, 0]} scale={[scale, scale, scale]}>
		<mesh>
			<cylinderGeometry args={[0.22, 0.22, 0.05, 24]} />
			<meshStandardMaterial color="#FFC107" metalness={0.85} roughness={0.25} />
		</mesh>
		<mesh position={[0, 0.028, 0]} rotation={[-Math.PI / 2, 0, 0]}>
			<circleGeometry args={[0.17, 24]} />
			<meshStandardMaterial color="#FFD54F" metalness={0.9} roughness={0.2} />
		</mesh>
		<mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
			<circleGeometry args={[0.09, 24]} />
			<meshStandardMaterial color="#B8860B" metalness={0.9} roughness={0.3} />
		</mesh>
	</group>
);

/** A pile of gold coins. */
export const CoinPile: React.FC<{
	position?: [number, number, number];
	count?: number;
	scale?: number;
}> = ({position = [0, 0, 0], count = 9, scale = 1}) => {
	const coins = React.useMemo(() => {
		const rnd = mulberry32(5);
		return Array.from({length: count}, (_, i) => ({
			x: (rnd() - 0.5) * 0.7,
			y: 0.03 + Math.floor(i / 3) * 0.055,
			z: (rnd() - 0.5) * 0.5,
			r: rnd() * Math.PI,
		}));
	}, [count]);
	return (
		<group position={position} scale={[scale, scale, scale]}>
			{coins.map((c, i) => (
				<Coin key={i} position={[c.x, c.y, c.z]} rotY={c.r} />
			))}
		</group>
	);
};

/** Paper coffee cup with lid + steam + $5 tag. */
export const CoffeeCup: React.FC<{
	position?: [number, number, number];
	scale?: number;
	price?: boolean;
}> = ({position = [0, 0, 0], scale = 1, price = false}) => (
	<group position={position} scale={[scale, scale, scale]}>
		<mesh position={[0, 0.28, 0]}>
			<cylinderGeometry args={[0.22, 0.17, 0.55, 20]} />
			<meshStandardMaterial color="#FFF8E1" roughness={0.5} />
		</mesh>
		<mesh position={[0, 0.28, 0]}>
			<cylinderGeometry args={[0.23, 0.23, 0.14, 20]} />
			<meshStandardMaterial color="#E65100" roughness={0.4} />
		</mesh>
		<mesh position={[0, 0.58, 0]}>
			<cylinderGeometry args={[0.2, 0.23, 0.07, 20]} />
			<meshStandardMaterial color="#6D4C41" roughness={0.4} />
		</mesh>
		{/* steam wisps */}
		{[-0.06, 0.05].map((x, i) => (
			<mesh key={i} position={[x, 0.78, 0]}>
				<sphereGeometry args={[0.05, 8, 8]} />
				<meshBasicMaterial color="#FFFFFF" transparent opacity={0.55} />
			</mesh>
		))}
		{price && (
			<Board
				lines={[{text: '$5', size: 150, color: '#1B5E20', y: 190}]}
				bg="#FFFDE7"
				w={256}
				h={256}
				position={[0.55, 0.35, 0.1]}
				rotY={-0.3}
				scale={0.45}
			/>
		)}
	</group>
);

/** The tip tablet: dark body, glowing screen, 18/20/25% buttons. glow = index (0/1/2) or -1. */
export const TipTablet: React.FC<{
	position?: [number, number, number];
	rotY?: number;
	scale?: number;
	glow?: number;
	spin?: number;
}> = ({position = [0, 0, 0], rotY = 0, scale = 1, glow = -1, spin = 0}) => {
	const screen = useMemoTexture(() =>
		textTexture({
			bg: '#101418',
			lines: [
				{text: 'ADD A TIP?', size: 64, color: '#FFFFFF', y: 70},
				{text: '18%  20%  25%', size: 58, color: '#4FC3F7', y: 220},
				{text: 'NO TIP', size: 48, color: '#78909C', y: 320},
			],
			w: 512,
			h: 384,
		}),
	);
	const btnX = [-0.62, 0, 0.62];
	return (
		<group position={position} rotation={[0, rotY + spin, 0]} scale={[scale, scale, scale]}>
			<mesh>
				<boxGeometry args={[2.3, 1.7, 0.12]} />
				<meshStandardMaterial color="#263238" roughness={0.35} metalness={0.4} />
			</mesh>
			<mesh position={[0, 0, 0.07]}>
				<planeGeometry args={[2.15, 1.55]} />
				<meshBasicMaterial map={screen} />
			</mesh>
			{/* glowing button highlight */}
			{glow >= 0 && glow <= 2 && (
				<mesh position={[btnX[glow], -0.11, 0.09]}>
					<planeGeometry args={[0.5, 0.42]} />
					<meshBasicMaterial color="#00E676" transparent opacity={0.45} />
				</mesh>
			)}
			<mesh position={[0, -0.95, 0]}>
				<boxGeometry args={[0.5, 0.2, 0.3]} />
				<meshStandardMaterial color="#37474F" roughness={0.5} />
			</mesh>
		</group>
	);
};

/** Vertical wage bars: [{label, value(0..1), color, frozen?}] */
export const WageBars: React.FC<{
	bars: {label: string; value: number; color: string; frozen?: boolean}[];
	position?: [number, number, number];
	scale?: number;
}> = ({bars, position = [0, 0, 0], scale = 1}) => (
	<group position={position} scale={[scale, scale, scale]}>
		{bars.map((b, i) => {
			const x = (i - (bars.length - 1) / 2) * 1.9;
			const h = Math.max(0.15, b.value * 3.2);
			return (
				<group key={i} position={[x, 0, 0]}>
					<mesh position={[0, h / 2, 0]}>
						<boxGeometry args={[1.1, h, 0.5]} />
						<meshStandardMaterial
							color={b.color}
							roughness={0.35}
							metalness={0.25}
							emissive={b.frozen ? '#4FC3F7' : '#000000'}
							emissiveIntensity={b.frozen ? 0.35 : 0}
						/>
					</mesh>
					{b.frozen && (
						<>
							<mesh position={[0, h + 0.25, 0]}>
								<boxGeometry args={[1.3, 0.08, 0.6]} />
								<meshBasicMaterial color="#B3E5FC" transparent opacity={0.8} />
							</mesh>
							<mesh position={[-0.3, h + 0.45, 0]}>
								<sphereGeometry args={[0.07, 8, 8]} />
								<meshBasicMaterial color="#E1F5FE" />
							</mesh>
							<mesh position={[0.35, h + 0.55, 0]}>
								<sphereGeometry args={[0.06, 8, 8]} />
								<meshBasicMaterial color="#E1F5FE" />
							</mesh>
						</>
					)}
					<Board
						lines={[{text: b.label, size: 56, color: '#111111', y: 190}]}
						bg="#FFFFFF"
						w={512}
						h={256}
						position={[0, h + 0.65, 0.3]}
						scale={0.55}
					/>
				</group>
			);
		})}
	</group>
);

/** Glass tip jar with coins + label. */
export const TipJar: React.FC<{
	position?: [number, number, number];
	label: string;
	fill?: number;
	scale?: number;
}> = ({position = [0, 0, 0], label, fill = 0.5, scale = 1}) => (
	<group position={position} scale={[scale, scale, scale]}>
		<mesh position={[0, 0.55, 0]}>
			<cylinderGeometry args={[0.45, 0.4, 1.1, 20]} />
			<meshPhysicalMaterial
				color="#B3E5FC"
				transparent
				opacity={0.25}
				roughness={0.1}
				metalness={0}
			/>
		</mesh>
		{/* glass rim */}
		<mesh position={[0, 1.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
			<torusGeometry args={[0.45, 0.04, 8, 24]} />
			<meshStandardMaterial color="#90CAF9" roughness={0.2} metalness={0.4} />
		</mesh>
		<mesh position={[0, 0.15 + fill * 0.5, 0]}>
			<cylinderGeometry args={[0.38, 0.36, fill * 0.9, 16]} />
			<meshStandardMaterial color="#FFB300" metalness={0.75} roughness={0.25} />
		</mesh>
		<Board
			lines={[{text: label, size: 110, color: '#C62828', y: 190}]}
			bg="#FFF8E1"
			w={512}
			h={256}
			position={[0, 0.16, 0.48]}
			scale={0.36}
		/>
	</group>
);

/** A book (cover + pages). */
export const Book: React.FC<{
	title: string;
	subtitle?: string;
	cover: string;
	position?: [number, number, number];
	rotY?: number;
	scale?: number;
}> = ({title, subtitle, cover, position = [0, 0, 0], rotY = 0, scale = 1}) => {
	const titleSize = title.length > 12 ? 46 : 64;
	const subSize = subtitle && subtitle.length > 14 ? 42 : 52;
	const tex = useMemoTexture(() =>
		textTexture({
			bg: cover,
			lines: [
				{text: title, size: titleSize, color: '#FFFFFF', y: 150},
				...(subtitle
					? [{text: subtitle, size: subSize, color: '#FFD54F', y: 240}]
					: []),
			],
			w: 512,
			h: 640,
		}),
	);
	return (
		<group position={position} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
			<mesh>
				<boxGeometry args={[1.3, 1.7, 0.28]} />
				<meshStandardMaterial color="#FFFFFF" roughness={0.8} />
			</mesh>
			<mesh position={[0, 0, 0.15]}>
				<planeGeometry args={[1.2, 1.6]} />
				<meshBasicMaterial map={tex} />
			</mesh>
		</group>
	);
};

/** White paper receipt with lines of text. */
export const Receipt: React.FC<{
	lines: string[];
	highlight?: number;
	position?: [number, number, number];
	rotY?: number;
	scale?: number;
}> = ({lines, highlight = -1, position = [0, 0, 0], rotY = 0, scale = 1}) => {
	// auto-fit: never let a line run past the canvas edges
	const fitted = lines.map((t, i) => {
		const base = i === highlight ? 64 : 50;
		const fit = Math.floor(470 / (0.62 * Math.max(1, t.length)));
		return {
			text: t,
			size: Math.min(base, fit),
			color: i === highlight ? '#B71C1C' : '#222222',
			y: 70 + i * 62,
		};
	});
	const tex = useMemoTexture(() =>
		textTexture({
			bg: '#FFFFFF',
			lines: fitted,
			w: 512,
			h: 640,
		}),
	);
	return (
		<group position={position} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
			<mesh>
				<planeGeometry args={[1.5, 1.9]} />
				<meshBasicMaterial map={tex} />
			</mesh>
			<mesh position={[0, -1.0, 0]}>
				<planeGeometry args={[1.5, 0.12]} />
				<meshBasicMaterial color="#FFFFFF" />
			</mesh>
		</group>
	);
};

/** Pullman luxury sleeping car (side view, faces +X). */
export const TrainCar: React.FC<{
	position?: [number, number, number];
	rotY?: number;
	scale?: number;
}> = ({position = [0, 0, 0], rotY = 0, scale = 1}) => {
	const windows = [-2.6, -1.7, -0.8, 0.1, 1.0, 1.9, 2.8];
	return (
		<group position={position} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
			{/* body: deep green with gold trim */}
			<mesh position={[0, 1.35, 0]}>
				<boxGeometry args={[7.6, 1.9, 2.2]} />
				<meshStandardMaterial color="#1B4D2E" roughness={0.35} metalness={0.3} />
			</mesh>
			<mesh position={[0, 2.38, 0]}>
				<boxGeometry args={[7.8, 0.28, 2.3]} />
				<meshStandardMaterial color="#C9A227" metalness={0.85} roughness={0.25} />
			</mesh>
			<mesh position={[0, 0.42, 0]}>
				<boxGeometry args={[7.6, 0.18, 2.2]} />
				<meshStandardMaterial color="#C9A227" metalness={0.85} roughness={0.25} />
			</mesh>
			{/* lit arched windows */}
			{windows.map((x) => (
				<mesh key={x} position={[x, 1.45, 1.12]}>
					<planeGeometry args={[0.62, 0.9]} />
					<meshBasicMaterial color="#FFE082" />
				</mesh>
			))}
			<Board
				lines={[{text: 'PULLMAN', size: 72, color: '#FFD54F', y: 190}]}
				bg="#1B4D2E"
				w={512}
				h={192}
				position={[0, 2.0, 1.14]}
				scale={0.7}
			/>
			{/* wheels + bogies */}
			{[-2.6, -2.0, 2.0, 2.6].map((x) => (
				<mesh key={x} position={[x, 0.28, 1.05]} rotation={[Math.PI / 2, 0, 0]}>
					<cylinderGeometry args={[0.3, 0.3, 0.1, 16]} />
					<meshStandardMaterial color="#1A1A1A" roughness={0.6} metalness={0.5} />
				</mesh>
			))}
			{/* rails */}
			<mesh position={[0, 0.03, 1.0]} rotation={[0, 0, 0]}>
				<boxGeometry args={[9, 0.06, 0.12]} />
				<meshStandardMaterial color="#9AA0A6" metalness={0.8} roughness={0.3} />
			</mesh>
			<mesh position={[0, 0.03, -1.0]}>
				<boxGeometry args={[9, 0.06, 0.12]} />
				<meshStandardMaterial color="#9AA0A6" metalness={0.8} roughness={0.3} />
			</mesh>
		</group>
	);
};

/** Simplified but recognisable USA silhouette, drawn on canvas (a flat
 *  ShapeGeometry polygon reads as a blob on screen). State highlights are
 *  positioned in the same -5..5 / -3..3 map units as before. */
export const USMap: React.FC<{
	highlights?: {x: number; y: number; color: string; r?: number}[];
	position?: [number, number, number];
	scale?: number;
	baseColor?: string;
}> = ({highlights = [], position = [0, 0, 0], scale = 1, baseColor = '#90CAF9'}) => {
	const tex = useMemoTexture(() => {
		const c = document.createElement('canvas');
		c.width = 1024;
		c.height = 560;
		const ctx = c.getContext('2d')!;
		// USA outline (canvas coords): straight northern border, Great Lakes
		// dip, Maine point, east coast, Florida peninsula, Gulf, Texas, west coast
		const pts: [number, number][] = [
			[70, 140], [55, 230], [80, 320], [110, 420], [150, 440], [220, 430],
			[280, 440], [330, 470], [400, 450], [460, 430], [540, 410], [600, 400],
			[640, 440], [680, 520], [700, 440], [730, 400], [780, 360], [830, 320],
			[870, 270], [900, 210], [930, 160], [900, 110], [845, 85], [800, 110],
			[740, 90], [690, 125], [640, 95], [580, 85], [500, 75], [400, 70],
			[300, 75], [200, 95], [130, 115],
		];
		ctx.beginPath();
		ctx.moveTo(pts[0][0], pts[0][1]);
		for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
		ctx.closePath();
		ctx.fillStyle = baseColor;
		ctx.fill();
		ctx.strokeStyle = '#FFFFFF';
		ctx.lineWidth = 8;
		ctx.stroke();
		// Alaska + Hawaii
		ctx.beginPath();
		ctx.ellipse(150, 500, 70, 34, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.beginPath();
		ctx.arc(320, 512, 14, 0, Math.PI * 2);
		ctx.fill();
		// state highlights (map units -> canvas)
		for (const h of highlights) {
			const cx = ((h.x + 5.2) / 10.4) * 1024;
			const cy = ((2.7 - h.y) / 5.4) * 560;
			ctx.beginPath();
			ctx.arc(cx, cy, (h.r ?? 0.42) * 95, 0, Math.PI * 2);
			ctx.fillStyle = h.color;
			ctx.globalAlpha = 0.92;
			ctx.fill();
			ctx.globalAlpha = 1;
		}
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = THREE.SRGBColorSpace;
		t.anisotropy = 4;
		return t;
	});
	return (
		<group position={position} scale={[scale, scale, scale]}>
			<mesh>
				<planeGeometry args={[10.4, 5.7]} />
				<meshBasicMaterial map={tex} transparent />
			</mesh>
		</group>
	);
};

/** Spinning globe. */
export const Globe: React.FC<{
	position?: [number, number, number];
	frame: number;
	scale?: number;
}> = ({position = [0, 0, 0], frame, scale = 1}) => {
	const tex = useMemoTexture(() => globeTexture());
	return (
		<group position={position} scale={[scale, scale, scale]}>
			<mesh rotation={[0.2, frame * 0.01, 0]}>
				<sphereGeometry args={[1.6, 32, 24]} />
				<meshStandardMaterial map={tex} roughness={0.6} />
			</mesh>
		</group>
	);
};

/** Red torii gate. */
export const ToriiGate: React.FC<{
	position?: [number, number, number];
	scale?: number;
}> = ({position = [0, 0, 0], scale = 1}) => (
	<group position={position} scale={[scale, scale, scale]}>
		<mesh position={[-1.1, 1.3, 0]}>
			<cylinderGeometry args={[0.14, 0.16, 2.6, 10]} />
			<meshStandardMaterial color="#C62828" roughness={0.5} />
		</mesh>
		<mesh position={[1.1, 1.3, 0]}>
			<cylinderGeometry args={[0.14, 0.16, 2.6, 10]} />
			<meshStandardMaterial color="#C62828" roughness={0.5} />
		</mesh>
		<mesh position={[0, 2.75, 0]}>
			<boxGeometry args={[3.2, 0.28, 0.3]} />
			<meshStandardMaterial color="#C62828" roughness={0.5} />
		</mesh>
		<mesh position={[0, 2.35, 0]}>
			<boxGeometry args={[2.6, 0.18, 0.22]} />
			<meshStandardMaterial color="#8E0000" roughness={0.5} />
		</mesh>
		<mesh position={[0, 3.0, 0]}>
			<boxGeometry args={[0.5, 0.35, 0.34]} />
			<meshStandardMaterial color="#212121" roughness={0.5} />
		</mesh>
	</group>
);

/** Eiffel Tower silhouette (dark iron + gold lights). */
export const EiffelTower: React.FC<{
	position?: [number, number, number];
	scale?: number;
}> = ({position = [0, 0, 0], scale = 1}) => (
	<group position={position} scale={[scale, scale, scale]}>
		<mesh position={[0, 0.8, 0]}>
			<boxGeometry args={[1.8, 1.6, 0.4]} />
			<meshStandardMaterial color="#3B3B4D" roughness={0.6} metalness={0.4} />
		</mesh>
		<mesh position={[0, 2.2, 0]}>
			<boxGeometry args={[1.2, 1.4, 0.35]} />
			<meshStandardMaterial color="#3B3B4D" roughness={0.6} metalness={0.4} />
		</mesh>
		<mesh position={[0, 3.5, 0]}>
			<boxGeometry args={[0.7, 1.2, 0.3]} />
			<meshStandardMaterial color="#3B3B4D" roughness={0.6} metalness={0.4} />
		</mesh>
		<mesh position={[0, 4.5, 0]}>
			<cylinderGeometry args={[0.06, 0.16, 1.2, 8]} />
			<meshStandardMaterial color="#3B3B4D" roughness={0.6} metalness={0.4} />
		</mesh>
		<mesh position={[0, 5.2, 0]}>
			<sphereGeometry args={[0.12, 10, 10]} />
			<meshBasicMaterial color="#FFD54F" />
		</mesh>
		<mesh position={[0, 1.6, 0.22]}>
			<boxGeometry args={[1.6, 0.14, 0.05]} />
			<meshBasicMaterial color="#FFD54F" />
		</mesh>
	</group>
);

/** Taxi meter with fare display. */
export const TaxiMeter: React.FC<{
	position?: [number, number, number];
	scale?: number;
	fare?: string;
}> = ({position = [0, 0, 0], scale = 1, fare = '$12.40'}) => {
	const tex = useMemoTexture(() =>
		textTexture({
			bg: '#111111',
			lines: [
				{text: 'TAXI', size: 56, color: '#FFD54F', y: 60},
				{text: fare, size: 110, color: '#00E676', y: 180},
				{text: 'TIP 20%', size: 48, color: '#FFFFFF', y: 300},
			],
			w: 512,
			h: 384,
		}),
	);
	return (
		<group position={position} scale={[scale, scale, scale]}>
			<mesh>
				<boxGeometry args={[1.6, 1.2, 0.5]} />
				<meshStandardMaterial color="#212121" roughness={0.4} />
			</mesh>
			<mesh position={[0, 0, 0.26]}>
				<planeGeometry args={[1.4, 1.0]} />
				<meshBasicMaterial map={tex} />
			</mesh>
		</group>
	);
};

/** Unfurling union banner. */
export const Banner: React.FC<{
	text: string;
	sub?: string;
	position?: [number, number, number];
	scale?: number;
	bg?: string;
}> = ({text, sub, position = [0, 0, 0], scale = 1, bg = '#B71C1C'}) => {
	const tex = useMemoTexture(() =>
		textTexture({
			bg,
			lines: [
				{text, size: 64, color: '#FFD54F', y: 150},
				...(sub ? [{text: sub, size: 48, color: '#FFFFFF', y: 250}] : []),
			],
			w: 1024,
			h: 384,
		}),
	);
	return (
		<group position={position} scale={[scale, scale, scale]}>
			{/* hanging rod: pole at the LEFT edge so it never crosses the text */}
			<mesh position={[-2.15, 0.95, -0.06]}>
				<cylinderGeometry args={[0.07, 0.07, 4.4, 8]} />
				<meshStandardMaterial color="#6D4C41" roughness={0.7} />
			</mesh>
			<mesh position={[0, 0, 0]}>
				<planeGeometry args={[4.2, 1.55]} />
				<meshBasicMaterial map={tex} side={THREE.DoubleSide} />
			</mesh>
		</group>
	);
};

/** Calendar page with a big year. */
export const CalendarCard: React.FC<{
	year: string;
	subtitle?: string;
	position?: [number, number, number];
	scale?: number;
}> = ({year, subtitle = '— — — — —', position = [0, 0, 0], scale = 1}) => {
	const tex = useMemoTexture(() =>
		textTexture({
			bg: '#FFFDE7',
			lines: [
				{text: year, size: 200, color: '#B71C1C', y: 200},
				{text: subtitle, size: 48, color: '#795548', y: 330},
			],
			w: 512,
			h: 384,
		}),
	);
	return (
		<group position={position} scale={[scale, scale, scale]}>
			<mesh>
				<boxGeometry args={[1.9, 1.45, 0.08]} />
				<meshStandardMaterial color="#D7CCC8" roughness={0.8} />
			</mesh>
			<mesh position={[0, 0, 0.05]}>
				<planeGeometry args={[1.8, 1.35]} />
				<meshBasicMaterial map={tex} />
			</mesh>
		</group>
	);
};

/** $2.13 frozen inside an ice block. */
export const IceBlock: React.FC<{
	position?: [number, number, number];
	scale?: number;
	label?: string;
}> = ({position = [0, 0, 0], scale = 1, label = '$2.13'}) => (
	<group position={position} scale={[scale, scale, scale]}>
		<mesh>
			<boxGeometry args={[2.6, 2.0, 1.4]} />
			<meshPhysicalMaterial
				color="#B3E5FC"
				transparent
				opacity={0.55}
				roughness={0.15}
				metalness={0}
				clearcoat={1}
			/>
		</mesh>
		<Board
			lines={[{text: label, size: 150, color: '#0D47A1', y: 190}]}
			bg="#E1F5FE"
			w={512}
			h={256}
			position={[0, 0, 0.75]}
			scale={0.75}
		/>
		{[
			[-1.0, 1.15, 0.4],
			[0.9, 1.2, -0.3],
			[0.4, -1.1, 0.5],
		].map((p, i) => (
			<mesh key={i} position={p as [number, number, number]}>
				<sphereGeometry args={[0.09, 8, 8]} />
				<meshBasicMaterial color="#FFFFFF" />
			</mesh>
		))}
	</group>
);

/** Paper paycheque. */
export const Paycheck: React.FC<{
	text: string;
	position?: [number, number, number];
	rotY?: number;
	scale?: number;
}> = ({text, position = [0, 0, 0], rotY = 0, scale = 1}) => (
	<Board
		lines={[
			{text: 'PAY TO THE WORKER', size: 44, color: '#111111', y: 90},
			{text, size: 130, color: '#1B5E20', y: 230},
			{text: 'THANK YOU', size: 44, color: '#111111', y: 330},
		]}
		bg="#FFFFFF"
		w={1024}
		h={384}
		position={position}
		rotY={rotY}
		scale={scale}
	/>
);

/** Golden gift box with red ribbon. */
export const GiftBox: React.FC<{
	position?: [number, number, number];
	scale?: number;
	grey?: boolean;
}> = ({position = [0, 0, 0], scale = 1, grey = false}) => (
	<group position={position} scale={[scale, scale, scale]}>
		<mesh position={[0, 0.35, 0]}>
			<boxGeometry args={[0.9, 0.7, 0.9]} />
			<meshStandardMaterial
				color={grey ? '#9E9E9E' : '#FFD54F'}
				roughness={0.4}
				metalness={0.2}
			/>
		</mesh>
		<mesh position={[0, 0.75, 0]}>
			<boxGeometry args={[1.0, 0.16, 1.0]} />
			<meshStandardMaterial color={grey ? '#757575' : '#C62828'} roughness={0.4} />
		</mesh>
		<mesh position={[0, 0.4, 0]}>
			<boxGeometry args={[0.16, 0.75, 0.95]} />
			<meshStandardMaterial color={grey ? '#757575' : '#C62828'} roughness={0.4} />
		</mesh>
	</group>
);

/** Golden shield (tip survived the bans). */
export const Shield: React.FC<{
	position?: [number, number, number];
	scale?: number;
}> = ({position = [0, 0, 0], scale = 1}) => (
	<group position={position} scale={[scale, scale, scale]}>
		<mesh>
			<circleGeometry args={[1.0, 32]} />
			<meshStandardMaterial color="#FFD54F" metalness={0.7} roughness={0.25} side={THREE.DoubleSide} />
		</mesh>
		<mesh position={[0, 0, 0.02]}>
			<circleGeometry args={[0.78, 32]} />
			<meshStandardMaterial color="#C62828" roughness={0.4} side={THREE.DoubleSide} />
		</mesh>
		<mesh position={[0, 0, 0.04]}>
			<circleGeometry args={[0.5, 32]} />
			<meshBasicMaterial color="#FFD54F" />
		</mesh>
	</group>
);

/** Restaurant menu board with a price. */
export const MenuBoard: React.FC<{
	price: string;
	position?: [number, number, number];
	scale?: number;
}> = ({price, position = [0, 0, 0], scale = 1}) => (
	<Board
		lines={[
			{text: 'MENU', size: 80, color: '#FFD54F', y: 80},
			{text: 'COFFEE', size: 64, color: '#FFFFFF', y: 180},
			{text: price, size: 110, color: '#FFFFFF', y: 300},
		]}
		bg="#3E2723"
		w={512}
		h={384}
		position={position}
		scale={scale}
	/>
);

/** Gavel + sound block. */
export const Gavel: React.FC<{
	position?: [number, number, number];
	scale?: number;
}> = ({position = [0, 0, 0], scale = 1}) => (
	<group position={position} scale={[scale, scale, scale]}>
		<mesh position={[0, 0.35, 0]} rotation={[0, 0, 0.6]}>
			<cylinderGeometry args={[0.16, 0.16, 0.7, 12]} />
			<meshStandardMaterial color="#6D4C41" roughness={0.6} />
		</mesh>
		<mesh position={[0.35, 0.1, 0]} rotation={[0, 0, 0.6]}>
			<cylinderGeometry args={[0.05, 0.05, 0.9, 8]} />
			<meshStandardMaterial color="#8D6E63" roughness={0.6} />
		</mesh>
		<mesh position={[0, 0.05, 0]}>
			<cylinderGeometry args={[0.3, 0.34, 0.1, 16]} />
			<meshStandardMaterial color="#4E342E" roughness={0.6} />
		</mesh>
	</group>
);

/** Red X stamp over something (myth / not-a-tip). */
export const RedX: React.FC<{
	position?: [number, number, number];
	scale?: number;
}> = ({position = [0, 0, 0], scale = 1}) => (
	<group position={position} scale={[scale, scale, scale]}>
		<mesh rotation={[0, 0, Math.PI / 4]}>
			<boxGeometry args={[1.6, 0.22, 0.05]} />
			<meshBasicMaterial color="#D32F2F" />
		</mesh>
		<mesh rotation={[0, 0, -Math.PI / 4]}>
			<boxGeometry args={[1.6, 0.22, 0.05]} />
			<meshBasicMaterial color="#D32F2F" />
		</mesh>
	</group>
);
