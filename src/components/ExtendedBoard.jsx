import React from 'react';
import {
  buildExtendedBoardData
} from '../game/boardLayouts.js';
import { PLAYER_COLORS, PIECE_STATE } from '../game/constants.js';

export function ExtendedBoard({
  pieces,
  activePlayers,
  legalMoves,
  onPieceClick,
  boardData: propsBoardData
}) {
  const boardData = propsBoardData || buildExtendedBoardData();
  const { cx, cy, sectors, trackCells, colorConfigs } = boardData;
  const piecesArray = Object.values(pieces);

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

  const isColorActive = (color) => {
    return activePlayers.some(p => p.color === color);
  };

  return (
    <div className="ludo-board-container" style={{ maxWidth: '620px' }}>
      <svg
        className="extended-svg-board"
        viewBox="0 0 1000 1000"
        style={{ background: '#FFFFFF' }}
      >
        <defs>
          <radialGradient id="hexCenterGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F1F5F9" />
          </radialGradient>
          <filter id="pieceShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Board Background Hexagonal Outer Rim */}
        <circle cx={cx} cy={cy} r="485" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="4" />

        {/* 6 Radial Sector Arms and Dividers */}
        {sectors.map((sec, i) => {
          const rad = (sec.angleDeg * Math.PI) / 180;
          const endX = cx + 460 * Math.cos(rad);
          const endY = cy + 460 * Math.sin(rad);
          return (
            <line
              key={`div-${i}`}
              x1={cx}
              y1={cy}
              x2={endX}
              y2={endY}
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          );
        })}

        {/* 6 Home Bases */}
        {sectors.map((sec) => {
          const colorDef = PLAYER_COLORS[sec.color];
          const cfg = colorConfigs[sec.color];
          const active = isColorActive(sec.color);

          return (
            <g key={`base-${sec.color}`} opacity={active ? 1 : 0.4}>
              {/* Outer Base Circle */}
              <circle
                cx={sec.baseCenter.x}
                cy={sec.baseCenter.y}
                r="64"
                fill={colorDef.hex}
                stroke={colorDef.borderHex}
                strokeWidth="4"
              />
              {/* Inner Base Card */}
              <circle
                cx={sec.baseCenter.x}
                cy={sec.baseCenter.y}
                r="46"
                fill="#FFFFFF"
              />

              {/* 4 Piece Pockets */}
              {cfg.basePockets.map((pocket, pIdx) => {
                const basePieces = getPiecesAtBase(sec.color, pIdx);
                const hasPiece = basePieces.length > 0;
                const piece = basePieces[0];
                const isMovable = piece ? legalMoves.includes(piece.id) : false;

                return (
                  <g
                    key={`pocket-${sec.color}-${pIdx}`}
                    onClick={() => {
                      if (isMovable && onPieceClick && piece) {
                        onPieceClick(piece.id);
                      }
                    }}
                    style={{ cursor: isMovable ? 'pointer' : 'default' }}
                  >
                    <circle
                      cx={pocket.x}
                      cy={pocket.y}
                      r="16"
                      fill={colorDef.lightHex}
                      stroke={colorDef.borderHex}
                      strokeWidth="1.5"
                      strokeDasharray={hasPiece ? 'none' : '2 2'}
                    />

                    {hasPiece && (
                      <g className={isMovable ? 'movable' : ''}>
                        <circle
                          cx={pocket.x}
                          cy={pocket.y}
                          r="13"
                          fill={colorDef.hex}
                          stroke="#FFFFFF"
                          strokeWidth="2.5"
                          filter="url(#pieceShadow)"
                        />
                        <circle
                          cx={pocket.x}
                          cy={pocket.y}
                          r="4"
                          fill="#FFFFFF"
                        />
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Track Cells */}
        {trackCells.map((cell) => {
          const piecesOnCell = getPiecesAtTrackIndex(cell.index);
          const isSafe = cell.isSafe;
          const isStart = cell.isStart;
          const startColor = cell.color;
          const colorDef = startColor ? PLAYER_COLORS[startColor] : null;

          let cellFill = '#FFFFFF';
          let cellStroke = '#CBD5E1';

          if (isStart && colorDef) {
            cellFill = colorDef.lightHex;
            cellStroke = colorDef.borderHex;
          }

          return (
            <g key={`track-${cell.index}`}>
              <circle
                cx={cell.x}
                cy={cell.y}
                r="16"
                fill={cellFill}
                stroke={cellStroke}
                strokeWidth={isStart ? 2.5 : 1.5}
              />

              {/* Star on safe cells */}
              {isSafe && (
                <text
                  x={cell.x}
                  y={cell.y + 5}
                  textAnchor="middle"
                  fontSize="14"
                  fill={isStart && colorDef ? colorDef.borderHex : '#D97706'}
                  fontWeight="bold"
                >
                  ★
                </text>
              )}

              {/* Pieces on Track Cell */}
              {piecesOnCell.map((p, idx) => {
                const pColor = PLAYER_COLORS[p.color];
                const isMovable = legalMoves.includes(p.id);
                // Offset if multiple pieces occupy cell
                const ox = piecesOnCell.length > 1 ? (idx === 0 ? -4 : 4) : 0;
                const oy = piecesOnCell.length > 1 ? (idx === 0 ? -4 : 4) : 0;

                return (
                  <g
                    key={p.id}
                    className={isMovable ? 'movable' : ''}
                    onClick={() => {
                      if (isMovable && onPieceClick) {
                        onPieceClick(p.id);
                      }
                    }}
                    style={{ cursor: isMovable ? 'pointer' : 'default' }}
                  >
                    <circle
                      cx={cell.x + ox}
                      cy={cell.y + oy}
                      r="13"
                      fill={pColor.hex}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      filter="url(#pieceShadow)"
                    />
                    <circle
                      cx={cell.x + ox}
                      cy={cell.y + oy}
                      r="4"
                      fill="#FFFFFF"
                    />
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Home Lanes (5 cells per active color) */}
        {sectors.map((sec) => {
          const cfg = colorConfigs[sec.color];
          const colorDef = PLAYER_COLORS[sec.color];
          const active = isColorActive(sec.color);

          return (
            <g key={`homelane-${sec.color}`} opacity={active ? 1 : 0.35}>
              {cfg.homeLaneCoords.map((hCoord, hIdx) => {
                const piecesInLane = getPiecesAtHomeLane(sec.color, hIdx);

                return (
                  <g key={`hl-${sec.color}-${hIdx}`}>
                    <circle
                      cx={hCoord.x}
                      cy={hCoord.y}
                      r="15"
                      fill={colorDef.lightHex}
                      stroke={colorDef.borderHex}
                      strokeWidth="2"
                    />
                    <text
                      x={hCoord.x}
                      y={hCoord.y + 4}
                      textAnchor="middle"
                      fontSize="10"
                      fill={colorDef.borderHex}
                      fontWeight="bold"
                    >
                      {hIdx + 1}
                    </text>

                    {piecesInLane.map((p, idx) => {
                      const isMovable = legalMoves.includes(p.id);
                      const ox = piecesInLane.length > 1 ? (idx === 0 ? -4 : 4) : 0;
                      return (
                        <g
                          key={p.id}
                          className={isMovable ? 'movable' : ''}
                          onClick={() => {
                            if (isMovable && onPieceClick) {
                              onPieceClick(p.id);
                            }
                          }}
                          style={{ cursor: isMovable ? 'pointer' : 'default' }}
                        >
                          <circle
                            cx={hCoord.x + ox}
                            cy={hCoord.y}
                            r="13"
                            fill={colorDef.hex}
                            stroke="#FFFFFF"
                            strokeWidth="2.5"
                            filter="url(#pieceShadow)"
                          />
                          <circle
                            cx={hCoord.x + ox}
                            cy={hCoord.y}
                            r="4"
                            fill="#FFFFFF"
                          />
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Central Hexagon Finish */}
        <circle cx={cx} cy={cy} r="85" fill="url(#hexCenterGrad)" stroke="#CBD5E1" strokeWidth="4" />

        {/* Center Triangular Wedges pointing to center */}
        {sectors.map((sec, i) => {
          const colorDef = PLAYER_COLORS[sec.color];
          const a1 = ((sec.angleDeg - 30) * Math.PI) / 180;
          const a2 = ((sec.angleDeg + 30) * Math.PI) / 180;
          const p1x = cx + 80 * Math.cos(a1);
          const p1y = cy + 80 * Math.sin(a1);
          const p2x = cx + 80 * Math.cos(a2);
          const p2y = cy + 80 * Math.sin(a2);
          const finished = getFinishedPieces(sec.color);

          return (
            <g key={`wedge-${sec.color}`}>
              <polygon
                points={`${cx},${cy} ${p1x},${p1y} ${p2x},${p2y}`}
                fill={colorDef.hex}
                opacity="0.85"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              {finished.length > 0 && (
                <text
                  x={cx + 46 * Math.cos((sec.angleDeg * Math.PI) / 180)}
                  y={cy + 46 * Math.sin((sec.angleDeg * Math.PI) / 180) + 4}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="bold"
                >
                  ★{finished.length}
                </text>
              )}
            </g>
          );
        })}

        {/* Center Trophy Emblem */}
        <circle cx={cx} cy={cy} r="24" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="3" filter="url(#pieceShadow)" />
        <text
          x={cx}
          y={cy + 6}
          textAnchor="middle"
          fontSize="18"
          fill="#D97706"
          fontWeight="bold"
        >
          🏆
        </text>
      </svg>
    </div>
  );
}
