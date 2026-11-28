/*
In cryptography, a Caesar cipher is a simple encryption technique, in which each letter in text is replaced by a letter some fixed number of positions down the alphabet.

For example, with a right shift of 3, a becomes d, b becomes e, and so on until w which become z. Then x, y and z become a, b and c.

Create a function `cipher` which encrypts a word (only in lowercase) using Caesar cipher, where the shift value (which can be positive or negative) is a parameter.

  word:      shift:   result:
* "abcd"     1        "bcde"
* "abcd"     -1       "zabc"
* "tacos"    3        "wdfrv"
* "zebra"    2        "bgdtc"

If `word` is null or not a string, or if `shift` is null or not a number, throw a TypeError.

Add you own tests.

*/

// TODO add your code here
function formatCharCode(charCode, shift) {
  console.log("?? ", charCode);
  // the range of lower-case alphabette char-code is 97 to 122.
  if (charCode + shift < 97) {
    return charCode + (26 + shift); // round char-code ex. 97(a), shift -1 should be z
  } else if (charCode + shift > 122) {
    return charCode - (26 - shift); // ex. z(122), shift 1 syould be a
  } else {
    return charCode + shift;
  }
}
function cipher(word, shift) {
  const wordArray = word
    .split("")
    .map((char) => formatCharCode(char.charCodeAt(0), shift));
  return String.fromCharCode(...wordArray);
}

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof cipher, "function");
assert.strictEqual(cipher.length, 2);
// TODO add your tests:
assert.strictEqual(cipher("abcd", 1), "bcde");
assert.strictEqual(cipher("abcd", -1), "zabc");
assert.strictEqual(cipher("tacos", 3), "wdfrv");
assert.strictEqual(cipher("zebra", 2), "bgdtc");
// End of tests

console.log("🎉");
