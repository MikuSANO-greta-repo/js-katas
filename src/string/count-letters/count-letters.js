/*
Create a function `countChar` which counts, in a given string, the number of times a character appears.

If the string or the character is null, return -1.
If the character length is other than 1, return -1.

Example:
* "" and "a" -> 0
* "a" and "a" -> 1
* "aaaaabbbaa" and "a" -> 7
* "bbacbaaa" and "c" -> 1
* "bbcc" and "a" -> 0
* null and "a" -> -1

Add you own tests.

*/

// TODO add your code here
function validation(string) {
  if (typeof string !== "string" || !/^[a-zA-Z0-9 ]+$/.test(string))
    return false;
  return true;
}
function countChar(letters, targetChar) {
  if (letters === "") return 0;
  if (
    !validation(letters) ||
    !validation(targetChar) ||
    targetChar.length !== 1
  )
    return -1;
  let counter = 0;
  Array.from(letters).forEach((letter) => {
    letter === targetChar ? counter++ : counter;
  });
  return counter;
}

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof countChar, "function");
assert.strictEqual(countChar.length, 2);

// TODO add your tests here
assert.strictEqual(countChar("", "a"), 0);
assert.strictEqual(countChar("a", "a"), 1);
assert.strictEqual(countChar("aaaaabbbaa", "a"), 7);
assert.strictEqual(countChar("bbacbaaa", "c"), 1);
assert.strictEqual(countChar("bbcc", "a"), 0);
assert.strictEqual(countChar("abcabc", "b"), 2);
assert.strictEqual(countChar("Hello World", "l"), 3);
assert.strictEqual(countChar("123456789", "5"), 1);
assert.strictEqual(countChar("mississippi", "s"), 4);
assert.strictEqual(countChar(null, "a"), -1);
assert.strictEqual(countChar("aaa", null), -1);
assert.strictEqual(countChar("aaa", "aaa"), -1);
// End of tests

console.log("🎉");
