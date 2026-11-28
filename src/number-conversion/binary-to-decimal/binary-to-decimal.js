/*
Create a function `convert` which, given a binary string representation of a number, returns its decimal value.

Here's the numbers 0 to 9 represented as base 2 (binary):

   "0"	0
   "1"	1
  "10"	2
  "11"	3
 "100"	4
 "101"	5
 "110"	6
 "111"	7
"1000"	8
"1001"	9

You can't use the function parseInt.

Add you own tests.

Bonus:
* if the argument isn't a string, throw a TypeError with the message "Illegal argument"
* if the argument is an empty string, or if a digit isn't 1 or 0, throw an Error with the message "Illegal binary string"

*/

/*
２進数から１０進数への変換

右端を1の位として、それぞれの桁に2の0乗、2の1乗、2の2乗、2の3乗をかけて足し算する。
例：1101(２進数)を10進数にする場合

- 右から1桁目：1 * (2の0乗 = 1) は1
- 右から2桁目：0 * (2の1乗 = 2) は0
- 右から3桁目：1 * (2の2乗 = 4) は4
- 右から4桁目：1 * (2の3乗 = 8) は8

全て足すと 1 + 0 + 4 + 8 = 13(2進数)
*/
function convert(binaryNumString) {
  if (typeof binaryNumString !== "string")
    throw new TypeError("Illegal argument");
  const onlyBinary = new RegExp(/^[01]*$/);
  if (binaryNumString.length === 0 || !onlyBinary.test(binaryNumString))
    throw new Error("Illegal binary string");

  let result = 0;
  const reversedStr = binaryNumString.split("").reverse().join("");
  for (let i = 0; i < reversedStr.length; i++) {
    result = result + (reversedStr[i] === "0" ? 0 : 1) * Math.pow(2, i);
  }
  return result;
}

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof convert, "function");
assert.strictEqual(convert.length, 1);
assert.strictEqual(
  convert.toString().includes("parseInt"),
  false,
  "don't use parseInt()",
);
// TODO add your tests:
assert.strictEqual(convert("0"), 0);
assert.strictEqual(convert("1"), 1);
assert.strictEqual(convert("10"), 2);
assert.strictEqual(convert("11"), 3);
assert.strictEqual(convert("100"), 4);
assert.strictEqual(convert("101"), 5);
assert.strictEqual(convert("110"), 6);
assert.strictEqual(convert("111"), 7);
assert.strictEqual(convert("1000"), 8);
assert.strictEqual(convert("10000"), 16);

// Bonus: exceptions
assert.throws(() => {
  convert(1);
}, /^TypeError: Illegal argument$/);
assert.throws(() => {
  convert("");
}, /^Error: Illegal binary string$/);
assert.throws(() => {
  convert("01A1");
}, /^Error: Illegal binary string$/);
// End of tests

console.log("🎉");
