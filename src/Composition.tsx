import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

export const MyComposition = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const opacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const scale = spring({
		frame,
		fps,
		config: {
			damping: 12,
		},
	});

	return (
		<AbsoluteFill
			style={{
				justifyContent: 'center',
				alignItems: 'center',
				backgroundColor: '#0f172a',
				color: 'white',
				fontSize: 80,
				fontWeight: 'bold',
				fontFamily: 'system-ui, -apple-system, sans-serif',
			}}
		>
			<div style={{ opacity, transform: `scale(${scale})` }}>
				Remotion Skill Test 🚀
			</div>
		</AbsoluteFill>
	);
};
