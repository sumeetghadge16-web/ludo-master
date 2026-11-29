import { describe, it, expect } from 'vitest';
import {
  createInitialState,
  gameReducer,
  ACTION_TYPES
} from '../src/game/gameReducer.js';
import { PIECE_STATE } from '../src/game/constants.js';

describe('Complete Gameplay End-to-End Simulation', () => {
  it('supports all player configurations from 2 to 6', () => {
    // 2 Players
    const g2 = createInitialState(2);
    expect(g2.players.length).toBe(2);
    expect(g2.boardMode).toBe('classic');
    expect(Object.keys(g2.pieces).length).toBe(8); // 2 * 4

    // 3 Players
    const g3 = createInitialState(3);
    expect(g3.players.length).toBe(3);
    expect(g3.boardMode).toBe('classic');
    expect(Object.keys(g3.pieces).length).toBe(12); // 3 * 4

    // 4 Players
    const g4 = createInitialState(4);
    expect(g4.players.length).toBe(4);
    expect(g4.boardMode).toBe('classic');
    expect(Object.keys(g4.pieces).length).toBe(16); // 4 * 4

    // 5 Players -> switches to Extended Hexagonal board
    const g5 = createInitialState(5);
    expect(g5.players.length).toBe(5);
    expect(g5.boardMode).toBe('extended');
    expect(Object.keys(g5.pieces).length).toBe(20); // 5 * 4
    expect(g5.extendedBoardData).not.toBeNull();
    expect(g5.extendedBoardData.sectors.length).toBe(6);

    // 6 Players -> switches to Extended Hexagonal board
    const g6 = createInitialState(6);
    expect(g6.players.length).toBe(6);
    expect(g6.boardMode).toBe('extended');
    expect(Object.keys(g6.pieces).length).toBe(24); // 6 * 4
    expect(g6.extendedBoardData).not.toBeNull();
  });

  it('simulates complete dice roll -> exit base -> move sequence', () => {
    let state = createInitialState(4);
    expect(state.currentPlayerIndex).toBe(0); // Player 1 (Red)
    expect(state.diceRolled).toBe(false);

    // Roll a 6
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 6 } });
    expect(state.diceRolled).toBe(true);
    expect(state.diceValue).toBe(6);
    // All 4 red pieces can legally move out of base
    expect(state.legalMoves.length).toBe(4);

    // Player selects piece 0 to move out of base
    state = gameReducer(state, { type: ACTION_TYPES.MOVE_PIECE, payload: { pieceId: 'p1_0' } });
    expect(state.pieces['p1_0'].state).toBe(PIECE_STATE.TRACK);
    expect(state.pieces['p1_0'].stepCount).toBe(0);
    expect(state.pieces['p1_0'].trackIndex).toBe(0); // Red Start track index

    // Rolling 6 granted an extra turn! Still Player 1's turn
    expect(state.currentPlayerIndex).toBe(0);
    expect(state.diceRolled).toBe(false);

    // Roll a 4
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 4 } });
    expect(state.legalMoves).toEqual(['p1_0']); // Only piece p1_0 is on track; base pieces need 6

    // Move p1_0 by 4 spaces
    state = gameReducer(state, { type: ACTION_TYPES.MOVE_PIECE, payload: { pieceId: 'p1_0' } });
    expect(state.pieces['p1_0'].stepCount).toBe(4);
    expect(state.pieces['p1_0'].trackIndex).toBe(4);

    // Turn rotated to Player 2!
    expect(state.currentPlayerIndex).toBe(1);
    expect(state.diceRolled).toBe(false);
  });

  it('simulates opponent capture and bonus turn', () => {
    let state = createInitialState(4);
    // Position opponent (Player 2 / Green, p2_0) on track cell 10
    state.pieces['p2_0'].state = PIECE_STATE.TRACK;
    state.pieces['p2_0'].trackIndex = 10;
    state.pieces['p2_0'].stepCount = 5;

    // Position Player 1 (Red, p1_0) on track cell 6 (needs 4 to reach 10)
    state.pieces['p1_0'].state = PIECE_STATE.TRACK;
    state.pieces['p1_0'].trackIndex = 6;
    state.pieces['p1_0'].stepCount = 6;

    // Player 1 rolls 4
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 4 } });
    expect(state.legalMoves).toContain('p1_0');

    // Player 1 moves p1_0 to cell 10 (landing on p2_0)
    state = gameReducer(state, { type: ACTION_TYPES.MOVE_PIECE, payload: { pieceId: 'p1_0' } });

    // Opponent piece captured and returned to base!
    expect(state.pieces['p2_0'].state).toBe(PIECE_STATE.BASE);
    expect(state.pieces['p2_0'].stepCount).toBe(-1);

    // Player 1 piece safely on cell 10
    expect(state.pieces['p1_0'].trackIndex).toBe(10);

    // Capture awards bonus turn! Still Player 1
    expect(state.currentPlayerIndex).toBe(0);
  });

  it('simulates home lane progression, exact finish and winning sequence', () => {
    let state = createInitialState(2);
    // Set 3 pieces already finished for Player 1
    state.pieces['p1_0'].state = PIECE_STATE.FINISHED;
    state.pieces['p1_0'].stepCount = 56;
    state.pieces['p1_1'].state = PIECE_STATE.FINISHED;
    state.pieces['p1_1'].stepCount = 56;
    state.pieces['p1_2'].state = PIECE_STATE.FINISHED;
    state.pieces['p1_2'].stepCount = 56;

    // Set 4th piece at step 53 (in Home Lane, needs 3 to finish at 56)
    state.pieces['p1_3'].state = PIECE_STATE.HOME_LANE;
    state.pieces['p1_3'].stepCount = 53;
    state.pieces['p1_3'].homeLaneIndex = 2;

    // Roll 4 (overshoot) -> illegal, no moves
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 4 } });
    expect(state.legalMoves.length).toBe(0);

    // Turn passes
    state = gameReducer(state, { type: ACTION_TYPES.PASS_TURN });
    expect(state.currentPlayerIndex).toBe(1);

    // Cycle back to Player 1
    state = gameReducer(state, { type: ACTION_TYPES.PASS_TURN });
    expect(state.currentPlayerIndex).toBe(0);

    // Roll 3 (exact required)
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 3 } });
    expect(state.legalMoves).toEqual(['p1_3']);

    // Move piece 4 home
    state = gameReducer(state, { type: ACTION_TYPES.MOVE_PIECE, payload: { pieceId: 'p1_3' } });

    // Check 1st place awarded and game continues
    expect(state.rankings.length).toBe(1);
    expect(state.rankings[0].rank).toBe(1);
    expect(state.rankings[0].playerId).toBe('p1');
    expect(state.gameStatus).toBe('playing');
    expect(state.currentPlayerIndex).toBe(1); // Turn passed to Player 2
    expect(state.pieces['p1_3'].state).toBe(PIECE_STATE.FINISHED);
  });
});
