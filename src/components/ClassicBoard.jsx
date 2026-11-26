import React from 'react';
import {
  CLASSIC_TRACK_COORDS,
  CLASSIC_SAFE_INDICES
} from '../game/boardLayouts.js';
import { CELL_TYPE, PLAYER_COLORS, PIECE_STATE } from '../game/constants.js';
import { BoardCell } from './BoardCell.jsx';
import { PlayerPiece } from './PlayerPiece.jsx';

export function ClassicBoard({
  pieces,
  activePlayers,
  legalMoves,
  onPieceClick
}) {
  const piecesArray = Object.values(pieces);

  // Group pieces by track index, home lane, or base
  const getPiecesAtTrackIndex = (idx) => {
    return piecesArray.filter(
      p => p.state === PIECE_STATE.TRACK && p.trackIndex === idx
    );
  };

  const getPiecesAtHomeLane = (color, laneIdx) => {
    return piecesArray.filter(
      p => p.color === color && p.state === PIECE_STATE.HOME_LANE && p.homeLaneIndex === laneIdx
    );
  };

  const getPiecesAtBase = (color, pocketIdx) => {
    return piecesArray.filter(
      p => p.color === color && p.state === PIECE_STATE.BASE && p.baseIndex === pocketIdx
    );
  };

  const getFinishedPieces = (color) => {
    return piecesArray.filter(
      p => p.color === color && p.state === PIECE_STATE.FINISHED
    );
  };

  // Check if player color is active in current game
  const isColorActive = (color) => {
    return activePlayers.some(p => p.color === color);
  };

  // Render a 6x6 Home Base quadrant exactly matching the traditional board reference
  const renderBase = (color, rowRange, colRange) => {
    const active = isColorActive(color);
    const colorDef = PLAYER_COLORS[color];

    return (
      <div
        className="base-zone"
        style={{
          gridRow: `${rowRange[0]} / ${rowRange[1]}`,
          gridColumn: `${colRange[0]} / ${colRange[1]}`,
          backgroundColor: colorDef.hex,
          opacity: active ? 1 : 0.45
        }}
      >
        <div className="base-white-box">
          {[0, 1, 2, 3].map((pocketIdx) => {
            const basePieces = getPiecesAtBase(color, pocketIdx);
            const hasPiece = basePieces.length > 0;
            const piece = basePieces[0];
            const isMovable = piece ? legalMoves.includes(piece.id) : false;

            return (
              <div
                key={pocketIdx}
                className="base-spot"
                onClick={() => {
                  if (isMovable && onPieceClick && piece) {
                    onPieceClick(piece.id);
                  }
                }}
              >
                {hasPiece ? (
                  <PlayerPiece
                    piece={piece}
                    isMovable={isMovable}
                    onClick={onPieceClick}
                  />
                ) : (
                  <div className="empty-spot-circle" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Render an individual cell directly as a grid element with gridRow and gridColumn
  const renderCellAt = (r, c) => {
    // 1. Home Lanes (Each with exactly 5 individual colored square cells)
    if (r === 7 && c >= 1 && c <= 5) {
      const laneIdx = c - 1;
      return (
        <BoardCell
          key={`${r}-${c}`}
          gridRow={r + 1}
          gridColumn={c + 1}
          meta={{ type: CELL_TYPE.HOME_LANE, color: 'red', homeLaneIndex: laneIdx }}
          piecesOnCell={getPiecesAtHomeLane('red', laneIdx)}
          legalMoves={legalMoves}
          onPieceClick={onPieceClick}
        />
      );
    }
    if (c === 7 && r >= 1 && r <= 5) {
      const laneIdx = r - 1;
      return (
        <BoardCell
          key={`${r}-${c}`}
          gridRow={r + 1}
          gridColumn={c + 1}
          meta={{ type: CELL_TYPE.HOME_LANE, color: 'green', homeLaneIndex: laneIdx }}
          piecesOnCell={getPiecesAtHomeLane('green', laneIdx)}
          legalMoves={legalMoves}
          onPieceClick={onPieceClick}
        />
      );
    }
    if (r === 7 && c >= 9 && c <= 13) {
      const laneIdx = 13 - c;
      return (
        <BoardCell
          key={`${r}-${c}`}
          gridRow={r + 1}
          gridColumn={c + 1}
          meta={{ type: CELL_TYPE.HOME_LANE, color: 'yellow', homeLaneIndex: laneIdx }}
          piecesOnCell={getPiecesAtHomeLane('yellow', laneIdx)}
          legalMoves={legalMoves}
          onPieceClick={onPieceClick}
        />
      );
    }
    if (c === 7 && r >= 9 && r <= 13) {
      const laneIdx = 13 - r;
      return (
        <BoardCell
          key={`${r}-${c}`}
          gridRow={r + 1}
          gridColumn={c + 1}
          meta={{ type: CELL_TYPE.HOME_LANE, color: 'blue', homeLaneIndex: laneIdx }}
          piecesOnCell={getPiecesAtHomeLane('blue', laneIdx)}
          legalMoves={legalMoves}
          onPieceClick={onPieceClick}
        />
      );
    }

    // 2. Track Cells
    const trackIdx = CLASSIC_TRACK_COORDS.findIndex(coord => coord.row === r && coord.col === c);
    if (trackIdx !== -1) {
      const isSafe = CLASSIC_SAFE_INDICES.includes(trackIdx);
      let isStart = false;
      let startColor = null;
      let arrow = null;

      // Starting positions (solid player color)
      if (trackIdx === 0) { isStart = true; startColor = 'red'; }
      else if (trackIdx === 13) { isStart = true; startColor = 'green'; }
      else if (trackIdx === 26) { isStart = true; startColor = 'yellow'; }
      else if (trackIdx === 39) { isStart = true; startColor = 'blue'; }

      // Directional entrance arrows at entrance of each home lane
      if (r === 7 && c === 0) arrow = '→';
      if (r === 0 && c === 7) arrow = '↓';
      if (r === 7 && c === 14) arrow = '←';
      if (r === 14 && c === 7) arrow = '↑';

      return (
        <BoardCell
          key={`${r}-${c}`}
          gridRow={r + 1}
          gridColumn={c + 1}
          meta={{
            type: isStart ? CELL_TYPE.START : (isSafe ? CELL_TYPE.SAFE : CELL_TYPE.TRACK),
            trackIndex: trackIdx,
            isSafe,
            isStart,
            color: startColor,
            arrow
          }}
          piecesOnCell={getPiecesAtTrackIndex(trackIdx)}
          legalMoves={legalMoves}
          onPieceClick={onPieceClick}
        />
      );
    }

    return (
      <div
        key={`${r}-${c}`}
        className="board-cell"
        style={{ backgroundColor: '#FFFFFF', gridRow: r + 1, gridColumn: c + 1 }}
      />
    );
  };

  return (
    <div className="ludo-board-wrapper">
      <div className="classic-grid">
        {/* Four Corner Home Bases: Top-Left Red, Top-Right Green, Bottom-Left Blue, Bottom-Right Yellow */}
        {renderBase('red', [1, 7], [1, 7])}
        {renderBase('green', [1, 7], [10, 16])}
        {renderBase('blue', [10, 16], [1, 7])}
        {renderBase('yellow', [10, 16], [10, 16])}

        {/* Top Arm (rows 0-5, cols 6-8) - rendered directly as grid items */}
        {Array.from({ length: 6 }).flatMap((_, r) =>
          [6, 7, 8].map(c => renderCellAt(r, c))
        )}

        {/* Left Arm (rows 6-8, cols 0-5) - rendered directly as grid items */}
        {[6, 7, 8].flatMap(r =>
          Array.from({ length: 6 }).map((_, c) => renderCellAt(r, c))
        )}

        {/* Center 3x3 Finish Area with 4 Clean Colored Triangles Meeting at Exact Center */}
        <div
          className="center-finish-zone"
          style={{ gridRow: '7 / 10', gridColumn: '7 / 10' }}
        >
          <svg className="finish-triangles" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Red Left Triangle */}
            <polygon points="0,0 50,50 0,100" fill={PLAYER_COLORS.red.hex} />
            {/* Green Top Triangle */}
            <polygon points="0,0 50,50 100,0" fill={PLAYER_COLORS.green.hex} />
            {/* Yellow Right Triangle */}
            <polygon points="100,0 50,50 100,100" fill={PLAYER_COLORS.yellow.hex} />
            {/* Blue Bottom Triangle */}
            <polygon points="0,100 50,50 100,100" fill={PLAYER_COLORS.blue.hex} />
          </svg>

          {/* Finished Piece Badges positioned cleanly inside each triangle */}
          {['red', 'green', 'yellow', 'blue'].map((color) => {
            const finished = getFinishedPieces(color);
            if (finished.length === 0) return null;

            let posStyle = {};
            if (color === 'red') posStyle = { left: '12%', top: '50%', transform: 'translateY(-50%)' };
            if (color === 'green') posStyle = { top: '12%', left: '50%', transform: 'translateX(-50%)' };
            if (color === 'yellow') posStyle = { right: '12%', top: '50%', transform: 'translateY(-50%)' };
            if (color === 'blue') posStyle = { bottom: '12%', left: '50%', transform: 'translateX(-50%)' };

            return (
              <div
                key={color}
                style={{
                  position: 'absolute',
                  ...posStyle,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10
                }}
              >
                <span
                  style={{
                    backgroundColor: '#FFFFFF',
                    color: PLAYER_COLORS[color].hex,
                    borderRadius: '9999px',
                    padding: '2px 6px',
                    fontSize: '11px',
                    fontWeight: 800,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
                    lineHeight: 1
                  }}
                >
                  ✓ {finished.length}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right Arm (rows 6-8, cols 9-14) - rendered directly as grid items */}
        {[6, 7, 8].flatMap(r =>
          Array.from({ length: 6 }).map((_, i) => renderCellAt(r, 9 + i))
        )}

        {/* Bottom Arm (rows 9-14, cols 6-8) - rendered directly as grid items */}
        {Array.from({ length: 6 }).flatMap((_, i) =>
          [6, 7, 8].map(c => renderCellAt(9 + i, c))
        )}
      </div>
    </div>
  );
}
