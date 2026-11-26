import React from 'react';
import { X, Settings, Volume2, VolumeX } from 'lucide-react';

export function SettingsModal({
  isOpen,
  onClose,
  settings,
  onUpdateSettings
}) {
  if (!isOpen) return null;

  const toggleSetting = (key) => {
    onUpdateSettings({ [key]: !settings[key] });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Settings size={22} color="var(--color-blue)" />
            <h2 className="modal-title">Game Settings</h2>
          </div>
          <button className="btn-close-modal" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Sound toggle */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-card-subtle)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {settings.soundEnabled ? <Volume2 size={18} color="#3B82F6" /> : <VolumeX size={18} color="#94A3B8" />}
              <div>
                <strong style={{ display: 'block', fontSize: '14px' }}>Sound Effects</strong>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Roll, move, capture and victory sounds</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.soundEnabled !== false}
              onChange={() => toggleSetting('soundEnabled')}
              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
            />
          </div>

          {/* Extra Turn on 6 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-card-subtle)', borderRadius: 'var(--radius-md)' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '14px' }}>Bonus Turn on 6</strong>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Grant an extra roll when rolling a 6</span>
            </div>
            <input
              type="checkbox"
              checked={settings.extraTurnOnSix !== false}
              onChange={() => toggleSetting('extraTurnOnSix')}
              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
            />
          </div>

          {/* Extra Turn on Capture */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-card-subtle)', borderRadius: 'var(--radius-md)' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '14px' }}>Bonus Turn on Capture</strong>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Grant an extra roll when capturing an opponent</span>
            </div>
            <input
              type="checkbox"
              checked={settings.extraTurnOnCapture !== false}
              onChange={() => toggleSetting('extraTurnOnCapture')}
              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
            />
          </div>

          {/* Safe Squares */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-card-subtle)', borderRadius: 'var(--radius-md)' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '14px' }}>Safe Star Squares</strong>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Protect pieces on star & start squares from capture</span>
            </div>
            <input
              type="checkbox"
              checked={settings.safeSquaresEnabled !== false}
              onChange={() => toggleSetting('safeSquaresEnabled')}
              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
            />
          </div>

          {/* Exact Finish */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-card-subtle)', borderRadius: 'var(--radius-md)' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '14px' }}>Exact Roll to Finish</strong>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Pieces must enter home with an exact dice roll</span>
            </div>
            <input
              type="checkbox"
              checked={settings.exactFinish !== false}
              onChange={() => toggleSetting('exactFinish')}
              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
            />
          </div>

          {/* Consecutive 6 penalty */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-card-subtle)', borderRadius: 'var(--radius-md)' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '14px' }}>Three 6s Penalty</strong>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Forfeit turn if 6 is rolled 3 times consecutively</span>
            </div>
            <input
              type="checkbox"
              checked={settings.consecutiveSixPenalty !== false}
              onChange={() => toggleSetting('consecutiveSixPenalty')}
              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
            />
          </div>
        </div>

        <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            className="btn-header btn-primary"
            onClick={onClose}
            style={{ padding: '8px 20px' }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
