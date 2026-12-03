import { formatData, partOne, partTwo, findAllTrees } from './Day03.js';

// npm test -- src/AoC26/Day03/Day03.spec.js

describe('Day03', () => {
  describe('formatData', () => {
    it('Formats the data into an array', async () => {
      const args = new URL('./Day03TestData.txt', import.meta.url).pathname;
      const actual = await formatData(args);
      expect(actual).toEqual(['#...#', '.....', '.....', '.....', '#...#']);
    });
  });
  describe('findAllTrees', () => {
    it('finds 4 trees in grid', async () => {
      const grid = ['#...#', '.....', '.....', '.....', '#...#'];
      const actual = findAllTrees(grid);
      expect(actual).toEqual([
        { row: 0, col: 0 },
        { row: 0, col: 4 },
        { row: 4, col: 0 },
        { row: 4, col: 4 },
      ]);
    });
  });
  describe('partOne', () => {
    it('counts 1 sqare', async () => {
      const oneSquareGrids = [
        ['#...#', '.....', '.....', '.....', '#...#'],
        ['.#..#', '.....', '.....', '.#..#', '.....'],
        ['.....', '.....', '.##..', '.##..', '.....'],
        ['#.###', '.##.#', '##.##', '.#.#.', '.##.#'],
      ];
      for (const grid of oneSquareGrids) {
        const actual = await partOne(grid);
        expect(actual).toEqual(1);
      }
    });
    it('counts two sqares', async () => {
      const twoSquareGrids = [
        ['#..#', '.##.', '.##.', '#..#'],
        ['#...#', '.....', '..#.#', '.....', '#.#.#'],
        [
          '#...#..',
          '.......',
          '..#...#',
          '.......',
          '#...#..',
          '.......',
          '..#...#',
        ],
        ['.##..', '.##.#', '.....', '#.##.', '..##.'],
      ];
      for (const grid of twoSquareGrids) {
        const actual = await partOne(grid);
        expect(actual).toEqual(2);
      }
    });
    it('counts five squares', async () => {
      const grid = ['#.#.#', '.....', '#.#.#', '.....', '#.#.#'];
      const actual = await partOne(grid);
      expect(actual).toEqual(5);
    });
    it('counts thirty squares', async () => {
      const grid = ['#####', '#####', '#####', '#####', '#####'];
      const actual = await partOne(grid);
      expect(actual).toEqual(30);
    });
  });
  describe.skip('partTwo', () => {
    it('TK', async () => {
      const args = [];
      const actual = await partTwo(args);
      expect(actual).toEqual(0);
    });
  });
});
