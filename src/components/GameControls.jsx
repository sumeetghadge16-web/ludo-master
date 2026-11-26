import React from 'react';
import { Undo2, SkipForward, RefreshCw } from 'lucide-react';

export function GameControls({
  canUndo,
  undoCount,
  onUndo,
  canPass,
  onPass,
  onResetAllScores
}) {
  return (
    <div className="game-action-toolbar">
      <button
        className="btn-action-tool"
        onClick={onUndo}
        disabled={!canUndo}
        title={canUndo ? `Undo last move (${undoCount} available)` : 'Nothing to undo'}
      >
        <Undo2 size={16} />
        <span>Undo</span>
      </button>

      {canPass && (
        <button
          className="btn-action-tool"
          onClick={onPass}
          title="Pass turn to next player"
        >
          <SkipForward size={16} />
          <span>Pass Turn</span>
        </button>
      )}

      <button
        className="btn-action-tool"
        onClick={onResetAllScores}
        title="Reset all player scores to 0"
      >
        <RefreshCw size={15} />
        <span>Reset Scores</span>
      </button>
    </div>
  );
}
