/**
 * Manages player turns, rotation, and bonus rolls.
 */
export function getNextPlayerIndex(currentIndex, playerCount) {
  return (currentIndex + 1) % playerCount;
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
