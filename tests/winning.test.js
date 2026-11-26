import { describe, it, expect } from 'vitest';
import { checkWinner, calculatePlayerStats } from '../src/game/gameUtils.js';
import { gameReducer, ACTION_TYPES, createInitialState } from '../src/game/gameReducer.js';
import { PIECE_STATE } from '../src/game/constants.js';

describe('Winning Conditions & Stats', () => {
  it('identifies winner when a player has all 4 pieces finished', () => {
    const players = [
      { id: 'p1', name: 'Alice', color: 'red' },
      { id: 'p2', name: 'Bob', color: 'yellow' }
    ];

    const pieces = {
      p1_0: { id: 'p1_0', playerId: 'p1', state: PIECE_STATE.FINISHED },
      p1_1: { id: 'p1_1', playerId: 'p1', state: PIECE_STATE.FINISHED },
      p1_2: { id: 'p1_2', playerId: 'p1', state: PIECE_STATE.FINISHED },
      p1_3: { id: 'p1_3', playerId: 'p1', state: PIECE_STATE.FINISHED },
      p2_0: { id: 'p2_0', playerId: 'p2', state: PIECE_STATE.TRACK, trackIndex: 5 },
      p2_1: { id: 'p2_1', playerId: 'p2', state: PIECE_STATE.BASE },
      p2_2: { id: 'p2_2', playerId: 'p2', state: PIECE_STATE.BASE },
      p2_3: { id: 'p2_3', playerId: 'p2', state: PIECE_STATE.BASE }
    };

    const stats = calculatePlayerStats(pieces, 'p1');
    expect(stats.finished).toBe(4);
    expect(stats.isComplete).toBe(true);

    const winner = checkWinner(pieces, players);
    expect(winner).not.toBeNull();
    expect(winner.id).toBe('p1');
    expect(winner.name).toBe('Alice');
  });

  it('stops gameplay and sets status to won when 4th piece finishes', () => {
    let state = createInitialState(2);
    // Put 3 pieces finished, and 1 piece at step 54 in home lane
    state.pieces['p1_0'].state = PIECE_STATE.FINISHED;
    state.pieces['p1_0'].stepCount = 56;
    state.pieces['p1_1'].state = PIECE_STATE.FINISHED;
    state.pieces['p1_1'].stepCount = 56;
    state.pieces['p1_2'].state = PIECE_STATE.FINISHED;
    state.pieces['p1_2'].stepCount = 56;

    state.pieces['p1_3'].state = PIECE_STATE.HOME_LANE;
    state.pieces['p1_3'].stepCount = 54;
    state.pieces['p1_3'].homeLaneIndex = 3;

    // Player 1 rolls 2 (exact needed for 56)
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 2 } });
    expect(state.legalMoves).toContain('p1_3');

    // Move piece p1_3 home
    state = gameReducer(state, { type: ACTION_TYPES.MOVE_PIECE, payload: { pieceId: 'p1_3' } });

    expect(state.gameStatus).toBe('won');
    expect(state.winner).not.toBeNull();
    expect(state.winner.id).toBe('p1');
    expect(state.pieces['p1_3'].state).toBe(PIECE_STATE.FINISHED);
  });
});
