/*
Create a function `convertTime` which converts a time formatted as "hh:mm" in a duration in minuts.

If the argument is not correctly formatted, return null.

* "02:30" -> 150
* "01:45" -> 105
* "01h45m" -> null

Add you own tests.

*/

// TODO add your code here
function convertTime(timeStr) {
  if (!timeStr.includes(":")) return null;

  const timeArray = timeStr.split(":");
  if (timeArray.some((time) => !/^[0-9]+$/.test(time))) return null;

  return parseInt(timeArray[0]) * 60 + parseInt(timeArray[1]);
}

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof convertTime, "function");
assert.strictEqual(convertTime.length, 1);

// TODO add your tests here
// End of tests
assert.strictEqual(convertTime("oneh45m"), null);
assert.strictEqual(convertTime("oneh:45m"), null);
assert.strictEqual(convertTime("01h:45m"), null);
assert.strictEqual(convertTime("1h:45m"), null);
assert.strictEqual(convertTime("01h45m"), null);
assert.strictEqual(convertTime("00:00"), 0);
assert.strictEqual(convertTime("00:15"), 15);
assert.strictEqual(convertTime("00:30"), 30);
assert.strictEqual(convertTime("01:00"), 60);
assert.strictEqual(convertTime("02:00"), 120);
assert.strictEqual(convertTime("01:45"), 105);
assert.strictEqual(convertTime("02:30"), 150);
assert.strictEqual(convertTime("09:30"), 570);
assert.strictEqual(convertTime("03:15"), 195);
assert.strictEqual(convertTime("04:30"), 270);
assert.strictEqual(convertTime("06:45"), 405);
assert.strictEqual(convertTime("12:00"), 720);
assert.strictEqual(convertTime("23:59"), 1439);

console.log("🎉");
