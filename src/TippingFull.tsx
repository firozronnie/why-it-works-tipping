import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useFrame, useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {
	DURATION_S,
	FPS,
	TOTAL_FRAMES,
	charPosition,
	getTippingState,
	type SetId,
} from './scene/shots-tipping';
import {Driver} from './scene/driver';
import {
	CoffeeSet,
	FrozenSet,
	InnSet,
	LawSet,
	ManorSet,
	MapSet,
	NewsSet,
	OceanSet,
	SpotlightSet,
	StudySet,
	TrainInSet,
	TrainSet,
	UnionSet,
	WageSet,
} from './scene/sets';
import {
	ClosingSet,
	CornellSet,
	DinerSet,
	EmilySet,
	EuropeSet,
	JapanInSet,
	JapanStreetSet,
	NycSet,
	ParisSet,
	PewSet,
	SplitSet,
	TabletSet,
	TaxSet,
} from './scene/sets2';

/** Drives the three.js camera from the beat table every frame. */
function CameraRig() {
	const frame = useCurrentFrame();
	const camera = useThree((s) => s.camera);
	useFrame(() => {
		const st = getTippingState(frame);
		camera.position.set(st.camPos[0], st.camPos[1], st.camPos[2]);
		camera.lookAt(st.camLook[0], st.camLook[1], st.camLook[2]);
	});
	return null;
}

/** One-time image-based lighting so metallic paint and chrome read as glossy
 *  instead of black (no env map = metals reflect darkness). */
function Environment() {
	const scene = useThree((s) => s.scene);
	const gl = useThree((s) => s.gl);
	React.useMemo(() => {
		const pmrem = new THREE.PMREMGenerator(gl);
		const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
		scene.environment = envTex;
		scene.environmentIntensity = 0.55;
		pmrem.dispose();
	}, [scene, gl]);
	return null;
}

const SET_COMPONENTS: Record<SetId, React.FC<{frame: number; variant: number}>> = {
	coffee: CoffeeSet,
	map: MapSet,
	spotlight: SpotlightSet,
	manor: ManorSet,
	inn: InnSet,
	ocean: OceanSet,
	news: NewsSet,
	study: StudySet,
	train: TrainSet,
	trainIn: TrainInSet,
	union: UnionSet,
	law: LawSet,
	frozen: FrozenSet,
	wage: WageSet,
	emily: EmilySet,
	japanSt: JapanStreetSet,
	japanIn: JapanInSet,
	paris: ParisSet,
	europe: EuropeSet,
	diner: DinerSet,
	tablet: TabletSet,
	nyc: NycSet,
	pew: PewSet,
	cornell: CornellSet,
	tax: TaxSet,
	split: SplitSet,
	closing: ClosingSet,
};

function Scene() {
	const frame = useCurrentFrame();
	const st = getTippingState(frame);
	const Set = SET_COMPONENTS[st.beat.set];
	return (
		<>
			<CameraRig />
			<Environment />
			<Set frame={frame} variant={st.beat.variant} />
			{st.beat.chars.map((c, i) => (
				<Driver
					key={i}
					position={charPosition(c, st.t, st.beat)}
					yaw={c.yaw ?? 0}
					shirt={c.shirt}
					seated={c.seated ?? false}
					emotion={c.emotion}
					frame={frame}
					scale={c.scale ?? 1}
					walk={c.walk ?? false}
					pose={c.pose}
					cap={c.cap}
					redFace={c.redFace ?? false}
				/>
			))}
		</>
	);
}

export const TippingFull: React.FC = () => {
	const frame = useCurrentFrame();
	const st = getTippingState(frame);
	const hud = st.beat.hud;
	// fade in over the first 0.5s, fade out over the last 0.5s
	const fadeIn = Math.min(1, frame / (0.5 * FPS));
	const fadeOut = Math.min(1, (TOTAL_FRAMES - frame) / (0.5 * FPS));
	const fade = Math.min(fadeIn, fadeOut);
	return (
		<AbsoluteFill style={{backgroundColor: '#000000'}}>
			<ThreeCanvas
				width={1920}
				height={1080}
				camera={{fov: 44, near: 0.1, far: 400, position: [0, 2.5, 11]}}
				style={{width: '100%', height: '100%'}}
			>
				<Scene />
			</ThreeCanvas>
			{/* the full voiceover, mixed in from the public folder */}
			<Audio src={staticFile('video-1-tipping-voice.mp3')} />
			{/* HUD scoreboard number — screen-space overlay, top centre.
			    Only the story's changing numbers (tip %, wages, survey %). */}
			{hud && (
				<div
					style={{
						position: 'absolute',
						top: 64,
						left: 0,
						right: 0,
						textAlign: 'center',
						fontSize: 96,
						fontWeight: 900,
						fontFamily: "'Arial Black', 'DejaVu Sans', sans-serif",
						color: hud.color,
						textShadow: `0 0 28px ${hud.color}, 0 4px 0 rgba(0,0,0,0.45)`,
						letterSpacing: 2,
					}}
				>
					{hud.text}
				</div>
			)}
			{/* fade to/from black at the ends */}
			{fade < 1 && (
				<div
					style={{
						position: 'absolute',
						inset: 0,
						backgroundColor: '#000000',
						opacity: 1 - fade,
						pointerEvents: 'none',
					}}
				/>
			)}
			{/* duration guard: composition is 470.8s of voice */}
			<span style={{display: 'none'}}>{DURATION_S}</span>
		</AbsoluteFill>
	);
};
