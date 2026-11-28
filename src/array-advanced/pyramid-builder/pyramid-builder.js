/*
Create a function `build` which returns a pyramid of `n` floors, from top to bottom, stored in a string array.

Example :

n = 5 :
[
    "    *    ",
    "   ***   ",
    "  *****  ",
    " ******* ",
    "*********"
]

If `n` is zero or negative, throw a RangeError.
If `n` is null or not a number, throw a TypeError.

*/

// TODO add your code here
function build(num) {
  if (num === null || typeof num !== "number") throw new TypeError();
  if (num < 1) throw new RangeError();
  const result = [];
  // repeat n times to build floor
  for (let floor = 1; floor <= num; floor++) {
    // initialize variables
    let left = "";
    let center = "";
    let right = "";

    // build left: left space calcurates num - current floor
    for (let i = 1; i <= num - floor; i++) {
      left += " ";
    }
    // build center: center calcurates 1 + (current floor - 1)*2
    for (let i = 0; i < 1 + (floor - 1) * 2; i++) {
      center += "*";
    }
    // build right: same as left
    for (let i = 1; i <= num - floor; i++) {
      right += " ";
    }
    // concatinate left, center and right then push.
    result.push(left + center + right);
  }
  return result;
};

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof build, "function");
assert.strictEqual(build.length, 1);
assert.deepStrictEqual(build(1), ["*"]);
assert.deepStrictEqual(build(2), [" * ", "***"]);
assert.deepStrictEqual(build(5), [
  "    *    ",
  "   ***   ",
  "  *****  ",
  " ******* ",
  "*********",
]);
assert.throws(() => {
  build(0);
}, RangeError);
assert.throws(() => {
  build(-1);
}, RangeError);
assert.throws(() => {
  build(null);
}, TypeError);
assert.throws(() => {
  build("a");
}, TypeError);
// End of tests

console.log("🎉");
