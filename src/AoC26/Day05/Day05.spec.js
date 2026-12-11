import {
  formatData,
  partOne,
  partTwo,
  parseCommand,
  parseCommandSequence,
  parseCommandPart2,
} from './Day05.js';

// npm test -- src/AoC26/Day05/Day05.spec.js

describe('Day05', () => {
  const mockInput = ['9', '*9', '/2', '1->9', 'oct', 'bksp'];
  describe('formatData', () => {
    it('Formats the data into an array', async () => {
      const args = new URL('./Day05TestData.txt', import.meta.url).pathname;
      const actual = await formatData(args);
      expect(actual).toEqual(mockInput);
    });
  });
  describe('parseCommand', () => {
    it.each([
      [0, '3', 3],
      [3, '3', 33],
      [0, '*11', 0],
      [123, '*11', 1353],
      [118, '/7', 16],
      [16, '/7', 2],
      [101, '1->8', 808],
      [0, '0->8', 8],
      [123, 'oct', 173],
      [173, 'oct', 255],
      [26, 'bksp', 2],
      [2, 'bksp', 0],
    ])('%d + [%s] => %d', (displayed, command, expected) => {
      const actual = parseCommand(displayed, command);
      expect(actual).toEqual(expected);
    });
  });
  describe('parseCommandSequence', () => {
    it.each([
      [[], 0],
      [['9', 'oct', 'bksp'], 1],
      [['9', '/2', '/2'], 2],
      [['9', '/2'], 4],
      [['9', 'oct', '/2'], 5],
      [['9', '*9', 'bksp'], 8],
      [['9'], 9],
      [['9', 'oct'], 11],
      [['9', 'oct', 'oct'], 13],
      [['9', '/2', '*9'], 36],
      [['9', '*9', '/2'], 40],
      [['9', '9', '/2'], 49],
      [['9', '*9'], 81],
      [['9', '*9', '1->9'], 89],
      [['9', '9'], 99],
      [['9', 'oct', '9'], 119],
      [['9', '*9', 'oct'], 121],
      [['9', '9', 'oct'], 143],
      [['9', '*9', '*9'], 729],
      [['9', '*9', '9'], 819],
      [['9', '9', '*9'], 891],
      [['9', '9', '9'], 999],
    ])('pressing buttons %o returns %d', (commands, expected) => {
      const actual = parseCommandSequence(commands);
      expect(actual).toEqual(expected);
    });
  });
  describe('parseCommandPart2', () => {
    it.each([
      [4096, '*2', 8192],
      [8192, '*2', 8192],
    ])('%d + [%s] => %d', (displayed, command, expected) => {
      const actual = parseCommandPart2(displayed, command);
      expect(actual).toEqual(expected);
    });
  });
  describe('partOne', () => {
    it('Returns the sum of all numbers reachable with at most 3 button presses', async () => {
      const actual = await partOne(mockInput);
      expect(actual).toEqual(4268);
    });
  });
  describe('partTwo', () => {
    it('Returns the sum of all numbers reachable with any number of button presses', async () => {
      const actual = await partTwo(mockInput);
      expect(actual).toEqual(35332647);
    });
  });
});
