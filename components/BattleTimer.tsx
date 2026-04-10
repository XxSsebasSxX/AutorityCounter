import { useState, useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function BattleTimer({ isRunning, isPaused, togglePause, resetSignal, onTimeUpdate, style }) {
	const [seconds, setSeconds] = useState(0);

	useEffect(() => {
		setSeconds(0);
	}, [resetSignal]);

	useEffect(() => {
		let interval = null;
		if (isRunning && !isPaused) {
			interval = setInterval(() => {
				setSeconds(s => {
					const newTime = s + 1;
					if (onTimeUpdate) onTimeUpdate(newTime);
					return newTime;
				});
			}, 1000);
		} else if (interval) {
			clearInterval(interval);
		}
		return () => clearInterval(interval);
	}, [isRunning, isPaused]);

	const formatTime = (totalSeconds) => {
		const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
		const s = (totalSeconds % 60).toString().padStart(2, '0');
		return `${m}:${s}`;
	};

	return (
		<TouchableOpacity onPress={togglePause} style={[styles.container, style]}>
			<Text style={styles.label}>OP TIME</Text>
			<Text style={[styles.time, isPaused && styles.pausedText]}>
				{formatTime(seconds)}
			</Text>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: 'rgba(0,0,0,0.85)',
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 8,
		borderWidth: 1,
		borderColor: '#2ecc71',
		alignItems: 'center',
		justifyContent: 'center',
		zIndex: 5000,
	},
	label: { color: '#2ecc71', fontSize: 8, fontWeight: 'bold', letterSpacing: 1, marginBottom: 2 },
	time: { color: '#fff', fontSize: 16, fontWeight: 'bold', fontFamily: 'monospace' },
	pausedText: { color: '#e74c3c' }
});