import { DEFAULT_RULES, DEFAULT_PLAYER_SETUPS, PIECE_STATE } from './constants.js';
import { initializePieces, getColorConfigForPlayer, calculatePlayerStats } from './gameUtils.js';
import { getLegalMovesForPlayer, calculateMoveResult } from './movement.js';
import { checkForCaptures } from './captures.js';
import { getNextActivePlayerIndex, shouldGrantExtraTurn } from './turnManager.js';
import { buildExtendedBoardData } from './boardLayouts.js';

export const ACTION_TYPES = {
  START_NEW_GAME: 'START_NEW_GAME',
  ROLL_DICE_START: 'ROLL_DICE_START',
  ROLL_DICE_SUCCESS: 'ROLL_DICE_SUCCESS',
  MOVE_PIECE: 'MOVE_PIECE',
  PASS_TURN: 'PASS_TURN',
  SET_MANUAL_SCORE: 'SET_MANUAL_SCORE',
  RESET_PLAYER_SCORE: 'RESET_PLAYER_SCORE',
  RESET_ALL_SCORES: 'RESET_ALL_SCORES',
  UNDO_MOVE: 'UNDO_MOVE',
  UPDATE_SETTINGS: 'UPDATE_SETTINGS',
  DEBUG_SET_DICE: 'DEBUG_SET_DICE'
};

export function createInitialState(playerCount = 4, customPlayers = null, customSettings = {}) {
  const players = customPlayers || DEFAULT_PLAYER_SETUPS[playerCount];
  const boardMode = players.length > 4 ? 'extended' : 'classic';
  const pieces = initializePieces(players);
  const settings = { ...DEFAULT_RULES, ...customSettings };

  const scores = {};
  players.forEach(p => {
    scores[p.id] = 0;
  });

  return {
    players,
    boardMode,
    currentPlayerIndex: 0,
    diceValue: null,
    diceRolled: false,
    isRolling: false,
    consecutiveSixes: 0,
    pieces,
    legalMoves: [],
    gameStatus: 'playing', // 'playing' | 'completed'
    winner: null,
    rankings: [],
    gameHistory: [
      {
        id: 'init-0',
        timestamp: Date.now(),
        type: 'SYSTEM',
        text: `Game started with ${players.length} players (${boardMode.toUpperCase()} mode).`
      }
    ],
    undoStack: [],
    settings,
    scores,
    extendedBoardData: boardMode === 'extended' ? buildExtendedBoardData() : null,
    lastActionInfo: null
  };
}

export function gameReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.START_NEW_GAME: {
      const { playerCount, customPlayers, settings } = action.payload || {};
      const count = playerCount || state.players.length;
      return createInitialState(count, customPlayers, settings || state.settings);
    }

    case ACTION_TYPES.ROLL_DICE_START: {
      if (state.isRolling || state.diceRolled || state.winner) {
        return state;
      }
      return {
        ...state,
        isRolling: true
      };
    }

    case ACTION_TYPES.ROLL_DICE_SUCCESS: {
      const rolledValue = action.payload.value;
      const currentPlayer = state.players[state.currentPlayerIndex];
      const isSix = rolledValue === 6;
      const newConsecutiveSixes = isSix ? state.consecutiveSixes + 1 : 0;

      // Rule: Three consecutive sixes penalty
      if (state.settings.consecutiveSixPenalty && newConsecutiveSixes >= 3) {
        const nextPlayerIdx = getNextActivePlayerIndex(
          state.currentPlayerIndex,
          state.players,
          state.rankings
        );
        const historyItem = {
          id: `hist-${Date.now()}-${Math.random()}`,
          timestamp: Date.now(),
          type: 'PENALTY',
          playerId: currentPlayer.id,
          playerName: currentPlayer.name,
          playerColor: currentPlayer.color,
          text: `${currentPlayer.name} rolled 3 consecutive sixes! Turn forfeited.`
        };

        return {
          ...state,
          diceValue: rolledValue,
          diceRolled: false,
          isRolling: false,
          consecutiveSixes: 0,
          legalMoves: [],
          currentPlayerIndex: nextPlayerIdx,
          gameHistory: [historyItem, ...state.gameHistory].slice(0, 50),
          lastActionInfo: { type: 'PENALTY_THREE_SIXES', player: currentPlayer }
        };
      }

      const legalMoves = getLegalMovesForPlayer(
        state.pieces,
        currentPlayer.id,
        rolledValue,
        state.boardMode,
        state.settings
      );

      const rollHistoryItem = {
        id: `hist-${Date.now()}-${Math.random()}`,
        timestamp: Date.now(),
        type: 'ROLL',
        playerId: currentPlayer.id,
        playerName: currentPlayer.name,
        playerColor: currentPlayer.color,
        text: `${currentPlayer.name} rolled a ${rolledValue}.`
      };

      return {
        ...state,
        diceValue: rolledValue,
        diceRolled: true,
        isRolling: false,
        consecutiveSixes: newConsecutiveSixes,
        legalMoves,
        gameHistory: [rollHistoryItem, ...state.gameHistory].slice(0, 50),
        lastActionInfo: {
          type: 'ROLLED',
          value: rolledValue,
          player: currentPlayer,
          hasMoves: legalMoves.length > 0
        }
      };
    }

    case ACTION_TYPES.MOVE_PIECE: {
      const { pieceId } = action.payload;
      const piece = state.pieces[pieceId];
      const currentPlayer = state.players[state.currentPlayerIndex];

      if (!piece || piece.playerId !== currentPlayer.id || !state.legalMoves.includes(pieceId)) {
        return state;
      }

      // Save snapshot for Undo functionality before applying state changes
      const snapshot = {
        players: state.players,
        currentPlayerIndex: state.currentPlayerIndex,
        diceValue: state.diceValue,
        diceRolled: state.diceRolled,
        consecutiveSixes: state.consecutiveSixes,
        pieces: JSON.parse(JSON.stringify(state.pieces)),
        legalMoves: [...state.legalMoves],
        scores: { ...state.scores },
        rankings: JSON.parse(JSON.stringify(state.rankings || [])),
        gameHistory: [...state.gameHistory]
      };

      const colorConfig = getColorConfigForPlayer(
        piece.color,
        state.boardMode,
        state.extendedBoardData
      );

      const moveResult = calculateMoveResult(
        piece,
        state.diceValue,
        state.boardMode,
        colorConfig,
        state.settings
      );

      if (!moveResult) {
        return state;
      }

      const updatedPieces = {
        ...state.pieces,
        [pieceId]: {
          ...piece,
          ...moveResult
        }
      };

      let historyEntries = [];

      // Check captures
      let hasCaptured = false;
      let pointsEarned = 0;
      if (moveResult.state === PIECE_STATE.TRACK) {
        const capturedPieces = checkForCaptures(
          updatedPieces,
          piece,
          moveResult.trackIndex,
          state.boardMode,
          state.settings
        );

        if (capturedPieces.length > 0) {
          hasCaptured = true;
          pointsEarned = capturedPieces.length;
          capturedPieces.forEach(cap => {
            updatedPieces[cap.id] = {
              ...cap,
              state: PIECE_STATE.BASE,
              stepCount: -1,
              trackIndex: null,
              homeLaneIndex: null
            };

            const capPlayer = state.players.find(p => p.id === cap.playerId);
            historyEntries.push({
              id: `cap-${Date.now()}-${cap.id}`,
              timestamp: Date.now(),
              type: 'CAPTURE',
              playerId: currentPlayer.id,
              playerName: currentPlayer.name,
              playerColor: currentPlayer.color,
              text: `${currentPlayer.name} captured ${capPlayer ? capPlayer.name : 'opponent'}'s piece!`
            });
          });
        }
      }

      // Automatic kill scoring: award +1 point per captured opponent pawn to the capturing player
      const updatedScores = pointsEarned > 0
        ? {
            ...state.scores,
            [currentPlayer.id]: (state.scores[currentPlayer.id] || 0) + pointsEarned
          }
        : state.scores;

      // Check piece finish
      const hasFinished = moveResult.isFinished;
      if (hasFinished) {
        historyEntries.push({
          id: `fin-${Date.now()}-${piece.id}`,
          timestamp: Date.now(),
          type: 'FINISH',
          playerId: currentPlayer.id,
          playerName: currentPlayer.name,
          playerColor: currentPlayer.color,
          text: `${currentPlayer.name} moved a piece home!`
        });
      } else {
        historyEntries.push({
          id: `mov-${Date.now()}-${piece.id}`,
          timestamp: Date.now(),
          type: 'MOVE',
          playerId: currentPlayer.id,
          playerName: currentPlayer.name,
          playerColor: currentPlayer.color,
          text: `${currentPlayer.name} moved piece ${piece.index + 1}.`
        });
      }

      // Check player completion and update rankings
      const currentStats = calculatePlayerStats(updatedPieces, currentPlayer.id);
      const isPlayerNewlyFinished = currentStats.isComplete && !state.rankings.some(r => r.playerId === currentPlayer.id);

      let updatedRankings = state.rankings || [];
      if (isPlayerNewlyFinished) {
        const rank = updatedRankings.length + 1;
        const rankSuffix = rank === 1 ? '1st' : rank === 2 ? '2nd' : rank === 3 ? '3rd' : `${rank}th`;
        const rankingItem = {
          rank,
          rankLabel: `${rankSuffix} Place`,
          playerId: currentPlayer.id,
          playerName: currentPlayer.name,
          playerColor: currentPlayer.color,
          timestamp: Date.now()
        };
        updatedRankings = [...updatedRankings, rankingItem];

        historyEntries.push({
          id: `rank-${Date.now()}-${currentPlayer.id}`,
          timestamp: Date.now(),
          type: 'RANK',
          playerId: currentPlayer.id,
          playerName: currentPlayer.name,
          playerColor: currentPlayer.color,
          text: `🎉 ${currentPlayer.name} finished in ${rankSuffix} place!`
        });
      }

      // Check if all players have completed the game
      const isAllFinished = updatedRankings.length === state.players.length;
      if (isAllFinished) {
        const firstPlace = updatedRankings[0];
        const winHistoryItem = {
          id: `win-${Date.now()}`,
          timestamp: Date.now(),
          type: 'WIN',
          playerId: firstPlace.playerId,
          playerName: firstPlace.playerName,
          playerColor: firstPlace.playerColor,
          text: `🏆 All players have finished! Game Complete!`
        };

        return {
          ...state,
          pieces: updatedPieces,
          scores: updatedScores,
          rankings: updatedRankings,
          diceRolled: false,
          diceValue: null,
          legalMoves: [],
          gameStatus: 'completed',
          winner: firstPlace,
          gameHistory: [winHistoryItem, ...historyEntries, ...state.gameHistory].slice(0, 50),
          undoStack: [snapshot, ...state.undoStack].slice(0, 20),
          lastActionInfo: { type: 'COMPLETED', rankings: updatedRankings, winner: firstPlace }
        };
      }

      // If this player just finished all their pawns, they must NOT receive another turn.
      // Automatically rotate turn to the next active player.
      if (isPlayerNewlyFinished) {
        const nextPlayerIndex = getNextActivePlayerIndex(
          state.currentPlayerIndex,
          state.players,
          updatedRankings
        );

        return {
          ...state,
          pieces: updatedPieces,
          scores: updatedScores,
          rankings: updatedRankings,
          currentPlayerIndex: nextPlayerIndex,
          diceValue: null,
          diceRolled: false,
          consecutiveSixes: 0,
          legalMoves: [],
          gameHistory: [...historyEntries, ...state.gameHistory].slice(0, 50),
          undoStack: [snapshot, ...state.undoStack].slice(0, 20),
          lastActionInfo: {
            type: 'PLAYER_FINISHED',
            player: currentPlayer,
            rank: updatedRankings[updatedRankings.length - 1].rank
          }
        };
      }

      // Determine next turn for active players
      const rolledSix = state.diceValue === 6;
      const grantsBonus = shouldGrantExtraTurn({
        rolledSix,
        hasCaptured,
        hasFinished,
        consecutiveSixes: state.consecutiveSixes,
        settings: state.settings
      });

      let nextPlayerIndex = state.currentPlayerIndex;
      let nextConsecutiveSixes = state.consecutiveSixes;

      if (!grantsBonus) {
        nextPlayerIndex = getNextActivePlayerIndex(
          state.currentPlayerIndex,
          state.players,
          updatedRankings
        );
        nextConsecutiveSixes = 0;
      }

      return {
        ...state,
        pieces: updatedPieces,
        scores: updatedScores,
        rankings: updatedRankings,
        currentPlayerIndex: nextPlayerIndex,
        diceValue: grantsBonus ? state.diceValue : null,
        diceRolled: false,
        consecutiveSixes: nextConsecutiveSixes,
        legalMoves: [],
        gameHistory: [...historyEntries, ...state.gameHistory].slice(0, 50),
        undoStack: [snapshot, ...state.undoStack].slice(0, 20),
        lastActionInfo: {
          type: 'MOVED',
          player: currentPlayer,
          grantsBonus,
          hasCaptured,
          hasFinished
        }
      };
    }

    case ACTION_TYPES.PASS_TURN: {
      const nextPlayerIdx = getNextActivePlayerIndex(
        state.currentPlayerIndex,
        state.players,
        state.rankings
      );
      const currentPlayer = state.players[state.currentPlayerIndex];
      const historyItem = {
        id: `pass-${Date.now()}`,
        timestamp: Date.now(),
        type: 'PASS',
        playerId: currentPlayer.id,
        playerName: currentPlayer.name,
        playerColor: currentPlayer.color,
        text: `${currentPlayer.name} had no legal moves. Turn passed.`
      };

      return {
        ...state,
        currentPlayerIndex: nextPlayerIdx,
        diceValue: null,
        diceRolled: false,
        consecutiveSixes: 0,
        legalMoves: [],
        gameHistory: [historyItem, ...state.gameHistory].slice(0, 50),
        lastActionInfo: { type: 'PASS_TURN', player: currentPlayer }
      };
    }

    case ACTION_TYPES.SET_MANUAL_SCORE: {
      const { playerId, delta } = action.payload;
      const currentScore = state.scores[playerId] || 0;
      const newScore = Math.max(0, currentScore + delta);
      return {
        ...state,
        scores: {
          ...state.scores,
          [playerId]: newScore
        }
      };
    }

    case ACTION_TYPES.RESET_PLAYER_SCORE: {
      const { playerId } = action.payload;
      return {
        ...state,
        scores: {
          ...state.scores,
          [playerId]: 0
        }
      };
    }

    case ACTION_TYPES.RESET_ALL_SCORES: {
      const resetScores = {};
      state.players.forEach(p => {
        resetScores[p.id] = 0;
      });
      return {
        ...state,
        scores: resetScores
      };
    }

    case ACTION_TYPES.UNDO_MOVE: {
      if (state.undoStack.length === 0) {
        return state;
      }
      const [previousState, ...remainingStack] = state.undoStack;
      return {
        ...state,
        ...previousState,
        undoStack: remainingStack,
        gameStatus: 'playing',
        winner: null,
        lastActionInfo: { type: 'UNDO' }
      };
    }

    case ACTION_TYPES.UPDATE_SETTINGS: {
      return {
        ...state,
        settings: {
          ...state.settings,
          ...action.payload
        }
      };
    }

    case ACTION_TYPES.DEBUG_SET_DICE: {
      // Allows developers / QA to simulate any dice value (1-6)
      const val = action.payload.value;
      const currentPlayer = state.players[state.currentPlayerIndex];
      const legalMoves = getLegalMovesForPlayer(
        state.pieces,
        currentPlayer.id,
        val,
        state.boardMode,
        state.settings
      );
      return {
        ...state,
        diceValue: val,
        diceRolled: true,
        isRolling: false,
        legalMoves
      };
    }

    default:
      return state;
  }
}
