/*
Create a function `convert` which converts a positive integer to a binary string.

Example:
* integer: 164, binary: "10100100"

You can't use the Number class nor the toString method.

Hint (only if you're stuck) : https://gist.github.com/bastienwcs/bebab3c43e7390b29159aaa936c35883

Add you own tests.

*/
/*
変換したい10進数を２で割る。

その時の商と余(0または１)を記録する。
商が0になるまで割り算を繰り返す。

記録した余を下から上へ並べると2進数になる。
*/

// TODO add your code here
function convert(positiveInt) {
  if (typeof positiveInt !== "number") throw new TypeError("Illegal argument");
  if (positiveInt < 0) throw new TypeError("Illegal argument");
  if (positiveInt === 0) return "0";
  const result = [];
  let num = positiveInt;
  while (Math.floor(num) >= 1) {
    /*
    条件が Math.floor(num) >= 1 であるのは、最後、1を割った場合に0.5になるため
    例）164 
    164
    82 "0"
    41 "0"
    20 "1"
    10 "0"
    5 "0"
    2 "1"
    1 "0"
    0 "1" 
    */
    result.push(num % 2);
    num = Math.floor(num / 2);
  }
  let ans = result.reverse().join("");
  return ans;
}

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof convert, "function");
assert.strictEqual(convert.length, 1);
assert.strictEqual(
  convert.toString().includes("Number("),
  false,
  "don't use the Number class",
);
assert.strictEqual(
  convert.toString().includes("toString("),
  false,
  "don't use toString()",
);
// TODO add your tests:
// assert.strictEqual(convert(0), "0");
assert.strictEqual(convert(1), "1");
assert.strictEqual(convert(2), "10");
assert.strictEqual(convert(5), "101");
assert.strictEqual(convert(10), "1010");
assert.strictEqual(convert(15), "1111");
assert.strictEqual(convert(16), "10000");
assert.strictEqual(convert(42), "101010");
assert.strictEqual(convert(100), "1100100");
assert.strictEqual(convert(128), "10000000");
assert.strictEqual(convert(164), "10100100");
assert.strictEqual(convert(255), "11111111");
assert.strictEqual(convert(256), "100000000");
assert.strictEqual(convert(1024), "10000000000");
assert.throws(() => {
  convert("123");
}, /^TypeError: Illegal argument$/);
assert.throws(() => {
  convert(-1);
}, /^TypeError: Illegal argument$/);
// End of tests

console.log("🎉");
