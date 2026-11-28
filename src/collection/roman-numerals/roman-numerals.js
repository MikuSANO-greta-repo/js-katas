/*
Create a method `convert` which converts roman numeral to arabic.

If the argument is null, empty or contains an illegal numeral, throw an Error with the text "Illegal argument".

Example :
* I       -> 1
* III     -> 3
* IV      -> 4
* V       -> 5
* VIII    -> 8
* IX      -> 9
* X       -> 10
* XLIII   -> 43
* CXI     -> 111
* MDCLXVI -> 1666

*/

const romanNumerals = new Map();
romanNumerals.set("I", 1);
romanNumerals.set("V", 5);
romanNumerals.set("X", 10);
romanNumerals.set("L", 50);
romanNumerals.set("C", 100);
romanNumerals.set("D", 500);
romanNumerals.set("M", 1000);

// TODO add your code here
const validateLetters = (letters) => {
  if (letters === null || letters.length === 0)
    throw new Error("Illegal argument");

  const validated = [...letters].filter((letters) =>
    romanNumerals.has(letters),
  );
  if (validated.length === 0) throw new Error("Illegal argument");
};

const getSum = (chars, charList) => {
  return [...chars].reduce((sum, char) => sum + charList.get(char), 0);
};

const convert = (letters) => {
  // varidation - early return
  validateLetters(letters);

  const excepRomanNumerals = new Map();
  excepRomanNumerals.set("IV", 4);
  excepRomanNumerals.set("IX", 9);
  excepRomanNumerals.set("XL", 40);
  excepRomanNumerals.set("XC", 90);
  excepRomanNumerals.set("CD", 400);
  excepRomanNumerals.set("CM", 900);

  let checkedLetters = letters;
  let result = 0;

  // first, calculate exceptional letters
  for (const [key, val] of excepRomanNumerals) {
    if (checkedLetters.includes(key)) {
      checkedLetters = checkedLetters.replace(key, "");
      result = result + val;
    }
  }

  // second, calculate simple letters
  result = result + getSum(checkedLetters, romanNumerals);
  
  return result;
};

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof convert, "function");
assert.strictEqual(convert.length, 1);
assert.strictEqual(convert("I"), 1);
assert.strictEqual(convert("III"), 3);
assert.strictEqual(convert("IV"), 4);
assert.strictEqual(convert("XIV"), 14);
assert.strictEqual(convert("XIX"), 19);
assert.strictEqual(convert("XXXVII"), 37);
assert.strictEqual(convert("XLIII"), 43);
assert.strictEqual(convert("CLIX"), 159);
assert.strictEqual(convert("MCCXXXVIII"), 1238);
assert.strictEqual(convert("XLIV"), 44); // add
assert.throws(() => {
  convert("");
}, /^Error: Illegal argument$/);
assert.throws(() => {
  convert(null);
}, /^Error: Illegal argument$/);
assert.throws(() => {
  convert("tacos");
}, /^Error: Illegal argument$/);

// End of tests

console.log("🎉");
