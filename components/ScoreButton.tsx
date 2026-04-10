import { StyleSheet, Text, View, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Audio } from 'expo-av';

export default function ScoreButton({
										label,
										onPress,
										color,
										size = 'normal',
										vibrateEnabled = true,
										soundEnabled = true
									}) {

	// Función para reproducir el sonido (Solo para Curar aquí)
	const playActionSound = async () => {
		if (!soundEnabled) return;

		try {
			// Usamos las rutas que definimos en el hook para ser consistentes
			// Si el botón es verde (cura), cargamos el sonido de cura
			const source = color === '#2ecc71'
				? require('../assets/HealSound.wav')
				: null;

			if (!source) return;

			const { sound } = await Audio.Sound.createAsync(source);
			await sound.playAsync();

			sound.setOnPlaybackStatusUpdate((status) => {
				if (status.didJustFinish) {
					sound.unloadAsync();
				}
			});
		} catch (error) {
			console.log("Error con el audio en botón:", error);
		}
	};

	const handlePress = () => {
		// 1. Feedback táctil siempre al pulsar
		if (vibrateEnabled) {
			Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
		}

		// 2. Solo suena aquí si es el botón de CURAR (#2ecc71)
		// El sonido de ataque lo gestiona el hook useGameState al finalizar el combo
		if (color === '#2ecc71') {
			playActionSound();
		}

		onPress();
	};

	const baseColor = color === '#e74c3c' ? '#8e2318' : '#1e7542';
	const shadowColor = color === '#e74c3c' ? '#5d1710' : '#124c2b';
	const neonBorderColor = color === '#e74c3c' ? '#ff4c30' : '#45f566';

	const depth = size === 'large' ? 8 : (size === 'small' ? 4 : 6);

	return (
		<Pressable onPress={handlePress} style={styles.container}>
			{({ pressed }) => (
				<View
					style={[
						styles.btn,
						{ backgroundColor: baseColor },
						size === 'small' && styles.btnSmall,
						size === 'large' && styles.btnLarge,
						{
							borderBottomWidth: pressed ? 0 : depth,
							borderBottomColor: shadowColor,
							transform: [{ translateY: pressed ? depth : 0 }],
							marginBottom: pressed ? depth : 0,
							borderColor: neonBorderColor,
							borderTopWidth: 2,
							borderLeftWidth: 1,
							borderRightWidth: 1,
						}
					]}
				>
					<Text style={[
						styles.btnText,
						size === 'small' && styles.btnTextSmall,
						size === 'large' && styles.btnTextLarge
					]}>
						{label}
					</Text>
				</View>
			)}
		</Pressable>
	);
}

const styles = StyleSheet.create({
	container: {
		width: '100%',
	},
	btn: {
		paddingVertical: 15,
		paddingHorizontal: 40,
		justifyContent: 'center',
		alignItems: 'center',
		width: '100%',
		borderTopLeftRadius: 0,
		borderBottomRightRadius: 0,
		borderTopRightRadius: 20,
		borderBottomLeftRadius: 20,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.3,
		shadowRadius: 3,
		elevation: 4,
	},
	btnSmall: {
		paddingVertical: 10,
		paddingHorizontal: 25,
		borderTopRightRadius: 12,
		borderBottomLeftRadius: 12,
		opacity: 0.95,
	},
	btnLarge: {
		paddingVertical: 20,
		borderTopRightRadius: 25,
		borderBottomLeftRadius: 25,
	},
	btnText: {
		color: '#fff',
		fontSize: 20,
		fontWeight: '900',
		letterSpacing: 1,
		textShadowColor: 'rgba(255, 255, 255, 0.5)',
		textShadowOffset: { width: 0, height: 0 },
		textShadowRadius: 8,
	},
	btnTextSmall: {
		fontSize: 16,
		letterSpacing: 0,
		textShadowRadius: 4,
	},
	btnTextLarge: {
		fontSize: 28,
		textTransform: 'uppercase',
	}
});