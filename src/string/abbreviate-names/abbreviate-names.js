/*
Create a function `abbreviate` which converts a name into initials.

The output should be capital letters with a dot separating them.

Example:
* "Alyson Hannigan" -> "A.H"
* "Cobie Smulders" -> "C.S"
* "Neil Patrick Harris" -> "N.P.H"

Add you own tests.

*/

// TODO add your code here
function abbreviate(fullname) {
  if (typeof fullname !== "string" || !/^[a-zA-Z ]+$/.test(fullname))
    throw new Error("Illegal argument");
  const formatted = fullname.split(" ").map((name) => name[0].toUpperCase());
  return formatted.join(".");
}

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof abbreviate, "function");
assert.strictEqual(abbreviate.length, 1);

// TODO add your tests here
assert.strictEqual(abbreviate("Alyson Hannigan"), "A.H");
assert.strictEqual(abbreviate("Cobie Smulders"), "C.S");
assert.strictEqual(abbreviate("Neil Patrick Harris"), "N.P.H");
assert.strictEqual(abbreviate("miku sano"), "M.S");
assert.throws(() => {
    abbreviate(null);
}, /^Error: Illegal argument$/);
assert.throws(() => {
    abbreviate("");
}, /^Error: Illegal argument$/);
assert.throws(() => {
    abbreviate(121045);
}, /^Error: Illegal argument$/);
assert.throws(() => {
  abbreviate("miku @a#o");
}, /^Error: Illegal argument$/);
assert.throws(() => {
  abbreviate("miku-sano");
}, /^Error: Illegal argument$/);
// End of tests

console.log("🎉");
