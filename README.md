# 🎲 Ludo Master — Full-Stack Interactive React Board Game

A complete, polished, fully playable Ludo board game built with **React**, **Vite**, and **JavaScript**, supporting **2 to 6 local players** on a single device with two mathematically modeled board architectures: **Classic 15×15 Grid** (for 2–4 players) and **Extended Symmetrical Hexagonal Board** (for 5–6 players).

Designed with a modern casual board-game aesthetic featuring rich animations, procedural Web Audio sound synthesis, manual scoreboard adjustments, state undo/redo, deterministic rule configuration, and full responsive design.

---

## 🌟 Key Features

### 👥 2 to 6 Local Player Support
- Dynamic player configurations: 2, 3, 4, 5, or 6 players on one screen.
- Customizable player names and distinguished high-contrast color palettes:
  - **Player 1 (Red)**: `#EF4444`
  - **Player 2 (Blue)**: `#3B82F6`
  - **Player 3 (Green)**: `#22C55E`
  - **Player 4 (Yellow)**: `#FACC15`
  - **Player 5 (Purple)**: `#A855F7`
  - **Player 6 (Orange)**: `#F97316`

### 🗺️ Two Dedicated Board Variants
1. **Classic Traditional 15×15 Board (2–4 Players)**:
   - Matches the authentic traditional Ludo board with a crisp solid black outer border.
   - Four distinct colored corner quadrants:
     - **Top Left**: Red (`#EF4444`)
     - **Top Right**: Green (`#22C55E`)
     - **Bottom Left**: Blue (`#38BDF8`)
     - **Bottom Right**: Yellow (`#FACC15`)
   - Each 6×6 home base features an inset white square with four solid colored circular token spots arranged in a 2×2 grid.
   - 52 white track squares with light-grey borders (`#CBD5E1`).
   - Solid colored home lanes and colored starting squares.
   - Directional entrance arrows (`→`, `↓`, `←`, `↑`) at the mouth of each player's home lane.
   - Safe squares marked with traditional outlined 5-pointed stars (`☆`).
   - Central finishing area composed of four clean solid colored triangles (Red, Green, Blue, Yellow) meeting at the exact center.
2. **Extended 6-Sector Hexagonal Board (5–6 Players)**:
   - Symmetrical 6-sector geometric layout rendered with SVG vector mathematics.
   - 72 connected track squares in a continuous loop.
   - Six radial arm corridors with 5-step home lanes and base pockets.
   - Central hexagonal trophy finish.

### 🎲 Authentic Gameplay Mechanics
- **Random Dice Roll**: Real random generator with animated roll physics and pip renderings.
- **Base Exit Condition**: Rolling a 6 allows entering pieces onto the board starting square.
- **Pulse Indicators**: Automatically detects and pulses all legally movable pieces for the current player.
- **Captures**: Landing on an opponent's piece on an open track captures it and sends it back to base.
- **Safe Squares**: Star squares and starting positions prevent pieces from being captured.
- **Exact Finish**: Requires the exact roll to enter the central finish triangle; overshooting is prohibited.
- **Turn Rotation & Bonuses**:
  - Rolling 6 awards an immediate extra roll.
  - Making a capture awards an immediate extra roll.
  - Moving a piece home awards an immediate extra roll.
  - Three consecutive sixes penalty forfeits turn (configurable).
  - Automatic pass after timeout if no legal moves exist.
- **Full Undo Move**: Comprehensive state snapshot history allowing moves to be rolled back deterministically.

### 📊 Scoreboard & Manual Adjustments
- Dynamic player cards showing:
  - Active turn glow ring and badge.
  - Real-time piece count: Base, Board, and Finished (`X / 4`).
  - Independent manual scoreboard with `+1`, `-1` (floor at 0), and individual `Reset`.
  - Global "Reset All Scores" toolbar action with confirmation modal.

### 🔊 Procedural Web Audio Sound Synthesizer
- Built using native browser `Web Audio API` (zero external audio file dependencies):
  - Dice rattle effect
  - Piece movement step sound
  - High-impact capture sound
  - Bright home lane finish chime
  - Multi-chord victory fanfare
- Global one-click sound mute toggle with state persistence.

### ⚙️ Customizable Game Rules
- Toggle bonus turn on 6.
- Toggle bonus turn on capture.
- Toggle safe star squares.
- Toggle exact finish requirement.
- Toggle three consecutive 6s penalty.

---

## 🛠️ Tech Stack

- **Frontend Library**: React 19 (Hooks, Reducers, Pure Components)
- **Bundler & Dev Server**: Vite 6 / 8
- **Icons**: Lucide React
- **Celebration Effects**: Canvas Confetti
- **Audio**: Web Audio API (Procedural Oscillators & Gain Nodes)
- **Styling**: Modern CSS3 (CSS Grid, Flexbox, CSS Variables, SVG Math, Keyframe Animations)
- **Testing Framework**: Vitest (28 passing unit tests)

---

## 📁 Project Structure

```text
Mini project - Ludo/
├── index.html                     # HTML5 entry with Outfit & Plus Jakarta fonts
├── package.json                   # Scripts and project dependencies
├── vite.config.js                 # Vite & Vitest configuration
│
├── src/
│   ├── main.jsx                   # React root bootstrap
│   ├── App.jsx                    # Core application layout & modal orchestration
│   │
│   ├── components/
│   │   ├── Header.jsx             # Top bar, mode pills, sound toggle, rule modal trigger
│   │   ├── GameBoard.jsx          # Board mode switch (Classic vs Extended)
│   │   ├── ClassicBoard.jsx       # 15×15 Grid Ludo board implementation
│   │   ├── ExtendedBoard.jsx      # 6-Sector Hexagonal vector SVG board
│   │   ├── BoardCell.jsx          # Individual track cell with safe star & piece stacks
│   │   ├── PlayerPiece.jsx        # Colored circular token with pulse animations
│   │   ├── PlayerCard.jsx         # Individual score, stats & manual +/- controls
│   │   ├── Dice.jsx               # 3D dice cube, pips, roll button & test simulator
│   │   ├── GameControls.jsx       # Undo move, Pass turn, Reset all scores
│   │   ├── RecentMoves.jsx        # Real-time event log
│   │   ├── PlayerSetup.jsx        # 2–6 Player selection and custom setup modal
│   │   ├── RulesModal.jsx         # Visual official game rules guide
│   │   ├── SettingsModal.jsx      # Rule toggles & audio settings
│   │   ├── WinnerModal.jsx        # Victory screen with confetti and rematch button
│   │   └── ConfirmModal.jsx       # Modal for destructive actions
│   │
│   ├── game/
│   │   ├── constants.js           # Colors, player configurations, cell states
│   │   ├── boardLayouts.js        # Coordinate arrays, trigonometry math, safe cell maps
│   │   ├── movement.js            # Path stepping logic, legal moves calculation, finish check
│   │   ├── captures.js            # Capture validation and safe square immunity
│   │   ├── turnManager.js         # Turn cycling, bonus roll rules, 3-six penalty
│   │   ├── gameReducer.js         # Reducer state management with Undo snapshots
│   │   ├── gameUtils.js           # Helper utilities and win detection
│   │   └── gameEngine.js          # Unified game engine facade
│   │
│   ├── hooks/
│   │   ├── useGame.js             # High-level game controller hook
│   │   ├── useSound.js            # Procedural Web Audio synthesizer
│   │   └── useLocalStorage.js     # Persistent settings
│   │
│   └── styles/
│       ├── global.css             # Design tokens, typography, root variables
│       ├── board.css              # 15×15 grid & SVG styles, pieces, pulse glow
│       ├── components.css         # Cards, 3D dice, modals, controls toolbar
│       └── responsive.css         # Breakpoints for desktop, tablet, and mobile
│
├── tests/
│   ├── board.test.js              # Grid dimensions, 52-cell track, 72-cell hex layout
│   ├── movement.test.js           # Base exit, track steps, home lane, exact finish
│   ├── captures.test.js           # Capture logic and safe square immunity
│   ├── turns.test.js              # Turn rotation, extra rolls, consecutive 6s penalty
│   ├── winning.test.js            # 4-piece finish check and game over freeze
│   └── scoreboard.test.js         # +1, -1, non-negative bounds, reset, undo stack
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18.0.0 or higher; tested on v26)
- npm (v9.0.0 or higher)

### 2. Navigate to Project Directory
```bash
cd "Mini project - Ludo"
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```
Open your browser at:
`http://localhost:3000/`

### 5. Run Automated Tests
```bash
npm test
```

### 6. Build for Production
```bash
npm run build
```
The optimized production bundle is generated in the `dist/` folder.

---

## 🧪 Automated Test Suite

The project includes 6 comprehensive Vitest test suites containing **28 unit tests**:
- `tests/board.test.js`: Validates 15×15 classic grid, 52 track loop connectivity, safe star indices, and 72-cell 6-sector hexagonal geometry.
- `tests/movement.test.js`: Verifies pieces cannot leave base without 6, advance accurately along track, enter home lanes, and enforce exact finish rules.
- `tests/captures.test.js`: Validates pieces capture opponents on standard track cells while safe squares provide complete immunity.
- `tests/turns.test.js`: Tests turn rotation across 2–6 players, bonus turns on 6s and captures, and the 3-consecutive-sixes penalty.
- `tests/winning.test.js`: Validates 4-piece finish criteria and game over lock.
- `tests/scoreboard.test.js`: Tests score increment, decrement with non-negative lower bound, single player reset, reset all, and state undo restoration.

---

## 📱 Responsive Layouts

- **Desktop (1200px+)**: 3-column layout with player cards on the left, centered large board, and dice/controls/history on the right.
- **Tablet (641px–980px)**: 2-column or stacked grid layout with dice controls elevated for accessibility.
- **Mobile (≤640px)**: Compact square board with scaled tokens, touch-friendly buttons, and collapsible cards avoiding horizontal scrolling.

---

## 📜 License
Developed as an educational submission for the Full Stack Web Development course. Free to use, modify, and distribute.
