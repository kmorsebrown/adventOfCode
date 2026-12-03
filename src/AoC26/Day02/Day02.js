import { getData } from '../../Utils/globalFunctions.js';
import { createSolver } from '../../Utils/createSolver.js';

// https://adventofcode.com/2026/day/02

const WAYPOINT_ORDER = ['r', 'o', 'y', 'g', 'b', 'v'];

// DAY=2 npm run 2026
const formatData = async (filepath) => {
  const data = await getData(filepath);
  return data.split('');
};

const distanceBetweenWaypoints = (a, b) => {
  const aIndex = WAYPOINT_ORDER.indexOf(a);
  const bIndex = WAYPOINT_ORDER.indexOf(b);
  if (aIndex == bIndex) {
    return WAYPOINT_ORDER.length;
  }

  if (aIndex < bIndex) {
    return WAYPOINT_ORDER.indexOf(b) - WAYPOINT_ORDER.indexOf(a);
  }

  if (aIndex > bIndex) {
    return (
      WAYPOINT_ORDER.length -
      Math.abs(WAYPOINT_ORDER.indexOf(b) - WAYPOINT_ORDER.indexOf(a))
    );
  }
};

const getDistance = (program, startPosition) => {
  const distances = new Map();

  let totalDistance = distanceBetweenWaypoints(startPosition, program[0]);

  console.log(
    `Starting at ${startPosition}, moving to ${program[0]}: ${totalDistance}}`
  );
  for (let i = 0; i < program.length - 1; i++) {
    const a = program[i];
    const b = program[i + 1];

    let distance = 0;

    console.log(`Calculating distance between ${a} and ${b}`);

    if (distances.has(`${a}${b}`)) {
      distance = distances.get(`${a}${b}`);
      console.log(
        `Distance between ${a} and ${b} already calculated: ${distance}`
      );
    } else {
      distance = distanceBetweenWaypoints(a, b);
      distances.set(`${a}${b}`, distance);
      console.log(`Distance between ${a} and ${b} calculated: ${distance}`);
    }

    totalDistance += distance;

    console.log(`Total distance so far: ${totalDistance}`);
  }

  return totalDistance;
};

// Part One

const partOne = async (input) => {
  return getDistance(input, 'r');
};

// Part Two
const partTwo = async (input) => {
  return 'TK';
};

const solve = createSolver(formatData, partOne, partTwo, '02', import.meta.url);

export {
  solve,
  formatData,
  partOne,
  partTwo,
  distanceBetweenWaypoints,
  getDistance,
};
