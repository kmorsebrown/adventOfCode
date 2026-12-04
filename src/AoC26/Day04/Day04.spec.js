import { formatData, partOne, partTwo, getMinSeqNum } from './Day04.js';

// npm test -- src/AoC26/Day04/Day04.spec.js

describe('Day04', () => {
  const mockInput = [
    'rgbrgbrgbr',
    '?rv',
    'o??v???y',
    '??bg?v??',
    '??b?????',
    '???',
  ];
  describe('formatData', () => {
    it('Formats the data into an array', async () => {
      const args = new URL('./Day04TestData.txt', import.meta.url).pathname;
      const actual = await formatData(args);
      expect(actual).toEqual(mockInput);
    });
  });
  describe('getMinSeqNum', () => {
    it('Returns 3 for rgbrgbrgbr', async () => {
      const actual = await getMinSeqNum('rgbrgbrgbr');
      expect(actual).toEqual(3);
    });
    it.skip('Returns 2 for ?rv', async () => {
      const actual = await getMinSeqNum('?rv');
      expect(actual).toEqual(2);
    });
    it.skip('Returns 5 for o??v???y', async () => {
      const actual = await getMinSeqNum('o??v???y');
      expect(actual).toEqual(5);
    });
    it.skip('Returns 4 for ??bg?v??', async () => {
      const actual = await getMinSeqNum('??bg?v??');
      expect(actual).toEqual(4);
    });
    it.skip('Returns 1 for ??b?????', async () => {
      const actual = await getMinSeqNum('??b?????');
      expect(actual).toEqual(1);
    });
    it('Returns 1 for ???', async () => {
      const actual = await getMinSeqNum('???');
      expect(actual).toEqual(1);
    });
  });
  describe.skip('partOne', () => {
    it('returns the total number of instructions required to produce every barcode', async () => {
      const actual = await partOne(mockInput);
      expect(actual).toEqual(16);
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
