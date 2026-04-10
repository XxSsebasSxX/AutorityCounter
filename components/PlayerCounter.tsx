import { View, Text, StyleSheet, TextInput, ImageBackground } from 'react-native';
import ScoreButton from './ScoreButton';
import { useTranslation } from 'react-i18next';

const shieldImg = require('../assets/images/shield_v2.png');

export default function PlayerCounter({ name, onChangeName, score, pendingDamage, isRotated, customRotation = '180deg', onAttack, onHeal, smallMode = false }) {
	const { t } = useTranslation();

	return (
		<View style={[
			styles.container,
			isRotated && { transform: [{ rotate: customRotation }] },
			smallMode && styles.smallContainer
		]}>
			<TextInput
				style={[styles.name, smallMode && styles.smallName]}
				value={name}
				onChangeText={onChangeName}
				maxLength={15}
			/>

			<View style={styles.scoreRow}>
				<ImageBackground
					source={shieldImg}
					style={[styles.shield, smallMode && styles.smallShield]}
					resizeMode="contain"
				>
					<Text style={[styles.score, smallMode && styles.smallScore]}>{score}</Text>
				</ImageBackground>
				{pendingDamage > 0 && (
					<View style={styles.damageBadge}>
						<Text style={[styles.damageText, smallMode && styles.smallDamageText]}>-{pendingDamage}</Text>
					</View>
				)}
			</View>

			<View style={[styles.buttons, smallMode && styles.smallButtonsGap]}>
				<ScoreButton
					label={`${t('attack') || 'ATACAR'} (-1)`}
					color="#e74c3c"
					onPress={onAttack}
					size={smallMode ? 'compact' : 'large'}
				/>
				<ScoreButton
					label={`${t('heal') || 'CURAR'} (+1)`}
					color="#2ecc71"
					onPress={onHeal}
					size="small"
				/>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, width: '100%' },
	smallContainer: { padding: 10 },
	name: { color: 'white', fontSize: 20, marginBottom: 10, opacity: 0.8, textAlign: 'center', minWidth: 100 },
	smallName: { fontSize: 14, marginBottom: 5 },
	scoreRow: { flexDirection: 'row', alignItems: 'center' },
	shield: { width: 150, height: 120, justifyContent: 'center', alignItems: 'center' },
	smallShield: { width: 110, height: 90 },
	score: { fontSize: 50, fontWeight: 'bold', color: '#0e2f1a', marginTop: 5 },
	smallScore: { fontSize: 35 },
	damageBadge: { backgroundColor: 'red', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5, position: 'absolute', right: -30 },
	damageText: { color: 'white', fontWeight: 'bold', fontSize: 20 },
	smallDamageText: { fontSize: 16 },
	buttons: { width: '90%', gap: 10, marginTop: 20 },
	smallButtonsGap: { gap: 5, marginTop: 10 }
});