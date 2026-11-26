import React, { useState } from 'react';
import { X, Play, Users } from 'lucide-react';
import { PLAYER_COLORS, DEFAULT_PLAYER_SETUPS } from '../game/constants.js';

export function PlayerSetup({
  isOpen,
  onClose,
  onStartGame,
  initialPlayerCount = 4,
  currentSettings = {}
}) {
  const [playerCount, setPlayerCount] = useState(initialPlayerCount);
  const [players, setPlayers] = useState(() => {
    return DEFAULT_PLAYER_SETUPS[initialPlayerCount].map(p => ({ ...p }));
  });
  const [settings, setSettings] = useState({ ...currentSettings });

  if (!isOpen) return null;

  const handleCountChange = (count) => {
    setPlayerCount(count);
    const defaults = DEFAULT_PLAYER_SETUPS[count];
    setPlayers(defaults.map((p, idx) => ({
      ...p,
      name: players[idx]?.name || p.name
    })));
  };

  const handleNameChange = (index, newName) => {
    setPlayers(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], name: newName };
      return updated;
    });
  };

  const handleRuleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onStartGame(playerCount, players.slice(0, playerCount), settings);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={22} color="var(--color-blue)" />
            <h2 className="modal-title">New Game Setup</h2>
          </div>
          <button className="btn-close-modal" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Player Count Selector */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
              Choose Number of Players:
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
              {[2, 3, 4, 5, 6].map(count => (
                <button
                  type="button"
                  key={count}
                  onClick={() => handleCountChange(count)}
                  style={{
                    padding: '10px 0',
                    borderRadius: 'var(--radius-md)',
                    border: playerCount === count ? '2px solid var(--color-blue)' : '1px solid var(--border-subtle)',
                    background: playerCount === count ? 'var(--color-blue-light)' : 'var(--bg-card-subtle)',
                    color: playerCount === count ? 'var(--color-blue-border)' : 'var(--text-main)',
                    fontWeight: 800,
                    fontSize: '16px'
                  }}
                >
                  {count}
                </button>
              ))}
            </div>

            <div style={{ marginTop: '8px', fontSize: '12px', color: 'var(--text-muted)' }}>
              {playerCount <= 4 ? (
                <span>Mode: <strong>Classic 15×15 Grid</strong></span>
              ) : (
                <span>Mode: <strong>Extended Hexagonal Board (6 Sectors)</strong></span>
              )}
            </div>
          </div>

          {/* Player Names & Color Assignment */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
              Player Names & Colors:
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {players.slice(0, playerCount).map((p, idx) => {
                const colorDef = PLAYER_COLORS[p.color];
                return (
                  <div
                    key={p.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      background: 'var(--bg-card-subtle)',
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-md)',
                      borderLeft: `4px solid ${colorDef.hex}`
                    }}
                  >
                    <div
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        background: colorDef.gradient,
                        boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
                      }}
                    />
                    <span style={{ fontSize: '13px', fontWeight: 700, width: '60px', color: colorDef.hex }}>
                      {colorDef.name}
                    </span>
                    <input
                      type="text"
                      value={p.name}
                      onChange={e => handleNameChange(idx, e.target.value)}
                      placeholder={`Player ${idx + 1}`}
                      maxLength={18}
                      style={{
                        flex: 1,
                        padding: '6px 10px',
                        borderRadius: '6px',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '13px',
                        fontWeight: 600,
                        outline: 'none'
                      }}
                      required
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rule Presets */}
          <div style={{ marginBottom: '24px', background: '#F8FAFC', padding: '12px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>
              Active Rules
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={settings.extraTurnOnSix !== false}
                  onChange={() => handleRuleToggle('extraTurnOnSix')}
                />
                Extra turn on 6
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={settings.extraTurnOnCapture !== false}
                  onChange={() => handleRuleToggle('extraTurnOnCapture')}
                />
                Extra turn on capture
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={settings.safeSquaresEnabled !== false}
                  onChange={() => handleRuleToggle('safeSquaresEnabled')}
                />
                Safe star squares
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={settings.exactFinish !== false}
                  onChange={() => handleRuleToggle('exactFinish')}
                />
                Exact roll to finish
              </label>
            </div>
          </div>

          {/* Modal Actions */}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn-header"
              onClick={onClose}
              style={{ padding: '10px 18px' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-header btn-primary"
              style={{ padding: '10px 22px' }}
            >
              <Play size={16} />
              <span>Start Game</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
