import React from 'react';
import { X, BookOpen, ShieldCheck, Dices, Swords, Trophy, Sparkles } from 'lucide-react';

export function RulesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={22} color="var(--color-blue)" />
            <h2 className="modal-title">Official Ludo Rules</h2>
          </div>
          <button className="btn-close-modal" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px', color: 'var(--text-secondary)' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ flexShrink: 0, marginTop: '2px' }}>
              <Dices size={20} color="#3B82F6" />
            </div>
            <div>
              <strong style={{ color: 'var(--text-main)', display: 'block', marginBottom: '2px' }}>
                1. Entering the Board
              </strong>
              Each player begins with 4 pieces in their Base. To move a piece out of the base onto your colored starting square, you must roll a <strong>6</strong>.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ flexShrink: 0, marginTop: '2px' }}>
              <Sparkles size={20} color="#F59E0B" />
            </div>
            <div>
              <strong style={{ color: 'var(--text-main)', display: 'block', marginBottom: '2px' }}>
                2. Movement & Rolling a 6
              </strong>
              Pieces advance clockwise around the track according to the number rolled. Rolling a <strong>6</strong> grants an immediate bonus roll! (Rolling three 6s in a row forfeits your turn).
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ flexShrink: 0, marginTop: '2px' }}>
              <Swords size={20} color="#EF4444" />
            </div>
            <div>
              <strong style={{ color: 'var(--text-main)', display: 'block', marginBottom: '2px' }}>
                3. Captures
              </strong>
              Landing on an opponent's piece on an open track square <strong>captures</strong> it and sends it back to their Base! Capturing an opponent also awards you a bonus roll.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ flexShrink: 0, marginTop: '2px' }}>
              <ShieldCheck size={20} color="#10B981" />
            </div>
            <div>
              <strong style={{ color: 'var(--text-main)', display: 'block', marginBottom: '2px' }}>
                4. Safe Squares (Stars)
              </strong>
              Squares marked with a Star (including starting squares) are <strong>Safe Squares</strong>. Pieces resting on safe squares cannot be captured. Multiple pieces may safely share the same square.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ flexShrink: 0, marginTop: '2px' }}>
              <Trophy size={20} color="#8B5CF6" />
            </div>
            <div>
              <strong style={{ color: 'var(--text-main)', display: 'block', marginBottom: '2px' }}>
                5. Home Lane & Winning
              </strong>
              After completing the outer track loop, your pieces turn into your private colored Home Lane. Pieces must reach the center triangle with an <strong>exact dice roll</strong> (overshooting is not permitted). The first player to bring all 4 pieces home wins!
            </div>
          </div>
        </div>

        <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            className="btn-header btn-primary"
            onClick={onClose}
            style={{ padding: '8px 20px' }}
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
}
