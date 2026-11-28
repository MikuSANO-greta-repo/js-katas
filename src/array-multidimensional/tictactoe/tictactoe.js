/*
Create a function `winner` which analyses a 3x3 tic-tac-toe grid.
* "X" represents player X
* "0" represents player 0
* " " (space) is an empty cell

grid :
[
  ["X", "O", "O"],
  ["X", "O", "O"],
  ["X", " ", " "],
]

The function should returns the winner :
* "X wins" when X wins
* "O wins" when O wins
* "Cat's game" if it's a draw or if nobody wins
* "{player} is a cheater" where {player} is replaced by the player who cheated.

The function should throw :
* TypeError if the grid is null or not an array.
* RangeError if the grid has not the size expected
* Error with the text "Illegal character" if the grid contains at least one illegal character.

*/

// TODO add your code here
function scanLine(lines) {
  for (let i = 0; i < lines.length; i++) {
    const scanedLine = new Set(lines[i]);
    if (!scanedLine.has(" ") && scanedLine.size === 1)
      return `${scanedLine.has("O") ? "O" : "X"} wins`;
  }
  return "Cat's game";
}

function formatLines(grid) {
  const verticalLeft = [grid[0][0], grid[1][0], grid[2][0]];
  const verticalCenter = [grid[0][1], grid[1][1], grid[2][1]];
  const verticalRight = [grid[0][2], grid[1][2], grid[2][2]];
  const crossFromLeftToRight = [grid[0][0], grid[1][1], grid[2][2]];
  const crossFromRightToLeft = [grid[0][2], grid[1][1], grid[2][0]];

  return [
    ...grid,
    verticalLeft,
    verticalCenter,
    verticalRight,
    crossFromLeftToRight,
    crossFromRightToLeft,
  ];
}

function winner(grid) {
  // validation
  if (grid === null || !Array.isArray(grid)) throw new TypeError();
  if (grid.filter((col) => col.length === 3).length !== 3)
    throw new RangeError();

  // initialize variables
  let checkNumO = 0;
  let checkNumX = 0;
  grid.forEach((col) =>
    col.forEach((item) => {
      if (item !== "O" && item !== "X" && item !== " ") {
        throw "Error: Illegal character";
      }
      if (item === "O") checkNumO++;
      if (item === "X") checkNumX++;
    }),
  );
  if (Math.abs(checkNumO - checkNumX) > 1)
    return `${checkNumO > checkNumX ? "O" : "X"} is a cheater`;

  const formattedLines = formatLines(grid);
  const result = scanLine(formattedLines);
  return result;
}

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof winner, "function");
assert.strictEqual(winner.length, 1);
assert.strictEqual(
  winner([
    ["X", "O", "O"],
    ["X", "O", "O"],
    ["X", " ", " "],
  ]),
  "X wins"
);
assert.strictEqual(
  winner([
    ["X", "O", "X"],
    ["O", "O", "O"],
    [" ", " ", "X"],
  ]),
  "O wins"
);
assert.strictEqual(
  winner([
    ["X", "X", "O"],
    ["O", "X", "O"],
    ["X", "O", "X"],
  ]),
  "X wins"
);
assert.strictEqual(
  winner([
    ["O", "X", "X"],
    ["O", "X", "O"],
    ["X", "O", "X"],
  ]),
  "X wins"
);
assert.strictEqual(
  winner([
    ["O", "X", "O"],
    ["X", "X", "O"],
    ["O", "O", "X"],
  ]),
  "Cat's game"
);
assert.strictEqual(
  winner([
    ["O", "X", " "],
    [" ", " ", " "],
    [" ", "O", " "],
  ]),
  "Cat's game"
);
assert.strictEqual(
  winner([
    ["O", "X", "X"],
    ["X", "X", "O"],
    ["X", "O", "X"],
  ]),
  "X is a cheater"
);
assert.throws(() => [winner(null)], TypeError);
assert.throws(() => [winner("OXXOXOXXOX")], TypeError);
assert.throws(() => {
  winner([
    ["O", "X", "X"],
    ["X", "X", "O"],
  ]);
}, RangeError);
assert.throws(() => {
  winner([
    ["O", "X", "X"],
    ["X", "X"],
    ["X", "O", "X"],
  ]);
}, RangeError);
assert.throws(() => {
  winner([
    ["O", "X", "X"],
    ["O", "X", "0"],
    ["X", "O", "X"],
  ]);
}, /^Error: Illegal character$/);

// End of tests

console.log("🎉");
