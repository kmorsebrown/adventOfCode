import { formatData, partOne, partTwo } from './Day05.js';

// npm test -- src/AoC26/Day05/Day05.spec.js

describe('Day05', () => {
  const mockInput = [];
  describe.skip('formatData', () => {
    it('Formats the data into an array', async () => {
      const args = new URL('./Day05TestData.txt', import.meta.url).pathname;
      const actual = await formatData(args);
      expect(actual).toEqual(mockInput);
    });
  });
  describe.skip('partOne', () => {
    it('TK', async () => {
      const args = [];
      const actual = await partOne(args);
      expect(actual).toEqual(0);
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
