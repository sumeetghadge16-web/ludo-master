import { PIECE_STATE } from './constants.js';
import { CLASSIC_SAFE_INDICES, EXTENDED_SAFE_INDICES } from './boardLayouts.js';

/**
 * Checks if a track cell index is a safe square.
 */
export function isSafeCell(trackIndex, boardMode, settings = {}) {
  if (settings.safeSquaresEnabled === false) {
    return false;
  }
  const safeList = boardMode === 'extended' ? EXTENDED_SAFE_INDICES : CLASSIC_SAFE_INDICES;
  return safeList.includes(trackIndex);
}

/**
 * Checks if moving to `newTrackIndex` captures any opponent pieces.
 * Returns an array of captured piece objects (empty if no capture).
 */
export function checkForCaptures(pieces, movingPiece, newTrackIndex, boardMode, settings = {}) {
  if (newTrackIndex === null || newTrackIndex === undefined) {
    return [];
  }

  // Safe squares protect pieces from being captured
  if (isSafeCell(newTrackIndex, boardMode, settings)) {
    return [];
  }

  // Find pieces belonging to opponents on the exact same track cell
  const captured = [];
  Object.values(pieces).forEach(other => {
    if (
      other.id !== movingPiece.id &&
      other.playerId !== movingPiece.playerId &&
      other.state === PIECE_STATE.TRACK &&
      other.trackIndex === newTrackIndex
    ) {
      captured.push(other);
    }
  });

  return captured;
}
