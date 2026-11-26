export const PLAYER_COLORS = {
  red: {
    id: 'red',
    name: 'Red',
    hex: '#EF4444',
    lightHex: '#FEE2E2',
    borderHex: '#DC2626',
    contrastHex: '#FFFFFF',
    tokenBorder: '#FFFFFF',
    starHex: '#DC2626'
  },
  green: {
    id: 'green',
    name: 'Green',
    hex: '#22C55E',
    lightHex: '#DCFCE7',
    borderHex: '#16A34A',
    contrastHex: '#FFFFFF',
    tokenBorder: '#FFFFFF',
    starHex: '#16A34A'
  },
  yellow: {
    id: 'yellow',
    name: 'Yellow',
    hex: '#FACC15',
    lightHex: '#FEF9C3',
    borderHex: '#CA8A04',
    contrastHex: '#713F12',
    tokenBorder: '#FFFFFF',
    starHex: '#CA8A04'
  },
  blue: {
    id: 'blue',
    name: 'Blue',
    hex: '#38BDF8',
    lightHex: '#E0F2FE',
    borderHex: '#0284C7',
    contrastHex: '#FFFFFF',
    tokenBorder: '#FFFFFF',
    starHex: '#0284C7'
  },
  purple: {
    id: 'purple',
    name: 'Purple',
    hex: '#A855F7',
    lightHex: '#F3E8FF',
    borderHex: '#9333EA',
    contrastHex: '#FFFFFF',
    tokenBorder: '#FFFFFF',
    starHex: '#7E22CE'
  },
  orange: {
    id: 'orange',
    name: 'Orange',
    hex: '#F97316',
    lightHex: '#FFEDD5',
    borderHex: '#EA580C',
    contrastHex: '#FFFFFF',
    tokenBorder: '#FFFFFF',
    starHex: '#C2410C'
  }
};

export const COLOR_KEYS = ['red', 'green', 'yellow', 'blue', 'purple', 'orange'];

export const DEFAULT_PLAYER_SETUPS = {
  2: [
    { id: 'p1', name: 'Player 1', color: 'red' },
    { id: 'p2', name: 'Player 2', color: 'yellow' }
  ],
  3: [
    { id: 'p1', name: 'Player 1', color: 'red' },
    { id: 'p2', name: 'Player 2', color: 'green' },
    { id: 'p3', name: 'Player 3', color: 'yellow' }
  ],
  4: [
    { id: 'p1', name: 'Player 1', color: 'red' },
    { id: 'p2', name: 'Player 2', color: 'green' },
    { id: 'p3', name: 'Player 3', color: 'yellow' },
    { id: 'p4', name: 'Player 4', color: 'blue' }
  ],
  5: [
    { id: 'p1', name: 'Player 1', color: 'red' },
    { id: 'p2', name: 'Player 2', color: 'green' },
    { id: 'p3', name: 'Player 3', color: 'yellow' },
    { id: 'p4', name: 'Player 4', color: 'blue' },
    { id: 'p5', name: 'Player 5', color: 'purple' }
  ],
  6: [
    { id: 'p1', name: 'Player 1', color: 'red' },
    { id: 'p2', name: 'Player 2', color: 'green' },
    { id: 'p3', name: 'Player 3', color: 'yellow' },
    { id: 'p4', name: 'Player 4', color: 'blue' },
    { id: 'p5', name: 'Player 5', color: 'purple' },
    { id: 'p6', name: 'Player 6', color: 'orange' }
  ]
};

export const PIECE_STATE = {
  BASE: 'BASE',
  TRACK: 'TRACK',
  HOME_LANE: 'HOME_LANE',
  FINISHED: 'FINISHED'
};

export const CELL_TYPE = {
  EMPTY: 'EMPTY',
  BASE: 'BASE',
  TRACK: 'TRACK',
  START: 'START',
  SAFE: 'SAFE',
  HOME_LANE: 'HOME_LANE',
  CENTER: 'CENTER'
};

export const DEFAULT_RULES = {
  extraTurnOnSix: true,
  extraTurnOnCapture: true,
  safeSquaresEnabled: true,
  exactFinish: true,
  consecutiveSixPenalty: true
};
