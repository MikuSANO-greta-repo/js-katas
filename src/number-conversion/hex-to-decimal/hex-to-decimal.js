/*
Create a function `convert` which, given a string representation of an hexadecimal value, returns its decimal value.

If the argument is null, empty, not a string or contains an illegal character, throw an Error with the message "Illegal hexadecimal string".

Hexadecimal is a numeral system with a base of 16. It uses sixteen distinct symbols : 0 to 9 to represent values zero to nine, and A to F represent values ten to fifteen.

E.g:

   0 : 0
   1 : 1
   9 : 9
   A : 10
   B : 11
   F : 15
  10 : 16
  11 : 17
  FF : 255
4F2C : 20268

You can't use the function parseInt.

Hint (only if you're stuck) : https://gist.github.com/bastienwcs/0cb437bff3e991d139770c4af6414e8f

Add you own tests.

*/
/*
10進数の場合、1桁ごとに重みが10倍になる。16進数も同じ。

10進数　123 = 1 * 10の2乗 + 2 * 10の1乗 + 3 * 10の0乗　= 100 + 20 + 3 
16進数 1A3 (10進数の419) = 1 * 16の2乗 + 10 * 16の1乗　+ 3 * 16の0乗 = 256 + 160 + 3  
*/

// TODO add your code here
const DATA = {
  A: 10,
  B: 11,
  C: 12,
  D: 13,
  E: 14,
  F: 15,
};
function convert(numString) {
  if (typeof numString !== "string")
    throw new TypeError("Illegal hexadecimal strin");
  if (!/^[0-9a-fA-F]+$/.test(numString))
    throw new TypeError("Illegal hexadecimal strin");
  let result = 0;
  let exponent = numString.length - 1;
  for (let i = 0; i < numString.length; i++) {
    if (Object.keys(DATA).includes(numString[i])) {
      result = result + DATA[numString[i]] * Math.pow(16, exponent);
    } else {
      result = result + Number(numString[i]) * Math.pow(16, exponent);
    }
    exponent--;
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
  "don't use parseInt()"
);
// TODO add your tests:
assert.strictEqual(convert("0"), 0);
assert.strictEqual(convert("A"), 10);
assert.strictEqual(convert("10"), 16);
assert.strictEqual(convert("1F"), 31);
assert.strictEqual(convert("2A"), 42);
assert.strictEqual(convert("FF"), 255);
assert.strictEqual(convert("100"), 256);
assert.strictEqual(convert("3E8"), 1000);
assert.strictEqual(convert("ABCD"), 43981);
assert.strictEqual(convert("4F2C"), 20268);
assert.throws(() => {
  convert(null);
}, /^TypeError: Illegal hexadecimal strin/);
assert.throws(() => {
  convert();
}, /^TypeError: Illegal hexadecimal strin/);
assert.throws(() => {
  convert(123);
}, /^TypeError: Illegal hexadecimal strin/);
assert.throws(() => {
  convert("123@");
}, /^TypeError: Illegal hexadecimal strin/);

// End of tests

console.log("🎉");
