import React from 'react';
import { SkipForward } from 'lucide-react';

export function GameControls({ canPass, onPass }) {
  if (!canPass) {
    return null;
  }

  return (
    <div className="game-action-toolbar">
      <button
        className="btn-action-tool"
        onClick={onPass}
        title="Pass turn to next player"
      >
        <SkipForward size={16} />
        <span>Pass Turn</span>
      </button>
    </div>
  );
}
