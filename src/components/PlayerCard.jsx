import React from 'react';
import { Plus, Minus, RotateCcw } from 'lucide-react';
import { PLAYER_COLORS } from '../game/constants.js';
import { calculatePlayerStats } from '../game/gameUtils.js';

export function PlayerCard({
  player,
  isCurrentTurn,
  score,
  pieces,
  onAdjustScore,
  onResetScore
}) {
  const colorDef = PLAYER_COLORS[player.color] || {
    hex: '#EF4444',
    name: 'Red'
  };

  const stats = calculatePlayerStats(pieces, player.id);

  return (
    <div
      className={`player-summary-card ${isCurrentTurn ? 'turn-active' : ''}`}
      style={{
        borderLeftColor: colorDef.hex,
        borderLeftWidth: '5px',
        backgroundColor: '#FFFFFF'
      }}
    >
      <div className="player-card-top">
        <div className="player-identity">
          <div
            className="player-color-swatch"
            style={{ backgroundColor: colorDef.hex }}
          />
          <div>
            <div className="player-name-heading">{player.name}</div>
            <div className="player-color-caption" style={{ color: colorDef.hex }}>
              {colorDef.name}
            </div>
          </div>
        </div>

        {isCurrentTurn && (
          <span
            className="active-turn-tag"
            style={{
              backgroundColor: '#F8FAFC',
              borderColor: colorDef.hex,
              color: colorDef.hex
            }}
          >
            Turn
          </span>
        )}
      </div>

      {/* Piece counters */}
      <div className="piece-counts-grid">
        <div className="count-box">
          <span className="count-label">Base</span>
          <span className="count-num">{stats.inBase}</span>
        </div>
        <div className="count-box">
          <span className="count-label">Board</span>
          <span className="count-num">{stats.onBoard}</span>
        </div>
        <div className="count-box">
          <span className="count-label">Home</span>
          <span
            className="count-num"
            style={{ color: stats.finished > 0 ? colorDef.hex : 'inherit' }}
          >
            {stats.finished}/4
          </span>
        </div>
      </div>

      {/* Manual Score Controls */}
      <div className="score-control-bar">
        <div className="score-number-group">
          <span className="score-title">Score</span>
          <span className="score-value">{score || 0}</span>
        </div>

        <div className="score-btn-group">
          <button
            className="btn-score-tweak"
            onClick={() => onAdjustScore(player.id, 1)}
            title="Add 1 point"
            aria-label="Add 1 point"
          >
            <Plus size={13} />
          </button>
          <button
            className="btn-score-tweak"
            onClick={() => onAdjustScore(player.id, -1)}
            disabled={score <= 0}
            title="Subtract 1 point"
            aria-label="Subtract 1 point"
          >
            <Minus size={13} />
          </button>
          <button
            className="btn-score-tweak"
            onClick={() => onResetScore(player.id)}
            disabled={score <= 0}
            title="Reset this player's score"
            aria-label="Reset this player's score"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
