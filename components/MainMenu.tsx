import { StyleSheet, Text, View, TouchableOpacity, Switch } from 'react-native';
import { useTranslation } from 'react-i18next';

export default function MainMenu({ onStart, settings, onToggleSound, onToggleVibrate, onToggleLanguage, currentLang, numPlayers, setNumPlayers }) {
	const { t } = useTranslation();
	const playerOptions = [2, 3, 4];

	return (
		<View style={styles.menuContainer}>
			<Text style={styles.title}>STAR REALMS</Text>
			<Text style={styles.subtitle}>AUTHORITY TRACKER</Text>

			<View style={styles.card}>
				<Text style={styles.settingsTitle}>{t('game_mode') || 'MODO DE JUEGO'}</Text>
				<View style={styles.playerSelector}>
					{playerOptions.map(num => (
						<TouchableOpacity
							key={num}
							style={[styles.playerBtn, numPlayers === num && styles.playerBtnActive]}
							onPress={() => setNumPlayers(num)}
						>
							<Text style={[styles.playerBtnText, numPlayers === num && styles.playerBtnTextActive]}>
								{num}P
							</Text>
						</TouchableOpacity>
					))}
				</View>

				<TouchableOpacity style={styles.startBtn} onPress={onStart}>
					<Text style={styles.startBtnText}>{t('start_battle')}</Text>
				</TouchableOpacity>

				<View style={styles.divider} />

				<Text style={styles.settingsTitle}>{t('settings')}</Text>

				<View style={styles.settingRow}>
					<Text style={styles.settingLabel}>{t('sound')}</Text>
					<Switch value={settings.sound} onValueChange={onToggleSound} trackColor={{ false: '#333', true: '#2ecc71' }} />
				</View>

				<View style={styles.settingRow}>
					<Text style={styles.settingLabel}>{t('vibration') || 'Vibración'}</Text>
					<Switch value={settings.vibrate} onValueChange={onToggleVibrate} trackColor={{ false: '#333', true: '#2ecc71' }} />
				</View>

				<View style={styles.settingRow}>
					<Text style={styles.settingLabel}>{t('language')}</Text>
					<TouchableOpacity onPress={onToggleLanguage} style={styles.langBtn}>
						<Text style={styles.langBtnText}>
							{currentLang === 'es' ? '🇪🇸 ESP' : '🇺🇸 ENG'}
						</Text>
					</TouchableOpacity>
				</View>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	menuContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
	title: { fontSize: 40, fontWeight: '900', color: '#2ecc71', letterSpacing: 5, textAlign: 'center' },
	subtitle: { fontSize: 12, color: '#fff', letterSpacing: 5, marginBottom: 30, textAlign: 'center' },
	card: { width: '85%', backgroundColor: 'rgba(255,255,255,0.1)', padding: 25, borderRadius: 20, alignItems: 'center' },
	playerSelector: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 20, gap: 10 },
	playerBtn: { flex: 1, paddingVertical: 10, borderRadius: 8, borderWidth: 1, borderColor: '#2ecc71', alignItems: 'center' },
	playerBtnActive: { backgroundColor: '#2ecc71' },
	playerBtnText: { color: '#2ecc71', fontWeight: 'bold' },
	playerBtnTextActive: { color: '#0e2f1a' },
	startBtn: { backgroundColor: '#2ecc71', padding: 15, borderRadius: 10, width: '100%', alignItems: 'center' },
	startBtnText: { color: '#0e2f1a', fontSize: 18, fontWeight: 'bold' },
	divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.1)', width: '100%', marginVertical: 20 },
	settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: 15 },
	settingLabel: { color: '#fff', fontSize: 16 },
	settingsTitle: { color: '#aaa', fontSize: 10, alignSelf: 'flex-start', marginBottom: 10, letterSpacing: 2 },
	langBtn: { padding: 8, borderRadius: 5, borderWidth: 1, borderColor: '#2ecc71' },
	langBtnText: { color: '#2ecc71', fontWeight: 'bold', fontSize: 12 }
});