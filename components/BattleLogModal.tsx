import { StyleSheet, Text, View, Modal, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { useTranslation } from 'react-i18next'; // 1. Importar hook

export default function BattleLogModal({ visible, onClose, logs, isRotated }) {
	const { t } = useTranslation(); // 2. Inicializar traducción

	return (
		<Modal
			animationType="fade"
			transparent={true}
			visible={visible}
			onRequestClose={onClose}
		>
			<View style={[
				styles.overlay,
				isRotated && { transform: [{ rotate: '180deg' }] }
			]}>
				<View style={styles.modalContainer}>
					<View style={styles.header}>
						{/* 3. Título traducido */}
						<Text style={styles.title}>{t('mission_logs')}</Text>
						<TouchableOpacity onPress={onClose} style={styles.closeBtn}>
							<Text style={styles.closeText}>X</Text>
						</TouchableOpacity>
					</View>

					<ScrollView style={styles.logList}>
						{(!logs || logs.length === 0) ? (
							/* 4. Placeholder traducido */
							<Text style={styles.placeholder}>{t('no_energy_logs')}</Text>
						) : (
							logs.map((log, index) => (
								<View key={index} style={styles.logItem}>
									<Text style={styles.timestamp}>[{new Date().toLocaleTimeString().slice(0, 5)}]</Text>
									<Text style={[styles.logText, index === 0 && styles.latestText]}>
										{log}
									</Text>
								</View>
							))
						)}
					</ScrollView>
				</View>
			</View>
		</Modal>
	);
}

const styles = StyleSheet.create({
	overlay: {
		flex: 1,
		backgroundColor: 'rgba(0, 0, 0, 0.85)',
		justifyContent: 'center',
		alignItems: 'center',
	},
	modalContainer: {
		width: '85%',
		height: '60%',
		backgroundColor: '#0b1a0e',
		borderWidth: 2,
		borderColor: '#2ecc71',
		borderRadius: 15,
		padding: 20,
	},
	header: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		borderBottomWidth: 1,
		borderBottomColor: '#2ecc71',
		paddingBottom: 10,
		marginBottom: 10,
	},
	title: {
		color: '#2ecc71',
		fontWeight: 'bold',
		letterSpacing: 2,
		textTransform: 'uppercase', // Estética militar
	},
	closeBtn: {
		padding: 5,
	},
	closeText: {
		color: '#ff4c30',
		fontSize: 20,
		fontWeight: 'bold',
	},
	logList: {
		flex: 1,
	},
	logItem: {
		flexDirection: 'row',
		marginBottom: 8,
	},
	timestamp: {
		color: '#555',
		marginRight: 10,
		fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
	},
	logText: {
		color: '#bdc3c7',
		fontSize: 14,
		flex: 1,
	},
	latestText: {
		color: '#fff',
		fontWeight: 'bold',
	},
	placeholder: {
		color: '#333',
		textAlign: 'center',
		marginTop: 50,
	}
});