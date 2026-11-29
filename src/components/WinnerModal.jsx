import React from 'react';
import { Trophy, RotateCcw, PlusCircle, Medal } from 'lucide-react';
import { PLAYER_COLORS } from '../game/constants.js';

export function WinnerModal({
  isOpen,
  winner,
  rankings = [],
  onPlayAgain,
  onNewGame
}) {
  if (!isOpen) return null;

  const firstPlace = winner || rankings[0] || {};
  const colorDef = PLAYER_COLORS[firstPlace.playerColor || firstPlace.color] || {
    hex: '#3B82F6',
    borderHex: '#1D4ED8',
    gradient: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
    lightHex: '#EFF6FF'
  };

  const getMedalIcon = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `${rank}th`;
  };

  return (
    <div className="modal-backdrop">
      <div
        className="modal-dialog"
        style={{
          textAlign: 'center',
          maxWidth: '460px',
          borderTop: `6px solid ${colorDef.hex}`
        }}
      >
        <div
          style={{
            width: '68px',
            height: '68px',
            borderRadius: '50%',
            background: colorDef.lightHex || '#EFF6FF',
            border: `3px solid ${colorDef.borderHex || colorDef.hex}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 14px auto',
            boxShadow: `0 0 20px ${colorDef.hex}44`
          }}
        >
          <Trophy size={34} color={colorDef.borderHex || colorDef.hex} />
        </div>

        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', fontWeight: 800, marginBottom: '4px' }}>
          Game Complete!
        </h2>

        <p style={{ fontSize: '15px', fontWeight: 700, color: colorDef.hex, marginBottom: '18px' }}>
          {firstPlace.playerName || firstPlace.name} won 1st Place!
        </p>

        {/* Final Ranking Results List */}
        <div style={{ marginBottom: '22px', textAlign: 'left' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>
            Final Player Standings
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {rankings.map((item) => {
              const pColor = PLAYER_COLORS[item.playerColor] || { hex: '#64748B' };
              const isFirst = item.rank === 1;

              return (
                <div
                  key={item.playerId}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '9px 12px',
                    borderRadius: '8px',
                    border: `1px solid ${isFirst ? colorDef.hex : 'var(--border-grid)'}`,
                    backgroundColor: isFirst ? '#FEFCE8' : '#FFFFFF',
                    boxShadow: isFirst ? '0 2px 6px rgba(0,0,0,0.04)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '18px', width: '26px', textAlign: 'center' }}>
                      {getMedalIcon(item.rank)}
                    </span>
                    <span
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: pColor.hex
                      }}
                    />
                    <span style={{ fontWeight: 700, fontSize: '14px', color: 'var(--text-main)' }}>
                      {item.playerName}
                    </span>
                  </div>

                  <span
                    style={{
                      fontWeight: 800,
                      fontSize: '12px',
                      color: isFirst ? '#B45309' : item.rank === 2 ? '#475569' : item.rank === 3 ? '#C2410C' : '#64748B',
                      backgroundColor: isFirst ? '#FEF3C7' : item.rank === 2 ? '#F1F5F9' : item.rank === 3 ? '#FFEDD5' : '#F8FAFC',
                      padding: '3px 8px',
                      borderRadius: '12px',
                      border: '1px solid rgba(0,0,0,0.06)'
                    }}
                  >
                    {item.rankLabel || `${item.rank} Place`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button
            className="btn-header"
            onClick={onPlayAgain}
            style={{ padding: '11px 18px', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <RotateCcw size={16} />
            <span>Rematch</span>
          </button>

          <button
            className="btn-header btn-primary"
            onClick={onNewGame}
            style={{
              padding: '11px 22px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: colorDef.gradient
            }}
          >
            <PlusCircle size={16} />
            <span>New Game</span>
          </button>
        </div>
      </div>
    </div>
  );
}
