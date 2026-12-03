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
    console.log('tree', tree);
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
const partTwo = async (input) => {
  return 'TK';
};

const solve = createSolver(formatData, partOne, partTwo, '03', import.meta.url);

export { solve, formatData, partOne, partTwo, findAllTrees };
