import { describe, it, expect } from 'vitest';
import {
  CLASSIC_TRACK_COORDS,
  CLASSIC_SAFE_INDICES,
  buildClassicBoardGrid,
  buildExtendedBoardData,
  EXTENDED_SAFE_INDICES,
  EXTENDED_TOTAL_TRACK
} from '../src/game/boardLayouts.js';
import { CELL_TYPE } from '../src/game/constants.js';

describe('Board Layouts and Geometry', () => {
  it('classic board has 15x15 grid dimensions with valid cell metadata', () => {
    const grid = buildClassicBoardGrid();
    expect(grid.length).toBe(15);
    grid.forEach(row => {
      expect(row.length).toBe(15);
    });

    // Check center target cells
    expect(grid[7][6].type).toBe(CELL_TYPE.CENTER);
    expect(grid[7][6].color).toBe('red');
    expect(grid[6][7].color).toBe('green');
    expect(grid[7][8].color).toBe('yellow');
    expect(grid[8][7].color).toBe('blue');

    // Check Home Lanes
    expect(grid[7][1].type).toBe(CELL_TYPE.HOME_LANE);
    expect(grid[7][1].color).toBe('red');
  });

  it('classic track has exactly 52 cells connected in a loop', () => {
    expect(CLASSIC_TRACK_COORDS.length).toBe(52);
    // Red start is at (6, 1)
    expect(CLASSIC_TRACK_COORDS[0]).toEqual({ row: 6, col: 1 });
    // Green start is at (1, 8)
    expect(CLASSIC_TRACK_COORDS[13]).toEqual({ row: 1, col: 8 });
    // Yellow start is at (8, 13)
    expect(CLASSIC_TRACK_COORDS[26]).toEqual({ row: 8, col: 13 });
    // Blue start is at (13, 6)
    expect(CLASSIC_TRACK_COORDS[39]).toEqual({ row: 13, col: 6 });
  });

  it('classic board defines 8 safe squares (4 starts + 4 stars)', () => {
    expect(CLASSIC_SAFE_INDICES.length).toBe(8);
    expect(CLASSIC_SAFE_INDICES).toEqual([0, 8, 13, 21, 26, 34, 39, 47]);
  });

  it('extended board layout builds symmetrical 6 sectors with 72 track cells', () => {
    const extended = buildExtendedBoardData();
    expect(extended.sectors.length).toBe(6);
    expect(extended.trackCells.length).toBe(72);
    expect(EXTENDED_TOTAL_TRACK).toBe(72);
    expect(EXTENDED_SAFE_INDICES.length).toBe(12);

    // Each color has defined base pockets, home lanes and start index
    ['red', 'blue', 'green', 'yellow', 'purple', 'orange'].forEach(color => {
      const cfg = extended.colorConfigs[color];
      expect(cfg).toBeDefined();
      expect(cfg.basePockets.length).toBe(4);
      expect(cfg.homeLaneCoords.length).toBe(5);
      expect(typeof cfg.startIndex).toBe('number');
    });
  });
});
