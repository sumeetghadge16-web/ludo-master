import { describe, it, expect } from 'vitest';
import { getNextPlayerIndex, shouldGrantExtraTurn } from '../src/game/turnManager.js';
import { gameReducer, ACTION_TYPES, createInitialState } from '../src/game/gameReducer.js';

describe('Turn Management', () => {
  it('rotates turns clockwise sequentially across all players', () => {
    // 4 players
    expect(getNextPlayerIndex(0, 4)).toBe(1);
    expect(getNextPlayerIndex(1, 4)).toBe(2);
    expect(getNextPlayerIndex(2, 4)).toBe(3);
    expect(getNextPlayerIndex(3, 4)).toBe(0);

    // 6 players
    expect(getNextPlayerIndex(5, 6)).toBe(0);
  });

  it('grants extra turn on rolling 6 when rule is enabled', () => {
    expect(shouldGrantExtraTurn({ rolledSix: true, settings: { extraTurnOnSix: true } })).toBe(true);
    expect(shouldGrantExtraTurn({ rolledSix: false, settings: { extraTurnOnSix: true } })).toBe(false);
  });

  it('grants extra turn on capture when rule is enabled', () => {
    expect(shouldGrantExtraTurn({ hasCaptured: true, settings: { extraTurnOnCapture: true } })).toBe(true);
  });

  it('grants extra turn on finishing a piece', () => {
    expect(shouldGrantExtraTurn({ hasFinished: true, settings: {} })).toBe(true);
  });

  it('forfeits turn on 3 consecutive sixes when penalty rule is active', () => {
    let state = createInitialState(4);
    // 1st six
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 6 } });
    expect(state.consecutiveSixes).toBe(1);
    expect(state.currentPlayerIndex).toBe(0);

    // 2nd six
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 6 } });
    expect(state.consecutiveSixes).toBe(2);
    expect(state.currentPlayerIndex).toBe(0);

    // 3rd six -> Penalty triggered!
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 6 } });
    expect(state.consecutiveSixes).toBe(0);
    expect(state.currentPlayerIndex).toBe(1); // Turn passed to Player 2
  });

  it('passes turn when player has no legal moves and triggers PASS_TURN', () => {
    let state = createInitialState(4);
    // Player 1 rolls a 3. Since all pieces are in base, legalMoves is empty
    state = gameReducer(state, { type: ACTION_TYPES.ROLL_DICE_SUCCESS, payload: { value: 3 } });
    expect(state.legalMoves.length).toBe(0);

    // Pass turn
    state = gameReducer(state, { type: ACTION_TYPES.PASS_TURN });
    expect(state.currentPlayerIndex).toBe(1);
    expect(state.diceRolled).toBe(false);
  });
});
