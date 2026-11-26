import { describe, it, expect } from 'vitest';
import {
  canPieceMove,
  calculateMoveResult,
  getLegalMovesForPlayer,
  CLASSIC_FINISH_STEP
} from '../src/game/movement.js';
import { PIECE_STATE } from '../src/game/constants.js';
import { CLASSIC_COLOR_CONFIG } from '../src/game/boardLayouts.js';

describe('Piece Movement Engine', () => {
  const redConfig = CLASSIC_COLOR_CONFIG.red;

  it('piece in BASE cannot move with rolls 1 through 5', () => {
    const piece = { id: 'p1_0', playerId: 'p1', color: 'red', state: PIECE_STATE.BASE, stepCount: -1 };
    for (let roll = 1; roll <= 5; roll++) {
      expect(canPieceMove(piece, roll, 'classic')).toBe(false);
    }
  });

  it('piece in BASE can leave base with a roll of 6', () => {
    const piece = { id: 'p1_0', playerId: 'p1', color: 'red', state: PIECE_STATE.BASE, stepCount: -1 };
    expect(canPieceMove(piece, 6, 'classic')).toBe(true);

    const result = calculateMoveResult(piece, 6, 'classic', redConfig);
    expect(result.state).toBe(PIECE_STATE.TRACK);
    expect(result.stepCount).toBe(0);
    expect(result.trackIndex).toBe(redConfig.startIndex);
  });

  it('piece on TRACK advances correct number of spaces', () => {
    const piece = {
      id: 'p1_0',
      playerId: 'p1',
      color: 'red',
      state: PIECE_STATE.TRACK,
      stepCount: 10,
      trackIndex: 10
    };
    const result = calculateMoveResult(piece, 4, 'classic', redConfig);
    expect(result.state).toBe(PIECE_STATE.TRACK);
    expect(result.stepCount).toBe(14);
    expect(result.trackIndex).toBe(14);
  });

  it('piece enters HOME_LANE after completing the outer track', () => {
    const piece = {
      id: 'p1_0',
      playerId: 'p1',
      color: 'red',
      state: PIECE_STATE.TRACK,
      stepCount: 49,
      trackIndex: 49
    };
    // Step 49 + 3 = 52. Track limit is 50. 52 - 51 = home lane index 1
    const result = calculateMoveResult(piece, 3, 'classic', redConfig);
    expect(result.state).toBe(PIECE_STATE.HOME_LANE);
    expect(result.stepCount).toBe(52);
    expect(result.homeLaneIndex).toBe(1);
    expect(result.trackIndex).toBeNull();
  });

  it('piece finishes with exact roll to reach center finish (step 56)', () => {
    const piece = {
      id: 'p1_0',
      playerId: 'p1',
      color: 'red',
      state: PIECE_STATE.HOME_LANE,
      stepCount: 54, // needs 2 to reach 56
      homeLaneIndex: 3
    };
    expect(canPieceMove(piece, 2, 'classic', { exactFinish: true })).toBe(true);

    const result = calculateMoveResult(piece, 2, 'classic', redConfig, { exactFinish: true });
    expect(result.state).toBe(PIECE_STATE.FINISHED);
    expect(result.isFinished).toBe(true);
    expect(result.stepCount).toBe(CLASSIC_FINISH_STEP);
  });

  it('piece cannot overshoot the finish if exactFinish is enabled', () => {
    const piece = {
      id: 'p1_0',
      playerId: 'p1',
      color: 'red',
      state: PIECE_STATE.HOME_LANE,
      stepCount: 54, // needs 2 to reach 56
      homeLaneIndex: 3
    };
    expect(canPieceMove(piece, 3, 'classic', { exactFinish: true })).toBe(false);
    expect(canPieceMove(piece, 4, 'classic', { exactFinish: true })).toBe(false);
  });

  it('calculates legal moves for a player based on dice roll', () => {
    const pieces = {
      p1_0: { id: 'p1_0', playerId: 'p1', color: 'red', state: PIECE_STATE.BASE, stepCount: -1 },
      p1_1: { id: 'p1_1', playerId: 'p1', color: 'red', state: PIECE_STATE.TRACK, stepCount: 10 },
      p2_0: { id: 'p2_0', playerId: 'p2', color: 'yellow', state: PIECE_STATE.TRACK, stepCount: 10 }
    };
    // On roll 4, only the track piece can move
    const legalOn4 = getLegalMovesForPlayer(pieces, 'p1', 4, 'classic');
    expect(legalOn4).toEqual(['p1_1']);

    // On roll 6, both base piece and track piece can move
    const legalOn6 = getLegalMovesForPlayer(pieces, 'p1', 6, 'classic');
    expect(legalOn6).toContain('p1_0');
    expect(legalOn6).toContain('p1_1');
    expect(legalOn6.length).toBe(2);
  });
});
