import { useState, useRef, useEffect } from 'react';
import * as Haptics from 'expo-haptics';
import { Audio } from 'expo-av';
import { useTranslation } from 'react-i18next';

export default function useGameState(soundEnabled, initialNumPlayers = 2) {
	const { t } = useTranslation();
	const [numPlayers, setNumPlayers] = useState(initialNumPlayers);
	const [players, setPlayers] = useState([]);
	const [history, setHistory] = useState([]);
	const timers = useRef({});

	useEffect(() => {
		const initialPlayers = Array.from({ length: numPlayers }, (_, i) => ({
			id: i,
			name: `${t('player') || 'Player'} ${i + 1}`,
			score: 50,
			pendingDamage: 0,
		}));
		setPlayers(initialPlayers);
		setHistory([]);
	}, [numPlayers, t]);

	const playSound = async (type) => {
		if (!soundEnabled) return;
		try {
			const audioFile = type === 'attack'
				? require('../assets/AttackSound.wav')
				: require('../assets/HealSound.wav');
			const { sound } = await Audio.Sound.createAsync(audioFile);
			await sound.playAsync();
			sound.setOnPlaybackStatusUpdate(s => { if (s.didJustFinish) sound.unloadAsync(); });
		} catch (error) { console.log(error); }
	};

	const addLog = (message) => setHistory(prev => [message, ...prev].slice(0, 5));

	const handleAttack = (index) => {
		Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

		setPlayers(prev => {
			const newPlayers = [...prev];
			newPlayers[index].pendingDamage += 1;
			return newPlayers;
		});

		if (timers.current[index]) clearTimeout(timers.current[index]);

		timers.current[index] = setTimeout(() => {
			playSound('attack');
			setPlayers(prev => {
				const newPlayers = [...prev];
				const damage = newPlayers[index].pendingDamage;
				newPlayers[index].score -= damage;
				newPlayers[index].pendingDamage = 0;
				addLog(`💥 ${newPlayers[index].name} ${t('attack_log') || '-'} ${damage}`);
				return newPlayers;
			});
		}, 1000);
	};

	const handleHeal = (index) => {
		playSound('heal');
		Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
		setPlayers(prev => {
			const newPlayers = [...prev];
			newPlayers[index].score += 1;
			addLog(`💚 ${newPlayers[index].name} ${t('heal_log') || '+'} 1`);
			return newPlayers;
		});
	};

	const updatePlayerName = (index, newName) => {
		setPlayers(prev => {
			const newPlayers = [...prev];
			newPlayers[index].name = newName;
			return newPlayers;
		});
	};

	const resetGame = () => {
		setPlayers(prev => prev.map(p => ({ ...p, score: 50, pendingDamage: 0 })));
		setHistory([]);
		Object.values(timers.current).forEach(t => clearTimeout(t));
	};

	return { numPlayers, setNumPlayers, players, history, handleAttack, handleHeal, updatePlayerName, resetGame };
}