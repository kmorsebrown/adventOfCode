import { getData } from '../../Utils/globalFunctions.js';
import { createSolver } from '../../Utils/createSolver.js';

// https://adventofcode.com/2026/day/01

// DAY=1 npm run 2026
const formatData = async (filepath) => {
  let data = await getData(filepath);
  data = data.split('\n');
  return data.map((x) => Number(x));
};

/*
All of the crates, tanks, boxes, and bins are labeled with the ID number of the type of thing they contain;
the Elves have even found a list of each container's ID number (your puzzle input) for you to reference.

identify the three most common IDs in the list

What do you get if you multiply together the three IDs which appear most often?
*/

// Part One

const findCounts = (list) => {
  return list.reduce((acc, e) => acc.set(e, (acc.get(e) || 0) + 1), new Map());
};

const findThreeMostCommon = (counts) => {
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);

  return sorted.slice(0, 3).map((x) => x[0]);
};

const partOne = async (input) => {
  const counts = findCounts(input);
  const threeMostCommon = findThreeMostCommon(counts);
  return threeMostCommon.reduce((a, b) => a * b);
};

// Part Two

// What do you get if you multiply together the three IDs which appear least often?

const findThreeLeastCommon = (counts) => {
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);

  return sorted.slice(-3).map((x) => x[0]);
};

const partTwo = async (input) => {
  const counts = findCounts(input);
  const threeLeastCommon = findThreeLeastCommon(counts);
  return threeLeastCommon.reduce((a, b) => a * b);
};

const solve = createSolver(formatData, partOne, partTwo, '01', import.meta.url);

export {
  solve,
  formatData,
  partOne,
  partTwo,
  findCounts,
  findThreeMostCommon,
  findThreeLeastCommon,
};
