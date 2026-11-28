/*
A palindrome is a word or a phrase that reads the same backwards as forwards, example. madam.

Create a function `isPalindrome` that returns if a word is a palindrome.

This function must not be case sensitive.

If the word is null or empty, return true.

Example:
* "rotor" -> true
* "tacos" -> false
* "Kayak" -> true
* null -> true

Add you own tests.

*/

// TODO add your code here
function isPalindrome(word) {
  if (word === null) return true;
  if (word % 2 === 1) return false;
  for (let i = 0; i < word.length - 1; i++) {
    if (word[i].toLowerCase() !== word[(word.length - 1) - i].toLowerCase()) return false;
  }
  return true;
}

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof isPalindrome, "function");
assert.strictEqual(isPalindrome.length, 1);

// TODO add your tests here
assert.strictEqual(isPalindrome(null), true);
assert.strictEqual(isPalindrome("rotor"), true);
assert.strictEqual(isPalindrome("tacos"), false);
assert.strictEqual(isPalindrome("Kayak"), true);
// End of tests

console.log("🎉");
