import React, { useState } from 'react';
import { Dices, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { PLAYER_COLORS } from '../game/constants.js';

export function Dice({
  diceValue,
  diceRolled,
  isRolling,
  currentPlayer,
  legalMoves,
  onRoll,
  onDebugSetDice,
  isWon
}) {
  const [showDevTools, setShowDevTools] = useState(false);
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
      6: [[1, 1], [1, 2], [1, 3], [3, 1], [3, 2], [3, 3]]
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

  return (
    <div className="dice-panel-card">
      <div className="dice-turn-header">
        <span
          className="player-color-indicator-dot"
          style={{ backgroundColor: colorDef.hex }}
        />
        <span className="player-turn-name">{currentPlayer.name}'s Turn</span>
      </div>

      <div className="dice-box-area">
        <div
          className={`traditional-dice ${isRolling ? 'rolling' : ''}`}
          onClick={canRoll ? onRoll : undefined}
          title={canRoll ? 'Click to Roll Dice' : ''}
          style={{
            cursor: canRoll ? 'pointer' : 'default',
            borderColor: diceRolled ? colorDef.hex : '#CBD5E1'
          }}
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
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
              <Sparkles size={14} color={colorDef.hex} />
              Click a highlighted piece to move
            </span>
          ) : (
            'No moves available. Passing turn...'
          )}
        </div>
      )}

      {/* Developer / QA Simulator */}
      <div className="dev-roll-section">
        <button
          onClick={() => setShowDevTools(!showDevTools)}
          className="btn-dev-toggle"
        >
          <span>Test / Simulate Roll</span>
          {showDevTools ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </button>

        {showDevTools && (
          <div className="dev-buttons-row">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <button
                key={num}
                onClick={() => onDebugSetDice(num)}
                disabled={isWon}
                className="btn-dev-num"
                title={`Simulate roll of ${num}`}
              >
                {num}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
