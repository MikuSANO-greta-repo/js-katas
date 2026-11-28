/*
Create a function `compare` which returns the number of identical characters at same position, from two String of same length.

If the two arguments doesn't have the same length or at least one is null, return -1 instead.

Example:
  string1  string2     result
* "a"      "a"         1
* "a"      "b"         0
* "aa"     "ba"        1
* "cassis" "cassis"    3
* "tacos"  "poulpe"   -1
* null     "a"        -1

Add you own tests.

*/

// TODO add your code here
function handleChar(char, obj) {
  obj[char] ? obj[char]++ : (obj[char] = 1);
  return obj;
}

function compare(str1, str2) {
  if (str1 === null || str2 === null || str1.length !== str2.length) return -1;

  const result = str1.split("").reduce((accum, current, idx) => {
    return current === str2[idx] ? handleChar(current, accum) : accum;
  }, {});
  return Object.keys(result).length;
}

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof compare, "function");
assert.strictEqual(compare.length, 2);

// TODO add your tests here
assert.strictEqual(compare("a", "a"), 1);
assert.strictEqual(compare("a", "b"), 0);
assert.strictEqual(compare("aa", "ba"), 1);
assert.strictEqual(compare("cassis", "cassis"), 4);
assert.strictEqual(compare("tacos", "poulpe"), -1);
assert.strictEqual(compare(null, "a"), -1);
// End of tests

console.log("🎉");
