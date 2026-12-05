import { getData } from '../../Utils/globalFunctions.js';
import { createSolver } from '../../Utils/createSolver.js';

// https://adventofcode.com/2026/day/04

// DAY=4 npm run 2026
const formatData = async (filepath) => {
  const data = await getData(filepath);
  return data.split('\n');
};

const formatDataPartTwo = (input) => {
  return input.join('');
};

const testSequence = (sequence, barcode) => {
  const b_len = barcode.length;
  const s_len = sequence.length;
  const testBarcode = sequence.repeat(Math.ceil(b_len / s_len)).slice(0, b_len);

  for (let i = 0; i < barcode.length; i++) {
    if (barcode[i] === '?') {
      continue;
    }

    if (barcode[i] === testBarcode[i]) {
      continue;
    } else {
      return false;
    }
  }

  return true;
};

const testCharIndex = (char, sequence, barcode) => {
  const regex = new RegExp(char, 'g');
  const b_len = barcode.length;
  const s_len = sequence.length;
  const testBarcode = sequence.repeat(Math.ceil(b_len / s_len)).slice(0, b_len);

  const testIndexes = Array.from(
    testBarcode.matchAll(regex).map((match) => match.index)
  );

  if (testIndexes.every((i) => barcode[i] === '?')) {
    return false;
  }

  if (testIndexes.every((i) => barcode[i] === char || barcode[i] === '?')) {
    return true;
  }

  return false;
};

// shortest sequence of instructions possible to produce the barcode
// ? can be any color (r,o,y,g,b,v)

const getMinSeqNum = (barcode) => {
  const uniqueCharacters = new Set(barcode.split(''));
  let sequence = '';

  const legibleColors = [...uniqueCharacters].filter((item) => item !== '?');

  if (legibleColors.length < 2) {
    // barcode has 0 or 1 legible colors
    return 1;
  } else {
    // barcode as 2+ legible colors
    let min = legibleColors.length;
    const max = barcode.length;

    sequence = '?'.repeat(min - 1);

    while (testSequence(sequence, barcode) === false && sequence.length < max) {
      sequence = '?'.repeat(sequence.length);
      sequence += '?';
      for (let i = 0; i < sequence.length; i++) {
        if (barcode[i] != '?') {
          let newSequence =
            sequence.substring(0, i) + barcode[i] + sequence.substring(i + 1);
          sequence = newSequence;
          continue;
        }
        for (const char of legibleColors) {
          let newSequence =
            sequence.substring(0, i) + char + sequence.substring(i + 1);
          if (testCharIndex(char, newSequence, barcode)) {
            sequence = newSequence;
            break;
          }
        }
      }
    }
    return sequence.length;
  }
};

// Part One
const partOne = async (input) => {
  let sum = 0;
  for (const barcode of input) {
    sum += getMinSeqNum(barcode);
  }
  return sum;
};

// Part Two
const partTwo = async (input) => {
  const megaBarcode = formatDataPartTwo(input);
  return getMinSeqNum(megaBarcode);
};

const solve = createSolver(formatData, partOne, partTwo, '04', import.meta.url);

export {
  solve,
  formatData,
  partOne,
  partTwo,
  getMinSeqNum,
  testSequence,
  testCharIndex,
  formatDataPartTwo,
};
