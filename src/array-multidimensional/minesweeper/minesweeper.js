/*
Create a function `sweep` which takes a grid and two numbers as parameters :
* grid : a minesweeper matrix where 0 are empty cells and 1 are bombs. The width and height of the grid can vary.
* row : the vertical coordinate of the cell to sweep
* column : the horizontal coordinate of the cell to sweep

The function will check the cell using the coordinates and returns :
* "kaboom", if it contains a boom
* the number of adjacent bombs, if it's empty

The function will throw :
* TypeError if grid is null or not an array
* TypeError if at least one value of the grid is not 0 or 1
* TypeError if row or column are null or not a number
* RangeError if grid has a width or height inferior to one
* RangeError if row or column are out of bounds

Example :

grid :
[
  [0, 0, 0, 1],
  [0, 1, 0, 0],
  [1, 0, 0, 0]
]
row : 1
column : 2

result : 2

*/

// TODO add your code here
function sweep(grid, row, col) {
  // validation
  if (grid === null || !Array.isArray(grid)) throw new TypeError();
  grid.forEach((arr) =>
    arr.forEach((item) => {
      if (
        (item !== 0 && item !== 1) ||
        typeof item !== "number" ||
        item === null
      )
        throw new TypeError();
    }),
  );
  if (row < 0 || col < 0) throw new RangeError();
  const gridHeight = grid.length;
  const gridWidth = grid[0].length;
  if (
    row > gridHeight ||
    row > gridWidth ||
    col > gridWidth ||
    col > gridHeight
  )
    throw new RangeError();

  // hit bomb
  if (grid[row][col] === 1) return "kaboom";

  // not bomb
  let adjacentBombs = 0;
  if (grid[row][col] === 0) {
    // check avobe
    const avobe = grid[row - 1]?.[col];
    avobe === 1 ? adjacentBombs++ : adjacentBombs;

    const avobeRight = grid[row - 1]?.[col + 1];
    avobeRight === 1 ? adjacentBombs++ : adjacentBombs;

    // check right
    const right = grid[row][col + 1];
    right === 1 ? adjacentBombs++ : adjacentBombs;

    const rightBelow = grid[row + 1]?.[col + 1];
    rightBelow === 1 ? adjacentBombs++ : adjacentBombs;

    // check below
    const below = grid[row + 1]?.[col];
    below === 1 ? adjacentBombs++ : adjacentBombs;

    const leftBelow = grid[row + 1]?.[col - 1];
    leftBelow === 1 ? adjacentBombs++ : adjacentBombs;

    // check left
    const left = grid[row][col - 1];
    left === 1 ? adjacentBombs++ : adjacentBombs;

    const avobeLeft = grid[row - 1]?.[col - 1];
    avobeLeft === 1 ? adjacentBombs++ : adjacentBombs;

    return adjacentBombs;
  }
}

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof sweep, "function");
assert.strictEqual(sweep.length, 3);
const grid = [
  [0, 0, 0, 1],
  [0, 1, 0, 0],
  [1, 0, 0, 0],
];
assert.strictEqual(sweep(grid, 1, 1), "kaboom");
assert.strictEqual(sweep(grid, 0, 3), "kaboom");
assert.strictEqual(sweep(grid, 2, 0), "kaboom");
assert.strictEqual(sweep(grid, 0, 0), 1);
assert.strictEqual(sweep(grid, 1, 2), 2);
assert.strictEqual(sweep(grid, 2, 3), 0);
assert.throws(() => {
  sweep(null, 1, 1);
}, TypeError);
assert.throws(() => {
  sweep("a", 1, 1);
}, TypeError);
assert.throws(() => {
  sweep(
    [
      [0, 0, "0", 1],
      [0, 1, 0, 1],
      [1, 0, 0, 0],
    ],
    1,
    1
  );
}, TypeError);
assert.throws(() => {
  sweep(
    [
      [0, 0, 0, 1],
      [0, -1, 0, 1],
      [1, 0, 0, 0],
    ],
    1,
    1
  );
}, TypeError);
assert.throws(() => {
  sweep(
    [
      [0, 0, 0, 1],
      [0, 1, null, 1],
      [1, 0, 0, 0],
    ],
    0,
    1
  );
}, TypeError);
assert.throws(() => {
  sweep(grid, -1, 1);
}, RangeError);
assert.throws(() => {
  sweep(grid, 1, 5);
}, RangeError);

// End of tests

console.log("🎉");
