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
    } else if (type === 'WINNER') {
      sound.playVictory();
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // fallback
      }
    }
  }, [state.lastActionInfo, sound]);

  // Handle automatic turn pass when no legal moves exist
  useEffect(() => {
    if (state.diceRolled && state.legalMoves.length === 0 && !state.winner) {
      autoPassTimerRef.current = setTimeout(() => {
        dispatch({ type: ACTION_TYPES.PASS_TURN });
      }, 1400);
    }

    return () => {
      if (autoPassTimerRef.current) {
        clearTimeout(autoPassTimerRef.current);
      }
    };
  }, [state.diceRolled, state.legalMoves.length, state.winner]);

  // Handle automatic piece move when a player has only ONE pawn outside the base
  useEffect(() => {
    if (state.diceRolled && !state.winner && !state.isRolling) {
      const currentPlayer = state.players[state.currentPlayerIndex];
      if (!currentPlayer) return;

      const playerPieces = Object.values(state.pieces).filter(
        p => p.playerId === currentPlayer.id
      );

      // Active pawns currently on the board (outside the base)
      const pawnsOutsideBase = playerPieces.filter(
        p => p.state === PIECE_STATE.TRACK || p.state === PIECE_STATE.HOME_LANE
      );

      // When a player has only ONE pawn outside the base, that pawn automatically moves according to the dice roll
      if (pawnsOutsideBase.length === 1) {
        const singlePawn = pawnsOutsideBase[0];
        if (state.legalMoves.includes(singlePawn.id)) {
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
  }, [state.diceRolled, state.legalMoves, state.winner, state.isRolling, state.pieces, state.players, state.currentPlayerIndex]);

  // User Actions
  const rollDice = useCallback(() => {
    if (state.isRolling || state.diceRolled || state.winner) return;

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
  }, [state.isRolling, state.diceRolled, state.winner]);

  const movePiece = useCallback((pieceId) => {
    if (!state.diceRolled || state.winner) return;
    if (autoMoveTimerRef.current) {
      clearTimeout(autoMoveTimerRef.current);
      autoMoveTimerRef.current = null;
    }
    dispatch({
      type: ACTION_TYPES.MOVE_PIECE,
      payload: { pieceId }
    });
  }, [state.diceRolled, state.winner]);

  const passTurn = useCallback(() => {
    if (!state.diceRolled || state.winner) return;
    if (autoPassTimerRef.current) {
      clearTimeout(autoPassTimerRef.current);
      autoPassTimerRef.current = null;
    }
    if (autoMoveTimerRef.current) {
      clearTimeout(autoMoveTimerRef.current);
      autoMoveTimerRef.current = null;
    }
    dispatch({ type: ACTION_TYPES.PASS_TURN });
  }, [state.diceRolled, state.winner]);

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
