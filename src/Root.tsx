import React from 'react';
import {Composition} from 'remotion';
import {TippingFull} from './TippingFull';
import {TOTAL_FRAMES} from './scene/shots-tipping';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="TippingFull"
				component={TippingFull}
				durationInFrames={TOTAL_FRAMES}
				fps={30}
				width={1920}
				height={1080}
			/>
		</>
	);
};
