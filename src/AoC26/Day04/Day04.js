import { getData } from '../../Utils/globalFunctions.js';
import { createSolver } from '../../Utils/createSolver.js';

// https://adventofcode.com/2026/day/04

// DAY=4 npm run 2026
const formatData = async (filepath) => {
  const data = await getData(filepath);
  return data.split('\n');
};

// shortest sequence of instructions possible to produce the barcode
// ? can be any color (r,o,y,g,b,v)

const getMinSeqNum = (barcode) => {
  const length = barcode.length;
  const uniqueCharacters = new Set(barcode.split(''));

  if (uniqueCharacters.has('?')) {
    // barcode has illegible colors (?)
    if (uniqueCharacters.size === 1) {
      // barcode is all illegible colors
      return 1;
    } else {
      return;
    }
  } else {
    // barcode has no illegible colors
    const regex = /^(.+?)( ?\1)+/;
    const sequence = barcode.match(regex);
    return sequence.length;
  }
};

// Part One
const partOne = async (input) => {
  return 'TK';
};

// Part Two
const partTwo = async (input) => {
  return 'TK';
};

const solve = createSolver(formatData, partOne, partTwo, '04', import.meta.url);

export { solve, formatData, partOne, partTwo, getMinSeqNum };
