/**
 * Manages player turns, rotation, active players, and bonus rolls.
 */
export function getNextPlayerIndex(currentIndex, playerCount) {
  return (currentIndex + 1) % playerCount;
}

/**
 * Calculates the next active (unfinished) player index.
 * Skips any players who have already completed the game.
 */
export function getNextActivePlayerIndex(currentIndex, players, rankings = []) {
  if (!players || players.length === 0) return 0;
  const finishedIds = new Set((rankings || []).map(r => r.playerId));
  const total = players.length;

  for (let i = 1; i <= total; i++) {
    const candidateIdx = (currentIndex + i) % total;
    const candidatePlayer = players[candidateIdx];
    if (candidatePlayer && !finishedIds.has(candidatePlayer.id)) {
      return candidateIdx;
    }
  }

  return currentIndex;
}

/**
 * Evaluates whether the current player earns a bonus roll after moving.
 */
export function shouldGrantExtraTurn({
  rolledSix,
  hasCaptured,
  hasFinished,
  consecutiveSixes = 0,
  settings = {}
}) {
  // If consecutive six penalty is active and hit 3 sixes, forfeit turn
  if (settings.consecutiveSixPenalty && consecutiveSixes >= 3) {
    return false;
  }

  if (rolledSix && settings.extraTurnOnSix !== false) {
    return true;
  }

  if (hasCaptured && settings.extraTurnOnCapture !== false) {
    return true;
  }

  if (hasFinished) {
    return true;
  }

  return false;
}
