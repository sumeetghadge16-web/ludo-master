import React from 'react';
import { PLAYER_COLORS } from '../game/constants.js';

export function PlayerPiece({
  piece,
  isMovable,
  onClick,
  offset = { x: 0, y: 0 },
  style = {}
}) {
  const colorDef = PLAYER_COLORS[piece.color] || {
    hex: '#EF4444',
    name: 'Red'
  };

  const transform = `translate(${offset.x}px, ${offset.y}px)`;

  return (
    <div
      className={`piece-token ${isMovable ? 'movable' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        if (isMovable && onClick) {
          onClick(piece.id);
        }
      }}
      title={`${colorDef.name} piece ${piece.index + 1}${isMovable ? ' - Click to Move' : ''}`}
      style={{
        backgroundColor: colorDef.hex,
        transform,
        ...style
      }}
    />
  );
}
