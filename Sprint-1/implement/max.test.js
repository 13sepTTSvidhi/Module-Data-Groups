/* Find the maximum element of an array of numbers

In this kata, you will need to implement a function that find the largest numerical element of an array.

E.g. max([30, 50, 10, 40]), target output: 50
E.g. max(['hey', 10, 'hi', 60, 10]), target output: 60 (sum ignores any non-numerical elements)

You should implement this function in max.js, and add tests for it in this file.

We have set things up already so that this file can see your function from the other file.
*/

const findMax = require("./max.js");

// Given an empty array
// When passed to the max function
// Then it should return -Infinity
// Delete this test.todo and replace it with a test.
test("given an empty array, returns -Infinity", () => {
  const currentOutput = findMax([]);
  const targetOutput = -Infinity;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with one number
// When passed to the max function
// Then it should return that number
test("given an array with one number,it should return that number", () => {
  const oneNumber = [2];
  const currentOutput = findMax([2]);
  const targetOutput = 2;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with both positive and negative numbers
// When passed to the max function
// Then it should return the largest number overall
test("given an array with positive and negative numbers, it should return the largest number overall", () => {
  const maxNumbers = [-10, 20, -80, 70, 100];
  const currentOutput = findMax(maxNumbers);
  const targetOutput = 100;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with just negative numbers
// When passed to the max function
// Then it should return the closest one to zero
test("given an array with just negative numbers, it should return the closest one to zero", () => {
  const negativeNum = [-5, -8, -6, -1, -2];
  const currentOutput = findMax(negativeNum);
  const targetOutput = -1;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with decimal numbers
// When passed to the max function
// Then it should return the largest decimal number
test("given an array with decimal numbers, it should return the largest decimal number", () => {
  const decimalNum = [2.6, 7.9, 10.89, 27.65];
  const currentOutput = findMax(decimalNum);
  const targetOutput = 27.65;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with non-number values
// When passed to the max function
// Then it should return the max and ignore non-numeric values
test("given an array with non-number values, it should return the max and ignore non-numeric values", () => {
  const nonNumericNum = [10, "java", 189, "hey", 200];
  const currentOutput = findMax(nonNumericNum);
  const targetOutput = 200;

  expect(currentOutput).toEqual(targetOutput);
});

// Given an array with only non-number values
// When passed to the max function
// Then it should return the least surprising value given how it behaves for all other inputs
test("given an array with only non-number values, it should return the least surprising value", () => {
  const nonNumberValue = ["Python", "Ruby", "C++", "Javascript"];
  const currentOutput = findMax(nonNumberValue);
  const targetOutput = -Infinity;

  expect(currentOutput).toEqual(targetOutput);
});
