import { getData } from '../../Utils/globalFunctions.js';
import { createSolver } from '../../Utils/createSolver.js';

// https://adventofcode.com/2026/day/05

// DAY=5 npm run 2026
const formatData = async (filepath) => {
  const data = await getData(filepath);
  return data;
};

// Part One

const partOne = async (input) => {
  return 'TK';
};

// Part Two
const partTwo = async (input) => {
  return 'TK';
};

const solve = createSolver(formatData, partOne, partTwo, '05', import.meta.url);

export { solve, formatData, partOne, partTwo };
