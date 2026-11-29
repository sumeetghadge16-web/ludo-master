import React from 'react';
import { Dices, Sparkles } from 'lucide-react';
import { PLAYER_COLORS, PIECE_STATE } from '../game/constants.js';

export function Dice({
  diceValue,
  diceRolled,
  isRolling,
  currentPlayer,
  legalMoves = [],
  pieces = {},
  onRoll,
  isWon
}) {
  const colorDef = PLAYER_COLORS[currentPlayer.color] || {
    hex: '#EF4444',
    borderHex: '#DC2626',
    name: 'Red'
  };

  // 3x3 pip coordinates for 1-6 standard dice faces with traditional black pips
  const renderPips = (value) => {
    const val = value || 1; // Default to face 1 before first roll

    const pipMap = {
      1: [[2, 2]],
      2: [[1, 1], [3, 3]],
      3: [[1, 1], [2, 2], [3, 3]],
      4: [[1, 1], [1, 3], [3, 1], [3, 3]],
      5: [[1, 1], [1, 3], [2, 2], [3, 1], [3, 3]],
      6: [
        [1, 1], [2, 1], [3, 1],
        [1, 3], [2, 3], [3, 3]
      ]
    };

    const pips = pipMap[val] || [];

    return pips.map(([row, col], idx) => (
      <div
        key={idx}
        className="dice-pip-dot"
        style={{
          gridRow: row,
          gridColumn: col
        }}
      />
    ));
  };

  const canRoll = !isRolling && !diceRolled && !isWon;
  const playerPieces = Object.values(pieces).filter(
    p => p.playerId === currentPlayer.id
  );
  const pawnsOutsideBase = playerPieces.filter(
    p => p.state === PIECE_STATE.TRACK || p.state === PIECE_STATE.HOME_LANE
  );
  const pawnsInBase = playerPieces.filter(
    p => p.state === PIECE_STATE.BASE
  );
  const isRollSixWithBaseChoice =
    pawnsOutsideBase.length === 1 &&
    diceValue === 6 &&
    pawnsInBase.length > 0;

  const isAutoMoving =
    pawnsOutsideBase.length === 1 &&
    !isRollSixWithBaseChoice &&
    legalMoves.includes(pawnsOutsideBase[0]?.id);

  return (
    <div className="dice-panel-card">
      <div className="dice-turn-header">
        <span
          className="player-color-indicator-dot"
          style={{ backgroundColor: colorDef.hex }}
        />
        <span className="player-turn-name">{currentPlayer.name}&apos;s Turn</span>
      </div>

      <div className="dice-box-area">
        <div
          className={`traditional-dice ${isRolling ? 'rolling' : ''}`}
          onClick={canRoll ? onRoll : undefined}
          style={{
            cursor: canRoll ? 'pointer' : 'default',
            borderColor: colorDef.hex || '#CBD5E1'
          }}
          title={canRoll ? 'Click die or button to roll' : undefined}
        >
          {renderPips(diceValue)}
        </div>
      </div>

      <button
        className="btn-roll-traditional"
        onClick={onRoll}
        disabled={!canRoll}
        style={{
          backgroundColor: canRoll ? colorDef.hex : '#CBD5E1',
          cursor: canRoll ? 'pointer' : 'not-allowed'
        }}
      >
        <Dices size={18} />
        <span>
          {isRolling ? 'Rolling...' : diceRolled ? `Rolled ${diceValue}` : 'Roll Dice'}
        </span>
      </button>

      {/* Turn instruction alert */}
      {diceRolled && !isWon && (
        <div
          className="turn-status-alert"
          style={{
            backgroundColor: legalMoves.length > 0 ? '#F8FAFC' : '#FEF2F2',
            borderColor: legalMoves.length > 0 ? colorDef.hex : '#FCA5A5',
            color: legalMoves.length > 0 ? '#0F172A' : '#991B1B'
          }}
        >
          {legalMoves.length > 0 ? (
            isAutoMoving ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                <Sparkles size={14} color={colorDef.hex} />
                Moving pawn automatically...
              </span>
            ) : isRollSixWithBaseChoice ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                <Sparkles size={14} color={colorDef.hex} />
                Choose: Advance pawn by 6 or bring out a new pawn
              </span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                <Sparkles size={14} color={colorDef.hex} />
                Click a highlighted piece to move
              </span>
            )
          ) : (
            'No moves available. Passing turn...'
          )}
        </div>
      )}
    </div>
  );
}
