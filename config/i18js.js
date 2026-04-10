import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "start_battle": "START",
      "settings": "SETTINGS",
      "sound": "Combat Sound",
      "vibration": "Haptic Vibration",
      "mission_logs": "MISSION LOGS",
      "winner": "has won!",
      "reset_terminal": "Reset Terminal",
      "attack": "ATTACK",
      "heal": "HEAL",
      "new_game": "New Game",
      "battle_paused": "BATTLE PAUSED",
      "op_time": "OP TIME",
      "no_data": "No data in the black box...",
      "close": "CLOSE",
      "clear": "CLEAR",
      "back_to_menu" : "MENU",
      "no_energy_logs": "No energy logs detected...",
      "attack_log": "attacked for",
      "heal_log": "curado",
      "game_mode": "game mode"
    }
  },
  es: {
    translation: {
      "start_battle": "INICIAR",
      "settings": "AJUSTES",
      "sound": "Sonido de Combate",
      "vibration": "Vibración Háptica",
      "mission_logs": "REGISTROS DE MISIÓN",
      "winner": "¡ha ganado!",
      "reset_terminal": "Reiniciar Terminal",
      "attack": "ATACAR",
      "heal": "CURAR",
      "new_game": "Nueva Partida",
      "battle_paused": "BATALLA EN PAUSA",
      "op_time": "TIEMPO DE OPERACIÓN",
      "no_data": "No hay datos en la caja negra...",
      "close": "CERRAR",
      "clear": "BORRAR",
      "back_to_menu" : "MENÚ",
      "no_energy_logs": "No hay registros de energía...",
      "attack_log": "atacó por",
      "heal_log": "se curó",
      "game_mode": "modo de juego"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "es", // Idioma por defecto
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;