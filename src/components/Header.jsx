import React from 'react';
import { Volume2, VolumeX, BookOpen, Settings, PlusCircle, Trophy } from 'lucide-react';

export function Header({
  boardMode,
  playerCount,
  soundEnabled,
  onToggleSound,
  onOpenRules,
  onOpenSettings,
  onOpenNewGame
}) {
  return (
    <header className="app-header">
      <div className="logo-group">
        <div className="logo-icon-badge">
          <Trophy size={22} />
        </div>
        <div className="logo-text">
          <h1>Ludo Master</h1>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span className="logo-badge">
              {boardMode === 'extended' ? 'Extended 6P' : 'Classic 4P'}
            </span>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>
              • {playerCount} Players
            </span>
          </div>
        </div>
      </div>

      <div className="header-actions">
        <button
          className="btn-header"
          onClick={onToggleSound}
          title={soundEnabled ? 'Mute Sounds' : 'Unmute Sounds'}
          aria-label="Toggle Sound"
        >
          {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          <span style={{ display: 'none' }}>Sound</span>
        </button>

        <button className="btn-header" onClick={onOpenRules} title="Game Rules">
          <BookOpen size={18} />
          <span>Rules</span>
        </button>

        <button className="btn-header" onClick={onOpenSettings} title="Settings">
          <Settings size={18} />
          <span>Settings</span>
        </button>

        <button className="btn-header btn-primary" onClick={onOpenNewGame}>
          <PlusCircle size={18} />
          <span>New Game</span>
        </button>
      </div>
    </header>
  );
}
