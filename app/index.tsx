import { useState, useEffect } from 'react';
import { StyleSheet, View, ImageBackground, TouchableOpacity, Text, StatusBar, Platform } from 'react-native';
import * as KeepAwake from 'expo-keep-awake';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';
import '../config/i18js';

import PlayerCounter from '../components/PlayerCounter';
import useGameState from '../hooks/useGameState';
import MainMenu from '../components/MainMenu';
import BattleTimer from '../components/BattleTimer';
import HistoryModal from '../components/HistoryModal';

const backgroundImage = require('../assets/images/space_background.jpeg');

export default function App() {
    const { t, i18n } = useTranslation();

    useEffect(() => {
        if (Platform.OS !== 'web') {
            KeepAwake.activateKeepAwakeAsync();
            return () => KeepAwake.deactivateKeepAwakeAsync();
        }
    }, []);

    const [gameStarted, setGameStarted] = useState(false);
    const [settings, setSettings] = useState({ sound: true, vibrate: true });

    const [isBattlePaused, setIsBattlePaused] = useState(false);
    const [resetTimerSignal, setResetTimerSignal] = useState(0);
    const [currentMatchTime, setCurrentMatchTime] = useState(0);
    const [historyRecords, setHistoryRecords] = useState([]);
    const [isHistoryVisible, setIsHistoryVisible] = useState(false);

    const {
        numPlayers, setNumPlayers, players, history,
        handleAttack, handleHeal, updatePlayerName, resetGame
    } = useGameState(settings.sound);

    const alivePlayers = players.filter(p => p.score > 0);
    const winnerName = (gameStarted && alivePlayers.length === 1 && numPlayers > 1) ? alivePlayers[0].name : null;

    useEffect(() => {
        const loadHistory = async () => {
            try {
                const data = await AsyncStorage.getItem('battle_logs');
                if (data) setHistoryRecords(JSON.parse(data));
            } catch (e) { console.log(e); }
        };
        loadHistory();
    }, []);

    useEffect(() => {
        if (winnerName) {
            const save = async () => {
                const mins = Math.floor(currentMatchTime / 60);
                const secs = currentMatchTime % 60;
                const newRecord = {
                    id: Date.now().toString(),
                    winner: winnerName,
                    loser: "Multiplayer",
                    duration: `${mins}:${secs.toString().padStart(2, '0')}`,
                    date: new Date().toLocaleDateString(),
                };
                const updated = [newRecord, ...historyRecords].slice(0, 15);
                setHistoryRecords(updated);
                await AsyncStorage.setItem('battle_logs', JSON.stringify(updated));
            };
            save();
        }
    }, [winnerName]);

    const handleStartGame = () => {
        resetGame();
        setResetTimerSignal(prev => prev + 1);
        setGameStarted(true);
    };

    const handleBackToMenu = () => {
        setIsBattlePaused(false);
        setGameStarted(false);
    };

    // =========================================================
    // RENDER 1: VICTORIA
    // =========================================================
    if (winnerName) {
        return (
            <View style={styles.winnerContainer}>
                <StatusBar hidden />
                <Text style={styles.trophy}>🏆</Text>
                <Text style={styles.winnerText}>{winnerName} {t('winner_msg') || 'WINS!'}</Text>
                <TouchableOpacity style={styles.playAgainBtn} onPress={handleBackToMenu}>
                    <Text style={styles.playAgainText}>⚙️ MENU</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // =========================================================
    // RENDER 2: MENÚ PRINCIPAL
    // =========================================================
    if (!gameStarted) {
        return (
            <ImageBackground source={backgroundImage} style={styles.container} resizeMode="cover">
                <StatusBar hidden />
                <View style={styles.centeredContent}>
                    <MainMenu
                        onStart={handleStartGame}
                        settings={settings}
                        onToggleSound={(val) => setSettings({...settings, sound: val})}
                        onToggleVibrate={(val) => setSettings({...settings, vibrate: val})}
                        onToggleLanguage={() => i18n.changeLanguage(i18n.language === 'es' ? 'en' : 'es')}
                        currentLang={i18n.language}
                        numPlayers={numPlayers}
                        setNumPlayers={setNumPlayers}
                    />
                    <TouchableOpacity onPress={() => setIsHistoryVisible(true)} style={styles.historyAccessBtn}>
                        <Text style={styles.historyAccessText}>📜 {t('history') || 'HISTORY'}</Text>
                    </TouchableOpacity>
                </View>

                <HistoryModal
                    visible={isHistoryVisible}
                    onClose={() => setIsHistoryVisible(false)}
                    records={historyRecords}
                    onClear={() => setHistoryRecords([])}
                />
            </ImageBackground>
        );
    }

    // =========================================================
    // RENDER 3: EL JUEGO (Triangular para 3P, Mitades para 2P, Cuadrantes para 4P)
    // =========================================================
    return (
        <ImageBackground source={backgroundImage} style={styles.container} resizeMode="cover">
            <StatusBar hidden />
            <View style={styles.flexContainer}>

                <TouchableOpacity style={styles.backToMenu} onPress={handleBackToMenu}>
                    <Text style={styles.backToMenuText}>⚙️ {t('back_to_menu') || 'MENU'}</Text>
                </TouchableOpacity>

                {/* TABLERO DE JUGADORES */}
                <View style={styles.playersGrid}>
                    {players.map((player, index) => {
                        let rotation = '0deg';
                        let rotated = false;
                        let wrapperStyle = {};

                        // Lógica de Layouts
                        if (numPlayers === 2) {
                            rotated = index === 0;
                            rotation = '180deg';
                            wrapperStyle = styles.p2Size;
                        } else if (numPlayers === 4) {
                            rotated = index < 2;
                            rotation = '180deg';
                            wrapperStyle = styles.p4Size;
                        } else if (numPlayers === 3) {
                            // MODO TRIANGULAR
                            if (index === 0) {
                                rotated = true;
                                rotation = '180deg';
                                wrapperStyle = styles.p3Top; // Arriba del todo, ancho completo
                            } else {
                                rotated = false;
                                rotation = '0deg';
                                wrapperStyle = styles.p3Bottom; // Abajo, mitad de pantalla cada uno
                            }
                        }

                        return (
                            <View key={index} style={[styles.playerWrapper, wrapperStyle]}>
                                <PlayerCounter
                                    name={player.name}
                                    onChangeName={(v) => updatePlayerName(index, v)}
                                    isRotated={rotated}
                                    customRotation={rotation}
                                    score={player.score}
                                    pendingDamage={player.pendingDamage}
                                    onHeal={isBattlePaused ? () => {} : () => handleHeal(index)}
                                    onAttack={isBattlePaused ? () => {} : () => handleAttack(index)}
                                    smallMode={numPlayers > 2}
                                />
                            </View>
                        );
                    })}
                </View>

                {/* CRONÓMETRO: ABSOLUTO AL CENTRO SIEMPRE */}
                <BattleTimer
                    isRunning={true}
                    isPaused={isBattlePaused}
                    togglePause={() => setIsBattlePaused(!isBattlePaused)}
                    resetSignal={resetTimerSignal}
                    onTimeUpdate={setCurrentMatchTime}
                    style={styles.timerAbsoluteCenter}
                />

            </View>
        </ImageBackground>
    );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000' },
    flexContainer: { flex: 1 },
    centeredContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },

    backToMenu: {
        position: 'absolute', top: 40, left: 10, zIndex: 9999,
        backgroundColor: 'rgba(0,0,0,0.8)', padding: 10, borderRadius: 5,
        borderWidth: 1, borderColor: '#2ecc71'
    },
    backToMenuText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },

    // Configuración de la Grilla
    playersGrid: { flex: 1, flexDirection: 'row', flexWrap: 'wrap' },
    playerWrapper: { justifyContent: 'center', alignItems: 'center' },

    // Tamaños por jugador
    p2Size: { width: '100%', height: '50%' },
    p4Size: { width: '50%', height: '50%' },

    // Tamaños Modo Triangular
    p3Top: { width: '100%', height: '50%' }, // P1 ocupa toda la mitad superior
    p3Bottom: { width: '50%', height: '50%' }, // P2 y P3 se dividen la mitad inferior

    // Centro Absoluto para el Temporizador
    timerAbsoluteCenter: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: [
            { translateX: -35 }, // Ajuste para centrar el ancho (aprox mitad del ancho del timer)
            { translateY: -20 }  // Ajuste para centrar el alto (aprox mitad del alto del timer)
        ],
    },

    historyAccessBtn: { marginTop: 20, padding: 15 },
    historyAccessText: { color: '#2ecc71', fontWeight: 'bold', fontSize: 16 },

    winnerContainer: { flex: 1, backgroundColor: '#1a1a1a', alignItems: 'center', justifyContent: 'center' },
    trophy: { fontSize: 80, marginBottom: 20 },
    winnerText: { fontSize: 32, fontWeight: 'bold', color: '#2ecc71', textAlign: 'center' },
    playAgainBtn: { marginTop: 30, padding: 20, borderWidth: 2, borderColor: '#2ecc71', borderRadius: 10 },
    playAgainText: { color: '#2ecc71', fontSize: 18, fontWeight: 'bold' }
});