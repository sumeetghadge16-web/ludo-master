import { PIECE_STATE } from './constants.js';
import { CLASSIC_COLOR_CONFIG, buildExtendedBoardData } from './boardLayouts.js';

export function initializePieces(players) {
  const pieces = {};
  players.forEach(player => {
    for (let i = 0; i < 4; i++) {
      const pieceId = `${player.id}_${i}`;
      pieces[pieceId] = {
        id: pieceId,
        playerId: player.id,
        color: player.color,
        index: i,
        state: PIECE_STATE.BASE,
        stepCount: -1,
        trackIndex: null,
        homeLaneIndex: null,
        baseIndex: i
      };
    }
  });
  return pieces;
}

export function getColorConfigForPlayer(color, boardMode, extendedData = null) {
  if (boardMode === 'extended') {
    const ext = extendedData || buildExtendedBoardData();
    return ext.colorConfigs[color];
  }
  return CLASSIC_COLOR_CONFIG[color];
}

export function calculatePlayerStats(pieces, playerId) {
  const playerPieces = Object.values(pieces).filter(p => p.playerId === playerId);
  const inBase = playerPieces.filter(p => p.state === PIECE_STATE.BASE).length;
  const onBoard = playerPieces.filter(p => p.state === PIECE_STATE.TRACK || p.state === PIECE_STATE.HOME_LANE).length;
  const finished = playerPieces.filter(p => p.state === PIECE_STATE.FINISHED).length;

  return {
    inBase,
    onBoard,
    finished,
    total: playerPieces.length,
    isComplete: finished === 4
  };
}

export function checkWinner(pieces, players) {
  for (const player of players) {
    const stats = calculatePlayerStats(pieces, player.id);
    if (stats.isComplete) {
      return player;
    }
  }
  return null;
}
