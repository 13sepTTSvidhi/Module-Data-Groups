/* Sum the numbers in an array

In this kata, you will need to implement a function that sums the numerical elements of an array

E.g. sum([10, 20, 30]), target output: 60
E.g. sum(['hey', 10, 'hi', 60, 10]), target output: 80 (ignore any non-numerical elements)
*/

const sum = require("./sum.js");

// Acceptance Criteria:

// Given an empty array
// When passed to the sum function
// Then it should return 0
test("given an empty array, it should return 0", () => {
  const currentOutput = sum([]);
  const targetOutput = 0;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with just one number
// When passed to the sum function
// Then it should return that number
test("given an array with just one number, it should return that number", () => {
  const oneNum = [20];
  const currentOutput = sum(oneNum);
  const targetOutput = 20;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array containing negative numbers
// When passed to the sum function
// Then it should still return the correct total sum
test("given an array containing negative numbers, it should still return the correct totals sum", () => {
  const mixNumbers = [10, 80, -89, 90, -70];
  const currentOutput = sum(mixNumbers);
  const targetOutput = 21;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with decimal/float numbers
// When passed to the sum function
// Then it should return the correct total sum
test("given an array with decimal numbers, it should return the correct total sum", () => {
  const decimalNum = [11.9, 60, 89.98, 59, 54];
  const currentOutput = sum(decimalNum);
  const targetOutput = 274.88;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array containing non-number values
// When passed to the sum function
// Then it should ignore the non-numerical values and return the sum of the numerical elements
test("given an array containing non-number values, it should return sum of numerical elements and ignore non-numerical elements", () => {
  const nonNumValues = ["variable", 56, "functions", 78, 89];
  const currentOutput = sum(nonNumValues);
  const targetOutput = 223;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with only non-number values
// When passed to the sum function
// Then it should return the least surprising value given how it behaves for all other inputs
test("given an array with only non-number values, it should return 0", () => {
  const nonNumbers = ["hello", "world", "functions"];

  const currentOutput = sum(nonNumbers);
  const targetOutput = 0;

  expect(currentOutput).toEqual(targetOutput);
});
