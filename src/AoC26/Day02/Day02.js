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

  for (let i = 0; i < program.length - 1; i++) {
    const a = program[i];
    const b = program[i + 1];
    let distance = 0;

    if (distances.has(`${a}${b}`)) {
      distance = distances.get(`${a}${b}`);
    } else {
      distance = distanceBetweenWaypoints(a, b);
      distances.set(`${a}${b}`, distance);
    }

    totalDistance += distance;
  }

  return totalDistance;
};

// Part One

const partOne = async (input) => {
  return getDistance(input, 'r');
};

// Part Two

// rearrange the colors in the robot's program so that each color causes the robot to move as far as possible
const reArrangeProgram = (program, start) => {
  let newProgram = [];
  let remainingProgram = [...program];

  for (let i = 0; i < program.length; i++) {
    const currentPosition = i === 0 ? start : newProgram[i - 1];

    const remainingColors = Array.from(new Set(remainingProgram));

    // sort remaining colors based on distance from current position
    const sortedColors = remainingColors.sort((a, b) => {
      return (
        distanceBetweenWaypoints(currentPosition, b) -
        distanceBetweenWaypoints(currentPosition, a)
      );
    });

    newProgram.push(sortedColors[0]);
    remainingProgram.splice(remainingProgram.indexOf(sortedColors[0]), 1);
  }

  return newProgram;
};

const partTwo = async (input) => {
  return getDistance(reArrangeProgram(input, 'r'), 'r');
};

const solve = createSolver(formatData, partOne, partTwo, '02', import.meta.url);

export {
  solve,
  formatData,
  partOne,
  partTwo,
  distanceBetweenWaypoints,
  getDistance,
  reArrangeProgram,
};
