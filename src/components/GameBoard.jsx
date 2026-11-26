import React from 'react';
import { ClassicBoard } from './ClassicBoard.jsx';
import { ExtendedBoard } from './ExtendedBoard.jsx';

export function GameBoard({
  boardMode,
  pieces,
  activePlayers,
  legalMoves,
  onPieceClick,
  boardData
}) {
  if (boardMode === 'extended') {
    return (
      <ExtendedBoard
        pieces={pieces}
        activePlayers={activePlayers}
        legalMoves={legalMoves}
        onPieceClick={onPieceClick}
        boardData={boardData}
      />
    );
  }

  return (
    <ClassicBoard
      pieces={pieces}
      activePlayers={activePlayers}
      legalMoves={legalMoves}
      onPieceClick={onPieceClick}
    />
  );
}
