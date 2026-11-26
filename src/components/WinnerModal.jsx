import React from 'react';
import { Trophy, RotateCcw, PlusCircle } from 'lucide-react';
import { PLAYER_COLORS } from '../game/constants.js';

export function WinnerModal({
  isOpen,
  winner,
  onPlayAgain,
  onNewGame
}) {
  if (!isOpen || !winner) return null;

  const colorDef = PLAYER_COLORS[winner.color] || {
    hex: '#3B82F6',
    borderHex: '#1D4ED8',
    gradient: 'linear-gradient(135deg, #3B82F6, #1D4ED8)'
  };

  return (
    <div className="modal-backdrop">
      <div
        className="modal-dialog"
        style={{
          textAlign: 'center',
          maxWidth: '440px',
          borderTop: `6px solid ${colorDef.hex}`
        }}
      >
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: colorDef.lightHex,
            border: `3px solid ${colorDef.borderHex}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px auto',
            boxShadow: `0 0 20px ${colorDef.hex}44`
          }}
        >
          <Trophy size={36} color={colorDef.borderHex} />
        </div>

        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '26px', fontWeight: 800, marginBottom: '6px' }}>
          Victory!
        </h2>

        <p style={{ fontSize: '18px', fontWeight: 700, color: colorDef.hex, marginBottom: '16px' }}>
          {winner.name} has won the game!
        </p>

        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
          All 4 pieces successfully reached the home triangle. Excellent strategy!
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button
            className="btn-header"
            onClick={onPlayAgain}
            style={{ padding: '12px 18px', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <RotateCcw size={16} />
            <span>Rematch</span>
          </button>

          <button
            className="btn-header btn-primary"
            onClick={onNewGame}
            style={{
              padding: '12px 22px',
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
