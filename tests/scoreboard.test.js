import { describe, it, expect } from 'vitest';
import { gameReducer, ACTION_TYPES, createInitialState } from '../src/game/gameReducer.js';

describe('Scoreboard & Undo Functionality', () => {
  it('handles +1 manual score adjustments', () => {
    let state = createInitialState(4);
    expect(state.scores['p1']).toBe(0);

    state = gameReducer(state, {
      type: ACTION_TYPES.SET_MANUAL_SCORE,
      payload: { playerId: 'p1', delta: 1 }
    });
    expect(state.scores['p1']).toBe(1);

    state = gameReducer(state, {
      type: ACTION_TYPES.SET_MANUAL_SCORE,
      payload: { playerId: 'p1', delta: 1 }
    });
    expect(state.scores['p1']).toBe(2);
  });

  it('handles -1 manual score adjustments and enforces minimum 0', () => {
    let state = createInitialState(4);
    state = gameReducer(state, {
      type: ACTION_TYPES.SET_MANUAL_SCORE,
      payload: { playerId: 'p1', delta: 1 }
    });
    expect(state.scores['p1']).toBe(1);

    state = gameReducer(state, {
      type: ACTION_TYPES.SET_MANUAL_SCORE,
      payload: { playerId: 'p1', delta: -1 }
    });
    expect(state.scores['p1']).toBe(0);

    // Cannot go below 0
    state = gameReducer(state, {
      type: ACTION_TYPES.SET_MANUAL_SCORE,
      payload: { playerId: 'p1', delta: -1 }
    });
    expect(state.scores['p1']).toBe(0);
  });

  it('resets a single player score without affecting other players', () => {
    let state = createInitialState(2);
    state = gameReducer(state, {
      type: ACTION_TYPES.SET_MANUAL_SCORE,
      payload: { playerId: 'p1', delta: 5 }
    });
    state = gameReducer(state, {
      type: ACTION_TYPES.SET_MANUAL_SCORE,
      payload: { playerId: 'p2', delta: 3 }
    });

    state = gameReducer(state, {
      type: ACTION_TYPES.RESET_PLAYER_SCORE,
      payload: { playerId: 'p1' }
    });

    expect(state.scores['p1']).toBe(0);
    expect(state.scores['p2']).toBe(3);
  });

  it('resets all scores when RESET_ALL_SCORES is dispatched', () => {
    let state = createInitialState(2);
    state = gameReducer(state, {
      type: ACTION_TYPES.SET_MANUAL_SCORE,
      payload: { playerId: 'p1', delta: 5 }
    });
    state = gameReducer(state, {
      type: ACTION_TYPES.SET_MANUAL_SCORE,
      payload: { playerId: 'p2', delta: 3 }
    });

    state = gameReducer(state, { type: ACTION_TYPES.RESET_ALL_SCORES });
    expect(state.scores['p1']).toBe(0);
    expect(state.scores['p2']).toBe(0);
  });

  it('undo restores previous valid board and turn state', () => {
    let state = createInitialState(2);
    // Roll a 6 for Player 1
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 6 } });
    expect(state.legalMoves).toContain('p1_0');

    // Move piece p1_0 out of base
    state = gameReducer(state, { type: ACTION_TYPES.MOVE_PIECE, payload: { pieceId: 'p1_0' } });
    expect(state.pieces['p1_0'].stepCount).toBe(0);
    expect(state.undoStack.length).toBe(1);

    // Trigger UNDO
    state = gameReducer(state, { type: ACTION_TYPES.UNDO_MOVE });
    expect(state.pieces['p1_0'].stepCount).toBe(-1); // Back in base
    expect(state.undoStack.length).toBe(0);
  });
});
