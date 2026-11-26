import React, { useState } from 'react';
import { useGame } from './hooks/useGame.js';
import { Header } from './components/Header.jsx';
import { GameBoard } from './components/GameBoard.jsx';
import { PlayerCard } from './components/PlayerCard.jsx';
import { Dice } from './components/Dice.jsx';
import { GameControls } from './components/GameControls.jsx';
import { RecentMoves } from './components/RecentMoves.jsx';
import { PlayerSetup } from './components/PlayerSetup.jsx';
import { RulesModal } from './components/RulesModal.jsx';
import { SettingsModal } from './components/SettingsModal.jsx';
import { WinnerModal } from './components/WinnerModal.jsx';
import { ConfirmModal } from './components/ConfirmModal.jsx';

import './styles/global.css';
import './styles/board.css';
import './styles/components.css';
import './styles/responsive.css';

export function App() {
  const {
    state,
    rollDice,
    movePiece,
    passTurn,
    startNewGame,
    adjustScore,
    resetPlayerScore,
    resetAllScores,
    undoMove,
    updateSettings,
    debugSetDice
  } = useGame(4);

  const [isSetupOpen, setIsSetupOpen] = useState(false);
  const [isRulesOpen, setIsRulesOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isResetScoresConfirmOpen, setIsResetScoresConfirmOpen] = useState(false);

  const currentPlayer = state.players[state.currentPlayerIndex] || state.players[0];

  const handleRematch = () => {
    startNewGame(state.players.length, state.players, state.settings);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <Header
        boardMode={state.boardMode}
        playerCount={state.players.length}
        soundEnabled={state.settings.soundEnabled !== false}
        onToggleSound={() => updateSettings({ soundEnabled: !state.settings.soundEnabled })}
        onOpenRules={() => setIsRulesOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenNewGame={() => setIsSetupOpen(true)}
      />

      <main className="main-content">
        <div className="gameplay-layout">
          {/* Left Column: Player Cards & Scoreboard */}
          <div className="player-cards-panel">
            <div className="panel-header-title">
              <span>Players & Scores</span>
              <span style={{ fontSize: '12px', fontWeight: 600 }}>{state.players.length} Active</span>
            </div>

            {state.players.map((player, idx) => (
              <PlayerCard
                key={player.id}
                player={player}
                isCurrentTurn={idx === state.currentPlayerIndex && !state.winner}
                score={state.scores[player.id]}
                pieces={state.pieces}
                onAdjustScore={adjustScore}
                onResetScore={resetPlayerScore}
              />
            ))}
          </div>

          {/* Center Column: Interactive Ludo Board */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <GameBoard
              boardMode={state.boardMode}
              pieces={state.pieces}
              activePlayers={state.players}
              legalMoves={state.legalMoves}
              onPieceClick={movePiece}
              boardData={state.extendedBoardData}
            />
          </div>

          {/* Right Column: Dice, Controls & Game History */}
          <div className="controls-panel">
            <Dice
              diceValue={state.diceValue}
              diceRolled={state.diceRolled}
              isRolling={state.isRolling}
              currentPlayer={currentPlayer}
              legalMoves={state.legalMoves}
              onRoll={rollDice}
              onDebugSetDice={debugSetDice}
              isWon={!!state.winner}
            />

            <GameControls
              canUndo={state.undoStack.length > 0 && !state.winner}
              undoCount={state.undoStack.length}
              onUndo={undoMove}
              canPass={state.diceRolled && state.legalMoves.length === 0 && !state.winner}
              onPass={passTurn}
              onResetAllScores={() => setIsResetScoresConfirmOpen(true)}
            />

            <RecentMoves history={state.gameHistory} />
          </div>
        </div>
      </main>

      {/* Modals */}
      <PlayerSetup
        isOpen={isSetupOpen}
        onClose={() => setIsSetupOpen(false)}
        onStartGame={startNewGame}
        initialPlayerCount={state.players.length}
        currentSettings={state.settings}
      />

      <RulesModal
        isOpen={isRulesOpen}
        onClose={() => setIsRulesOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={state.settings}
        onUpdateSettings={updateSettings}
      />

      <WinnerModal
        isOpen={!!state.winner}
        winner={state.winner}
        onPlayAgain={handleRematch}
        onNewGame={() => {
          setIsSetupOpen(true);
        }}
      />

      <ConfirmModal
        isOpen={isResetScoresConfirmOpen}
        title="Reset All Scores?"
        message="This will reset all player scores back to 0 without affecting your pieces or the current board state."
        confirmLabel="Reset All Scores"
        isDestructive={false}
        onConfirm={() => {
          resetAllScores();
          setIsResetScoresConfirmOpen(false);
        }}
        onCancel={() => setIsResetScoresConfirmOpen(false)}
      />
    </div>
  );
}
export default App;
