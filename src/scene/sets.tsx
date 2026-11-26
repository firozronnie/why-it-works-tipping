import React from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {gradientTexture, woodTexture, brickTexture, nightTexture} from './textures';
import {
	Banner,
	Board,
	CalendarCard,
	CoffeeCup,
	Coin,
	CoinPile,
	EiffelTower,
	Gavel,
	GiftBox,
	Globe,
	IceBlock,
	MenuBoard,
	Paycheck,
	Receipt,
	RedX,
	Shield,
	TipJar,
	TipTablet,
	ToriiGate,
	TrainCar,
	USMap,
	WageBars,
	Book,
} from './tipping-props';

function useMemoTexture(fn: () => THREE.CanvasTexture) {
	// eslint-disable-next-line react-hooks/exhaustive-deps
	return React.useMemo(fn, []);
}

/** Gradient sky/wall backdrop + fog for the whole set. */
export const Backdrop: React.FC<{
	top: string;
	bottom: string;
	fog?: string;
	fogNear?: number;
	fogFar?: number;
}> = ({top, bottom, fog, fogNear = 30, fogFar = 110}) => {
	const tex = useMemoTexture(() => gradientTexture(top, bottom));
	const scene = useThree((s) => s.scene);
	React.useMemo(() => {
		scene.background = tex;
		scene.fog = fog ? new THREE.Fog(fog, fogNear, fogFar) : null;
	}, [tex, scene, fog, fogNear, fogFar]);
	return null;
};

/** Warm sun key + cool fill + hemisphere. */
export const Lights: React.FC<{
	keyColor?: string;
	keyIntensity?: number;
	fillColor?: string;
	hemiSky?: string;
	hemiGround?: string;
}> = ({
	keyColor = '#FFD27A',
	keyIntensity = 2.0,
	fillColor = '#BFE3F7',
	hemiSky = '#FFF3E0',
	hemiGround = '#8D6E63',
}) => (
	<>
		<hemisphereLight args={[hemiSky, hemiGround, 1.1]} />
		<directionalLight position={[-8, 14, 10]} intensity={keyIntensity} color={keyColor} />
		<directionalLight position={[8, 6, 12]} intensity={0.7} color={fillColor} />
	</>
);

export const Floor: React.FC<{
	color: string;
	y?: number;
	size?: number;
	wood?: boolean;
}> = ({color, y = 0, size = 80, wood = false}) => {
	const tex = useMemoTexture(() => {
		const t = woodTexture();
		t.repeat.set(10, 10);
		return t;
	});
	return (
		<mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
			<planeGeometry args={[size, size]} />
			{wood ? (
				<meshStandardMaterial map={tex} roughness={0.8} />
			) : (
				<meshStandardMaterial color={color} roughness={0.9} />
			)}
		</mesh>
	);
};

export const BackWall: React.FC<{
	top: string;
	bottom: string;
	z?: number;
	w?: number;
	h?: number;
}> = ({top, bottom, z = -12, w = 44, h = 12}) => {
	const tex = useMemoTexture(() => gradientTexture(top, bottom));
	return (
		<mesh position={[0, h / 2, z]}>
			<planeGeometry args={[w, h]} />
			<meshBasicMaterial map={tex} />
		</mesh>
	);
};

/** Lit window with frame + cross bars. */
export const Window: React.FC<{
	position: [number, number, number];
	w?: number;
	h?: number;
	sky?: string;
}> = ({position, w = 2.4, h = 3.0, sky = '#BFE3F7'}) => (
	<group position={position}>
		<mesh>
			<boxGeometry args={[w + 0.3, h + 0.3, 0.12]} />
			<meshStandardMaterial color="#5D4037" roughness={0.7} />
		</mesh>
		<mesh position={[0, 0, 0.07]}>
			<planeGeometry args={[w, h]} />
			<meshBasicMaterial color={sky} />
		</mesh>
		<mesh position={[0, 0, 0.09]}>
			<boxGeometry args={[0.08, h, 0.03]} />
			<meshBasicMaterial color="#5D4037" />
		</mesh>
		<mesh position={[0, 0, 0.09]}>
			<boxGeometry args={[w, 0.08, 0.03]} />
			<meshBasicMaterial color="#5D4037" />
		</mesh>
	</group>
);

/** Potted plant. */
export const Plant: React.FC<{position: [number, number, number]; scale?: number}> = ({
	position,
	scale = 1,
}) => (
	<group position={position} scale={[scale, scale, scale]}>
		<mesh position={[0, 0.25, 0]}>
			<cylinderGeometry args={[0.28, 0.2, 0.5, 12]} />
			<meshStandardMaterial color="#C62828" roughness={0.6} />
		</mesh>
		<mesh position={[0, 0.85, 0]}>
			<sphereGeometry args={[0.42, 10, 8]} />
			<meshStandardMaterial color="#2E7D32" roughness={0.85} />
		</mesh>
		<mesh position={[0.3, 0.65, 0.15]}>
			<sphereGeometry args={[0.3, 10, 8]} />
			<meshStandardMaterial color="#43A047" roughness={0.85} />
		</mesh>
		<mesh position={[-0.28, 0.7, -0.1]}>
			<sphereGeometry args={[0.28, 10, 8]} />
			<meshStandardMaterial color="#1B5E20" roughness={0.85} />
		</mesh>
	</group>
);

/** Warm table lamp. */
export const Lamp: React.FC<{position: [number, number, number]}> = ({position}) => (
	<group position={position}>
		<mesh position={[0, 0.4, 0]}>
			<cylinderGeometry args={[0.05, 0.08, 0.8, 8]} />
			<meshStandardMaterial color="#6D4C41" roughness={0.6} metalness={0.4} />
		</mesh>
		<mesh position={[0, 0.9, 0]}>
			<coneGeometry args={[0.35, 0.4, 12]} />
			<meshStandardMaterial color="#FF8F00" roughness={0.5} emissive="#FF8F00" emissiveIntensity={0.4} />
		</mesh>
		<mesh position={[0, 0.72, 0]}>
			<sphereGeometry args={[0.12, 10, 8]} />
			<meshBasicMaterial color="#FFE082" />
		</mesh>
	</group>
);

/** Drifting clouds. */
export const Clouds: React.FC<{frame: number; y?: number}> = ({frame, y = 14}) => (
	<>
		{[
			{x: -14, z: -40, s: 1.6},
			{x: 8, z: -55, s: 2.0},
			{x: 22, z: -35, s: 1.2},
			{x: -28, z: -50, s: 1.4},
		].map((c, i) => (
			<group
				key={i}
				position={[c.x + frame * 0.006, y, c.z]}
				scale={[c.s, c.s * 0.32, c.s]}
			>
				<mesh>
					<sphereGeometry args={[4, 12, 10]} />
					<meshBasicMaterial color="#FFFFFF" transparent opacity={0.8} fog={false} />
				</mesh>
			</group>
		))}
	</>
);

/** Simple round tree. */
export const Tree: React.FC<{
	position: [number, number, number];
	scale?: number;
	leaf?: string;
}> = ({position, scale = 1, leaf = '#2E7D32'}) => (
	<group position={position} scale={[scale, scale, scale]}>
		<mesh position={[0, 1.1, 0]}>
			<cylinderGeometry args={[0.18, 0.26, 2.2, 8]} />
			<meshStandardMaterial color="#6D4C41" roughness={0.9} />
		</mesh>
		<mesh position={[0, 2.9, 0]}>
			<sphereGeometry args={[1.35, 12, 10]} />
			<meshStandardMaterial color={leaf} roughness={0.85} />
		</mesh>
		<mesh position={[0.55, 2.3, 0.3]}>
			<sphereGeometry args={[0.9, 12, 10]} />
			<meshStandardMaterial color="#7BC47F" roughness={0.85} />
		</mesh>
	</group>
);

/** Café table with chairs. */
export const CafeTable: React.FC<{
	position: [number, number, number];
	cloth?: string;
}> = ({position, cloth = '#FFFFFF'}) => (
	<group position={position}>
		<mesh position={[0, 0.75, 0]}>
			<boxGeometry args={[2.2, 0.1, 1.4]} />
			<meshStandardMaterial color={cloth} roughness={0.8} />
		</mesh>
		<mesh position={[0, 0.35, 0]}>
			<boxGeometry args={[0.12, 0.7, 0.12]} />
			<meshStandardMaterial color="#5D4037" roughness={0.7} />
		</mesh>
		{[-0.9, 0.9].map((x) => (
			<group key={x} position={[x, 0, 0.95]}>
				{[-0.3, 0.3].map((dz) => (
					<mesh key={dz} position={[0, 0.22, dz]}>
						<boxGeometry args={[0.08, 0.45, 0.08]} />
						<meshStandardMaterial color="#5D4037" roughness={0.7} />
					</mesh>
				))}
				<mesh position={[0, 0.45, 0]}>
					<boxGeometry args={[0.7, 0.08, 0.7]} />
					<meshStandardMaterial color="#8D6E63" roughness={0.7} />
				</mesh>
				<mesh position={[0, 0.85, -0.3]}>
					<boxGeometry args={[0.7, 0.8, 0.08]} />
					<meshStandardMaterial color="#8D6E63" roughness={0.7} />
				</mesh>
			</group>
		))}
	</group>
);

export type SetProps = {frame: number; variant: number};

/* ------------------------------------------------------------------ */
/* 1. COFFEE SHOP — warm cream + gold, morning light                  */
/* ------------------------------------------------------------------ */
export const CoffeeSet: React.FC<SetProps> = ({frame, variant}) => (
	<group>
		<Backdrop top="#FFE0B2" bottom="#FFF8E1" fog="#FFE0B2" fogNear={35} fogFar={90} />
		<Lights keyColor="#FFC46B" hemiSky="#FFF3E0" hemiGround="#A1887F" />
		<Floor color="#D7CCC8" wood />
		<BackWall top="#FFCC80" bottom="#FFF3E0" z={-10} />
		<Window position={[-6.5, 3.2, -9.8]} sky="#FFE082" />
		<Window position={[6.5, 3.2, -9.8]} sky="#FFE082" />
		{/* wall pictures + shelf with cups so the wall is not empty */}
		<mesh position={[-1.2, 6.4, -9.7]}>
			<boxGeometry args={[2.0, 1.5, 0.1]} />
			<meshStandardMaterial color="#C9A227" metalness={0.6} roughness={0.35} />
		</mesh>
		<mesh position={[-1.2, 6.4, -9.6]}>
			<planeGeometry args={[1.7, 1.2]} />
			<meshBasicMaterial color="#A5D6A7" />
		</mesh>
		<mesh position={[1.6, 6.4, -9.7]}>
			<boxGeometry args={[2.0, 1.5, 0.1]} />
			<meshStandardMaterial color="#C9A227" metalness={0.6} roughness={0.35} />
		</mesh>
		<mesh position={[1.6, 6.4, -9.6]}>
			<planeGeometry args={[1.7, 1.2]} />
			<meshBasicMaterial color="#FFCCBC" />
		</mesh>
		{/* counter */}
		<mesh position={[0, 0.55, -3.2]}>
			<boxGeometry args={[9, 1.1, 1.2]} />
			<meshStandardMaterial color="#8D5A2B" roughness={0.6} />
		</mesh>
		<mesh position={[0, 0.55, -2.58]}>
			<planeGeometry args={[8.6, 0.95]} />
			<meshStandardMaterial color="#6D4C41" roughness={0.55} />
		</mesh>
		<mesh position={[0, 1.05, -2.58]}>
			<boxGeometry args={[8.6, 0.08, 0.04]} />
			<meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.3} />
		</mesh>
		<mesh position={[0, 1.15, -3.2]}>
			<boxGeometry args={[9.3, 0.12, 1.5]} />
			<meshStandardMaterial color="#5D4037" roughness={0.35} />
		</mesh>
		{/* menu board */}
		<MenuBoard price="$5" position={[-3.4, 4.6, -9.7]} scale={1.1} />
		<Board
			lines={[{text: 'SELF SERVICE', size: 60, color: '#1B5E20', y: 190}]}
			bg="#E8F5E9"
			w={512}
			h={192}
			position={[3.6, 4.6, -9.7]}
			scale={0.9}
		/>
		{/* cups on the counter */}
		<CoffeeCup position={[-2.2, 1.2, -3.0]} price={variant === 1} />
		<CoffeeCup position={[-1.2, 1.2, -3.1]} />
		<CoffeeCup position={[2.6, 1.2, -3.0]} />
		{/* tables */}
		<CafeTable position={[-4.8, 0, 1.5]} cloth="#FFF3E0" />
		<CafeTable position={[4.8, 0, 1.5]} cloth="#FFF3E0" />
		<Plant position={[-8.2, 0, -8.5]} />
		<Plant position={[8.2, 0, -8.5]} />
		{/* the tip tablet on the counter */}
		<TipTablet
			position={[0.6, 2.0, -2.6]}
			rotY={variant === 2 ? 0 : -0.5}
			scale={0.9}
			glow={variant === 2 ? 0 : -1}
			spin={variant === 2 ? Math.sin(frame * 0.02) * 0.15 : 0}
		/>
		{variant === 2 && (
			<Board
				lines={[
					{text: '18%', size: 110, color: '#00C853', y: 130},
					{text: '20%   25%', size: 90, color: '#1565C0', y: 280},
				]}
				bg="#101418"
				w={512}
				h={384}
				position={[3.2, 3.4, -4.5]}
				rotY={-0.3}
				scale={0.8}
			/>
		)}
	</group>
);

/* ------------------------------------------------------------------ */
/* 2. US MAP STAGE — navy for diagrams, green for free states         */
/* ------------------------------------------------------------------ */
export const MapSet: React.FC<SetProps> = ({frame, variant}) => {
	// variant 0: question map (US glowing, world grey) — 1: bans (5 red states)
	// 2: bans gone (grey) — 3: seven green states — 4: Europe-ish (reuse blue)
	const banStates = [
		{x: -1.2, y: 0.6, color: '#D32F2F'}, // Iowa
		{x: 2.6, y: -1.2, color: '#D32F2F'}, // South Carolina
		{x: 1.4, y: -0.9, color: '#D32F2F'}, // Tennessee
		{x: -4.4, y: 2.0, color: '#D32F2F'}, // Washington
		{x: 2.4, y: -1.6, color: '#D32F2F'}, // Georgia
	];
	const seven = [
		{x: -4.4, y: -2.4, color: '#00C853', r: 0.55}, // Alaska
		{x: -4.6, y: 0.2, color: '#00C853'}, // California
		{x: -1.4, y: 1.9, color: '#00C853'}, // Minnesota
		{x: -2.8, y: 2.2, color: '#00C853'}, // Montana
		{x: -3.6, y: 0.6, color: '#00C853'}, // Nevada
		{x: -4.5, y: 1.2, color: '#00C853'}, // Oregon
		{x: -4.4, y: 2.0, color: '#00C853'}, // Washington
	];
	const highlights =
		variant === 1 ? banStates : variant === 3 ? seven : [];
	return (
		<group>
			<Backdrop top="#0D1B3E" bottom="#1A237E" fog="#0D1B3E" fogNear={30} fogFar={80} />
			<Lights keyColor="#FFD54F" hemiSky="#3D5A80" hemiGround="#0A1030" />
			<Floor color="#101B3C" />
			<USMap
				position={[0, 1.6, -6]}
				scale={1.15}
				highlights={highlights}
				baseColor={variant === 3 ? '#2E7D32' : '#90CAF9'}
			/>
			{variant === 0 && (
				<Board
					lines={[{text: '?', size: 300, color: '#FFD54F', y: 190}]}
					bg="#0D1B3E"
					w={256}
					h={256}
					position={[0, 5.2, -5.5]}
					scale={1.0}
				/>
			)}
			{variant === 1 && (
				<Board
					lines={[{text: 'ILLEGAL', size: 110, color: '#FFFFFF', y: 190}]}
					bg="#D32F2F"
					w={512}
					h={192}
					position={[0, 5.4, -5.5]}
					scale={1.1}
					rotY={Math.sin(frame * 0.03) * 0.05}
				/>
			)}
			{variant === 2 && (
				<Board
					lines={[{text: 'GONE', size: 150, color: '#9E9E9E', y: 190}]}
					bg="#37474F"
					w={512}
					h={192}
					position={[0, 5.4, -5.5]}
					scale={1.0}
				/>
			)}
			{variant === 3 && (
				<Board
					lines={[{text: '7 STATES — FULL WAGE', size: 72, color: '#00C853', y: 190}]}
					bg="#E8F5E9"
					w={1024}
					h={192}
					position={[0, 5.6, -5.5]}
					scale={1.0}
				/>
			)}
			{/* gold stars */}
			{[
				[-6, 6, -8],
				[6, 6.5, -8],
				[-7, 3, -7],
				[7, 3.5, -7],
			].map((p, i) => (
				<mesh key={i} position={p as [number, number, number]}>
					<sphereGeometry args={[0.12, 8, 8]} />
					<meshBasicMaterial color="#FFD54F" />
				</mesh>
			))}
		</group>
	);
};

/* ------------------------------------------------------------------ */
/* 3. SPOTLIGHT — dark stage, one glowing number                      */
/* ------------------------------------------------------------------ */
export const SpotlightSet: React.FC<SetProps> = () => (
	<group>
		<Backdrop top="#000000" bottom="#1A1A2E" fog="#000000" fogNear={25} fogFar={70} />
		<hemisphereLight args={['#3D5A80', '#000000', 0.5]} />
		<directionalLight position={[0, 12, 6]} intensity={2.4} color="#FFE082" />
		<Floor color="#111111" />
		{/* spotlight cone */}
		<mesh position={[0, 5, -4]} rotation={[0.35, 0, 0]}>
			<coneGeometry args={[2.2, 9, 24, 1, true]} />
			<meshBasicMaterial color="#FFE082" transparent opacity={0.12} side={THREE.DoubleSide} />
		</mesh>
		{/* pedestal */}
		<mesh position={[0, 0.5, -4]}>
			<cylinderGeometry args={[0.9, 1.1, 1.0, 20]} />
			<meshStandardMaterial color="#37474F" roughness={0.4} metalness={0.5} />
		</mesh>
	</group>
);

/* ------------------------------------------------------------------ */
/* 4. MEDIEVAL MANOR — deep blue-gold dusk, stone + warm windows     */
/* ------------------------------------------------------------------ */
export const ManorSet: React.FC<SetProps> = ({frame}) => {
	const brick = useMemoTexture(() => {
		const t = brickTexture();
		t.repeat.set(5, 2);
		return t;
	});
	return (
		<group>
			<Backdrop top="#1A237E" bottom="#FFCC80" fog="#3E2723" fogNear={35} fogFar={100} />
			<Lights keyColor="#FFB74D" hemiSky="#FFCC80" hemiGround="#3E2723" />
			<Floor color="#4E7A3A" />
			<Clouds frame={frame} y={16} />
			<Tree position={[-9, 0, -8]} scale={1.3} />
			<Tree position={[9, 0, -9]} scale={1.1} leaf="#33691E" />
			<Tree position={[-12, 0, -14]} scale={1.5} />
			{/* manor house */}
			<mesh position={[0, 2.2, -10]}>
				<boxGeometry args={[10, 4.4, 5]} />
				<meshStandardMaterial map={brick} roughness={0.85} />
			</mesh>
			<mesh position={[0, 5.2, -10]} rotation={[0, Math.PI / 4, 0]}>
				<coneGeometry args={[7.2, 3.2, 4]} />
				<meshStandardMaterial color="#5D4037" roughness={0.8} />
			</mesh>
			{/* warm windows */}
			{[-3.2, 0, 3.2].map((x) => (
				<mesh key={x} position={[x, 2.4, -7.4]}>
					<planeGeometry args={[1.1, 1.6]} />
					<meshBasicMaterial color="#FFD54F" />
				</mesh>
			))}
			<mesh position={[0, 1.2, -7.4]}>
				<boxGeometry args={[1.4, 2.4, 0.1]} />
				<meshStandardMaterial color="#3E2723" roughness={0.7} />
			</mesh>
			{/* road + carriage */}
			<mesh position={[0, 0.06, 2]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[3.5, 26]} />
				<meshStandardMaterial color="#8D6E63" roughness={0.95} />
			</mesh>
			<mesh position={[-3.5, 0.85, 1]}>
				<boxGeometry args={[1.7, 0.9, 1.1]} />
				<meshStandardMaterial color="#4A148C" roughness={0.5} metalness={0.2} />
			</mesh>
			<mesh position={[-3.5, 1.38, 1]}>
				<boxGeometry args={[1.8, 0.16, 1.2]} />
				<meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.3} />
			</mesh>
			<mesh position={[-3.5, 1.0, 1.56]}>
				<planeGeometry args={[0.55, 0.4]} />
				<meshBasicMaterial color="#FFD54F" />
			</mesh>
			{[-4.15, -2.85].map((x) =>
				[0.38, 1.62].map((z) => (
					<mesh key={`${x}-${z}`} position={[x, 0.35, z]} rotation={[Math.PI / 2, 0, 0]}>
						<cylinderGeometry args={[0.35, 0.35, 0.08, 20]} />
						<meshStandardMaterial color="#3E2723" roughness={0.7} />
					</mesh>
				)),
			)}
			{/* hall table with coins */}
			<mesh position={[3.2, 0.5, -5]}>
				<boxGeometry args={[1.6, 0.1, 0.8]} />
				<meshStandardMaterial color="#6D4C41" roughness={0.7} />
			</mesh>
			<CoinPile position={[3.2, 0.6, -5]} count={7} />
			<Board
				lines={[{text: 'VAIL', size: 130, color: '#FFD54F', y: 190}]}
				bg="#3E2723"
				w={512}
				h={256}
				position={[3.2, 2.6, -6.5]}
				scale={0.8}
			/>
		</group>
	);
};

/* ------------------------------------------------------------------ */
/* 5. ENGLISH INN — wood, firelight, tip box                          */
/* ------------------------------------------------------------------ */
export const InnSet: React.FC<SetProps> = ({frame, variant}) => (
	<group>
		<Backdrop top="#4E342E" bottom="#8D6E63" fog="#4E342E" fogNear={30} fogFar={80} />
		<Lights keyColor="#FF8F00" hemiSky="#FFCC80" hemiGround="#3E2723" />
		<Floor color="#6D4C41" wood />
		<BackWall top="#8D5A2B" bottom="#4E342E" z={-10} />
		<Window position={[-6.5, 3.4, -9.8]} sky="#FFB74D" />
		{/* ceiling beams */}
		{[-2.5, 2.5].map((x) => (
			<mesh key={x} position={[x, 6.2, -6]} rotation={[0, 0, 0]}>
				<boxGeometry args={[0.35, 0.35, 14]} />
				<meshStandardMaterial color="#3E2723" roughness={0.8} />
			</mesh>
		))}
		{/* hanging lanterns */}
		{[-4, 4].map((x) => (
			<group key={x} position={[x, 5.4, -4]}>
				<mesh position={[0, 0.6, 0]}>
					<cylinderGeometry args={[0.03, 0.03, 1.2, 6]} />
					<meshStandardMaterial color="#212121" roughness={0.6} />
				</mesh>
				<mesh position={[0, 0, 0]}>
					<sphereGeometry args={[0.32, 12, 10]} />
					<meshBasicMaterial color="#FFB74D" />
				</mesh>
			</group>
		))}
		{/* fireplace */}
		<mesh position={[6.8, 1.2, -9.2]}>
			<boxGeometry args={[2.6, 2.4, 0.6]} />
			<meshStandardMaterial color="#5D4037" roughness={0.85} />
		</mesh>
		<mesh position={[6.8, 0.9, -8.85]}>
			<planeGeometry args={[1.4, 1.2]} />
			<meshBasicMaterial color={frame % 60 < 30 ? '#FF6D00' : '#FF8F00'} />
		</mesh>
		{/* counter with tip box */}
		<mesh position={[-2, 0.55, -4]}>
			<boxGeometry args={[6, 1.1, 1.2]} />
			<meshStandardMaterial color="#8D5A2B" roughness={0.6} />
		</mesh>
		<mesh position={[-2, 1.4, -4]}>
			<boxGeometry args={[1.0, 0.7, 0.8]} />
			<meshStandardMaterial color="#C9A227" metalness={0.6} roughness={0.35} />
		</mesh>
		<mesh position={[-2, 1.8, -4]}>
			<boxGeometry args={[1.1, 0.1, 0.9]} />
			<meshStandardMaterial color="#3E2723" roughness={0.6} />
		</mesh>
		<CoinPile position={[-2, 1.85, -4]} count={5} scale={0.8} />
		<CoffeeCup position={[-4.2, 1.2, -4]} />
		<CoffeeCup position={[0.4, 1.2, -4]} />
		{/* TIP letters + MYTH stamp (variant 1) */}
		{variant === 1 && (
			<>
				<Board
					lines={[{text: 'T I P', size: 150, color: '#FFD54F', y: 190}]}
					bg="#3E2723"
					w={512}
					h={256}
					position={[-2.5, 5.0, -8.5]}
					scale={1.0}
				/>
				<Board
					lines={[{text: 'TO INSURE PROMPTNESS', size: 52, color: '#111111', y: 190}]}
					bg="#FFF8E1"
					w={1024}
					h={192}
					position={[-2.2, 3.6, -8.5]}
					scale={0.75}
				/>
				<RedX position={[-2.2, 3.6, -8.2]} scale={0.9} />
				<Board
					lines={[{text: 'MYTH', size: 150, color: '#FFFFFF', y: 190}]}
					bg="#D32F2F"
					w={512}
					h={192}
					position={[4.6, 3.6, -8.5]}
					scale={0.75}
				/>
			</>
		)}
		<CafeTable position={[-5, 0, 2]} cloth="#D32F2F" />
		<CafeTable position={[4.5, 0, 2.5]} cloth="#D32F2F" />
		<Lamp position={[-2, 1.15, -4.6]} />
		<Plant position={[-8.5, 0, -8.5]} />
	</group>
);

/* ------------------------------------------------------------------ */
/* 6. OCEAN — steamship crossing the Atlantic                         */
/* ------------------------------------------------------------------ */
export const OceanSet: React.FC<SetProps> = ({frame}) => (
	<group>
		<Backdrop top="#1565C0" bottom="#BFE3F7" fog="#90CAF9" fogNear={40} fogFar={120} />
		<Lights keyColor="#FFE082" hemiSky="#BFE3F7" hemiGround="#1565C0" />
		<Clouds frame={frame} y={15} />
		{/* sea */}
		<mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
			<planeGeometry args={[120, 120]} />
			<meshStandardMaterial color="#1565C0" roughness={0.25} metalness={0.3} />
		</mesh>
		{/* waves */}
		{[-6, -2, 2, 6].map((x, i) => (
			<mesh
				key={i}
				position={[x, 0.12, -2 + Math.sin(frame * 0.05 + i) * 0.4]}
				rotation={[-Math.PI / 2, 0, 0]}
			>
				<planeGeometry args={[3.5, 0.35]} />
				<meshBasicMaterial color="#FFFFFF" transparent opacity={0.5} />
			</mesh>
		))}
		{/* steamship */}
		<group position={[-1 + Math.sin(frame * 0.01) * 0.5, 0.4, -8]}>
			<mesh position={[0, 0.6, 0]}>
				<boxGeometry args={[7, 1.2, 2.4]} />
				<meshStandardMaterial color="#212121" roughness={0.5} />
			</mesh>
			<mesh position={[0, 1.5, 0]}>
				<boxGeometry args={[6, 1.0, 2.0]} />
				<meshStandardMaterial color="#FFF8E1" roughness={0.6} />
			</mesh>
			{[-2, -1, 0, 1, 2].map((x) => (
				<mesh key={x} position={[x, 1.5, 1.02]}>
					<planeGeometry args={[0.6, 0.6]} />
					<meshBasicMaterial color="#FFE082" />
				</mesh>
			))}
			<mesh position={[-1.5, 2.8, 0]}>
				<cylinderGeometry args={[0.28, 0.38, 1.6, 12]} />
				<meshStandardMaterial color="#B71C1C" roughness={0.5} />
			</mesh>
			<mesh position={[-1.5, 3.9, 0]}>
				<sphereGeometry args={[0.3, 8, 8]} />
				<meshBasicMaterial color="#FFFFFF" transparent opacity={0.6} />
			</mesh>
			<mesh position={[2.2, 2.4, 0]}>
				<boxGeometry args={[0.08, 1.2, 0.08]} />
				<meshStandardMaterial color="#6D4C41" roughness={0.7} />
			</mesh>
			<mesh position={[2.7, 2.7, 0]}>
				<planeGeometry args={[0.9, 0.55]} />
				<meshBasicMaterial color="#C62828" side={THREE.DoubleSide} />
			</mesh>
		</group>
		{/* suitcase souvenir */}
		<mesh position={[4.2, 0.5, -2]}>
			<boxGeometry args={[1.1, 0.8, 0.35]} />
			<meshStandardMaterial color="#6D4C41" roughness={0.5} />
		</mesh>
		<Coin position={[4.2, 1.2, -2]} scale={1.4} />
		<Board
			lines={[{text: 'SOUVENIR', size: 95, color: '#FFD54F', y: 190}]}
			bg="#3E2723"
			w={512}
			h={192}
			position={[4.2, 2.6, -3.5]}
			scale={0.8}
		/>
	</group>
);

/* ------------------------------------------------------------------ */
/* 7. NEWSROOM — stacked newspapers, UN-AMERICAN headline             */
/* ------------------------------------------------------------------ */
export const NewsSet: React.FC<SetProps> = () => (
	<group>
		<Backdrop top="#ECEFF1" bottom="#FFF8E1" fog="#ECEFF1" fogNear={30} fogFar={80} />
		<Lights keyColor="#FFE082" hemiSky="#FFFFFF" hemiGround="#90A4AE" />
		<Floor color="#BCAAA4" wood />
		<BackWall top="#B0BEC5" bottom="#ECEFF1" z={-10} />
		<Window position={[-6.5, 3.4, -9.8]} sky="#BFE3F7" />
		{/* desk */}
		<mesh position={[0, 0.75, -3]}>
			<boxGeometry args={[7, 0.15, 2.2]} />
			<meshStandardMaterial color="#6D4C41" roughness={0.6} />
		</mesh>
		{/* stacked papers */}
		{[-2.4, -1.2, 0.2, 1.6, 2.8].map((x, i) => (
			<mesh key={i} position={[x, 0.9 + (i % 2) * 0.12, -3]} rotation={[0, (i % 2) * 0.2, 0]}>
				<boxGeometry args={[1.1, 0.14, 1.5]} />
				<meshStandardMaterial color="#FAFAFA" roughness={0.85} />
			</mesh>
		))}
		<Board
			lines={[{text: 'UN-AMERICAN!', size: 120, color: '#B71C1C', y: 150}, {text: 'TIPPING MUST GO', size: 64, color: '#111111', y: 290}]}
			bg="#FFFFFF"
			w={1024}
			h={384}
			position={[0, 4.2, -8.5]}
			scale={1.3}
		/>
		<CoffeeCup position={[-3.4, 0.9, -2.6]} />
		<Lamp position={[3.6, 0.85, -3.4]} />
		<Plant position={[8.2, 0, -8.5]} />
	</group>
);

/* ------------------------------------------------------------------ */
/* 8. STUDY — writer's desk, The Itching Palm, menu + ballot         */
/* ------------------------------------------------------------------ */
export const StudySet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#5D4037" bottom="#D7CCC8" fog="#5D4037" fogNear={30} fogFar={80} />
		<Lights keyColor="#FFC46B" hemiSky="#FFE0B2" hemiGround="#4E342E" />
		<Floor color="#8D6E63" wood />
		<BackWall top="#8D5A2B" bottom="#D7CCC8" z={-10} />
		<Window position={[-6.5, 3.4, -9.8]} sky="#FFE082" />
		{/* bookshelves */}
		{[-4.5, 4.5].map((x) => (
			<group key={x} position={[x, 0, -9.4]}>
				<mesh position={[0, 2.2, 0]}>
					<boxGeometry args={[3.2, 4.4, 0.5]} />
					<meshStandardMaterial color="#5D4037" roughness={0.7} />
				</mesh>
				{[-0.9, 0, 0.9].map((dx, i) => (
					<mesh key={dx} position={[dx, 2.2 + (i % 2) * 0.4, 0.3]}>
						<boxGeometry args={[0.5, 1.1, 0.3]} />
						<meshStandardMaterial
							color={['#B71C1C', '#1565C0', '#2E7D32'][i % 3]}
							roughness={0.6}
						/>
					</mesh>
				))}
			</group>
		))}
		{/* desk */}
		<mesh position={[0, 0.75, -3]}>
			<boxGeometry args={[5.5, 0.15, 2.0]} />
			<meshStandardMaterial color="#4E342E" roughness={0.5} />
		</mesh>
		<Book
			title="THE ITCHING PALM"
			subtitle="1916 — WILLIAM SCOTT"
			cover="#7B1FA2"
			position={[-1.2, 1.3, -3]}
			rotY={0.2}
			scale={1.0}
		/>
		{/* quill + ink */}
		<mesh position={[1.6, 0.95, -3]} rotation={[0, 0, 0.7]}>
			<cylinderGeometry args={[0.03, 0.08, 0.9, 8]} />
			<meshStandardMaterial color="#FFF8E1" roughness={0.6} />
		</mesh>
		<mesh position={[2.1, 0.95, -2.6]}>
			<cylinderGeometry args={[0.16, 0.14, 0.3, 12]} />
			<meshStandardMaterial color="#212121" roughness={0.4} />
		</mesh>
		<Lamp position={[2.6, 0.85, -3.6]} />
		{variant === 1 && (
			<>
				<MenuBoard price="$0.25" position={[-3.8, 3.6, -8.5]} scale={1.0} />
				<Board
					lines={[{text: 'A CANCER ON THE', size: 56, color: '#111111', y: 130}, {text: 'BREAST OF DEMOCRACY', size: 56, color: '#B71C1C', y: 240}]}
					bg="#FFF8E1"
					w={1024}
					h={384}
					position={[3.4, 3.8, -8.5]}
					scale={1.0}
				/>
				{/* ballot box */}
				<mesh position={[3.4, 0.5, -1]}>
					<boxGeometry args={[1.1, 1.0, 1.1]} />
					<meshStandardMaterial color="#1565C0" roughness={0.5} />
				</mesh>
				<mesh position={[3.4, 1.05, -1]}>
					<boxGeometry args={[1.2, 0.1, 1.2]} />
					<meshStandardMaterial color="#0D47A1" roughness={0.5} />
				</mesh>
			</>
		)}
		<Plant position={[-8.2, 0, -8.5]} />
	</group>
);

/* ------------------------------------------------------------------ */
/* 9. TRAIN EXTERIOR — Pullman car on the prairie                     */
/* ------------------------------------------------------------------ */
export const TrainSet: React.FC<SetProps> = ({frame, variant}) => (
	<group>
		<Backdrop top="#2F7FD0" bottom="#FFE0B2" fog="#B0C4DE" fogNear={40} fogFar={120} />
		<Lights keyColor="#FFD27A" hemiSky="#BFE3F7" hemiGround="#4CAF50" />
		<Floor color="#66BB6A" />
		<Clouds frame={frame} y={15} />
		<Tree position={[-11, 0, -12]} scale={1.4} />
		<Tree position={[11, 0, -14]} scale={1.2} leaf="#33691E" />
		<Tree position={[-14, 0, -20]} scale={1.6} />
		<TrainCar position={[Math.sin(frame * 0.008) * 0.6, 0, -4]} />
		{/* second car behind */}
		<TrainCar position={[Math.sin(frame * 0.008) * 0.6 - 7.4, 0, -4]} scale={0.95} />
		{variant === 1 && (
			<USMap position={[0, 6.5, -14]} scale={0.9} baseColor="#FFE082" />
		)}
		{variant === 1 && (
			<Board
				lines={[{text: "WORKER'S WAGE", size: 72, color: '#1B5E20', y: 190}]}
				bg="#FFF8E1"
				w={1024}
				h={192}
				position={[0, 4.6, -5]}
				scale={0.9}
			/>
		)}
	</group>
);

/* ------------------------------------------------------------------ */
/* 10. TRAIN INTERIOR — velvet luxury car                             */
/* ------------------------------------------------------------------ */
export const TrainInSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#4A148C" bottom="#7B1FA2" fog="#4A148C" fogNear={25} fogFar={70} />
		<Lights keyColor="#FFD54F" hemiSky="#CE93D8" hemiGround="#3E2723" />
		<Floor color="#5D4037" />
		<BackWall top="#7B1FA2" bottom="#311B92" z={-9} />
		{/* gold valance + trim so the purple wall is not a flat slab */}
		<mesh position={[0, 6.4, -8.7]}>
			<boxGeometry args={[16, 0.5, 0.2]} />
			<meshStandardMaterial color="#C9A227" metalness={0.7} roughness={0.3} />
		</mesh>
		{[-5.5, 5.5].map((x) => (
			<mesh key={x} position={[x, 3, -8.8]}>
				<boxGeometry args={[0.25, 6, 0.15]} />
				<meshStandardMaterial color="#C9A227" metalness={0.7} roughness={0.3} />
			</mesh>
		))}
		{/* velvet seats */}
		{[-4.5, 0, 4.5].map((x) => (
			<group key={x} position={[x, 0, -6]}>
				<mesh position={[0, 0.5, 0]}>
					<boxGeometry args={[2.6, 0.5, 1.1]} />
					<meshStandardMaterial color="#B71C1C" roughness={0.55} />
				</mesh>
				<mesh position={[0, 1.0, -0.45]}>
					<boxGeometry args={[2.6, 1.1, 0.25]} />
					<meshStandardMaterial color="#B71C1C" roughness={0.55} />
				</mesh>
				<mesh position={[0, 0.72, 0]}>
				<boxGeometry args={[2.62, 0.1, 1.12]} />
					<meshStandardMaterial color="#FFD54F" metalness={0.6} roughness={0.3} />
				</mesh>
			</group>
		))}
		{/* brass lamps */}
		{[-3, 3].map((x) => (
			<group key={x} position={[x, 0, -8.6]}>
				<mesh position={[0, 3.2, 0]}>
					<cylinderGeometry args={[0.06, 0.06, 1.6, 8]} />
					<meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.3} />
				</mesh>
				<mesh position={[0, 2.6, 0]}>
					<sphereGeometry args={[0.28, 12, 10]} />
					<meshBasicMaterial color="#FFE082" />
				</mesh>
			</group>
		))}
		{/* windows with passing landscape */}
		{[-6.5, -2.5, 2.5, 6.5].map((x) => (
			<Window key={x} position={[x, 3.6, -8.8]} w={1.8} h={2.2} sky="#7CB342" />
		))}
		{variant === 1 && (
			<Board
				lines={[{text: '$27.50 / MONTH', size: 80, color: '#FFD54F', y: 130}, {text: '400 HOURS', size: 80, color: '#FFFFFF', y: 280}]}
				bg="#1B4D2E"
				w={1024}
				h={384}
				position={[0, 5.2, -6]}
				scale={1.0}
			/>
		)}
		<CoinPile position={[-1.5, 0.1, 1.5]} count={6} />
	</group>
);

/* ------------------------------------------------------------------ */
/* 11. UNION HALL — warm gold, banner, chairs                         */
/* ------------------------------------------------------------------ */
export const UnionSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#FF8F00" bottom="#FFE0B2" fog="#FF8F00" fogNear={30} fogFar={80} />
		<Lights keyColor="#FFC46B" hemiSky="#FFF3E0" hemiGround="#6D4C41" />
		<Floor color="#8D6E63" wood />
		<BackWall top="#B71C1C" bottom="#FFCC80" z={-10} />
		<Window position={[-7, 3.4, -9.8]} sky="#FFE082" />
		<Window position={[7, 3.4, -9.8]} sky="#FFE082" />
		<Banner
			text="BROTHERHOOD OF"
			sub="SLEEPING CAR PORTERS"
			position={[0, 3.6, -9.2]}
			scale={1.15}
		/>
		{variant >= 1 && (
			<Board
				lines={[{text: 'FIRST', size: 150, color: '#B71C1C', y: 130}, {text: 'BLACK LABOUR UNION', size: 56, color: '#111111', y: 290}]}
				bg="#FFD54F"
				w={1024}
				h={384}
				position={[0, 5.6, -8.5]}
				scale={0.9}
			/>
		)}
		{/* rows of chairs */}
		{[-3.5, -1.2, 1.2, 3.5].map((x) => (
			<group key={x} position={[x, 0, -4.5]}>
				{[-0.35, 0.35].map((dz) => (
					<mesh key={dz} position={[0, 0.22, dz]}>
						<boxGeometry args={[0.08, 0.45, 0.08]} />
						<meshStandardMaterial color="#4E342E" roughness={0.7} />
					</mesh>
				))}
				<mesh position={[0, 0.45, 0]}>
					<boxGeometry args={[0.9, 0.08, 0.9]} />
					<meshStandardMaterial color="#6D4C41" roughness={0.7} />
				</mesh>
				<mesh position={[0, 0.9, -0.4]}>
					<boxGeometry args={[0.9, 0.9, 0.08]} />
					<meshStandardMaterial color="#6D4C41" roughness={0.7} />
				</mesh>
			</group>
		))}
		{variant === 2 && (
			<>
				<CalendarCard year="1937" position={[-4, 2.6, -6]} scale={0.9} />
				<Paycheck text="SIGNED" position={[3.8, 2.4, -6]} rotY={-0.2} scale={0.8} />
			</>
		)}
		<Plant position={[-8.5, 0, -8.5]} />
		<Plant position={[8.5, 0, -8.5]} />
	</group>
);

/* ------------------------------------------------------------------ */
/* 12. LAW STAGE — deep red + gold courtroom / documents              */
/* ------------------------------------------------------------------ */
export const LawSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#4A0000" bottom="#B71C1C" fog="#4A0000" fogNear={30} fogFar={80} />
		<Lights keyColor="#FFD54F" hemiSky="#FFCC80" hemiGround="#3E2723" />
		<Floor color="#4E342E" wood />
		<BackWall top="#7B1FA2" bottom="#4A148C" z={-10} />
		{/* judge bench */}
		<mesh position={[0, 0.8, -6]}>
			<boxGeometry args={[7, 1.6, 1.4]} />
			<meshStandardMaterial color="#4E342E" roughness={0.55} />
		</mesh>
		<mesh position={[0, 1.65, -6]}>
			<boxGeometry args={[7.2, 0.12, 1.6]} />
			<meshStandardMaterial color="#C9A227" metalness={0.7} roughness={0.3} />
		</mesh>
		<Gavel position={[-2.2, 1.75, -5.4]} />
		<Book
			title="FEDERAL LAW"
			subtitle="1938"
			cover="#1B5E20"
			position={[2.4, 2.3, -5.6]}
			rotY={-0.15}
			scale={1.1}
		/>
		{variant === 1 && (
			<Board
				lines={[{text: 'FEDERAL MINIMUM WAGE', size: 56, color: '#111111', y: 110}, {text: '25¢ / HOUR', size: 130, color: '#B71C1C', y: 250}]}
				bg="#FFFFFF"
				w={1024}
				h={384}
				position={[0, 4.6, -8.5]}
				scale={1.1}
			/>
		)}
		{variant === 2 && (
			<Board
				lines={[{text: 'TIPPED WORKERS', size: 64, color: '#FFFFFF', y: 120}, {text: 'LEFT OUT', size: 120, color: '#FFD54F', y: 260}]}
				bg="#37474F"
				w={1024}
				h={384}
				position={[0, 4.6, -8.5]}
				scale={1.1}
			/>
		)}
		{/* flags */}
		{[-5.5, 5.5].map((x) => (
			<group key={x} position={[x, 0, -8.5]}>
				<mesh position={[0, 2.5, 0]}>
					<cylinderGeometry args={[0.05, 0.05, 5, 8]} />
					<meshStandardMaterial color="#C9A227" metalness={0.7} roughness={0.3} />
				</mesh>
				<mesh position={[0.6, 4.2, 0]}>
					<planeGeometry args={[1.2, 0.8]} />
					<meshBasicMaterial color="#B71C1C" side={THREE.DoubleSide} />
				</mesh>
			</group>
		))}
	</group>
);

/* ------------------------------------------------------------------ */
/* 13. FROZEN STAGE — icy blue, ice block, frozen clock               */
/* ------------------------------------------------------------------ */
export const FrozenSet: React.FC<SetProps> = ({frame, variant}) => (
	<group>
		<Backdrop top="#01579B" bottom="#B3E5FC" fog="#4FC3F7" fogNear={30} fogFar={90} />
		<Lights keyColor="#B3E5FC" fillColor="#4FC3F7" hemiSky="#E1F5FE" hemiGround="#01579B" />
		<Floor color="#B3E5FC" />
		<BackWall top="#01579B" bottom="#E1F5FE" z={-12} />
		{/* ice shards + snow drifts along the back */}
		{[-6, -4, 4.5, 6.5].map((x, i) => (
			<mesh key={i} position={[x, 0.5, -9]} rotation={[0, 0, (i % 2 === 0 ? 0.25 : -0.25)]}>
				<coneGeometry args={[0.5, 1.4 + (i % 2) * 0.5, 4]} />
				<meshPhysicalMaterial
					color="#B3E5FC"
					transparent
					opacity={0.7}
					roughness={0.15}
					clearcoat={1}
				/>
			</mesh>
		))}
		{variant !== 1 && <IceBlock position={[0, 1.4, -3]} scale={1.1} />}
		{variant === 1 && (
			<>
				<IceBlock position={[-3.2, 1.4, -3]} scale={0.85} />
				<WageBars
					bars={[
						{label: 'NORMAL', value: 1.0, color: '#1565C0'},
						{label: 'TIPPED — HALF', value: 0.5, color: '#4FC3F7', frozen: true},
					]}
					position={[2.6, 0.4, -2]}
					scale={0.8}
				/>
			</>
		)}
		{variant === 2 && (
			<CalendarCard year="1991" position={[4.2, 3.2, -4]} scale={0.9} />
		)}
		{/* snowflakes drifting */}
		{[
			[-4, 5, -5],
			[3.5, 6, -6],
			[-2, 4, -3],
			[5, 4.5, -4],
			[0, 6.5, -7],
		].map((p, i) => (
			<mesh
				key={i}
				position={[p[0] + Math.sin(frame * 0.02 + i) * 0.4, p[1] - ((frame * 0.02 + i) % 2), p[2]]}
			>
				<sphereGeometry args={[0.09, 8, 8]} />
				<meshBasicMaterial color="#FFFFFF" />
			</mesh>
		))}
	</group>
);

/* ------------------------------------------------------------------ */
/* 14. WAGE DIAGRAM STAGE — bars, chain, scale                        */
/* ------------------------------------------------------------------ */
export const WageSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#0D47A1" bottom="#E3F2FD" fog="#0D47A1" fogNear={30} fogFar={80} />
		<Lights keyColor="#FFE082" hemiSky="#E3F2FD" hemiGround="#0D47A1" />
		<Floor color="#90CAF9" />
		<BackWall top="#0D47A1" bottom="#BBDEFB" z={-12} />
		{/* side pillars so the diagram stage is not empty at the edges */}
		{[-7.5, 7.5].map((x) => (
			<mesh key={x} position={[x, 2, -8]}>
				<boxGeometry args={[1.0, 4.0, 1.0]} />
				<meshStandardMaterial color="#1565C0" roughness={0.5} />
			</mesh>
		))}
		{variant === 0 && (
			<WageBars
				bars={[
					{label: '$2.13', value: 0.29, color: '#4FC3F7', frozen: true},
					{label: '$7.25', value: 1.0, color: '#1565C0'},
				]}
				position={[0, 0.4, -3]}
				scale={1.1}
			/>
		)}
		{variant === 1 && (
			<WageBars
				bars={[
					{label: 'BOSS $2.13', value: 0.29, color: '#4FC3F7', frozen: true},
					{label: 'YOU $5.12', value: 0.71, color: '#FF8F00'},
					{label: '$7.25', value: 1.0, color: '#1565C0'},
				]}
				position={[0, 0.4, -3]}
				scale={1.0}
			/>
		)}
		{variant === 2 && (
			<>
				<WageBars
					bars={[
						{label: 'NORMAL', value: 1.0, color: '#2E7D32'},
						{label: 'FROZEN $2.13', value: 0.29, color: '#4FC3F7', frozen: true},
					]}
					position={[0, 0.4, -3]}
					scale={1.0}
				/>
				<Board
					lines={[{text: 'LINK CUT — 1996', size: 72, color: '#B71C1C', y: 190}]}
					bg="#FFFFFF"
					w={1024}
					h={192}
					position={[0, 5.8, -6]}
					scale={1.0}
				/>
			</>
		)}
		{variant === 3 && (
			<>
				<WageBars
					bars={[
						{label: '10% — 1922', value: 0.35, color: '#8D6E63'},
						{label: '15% — 1970s', value: 0.55, color: '#FF8F00'},
						{label: '20% — 1990s', value: 0.75, color: '#C62828'},
					]}
					position={[0, 0.4, -3]}
					scale={1.0}
				/>
				<IceBlock position={[4.6, 1.0, -2]} scale={0.6} />
			</>
		)}
	</group>
);
