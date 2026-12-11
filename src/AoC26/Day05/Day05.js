import { getData } from '../../Utils/globalFunctions.js';
import { createSolver } from '../../Utils/createSolver.js';
import { sum, getAllPermutationsWithRepititions } from '../../Utils/maths.js';

// https://adventofcode.com/2026/day/05

// DAY=5 npm run 2026
const formatData = async (filepath) => {
  const data = await getData(filepath);
  return data.replace(/[\[\]']+/g, '').split(' ');
};

const INIT_VALUE = 0;

// Part One

const parseCommand = (displayedValue, command) => {
  // command is only digits
  if (/^\d+$/.test(command)) {
    return displayedValue === 0
      ? Number(command)
      : Number(`${displayedValue}${command}`);
  }

  if (command.startsWith('*')) {
    const digit = command.replace(/\D/g, '');
    return displayedValue * Number(digit);
  }

  if (command.startsWith('/')) {
    const digit = command.replace(/\D/g, '');
    return Math.floor(displayedValue / Number(digit));
  }

  if (command.includes('->')) {
    const digits = command.split('->');
    const newValue = `${displayedValue}`.replaceAll(digits[0], digits[1]);
    return Number(newValue);
  }

  if (command === 'oct') {
    return Number(displayedValue.toString(8));
  }

  if (command === 'bksp') {
    const stringified = `${displayedValue}`;
    return stringified.length === 1 ? 0 : Number(stringified.slice(0, -1));
  }
};

const parseCommandPart2 = (displayedValue, command) => {
  let newValue = 0;
  // command is only digits
  if (/^\d+$/.test(command)) {
    displayedValue === 0
      ? (newValue = Number(command))
      : (newValue = Number(`${displayedValue}${command}`));
  } else if (command.startsWith('*')) {
    const digit = command.replace(/\D/g, '');
    newValue = displayedValue * Number(digit);
  } else if (command.startsWith('/')) {
    const digit = command.replace(/\D/g, '');
    newValue = Math.floor(displayedValue / Number(digit));
  } else if (command.includes('->')) {
    const digits = command.split('->');
    newValue = Number(`${displayedValue}`.replaceAll(digits[0], digits[1]));
  } else if (command === 'oct') {
    newValue = Number(displayedValue.toString(8));
  } else if (command === 'bksp') {
    const stringified = `${displayedValue}`;
    stringified.length === 1
      ? (newValue = 0)
      : (newValue = Number(stringified.slice(0, -1)));
  }

  const numDigits = (Math.log(newValue) * Math.LOG10E + 1) | 0;
  if (numDigits > 4) {
    return displayedValue;
  }

  return newValue;
};

const parseCommandSequence = (commands) => {
  let value = INIT_VALUE;
  for (let i = 0; i < commands.length; i++) {
    const newValue = parseCommand(value, commands[i]);
    value = newValue;
  }
  return value;
};

const partOne = async (input) => {
  const allCombos = getAllPermutationsWithRepititions(input, 3, true);

  const uniqueNumbers = new Set();

  for (const combo of allCombos) {
    const value = parseCommandSequence(combo);
    if (typeof value === 'number' && !uniqueNumbers.has(value)) {
      uniqueNumbers.add(value);
    }
  }
  return sum([...uniqueNumbers]);
};

// Part Two
const partTwo = async (input) => {
  const uniqueNumbers = new Set();

  const getPerm = function (currentVal, nextCommand) {
    let nextVal = currentVal;
    if (nextCommand !== '') {
      const possibleVal = parseCommandPart2(currentVal, nextCommand);
      if (uniqueNumbers.has(possibleVal)) {
        return;
      } else if (typeof possibleVal === 'number') {
        uniqueNumbers.add(possibleVal);
        nextVal = possibleVal;
      }
    }

    for (var i = 0; i < input.length; i++) {
      getPerm(nextVal, input[i]);
    }
  };

  getPerm(0, '');

  return sum([...uniqueNumbers]);

  // return maxButtonPressReached(9999, ['9', '*9', '/2', '1->9', 'oct', 'bksp']);
};

const solve = createSolver(formatData, partOne, partTwo, '05', import.meta.url);

export {
  solve,
  formatData,
  partOne,
  partTwo,
  parseCommand,
  parseCommandSequence,
  parseCommandPart2,
};
