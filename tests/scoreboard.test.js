import { describe, it, expect } from 'vitest';
import { gameReducer, ACTION_TYPES, createInitialState } from '../src/game/gameReducer.js';
import { PIECE_STATE } from '../src/game/constants.js';

describe('Scoreboard & Automatic Kill Scoring', () => {
  it('automatically awards +1 score to the capturing player when capturing an opponent pawn', () => {
    let state = createInitialState(2);
    expect(state.scores['p1']).toBe(0);
    expect(state.scores['p2']).toBe(0);

    // Place p1_0 at track cell 4 (stepCount 4) and p2_0 at track cell 5 (stepCount 5)
    state = {
      ...state,
      currentPlayerIndex: 0,
      diceRolled: true,
      diceValue: 1,
      legalMoves: ['p1_0'],
      pieces: {
        ...state.pieces,
        p1_0: {
          ...state.pieces['p1_0'],
          state: PIECE_STATE.TRACK,
          stepCount: 4,
          trackIndex: 4
        },
        p2_0: {
          ...state.pieces['p2_0'],
          state: PIECE_STATE.TRACK,
          stepCount: 5,
          trackIndex: 5
        }
      }
    };

    // Move p1_0 by 1 step onto track cell 5, capturing p2_0
    state = gameReducer(state, {
      type: ACTION_TYPES.MOVE_PIECE,
      payload: { pieceId: 'p1_0' }
    });

    // p1 should get +1 point, p2 should not get points
    expect(state.scores['p1']).toBe(1);
    expect(state.scores['p2']).toBe(0);
    // Opponent piece sent back to base
    expect(state.pieces['p2_0'].state).toBe(PIECE_STATE.BASE);
    expect(state.pieces['p2_0'].trackIndex).toBeNull();
  });

  it('awards +1 for each opponent piece when multiple pawns are captured in one move', () => {
    let state = createInitialState(3);
    expect(state.scores['p1']).toBe(0);

    // Two opponent pieces at track cell 5
    state = {
      ...state,
      currentPlayerIndex: 0,
      diceRolled: true,
      diceValue: 1,
      legalMoves: ['p1_0'],
      pieces: {
        ...state.pieces,
        p1_0: {
          ...state.pieces['p1_0'],
          state: PIECE_STATE.TRACK,
          stepCount: 4,
          trackIndex: 4
        },
        p2_0: {
          ...state.pieces['p2_0'],
          state: PIECE_STATE.TRACK,
          stepCount: 5,
          trackIndex: 5
        },
        p3_0: {
          ...state.pieces['p3_0'],
          state: PIECE_STATE.TRACK,
          stepCount: 5,
          trackIndex: 5
        }
      }
    };

    state = gameReducer(state, {
      type: ACTION_TYPES.MOVE_PIECE,
      payload: { pieceId: 'p1_0' }
    });

    // Single move captured 2 pawns -> +2 points
    expect(state.scores['p1']).toBe(2);
    expect(state.scores['p2']).toBe(0);
    expect(state.scores['p3']).toBe(0);
  });

  it('does NOT award points for moving without a capture', () => {
    let state = createInitialState(2);

    state = {
      ...state,
      currentPlayerIndex: 0,
      diceRolled: true,
      diceValue: 1,
      legalMoves: ['p1_0'],
      pieces: {
        ...state.pieces,
        p1_0: {
          ...state.pieces['p1_0'],
          state: PIECE_STATE.TRACK,
          stepCount: 2,
          trackIndex: 2
        }
      }
    };

    state = gameReducer(state, {
      type: ACTION_TYPES.MOVE_PIECE,
      payload: { pieceId: 'p1_0' }
    });

    expect(state.scores['p1']).toBe(0);
    expect(state.scores['p2']).toBe(0);
  });

  it('does NOT award points when landing on a safe square with an opponent piece', () => {
    let state = createInitialState(2);
    // Track index 8 is a classic safe square (Safe Star)
    state = {
      ...state,
      currentPlayerIndex: 0,
      diceRolled: true,
      diceValue: 1,
      legalMoves: ['p1_0'],
      pieces: {
        ...state.pieces,
        p1_0: {
          ...state.pieces['p1_0'],
          state: PIECE_STATE.TRACK,
          stepCount: 7,
          trackIndex: 7
        },
        p2_0: {
          ...state.pieces['p2_0'],
          state: PIECE_STATE.TRACK,
          stepCount: 8,
          trackIndex: 8
        }
      }
    };

    state = gameReducer(state, {
      type: ACTION_TYPES.MOVE_PIECE,
      payload: { pieceId: 'p1_0' }
    });

    // No capture on safe square, so no score change
    expect(state.scores['p1']).toBe(0);
    expect(state.scores['p2']).toBe(0);
    expect(state.pieces['p2_0'].state).toBe(PIECE_STATE.TRACK);
  });

  it('does NOT award points for moving into home lane or finishing a piece', () => {
    let state = createInitialState(2);
    // Step count 50 for Red moves into home lane index 0 at step 51
    state = {
      ...state,
      currentPlayerIndex: 0,
      diceRolled: true,
      diceValue: 1,
      legalMoves: ['p1_0'],
      pieces: {
        ...state.pieces,
        p1_0: {
          ...state.pieces['p1_0'],
          state: PIECE_STATE.TRACK,
          stepCount: 50,
          trackIndex: 50
        }
      }
    };

    state = gameReducer(state, {
      type: ACTION_TYPES.MOVE_PIECE,
      payload: { pieceId: 'p1_0' }
    });

    expect(state.scores['p1']).toBe(0);
    expect(state.pieces['p1_0'].state).toBe(PIECE_STATE.HOME_LANE);

    // Now test moving from home lane index 4 into finish (step 56)
    state = {
      ...state,
      currentPlayerIndex: 0,
      diceRolled: true,
      diceValue: 1,
      legalMoves: ['p1_0'],
      pieces: {
        ...state.pieces,
        p1_0: {
          ...state.pieces['p1_0'],
          state: PIECE_STATE.HOME_LANE,
          stepCount: 55,
          homeLaneIndex: 4
        }
      }
    };

    state = gameReducer(state, {
      type: ACTION_TYPES.MOVE_PIECE,
      payload: { pieceId: 'p1_0' }
    });

    expect(state.scores['p1']).toBe(0);
    expect(state.pieces['p1_0'].state).toBe(PIECE_STATE.FINISHED);
  });

  it('preserves scores across subsequent turns and rolls', () => {
    let state = createInitialState(2);
    // Give p1 1 capture point
    state = {
      ...state,
      scores: { ...state.scores, p1: 1 }
    };

    // p2 rolls and passes
    state = gameReducer(state, { type: ACTION_TYPES.PASS_TURN });
    expect(state.scores['p1']).toBe(1);

    // p1 rolls a 6
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 6 } });
    expect(state.scores['p1']).toBe(1);
  });

  it('retains reducer action support for manual score adjustment and resets', () => {
    let state = createInitialState(2);
    state = gameReducer(state, {
      type: ACTION_TYPES.SET_MANUAL_SCORE,
      payload: { playerId: 'p1', delta: 3 }
    });
    expect(state.scores['p1']).toBe(3);

    state = gameReducer(state, {
      type: ACTION_TYPES.RESET_PLAYER_SCORE,
      payload: { playerId: 'p1' }
    });
    expect(state.scores['p1']).toBe(0);
  });
});
