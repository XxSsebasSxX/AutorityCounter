import { StyleSheet, Text, View, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next'; // 1. Importamos el hook

export default function HistoryModal({ visible, onClose, records = [], onClear }) {
	const { t } = useTranslation(); // 2. Inicializamos la traducción

	return (
		<Modal animationType="slide" transparent={true} visible={visible}>
			<View style={styles.overlay}>
				<View style={styles.container}>
					{/* 3. Título traducido */}
					<Text style={styles.title}>{t('history')}</Text>

					<ScrollView style={styles.list}>
						{(!records || records.length === 0) ? (
							/* 4. Mensaje de caja negra vacía traducido */
							<Text style={styles.empty}>{t('no_data')}</Text>
						) : (
							records.map((item) => (
								<View key={item.id} style={styles.item}>
									<View>
										<Text style={styles.winnerText}>🏆 {item.winner}</Text>
										<Text style={styles.dateText}>{item.date} • {item.duration}</Text>
									</View>
									<Text style={styles.vsText}>vs {item.loser}</Text>
								</View>
							))
						)}
					</ScrollView>

					<View style={styles.footer}>
						<TouchableOpacity onPress={onClear} style={styles.clearBtn}>
							{/* 5. Botones de acción traducidos */}
							<Text style={styles.clearText}>{t('clear')}</Text>
						</TouchableOpacity>
						<TouchableOpacity onPress={onClose} style={styles.closeBtn}>
							<Text style={styles.closeText}>{t('close')}</Text>
						</TouchableOpacity>
					</View>
				</View>
			</View>
		</Modal>
	);
}

const styles = StyleSheet.create({
	overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.9)', justifyContent: 'center', alignItems: 'center' },
	container: { width: '90%', height: '70%', backgroundColor: '#050a05', borderWidth: 2, borderColor: '#2ecc71', borderRadius: 15, padding: 20 },
	title: { color: '#2ecc71', fontSize: 20, fontWeight: '900', textAlign: 'center', marginBottom: 20, letterSpacing: 2 },
	item: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(46, 204, 113, 0.2)', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
	winnerText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
	dateText: { color: '#555', fontSize: 12, marginTop: 2 },
	vsText: { color: '#8e2318', fontSize: 14, fontWeight: 'bold' },
	empty: { color: '#333', textAlign: 'center', marginTop: 50 },
	footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
	closeBtn: { padding: 10, backgroundColor: '#2ecc71', borderRadius: 5, minWidth: 100, alignItems: 'center' },
	closeText: { color: '#000', fontWeight: 'bold' },
	clearBtn: { padding: 10 },
	clearText: { color: '#8e2318', fontSize: 12, fontWeight: 'bold', letterSpacing: 1 }
});