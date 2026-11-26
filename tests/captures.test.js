import { describe, it, expect } from 'vitest';
import { checkForCaptures, isSafeCell } from '../src/game/captures.js';
import { PIECE_STATE } from '../src/game/constants.js';

describe('Captures & Safe Squares', () => {
  it('correctly identifies safe squares in classic mode', () => {
    expect(isSafeCell(0, 'classic')).toBe(true);   // Red Start
    expect(isSafeCell(8, 'classic')).toBe(true);   // Safe Star
    expect(isSafeCell(13, 'classic')).toBe(true);  // Green Start
    expect(isSafeCell(1, 'classic')).toBe(false);  // Normal track cell
    expect(isSafeCell(5, 'classic')).toBe(false);  // Normal track cell
  });

  it('captures opponent piece on normal track cell', () => {
    const pieces = {
      p1_0: { id: 'p1_0', playerId: 'p1', color: 'red', state: PIECE_STATE.TRACK, trackIndex: 5 },
      p2_0: { id: 'p2_0', playerId: 'p2', color: 'yellow', state: PIECE_STATE.TRACK, trackIndex: 5 }
    };

    const movingPiece = { id: 'p1_0', playerId: 'p1' };
    const captures = checkForCaptures(pieces, movingPiece, 5, 'classic');

    expect(captures.length).toBe(1);
    expect(captures[0].id).toBe('p2_0');
  });

  it('does NOT capture opponent piece on a safe square', () => {
    const pieces = {
      p1_0: { id: 'p1_0', playerId: 'p1', color: 'red', state: PIECE_STATE.TRACK, trackIndex: 8 },
      p2_0: { id: 'p2_0', playerId: 'p2', color: 'yellow', state: PIECE_STATE.TRACK, trackIndex: 8 }
    };

    const movingPiece = { id: 'p1_0', playerId: 'p1' };
    const captures = checkForCaptures(pieces, movingPiece, 8, 'classic', { safeSquaresEnabled: true });

    expect(captures.length).toBe(0);
  });

  it('does not capture pieces belonging to the same player', () => {
    const pieces = {
      p1_0: { id: 'p1_0', playerId: 'p1', color: 'red', state: PIECE_STATE.TRACK, trackIndex: 5 },
      p1_1: { id: 'p1_1', playerId: 'p1', color: 'red', state: PIECE_STATE.TRACK, trackIndex: 5 }
    };

    const movingPiece = { id: 'p1_0', playerId: 'p1' };
    const captures = checkForCaptures(pieces, movingPiece, 5, 'classic');

    expect(captures.length).toBe(0);
  });
});
