import { describe, it, expect } from 'vitest';
import { checkWinner, calculatePlayerStats } from '../src/game/gameUtils.js';
import { gameReducer, ACTION_TYPES, createInitialState } from '../src/game/gameReducer.js';
import { PIECE_STATE } from '../src/game/constants.js';

describe('Player Ranking System & Game Completion', () => {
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

  it('awards 1st place when first player finishes and continues the game with remaining players', () => {
    let state = createInitialState(3);
    // Put 3 pieces finished, and 1 piece at step 54 in home lane for Player 1
    state.pieces['p1_0'].state = PIECE_STATE.FINISHED;
    state.pieces['p1_0'].stepCount = 56;
    state.pieces['p1_1'].state = PIECE_STATE.FINISHED;
    state.pieces['p1_1'].stepCount = 56;
    state.pieces['p1_2'].state = PIECE_STATE.FINISHED;
    state.pieces['p1_2'].stepCount = 56;

    state.pieces['p1_3'].state = PIECE_STATE.HOME_LANE;
    state.pieces['p1_3'].stepCount = 54;
    state.pieces['p1_3'].homeLaneIndex = 3;

    // Player 1 rolls 2 (exact needed to reach home 56)
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 2 } });
    expect(state.legalMoves).toContain('p1_3');

    // Move piece p1_3 home
    state = gameReducer(state, { type: ACTION_TYPES.MOVE_PIECE, payload: { pieceId: 'p1_3' } });

    // Player 1 should receive 1st place
    expect(state.rankings.length).toBe(1);
    expect(state.rankings[0].rank).toBe(1);
    expect(state.rankings[0].playerId).toBe('p1');

    // Game MUST NOT end when first player finishes
    expect(state.gameStatus).toBe('playing');

    // Turn must rotate to next active player (Player 2)
    expect(state.currentPlayerIndex).toBe(1);

    // Player 1 must NOT receive another turn
    // When Player 2 passes, turn should go to Player 3 (skipping Player 1)
    state = gameReducer(state, { type: ACTION_TYPES.PASS_TURN });
    expect(state.currentPlayerIndex).toBe(2);

    // When Player 3 passes, turn should cycle back to Player 2 (skipping Player 1)
    state = gameReducer(state, { type: ACTION_TYPES.PASS_TURN });
    expect(state.currentPlayerIndex).toBe(1);
  });

  it('awards 2nd, 3rd place sequentially and completes game when all players finish', () => {
    let state = createInitialState(2);
    // Set up Player 1 with 4th piece in home lane
    state.pieces['p1_0'].state = PIECE_STATE.FINISHED;
    state.pieces['p1_1'].state = PIECE_STATE.FINISHED;
    state.pieces['p1_2'].state = PIECE_STATE.FINISHED;
    state.pieces['p1_3'].state = PIECE_STATE.HOME_LANE;
    state.pieces['p1_3'].stepCount = 55;
    state.pieces['p1_3'].homeLaneIndex = 4;

    // Set up Player 2 with 4th piece in home lane
    state.pieces['p2_0'].state = PIECE_STATE.FINISHED;
    state.pieces['p2_1'].state = PIECE_STATE.FINISHED;
    state.pieces['p2_2'].state = PIECE_STATE.FINISHED;
    state.pieces['p2_3'].state = PIECE_STATE.HOME_LANE;
    state.pieces['p2_3'].stepCount = 55;
    state.pieces['p2_3'].homeLaneIndex = 4;

    // Player 1 rolls 1 and moves home
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 1 } });
    state = gameReducer(state, { type: ACTION_TYPES.MOVE_PIECE, payload: { pieceId: 'p1_3' } });

    expect(state.rankings.length).toBe(1);
    expect(state.rankings[0].rank).toBe(1);
    expect(state.rankings[0].playerId).toBe('p1');
    expect(state.gameStatus).toBe('playing');
    expect(state.currentPlayerIndex).toBe(1); // Player 2's turn

    // Player 2 rolls 1 and moves home
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 1 } });
    state = gameReducer(state, { type: ACTION_TYPES.MOVE_PIECE, payload: { pieceId: 'p2_3' } });

    // Player 2 gets 2nd place
    expect(state.rankings.length).toBe(2);
    expect(state.rankings[1].rank).toBe(2);
    expect(state.rankings[1].playerId).toBe('p2');

    // All players finished -> Game is complete!
    expect(state.gameStatus).toBe('completed');
    expect(state.winner).not.toBeNull();
    expect(state.winner.playerId).toBe('p1');
  });
});
