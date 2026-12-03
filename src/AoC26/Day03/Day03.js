import { getData } from '../../Utils/globalFunctions.js';
import { createSolver } from '../../Utils/createSolver.js';
import {
  arrayifyGrid,
  getCoordinatesForAllMatches,
} from '../../Utils/grids.js';

// https://adventofcode.com/2026/day/03

// DAY=3 npm run 2026
const formatData = async (filepath) => {
  const data = await getData(filepath);
  return data.split('\n');
};

// Part One

// count the number of times that four trees (#) occur
// exactly at the four corners of a grid-aligned square

const findAllTrees = (grid) => {
  const arrayifiedGrid = arrayifyGrid(grid, '');
  const treeCoords = getCoordinatesForAllMatches(arrayifiedGrid, '#');
  return treeCoords;
};

const partOne = async (input) => {
  const treeCoords = findAllTrees(input);
  const treeSet = new Set(treeCoords.map((tree) => `${tree.row},${tree.col}`));

  let numSquares = 0;
  for (const tree of treeCoords) {
    const { row, col } = tree;

    // find all othe trees in current row to the right of current tree
    const otherTreesInRow = treeCoords.filter(
      (t) => t.row === row && t.col > col
    );

    if (otherTreesInRow.length === 0) {
      continue;
    }

    for (const nextTree of otherTreesInRow) {
      const dist = nextTree.col - col;

      if (
        treeSet.has(`${row + dist},${col}`) &&
        treeSet.has(`${row + dist},${nextTree.col}`)
      ) {
        numSquares++;
      }
    }
  }

  return numSquares;
};

// Part Two

// count the number of times that four trees (#) occur
// exactly at the four corners of any square
// at any rotation

const partTwo = async (input) => {
  const treeCoords = findAllTrees(input);
  const treeSet = new Set(treeCoords.map((tree) => `${tree.row},${tree.col}`));

  let numSquares = 0;
  for (const tree of treeCoords) {
    console.log('tree', tree);
    const { row, col } = tree;

    // find all other trees in current row or below to right of the current tree
    const treesToRightOrBelow = treeCoords.filter(
      (t) => t.row >= row && t.col > col
    );

    if (treesToRightOrBelow.length === 0) {
      continue;
    }

    for (const nextTree of treesToRightOrBelow) {
      const hDist = nextTree.col - col;
      const vDist = nextTree.row - row;

      const tree3 = { row: nextTree.row + hDist, col: nextTree.col - vDist };
      const tree4 = { row: tree3.row - vDist, col: tree3.col - hDist };

      if (
        treeSet.has(`${tree3.row},${tree3.col}`) &&
        treeSet.has(`${tree4.row},${tree4.col}`)
      ) {
        numSquares++;
      }
    }
  }

  return numSquares;
};

const solve = createSolver(formatData, partOne, partTwo, '03', import.meta.url);

export { solve, formatData, partOne, partTwo, findAllTrees };
