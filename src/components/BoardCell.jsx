import React from 'react';
import { CELL_TYPE, PLAYER_COLORS } from '../game/constants.js';

export function BoardCell({
  meta,
  piecesOnCell = [],
  legalMoves = [],
  onPieceClick,
  gridRow,
  gridColumn
}) {
  const { type, isSafe, isStart, color, arrow } = meta;

  let bg = '#FFFFFF';

  if (type === CELL_TYPE.HOME_LANE && color) {
    bg = PLAYER_COLORS[color]?.hex || '#FFFFFF';
  } else if (isStart && color) {
    bg = PLAYER_COLORS[color]?.hex || '#FFFFFF';
  }

  // Calculate stack offsets for multiple pieces occupying this cell
  const getOffset = (idx, total) => {
    if (total === 1) return { x: 0, y: 0 };
    if (total === 2) return idx === 0 ? { x: -4, y: -4 } : { x: 4, y: 4 };
    if (total === 3) {
      if (idx === 0) return { x: -5, y: -5 };
      if (idx === 1) return { x: 5, y: -5 };
      return { x: 0, y: 5 };
    }
    const offsets = [
      { x: -5, y: -5 },
      { x: 5, y: -5 },
      { x: -5, y: 5 },
      { x: 5, y: 5 }
    ];
    return offsets[idx] || { x: 0, y: 0 };
  };

  return (
    <div
      className="board-cell"
      style={{
        backgroundColor: bg,
        gridRow,
        gridColumn
      }}
    >
      {/* Directional arrow at entrance of home lane */}
      {arrow && (
        <span className="lane-arrow-icon" aria-hidden="true">
          {arrow}
        </span>
      )}

      {/* Star outline indicator for safe squares */}
      {isSafe && !isStart && (
        <svg
          className="safe-star-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1E293B"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      )}

      {/* Pieces rendered on this cell */}
      {piecesOnCell.map((piece, idx) => {
        const isMovable = legalMoves.includes(piece.id);
        const offset = getOffset(idx, piecesOnCell.length);
        const colorDef = PLAYER_COLORS[piece.color];

        return (
          <div
            key={piece.id}
            className={`piece-token ${isMovable ? 'movable' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              if (isMovable && onPieceClick) {
                onPieceClick(piece.id);
              }
            }}
            style={{
              backgroundColor: colorDef.hex,
              transform: `translate(${offset.x}px, ${offset.y}px)`
            }}
            title={`${piece.color} piece ${piece.index + 1}${isMovable ? ' - Click to Move' : ''}`}
          />
        );
      })}
    </div>
  );
}
