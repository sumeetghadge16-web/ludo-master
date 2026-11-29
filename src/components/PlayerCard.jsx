import React from 'react';
import { PLAYER_COLORS } from '../game/constants.js';
import { calculatePlayerStats } from '../game/gameUtils.js';

export function PlayerCard({
  player,
  isCurrentTurn,
  score,
  pieces,
  rank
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

        {rank ? (
          <span
            className="player-rank-tag"
            style={{
              backgroundColor: rank.rank === 1 ? '#FEF3C7' : rank.rank === 2 ? '#F1F5F9' : rank.rank === 3 ? '#FFEDD5' : '#F8FAFC',
              borderColor: rank.rank === 1 ? '#F59E0B' : rank.rank === 2 ? '#94A3B8' : rank.rank === 3 ? '#F97316' : '#CBD5E1',
              color: rank.rank === 1 ? '#B45309' : rank.rank === 2 ? '#334155' : rank.rank === 3 ? '#C2410C' : '#64748B',
              fontWeight: 800,
              fontSize: '11px',
              padding: '3px 8px',
              borderRadius: '12px',
              border: '1px solid',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            {rank.rank === 1 ? '🥇 1st Place' : rank.rank === 2 ? '🥈 2nd Place' : rank.rank === 3 ? '🥉 3rd Place' : `${rank.rank}th Place`}
          </span>
        ) : isCurrentTurn ? (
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
        ) : null}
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

      {/* Kill / Capture Score Display */}
      <div className="score-control-bar">
        <div className="score-number-group">
          <span className="score-title">Captures (Kills)</span>
        </div>
        <span className="score-value">{score || 0}</span>
      </div>
    </div>
  );
}
