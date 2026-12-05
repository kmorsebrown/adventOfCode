import {
  formatData,
  partOne,
  partTwo,
  getMinSeqNum,
  testSequence,
  testCharIndex,
  formatDataPartTwo,
} from './Day04.js';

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
  const mockInputPartTwo = [
    'rro??',
    '?g',
    '?g???',
    '??r?????',
    '??g?',
    '??',
    'yy?v?o',
    '???v',
    'b?g??',
    '?y??v?or',
    '????r?o',
    '??',
    '?????',
    '?r??v?r',
  ];
  describe('formatData', () => {
    it('Formats the data into an array', async () => {
      const args = new URL('./Day04TestData.txt', import.meta.url).pathname;
      const actual = await formatData(args);
      expect(actual).toEqual(mockInput);
    });
  });
  describe('formatDataPartTwo', () => {
    it('Formats the data into an array', () => {
      const actual = formatDataPartTwo(mockInputPartTwo);
      expect(actual).toEqual(
        'rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r'
      );
    });
  });
  describe('testSequence', () => {
    it('returns true when sequence works', () => {
      const actual = testSequence('ovyvo', 'o??v???y');
      expect(actual).toBe(true);
    });
    it('returns true for sequence rgb in barcode rgbrgbrgbr', () => {
      const actual = testSequence('rgb', 'rgbrgbrgbr');
      expect(actual).toBe(true);
    });
    it('returns false when sequence does not work', () => {
      const actual = testSequence('ovyv', 'o??v???y');
      expect(actual).toBe(false);
    });
    it('returns true for sequence bgyb in barcode ????bgy', () => {
      const actual = testSequence('bgyb', '????bgy');
      expect(actual).toBe(true);
    });
  });
  describe('testCharIndex', () => {
    it('returns true when char index and seq length are correct', () => {
      const actual = testCharIndex('b', '??b?', '??bg?v??');
      expect(actual).toBe(true);
    });
    it('returns false when char index does not work', () => {
      const actual = testCharIndex('v', '??v?', '??bg?v??');
      expect(actual).toBe(false);
    });
    it('returns false when seq length is incorrect', () => {
      const actual = testCharIndex('b', '??b', '??bg?v??');
      expect(actual).toBe(false);
    });
    it('returns false when seq length is incorrect and char index is incorrect', () => {
      const actual = testCharIndex('o', '??o', 'o??v???y');
      expect(actual).toBe(false);
    });
  });
  describe('getMinSeqNum', () => {
    it('Returns 3 for rgbrgbrgbr', async () => {
      const actual = await getMinSeqNum('rgbrgbrgbr');
      expect(actual).toEqual(3); //rgb
    });
    it('Returns 2 for ?rv', async () => {
      const actual = await getMinSeqNum('?rv');
      expect(actual).toEqual(2); //vr
    });
    it('Returns 5 for o??v???y', async () => {
      const actual = await getMinSeqNum('o??v???y');
      expect(actual).toEqual(5); //possible ex: ovyvo
    });
    it('Returns 4 for ??bg?v??', async () => {
      const actual = await getMinSeqNum('??bg?v??');
      expect(actual).toEqual(4); //possible ex: bvbg
    });
    it('Returns 1 for ??b?????', async () => {
      const actual = await getMinSeqNum('??b?????');
      expect(actual).toEqual(1); //b
    });
    it('Returns 1 for ???', async () => {
      const actual = await getMinSeqNum('???');
      expect(actual).toEqual(1); //literally any color
    });
    it('Returns 2 for go', async () => {
      const actual = await getMinSeqNum('go');
      expect(actual).toEqual(2); //go
    });
    it('Returns 5 for ?yboyg', async () => {
      const actual = await getMinSeqNum('?yboyg');
      expect(actual).toEqual(5); //gyboy
    });
    it('Returns 8 for rrrrrrrb', async () => {
      const actual = await getMinSeqNum('rrrrrrrb');
      expect(actual).toEqual(8); //rrrrrrrb
    });
    it('Returns 3 for ????bgy', async () => {
      const actual = await getMinSeqNum('????bgy');
      expect(actual).toEqual(3); //ybg
    });
    it('Returns 4 for o?rr???', async () => {
      const actual = await getMinSeqNum('o?rr???');
      expect(actual).toEqual(4); //orrr
    });
    it('Returns 2 for bvb', async () => {
      const actual = await getMinSeqNum('bvb');
      expect(actual).toEqual(2); //bv
    });
    it('Returns 5 for gbbrgg', async () => {
      const actual = await getMinSeqNum('gbbrgg');
      expect(actual).toEqual(5); //gbbrg
    });
    it('Returns 4 for ygory', async () => {
      const actual = await getMinSeqNum('ygory');
      expect(actual).toEqual(4); //ygor
    });
  });
  describe('partOne', () => {
    it('returns the total number of instructions required to produce every barcode', async () => {
      const actual = await partOne(mockInput);
      expect(actual).toEqual(16);
    });
  });
  describe('partTwo', () => {
    it('returns the minimum instruction required to produce long barcode', async () => {
      const actual = await partTwo(mockInputPartTwo);
      expect(actual).toEqual(16);
    });
  });
});
