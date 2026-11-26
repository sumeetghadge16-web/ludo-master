import { CELL_TYPE } from './constants.js';

// ==========================================
// CLASSIC 15x15 BOARD LAYOUT (2 to 4 Players)
// ==========================================

// 52 track cell coordinates in clockwise order starting from Red start cell (6, 1)
export const CLASSIC_TRACK_COORDS = [
  { row: 6, col: 1 },  // 0: Red Start
  { row: 6, col: 2 },  // 1
  { row: 6, col: 3 },  // 2
  { row: 6, col: 4 },  // 3
  { row: 6, col: 5 },  // 4
  { row: 5, col: 6 },  // 5
  { row: 4, col: 6 },  // 6
  { row: 3, col: 6 },  // 7
  { row: 2, col: 6 },  // 8: Safe Star 1
  { row: 1, col: 6 },  // 9
  { row: 0, col: 6 },  // 10
  { row: 0, col: 7 },  // 11: Top middle
  { row: 0, col: 8 },  // 12
  { row: 1, col: 8 },  // 13: Green Start
  { row: 2, col: 8 },  // 14
  { row: 3, col: 8 },  // 15
  { row: 4, col: 8 },  // 16
  { row: 5, col: 8 },  // 17
  { row: 6, col: 9 },  // 18
  { row: 6, col: 10 }, // 19
  { row: 6, col: 11 }, // 20
  { row: 6, col: 12 }, // 21: Safe Star 2
  { row: 6, col: 13 }, // 22
  { row: 6, col: 14 }, // 23
  { row: 7, col: 14 }, // 24: Right middle
  { row: 8, col: 14 }, // 25
  { row: 8, col: 13 }, // 26: Yellow Start
  { row: 8, col: 12 }, // 27
  { row: 8, col: 11 }, // 28
  { row: 8, col: 10 }, // 29
  { row: 8, col: 9 },  // 30
  { row: 9, col: 8 },  // 31
  { row: 10, col: 8 }, // 32
  { row: 11, col: 8 }, // 33
  { row: 12, col: 8 }, // 34: Safe Star 3
  { row: 13, col: 8 }, // 35
  { row: 14, col: 8 }, // 36
  { row: 14, col: 7 }, // 37: Bottom middle
  { row: 14, col: 6 }, // 38
  { row: 13, col: 6 }, // 39: Blue Start
  { row: 12, col: 6 }, // 40
  { row: 11, col: 6 }, // 41
  { row: 10, col: 6 }, // 42
  { row: 9, col: 6 },  // 43
  { row: 8, col: 5 },  // 44
  { row: 8, col: 4 },  // 45
  { row: 8, col: 3 },  // 46
  { row: 8, col: 2 },  // 47: Safe Star 4
  { row: 8, col: 1 },  // 48
  { row: 8, col: 0 },  // 49
  { row: 7, col: 0 },  // 50: Left middle
  { row: 6, col: 0 }   // 51: Entry to Red Home Lane is after step 50 (at 7,0 turning to 7,1)
];

export const CLASSIC_SAFE_INDICES = [0, 8, 13, 21, 26, 34, 39, 47];

export const CLASSIC_COLOR_CONFIG = {
  red: {
    startIndex: 0,
    homeEntryIndex: 50, // after cell 50 (7,0), enters Red home lane
    homeLaneCoords: [
      { row: 7, col: 1 },
      { row: 7, col: 2 },
      { row: 7, col: 3 },
      { row: 7, col: 4 },
      { row: 7, col: 5 }
    ],
    targetCoord: { row: 7, col: 6 },
    baseCoords: [
      { row: 1.5, col: 1.5 },
      { row: 1.5, col: 3.5 },
      { row: 3.5, col: 1.5 },
      { row: 3.5, col: 3.5 }
    ],
    baseBounds: { rMin: 0, rMax: 5, cMin: 0, cMax: 5 },
    startCoord: { row: 6, col: 1 }
  },
  green: {
    startIndex: 13,
    homeEntryIndex: 11, // after cell 11 (0,7), enters Green home lane
    homeLaneCoords: [
      { row: 1, col: 7 },
      { row: 2, col: 7 },
      { row: 3, col: 7 },
      { row: 4, col: 7 },
      { row: 5, col: 7 }
    ],
    targetCoord: { row: 6, col: 7 },
    baseCoords: [
      { row: 1.5, col: 10.5 },
      { row: 1.5, col: 12.5 },
      { row: 3.5, col: 10.5 },
      { row: 3.5, col: 12.5 }
    ],
    baseBounds: { rMin: 0, rMax: 5, cMin: 9, cMax: 14 },
    startCoord: { row: 1, col: 8 }
  },
  yellow: {
    startIndex: 26,
    homeEntryIndex: 24, // after cell 24 (7,14), enters Yellow home lane
    homeLaneCoords: [
      { row: 7, col: 13 },
      { row: 7, col: 12 },
      { row: 7, col: 11 },
      { row: 7, col: 10 },
      { row: 7, col: 9 }
    ],
    targetCoord: { row: 7, col: 8 },
    baseCoords: [
      { row: 10.5, col: 10.5 },
      { row: 10.5, col: 12.5 },
      { row: 12.5, col: 10.5 },
      { row: 12.5, col: 12.5 }
    ],
    baseBounds: { rMin: 9, rMax: 14, cMin: 9, cMax: 14 },
    startCoord: { row: 8, col: 13 }
  },
  blue: {
    startIndex: 39,
    homeEntryIndex: 37, // after cell 37 (14,7), enters Blue home lane
    homeLaneCoords: [
      { row: 13, col: 7 },
      { row: 12, col: 7 },
      { row: 11, col: 7 },
      { row: 10, col: 7 },
      { row: 9, col: 7 }
    ],
    targetCoord: { row: 8, col: 7 },
    baseCoords: [
      { row: 10.5, col: 1.5 },
      { row: 10.5, col: 3.5 },
      { row: 12.5, col: 1.5 },
      { row: 12.5, col: 3.5 }
    ],
    baseBounds: { rMin: 9, rMax: 14, cMin: 0, cMax: 5 },
    startCoord: { row: 13, col: 6 }
  }
};

// Generates full 15x15 board cell metadata
export function buildClassicBoardGrid() {
  const grid = [];
  for (let r = 0; r < 15; r++) {
    const row = [];
    for (let c = 0; c < 15; c++) {
      row.push(getCellMeta(r, c));
    }
    grid.push(row);
  }
  return grid;
}

function getCellMeta(r, c) {
  // Center triangle finish (rows 6-8, cols 6-8)
  if (r >= 6 && r <= 8 && c >= 6 && c <= 8) {
    if (r === 7 && c === 6) return { type: CELL_TYPE.CENTER, color: 'red', isTarget: true };
    if (r === 6 && c === 7) return { type: CELL_TYPE.CENTER, color: 'green', isTarget: true };
    if (r === 7 && c === 8) return { type: CELL_TYPE.CENTER, color: 'yellow', isTarget: true };
    if (r === 8 && c === 7) return { type: CELL_TYPE.CENTER, color: 'blue', isTarget: true };
    return { type: CELL_TYPE.CENTER, color: null };
  }

  // Home Lanes
  if (r === 7 && c >= 1 && c <= 5) return { type: CELL_TYPE.HOME_LANE, color: 'red', homeLaneIndex: c - 1 };
  if (c === 7 && r >= 1 && r <= 5) return { type: CELL_TYPE.HOME_LANE, color: 'green', homeLaneIndex: r - 1 };
  if (r === 7 && c >= 9 && c <= 13) return { type: CELL_TYPE.HOME_LANE, color: 'yellow', homeLaneIndex: 13 - c };
  if (c === 7 && r >= 9 && r <= 13) return { type: CELL_TYPE.HOME_LANE, color: 'blue', homeLaneIndex: 13 - r };

  // Bases
  if (r <= 5 && c <= 5) return { type: CELL_TYPE.BASE, color: 'red' };
  if (r <= 5 && c >= 9) return { type: CELL_TYPE.BASE, color: 'green' };
  if (r >= 9 && c >= 9) return { type: CELL_TYPE.BASE, color: 'yellow' };
  if (r >= 9 && c <= 5) return { type: CELL_TYPE.BASE, color: 'blue' };

  // Main Track
  const trackIdx = CLASSIC_TRACK_COORDS.findIndex(coord => coord.row === r && coord.col === c);
  if (trackIdx !== -1) {
    const isSafe = CLASSIC_SAFE_INDICES.includes(trackIdx);
    let isStart = false;
    let color = null;
    if (trackIdx === 0) { isStart = true; color = 'red'; }
    else if (trackIdx === 13) { isStart = true; color = 'green'; }
    else if (trackIdx === 26) { isStart = true; color = 'yellow'; }
    else if (trackIdx === 39) { isStart = true; color = 'blue'; }

    return {
      type: isStart ? CELL_TYPE.START : (isSafe ? CELL_TYPE.SAFE : CELL_TYPE.TRACK),
      trackIndex: trackIdx,
      isSafe,
      isStart,
      color
    };
  }

  return { type: CELL_TYPE.EMPTY };
}

// ==========================================
// EXTENDED 6-PLAYER BOARD LAYOUT (Trig Math)
// ==========================================
// Symmetrical 6-sector hexagonal geometry on 1000x1000 canvas
export const EXTENDED_COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
const SECTOR_COUNT = 6;
const TRACK_PER_SECTOR = 12; // 72 total track cells
export const EXTENDED_TOTAL_TRACK = SECTOR_COUNT * TRACK_PER_SECTOR; // 72

// Safe indices: start square of each sector + safe star in each sector
export const EXTENDED_SAFE_INDICES = [
  0, 7,      // Red
  12, 19,    // Blue
  24, 31,    // Green
  36, 43,    // Yellow
  48, 55,    // Purple
  60, 67     // Orange
];

export function buildExtendedBoardData() {
  const cx = 500;
  const cy = 500;
  const R_center = 85;
  const R_inner = 135;
  const R_track_mid = 250;
  const R_track_outer = 370;
  const R_base_center = 425;

  const sectors = [];
  const trackCells = [];
  const colorConfigs = {};

  // For each of the 6 sectors (at angles 0°, 60°, 120°, 180°, 240°, 300°)
  EXTENDED_COLORS.forEach((color, sectorIdx) => {
    // Sector main angle (radians)
    const baseAngleDeg = sectorIdx * 60 - 90; // Top is 0 (-90 deg)
    const baseRad = (baseAngleDeg * Math.PI) / 180;

    // Home base center
    const baseCenterX = cx + R_base_center * Math.cos(baseRad);
    const baseCenterY = cy + R_base_center * Math.sin(baseRad);

    // 4 base piece pocket coordinates
    const pocketOffset = 26;
    const basePockets = [
      { x: baseCenterX - pocketOffset, y: baseCenterY - pocketOffset },
      { x: baseCenterX + pocketOffset, y: baseCenterY - pocketOffset },
      { x: baseCenterX - pocketOffset, y: baseCenterY + pocketOffset },
      { x: baseCenterX + pocketOffset, y: baseCenterY + pocketOffset }
    ];

    // Home lane: 5 cells heading inward from R_track_mid to R_inner
    const homeLaneCoords = [];
    const laneSteps = 5;
    for (let step = 0; step < laneSteps; step++) {
      const r = R_track_mid - ((R_track_mid - R_inner) / (laneSteps + 1)) * (step + 1);
      homeLaneCoords.push({
        x: cx + r * Math.cos(baseRad),
        y: cy + r * Math.sin(baseRad),
        index: step,
        color
      });
    }

    // Target finish spot in central hexagon
    const targetCoord = {
      x: cx + (R_inner * 0.45) * Math.cos(baseRad),
      y: cy + (R_inner * 0.45) * Math.sin(baseRad)
    };

    // Track sector coordinates: 12 cells per sector
    // 5 cells outward on left edge of arm, 2 cells at corner/tip, 5 cells inward on right edge
    const sectorTrackCoords = [];
    const startIndex = sectorIdx * TRACK_PER_SECTOR;
    const armAngularHalfWidth = (18 * Math.PI) / 180; // half-width in angle

    for (let c = 0; c < TRACK_PER_SECTOR; c++) {
      const globalIdx = startIndex + c;
      let r, ang;
      if (c < 5) {
        // Outward along incoming side
        const t = c / 4;
        r = R_inner + t * (R_track_outer - R_inner);
        ang = baseRad - armAngularHalfWidth * (1 - t * 0.2);
      } else if (c === 5 || c === 6) {
        // Outer tip turn
        r = R_track_outer + 8;
        ang = baseRad + (c === 5 ? -armAngularHalfWidth * 0.5 : armAngularHalfWidth * 0.5);
      } else {
        // Inward along returning side
        const t = (c - 7) / 4;
        r = R_track_outer - t * (R_track_outer - R_inner);
        ang = baseRad + armAngularHalfWidth * (0.8 + t * 0.2);
      }

      const isSafe = EXTENDED_SAFE_INDICES.includes(globalIdx);
      const isStart = c === 0;

      const cellData = {
        index: globalIdx,
        x: cx + r * Math.cos(ang),
        y: cy + r * Math.sin(ang),
        isSafe,
        isStart,
        color: isStart ? color : null,
        sectorIndex: sectorIdx
      };

      sectorTrackCoords.push(cellData);
      trackCells.push(cellData);
    }

    colorConfigs[color] = {
      startIndex,
      homeEntryIndex: (startIndex + TRACK_PER_SECTOR - 1) % EXTENDED_TOTAL_TRACK,
      homeLaneCoords,
      targetCoord,
      basePockets,
      baseCenter: { x: baseCenterX, y: baseCenterY },
      baseRadius: 65,
      angleDeg: baseAngleDeg
    };

    sectors.push({
      color,
      sectorIndex: sectorIdx,
      angleDeg: baseAngleDeg,
      baseCenter: { x: baseCenterX, y: baseCenterY }
    });
  });

  return {
    cx,
    cy,
    R_center,
    R_inner,
    R_base_center,
    sectors,
    trackCells,
    colorConfigs
  };
}
