/*
Create a function `getScore` which returns the string of the current scores of a tennis game, from a number array where each value represents the player that scored.

* [1, 1, 2, 2, 1] : serving player (1) scored twice, then the receiving player (2) scored twice, and finally the serving player (1) scored once.
The expected result is "40-30".

Game rules :

The score on the left represents the serving player (1), the score on the right represents the receiving player (2).

Scores from zero to three points are described as "love", "15", "30", and "40", respectively.

If at least three points have been scored by each player, the score is not called out as "40–40", but rather as "deuce".

If at least three points have been scored by each side and a player has one more point than his opponent, the score of the game can be called "ad in" when the serving player (1) is ahead, and "ad out" when the receiving player (2) is ahead.

Example:
* points : [1, 1, 1], result : "40-love"
* points : [2, 1, 2, 2], result : "15-40"
* points : [1, 2, 1, 2, 1, 2], result : "deuce"
* points : [1, 1, 1, 2, 2, 2, 1], result : "ad in"

If the argument is null or not an array, throw a TypeError.
If a value of the argument is null or not a number, throw a TypeError.
If a value of the argument is not 1 or 2, throw a RangeError.

Add you own tests.

*/

// TODO add your code here
function scoreFormatter(score) {
  if (score === 0) return "love";
  if (score === 1) return "15";
  if (score === 2) return "30";
  if (score === 3) return "40";
}

function getScore(scoreArray) {
  // validate scoreArray
  if (scoreArray === null || !Array.isArray(scoreArray)) throw new TypeError();

  // initialize valiabres
  let scoreOfPlayer1 = 0;
  let scoreOfPlayer2 = 0;

  scoreArray.forEach((score) => {
    // validate values
    if (score === null) throw new TypeError();
    if (typeof score !== "number") throw new TypeError();
    if (score !== 1 && score !== 2) throw new RangeError();

    score === 1 ? scoreOfPlayer1++ : scoreOfPlayer2++;
  });

  // check scores
  // if both scores are more than 40 and both scores are same
  if (
    scoreOfPlayer1 >= 3 &&
    scoreOfPlayer2 >= 3 &&
    scoreOfPlayer1 === scoreOfPlayer2
  ) {
    return "deuce";
  }
  // if both scores are more than 40 and one of a player gets score more than the opponent
  if (
    scoreOfPlayer1 >= 3 &&
    scoreOfPlayer2 >= 3 &&
    (scoreOfPlayer1 > scoreOfPlayer2 || scoreOfPlayer1 < scoreOfPlayer2)
  ) {
    return "ad in";
  }

  return `${scoreFormatter(scoreOfPlayer1)}-${scoreFormatter(scoreOfPlayer2)}`;
}

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof getScore, "function");
assert.strictEqual(getScore.length, 1);
// TODO add your tests:
assert.strictEqual(getScore([1, 1, 2, 2, 1]), "40-30");
assert.strictEqual(getScore([2, 2, 1, 1, 2]), "30-40");
assert.strictEqual(getScore([1, 1, 1]), "40-love");
assert.strictEqual(getScore([2, 2, 2]), "love-40");
assert.strictEqual(getScore([2, 1, 2, 2]), "15-40");
assert.strictEqual(getScore([1, 2, 1, 1]), "40-15");
assert.strictEqual(getScore([1, 2, 1, 2, 1, 2]), "deuce");
assert.strictEqual(getScore([1, 1, 1, 2, 2, 2, 1]), "ad in");
assert.strictEqual(getScore([2, 2, 2, 1, 1, 1, 2]), "ad in");
assert.throws(() => {
  getScore(null);
}, TypeError);
assert.throws(() => {
  getScore({});
}, TypeError);
assert.throws(() => {
  getScore([null]);
}, TypeError);
assert.throws(() => {
  getScore(["a"]);
}, TypeError);
assert.throws(() => {
  getScore([3]);
}, RangeError);
// End of tests

console.log("🎉");
