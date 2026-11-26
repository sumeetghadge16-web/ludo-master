import React from 'react';
import { History, Swords, Flag, Award, AlertTriangle, Dice5 } from 'lucide-react';
import { PLAYER_COLORS } from '../game/constants.js';

export function RecentMoves({ history = [] }) {
  const getIconForType = (type) => {
    switch (type) {
      case 'CAPTURE':
        return <Swords size={13} color="#EF4444" />;
      case 'FINISH':
        return <Flag size={13} color="#10B981" />;
      case 'WIN':
        return <Award size={13} color="#F59E0B" />;
      case 'PENALTY':
        return <AlertTriangle size={13} color="#DC2626" />;
      case 'ROLL':
        return <Dice5 size={13} color="#64748B" />;
      default:
        return <History size={13} color="#94A3B8" />;
    }
  };

  return (
    <div className="history-card">
      <div className="panel-header-title" style={{ marginBottom: '10px' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <History size={15} /> Game History
        </span>
        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
          {history.length} events
        </span>
      </div>

      <div className="history-list">
        {history.length === 0 ? (
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', padding: '12px' }}>
            No moves recorded yet.
          </div>
        ) : (
          history.slice(0, 15).map((item) => {
            const colorDef = item.playerColor ? PLAYER_COLORS[item.playerColor] : null;

            return (
              <div
                key={item.id}
                className="history-item"
                style={{
                  borderLeftColor: colorDef ? colorDef.hex : '#CBD5E1'
                }}
              >
                <div style={{ flexShrink: 0 }}>{getIconForType(item.type)}</div>
                <div style={{ flex: 1, color: 'var(--text-main)' }}>
                  {item.text}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
