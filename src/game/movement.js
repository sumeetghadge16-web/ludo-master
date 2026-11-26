import { PIECE_STATE } from './constants.js';

export const CLASSIC_FINISH_STEP = 56;
export const EXTENDED_FINISH_STEP = 77;

export function getMaxFinishStep(boardMode) {
  return boardMode === 'extended' ? EXTENDED_FINISH_STEP : CLASSIC_FINISH_STEP;
}

export function getTotalTrackLength(boardMode) {
  return boardMode === 'extended' ? 72 : 52;
}

/**
 * Checks whether a single piece can legally move given the rolled dice value.
 */
export function canPieceMove(piece, diceValue, boardMode, settings = {}) {
  if (!piece || !diceValue || piece.state === PIECE_STATE.FINISHED) {
    return false;
  }

  // From BASE, requires rolling a 6
  if (piece.state === PIECE_STATE.BASE) {
    return diceValue === 6;
  }

  // From TRACK or HOME_LANE
  const maxStep = getMaxFinishStep(boardMode);
  const targetStep = piece.stepCount + diceValue;

  if (settings.exactFinish !== false) {
    return targetStep <= maxStep;
  } else {
    // If exact finish is disabled, reaching or exceeding finishes the piece
    return true;
  }
}

/**
 * Returns an array of piece IDs that have valid legal moves for the rolled dice.
 */
export function getLegalMovesForPlayer(pieces, playerId, diceValue, boardMode, settings = {}) {
  const playerPieces = Object.values(pieces).filter(p => p.playerId === playerId);
  return playerPieces
    .filter(piece => canPieceMove(piece, diceValue, boardMode, settings))
    .map(p => p.id);
}

/**
 * Calculates the new state and position for a piece after moving by diceValue.
 */
export function calculateMoveResult(piece, diceValue, boardMode, colorConfig, settings = {}) {
  const maxStep = getMaxFinishStep(boardMode);
  const totalTrack = getTotalTrackLength(boardMode);

  // Exiting base
  if (piece.state === PIECE_STATE.BASE) {
    return {
      state: PIECE_STATE.TRACK,
      stepCount: 0,
      trackIndex: colorConfig.startIndex,
      homeLaneIndex: null,
      isFinished: false
    };
  }

  let nextStep = piece.stepCount + diceValue;

  // Exact finish check
  if (nextStep >= maxStep) {
    if (settings.exactFinish !== false && nextStep > maxStep) {
      // Cannot move (overshoot)
      return null;
    }
    // Finished!
    return {
      state: PIECE_STATE.FINISHED,
      stepCount: maxStep,
      trackIndex: null,
      homeLaneIndex: null,
      isFinished: true
    };
  }

  const trackLimit = boardMode === 'extended' ? 71 : 50;

  if (nextStep <= trackLimit) {
    // Still on main track
    const newTrackIndex = (colorConfig.startIndex + nextStep) % totalTrack;
    return {
      state: PIECE_STATE.TRACK,
      stepCount: nextStep,
      trackIndex: newTrackIndex,
      homeLaneIndex: null,
      isFinished: false
    };
  } else {
    // In Home Lane
    const homeLaneIdx = nextStep - (trackLimit + 1);
    return {
      state: PIECE_STATE.HOME_LANE,
      stepCount: nextStep,
      trackIndex: null,
      homeLaneIndex: homeLaneIdx,
      isFinished: false
    };
  }
}
