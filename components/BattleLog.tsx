import { StyleSheet, Text, View } from 'react-native';

export default function BattleLog({ logs }) {
	return (
		<View style={styles.container}>
			{logs.length === 0 ? (
				<Text style={styles.placeholder}>Esperando órdenes de combate...</Text>
			) : (
				logs.map((log, index) => (
					<Text key={index} style={[styles.logText, index === 0 && styles.latestLog]}>
						{index === 0 ? `> ${log}` : `  ${log}`}
					</Text>
				))
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		paddingVertical: 10,
		paddingHorizontal: 15,
		backgroundColor: 'rgba(0, 0, 0, 0.6)', // Fondo traslúcido
		borderWidth: 1,
		borderColor: '#f39c12',
		borderRadius: 5,
		minHeight: 110,
		width: '90%',
		alignSelf: 'center',
		marginVertical: 10,
		justifyContent: 'center',
	},
	placeholder: {
		color: '#7f8c8d',
		fontSize: 14,
		fontStyle: 'italic',
		textAlign: 'center',
	},
	logText: {
		color: '#bdc3c7',
		fontSize: 13,
		fontFamily: 'Courier', // Fuente monoespaciada si está disponible
		marginBottom: 2,
	},
	latestLog: {
		color: '#f1c40f', // El último evento resalta en amarillo/dorado
		fontWeight: 'bold',
	}
});