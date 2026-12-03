import {
  formatData,
  partOne,
  partTwo,
  distanceBetweenWaypoints,
  getDistance,
  reArrangeProgram,
} from './Day02.js';

// npm test -- src/AoC26/Day02/Day02.spec.js

describe('Day02', () => {
  const mockInput = ['o', 'b', 'b', 'v', 'b'];
  describe('formatData', () => {
    it('Formats the data into an array', async () => {
      const args = new URL('./Day02TestData.txt', import.meta.url).pathname;
      const actual = await formatData(args);
      expect(actual).toEqual(mockInput);
    });
  });
  describe('distanceBetweenWaypoints', () => {
    it('returns the distance between waypoints r and o', async () => {
      const actual = distanceBetweenWaypoints('r', 'o');
      expect(actual).toEqual(1);
    });
    it('returns the distance between waypoints r and r', async () => {
      const actual = distanceBetweenWaypoints('r', 'r');
      expect(actual).toEqual(6);
    });
    it('returns the distance between waypoints o and b', async () => {
      const actual = distanceBetweenWaypoints('o', 'b');
      expect(actual).toEqual(3);
    });
    it('returns the distance between waypoints b and v', async () => {
      const actual = distanceBetweenWaypoints('b', 'v');
      expect(actual).toEqual(1);
    });
    it('returns the distance between waypoints v and b', async () => {
      const actual = distanceBetweenWaypoints('v', 'b');
      expect(actual).toEqual(5);
    });
  });

  describe('getDistance', () => {
    it('returns the distance of the program roygbv', async () => {
      const actual = getDistance(['r', 'o', 'y', 'g', 'b', 'v'], 'r');
      expect(actual).toEqual(11);
    });
    it('returns the distance of the program vbgyor', async () => {
      const actual = getDistance(['n', 'b', 'g', 'y', 'o', 'r'], 'r');
      expect(actual).toEqual(30);
    });
    it('returns the distance of the program vvvvvv', async () => {
      const actual = getDistance(['v', 'v', 'v', 'v', 'v', 'v'], 'r');
      expect(actual).toEqual(35);
    });
  });
  describe('partOne', () => {
    it('returns the distance of the program', async () => {
      const actual = await partOne(mockInput);
      expect(actual).toEqual(16);
    });
  });
  describe('reArrangeProgram', () => {
    it('re-arranges program rybryb', () => {
      const actual = reArrangeProgram(['r', 'y', 'b', 'r', 'y', 'b'], 'r');
      expect(actual).toEqual(['r', 'r', 'b', 'b', 'y', 'y'], 'r');
    });
    it('re-arranges program vrvbvg', () => {
      const actual = reArrangeProgram(['v', 'r', 'v', 'b', 'v', 'g'], 'r');
      expect(actual).toEqual(['r', 'v', 'v', 'v', 'b', 'g']);
    });
  });
  describe('partTwo', () => {
    it('calculates re-arranged distance of program rybryb', async () => {
      const actual = await partTwo(['r', 'r', 'b', 'b', 'y', 'y']);
      expect(actual).toEqual(32);
    });
    it('calculates re-arranged distance of program vrvbvg', async () => {
      const actual = await partTwo(['v', 'r', 'v', 'b', 'v', 'g']);
      expect(actual).toEqual(33);
    });
    it('calculates re-arranged distance of program groovyyoyo', async () => {
      const actual = await partTwo([
        'g',
        'r',
        'o',
        'o',
        'v',
        'y',
        'y',
        'o',
        'y',
        'o',
      ]);
      expect(actual).toEqual(55);
    });
    it('calculates re-arranged distance of program roygbvroygbvroygbv', async () => {
      const actual = await partTwo([
        'r',
        'o',
        'y',
        'g',
        'b',
        'v',
        'r',
        'o',
        'y',
        'g',
        'b',
        'v',
        'r',
        'o',
        'y',
        'g',
        'b',
        'v',
      ]);
      expect(actual).toEqual(103);
    });
  });
});
