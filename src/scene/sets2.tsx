import React from 'react';
import * as THREE from 'three';
import {
	Backdrop,
	BackWall,
	CafeTable,
	Clouds,
	Floor,
	Lights,
	Lamp,
	Plant,
	Tree,
	Window,
	type SetProps,
} from './sets';
import {
	Banner,
	Board,
	Book,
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
	USMap,
	WageBars,
} from './tipping-props';
import {CarBody} from './car';

/* ------------------------------------------------------------------ */
/* 15. EMILY POST — 1920s study, etiquette book, growing tip jars     */
/* ------------------------------------------------------------------ */
export const EmilySet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#4E342E" bottom="#FFECB3" fog="#4E342E" fogNear={30} fogFar={80} />
		<Lights keyColor="#FFC46B" hemiSky="#FFE0B2" hemiGround="#4E342E" />
		<Floor color="#8D6E63" wood />
		<BackWall top="#6D4C41" bottom="#FFE0B2" z={-10} />
		<Window position={[-6.5, 3.4, -9.8]} sky="#FFE082" />
		{/* desk under the book */}
		<mesh position={[-3.4, 0.75, -4]}>
			<boxGeometry args={[3.4, 0.15, 1.8]} />
			<meshStandardMaterial color="#4E342E" roughness={0.5} />
		</mesh>
		<mesh position={[-3.4, 0.35, -4]}>
			<boxGeometry args={[0.15, 0.7, 1.6]} />
			<meshStandardMaterial color="#4E342E" roughness={0.5} />
		</mesh>
		<Book
			title="EMILY POST"
			subtitle="ETIQUETTE — 1922"
			cover="#1565C0"
			position={[-3.4, 1.6, -4]}
			rotY={0.25}
			scale={1.25}
		/>
		<Lamp position={[-4.9, 0.85, -4.4]} />
		{/* portrait frame with a simple face */}
		<mesh position={[3.8, 4.0, -9.6]}>
			<boxGeometry args={[2.2, 2.8, 0.12]} />
			<meshStandardMaterial color="#C9A227" metalness={0.7} roughness={0.3} />
		</mesh>
		<mesh position={[3.8, 4.0, -9.5]}>
			<planeGeometry args={[1.9, 2.5]} />
			<meshBasicMaterial color="#F8BBD0" />
		</mesh>
		<mesh position={[3.8, 4.3, -9.45]}>
			<circleGeometry args={[0.45, 20]} />
			<meshBasicMaterial color="#FFF8E1" />
		</mesh>
		<mesh position={[3.62, 4.4, -9.44]}>
			<circleGeometry args={[0.05, 10]} />
			<meshBasicMaterial color="#212121" />
		</mesh>
		<mesh position={[3.98, 4.4, -9.44]}>
			<circleGeometry args={[0.05, 10]} />
			<meshBasicMaterial color="#212121" />
		</mesh>
		<mesh position={[3.8, 4.12, -9.44]} rotation={[0, 0, Math.PI]}>
			<torusGeometry args={[0.12, 0.02, 8, 16, Math.PI]} />
			<meshBasicMaterial color="#212121" />
		</mesh>
		{/* table under the tip jars */}
		<mesh position={[1.1, 0.75, 0.5]}>
			<boxGeometry args={[6.4, 0.15, 1.6]} />
			<meshStandardMaterial color="#6D4C41" roughness={0.6} />
		</mesh>
		{[-1.8, 4.0].map((x) => (
			<mesh key={x} position={[x, 0.35, 0.5]}>
				<boxGeometry args={[0.15, 0.7, 1.4]} />
				<meshStandardMaterial color="#4E342E" roughness={0.6} />
			</mesh>
		))}
		{/* tip jars growing by era */}
		<TipJar label="10%" fill={0.3} position={[-1.2, 0.85, 0.5]} />
		{variant >= 1 && <TipJar label="15%" fill={0.55} position={[1.2, 0.85, 0.5]} />}
		{variant >= 2 && <TipJar label="20%" fill={0.85} position={[3.4, 0.85, 0.5]} />}
		{variant === 2 && (
			<Board
				lines={[{text: 'THE TIP DOUBLED', size: 72, color: '#B71C1C', y: 130}, {text: 'THE WAGE DID NOT MOVE', size: 56, color: '#111111', y: 270}]}
				bg="#FFFFFF"
				w={1024}
				h={384}
				position={[0, 5.4, -8]}
				scale={1.0}
			/>
		)}
		<Plant position={[8.2, 0, -8.5]} />
	</group>
);

/* ------------------------------------------------------------------ */
/* 16. TOKYO STREET — neon, torii, petals, night glow                 */
/* ------------------------------------------------------------------ */
export const JapanStreetSet: React.FC<SetProps> = ({frame}) => (
	<group>
		<Backdrop top="#1A0033" bottom="#4A148C" fog="#1A0033" fogNear={30} fogFar={90} />
		<hemisphereLight args={['#CE93D8', '#1A0033', 0.9]} />
		<directionalLight position={[-8, 14, 10]} intensity={1.4} color="#FF80AB" />
		<directionalLight position={[8, 6, 12]} intensity={0.8} color="#4FC3F7" />
		<Floor color="#37474F" />
		{/* street */}
		<mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
			<planeGeometry args={[8, 40]} />
			<meshStandardMaterial color="#263238" roughness={0.4} metalness={0.3} />
		</mesh>
		<ToriiGate position={[0, 0, -12]} scale={1.4} />
		{/* neon shop signs */}
		{[
			{x: -5.5, c: '#FF1744', t: 'RAMEN'},
			{x: 5.5, c: '#00E5FF', t: 'SUSHI'},
			{x: -7.5, z: -10, c: '#FFEA00', t: 'TEA', sc: 0.75},
			{x: 7.5, z: -10, c: '#76FF03', t: 'SHOP', sc: 0.75},
		].map((s, i) => (
			<Board
				key={i}
				lines={[{text: s.t, size: 110, color: '#FFFFFF', y: 190}]}
				bg={s.c}
				w={512}
				h={256}
				position={[s.x, 4.2, s.z ?? -4]}
				rotY={s.x < 0 ? 0.5 : -0.5}
				scale={s.sc ?? 0.9}
			/>
		))}
		{/* shop fronts */}
		{[-5.5, 5.5].map((x) => (
			<group key={x} position={[x, 1.8, -6]}>
				<mesh>
					<boxGeometry args={[2.6, 3.6, 1.6]} />
					<meshStandardMaterial color="#4E342E" roughness={0.8} />
				</mesh>
				<mesh position={[0, 0.2, 0.82]}>
					<planeGeometry args={[1.8, 1.4]} />
					<meshBasicMaterial color="#FFE082" />
				</mesh>
				<mesh position={[0, 1.3, 0.82]}>
					<planeGeometry args={[1.8, 0.5]} />
					<meshBasicMaterial color="#FF7043" />
				</mesh>
			</group>
		))}
		{/* cherry blossom petals drifting */}
		{Array.from({length: 10}, (_, i) => (
			<mesh
				key={i}
				position={[
					-6 + ((i * 1.7 + frame * 0.02) % 12),
					4.5 - ((frame * 0.015 + i * 0.6) % 4),
					-3 - (i % 4),
				]}
				rotation={[0, 0, frame * 0.02 + i]}
			>
				<planeGeometry args={[0.18, 0.14]} />
				<meshBasicMaterial color="#F8BBD0" side={THREE.DoubleSide} />
			</mesh>
		))}
		<Tree position={[-8, 0, -14]} scale={1.2} leaf="#F48FB1" />
		<Tree position={[8, 0, -16]} scale={1.0} leaf="#F48FB1" />
	</group>
);

/* ------------------------------------------------------------------ */
/* 17. JAPANESE RESTAURANT — lanterns, tatami, omotenashi            */
/* ------------------------------------------------------------------ */
export const JapanInSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#B71C1C" bottom="#FFCC80" fog="#B71C1C" fogNear={25} fogFar={70} />
		<Lights keyColor="#FFB74D" hemiSky="#FFE0B2" hemiGround="#4E342E" />
		<Floor color="#D7CCC8" />
		<BackWall top="#C62828" bottom="#FFECB3" z={-10} />
		{/* paper lanterns */}
		{[-4, 0, 4].map((x) => (
			<group key={x} position={[x, 4.6, -6]}>
				<mesh position={[0, 0, 0]}>
					<sphereGeometry args={[0.55, 14, 12]} />
					<meshBasicMaterial color="#FF7043" />
				</mesh>
				<mesh position={[0, 0.62, 0]}>
					<cylinderGeometry args={[0.2, 0.24, 0.18, 10]} />
					<meshStandardMaterial color="#3E2723" roughness={0.6} />
				</mesh>
			</group>
		))}
		{/* low table + tatami */}
		<mesh position={[0, 0.35, -2]}>
			<boxGeometry args={[4.5, 0.18, 2.4]} />
			<meshStandardMaterial color="#6D4C41" roughness={0.6} />
		</mesh>
		<mesh position={[0, 0.06, 1.5]} rotation={[-Math.PI / 2, 0, 0]}>
			<planeGeometry args={[5, 3]} />
			<meshStandardMaterial color="#C8A165" roughness={0.9} />
		</mesh>
		{/* tea set */}
		<mesh position={[-1, 0.6, -2]}>
			<cylinderGeometry args={[0.22, 0.18, 0.35, 12]} />
			<meshStandardMaterial color="#1565C0" roughness={0.35} />
		</mesh>
		{[-0.4, 0.4].map((x) => (
			<mesh key={x} position={[x, 0.55, -1.6]}>
				<cylinderGeometry args={[0.14, 0.1, 0.18, 10]} />
				<meshStandardMaterial color="#FFF8E1" roughness={0.4} />
			</mesh>
		))}
		<CoinPile position={[1.4, 0.5, -2]} count={4} scale={0.9} />
		{variant === 1 && (
			<Board
				lines={[{text: 'OMOTENASHI', size: 100, color: '#FFD54F', y: 130}, {text: 'HOSPITALITY AS A DUTY', size: 48, color: '#FFFFFF', y: 280}]}
				bg="#7B1FA2"
				w={1024}
				h={384}
				position={[0, 5.6, -8.5]}
				scale={1.1}
			/>
		)}
		{variant === 2 && (
			<Board
				lines={[{text: 'NO TIP — THANK YOU', size: 80, color: '#1B5E20', y: 190}]}
				bg="#E8F5E9"
				w={1024}
				h={192}
				position={[0, 5.6, -8.5]}
				scale={1.0}
			/>
		)}
		<Plant position={[-8.2, 0, -8.5]} />
	</group>
);

/* ------------------------------------------------------------------ */
/* 18. PARIS CAFÉ — terrace, Eiffel Tower, receipt                    */
/* ------------------------------------------------------------------ */
export const ParisSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#1565C0" bottom="#FFE0B2" fog="#90CAF9" fogNear={35} fogFar={100} />
		<Lights keyColor="#FFD27A" hemiSky="#BFE3F7" hemiGround="#8D6E63" />
		<Floor color="#BCAAA4" />
		<Clouds frame={0} y={16} />
		<EiffelTower position={[7.5, 0, -16]} scale={1.6} />
		{/* café building with windows + door */}
		<mesh position={[-5, 2.2, -10]}>
			<boxGeometry args={[9, 4.4, 4]} />
			<meshStandardMaterial color="#FFF3E0" roughness={0.8} />
		</mesh>
		{[-7.5, -5, -2.5].map((x) => (
			<mesh key={x} position={[x, 2.2, -7.9]}>
				<planeGeometry args={[1.4, 1.8]} />
				<meshBasicMaterial color="#BFE3F7" />
			</mesh>
		))}
		<mesh position={[-5, 1.1, -7.9]}>
			<boxGeometry args={[1.5, 2.2, 0.1]} />
			<meshStandardMaterial color="#4E342E" roughness={0.6} />
		</mesh>
		<mesh position={[-5, 4.6, -8.4]} rotation={[0.35, 0, 0]}>
			<boxGeometry args={[9.4, 0.14, 2.2]} />
			<meshStandardMaterial color="#C62828" roughness={0.6} />
		</mesh>
		<Board
			lines={[{text: 'CAFÉ', size: 140, color: '#FFD54F', y: 190}]}
			bg="#3E2723"
			w={512}
			h={256}
			position={[-5, 5.6, -8.2]}
			scale={0.9}
		/>
		{/* terrace tables */}
		<CafeTable position={[-3.5, 0, 0]} cloth="#FFFFFF" />
		<CafeTable position={[2.5, 0, 1]} cloth="#FFFFFF" />
		{/* receipt on the table */}
		{variant === 1 && (
			<Receipt
				lines={['CAFÉ DE PARIS', 'COFFEE  €4.00', 'SERVICE COMPRIS', '15% INCLUDED', 'TOTAL  €4.60']}
				highlight={2}
				position={[0, 1.3, -0.5]}
				rotY={-0.2}
				scale={0.9}
			/>
		)}
		{variant === 0 && <CoinPile position={[2.5, 0.85, 1]} count={3} scale={0.8} />}
		<Plant position={[-8.5, 0, -8]} />
		<Tree position={[10, 0, -10]} scale={1.1} />
	</group>
);

/* ------------------------------------------------------------------ */
/* 19. EUROPE MAP — cafés lighting up, full wage                      */
/* ------------------------------------------------------------------ */
export const EuropeSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#0D47A1" bottom="#BBDEFB" fog="#0D47A1" fogNear={30} fogFar={80} />
		<Lights keyColor="#FFE082" hemiSky="#E3F2FD" hemiGround="#0D47A1" />
		<Floor color="#64B5F6" />
		{/* stylised Europe: three country blobs */}
		{[
			{x: -3, y: 2.2, c: '#2E7D32'},
			{x: 0, y: 2.6, c: '#1565C0'},
			{x: 3, y: 1.8, c: '#C62828'},
			{x: -1.5, y: 0.6, c: '#FF8F00'},
			{x: 1.8, y: 0.4, c: '#6A1B9A'},
		].map((b, i) => (
			<mesh key={i} position={[b.x, b.y, -6]}>
				<circleGeometry args={[1.1, 20]} />
				<meshStandardMaterial color={b.c} roughness={0.7} side={THREE.DoubleSide} />
			</mesh>
		))}
		<Board
			lines={[{text: 'EUROPE', size: 120, color: '#FFFFFF', y: 190}]}
			bg="#0D47A1"
			w={512}
			h={256}
			position={[0, 5.6, -6]}
			scale={1.0}
		/>
		{variant === 1 && (
			<>
				<Paycheck text="FULL WAGE" position={[-2.5, 1.2, -2]} rotY={0.2} scale={0.9} />
				<CoinPile position={[3, 0.2, -2]} count={3} scale={0.9} />
				<Board
					lines={[{text: 'TIP = A FEW COINS', size: 64, color: '#1B5E20', y: 190}]}
					bg="#E8F5E9"
					w={1024}
					h={192}
					position={[0, 3.6, -5]}
					scale={0.9}
				/>
			</>
		)}
	</group>
);

/* ------------------------------------------------------------------ */
/* 20. AMERICAN DINER — menu, peeling price, long bill                */
/* ------------------------------------------------------------------ */
export const DinerSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#B71C1C" bottom="#FFE0B2" fog="#B71C1C" fogNear={30} fogFar={80} />
		<Lights keyColor="#FFC46B" hemiSky="#FFF3E0" hemiGround="#6D4C41" />
		<Floor color="#4E342E" />
		<BackWall top="#C62828" bottom="#FFCC80" z={-10} />
		{/* checkerboard floor strip */}
		{Array.from({length: 8}, (_, i) => (
			<mesh
				key={i}
				position={[-3.5 + i, 0.03, 3]}
				rotation={[-Math.PI / 2, 0, 0]}
			>
				<planeGeometry args={[1, 1.6]} />
				<meshBasicMaterial color={i % 2 === 0 ? '#212121' : '#FFFFFF'} />
			</mesh>
		))}
		<MenuBoard price="$5" position={[0, 4.4, -9]} scale={1.2} />
		<CafeTable position={[-3, 0, -1]} cloth="#D32F2F" />
		<CafeTable position={[3.5, 0, 0]} cloth="#D32F2F" />
		<CoffeeCup position={[-3, 0.85, -1]} />
		{variant === 1 && (
			<Board
				lines={[{text: 'NOT THE REAL PRICE', size: 72, color: '#FFD54F', y: 190}]}
				bg="#212121"
				w={1024}
				h={192}
				position={[0, 2.6, -7]}
				scale={1.0}
			/>
		)}
		{variant === 2 && (
			<Receipt
				lines={['BILL', 'FOOD  $5.00', 'TIP  $1.25', 'THE REST ARRIVES LATER...']}
				highlight={3}
				position={[0, 1.6, -1]}
				scale={1.1}
			/>
		)}
		<Lamp position={[-3, 0.85, -1.6]} />
		<Plant position={[8.2, 0, -8.5]} />
	</group>
);

/* ------------------------------------------------------------------ */
/* 21. TABLET STAGE — dark, one giant glowing screen                  */
/* ------------------------------------------------------------------ */
export const TabletSet: React.FC<SetProps> = ({frame, variant}) => {
	// variant 0 none, 1 glow 18%, 2 glow 20%, 3 glow 25%, 4 $0 tag, 5 brain board
	const glow = variant >= 1 && variant <= 3 ? variant - 1 : -1;
	return (
		<group>
			<Backdrop top="#000000" bottom="#1A237E" fog="#000000" fogNear={25} fogFar={70} />
			<hemisphereLight args={['#3D5A80', '#000000', 0.7]} />
			<directionalLight position={[0, 10, 8]} intensity={1.8} color="#4FC3F7" />
			<Floor color="#111111" />
			<TipTablet
				position={[0, 2.2, -4]}
				scale={2.0}
				glow={glow}
				spin={Math.sin(frame * 0.015) * 0.08}
			/>
			{variant === 4 && (
				<Board
					lines={[{text: '$0', size: 200, color: '#00C853', y: 190}]}
					bg="#E8F5E9"
					w={256}
					h={256}
					position={[3.6, 3.6, -3]}
					rotY={-0.3}
					scale={0.9}
				/>
			)}
			{variant === 5 && (
				<Board
					lines={[{text: 'DEFAULT EFFECT', size: 72, color: '#FFFFFF', y: 130}, {text: 'THE BUTTON CHOOSES YOU', size: 52, color: '#FFD54F', y: 270}]}
					bg="#4A148C"
					w={1024}
					h={384}
					position={[0, 5.8, -6]}
					scale={1.0}
				/>
			)}
			{/* glow pool under the tablet */}
			<mesh position={[0, 0.05, -3]} rotation={[-Math.PI / 2, 0, 0]}>
				<circleGeometry args={[3.2, 24]} />
				<meshBasicMaterial color="#4FC3F7" transparent opacity={0.14} />
			</mesh>
		</group>
	);
};

/* ------------------------------------------------------------------ */
/* 22. NEW YORK — Times Square night, yellow taxis                    */
/* ------------------------------------------------------------------ */
export const NycSet: React.FC<SetProps> = ({frame, variant}) => {
	return (
		<group>
			<Backdrop top="#0D1B3E" bottom="#4A148C" fog="#0D1B3E" fogNear={30} fogFar={100} />
			<hemisphereLight args={['#7E57C2', '#0D1B3E', 0.9]} />
			<directionalLight position={[-8, 14, 10]} intensity={1.2} color="#FFEA00" />
			<Floor color="#212121" />
			{/* street */}
			<mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[10, 50]} />
				<meshStandardMaterial color="#37474F" roughness={0.35} metalness={0.3} />
			</mesh>
			{/* towers with lit windows */}
			{[-9, -5.5, 5.5, 9].map((x, i) => (
				<group key={i} position={[x, 0, -14 - (i % 2) * 4]}>
					<mesh position={[0, 5, 0]}>
						<boxGeometry args={[3, 10, 3]} />
						<meshStandardMaterial color="#263238" roughness={0.8} />
					</mesh>
					{[-1, 0, 1].map((wy) => (
						<mesh key={wy} position={[0, 4 + wy * 2.5, 1.52]}>
							<planeGeometry args={[2.2, 1.2]} />
							<meshBasicMaterial color={['#FF1744', '#00E5FF', '#FFEA00'][i % 3]} />
						</mesh>
					))}
				</group>
			))}
			{/* billboards */}
			<Board
				lines={[{text: 'TIMES SQ', size: 95, color: '#FFEA00', y: 190}]}
				bg="#D50000"
				w={512}
				h={256}
				position={[-6, 8.5, -12]}
				scale={1.2}
			/>
			<Board
				lines={[{text: 'NYC', size: 160, color: '#FFFFFF', y: 190}]}
				bg="#1565C0"
				w={512}
				h={256}
				position={[6, 8, -13]}
				scale={1.0}
			/>
			{/* yellow taxi */}
			<group position={[Math.sin(frame * 0.01) * 0.8, 0, 1]} rotation={[0, Math.PI / 2, 0]}>
				<CarBody color="#FFC400" brake={false} wheelSpin={frame * 0.3} />
			</group>
			{variant === 1 && (
				<>
					{/* taxi meter board */}
					<Board
						lines={[{text: '13,800,000 RIDES', size: 64, color: '#00E676', y: 130}, {text: 'STUDIED', size: 64, color: '#FFFFFF', y: 270}]}
						bg="#111111"
						w={1024}
						h={384}
						position={[0, 6.2, -8]}
						scale={1.0}
					/>
				</>
			)}
		</group>
	);
};

/* ------------------------------------------------------------------ */
/* 23. PEW SURVEY STAGE — clipboard, chart, crowd                     */
/* ------------------------------------------------------------------ */
export const PewSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#1565C0" bottom="#E3F2FD" fog="#1565C0" fogNear={30} fogFar={80} />
		<Lights keyColor="#FFE082" hemiSky="#E3F2FD" hemiGround="#0D47A1" />
		<Floor color="#90CAF9" />
		{/* city skyline silhouette so the survey stage is not empty */}
		{[-9, -6, -3, 3, 6, 9].map((x, i) => (
			<mesh key={i} position={[x, 2.5 + (i % 2), -10]}>
				<boxGeometry args={[2.4, 5 + (i % 3), 1]} />
				<meshStandardMaterial color="#0D47A1" roughness={0.8} />
			</mesh>
		))}
		{/* big bar chart backdrop */}
		{[1.2, 2.0, 2.8, 3.6].map((h, i) => (
			<mesh key={i} position={[-5.4 + i * 1.4, h / 2 + 0.1, -8.5]}>
				<boxGeometry args={[1.0, h, 0.4]} />
				<meshStandardMaterial color={['#1565C0', '#2E7D32', '#FF8F00', '#C62828'][i]} roughness={0.5} />
			</mesh>
		))}
		{variant === 0 && (
			<Board
				lines={[{text: 'PEW SURVEY — 2023', size: 64, color: '#FFFFFF', y: 130}, {text: '72% SAY TIPPING', size: 72, color: '#FFD54F', y: 250}]}
				bg="#0D47A1"
				w={1024}
				h={384}
				position={[0, 4.4, -7]}
				scale={1.15}
			/>
		)}
		{variant === 1 && (
			<>
				<TipJar label="10%" fill={0.3} position={[-2.6, 0, 0]} />
				<TipJar label="15%" fill={0.55} position={[0, 0, 0]} />
				<TipJar label="20%" fill={0.85} position={[2.6, 0, 0]} />
			</>
		)}
		{variant === 2 && (
			<>
				{/* five always-tip scenes as boards with green checks */}
				{['RESTAURANT', 'HAIRCUT', 'DELIVERY', 'BAR', 'TAXI'].map((t, i) => (
					<Board
						key={t}
						lines={[{text: '✓', size: 130, color: '#00C853', y: 110}, {text: t, size: 52, color: '#111111', y: 280}]}
						bg="#FFFFFF"
						w={512}
						h={384}
						position={[-4.4 + i * 2.2, 2.2, -5]}
						scale={0.75}
					/>
				))}
			</>
		)}
		{variant === 3 && (
			<>
				<CoffeeCup position={[-2, 0, 0]} />
				<CoffeeCup position={[-0.6, 0, 0]} />
				<CoffeeCup position={[0.8, 0, 0]} />
				<CoffeeCup position={[2.2, 0, 0]} />
				<Coin position={[2.2, 0.7, 0]} scale={1.2} />
				<Board
					lines={[{text: 'ONLY 1 IN 4 TIPS', size: 64, color: '#B71C1C', y: 130}, {text: 'FOR COFFEE', size: 64, color: '#111111', y: 270}]}
					bg="#FFF8E1"
					w={1024}
					h={384}
					position={[0, 5.0, -7]}
					scale={1.0}
				/>
			</>
		)}
	</group>
);

/* ------------------------------------------------------------------ */
/* 24. CORNELL — campus + restaurant lab, flat tip line               */
/* ------------------------------------------------------------------ */
export const CornellSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#2F7FD0" bottom="#FFE0B2" fog="#B0C4DE" fogNear={35} fogFar={100} />
		<Lights keyColor="#FFD27A" hemiSky="#BFE3F7" hemiGround="#4CAF50" />
		<Floor color="#66BB6A" />
		<Clouds frame={0} y={15} />
		{/* red-brick university building */}
		<mesh position={[0, 2.5, -11]}>
			<boxGeometry args={[11, 5, 4]} />
			<meshStandardMaterial color="#8D3B2F" roughness={0.85} />
		</mesh>
		<mesh position={[0, 5.6, -11]} rotation={[0, Math.PI / 4, 0]}>
			<coneGeometry args={[7.8, 2.6, 4]} />
			<meshStandardMaterial color="#37474F" roughness={0.8} />
		</mesh>
		{[-3.5, 0, 3.5].map((x) => (
			<mesh key={x} position={[x, 2.6, -8.9]}>
				<planeGeometry args={[1.4, 2.0]} />
				<meshBasicMaterial color="#FFE082" />
			</mesh>
		))}
		<Board
			lines={[{text: 'CORNELL', size: 100, color: '#FFFFFF', y: 190}]}
			bg="#B71C1C"
			w={512}
			h={256}
			position={[0, 6.8, -9.5]}
			scale={1.0}
		/>
		<Tree position={[-9, 0, -9]} scale={1.2} />
		<Tree position={[9, 0, -10]} scale={1.0} leaf="#33691E" />
		{variant === 1 && (
			<>
				{/* two service meters, one flat tip line under both */}
				<WageBars
					bars={[
						{label: 'GREAT SERVICE', value: 1.0, color: '#2E7D32'},
						{label: 'BAD SERVICE', value: 0.25, color: '#C62828'},
					]}
					position={[0, 0.4, -2]}
					scale={0.9}
				/>
				<Board
					lines={[{text: 'TIP — SAME', size: 90, color: '#1565C0', y: 190}]}
					bg="#E3F2FD"
					w={1024}
					h={192}
					position={[2.2, 4.7, -5]}
					scale={0.7}
				/>
			</>
		)}
		{variant === 2 && (
			<>
				<GiftBox position={[-2.5, 0, -1]} />
				<Board
					lines={[{text: 'HABIT — NOT A REWARD', size: 64, color: '#FFFFFF', y: 190}]}
					bg="#4A148C"
					w={1024}
					h={192}
					position={[0, 5.2, -6]}
					scale={1.0}
				/>
				<TipTablet position={[2.8, 1.6, -2]} rotY={-0.3} scale={0.8} glow={1} />
			</>
		)}
		{variant === 0 && (
			<>
				{/* endless plates on a long table */}
				<mesh position={[0, 0.75, -2]}>
					<boxGeometry args={[8, 0.15, 1.6]} />
					<meshStandardMaterial color="#FFF8E1" roughness={0.6} />
				</mesh>
				{[-3.5, 3.5].map((x) => (
					<mesh key={x} position={[x, 0.35, -2]}>
						<boxGeometry args={[0.15, 0.7, 1.4]} />
						<meshStandardMaterial color="#8D6E63" roughness={0.6} />
					</mesh>
				))}
				{[-3.2, -1.6, 0, 1.6, 3.2].map((x) => (
					<mesh key={x} position={[x, 0.9, -2]}>
						<cylinderGeometry args={[0.45, 0.4, 0.1, 16]} />
						<meshStandardMaterial color="#FFFFFF" roughness={0.4} />
					</mesh>
				))}
			</>
		)}
	</group>
);

/* ------------------------------------------------------------------ */
/* 25. TAX 2025 — Capitol + green/gold, PAY SYSTEM                    */
/* ------------------------------------------------------------------ */
export const TaxSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#0D47A1" bottom="#FFE0B2" fog="#0D47A1" fogNear={35} fogFar={100} />
		<Lights keyColor="#FFE082" hemiSky="#E3F2FD" hemiGround="#0D47A1" />
		<Floor color="#A5D6A7" />
		<Clouds frame={0} y={16} />
		{/* Capitol dome */}
		<mesh position={[0, 1.5, -11]}>
			<boxGeometry args={[8, 3, 3]} />
			<meshStandardMaterial color="#FAFAFA" roughness={0.7} />
		</mesh>
		<mesh position={[0, 3.0, -11]}>
			<sphereGeometry args={[2.2, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
			<meshStandardMaterial color="#FAFAFA" roughness={0.6} />
		</mesh>
		<mesh position={[0, 5.5, -11]}>
			<cylinderGeometry args={[0.08, 0.12, 1.0, 8]} />
			<meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.3} />
		</mesh>
		{[-3, -1.5, 1.5, 3].map((x) => (
			<mesh key={x} position={[x, 1.5, -9.4]}>
				<cylinderGeometry args={[0.22, 0.26, 3, 10]} />
				<meshStandardMaterial color="#FAFAFA" roughness={0.7} />
			</mesh>
		))}
		{variant === 0 && (
			<>
				<CalendarCard year="2025" subtitle="TAX LAW" position={[-3.6, 3.0, -5]} scale={1.0} />
				<Board
					lines={[{text: '$25,000', size: 120, color: '#FFD54F', y: 130}, {text: 'TAX-FREE', size: 110, color: '#FFFFFF', y: 290}]}
					bg="#1B5E20"
					w={1024}
					h={384}
					position={[2.6, 3.4, -5]}
					scale={1.0}
				/>
			</>
		)}
		{variant === 1 && (
			<>
				{/* PAY SYSTEM machine */}
				<mesh position={[0, 1.2, -4]}>
					<boxGeometry args={[3.2, 2.4, 1.6]} />
					<meshStandardMaterial color="#37474F" roughness={0.4} metalness={0.5} />
				</mesh>
				<Board
					lines={[{text: 'PAY SYSTEM', size: 72, color: '#FFD54F', y: 190}]}
					bg="#212121"
					w={1024}
					h={192}
					position={[0, 3.0, -3.1]}
					scale={0.9}
				/>
				<CoinPile position={[0, 2.6, -4]} count={6} />
				<GiftBox position={[-3.8, 0, -2]} grey />
				<RedX position={[-3.8, 1.6, -1.6]} scale={0.9} />
			</>
		)}
		<Tree position={[-9, 0, -9]} scale={1.2} />
		<Tree position={[9, 0, -10]} scale={1.0} />
	</group>
);

/* ------------------------------------------------------------------ */
/* 26. SPLIT — busy restaurant, coin split, service charge            */
/* ------------------------------------------------------------------ */
export const SplitSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#FF8F00" bottom="#FFF3E0" fog="#FF8F00" fogNear={30} fogFar={80} />
		<Lights keyColor="#FFC46B" hemiSky="#FFF3E0" hemiGround="#6D4C41" />
		<Floor color="#8D6E63" wood />
		<BackWall top="#B71C1C" bottom="#FFCC80" z={-10} />
		<Window position={[-7, 3.4, -9.8]} sky="#FFE082" />
		<CafeTable position={[-4, 0, -2]} cloth="#D32F2F" />
		<CafeTable position={[0, 0, -3]} cloth="#FFE0B2" />
		<CafeTable position={[4, 0, -2]} cloth="#D32F2F" />
		<Lamp position={[0, 0.85, -3.6]} />
		{variant === 0 && (
			<>
				{/* one coin splitting into three */}
				<Coin position={[-2.95, 0.9, 1.2]} scale={1.2} rotX={Math.PI / 2} />
				<Coin position={[0.85, 0.9, 1.2]} scale={1.2} rotX={Math.PI / 2} />
				<Coin position={[3.25, 0.9, 1.2]} scale={1.2} rotX={Math.PI / 2} />
				<Board
					lines={[{text: 'SPLIT 3 WAYS', size: 72, color: '#FFFFFF', y: 190}]}
					bg="#1565C0"
					w={1024}
					h={192}
					position={[0, 4.6, -7]}
					scale={0.9}
				/>
			</>
		)}
		{variant === 1 && (
			<>
				<Receipt
					lines={['BILL', 'FOOD  $20.00', 'SERVICE CHARGE  $4.00', 'THIS IS NOT A TIP']}
					highlight={2}
					position={[0, 1.6, -1]}
					scale={1.0}
				/>
				<Board
					lines={[{text: 'NOT A TIP', size: 100, color: '#FFFFFF', y: 190}]}
					bg="#D32F2F"
					w={512}
					h={192}
					position={[0, 4.8, -7]}
					scale={1.0}
				/>
			</>
		)}
		{variant === 2 && (
			<>
				{/* brass cash register */}
				<mesh position={[0, 0.7, -2]}>
					<boxGeometry args={[1.6, 1.2, 1.0]} />
					<meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.25} />
				</mesh>
				<mesh position={[0, 1.5, -2]}>
					<boxGeometry args={[1.2, 0.5, 0.8]} />
					<meshStandardMaterial color="#8D6E63" roughness={0.6} />
				</mesh>
				<CoinPile position={[0, 1.9, -2]} count={6} />
			</>
		)}
		<Plant position={[8.2, 0, -8.5]} />
	</group>
);

/* ------------------------------------------------------------------ */
/* 27. CLOSING — menu price reveal, TRUTH, map, ice                   */
/* ------------------------------------------------------------------ */
export const ClosingSet: React.FC<SetProps> = ({variant}) => (
	<group>
		<Backdrop top="#0D1B3E" bottom="#FFCC80" fog="#0D1B3E" fogNear={30} fogFar={90} />
		<Lights keyColor="#FFD27A" hemiSky="#FFF3E0" hemiGround="#0D1B3E" />
		<Floor color="#5D4037" wood />
		<BackWall top="#1A237E" bottom="#FFCC80" z={-10} />
		{variant === 0 && (
			<>
				<Board
					lines={[{text: 'TRUTH', size: 130, color: '#FFD54F', y: 190}]}
					bg="#0D1B3E"
					w={512}
					h={256}
					position={[0, 5.4, -8]}
					scale={1.2}
				/>
				<USMap position={[0, 2.3, -6]} scale={0.82} baseColor="#B71C1C" />
			</>
		)}
		{variant === 1 && (
			<>
				<IceBlock position={[-3, 1.4, -3]} scale={0.9} />
				<Book title="FEDERAL LAW" subtitle="FROZEN" cover="#01579B" position={[3, 1.8, -4]} rotY={-0.2} scale={1.1} />
				<Shield position={[0, 3.8, -6]} scale={0.9} />
			</>
		)}
		{variant === 2 && (
			<>
				<MenuBoard price="$5" position={[-3.2, 4.2, -8]} scale={1.1} />
				<Board
					lines={[{text: 'REAL PRICE: $6.25', size: 72, color: '#FFFFFF', y: 130}, {text: 'WHY YOU TIP?', size: 72, color: '#FFD54F', y: 280}]}
					bg="#B71C1C"
					w={1024}
					h={384}
					position={[2.8, 3.8, -7]}
					scale={1.0}
				/>
				<Paycheck text="PAYCHEQUE" position={[-3.0, 2.0, -2]} rotY={0.1} scale={0.75} />
				<GiftBox position={[-3.5, 0, 1]} grey />
				<RedX position={[-3.5, 0.9, 1.2]} scale={0.6} />
			</>
		)}
		<CafeTable position={[3.5, 0, 1]} cloth="#FFFFFF" />
		<Lamp position={[3.5, 0.85, 0.4]} />
		<Plant position={[8.2, 0, -8.5]} />
	</group>
);
