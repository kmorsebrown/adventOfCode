import {
  formatData,
  partOne,
  partTwo,
  findCounts,
  findThreeMostCommon,
} from './Day01.js';

// npm test -- src/AoC26/Day01/Day01.spec.js

describe('Day01', () => {
  const mockInput = [
    57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
    43, 76,
  ];
  describe('formatData', () => {
    it('Formats the data into an array', async () => {
      const args = new URL('./Day01TestData.txt', import.meta.url).pathname;
      const actual = await formatData(args);
      expect(actual).toEqual(mockInput);
    });
  });
  describe('findCounts', () => {
    it('Counts the number of times each id appears in the array', async () => {
      const actual = findCounts(mockInput);
      expect(actual).toEqual(
        new Map([
          [57, 6],
          [55, 1],
          [76, 4],
          [78, 3],
          [45, 2],
          [43, 5],
        ])
      );
    });
  });

  describe('findThreeMostCommon', () => {
    it('Finds the three most common ids', async () => {
      const input = new Map([
        [57, 6],
        [55, 1],
        [76, 4],
        [78, 3],
        [45, 2],
        [43, 5],
      ]);
      const actual = findThreeMostCommon(input);
      expect(actual).toEqual([57, 43, 76]);
    });
  });
  describe('partOne', () => {
    it('Multiplies the three most common ids in the array together', async () => {
      const args = mockInput;
      const actual = await partOne(args);
      expect(actual).toEqual(186276);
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
