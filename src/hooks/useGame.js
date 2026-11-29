import { useReducer, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  gameReducer,
  createInitialState,
  ACTION_TYPES
} from '../game/gameReducer.js';
import { PIECE_STATE } from '../game/constants.js';
import { useSound } from './useSound.js';

export function useGame(initialPlayerCount = 4) {
  const [state, dispatch] = useReducer(gameReducer, initialPlayerCount, createInitialState);
  const sound = useSound(state.settings.soundEnabled);
  const autoPassTimerRef = useRef(null);
  const autoMoveTimerRef = useRef(null);

  // Trigger audio & visual effects based on state.lastActionInfo
  useEffect(() => {
    if (!state.lastActionInfo) return;

    const { type, hasCaptured, hasFinished } = state.lastActionInfo;

    if (type === 'ROLLED') {
      sound.playRoll();
    } else if (type === 'MOVED') {
      if (hasCaptured) {
        sound.playCapture();
      } else if (hasFinished) {
        sound.playFinish();
      } else {
        sound.playMove();
      }
    } else if (type === 'PLAYER_FINISHED') {
      sound.playFinish();
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch {
        // fallback
      }
    } else if (type === 'COMPLETED' || type === 'WINNER') {
      sound.playVictory();
      try {
        confetti({
          particleCount: 140,
          spread: 80,
          origin: { y: 0.5 }
        });
      } catch {
        // fallback
      }
    }
  }, [state.lastActionInfo, sound]);

  const isGameComplete = state.gameStatus === 'completed' || (state.rankings && state.rankings.length === state.players.length);

  // Handle automatic turn pass when no legal moves exist
  useEffect(() => {
    if (state.diceRolled && state.legalMoves.length === 0 && !isGameComplete) {
      autoPassTimerRef.current = setTimeout(() => {
        dispatch({ type: ACTION_TYPES.PASS_TURN });
      }, 1400);
    }

    return () => {
      if (autoPassTimerRef.current) {
        clearTimeout(autoPassTimerRef.current);
      }
    };
  }, [state.diceRolled, state.legalMoves.length, isGameComplete]);

  // Handle automatic piece move when a player has only ONE pawn outside the base
  useEffect(() => {
    if (state.diceRolled && !isGameComplete && !state.isRolling) {
      const currentPlayer = state.players[state.currentPlayerIndex];
      if (!currentPlayer) return;

      const playerPieces = Object.values(state.pieces).filter(
        p => p.playerId === currentPlayer.id
      );

      // Active pawns currently on the board (outside the base)
      const pawnsOutsideBase = playerPieces.filter(
        p => p.state === PIECE_STATE.TRACK || p.state === PIECE_STATE.HOME_LANE
      );

      const pawnsInBase = playerPieces.filter(
        p => p.state === PIECE_STATE.BASE
      );

      // When a player has only ONE pawn outside the base:
      // When dice roll is NOT 6: automatically move that pawn.
      // When dice roll IS 6 and pawns exist in base: do NOT move automatically.
      // Instead, allow the player to choose: 1. Move existing pawn by 6, or 2. Bring pawn from base.
      if (pawnsOutsideBase.length === 1) {
        const singlePawn = pawnsOutsideBase[0];
        const isRollSixWithBasePawns = state.diceValue === 6 && pawnsInBase.length > 0;

        if (!isRollSixWithBasePawns && state.legalMoves.includes(singlePawn.id)) {
          autoMoveTimerRef.current = setTimeout(() => {
            dispatch({
              type: ACTION_TYPES.MOVE_PIECE,
              payload: { pieceId: singlePawn.id }
            });
          }, 500);
        }
      }
    }

    return () => {
      if (autoMoveTimerRef.current) {
        clearTimeout(autoMoveTimerRef.current);
      }
    };
  }, [state.diceRolled, state.diceValue, state.legalMoves, isGameComplete, state.isRolling, state.pieces, state.players, state.currentPlayerIndex]);

  // User Actions
  const rollDice = useCallback(() => {
    if (state.isRolling || state.diceRolled || isGameComplete) return;

    if (autoPassTimerRef.current) {
      clearTimeout(autoPassTimerRef.current);
      autoPassTimerRef.current = null;
    }
    if (autoMoveTimerRef.current) {
      clearTimeout(autoMoveTimerRef.current);
      autoMoveTimerRef.current = null;
    }

    dispatch({ type: ACTION_TYPES.ROLL_DICE_START });

    // Animate rolling for 500ms
    setTimeout(() => {
      const randomValue = Math.floor(Math.random() * 6) + 1;
      dispatch({
        type: ACTION_TYPES.ROLL_DICE_SUCCESS,
        payload: { value: randomValue }
      });
    }, 550);
  }, [state.isRolling, state.diceRolled, isGameComplete]);

  const movePiece = useCallback((pieceId) => {
    if (!state.diceRolled || isGameComplete) return;
    if (autoMoveTimerRef.current) {
      clearTimeout(autoMoveTimerRef.current);
      autoMoveTimerRef.current = null;
    }
    dispatch({
      type: ACTION_TYPES.MOVE_PIECE,
      payload: { pieceId }
    });
  }, [state.diceRolled, isGameComplete]);

  const passTurn = useCallback(() => {
    if (!state.diceRolled || isGameComplete) return;
    if (autoPassTimerRef.current) {
      clearTimeout(autoPassTimerRef.current);
      autoPassTimerRef.current = null;
    }
    if (autoMoveTimerRef.current) {
      clearTimeout(autoMoveTimerRef.current);
      autoMoveTimerRef.current = null;
    }
    dispatch({ type: ACTION_TYPES.PASS_TURN });
  }, [state.diceRolled, isGameComplete]);

  const startNewGame = useCallback((playerCount, customPlayers, settings) => {
    if (autoPassTimerRef.current) clearTimeout(autoPassTimerRef.current);
    if (autoMoveTimerRef.current) clearTimeout(autoMoveTimerRef.current);
    dispatch({
      type: ACTION_TYPES.START_NEW_GAME,
      payload: { playerCount, customPlayers, settings }
    });
  }, []);

  const adjustScore = useCallback((playerId, delta) => {
    dispatch({
      type: ACTION_TYPES.SET_MANUAL_SCORE,
      payload: { playerId, delta }
    });
  }, []);

  const resetPlayerScore = useCallback((playerId) => {
    dispatch({
      type: ACTION_TYPES.RESET_PLAYER_SCORE,
      payload: { playerId }
    });
  }, []);

  const resetAllScores = useCallback(() => {
    dispatch({ type: ACTION_TYPES.RESET_ALL_SCORES });
  }, []);

  const undoMove = useCallback(() => {
    dispatch({ type: ACTION_TYPES.UNDO_MOVE });
  }, []);

  const updateSettings = useCallback((newSettings) => {
    dispatch({
      type: ACTION_TYPES.UPDATE_SETTINGS,
      payload: newSettings
    });
  }, []);

  const debugSetDice = useCallback((value) => {
    dispatch({
      type: ACTION_TYPES.DEBUG_SET_DICE,
      payload: { value }
    });
  }, []);

  return {
    state,
    rollDice,
    movePiece,
    passTurn,
    startNewGame,
    adjustScore,
    resetPlayerScore,
    resetAllScores,
    undoMove,
    updateSettings,
    debugSetDice
  };
}
