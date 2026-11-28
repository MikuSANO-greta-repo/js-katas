/*
Create a function `censor` which takes an array of sentences and a forbidden word as argument, then returns the array with the word censored.

A censored word is replaced with asterisks, example: "tacos" -> "*****".

Only a full word should be censored.

sentences: [
  "I love the smell of tacos in the morning.",
  "Where is my umbrella?",
  "The test is not a diagnosis of the disease psittacosis.",
  "Eat tacos every day."
]
forbidden word: "tacos"

result: [
  "I love the smell of ***** in the morning.",
  "Where is my umbrella?",
  "The test is not a diagnosis of the disease psittacosis.",
  "Eat ***** every day."
]

You can't use a loop!

Don't mutate the parameter.

*/

// TODO add your code here
function censor(sentences, forbiddenWord) {
  // early return
  if (sentences.length === 0) return [];

  // generate masking
  const maskedWord = forbiddenWord.replace(/./g, "*");

  // use constructor to create pattern
  const regex = new RegExp(`^${forbiddenWord}$`);

  const result = sentences.map((sentence) =>
    sentence
      .split(" ")
      .map((word) => word.replace(regex, maskedWord))
      .join(" "),
  );
  return result;
}

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof censor, "function");
assert.strictEqual(censor.length, 2);
assert.strictEqual(
  censor.toString().includes("for "),
  false,
  "don't use a loop"
);
assert.strictEqual(
  censor.toString().includes("while "),
  false,
  "don't use a loop"
);
assert.deepStrictEqual(censor([], "test"), []);
assert.deepStrictEqual(censor(["schnibble"], "schnibble"), ["*********"]);
assert.deepStrictEqual(
  censor(
    [
      "I love the smell of tacos in the morning.",
      "Where is my umbrella?",
      "The test is not a diagnosis of the disease psittacosis.",
      "Eat tacos every day.",
    ],
    "tacos"
  ),
  [
    "I love the smell of ***** in the morning.",
    "Where is my umbrella?",
    "The test is not a diagnosis of the disease psittacosis.",
    "Eat ***** every day.",
  ]
);
let test = ["this test is awesome"];
censor(test, "");
assert.deepStrictEqual(
  test,
  ["this test is awesome"],
  "don't mutate the parameter"
);

// End of tests

console.log("🎉");
